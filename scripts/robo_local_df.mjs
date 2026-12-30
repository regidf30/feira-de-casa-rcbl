import fs from "fs";

// Carrega .env local se existir
if (fs.existsSync(".env")) {
  for (const linha of fs.readFileSync(".env", "utf8").split(/\r?\n/)) {
    const m = linha.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const SB_URL = "https://" + ["lufblcayskixprsynmpz", "supabase", "co"].join(".");
const SB_KEY = (process.env.SUPABASE_SECRET_KEY || "").replace(/\s+/g, "");
const GEMINI_KEY = (process.env.GEMINI_API_KEY || "").replace(/\s+/g, "");

const CATALOGO_IDS = [
  { id: "arroz", nome: "Arroz Branco 5kg" }, { id: "feijao", nome: "Feijão Carioca 1kg" },
  { id: "feijao_preto", nome: "Feijão Preto 1kg" }, { id: "oleo", nome: "Óleo de Soja 900ml" },
  { id: "azeite", nome: "Azeite Extra Virgem 500ml" }, { id: "cafe", nome: "Café Torrado 500g" },
  { id: "acucar", nome: "Açúcar Cristal 5kg" }, { id: "macarrao", nome: "Macarrão Espaguete 500g" },
  { id: "molho", nome: "Molho de Tomate 300g" }, { id: "leite", nome: "Leite Integral 1L" },
  { id: "leite_zero", nome: "Leite Zero Lactose 1L" }, { id: "requeijao", nome: "Requeijão Cremoso 200g" },
  { id: "queijo_mussarela", nome: "Queijo Muçarela 500g" }, { id: "manteiga", nome: "Manteiga c/ Sal 200g" },
  { id: "ovos", nome: "Ovos Brancos 20un" }, { id: "frango", nome: "Peito de Frango 1kg" },
  { id: "carne_moida", nome: "Carne Moída Acém 1kg" }, { id: "linguica", nome: "Linguiça Mista 700g" },
  { id: "tomate", nome: "Tomate 1kg" }, { id: "cebola", nome: "Cebola 1kg" },
  { id: "batata", nome: "Batata Inglesa 1kg" }, { id: "banana", nome: "Banana Prata 1kg" },
  { id: "refri", nome: "Refrigerante Cola 2L" }, { id: "sabao", nome: "Sabão em Pó 1,6kg" },
  { id: "detergente", nome: "Detergente Líquido 500ml" }, { id: "agua_sanitaria", nome: "Água Sanitária 2L" },
  { id: "papel", nome: "Papel Higiênico 12un" }, { id: "creme_dental", nome: "Creme Dental 90g" }
];

async function extrairComGemini(conteudoBase64, mimeType, mercado) {
  const hoje = new Date().toISOString().split("T")[0];
  const valPadrao = new Date(Date.now() + 4 * 86400000).toISOString().split("T")[0];
  const prompt = `Analise este catálogo/encarte de supermercado (${mercado}, Ceilândia-DF). Hoje é ${hoje}. Extraia TODOS os produtos reais com preço visível (promoção ou preço normal). Use produto_id de ${JSON.stringify(CATALOGO_IDS)} quando corresponder; senão "". JSON: [{"produto_id":"","produto_nome":"Nome completo e peso","categoria":"Mercearia","marca":"Marca","preco":12.99,"valido_ate":"${valPadrao}","em_promo":true}]`;
  const host = ["generativelanguage", "googleapis", "com"].join(".");
  const r = await fetch(`https://${host}/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${GEMINI_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      generationConfig: { responseMimeType: "application/json", temperature: 0.1 },
      contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: mimeType, data: conteudoBase64 } }] }]
    })
  });
  if (!r.ok) { console.log("Gemini erro HTTP", r.status); return []; }
  const j = await r.json();
  try { return JSON.parse(j.candidates?.[0]?.content?.parts?.[0]?.text || "[]"); } catch { return []; }
}

async function gravarSupabase(itens, mercado) {
  let okCount = 0;
  for (const it of itens) {
    const ref = CATALOGO_IDS.find(c => c.id === it.produto_id);
    const nome = ref ? ref.nome : String(it.produto_nome || "").trim();
    const pid = ref ? ref.id : ("enc_" + nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").slice(0, 42));
    if (!nome || !it.preco || Number(it.preco) <= 0) continue;
    const payload = { produto_id: pid, produto_nome: nome, categoria: it.categoria || "Mercearia", marca: String(it.marca || "Diversos").trim(), mercado, preco: Number(it.preco), valido_ate: it.valido_ate, em_promo: Boolean(it.em_promo) };
    const res = await fetch(`${SB_URL}/rest/v1/ofertas?on_conflict=produto_id,marca,mercado`, {
      method: "POST",
      headers: { apikey: SB_KEY, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify(payload)
    });
    if (res.ok) { okCount++; console.log(`  [+] ${mercado}: ${nome} (${payload.marca}) - R$ ${payload.preco}`); }
  }
  return okCount;
}

async function main() {
  if (!SB_KEY || !GEMINI_KEY) { console.error("Configure SUPABASE_SECRET_KEY e GEMINI_API_KEY no arquivo .env"); process.exit(1); }
  const pw = await import("playwright");
  const browser = await pw.chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 1800 }, locale: "pt-BR" });
  try {
    // 1. Super Veneza Ceilandia (home + vitrines de ofertas e acougue/hortifruti)
    console.log("Coletando Super Veneza Ceilândia (rede residencial DF)...");
    const p1 = await ctx.newPage();
    await p1.goto("https://appsuperveneza.com", { waitUntil: "networkidle", timeout: 35000 }).catch(() => {});
    for (let s = 1; s <= 6; s++) { await p1.evaluate(y => window.scrollTo(0, y * 1100), s); await p1.waitForTimeout(700); }
    const txtVeneza = await p1.evaluate(() => (document.body.innerText || "").split("\n").map(l => l.trim()).filter(Boolean).join(" | ").slice(0, 24000));
    await p1.close();
    console.log("Super Veneza chars:", txtVeneza.length);
    if (txtVeneza.length > 500) {
      const itensV = await extrairComGemini(Buffer.from(txtVeneza).toString("base64"), "text/plain", "Super Veneza");
      console.log("Super Veneza gravados:", await gravarSupabase(itensV, "Super Veneza"));
    }

    // 2. Tatico Brasilia/Ceilandia (/bsb)
    console.log("Coletando Tatico Brasília/Ceilândia...");
    const p2 = await ctx.newPage();
    await p2.goto("https://taticobaratotododia.com.br", { waitUntil: "networkidle", timeout: 35000 }).catch(() => {});
    for (let s = 1; s <= 5; s++) { await p2.evaluate(y => window.scrollTo(0, y * 1000), s); await p2.waitForTimeout(700); }
    const imgsTatico = await p2.evaluate(() => [...document.querySelectorAll("img")].filter(i => i.naturalWidth >= 600 && !/logo|vagas|trabalhe|ico-/i.test(i.src)).map(i => i.src));
    await p2.close();
    console.log("Tatico imagens encontradas:", imgsTatico.length);
    for (const u of [...new Set(imgsTatico)].slice(0, 4)) {
      const rImg = await fetch(u);
      if (rImg.ok) {
        const b = Buffer.from(await rImg.arrayBuffer());
        if (b.length > 35000) {
          const itensT = await extrairComGemini(b.toString("base64"), "image/jpeg", "Tatico");
          console.log("Tatico gravados da imagem:", await gravarSupabase(itensT, "Tatico"));
        }
      }
    }
  } finally { await browser.close(); }
}
main();

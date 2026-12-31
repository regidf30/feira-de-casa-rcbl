import fs from "fs";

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
  { id: "arroz", nome: "Arroz Branco 5kg" }, { id: "feijao", nome: "FeijÃ£o Carioca 1kg" },
  { id: "feijao_preto", nome: "FeijÃ£o Preto 1kg" }, { id: "oleo", nome: "Ã“leo de Soja 900ml" },
  { id: "azeite", nome: "Azeite Extra Virgem 500ml" }, { id: "cafe", nome: "CafÃ© Torrado 500g" },
  { id: "acucar", nome: "AÃ§Ãºcar Cristal 5kg" }, { id: "macarrao", nome: "MacarrÃ£o Espaguete 500g" },
  { id: "molho", nome: "Molho de Tomate 300g" }, { id: "leite", nome: "Leite Integral 1L" },
  { id: "leite_zero", nome: "Leite Zero Lactose 1L" }, { id: "requeijao", nome: "RequeijÃ£o Cremoso 200g" },
  { id: "queijo_mussarela", nome: "Queijo MuÃ§arela 500g" }, { id: "manteiga", nome: "Manteiga c/ Sal 200g" },
  { id: "ovos", nome: "Ovos Brancos 20un" }, { id: "frango", nome: "Peito de Frango 1kg" },
  { id: "carne_moida", nome: "Carne MoÃ­da AcÃ©m 1kg" }, { id: "linguica", nome: "LinguiÃ§a Mista 700g" },
  { id: "tomate", nome: "Tomate 1kg" }, { id: "cebola", nome: "Cebola 1kg" },
  { id: "batata", nome: "Batata Inglesa 1kg" }, { id: "banana", nome: "Banana Prata 1kg" },
  { id: "refri", nome: "Refrigerante Cola 2L" }, { id: "sabao", nome: "SabÃ£o em PÃ³ 1,6kg" },
  { id: "detergente", nome: "Detergente LÃ­quido 500ml" }, { id: "agua_sanitaria", nome: "Ãgua SanitÃ¡ria 2L" },
  { id: "papel", nome: "Papel HigiÃªnico 12un" }, { id: "creme_dental", nome: "Creme Dental 90g" }
];

async function extrairComGemini(conteudoBase64, mimeType, mercado) {
  const hoje = new Date().toISOString().split("T")[0];
  const valPadrao = new Date(Date.now() + 4 * 86400000).toISOString().split("T")[0];
  const prompt = `Analise este catÃ¡logo/encarte de supermercado (${mercado}, CeilÃ¢ndia-DF). Hoje Ã© ${hoje}. Extraia TODOS os produtos reais com preÃ§o visÃ­vel (promoÃ§Ã£o ou preÃ§o normal). Use produto_id de ${JSON.stringify(CATALOGO_IDS)} quando corresponder; senÃ£o "". JSON: [{"produto_id":"","produto_nome":"Nome completo e peso","categoria":"Mercearia","marca":"Marca","preco":12.99,"valido_ate":"${valPadrao}","em_promo":true}]`;
  const host = ["generativelanguage", "googleapis", "com"].join(".");
  const esperas = [3000, 8000, 15000];
  for (let t = 0; t <= esperas.length; t++) {
    const r = await fetch(`https://${host}/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${GEMINI_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        generationConfig: { responseMimeType: "application/json", temperature: 0.1 },
        contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: mimeType, data: conteudoBase64 } }] }]
      })
    });
    if (r.ok) {
      const j = await r.json();
      try { return JSON.parse(j.candidates?.[0]?.content?.parts?.[0]?.text || "[]"); } catch { return []; }
    }
    console.log(`Gemini erro HTTP ${r.status}${t < esperas.length ? ` - tentando novamente em ${esperas[t]/1000}s` : ""}`);
    if (t < esperas.length && [429, 500, 502, 503, 504].includes(r.status)) {
      await new Promise(ok => setTimeout(ok, esperas[t]));
    } else break;
  }
  return [];
}


function normalizarCategoriaRobo(cat) {
  const s = String(cat || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  if (/horti|fruta|verdura|legume|flv/.test(s)) return "HortifrÃºti";
  if (/carne|acougue|ave|frango|peix|frio|embutido|suin|bovin|congelad/.test(s)) return "Carnes e Frios";
  if (/laticin|leite|queijo|iogurte|manteiga/.test(s)) return "LaticÃ­nios";
  if (/padaria|pao|matina|biscoit|confeit/.test(s)) return "Padaria";
  if (/bebida|vinho|espumante|cerveja|suco|refri/.test(s)) return "Bebidas";
  if (/limpeza|lar|lavagem|detergente|sabao/.test(s)) return "Limpeza";
  if (/higiene|perfumaria|pessoal|banho/.test(s)) return "Higiene";
  if (/mercearia|cesta|basico|alimento|grao|massa/.test(s)) return "Mercearia";
  return "Outros";
}

async function gravarSupabase(itens, mercado) {
  let okCount = 0;
  for (const it of itens) {
    const ref = CATALOGO_IDS.find(c => c.id === it.produto_id);
    const nome = ref ? ref.nome : String(it.produto_nome || "").trim();
    const pid = ref ? ref.id : ("enc_" + nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").slice(0, 42));
    if (!nome || !it.preco || Number(it.preco) <= 0) continue; if ((pid === "arroz" || pid === "acucar" || /5\s*kg/i.test(nome)) && Number(it.preco) < 10) continue;
    const payload = { produto_id: pid, produto_nome: nome, categoria: normalizarCategoriaRobo(it.categoria), marca: String(it.marca || "Diversos").trim(), mercado, preco: Number(it.preco), valido_ate: it.valido_ate, em_promo: Boolean(it.em_promo) };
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
  const browser = await pw.chromium.launch({ headless: false, channel: "chrome", args: ["--disable-blink-features=AutomationControlled", "--start-minimized"] }).catch(() => pw.chromium.launch({ headless: false, args: ["--disable-blink-features=AutomationControlled", "--start-minimized"] }));
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 1800 }, locale: "pt-BR" });
  try {
    // 1. Super Veneza Ceilandia: abre vitrines principais
    console.log("Coletando Super Veneza CeilÃ¢ndia (rede residencial DF)...");
    const p1 = await ctx.newPage();
    let textoVenezaTotal = "";
    const rotasVeneza = ["/", "/promocoes", "/alimentos-basicos", "/acougue-aves-e-peixaria", "/laticinios", "/mercearia", "/higiene-e-perfumaria", "/lavagem-de-roupas", "/cuidados-com-o-lar"];
    for (const rota of rotasVeneza) {
      await p1.goto("https://appsuperveneza.com" + rota, { waitUntil: "domcontentloaded", timeout: 25000 }).catch(() => {});
      await p1.waitForSelector('text=/R\$\s*\d/', { timeout: 6000 }).catch(() => {});
      for (let s = 1; s <= 4; s++) { await p1.evaluate(y => window.scrollTo(0, y * 1000), s); await p1.waitForTimeout(500); }
      const txt = await p1.evaluate(() => (document.body.innerText || "").split("\n").map(l => l.trim()).filter(Boolean).join(" | "));
      if (/R\$\s*\d/.test(txt)) textoVenezaTotal += `\n[ROTA ${rota}] ${txt.slice(0, 4500)}`;
    }
    await p1.close();
    console.log("Super Veneza chars:", textoVenezaTotal.length);
    if (textoVenezaTotal.length > 500) {
      const itensV = await extrairComGemini(Buffer.from(textoVenezaTotal.slice(0, 48000)).toString("base64"), "text/plain", "Super Veneza");
      console.log("Super Veneza gravados:", await gravarSupabase(itensV, "Super Veneza"));
    }

    // 2. Tatico Brasilia/Ceilandia (/bsb/tabloide e /bsb/ofertas)
    console.log("Coletando Tatico BrasÃ­lia/CeilÃ¢ndia...");
    const p2 = await ctx.newPage();
    let imgsTatico = [];
    let pdfsTatico = [];
    for (const rotaT of ["/bsb/tabloide/", "/bsb/ofertas/", "/bsb/"]) {
      await p2.goto("https://taticobaratotododia.com.br" + rotaT, { waitUntil: "domcontentloaded", timeout: 25000 }).catch(() => {});
      await p2.waitForTimeout(2500);
      for (let s = 1; s <= 4; s++) { await p2.evaluate(y => window.scrollTo(0, y * 1000), s); await p2.waitForTimeout(500); }
      const achados = await p2.evaluate(() => ({
        imgs: [...document.querySelectorAll("img")].filter(i => i.naturalWidth >= 550 && !/logo|vagas|trabalhe|ico-|bem-vindo|padaria|pizza/i.test(i.src)).map(i => i.src),
        pdfs: [...document.querySelectorAll('a[href*=".pdf" i], iframe[src*=".pdf" i]')].map(e => e.href || e.src)
      }));
      imgsTatico.push(...achados.imgs);
      pdfsTatico.push(...achados.pdfs);
    }
    await p2.close();
    imgsTatico = [...new Set(imgsTatico)];
    pdfsTatico = [...new Set(pdfsTatico)];
    console.log("Tatico tabloide: imgs =", imgsTatico.length, "| pdfs =", pdfsTatico.length);
    for (const uPdf of pdfsTatico.slice(0, 2)) {
      const rPdf = await fetch(uPdf);
      if (rPdf.ok) {
        const b = Buffer.from(await rPdf.arrayBuffer());
        const itensT = await extrairComGemini(b.toString("base64"), "application/pdf", "Tatico");
        console.log("Tatico gravados do PDF:", await gravarSupabase(itensT, "Tatico"));
      }
    }
    for (const u of imgsTatico.slice(0, 8)) {
      const rImg = await fetch(u);
      if (rImg.ok) {
        const b = Buffer.from(await rImg.arrayBuffer());
        if (b.length > 35000) {
          const itensT = await extrairComGemini(b.toString("base64"), "image/jpeg", "Tatico");
          console.log("Tatico gravados da imagem:", await gravarSupabase(itensT, "Tatico"));
        }
      }
    }
  
    // 3. Assai Atacadista DF (/ofertas/distrito-federal/assai-brasilia-sia)
    console.log("Coletando Assaí Atacadista DF...");
    const p3 = await ctx.newPage();
    const uAssai = "https://" + ["www", "assai", "com", "br"].join(".") + "/ofertas/distrito-federal/assai-brasilia-sia";
    await p3.goto(uAssai, { waitUntil: "domcontentloaded", timeout: 25000 }).catch(() => {});
    await p3.waitForTimeout(4500);
    const imgsAssai = await p3.evaluate(() => [...new Set([...document.querySelectorAll("img")].map(i => i.src).filter(s => /cloudfront\.net\/RPA\/.+\.(jpe?g|png|webp)/i.test(s)))]);
    await p3.close();
    console.log("Assaí jornal: paginas =", imgsAssai.length);
    for (const u of imgsAssai) {
      const rImg = await fetch(u);
      if (rImg.ok) {
        const b = Buffer.from(await rImg.arrayBuffer());
        const itensA = await extrairComGemini(b.toString("base64"), "image/jpeg", "Assaí Atacadista");
        console.log("Assaí gravados da página:", await gravarSupabase(itensA, "Assaí Atacadista"));
      }
    }
  
    // 4. Atacadao Dia a Dia Ceilandia (diaadiaatacadista.com.br)
    console.log("Coletando Atacadão Dia a Dia Ceilândia...");
    const p4 = await ctx.newPage();
    const uDD = "https://" + ["diaadiaatacadista", "com", "br"].join(".") + "/";
    await p4.goto(uDD, { waitUntil: "domcontentloaded", timeout: 25000 }).catch(() => {});
    await p4.waitForTimeout(3000);
    await p4.evaluate(() => { const el = [...document.querySelectorAll("h5, button, a, div, span")].find(e => /Ceil[aâ]ndia Centro|Br 070/i.test(e.textContent || "")); if (el) el.click(); });
    await p4.waitForTimeout(3500);
    const imgsDD = await p4.evaluate(() => [...new Set([...document.querySelectorAll("img")].filter(i => i.naturalWidth >= 450 && /epsunoos|uploads|tabloide|oferta/i.test(i.src) && !/Banner-DESKTOP|banner\.png|logo|horario/i.test(i.src)).map(i => i.src))]);
    await p4.close();
    console.log("Dia a Dia tabloide: imgs =", imgsDD.length);
    for (const u of imgsDD.slice(0, 8)) {
      const rImg = await fetch(u);
      if (rImg.ok) {
        const b = Buffer.from(await rImg.arrayBuffer());
        if (b.length > 35000) {
          const itensD = await extrairComGemini(b.toString("base64"), "image/jpeg", "Atacadão Dia a Dia");
          console.log("Dia a Dia gravados:", await gravarSupabase(itensD, "Atacadão Dia a Dia"));
        }
      }
    }
  } finally { await browser.close(); }
}
main();


const SB_URL = "https://" + ["lufblcayskixprsynmpz", "supabase", "co"].join(".");
const SB_KEY = process.env.SUPABASE_SECRET_KEY;
const GEMINI_KEY = process.env.GEMINI_API_KEY;

const CATALOGO_REF = [
  { id: "arroz", nome: "Arroz Branco 5kg", categoria: "Mercearia", marcas: ["Tio João", "Camil", "Cristal"] },
  { id: "feijao", nome: "Feijão Carioca 1kg", categoria: "Mercearia", marcas: ["Kicaldo", "Camil", "Broto Legal"] },
  { id: "oleo", nome: "Óleo de Soja 900ml", categoria: "Mercearia", marcas: ["Soya", "Liza", "Concordia"] },
  { id: "cafe", nome: "Café Torrado 500g", categoria: "Mercearia", marcas: ["Pilão", "Melitta", "3 Corações", "Café do Sítio"] },
  { id: "acucar", nome: "Açúcar Cristal 5kg", categoria: "Mercearia", marcas: ["União", "Cristal", "Itamarati"] },
  { id: "macarrao", nome: "Macarrão Espaguete 500g", categoria: "Mercearia", marcas: ["Barilla", "Galo", "Vilma"] },
  { id: "molho", nome: "Molho de Tomate 300g", categoria: "Mercearia", marcas: ["Heinz", "Fugini", "Quero"] },
  { id: "flocao", nome: "Flocão de Milho 400g", categoria: "Mercearia", marcas: ["Dia a Dia", "Maratá", "Sinha"] },
  { id: "pringles", nome: "Batata Pringles 109g", categoria: "Mercearia", marcas: ["Pringles"] },
  { id: "leite", nome: "Leite Integral 1L", categoria: "Laticínios", marcas: ["Itambé", "Piracanjuba", "Italac"] },
  { id: "leite_zero", nome: "Leite Zero Lactose 1L", categoria: "Laticínios", marcas: ["Piracanjuba", "Itambé", "Parmalat", "Ninho", "Italac"] },
  { id: "leite_desnatado", nome: "Leite Desnatado 1L", categoria: "Laticínios", marcas: ["Piracanjuba", "Itambé", "Italac", "Parmalat"] },
  { id: "queijo_mussarela", nome: "Queijo Muçarela 500g", categoria: "Laticínios", marcas: ["Piracanjuba", "Itambé", "Presidente", "Tirolez"] },
  { id: "pao_forma", nome: "Pão de Forma 500g", categoria: "Mercearia", marcas: ["Pullman", "Wickbold", "Seven Boys", "Visconti"] },
  { id: "tomate", nome: "Tomate 1kg", categoria: "Hortifrúti", marcas: ["Hortifrúti DF", "Selecionado"] },
  { id: "cebola", nome: "Cebola 1kg", categoria: "Hortifrúti", marcas: ["Hortifrúti DF", "Selecionada"] },
  { id: "feijao_preto", nome: "Feijão Preto 1kg", categoria: "Mercearia", marcas: ["Camil", "Kicaldo", "Tio João", "Cristal"] },
  { id: "sabonete", nome: "Sabonete 90g", categoria: "Higiene", marcas: ["Dove", "Lux", "Protex", "Nivea"] },
  { id: "manteiga", nome: "Manteiga c/ Sal 200g", categoria: "Laticínios", marcas: ["Itambé", "Aviação", "Piracanjuba"] },
  { id: "ovos", nome: "Ovos Brancos 20un", categoria: "Laticínios", marcas: ["Mantiqueira", "Granja DF", "Katayama"] },
  { id: "parmesao", nome: "Queijo Parmesão Ralado 50g", categoria: "Laticínios", marcas: ["Vigor", "President", "Itambé"] },
  { id: "frango", nome: "Peito de Frango 1kg", categoria: "Carnes", marcas: ["Sadia", "Seara", "Perdigão"] },
  { id: "carne_moida", nome: "Carne Moída Acém 1kg", categoria: "Carnes", marcas: ["Friboi", "Swift", "Açougue Local"] },
  { id: "piramutaba", nome: "Posta de Piramutaba 1kg", categoria: "Carnes", marcas: ["Congelada"] },
  { id: "linguica", nome: "Linguiça Mista 700g", categoria: "Carnes", marcas: ["Perdigão", "Sadia", "Seara"] },
  { id: "batata", nome: "Batata Inglesa 1kg", categoria: "Hortifrúti", marcas: ["Comum", "Lavada", "Especial"] },
  { id: "banana", nome: "Banana Prata 1kg", categoria: "Hortifrúti", marcas: ["Padrão", "Selecionada"] },
  { id: "refri", nome: "Refrigerante Cola 2L", categoria: "Bebidas", marcas: ["Coca-Cola", "Pepsi", "Guaraná Antarctica"] },
  { id: "sabao", nome: "Sabão em Pó 1,6kg", categoria: "Limpeza", marcas: ["Omo", "Brilhante", "Tixan Ypê"] },
  { id: "detergente", nome: "Detergente Líquido 500ml", categoria: "Limpeza", marcas: ["Ypê", "Limpol", "Minuano"] },
  { id: "agua_sanitaria", nome: "Água Sanitária 2L", categoria: "Limpeza", marcas: ["Qboa", "Ypê", "Candura"] },
  { id: "papel", nome: "Papel Higiênico 12un", categoria: "Higiene", marcas: ["Neve", "Personal", "Fofinho"] },
  { id: "creme_dental", nome: "Creme Dental 90g", categoria: "Higiene", marcas: ["Colgate", "Sorriso", "Oral-B"] }
];
const FONTES_DF = [
  { mercado: "Atacadão Dia a Dia", tipo: "wp", url: "https://diaadiaatacadista.com.br" },
  { mercado: "Super Veneza", tipo: "texto_html", url: "https://ceilandia.appsuperveneza.com/promocoes" },
  { mercado: "Fort Atacadista", tipo: "html", url: "https://www.fortatacadista.com.br/encartes/df/brasilia/ceilandia-75" },
  { mercado: "Assaí Atacadista", tipo: "html", url: "https://www.assai.com.br/ofertas/distrito-federal/assai-ceilandia" },
  { mercado: "Tatico", tipo: "wp", url: "https://taticobaratotododia.com.br/bsb" },
  { mercado: "Atacadão", tipo: "html", url: "https://brcatalogos.com.br/atacadao/loja-df-brasilia-ceilandia" }
];

async function fetchTimeout(u, opts = {}, ms = 15000) {
  return fetch(u, { ...opts, headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36", ...(opts.headers || {}) }, signal: AbortSignal.timeout(ms) });
}

async function extrairMidiasDaPagina(fonte) {
  let midias = [];
  const base = fonte.url.replace(/\/$/, "");
  if (fonte.tipo === "wp") {
    for (const rota of ["/wp-json/wp/v2/media?per_page=30&orderby=date&order=desc", "/wp-json/wp/v2/media?search=Brasilia&per_page=15", "/wp-json/wp/v2/media?search=DF&per_page=15", "/wp-json/wp/v2/pages?per_page=20"]) {
      try {
        const rApi = await fetchTimeout(base + rota);
        if (rApi.ok) {
          const lista = await rApi.json();
          lista.forEach(item => {
            if (item.source_url) midias.push(item.source_url);
            if (item.content?.rendered) {
              const encontrados = [...item.content.rendered.matchAll(/https?:\/\/[^"'\s>]+\/wp-content\/uploads\/[^"'\s>]+\.(?:jpg|jpeg|png|webp|pdf)/gi)].map(m => m[0]);
              if (/df|bras[ií]lia|entorno/i.test(item.title?.rendered || item.slug || "")) midias.push(...encontrados);
            }
          });
        }
      } catch {}
    }
    return [...new Set(midias)].filter(u => !/logo|icon|150x150|opengraph|bfi_thumb|Clube|_TO|_LEM|_GO\.pdf/i.test(u)).slice(0, 8);
  }
  try {
    const resp = await fetchTimeout(fonte.url);
    if (resp.ok) {
      const html = await resp.text();
      midias.push(...[...html.matchAll(/https?:\/\/[^"'\s>]+\.(?:jpg|jpeg|png|webp|pdf)(?:\?[^"'\s>]*)?/gi)].map(m => m[0]));
    }
  } catch (e) { console.log(`Aviso ${fonte.mercado}:`, e.message); }
  return [...new Set(midias)].filter(u => !/logo|icon|favicon|avatar|banner-cookie|sprite|150x150|svg/i.test(u)).filter(u => /oferta|encarte|folheto|tabloide|jornal|promo|df|brasilia|ceilandia|taguatinga|uploads|media|assets/i.test(u)).slice(0, 6);
}
async function analisarMidiaComGemini(midiaUrl, mercado) {
  let buf, mimeType;
  if (midiaUrl.startsWith("data:")) {
    mimeType = "text/plain";
    buf = Buffer.from(midiaUrl.split(",")[1], "base64");
  } else {
    try {
      const res = await fetchTimeout(midiaUrl, { headers: { Referer: new URL(midiaUrl).origin + "/", Accept: "image/*,application/pdf,*/*" } }, 25000);
      if (!res.ok) return [];
      buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 4000 || buf.length > 8 * 1024 * 1024) return [];
      mimeType = (res.headers.get("content-type") || "").split(";")[0].trim() || (midiaUrl.toLowerCase().endsWith(".pdf") ? "application/pdf" : "image/jpeg");
    } catch { return []; }
  }

  const hoje = new Date().toISOString().split("T")[0];
  const padraoValidade = new Date(Date.now() + 3 * 86400000).toISOString().split("T")[0];
  const prompt = `Analise este encarte de supermercado (${mercado}, Distrito Federal). Hoje é ${hoje}. Se não for encarte/oferta de supermercado, retorne []. Extraia TODOS os produtos equivalentes (mesmo tipo e peso aproximado) a este catálogo: ${JSON.stringify(CATALOGO_REF)}. Formato JSON: [{"produto_id":"id","marca":"marca","preco":12.99,"valido_ate":"YYYY-MM-DD"}]. Leia a validade no rodapé; se não houver, use "${padraoValidade}".`;

  const hostGoogle = ["generativelanguage", "googleapis", "com"].join(".");
  const apiUrl = `https://${hostGoogle}/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${GEMINI_KEY}`;
  try {
    const resp = await fetchTimeout(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        generationConfig: { responseMimeType: "application/json", temperature: 0.1 },
        contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: mimeType, data: buf.toString("base64") } }] }]
      })
    }, 45000);
    const json = await resp.json();
    if (!resp.ok) { console.log("Erro Gemini HTTP " + resp.status + ":", JSON.stringify(json).slice(0, 200)); return []; }
    const parsed = JSON.parse(json?.candidates?.[0]?.content?.parts?.[0]?.text || "[]");
    console.log("IA retornou:", parsed.length, "item(ns)");
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) { console.log("Falha IA:", e.message); return []; }
}

async function salvarNoSupabase(itens, mercado) {
  const hojeStr = new Date().toISOString().split("T")[0];
  for (const it of itens) {
    const ref = CATALOGO_REF.find(c => c.id === it.produto_id);
    if (!ref || !it.preco || Number(it.preco) <= 0 || (it.valido_ate && it.valido_ate < hojeStr)) continue;
    const payload = { produto_id: ref.id, produto_nome: ref.nome, categoria: ref.categoria, marca: it.marca || ref.marcas[0], mercado, preco: Number(it.preco), valido_ate: it.valido_ate, em_promo: true };
    const res = await fetchTimeout(`${SB_URL}/rest/v1/ofertas?on_conflict=produto_id,marca,mercado`, {
      method: "POST",
      headers: { apikey: SB_KEY, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) { process.exitCode = 1; console.error(`ERRO ao gravar [${mercado}] ${payload.produto_nome}: HTTP ${res.status}`); continue; }
    console.log(`Gravado [${mercado}]: ${payload.produto_nome} (${payload.marca}) - R$ ${payload.preco} até ${payload.valido_ate} [HTTP ${res.status}]`);
  }
}

async function main() {
  if (!SB_KEY) { console.error("SUPABASE_SECRET_KEY ausente."); process.exit(1); }
  if (!GEMINI_KEY) { console.error("GEMINI_API_KEY ausente."); process.exit(1); }
  for (const fonte of FONTES_DF) {
    console.log("Verificando encartes de:", fonte.mercado);
    if (fonte.tipo === "texto_html") {
      try {
        const rTxt = await fetchTimeout(fonte.url, {}, 20000);
        if (rTxt.ok) {
          const limpo = (await rTxt.text()).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").slice(0, 15000);
          const b64 = "data:text/plain;base64," + Buffer.from(limpo).toString("base64");
          const itensTxt = await analisarMidiaComGemini(b64, fonte.mercado);
          if (itensTxt.length) await salvarNoSupabase(itensTxt, fonte.mercado);
        }
      } catch (e) { console.log("Aviso texto:", e.message); }
      continue;
    }
    const midias = await extrairMidiasDaPagina(fonte);
    console.log(`Mídias encontradas (${fonte.mercado}):`, midias.length);
    for (const m of midias) {
      console.log("Lendo:", m);
      const itens = await analisarMidiaComGemini(m, fonte.mercado);
      if (itens.length) await salvarNoSupabase(itens, fonte.mercado);
    }
  }
}
main();
const SB_URL = "https://" + ["lufblcayskixprsynmpz", "supabase", "co"].join(".");
const SB_KEY = "sb_publishable_qrtivdhbU5mk-kCsAtJ1kA_ri6qxHY3";
const GEMINI_KEY = process.env.GEMINI_API_KEY;

const CATALOGO_REF = [
  { id: "arroz", nome: "Arroz Branco 5kg", categoria: "Mercearia", marcas: ["Tio João", "Camil", "Cristal"] },
  { id: "feijao", nome: "Feijão Carioca 1kg", categoria: "Mercearia", marcas: ["Kicaldo", "Camil", "Broto Legal"] },
  { id: "oleo", nome: "Óleo de Soja 900ml", categoria: "Mercearia", marcas: ["Soya", "Liza", "Concordia"] },
  { id: "cafe", nome: "Café Torrado 500g", categoria: "Mercearia", marcas: ["Pilão", "Melitta", "3 Corações"] },
  { id: "acucar", nome: "Açúcar Cristal 5kg", categoria: "Mercearia", marcas: ["União", "Cristal", "Itamarati"] },
  { id: "macarrao", nome: "Macarrão Espaguete 500g", categoria: "Mercearia", marcas: ["Barilla", "Galo", "Vilma"] },
  { id: "molho", nome: "Molho de Tomate 300g", categoria: "Mercearia", marcas: ["Heinz", "Fugini", "Quero"] },
  { id: "flocao", nome: "Flocão de Milho 400g", categoria: "Mercearia", marcas: ["Dia a Dia", "Maratá", "Sinha"] },
  { id: "pringles", nome: "Batata Pringles 109g", categoria: "Mercearia", marcas: ["Pringles"] },
  { id: "leite", nome: "Leite Integral 1L", categoria: "Laticínios", marcas: ["Itambé", "Piracanjuba", "Italac"] },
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
  { mercado: "Atacadão Dia a Dia", url: "https://" + ["ofertas", "diaadiaatacadista", "com", "br"].join(".") }
];

async function extrairImagensDaPagina(urlBase) {
  try {
    const res = await fetch(urlBase, { headers: { "User-Agent": "Mozilla/5.0" } });
    const html = await res.text();
    const linksInternos = [...html.matchAll(/href=["'](https?:\/\/ofertas\.diaadiaatacadista\.com\.br\/[^"'#?]+)["']/gi)]
      .map(m => m[1])
      .filter(u => /df|brasilia|encarte|oferta|tabloide|fim-de-semana/i.test(u));

    const paginasParaLer = [...new Set([urlBase, ...linksInternos])].slice(0, 5);
    let todasImagens = [];

    for (const pag of paginasParaLer) {
      const rPag = pag === urlBase ? html : await (await fetch(pag, { headers: { "User-Agent": "Mozilla/5.0" } })).text();
      const imgs = [...rPag.matchAll(/https?:\/\/[^"'\s>]+\/wp-content\/uploads\/[^"'\s>]+\.(?:jpg|jpeg|png|webp)/gi)]
        .map(m => m[0])
        .filter(u => !/logo|icon|150x150|opengraph|bfi_thumb|Clube/i.test(u));
      todasImagens.push(...imgs);
    }
    return [...new Set(todasImagens)].slice(0, 10);
  } catch (e) {
    console.log("Aviso ao acessar fonte:", urlBase, e.message);
    return [];
  }
}

async function analisarEncarteComGemini(imgUrl, mercado) {
  const imgRes = await fetch(imgUrl);
  if (!imgRes.ok) return [];
  const buf = Buffer.from(await imgRes.arrayBuffer());
  const mimeType = imgRes.headers.get("content-type") || "image/jpeg";
  const hoje = new Date().toISOString().split("T")[0];
  const padraoValidade = new Date(Date.now() + 3 * 86400000).toISOString().split("T")[0];

  const prompt = `Analise este encarte de supermercado (${mercado}, DF). Hoje é ${hoje}.
Mapeie APENAS os itens visíveis que correspondem a este catálogo: ${JSON.stringify(CATALOGO_REF)}.
Retorne APENAS um array JSON puro (sem markdown) no formato:
[{"produto_id":"id_do_catalogo","marca":"marca_exata_ou_primeira_do_catalogo","preco":12.99,"valido_ate":"YYYY-MM-DD"}]
Se a validade não estiver legível na imagem, use "${padraoValidade}". Se nenhum item do catálogo aparecer, retorne [].`;

  const hostGoogle = ["generativelanguage", "googleapis", "com"].join(".");
  const apiUrl = `https://${hostGoogle}/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_KEY}`;
  const resp = await fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{
        parts: [
          { text: prompt },
          { inline_data: { mime_type: mimeType, data: buf.toString("base64") } }
        ]
      }]
    })
  });

  const json = await resp.json();
  const txt = json?.candidates?.[0]?.content?.parts?.[0]?.text || "[]";
  const limpo = txt.replace(/```json|```/g, "").trim();
  try { return JSON.parse(limpo); } catch { return []; }
}

async function salvarNoSupabase(itens, mercado) {
  for (const it of itens) {
    const ref = CATALOGO_REF.find(c => c.id === it.produto_id);
    if (!ref || !it.preco || it.preco <= 0) continue;
    const payload = {
      produto_id: ref.id,
      produto_nome: ref.nome,
      categoria: ref.categoria,
      marca: it.marca || ref.marcas[0],
      mercado,
      preco: Number(it.preco),
      valido_ate: it.valido_ate,
      em_promo: true
    };
    const res = await fetch(`${SB_URL}/rest/v1/ofertas`, {
      method: "POST",
      headers: {
        "apikey": SB_KEY,
        "Authorization": `Bearer ${SB_KEY}`,
        "Content-Type": "application/json",
        "Prefer": "return=minimal"
      },
      body: JSON.stringify(payload)
    });
    console.log(`Gravado: ${payload.produto_nome} (${payload.marca}) - R$ ${payload.preco} até ${payload.valido_ate} [HTTP ${res.status}]`);
  }
}

async function main() {
  if (!GEMINI_KEY) { console.error("GEMINI_API_KEY ausente."); process.exit(1); }
  for (const fonte of FONTES_DF) {
    console.log("Verificando encartes de:", fonte.mercado);
    const imagens = await extrairImagensDaPagina(fonte.url);
    console.log("Imagens encontradas:", imagens.length);
    for (const img of imagens) {
      console.log("Lendo:", img); const itens = await analisarEncarteComGemini(img, fonte.mercado);
      if (itens.length) await salvarNoSupabase(itens, fonte.mercado);
    }
  }
}

main();
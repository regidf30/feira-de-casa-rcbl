const SB_URL = "https://" + ["lufblcayskixprsynmpz", "supabase", "co"].join(".");
const SB_KEY = "sb_publishable_qrtivdhbU5mk-kCsAtJ1kA_ri6qxHY3";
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
  { mercado: "Assaí Atacadista", tipo: "html", url: "https://assai.com.br" },
  { mercado: "Atacadão", tipo: "html", url: "https://atacadao.com.br" },
  { mercado: "Tatico", tipo: "html", url: "https://tatico.com.br" }
];

async function extrairImagensDaPagina(fonte) {
  let todasImagens = [];
  const base = fonte.url.replace(/\/$/, "");

  if (fonte.tipo === "wp") {
    for (const rota of ["/wp-json/wp/v2/media?per_page=30", "/wp-json/wp/v2/media?search=Brasilia&per_page=10", "/wp-json/wp/v2/pages?per_page=20"]) {
      try {
        const rApi = await fetch(base + rota, { headers: { "User-Agent": "Mozilla/5.0" } });
        if (rApi.ok) {
          const lista = await rApi.json();
          lista.forEach(item => {
            if (item.source_url) todasImagens.push(item.source_url);
            if (item.content?.rendered) {
              const imgs = [...item.content.rendered.matchAll(/https?:\/\/[^"'\s>]+\/wp-content\/uploads\/[^"'\s>]+\.(?:jpg|jpeg|png|webp)/gi)].map(m => m[0]);
              if (/df|bras[ií]lia|entorno/i.test(item.title?.rendered || item.slug || "")) todasImagens.push(...imgs);
            }
          });
        }
      } catch {}
    }
    return [...new Set(todasImagens)]
      .filter(u => !/logo|icon|150x150|opengraph|bfi_thumb|Clube|_TO|_ENTORNO|_LEM|_GO\.pdf/i.test(u))
      .slice(0, 8);
  }

  try {
    const resp = await fetch(fonte.url, { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" } });
    if (resp.ok) {
      const html = await resp.text();
      const matches = [...html.matchAll(/https?:\/\/[^"'\s>]+\.(?:jpg|jpeg|png|webp)(?:\?[^"'\s>]*)?/gi)].map(m => m[0]);
      todasImagens.push(...matches);
    }
  } catch (e) {
    console.log(`Aviso ao acessar ${fonte.mercado}:`, e.message);
  }

  return [...new Set(todasImagens)]
    .filter(u => !/logo|icon|favicon|avatar|banner-cookie|sprite|150x150|svg/i.test(u))
    .filter(u => /oferta|encarte|folheto|tabloide|jornal|promo|df|brasilia|ceilandia|taguatinga|uploads|media|assets/i.test(u))
    .slice(0, 6);
}

async function analisarEncarteComGemini(imgUrl, mercado) {
  const imgRes = await fetch(imgUrl, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!imgRes.ok) return [];
  const buf = Buffer.from(await imgRes.arrayBuffer());
  if (buf.length < 15000) return [];
  const mimeType = imgRes.headers.get("content-type") || "image/jpeg";
  const hoje = new Date().toISOString().split("T")[0];
  const padraoValidade = new Date(Date.now() + 3 * 86400000).toISOString().split("T")[0];

  const prompt = `Analise esta imagem de encarte de supermercado (${mercado}, Distrito Federal). Hoje é ${hoje}. Se a imagem não for um encarte/oferta de supermercado (ex: banner institucional), retorne []. Caso seja encarte, extraia TODOS os produtos da imagem que correspondam ou sejam equivalentes (mesmo tipo e peso aproximado) a algum item deste catálogo: ${JSON.stringify(CATALOGO_REF)}. Retorne APENAS um array JSON puro (sem markdown) no formato: [{"produto_id":"id_do_catalogo","marca":"marca_visivel_na_imagem","preco":12.99,"valido_ate":"YYYY-MM-DD"}]. Leia a data de validade no rodapé do encarte (ex: 18 a 21/12/26 -> 2026-12-21); se não achar, use "${padraoValidade}".`;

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
  if (!resp.ok) console.log("Erro Gemini HTTP " + resp.status + ":", JSON.stringify(json).slice(0, 250));
  const txt = json?.candidates?.[0]?.content?.parts?.[0]?.text || "[]";
  const limpo = txt.replace(/```json|```/g, "").trim();
  try {
    const parsed = JSON.parse(limpo);
    console.log("IA retornou:", parsed.length, "item(ns)", parsed.length ? JSON.stringify(parsed) : "");
    return parsed;
  } catch {
    console.log("Resposta bruta IA:", limpo.slice(0, 200));
    return [];
  }
}

async function salvarNoSupabase(itens, mercado) {
  for (const it of itens) {
    const ref = CATALOGO_REF.find(c => c.id === it.produto_id);
    const hojeStr = new Date().toISOString().split("T")[0];
    if (!ref || !it.preco || it.preco <= 0 || (it.valido_ate && it.valido_ate < hojeStr)) continue;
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
    const res = await fetch(`${SB_URL}/rest/v1/ofertas?on_conflict=produto_id,marca,mercado`, {
      method: "POST",
      headers: {
        "apikey": SB_KEY,
        "Authorization": `Bearer ${SB_KEY}`,
        "Content-Type": "application/json",
        "Prefer": "resolution=merge-duplicates,return=minimal"
      },
      body: JSON.stringify(payload)
    });
    console.log(`Gravado [${mercado}]: ${payload.produto_nome} (${payload.marca}) - R$ ${payload.preco} até ${payload.valido_ate} [HTTP ${res.status}]`);
  }
}

async function lerTexto(url, mercado) {
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  const txt = (await res.text()).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").slice(0, 15000);
  const hoje = new Date().toISOString().split("T")[0];
  const imgFake = "data:text/plain;base64," + Buffer.from(txt).toString("base64");
  return analisarEncarteComGemini(imgFake, mercado);
}
async function main() {
  if (!GEMINI_KEY) { console.error("GEMINI_API_KEY ausente."); process.exit(1); }
  for (const fonte of FONTES_DF) {
    console.log("Verificando encartes de:", fonte.mercado);
    if (fonte.tipo === "texto_html") { const it = await lerTexto(fonte.url, fonte.mercado); if (it.length) await salvarNoSupabase(it, fonte.mercado); continue; }
    const imagens = await extrairImagensDaPagina(fonte);
    console.log(`Imagens encontradas (${fonte.mercado}):`, imagens.length);
    for (const img of imagens) {
      console.log("Lendo:", img);
      const itens = await analisarEncarteComGemini(img, fonte.mercado);
      if (itens.length) await salvarNoSupabase(itens, fonte.mercado);
    }
  }
}

main();




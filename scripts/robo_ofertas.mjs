const SB_URL = "https://" + ["lufblcayskixprsynmpz", "supabase", "co"].join(".");
const SB_KEY = (process.env.SUPABASE_SECRET_KEY || "").replace(/\s+/g, "");
const GEMINI_KEY = (process.env.GEMINI_API_KEY || "").replace(/\s+/g, "");
const UA_ROBO = "feira-de-casa-robo/1.0 (+https://github.com/regidf30/feira-de-casa-rcbl)";

const CATALOGO_REF = [
  { id: "arroz", nome: "Arroz Branco 5kg", categoria: "Mercearia", marcas: ["Tio João", "Camil", "Cristal"] },
  { id: "feijao", nome: "Feijão Carioca 1kg", categoria: "Mercearia", marcas: ["Kicaldo", "Camil", "Broto Legal"] },
  { id: "oleo", nome: "Óleo de Soja 900ml", categoria: "Mercearia", marcas: ["Soya", "Liza", "Concordia"] },
  { id: "oleo_canola", nome: "Óleo de Canola 900ml", categoria: "Mercearia", marcas: ["Liza", "Soya", "Vitaliv", "Purilev"] },
  { id: "oleo_girassol", nome: "Óleo de Girassol 900ml", categoria: "Mercearia", marcas: ["Liza", "Soya", "Vitaliv"] },
  { id: "azeite", nome: "Azeite Extra Virgem 500ml", categoria: "Mercearia", marcas: ["Gallo", "Andorinha", "Borges"] },
  { id: "requeijao", nome: "Requeijão Cremoso 200g", categoria: "Laticínios", marcas: ["Vigor", "Itambé", "Piracanjuba"] },
  { id: "iogurte_natural", nome: "Iogurte Natural 170g", categoria: "Laticínios", marcas: ["Itambé", "Nestlé", "Vigor"] },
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
  { mercado: "Atacadão Dia a Dia", tipo: "playwright", url: "https://" + ["diaadiaatacadista", "com", "br"].join(".") + "/" },
  { mercado: "Super Veneza", tipo: "playwright", url: "https://" + ["ceilandia", "appsuperveneza", "com"].join(".") + "/promocoes" },
  { mercado: "Fort Atacadista", tipo: "playwright", url: "https://" + ["www", "fortatacadista", "com", "br"].join(".") + "/encartes/df/brasilia/ceilandia-75" },
  { mercado: "Assaí Atacadista", tipo: "playwright", url: "https://" + ["www", "assai", "com", "br"].join(".") + "/ofertas/distrito-federal/assai-brasilia-sia" },
  { mercado: "Tatico", tipo: "playwright", url: "https://" + ["taticobaratotododia", "com", "br"].join(".") + "/bsb" },
  { mercado: "Atacadão", tipo: "playwright", url: "https://" + ["www", "atacadao", "com", "br"].join(".") + "/folhetos" }
];

const INICIO = Date.now();
const MAX_TEMPO_MS = 14 * 60 * 1000;
const estourouTempo = () => Date.now() - INICIO > MAX_TEMPO_MS;
const dormir = ms => new Promise(r => setTimeout(r, ms));
const resumo = {};
const R = m => (resumo[m] ||= { midias: 0, lidas: 0, semOferta: 0, falhasIA: 0, gravados: 0, errosGravacao: 0, aviso: "" });
const NAO_ENCARTE = /logo|icon|favicon|avatar|sprite|svg|150x150|opengraph|bfi_thumb|cartao|cartoes|cart%C3%B5es|card|aceito|pagamento|payment|selo|badge|google-play|app-store|whatsapp|facebook|instagram|\/\d{1,3}x\d{1,3}\//i;
const TAMANHO_MIN_IMAGEM = 30000;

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
        } else console.log(`Aviso ${fonte.mercado}: ${rota.split("?")[0]} respondeu HTTP ${rApi.status}`);
      } catch (e) { console.log(`Aviso ${fonte.mercado}: ${e.message}`); }
    }
    return [...new Set(midias)].filter(u => !/Clube|_TO|_LEM|_GO\.pdf/i.test(u) && !NAO_ENCARTE.test(u)).slice(0, 8);
  }
  try {
    const resp = await fetchTimeout(fonte.url);
    if (resp.ok) {
      var html = await resp.text();
      console.log(`${fonte.mercado}: página respondeu HTTP ${resp.status} com ${html.length} caracteres`);
      midias.push(...[...html.matchAll(/https?:\/\/[^"'\s>]+\.(?:jpg|jpeg|png|webp|pdf)(?:\?[^"'\s>]*)?/gi)].map(m => m[0]));
    } else R(fonte.mercado).aviso = `página respondeu HTTP ${resp.status}`;
  } catch (e) { R(fonte.mercado).aviso = `página não abriu (${e.message})`; }
  if (R(fonte.mercado).aviso) console.log(`Aviso ${fonte.mercado}: ${R(fonte.mercado).aviso}`);
  const s3Fort = [...(html || "").matchAll(/https:\/\/osuper-ecommerce-fortatacadista[^"'\s>]+campanha[^"'\s>]+/gi)].map(m => m[0]); const imgBr = [...(html || "").matchAll(/url=([^&"'\s>]+)/gi)].map(m => { try { return decodeURIComponent(m[1]); } catch { return ""; } }).filter(u => /atacadao|encarte|tabloide/i.test(u)); return [...new Set([...s3Fort, ...imgBr, ...midias])].filter(u => !NAO_ENCARTE.test(u) && !/1200x630|compactada/i.test(u)).filter(u => /campanha|oferta|encarte|folheto|tabloide|jornal|promo|df|brasilia|ceilandia|taguatinga|uploads|media|assets/i.test(u)).slice(0, 8);
}


let MODELO_GEMINI_ATIVO = "";
async function resolverModeloGemini() {
  if (MODELO_GEMINI_ATIVO) return MODELO_GEMINI_ATIVO;
  const host = ["generativelanguage", "googleapis", "com"].join(".");
  try {
    const r = await fetchTimeout(`https://${host}/v1beta/models?key=${GEMINI_KEY}`, {}, 15000);
    if (r.ok) {
      const d = await r.json();
      const validos = (d.models || [])
        .filter(m => (m.supportedGenerationMethods || []).includes("generateContent") && /flash/i.test(m.name))
        .map(m => m.name.replace(/^models\//, ""));
      console.log("Modelos Gemini Flash disponiveis:", validos.join(", "));
      const pref = ["gemini-3.5-flash-lite", "gemini-3.5-flash", "gemini-3-flash-preview", "gemini-2.5-flash-lite"];
      MODELO_GEMINI_ATIVO = pref.find(p => validos.includes(p)) || validos[0] || "gemini-2.5-flash";
      console.log("Modelo Gemini selecionado:", MODELO_GEMINI_ATIVO);
      return MODELO_GEMINI_ATIVO;
    } else {
      console.log("Aviso listar modelos HTTP", r.status, (await r.text()).slice(0, 150));
    }
  } catch (e) { console.log("Aviso listar modelos Gemini:", e.message); }
  MODELO_GEMINI_ATIVO = "gemini-3.5-flash-lite";
  return MODELO_GEMINI_ATIVO;
}

async function chamarGemini(apiUrl, body) {
  const esperas = [3000, 8000, 15000];
  for (let t = 0; t <= esperas.length; t++) {
    try {
      const resp = await fetchTimeout(apiUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body }, 45000);
      const json = await resp.json().catch(() => ({}));
      if (resp.ok) return { ok: true, json };
      const temporario = [429, 500, 502, 503, 504].includes(resp.status);
      const vaiTentar = temporario && t < esperas.length && !estourouTempo();
      console.log(`Gemini HTTP ${resp.status} (${apiUrl.split("/models/")[1]?.split(":")[0]}): ${JSON.stringify(json).slice(0, 180)}${vaiTentar ? ` - tentando de novo em ${esperas[t] / 1000}s` : ""}`);
      if (!vaiTentar) return { ok: false };
    } catch (e) {
      console.log("Falha IA:", e.message);
      if (t === esperas.length || estourouTempo()) return { ok: false };
    }
    await dormir(esperas[t]);
  }
  return { ok: false };
}


async function abrirNavegadorDF(pw) {
  const browser = await pw.chromium.launch({
    headless: true,
    args: ["--disable-blink-features=AutomationControlled", "--no-sandbox", "--disable-dev-shm-usage"]
  });
  const ctx = await browser.newContext({
    viewport: { width: 1366, height: 1600 },
    locale: "pt-BR",
    timezoneId: "America/Sao_Paulo",
    geolocation: { latitude: -15.812, longitude: -48.107 },
    permissions: ["geolocation"],
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
  });
  await ctx.addInitScript(() => {
    Object.defineProperty(navigator, "webdriver", { get: () => undefined });
    try {
      localStorage.setItem("cep", "72215110");
      localStorage.setItem("postalCode", "72215-110");
      localStorage.setItem("uf", "DF");
    } catch {}
  });
  return { browser, ctx };
}

async function selecionarLojaDF(page, mercado) {
  try {
    const inpCep = page.locator('input[placeholder*="CEP" i], input[name*="cep" i], input[id*="cep" i]').first();
    if (await inpCep.isVisible({ timeout: 2000 }).catch(() => false)) {
      await inpCep.fill("72215110");
      await inpCep.press("Enter");
      await page.waitForTimeout(1800);
      const btnConfirm = page.locator('button:has-text("Confirmar"), button:has-text("Salvar"), button:has-text("Buscar"), button:has-text("Continuar")').first();
      if (await btnConfirm.isVisible({ timeout: 1500 }).catch(() => false)) {
        await btnConfirm.click().catch(() => {});
        await page.waitForTimeout(1500);
      }
    }
    if (/Dia a Dia/i.test(mercado)) {
      const btnCookie = page.locator('button:has-text("Concordar"), text=/Concordar \/ fechar/i').first();
      if (await btnCookie.isVisible({ timeout: 1500 }).catch(() => false)) await btnCookie.click().catch(() => {});
      const selDf = page.locator('text=/Distrito Federal/i').first();
      if (await selDf.isVisible({ timeout: 2000 }).catch(() => false)) { await selDf.click().catch(() => {}); await page.waitForTimeout(800); }
      const cardCei = page.locator('div, li, article').filter({ hasText: /Ceil[aâ]ndia Centro|Ceil[aâ]ndia QNN 9/i }).first();
      const btnSel = cardCei.locator('button:has-text("Selecionar"), a:has-text("Selecionar"), text=/Selecionar/i').first();
      if (await btnSel.isVisible({ timeout: 2500 }).catch(() => false)) {
        await btnSel.click().catch(() => {});
        await page.waitForTimeout(2500);
      }
    }
    if (/Assa[ií]/i.test(mercado)) {
      const selects = await page.locator("select").all();
      for (const s of selects) {
        const opts = await s.locator("option").allTextContents().catch(() => []);
        if (opts.some(o => /^DF$|Distrito Federal/i.test(o.trim()))) {
          await s.selectOption({ label: opts.find(o => /^DF$|Distrito Federal/i.test(o.trim())) }).catch(() => {});
          await page.waitForTimeout(1200);
        }
      }
      const selects2 = await page.locator("select").all();
      for (const s of selects2) {
        const opts = await s.locator("option").allTextContents().catch(() => []);
        const reg = opts.find(o => /Bras[ií]lia|Ceil[aâ]ndia/i.test(o));
        if (reg) { await s.selectOption({ label: reg }).catch(() => {}); await page.waitForTimeout(1200); }
      }
      const selects3 = await page.locator("select").all();
      for (const s of selects3) {
        const opts = await s.locator("option").allTextContents().catch(() => []);
        const lj = opts.find(o => /Ceil[aâ]ndia/i.test(o));
        if (lj) { await s.selectOption({ label: lj }).catch(() => {}); await page.waitForTimeout(1000); }
      }
      const btnConf = page.locator('button:has-text("Confirmar"), a:has-text("Confirmar")').first();
      if (await btnConf.isVisible({ timeout: 1500 }).catch(() => false)) {
        await btnConf.click().catch(() => {});
        await page.waitForTimeout(2500);
      }
    }
  } catch {}
}

async function capturarComPlaywright(fonte) {
  let pw;
  try { pw = await import("playwright"); } catch { R(fonte.mercado).aviso = "Playwright not installed"; console.log("Aviso " + fonte.mercado + ": Playwright indisponivel"); return []; }
  const capturas = [];
  const browser = await pw.chromium.launch({ headless: true });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 1800 }, locale: "pt-BR", userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36" });
    const page = await ctx.newPage();
    const imgsHd = [];
    page.on("response", async (res) => {
      try {
        const u = res.url();
        const ct = res.headers()["content-type"] || "";
        if (/campanha|encarte|tabloide|folheto|jornal|oferta/i.test(u) && ct.startsWith("image/") && !/1200x630|logo|icon|banner-passai|sol-|compactada/i.test(u)) {
          const b = await res.body();
          if (b.length > 25000) imgsHd.push("data:image/jpeg;base64," + b.toString("base64"));
        }
      } catch {}
    });
    await page.goto(fonte.url, { waitUntil: "domcontentloaded", timeout: 35000 });
    await selecionarLojaDF(page, fonte.mercado);
    await page.waitForSelector('text=/R\\$\\s*\\d/', { timeout: 14000 }).catch(() => {});
    await page.waitForTimeout(2500);
    for (let s = 1; s <= 5; s++) { await page.evaluate(y => window.scrollTo(0, y * 1200), s); await page.waitForTimeout(800); }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(600);

    if (fonte.mercado === "Fort Atacadista") {
      const thumbs = await page.locator('img[src*="campanha"]').all();
      for (let i = 0; i < Math.min(thumbs.length, 4); i++) {
        try { await thumbs[i].click({ timeout: 2500 }); await page.waitForTimeout(2000); } catch {}
      }
    }

        const imgsDom = await page.evaluate(() => {
      return [...document.querySelectorAll("img")]
        .filter(im => (im.naturalWidth >= 500 && im.naturalHeight >= 500) || (im.width >= 450 && im.height >= 450))
        .map(im => im.currentSrc || im.src)
        .filter(u => u && /^https?:\/\//.test(u) && !/logo|icon|banner-desktop|banner-mobile|banner-tablet|natal|ano-novo|fim-de-ano|cartao|passai/i.test(u));
    });
    for (const uImg of [...new Set(imgsDom)].slice(0, 4)) {
      if (!imgsHd.includes(uImg)) capturas.push(uImg);
    }

    const txtVisivel = await page.evaluate(() => document.body.innerText || "");
    const linhasPreco = txtVisivel.split("\n").map(l => l.trim()).filter(Boolean);
    const blocoTxt = linhasPreco.join(" | ").slice(0, 24000);
        console.log(fonte.mercado + ": texto capturado = " + blocoTxt.length + " chars | imgsHD = " + imgsHd.length + " | imgsDOM = " + imgsDom.length);
        const linksPdf = await page.evaluate(() => [...document.querySelectorAll('a[href*=".pdf" i], iframe[src*=".pdf" i]')].map(e => e.href || e.src).filter(u => u && /^https?:\/\//.test(u) && !/Clube|_TO|_LEM|_GO|_BA/i.test(u)));
    for (const uPdf of [...new Set(linksPdf)].slice(0, 3)) {
      capturas.push(uPdf);
    }
    console.log("  [DIAG " + fonte.mercado + "] URL final:", page.url());
    console.log("  [DIAG " + fonte.mercado + "] Amostra texto (250c):", blocoTxt.slice(0, 250));
    if (linksPdf.length) console.log("  [DIAG " + fonte.mercado + "] PDFs:", [...new Set(linksPdf)].slice(0, 4).join(" | "));
    if (imgsDom.length) console.log("  [DIAG " + fonte.mercado + "] ImgsDOM:", [...new Set(imgsDom)].slice(0, 3).join(" | "));

    if (/R\$\s*\d/.test(blocoTxt) && blocoTxt.length > 400) {
      capturas.push("data:text/plain;base64," + Buffer.from(blocoTxt).toString("base64"));
    }
    if (imgsHd.length) {
      capturas.push(...imgsHd.slice(0, 4));
    }
    if (!capturas.length) {
      const altTotal = await page.evaluate(() => Math.min(document.body.scrollHeight || 3000, 4800));
      for (let y = 120; y < altTotal && capturas.length < 3; y += 1550) {
        const shot = await page.screenshot({ type: "jpeg", quality: 88, clip: { x: 0, y, width: 1366, height: 1550 } });
        capturas.push("data:image/jpeg;base64," + shot.toString("base64"));
      }
    }
  } catch (e) { R(fonte.mercado).aviso = "Chromium erro: " + e.message.slice(0, 80); console.log("Aviso " + fonte.mercado + ":", e.message); }
  finally { await browser.close(); }
  return capturas.slice(0, 4);
}
async function analisarMidiaComGemini(midiaUrl, mercado) {
  let buf, mimeType;
  if (midiaUrl.startsWith("data:")) {
    mimeType = (midiaUrl.match(/^data:([^;]+);/) || [])[1] || "text/plain";
    buf = Buffer.from(midiaUrl.split(",")[1], "base64");
  } else {
    try {
      const res = await fetchTimeout(midiaUrl, { headers: { Referer: new URL(midiaUrl).origin + "/", Accept: "image/*,application/pdf,*/*" } }, 25000);
      if (!res.ok) { console.log(`Imagem não abriu (HTTP ${res.status})`); return { itens: [], falhou: false }; }
      buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < TAMANHO_MIN_IMAGEM || buf.length > 8 * 1024 * 1024) { console.log(`Ignorada (tamanho ${buf.length} bytes, não parece encarte)`); return { itens: [], falhou: false }; }
      mimeType = (res.headers.get("content-type") || "").split(";")[0].trim() || (midiaUrl.toLowerCase().endsWith(".pdf") ? "application/pdf" : "image/jpeg");
    } catch (e) { console.log(`Imagem não abriu (${e.message})`); return { itens: [], falhou: false }; }
  }

  const hoje = new Date().toISOString().split("T")[0];
  const padraoValidade = new Date(Date.now() + 3 * 86400000).toISOString().split("T")[0];
  const prompt = `Analise este encarte ou catálogo online de supermercado (${mercado}, Distrito Federal). Hoje é ${hoje}. Se não houver produtos de supermercado com preço real, retorne []. Extraia TODOS os produtos com preço real visível (tanto em promoção quanto preço normal de prateleira). Inclua "em_promo":true se estiver em oferta/desconto ou "em_promo":false se for preço regular. Se equivaler a algum item de ${JSON.stringify(CATALOGO_REF.map(c=>({id:c.id,nome:c.nome})))}, use o mesmo produto_id; senão, deixe produto_id vazio "". Formato JSON: [{"produto_id":"","produto_nome":"Nome completo e peso","categoria":"Mercearia","marca":"Marca","preco":12.99,"valido_ate":"YYYY-MM-DD"}]. Leia a validade no rodapé; se não houver, use "${padraoValidade}".`;

  const hostGoogle = ["generativelanguage", "googleapis", "com"].join(".");
  const modelo = await resolverModeloGemini();
  const apiUrl = `https://${hostGoogle}/v1beta/models/${modelo}:generateContent?key=${GEMINI_KEY}`;
  const body = JSON.stringify({
    generationConfig: { responseMimeType: "application/json", temperature: 0.1 },
    contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: mimeType, data: buf.toString("base64") } }] }]
  });
  const r = await chamarGemini(apiUrl, body);
  if (!r.ok) return { itens: [], falhou: true };
  try {
    const parsed = JSON.parse(r.json?.candidates?.[0]?.content?.parts?.[0]?.text || "[]");
    const itens = Array.isArray(parsed) ? parsed : [];
    console.log("IA retornou:", itens.length, "item(ns)");
    return { itens, falhou: false };
  } catch (e) { console.log("Resposta da IA ilegível:", e.message); return { itens: [], falhou: true }; }
}


function normalizarCategoriaRobo(cat) {
  const s = String(cat || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  if (/horti|fruta|verdura|legume|flv/.test(s)) return "Hortifrúti";
  if (/carne|acougue|ave|frango|peix|frio|embutido|suin|bovin|congelad/.test(s)) return "Carnes e Frios";
  if (/laticin|leite|queijo|iogurte|manteiga/.test(s)) return "Laticínios";
  if (/padaria|pao|matina|biscoit|confeit/.test(s)) return "Padaria";
  if (/bebida|vinho|espumante|cerveja|suco|refri/.test(s)) return "Bebidas";
  if (/limpeza|lar|lavagem|detergente|sabao/.test(s)) return "Limpeza";
  if (/higiene|perfumaria|pessoal|banho/.test(s)) return "Higiene";
  if (/mercearia|cesta|basico|alimento|grao|massa/.test(s)) return "Mercearia";
  return "Outros";
}

async function salvarNoSupabase(itens, mercado) {
  const hojeStr = new Date().toISOString().split("T")[0];
  for (const it of itens) {
    const ref = CATALOGO_REF.find(c => c.id === it.produto_id); const nomeFinal = ref ? ref.nome : String(it.produto_nome || "").trim(); const pidFinal = ref ? ref.id : ("enc_" + nomeFinal.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 42)); if (!nomeFinal || !it.preco || Number(it.preco) <= 0 || (it.valido_ate && it.valido_ate < hojeStr)) continue; const payload = { produto_id: pidFinal, produto_nome: nomeFinal, categoria: ref ? ref.categoria : (it.categoria || "Mercearia"), marca: String(it.marca || (ref ? ref.marcas[0] : "Diversos")).trim(), mercado, preco: Number(it.preco), valido_ate: it.valido_ate, em_promo: it.em_promo !== false };
    const res = await fetchTimeout(`${SB_URL}/rest/v1/ofertas?on_conflict=produto_id,marca,mercado`, {
      method: "POST",
      headers: { "User-Agent": UA_ROBO, apikey: SB_KEY, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) { process.exitCode = 1; R(mercado).errosGravacao++; console.error(`ERRO ao gravar [${mercado}] ${payload.produto_nome}: HTTP ${res.status}`); continue; }
    R(mercado).gravados++;
    console.log(`Gravado [${mercado}]: ${payload.produto_nome} (${payload.marca}) - R$ ${payload.preco} até ${payload.valido_ate} [HTTP ${res.status}]`);
  }
}

async function verificarBanco() {
  if (/^sb_publishable_/.test(SB_KEY)) { console.error("ERRO: a chave configurada é a PÚBLICA. Use a chave que começa com sb_secret_."); process.exit(1); }
  const res = await fetchTimeout(`${SB_URL}/rest/v1/ofertas?select=produto_id&limit=1`, { headers: { "User-Agent": UA_ROBO, apikey: SB_KEY } });
  if (!res.ok) {
    const corpo = (await res.text().catch(() => "")).slice(0, 200);
    console.error(`ERRO: o banco recusou a chave (HTTP ${res.status}). Chave lida: começa com "${SB_KEY.slice(0, 10)}", ${SB_KEY.length} caracteres. Resposta: ${corpo}`);
    process.exit(1);
  }
  console.log("Banco: chave aceita.");
}

async function processarImagens(fonte, midias) {
  for (const m of midias) {
    if (estourouTempo()) { console.log("Tempo limite do robô atingido; as imagens restantes ficam para a próxima execução."); R(fonte.mercado).aviso ||= "tempo esgotado"; return; }
    console.log("Lendo:", m);
    const { itens, falhou } = await analisarMidiaComGemini(m, fonte.mercado);
    R(fonte.mercado).lidas++;
    if (falhou) R(fonte.mercado).falhasIA++;
    else if (!itens.length) R(fonte.mercado).semOferta++;
    if (itens.length) await salvarNoSupabase(itens, fonte.mercado);
  }
}

function imprimirResumo() {
  console.log("\n===== RESUMO =====");
  let total = 0;
  for (const [m, x] of Object.entries(resumo)) {
    total += x.gravados;
    console.log(`${m}: imagens ${x.midias} | lidas ${x.lidas} | sem oferta ${x.semOferta} | falhas da IA ${x.falhasIA} | gravados ${x.gravados}${x.errosGravacao ? ` | ERROS de gravação ${x.errosGravacao}` : ""}${x.aviso ? ` | aviso: ${x.aviso}` : ""}`);
    if (!x.gravados) console.log(`::warning::${m}: nenhuma oferta gravada${x.falhasIA ? ` (${x.falhasIA} falha(s) da IA)` : x.aviso ? ` (${x.aviso})` : ""}`);
  }
  console.log(`Total gravado: ${total}`);
  if (!total) console.log("::warning::Nenhuma oferta foi gravada nesta execução.");
}

const ESSENCIAIS_BUSCA = [
  "arroz branco 5kg", "feijao carioca 1kg", "feijao preto 1kg", "oleo de soja 900ml", "azeite 500ml",
  "cafe 500g", "acucar 5kg", "macarrao 500g", "molho de tomate", "flocao de milho 400g", "milho verde lata",
  "leite 1l", "requeijao", "queijo mucarela", "manteiga 200g",
  "ovos", "peito de frango 1kg", "carne moida", "linguica",
  "sabao em po", "detergente 500ml", "agua sanitaria 2l", "papel higienico"
];
const LOJAS_REGULARES = [
  { mercado: "Fort Atacadista", url: "https://" + ["www", "deliveryfort", "com", "br"].join(".") },
  { mercado: "Super Veneza", url: "https://" + ["ceilandia", "appsuperveneza", "com"].join(".") },
  { mercado: "Atacadão", url: "https://" + ["www", "atacadao", "com", "br"].join(".") }, { mercado: "Atacadão Dia a Dia", url: "https://" + ["www", "diaadiaonline", "com", "br"].join(".") }
];

function resumirJsonProdutos(txtJson) {
  try {
    const data = JSON.parse(txtJson);
    const edges = data?.data?.search?.products?.edges; const arr = Array.isArray(edges) ? edges.map(e => e.node) : (Array.isArray(data) ? data : (data?.products || data?.data?.products || data?.items || []));
    if (!Array.isArray(arr) || !arr.length) return "";
    const linhas = [];
    for (const p of arr) {
      const nome = p.productName || p.name || p.nome;
      const marca = (typeof p.brand === "object" ? p.brand?.name : p.brand) || p.marca || "";
      const offer = p.offers?.offers?.[0] || p.items?.[0]?.sellers?.[0]?.commertialOffer || p;
      const preco = Number(offer?.promotionalPrice ?? offer?.Price ?? offer?.price ?? offer?.preco ?? 0);
      const lista = Number(offer?.ListPrice ?? offer?.listPrice ?? 0);
      if (nome && preco > 0) {
        const promoTag = lista > preco ? ` (De R$ ${lista.toFixed(2)} - PROMO)` : "";
        linhas.push(`${nome} | Marca: ${marca} | R$ ${preco.toFixed(2)}${promoTag}`);
      }
    }
    return linhas.join("\n");
  } catch { return ""; }
}

async function coletarPrecosRegulares() {
  let pw; try { pw = await import("playwright"); } catch { return; }
  const valReg = new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0];
  const { browser, ctx } = await abrirNavegadorDF(pw);
  try {
    await ctx.route("**/*", r => ["font", "media"].includes(r.request().resourceType()) ? r.abort() : r.continue());
    for (const loja of LOJAS_REGULARES) {
      if (estourouTempo()) break;
      const p = await ctx.newPage();
      let textoLojas = "";
      const jsonCapturados = [];
      p.on("response", async (res) => {
        try {
          const u = res.url();
          const ct = res.headers()["content-type"] || "";
          if (ct.includes("json") && /search|product|catalog|item|busca|graphql|osuper|offer|vitrine/i.test(u)) {
            const txtJson = await res.text();
            if (txtJson.length > 200 && !/holidayName|schedules/i.test(txtJson) && /price|preco|valor|listPrice|productName/i.test(txtJson)) {
              const limpo = resumirJsonProdutos(txtJson);
              jsonCapturados.push(limpo || txtJson.slice(0, 2500));
            }
          }
        } catch {}
      });
      try {
        await p.goto(loja.url, { waitUntil: "domcontentloaded", timeout: 22000 });
        await selecionarLojaDF(p, loja.mercado);
        for (const termo of ESSENCIAIS_BUSCA) {
          if (estourouTempo()) break;
          const inp = p.locator('input[type="search"], input[placeholder*="busc" i], input[placeholder*="procur" i], input[placeholder*="encontr" i]').first();
          if (await inp.isVisible({ timeout: 2000 }).catch(() => false)) {
            await inp.fill("");
            await inp.fill(termo);
            await inp.press("Enter");
          } else {
            const rotaBusca = loja.url.includes("superveneza") ? ("/?search=" + encodeURIComponent(termo)) : ("/busca?q=" + encodeURIComponent(termo));
            await p.goto(loja.url + rotaBusca, { waitUntil: "domcontentloaded", timeout: 14000 }).catch(() => {});
          }
          await p.waitForSelector('text=/R\$\s*\d/', { timeout: 5000 }).catch(() => {});
          await p.waitForTimeout(900);
          const txt = await p.evaluate(() => (document.body.innerText || "").split("\n").map(l => l.trim()).filter(Boolean).join(" | ").slice(0, 2200));
          if (/R\$\s*\d/.test(txt)) textoLojas += `\n[BUSCA: ${termo}] ${txt}`;
        }
      } catch {} finally { await p.close().catch(() => {}); }
      const brutoTotal = (jsonCapturados.join("\n") + "\n" + textoLojas).trim();
            console.log(`Regulares ${loja.mercado}: ${textoLojas.length} chars tela | ${jsonCapturados.length} JSON(s) API`);
      if (!brutoTotal.length) {
        console.log(`  [DIAG Regulares ${loja.mercado}] Nenhum dado capturado na URL: ${loja.url}`);
      } else {
        console.log(`  [DIAG Regulares ${loja.mercado}] Amostra (220c): ${brutoTotal.slice(0, 220).replace(/\s+/g, " ")}`);
      }
      if (brutoTotal.length > 250) {
        const fatias = [brutoTotal.slice(0, 22000)];
        if (brutoTotal.length > 22000) fatias.push(brutoTotal.slice(22000, 44000));
        for (const fatia of fatias) {
          if (estourouTempo()) break;
          const b64 = "data:text/plain;base64," + Buffer.from(fatia).toString("base64");
          const { itens } = await analisarMidiaComGemini(b64, loja.mercado);
          if (itens.length) {
            await salvarNoSupabase(itens.map(i => ({ ...i, valido_ate: i.valido_ate || valReg, em_promo: Boolean(i.em_promo) })), loja.mercado);
          }
        }
      }
    }
  } finally { await browser.close(); }
}async function main() {
  if (!SB_KEY) { console.error("SUPABASE_SECRET_KEY ausente."); process.exit(1); }
  if (!GEMINI_KEY) { console.error("GEMINI_API_KEY ausente."); process.exit(1); }
  await verificarBanco();
  for (const fonte of FONTES_DF) {
    console.log("Verificando encartes de:", fonte.mercado);
    R(fonte.mercado);
    if (fonte.tipo === "playwright") { const midiasPw = await capturarComPlaywright(fonte); R(fonte.mercado).midias = midiasPw.length; await processarImagens(fonte, midiasPw); continue; }
    if (fonte.tipo === "texto_html") {
      try {
        const rTxt = await fetchTimeout(fonte.url, {}, 20000);
        if (rTxt.ok) {
          const limpo = (await rTxt.text()).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").slice(0, 15000);
          console.log(`${fonte.mercado}: texto útil da página = ${limpo.length} caracteres`);
          if (limpo.length < 500) { R(fonte.mercado).aviso = "página quase sem texto (provavelmente carrega por JavaScript)"; console.log(`Aviso ${fonte.mercado}: ${R(fonte.mercado).aviso}`); continue; }
          const b64 = "data:text/plain;base64," + Buffer.from(limpo).toString("base64");
          const { itens, falhou } = await analisarMidiaComGemini(b64, fonte.mercado);
          R(fonte.mercado).lidas++;
          if (falhou) R(fonte.mercado).falhasIA++; else if (!itens.length) R(fonte.mercado).semOferta++;
          if (itens.length) await salvarNoSupabase(itens, fonte.mercado);
        } else { R(fonte.mercado).aviso = `página respondeu HTTP ${rTxt.status}`; console.log(`Aviso ${fonte.mercado}: ${R(fonte.mercado).aviso}`); }
      } catch (e) { R(fonte.mercado).aviso = `erro (${e.message})`; console.log("Aviso texto:", e.message); }
      continue;
    }
    const midias = await extrairMidiasDaPagina(fonte);
    R(fonte.mercado).midias = midias.length;
    console.log(`Mídias encontradas (${fonte.mercado}):`, midias.length);
    await processarImagens(fonte, midias);
  }
  await coletarPrecosRegulares();
  imprimirResumo();
}
main();

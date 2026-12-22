// Diagnóstico somente de LEITURA: não grava nada no banco.
// Mostra, para cada mercado, se o site tem loja online com preço consultável.
const UA = "feira-de-casa-diagnostico/1.0 (+https://github.com/regidf30/feira-de-casa-rcbl)";
const MERCADOS = [
  { nome: "Atacadão Dia a Dia", host: "diaadiaatacadista.com.br" },
  { nome: "Super Veneza", host: "ceilandia.appsuperveneza.com" },
  { nome: "Fort Atacadista", host: "www.fortatacadista.com.br" },
  { nome: "Assaí Atacadista", host: "www.assai.com.br" },
  { nome: "Tatico", host: "taticobaratotododia.com.br" },
  { nome: "Atacadão", host: "www.atacadao.com.br" }
];
const PLATAFORMAS = [
  ["VTEX", /vtex|vteximg|vtexassets|__RUNTIME__/i], ["osuper", /osuper/i], ["Shopify", /cdn\.shopify|Shopify\./i],
  ["WooCommerce", /woocommerce/i], ["WordPress", /wp-content|wp-json/i], ["Magento", /Magento|mage-/i],
  ["Linx/Wake", /linximpulse|fbits|wakecommerce/i], ["Next.js", /__NEXT_DATA__|_next\/static/i]
];

async function pedir(url, ms = 12000) {
  try {
    const r = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json,text/html,*/*" }, signal: AbortSignal.timeout(ms), redirect: "follow" });
    const texto = await r.text().catch(() => "");
    return { ok: r.ok, status: r.status, tipo: (r.headers.get("content-type") || "").split(";")[0], texto, url: r.url };
  } catch (e) { return { ok: false, status: 0, erro: e.cause?.code || e.message, texto: "", tipo: "" }; }
}

async function testar(m) {
  const base = "https://" + m.host;
  const res = { mercado: m.nome, host: m.host, site: "", plataforma: "", robots: "", vtex: "", exemplo: "" };

  const home = await pedir(base + "/");
  res.site = home.status ? `HTTP ${home.status}` : `falhou (${home.erro})`;
  if (home.texto) res.plataforma = PLATAFORMAS.filter(([, re]) => re.test(home.texto)).map(([n]) => n).join(", ") || "não identificada";

  const rb = await pedir(base + "/robots.txt");
  if (rb.ok && /user-agent/i.test(rb.texto)) {
    const bloqueios = rb.texto.split(/\r?\n/).filter(l => /^\s*disallow\s*:\s*\S/i.test(l)).map(l => l.split(":")[1].trim());
    const api = bloqueios.filter(b => /api|catalog|search|busca|\?/i.test(b));
    res.robots = `${bloqueios.length} regra(s) Disallow${api.length ? "; relacionadas a busca/API: " + api.slice(0, 4).join(" ") : ""}`;
  } else res.robots = rb.status ? `sem robots.txt útil (HTTP ${rb.status})` : "não abriu";

  const v = await pedir(base + "/api/catalog_system/pub/products/search?ft=arroz&_from=0&_to=2");
  if (v.ok && /json/i.test(v.tipo)) {
    try {
      const lista = JSON.parse(v.texto);
      if (Array.isArray(lista) && lista.length) {
        const p = lista[0], it = p.items?.[0], of = it?.sellers?.[0]?.commertialOffer;
        res.vtex = `SIM, ${lista.length} produto(s) de teste`;
        res.exemplo = `${p.productName} | marca ${p.brand} | EAN ${it?.ean || "?"} | preço R$ ${of?.Price ?? "?"} | disponível ${of?.IsAvailable ?? "?"}`;
      } else res.vtex = "API respondeu, mas sem produtos (pode depender de CEP/região)";
    } catch { res.vtex = "resposta não é JSON válido"; }
  } else res.vtex = v.status ? `não (HTTP ${v.status})` : `falhou (${v.erro})`;
  return res;
}

const resultados = [];
for (const m of MERCADOS) {
  console.log(`\n--- ${m.nome} (${m.host})`);
  const r = await testar(m);
  console.log(`Site: ${r.site}\nPlataforma: ${r.plataforma || "-"}\nrobots.txt: ${r.robots}\nAPI de preços (VTEX): ${r.vtex}${r.exemplo ? "\nExemplo: " + r.exemplo : ""}`);
  resultados.push(r);
}
console.log("\n===== RESUMO DO DIAGNÓSTICO =====");
for (const r of resultados) {
  const util = r.vtex.startsWith("SIM");
  console.log(`${util ? "[USÁVEL]" : "[SEM API]"} ${r.mercado}: site ${r.site} | ${r.plataforma || "-"} | preços online: ${r.vtex}`);
  if (util) console.log(`::notice::${r.mercado}: loja online com preços consultáveis`);
  else console.log(`::warning::${r.mercado}: sem API de preços encontrada (${r.vtex})`);
}
console.log("\nObs.: preço online pode diferir do preço da loja física. Antes de usar, confira os termos de uso de cada site.");
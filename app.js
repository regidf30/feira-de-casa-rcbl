const { useState, useMemo, useEffect, useRef } = React;
const _wikiCache = JSON.parse(localStorage.getItem("rcbl_wiki_imgs") || "{}");
function FotoProduto({ prod, icone }) {
  const isLocal = !String(prod.id).startsWith("prod_");
  const [url, setUrl] = useState(isLocal ? `./img/${prod.id}.jpg?v=55` : (_wikiCache[prod.id] || ""));
  useEffect(() => {
    if (isLocal || _wikiCache[prod.id]) return;
    const q = encodeURIComponent(prod.nome.replace(/\d+(kg|g|ml|l|un)/gi, "").trim());
    const api = "https://commons." + "wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=filetype:bitmap+" + q + "&gsrnamespace=6&gsrlimit=1&prop=imageinfo&iiprop=url&iiurlwidth=240&format=json&origin=*";
    fetch(api).then(r => r.json()).then(d => {
      const pages = Object.values(d?.query?.pages || {});
      const img = pages[0]?.imageinfo?.[0]?.thumburl;
      if (img) { _wikiCache[prod.id] = img; localStorage.setItem("rcbl_wiki_imgs", JSON.stringify(_wikiCache)); setUrl(img); }
    }).catch(() => {});
  }, [prod.id]);
  return url ? <img src={url} alt={prod.nome} onError={() => setUrl("")} className="h-24 w-full object-contain bg-white p-1 mb-1 brightness-105 contrast-105 saturate-125" loading="lazy" /> : <div className="text-3xl my-1">{icone}</div>;
}
const APP_VERSAO = "135";

const normalizarCategoria = (cat) => {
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
};

const HOJE_ISO = () => new Date().toISOString().split("T")[0];
const CHAVES_META = ["promo", "validades", "fontes", "datas"];
function idadeDias(d) {
  if (!d) return null;
  let iso = String(d); const m = iso.match(/^(\d{2})\/(\d{2})\/(\d{4})$/); if (m) iso = m[3] + "-" + m[2] + "-" + m[1];
  const t = Date.parse(iso + "T12:00:00"); return isNaN(t) ? null : Math.floor((Date.now() - t) / 86400000);
}
const fonteConfiavel = (f) => f === "nuvem" || f === "voce" || f === "referencia";
const rotuloFonte = (f) => f === "referencia" ? "preço normal" : f === "antigo" ? "desatualizado" : "confirmado";
// Lê o preço de UMA marca em UM mercado. Nunca completa com outro mercado ou outra marca.
function lerPrecoMarca(prod, mercado, marca) {
  const tab = prod && prod.precos && prod.precos[mercado];
  if (!tab || typeof tab[marca] !== "number") return null;
  const val = (tab.validades || {})[marca];
  // Mantem ultimo preco real mesmo apos validade
  let fonte = (tab.fontes || {})[marca] || (val ? "nuvem" : "referencia");
  const dataPreco = (tab.datas || {})[marca] || null;
  if (fonte === "voce") { const idade = idadeDias(dataPreco); if (idade !== null) { if (idade > 60) return null; if (idade > 14) fonte = "antigo"; } }
  return { preco: tab[marca], marcaUsada: marca, fonte, data: dataPreco, validoAte: val || null, emPromo: (tab.promo || []).includes(marca) && (!val || val >= HOJE_ISO()) };
}
function chaveFamilia(p) {
  const n = (p?.nome || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  if (/condensado|creme de leite|leite em po|fermentado|chamyto/.test(n)) return "sub:" + p.id;
  if (/14,5kg|facial|atum|oliva|toalha|aluminio|higienico/.test(n)) return "sub:" + p.id;
  const base = n.split(/[^a-z]+/).find(w => w.length >= 4 && !["posta", "pack", "leve", "tipo", "extra", "papel"].includes(w));
  return (p?.categoria || "") + ":" + (base || p?.id || "");
}function resolverVariacao(prod, marcaPedida, catLista) {
  if (!prod || !marcaPedida || !marcaPedida.includes("::")) return { prodAlvo: prod, marcaAlvo: marcaPedida };
  const [vid, vmc] = marcaPedida.split("::");
  const pEncontrado = (catLista || []).find(x => x.id === vid);
  return { prodAlvo: pEncontrado || { id: vid, precos: prod.precos, marcas: [vmc] }, marcaAlvo: vmc };
}
function melhorPrecoProduto(prod, mercado, marcaPedida, catLista) {
  const { prodAlvo, marcaAlvo } = resolverVariacao(prod, marcaPedida, catLista);
  if (marcaAlvo !== "Qualquer marca") return lerPrecoMarca(prodAlvo, mercado, marcaAlvo);
  let melhor = null;
  (prodAlvo.marcas || []).forEach(m => { const r = lerPrecoMarca(prodAlvo, mercado, m); if (r && (!melhor || r.preco < melhor.preco)) melhor = r; });
  return melhor;
}// Remove preços de referência copiados. Mercado "copiador" = aparece com tabela idêntica a outros 2 ou mais mercados em algum produto.
// Em grupos de 3 ou mais, todos perdem o preço de referência; em pares com 2 ou mais marcas, só perde quem é copiador em outros produtos.
function sanearCatalogo(cat) {
  const lista = cat || [];
  const agrupar = (p) => {
    const grupos = {};
    Object.entries(p.precos || {}).forEach(([mk, tab]) => {
      const sig = JSON.stringify(Object.fromEntries(Object.entries(tab || {}).filter(([k]) => k === "promo" || !CHAVES_META.includes(k))));
      (grupos[sig] = grupos[sig] || []).push(mk);
    });
    return Object.values(grupos).filter(g => g.length > 1);
  };
  const copiadores = new Set();
  lista.forEach(p => agrupar(p).forEach(g => { if (g.length >= 3) g.forEach(mk => copiadores.add(mk)); }));
  return lista.map(p => {
    const precos = { ...(p.precos || {}) };
    agrupar(p).forEach(g => {
      const nPrecos = Object.entries(precos[g[0]] || {}).filter(([, v]) => typeof v === "number").length;
      let alvo = [];
      if (g.length >= 3) alvo = g;
      else if (nPrecos >= 2) alvo = g.filter(mk => copiadores.has(mk));
      alvo.forEach(mk => {
        const tab = { ...precos[mk] }; let mudou = false;
        (p.marcas || []).forEach(m => { if (typeof tab[m] === "number" && !(tab.fontes || {})[m] && !(tab.validades || {})[m]) { delete tab[m]; mudou = true; } });
        if (mudou) precos[mk] = tab;
      });
    });
    return { ...p, precos };
  });
}

function App() {
  const [ra, setRa] = useState(() => localStorage.getItem("rcbl_ra") || "Ceilândia");
  const [catalogo, setCatalogo] = useState(() => {
    try { const s = JSON.parse(localStorage.getItem("rcbl_catalogo")); if (s && s.length >= CATALOGO.length) return s.map(p => { const ref = CATALOGO.find(c => c.id === p.id); return ref ? { ...p, marcas: [...new Set([...ref.marcas, ...p.marcas])], precos: Object.fromEntries(Object.entries(ref.precos).map(([mk, tb]) => [mk, { ...tb, ...(p.precos[mk] || {}) }])) } : p; }); } catch {} try { const s = localStorage.getItem("rcbl_catalogo"); return s ? JSON.parse(s) : CATALOGO; } catch { return CATALOGO; } });
  const [busca, setBusca] = useState("");
  const [catAtiva, setCatAtiva] = useState("Todas"); const [verTodosProds, setVerTodosProds] = useState(false); const resumoRef = useRef(null);
  const [aberto, setAberto] = useState(null);
  const [verMista, setVerMista] = useState(false);
  const [modalColab, setModalColab] = useState(false);
  const [abaColab, setAbaColab] = useState("scanner");
  const [aviso, setAviso] = useState(""); const [nuvemOk, setNuvemOk] = useState(false); const [validade, setValidade] = useState(() => (new Date(Date.now() + 4 * 86400000).toISOString().split("T")[0]));
  const [scanStatus, setScanStatus] = useState("");
  const [textoExtraido, setTextoExtraido] = useState("");
  const [itensEncarte, setItensEncarte] = useState([]);
  const [cameraAtiva, setCameraAtiva] = useState(false);
  const scannerRef = useRef(null);
  const [formPreco, setFormPreco] = useState({ mercado: "Atacadão Dia a Dia", prodId: "arroz", marca: "Tio João", valor: "", promo: false });
  const [formNovo, setFormNovo] = useState({ nome: "", categoria: "Mercearia", marcasTxt: "", mercado: "Atacadão Dia a Dia", valor: "", promo: true });
  const [lista, setLista] = useState(() => { try { const s = localStorage.getItem("rcbl_lista"); return s ? JSON.parse(s) : [{ id: "arroz", marca: "Tio João", qtd: 2 }, { id: "feijao", marca: "Qualquer marca", qtd: 3 }, { id: "cafe", marca: "Pilão", qtd: 2 }]; } catch { return []; } });
  useEffect(() => { localStorage.setItem("rcbl_ra", ra); }, [ra]);
  useEffect(() => { localStorage.setItem("rcbl_lista", JSON.stringify(lista)); }, [lista]);
  useEffect(() => { setCatalogo(prev => sanearCatalogo(prev)); }, []);
  useEffect(() => { localStorage.setItem("rcbl_catalogo", JSON.stringify(catalogo)); }, [catalogo]);
    const aplicarOfertasNuvem = (listaNuvem) => {
    if (!listaNuvem || !listaNuvem.length) return;
    setCatalogo(prev => {
      let base = [...prev];
      listaNuvem.forEach(of => { if (/5\s*kg/i.test(of.produto_nome || "") && Number(of.preco) < 10) return;
        const nOf = normTxt(of.produto_nome || ""); const mapBase = of.produto_id.startsWith("enc_") ? (/arroz.*5\s*kg/.test(nOf) ? "arroz" : /feijao.*carioca.*1\s*kg/.test(nOf) ? "feijao" : /feijao.*preto.*1\s*kg/.test(nOf) ? "feijao_preto" : /cafe.*500\s*g/.test(nOf) ? "cafe" : /oleo.*canola/.test(nOf) ? "oleo_canola" : /oleo.*girassol/.test(nOf) ? "oleo_girassol" : /oleo.*soja.*900/.test(nOf) ? "oleo" : /acucar.*5\s*kg/.test(nOf) ? "acucar" : /leite.*zero.*lactose.*1\s*l/.test(nOf) ? "leite_zero" : /leite.*desnatado.*1\s*l/.test(nOf) ? "leite_desnatado" : /leite.*(integral|uht).*1\s*l/.test(nOf) && !/condensado|po|fermentado|creme/.test(nOf) ? "leite" : "") : ""; const pesoIncompativel = p => { const np = normTxt(p.nome); if (/5\s*kg/.test(np) && (/\b[12]\s*kg/.test(nOf) || Number(of.preco) < 10)) return true; if (/\b1\s*kg/.test(np) && /\b(2|5)\s*kg/.test(nOf)) return true; if (/500\s*g/.test(np) && /\b(250|1000)\s*g|\b1\s*kg/.test(nOf)) return true; return false; }; const idx = base.findIndex(p => !pesoIncompativel(p) && (p.id === of.produto_id || (mapBase && p.id === mapBase) || (of.produto_nome && normTxt(p.nome) === nOf)));
        if (idx > -1) {
          const p = { ...base[idx], precos: { ...base[idx].precos } };
          const tab = { ...(p.precos[of.mercado] || {}) }; if (of.marca && !p.marcas.includes(of.marca)) p.marcas = [...p.marcas, of.marca];
          tab[of.marca] = Number(of.preco);
          tab.fontes = { ...(tab.fontes || {}), [of.marca]: "nuvem" };
          tab.datas = { ...(tab.datas || {}), [of.marca]: String(of.criado_em || "").slice(0, 10) || HOJE_ISO() };
          const promos = new Set(tab.promo || []);
          of.em_promo ? promos.add(of.marca) : promos.delete(of.marca);
          tab.promo = [...promos];
          tab.validades = { ...(tab.validades || {}) };
          if (of.valido_ate) tab.validades[of.marca] = of.valido_ate;
          p.precos[of.mercado] = tab;
          base[idx] = p;
        } else if (of.produto_nome) {
          const n = of.produto_nome.toLowerCase();
          const catAuto = /vinho|cerveja|refri|suco|agua|energetico/.test(n) ? "Bebidas" : /carne|frango|bife|costela|peixe|linguica|piramutaba/.test(n) ? "Carnes" : /sabao|detergente|amaciante|agua sanitaria|desinfetante/.test(n) ? "Limpeza" : /queijo|leite|manteiga|iogurte|requeijao/.test(n) ? "Laticínios" : /banana|tomate|batata|cebola|maca|manga|mamao/.test(n) ? "Hortifrúti" : (of.categoria || "Mercearia");
          const mc = of.marca || "Diversos";
          const tab = { [mc]: Number(of.preco), promo: of.em_promo ? [mc] : [], validades: of.valido_ate ? { [mc]: of.valido_ate } : {}, fontes: { [mc]: "nuvem" }, datas: { [mc]: HOJE_ISO() } };
          base.push({ id: of.produto_id, categoria: catAuto, nome: of.produto_nome, marcas: [mc], precos: { [of.mercado]: tab } });
        }
      });
      return base;
    });
  };

  useEffect(() => {
    const hoje = new Date().toISOString().split("T")[0];
    sb.from("ofertas").select("*").order("criado_em", { ascending: false }).limit(1000)
      .then(({ data, error }) => {
        if (!error) { setNuvemOk(true); aplicarOfertasNuvem((data || []).map(o => ({ ...o, em_promo: Boolean(o.em_promo && (!o.valido_ate || o.valido_ate >= hoje)) }))); }
      });
  }, []);

  // Gravação pública desativada por segurança: preços digitados ficam só neste celular.
  const enviarOfertaNuvem = async (o) => { if (!o || !o.prodNome || Number(o.preco) <= 0.2 || Number(o.preco) >= 1500) return { ok: false, msg: "Valor inválido" }; const row = { produto_id: o.prodId, produto_nome: String(o.prodNome).trim(), categoria: o.categoria || "Mercearia", marca: String(o.marca || "Diversos").trim(), mercado: o.mercado, preco: Number(o.preco), valido_ate: o.validoAte || validade, em_promo: o.promo !== false }; const { error } = await sb.from("ofertas").insert([row]); if (!error) return { ok: true }; if (error.code === "23505") { const u = await sb.from("ofertas").update({ preco: row.preco, valido_ate: row.valido_ate, em_promo: row.em_promo }).eq("produto_id", row.produto_id).eq("marca", row.marca).eq("mercado", row.mercado); return !u.error ? { ok: true } : { ok: false, msg: u.error.message }; } return { ok: false, msg: error.message }; };
  const mostrarAviso = (msg) => { setAviso(msg); setTimeout(() => setAviso(""), 4000); };
  const fmt = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const [mapaAberto, setMapaAberto] = useState(null);
  const [promptInstalar, setPromptInstalar] = useState(null);
  const [dicaIos, setDicaIos] = useState(false);
  const jaInstalado = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  useEffect(() => { const h = (e) => { e.preventDefault(); setPromptInstalar(e); }; window.addEventListener("beforeinstallprompt", h); return () => window.removeEventListener("beforeinstallprompt", h); }, []);
  const instalarApp = async () => { if (promptInstalar) { promptInstalar.prompt(); await promptInstalar.userChoice; setPromptInstalar(null); } else { setDicaIos(true); } };
  const urlRota = (mk) => "https://www.google." + "com/maps/dir/?api=1&destination=" + encodeURIComponent((mk === "Dona de Casa" ? "Dona Mercado Supermercado" : "Supermercado " + mk) + " " + ra + " DF");
  const urlEmbed = (mk) => "https://maps.google." + "com/maps?q=" + encodeURIComponent((mk === "Dona de Casa" ? "Dona Mercado Supermercado" : "Supermercado " + mk) + " " + ra + " DF") + "&t=&z=14&ie=UTF8&iwloc=&output=embed";
  const infoMarcaRA = (prod, m) => {
    const ms = RAS_DF[ra] || [];
    let min = Infinity, promo = false, fonte = null;
    ms.forEach(mk => { const r = lerPrecoMarca(prod, mk, m); if (r && r.preco < min) { min = r.preco; promo = r.emPromo; fonte = r.fonte; } });
    return { min: min === Infinity ? null : min, promo, fonte };
  };
  const categorias = ["Todas", ...new Set(catalogo.map(p => p.categoria))];
  const catalogoFiltrado = catalogo.filter(p => catAtiva === "Todas" || p.categoria === catAtiva);
  const pararCamera = async () => { if (scannerRef.current) { try { await scannerRef.current.stop(); scannerRef.current.clear(); } catch {} scannerRef.current = null; } setCameraAtiva(false); };

  const processarCodigoLido = async (codigo) => {
    await pararCamera();
    if (codigo.startsWith("http")) {
      setTextoExtraido(codigo); setScanStatus("🧾 Consultando itens da Nota Fiscal na SEFAZ-DF...");
      try {
        const ctrl = new AbortController(); setTimeout(() => ctrl.abort(), 6000);
        const px = "https://" + ["api", "allorigins", "win"].join(".") + "/get?url=" + encodeURIComponent(codigo);
        const r = await fetch(px, { signal: ctrl.signal }); const j = await r.json();
        const doc = new DOMParser().parseFromString(j.contents || "", "text/html");
        const achados = [];
        doc.querySelectorAll("tr").forEach(tr => {
          const t = tr.innerText || "";
          const mNome = t.match(/^([A-Z\u00C0-\u00FF0-9\s\.\-\/]{4,45})/);
          const mUnit = t.match(/Vl\.?\s*Unit\.?:?\s*R?\$?\s*(\d{1,3}[,\.]\d{2})/i) || t.match(/(\d{1,3}[,\.]\d{2})/);
          if (mNome && mUnit && !/total|tributo|desconto|troco|cartao|dinheiro/i.test(mNome[1])) {
            const val = parseFloat(mUnit[1].replace(",", "."));
            const nomeL = mNome[1].trim();
            const pm = catalogo.find(p => normTxt(nomeL).includes(normTxt(p.nome.split(" ")[0])));
            if (val > 0.1 && val < 1500 && nomeL.length > 3) achados.push({ texto: `${nomeL} - ${val}`, valor: val, prodId: pm ? pm.id : "nfc_" + normTxt(nomeL).replace(/[^a-z0-9]+/g, "_").slice(0, 22), prodNome: pm ? pm.nome : nomeL, marca: pm ? pm.marcas[0] : "Diversos", reconhecido: !!pm });
          }
        });
        if (achados.length) { setItensEncarte(achados); setScanStatus(`✅ Nota Fiscal lida! ${achados.length} produto(s) importado(s). Toque em Salvar Todos abaixo!`); return; }
        setScanStatus("⚠️ Não foi possível extrair os itens automaticamente. Abrindo nota da SEFAZ..."); window.open(codigo, "_blank");
      } catch { setScanStatus("⚠️ Abrindo link da Nota Fiscal no navegador..."); window.open(codigo, "_blank"); }
      return;
    }
    setScanStatus("Buscando produto " + codigo + "...");
    try {
      const api = "https://" + ["world","openfoodfacts","org"].join(".") + "/api/v0/product" + "/" + codigo + ".json";
      const res = await fetch(api); const data = await res.json();
      if (data.status === 1 && data.product) {
        const nomeProd = data.product.product_name || "Produto Escaneado";
        const marcaProd = (data.product.brands || "Genérica").split(",")[0].trim();
        setFormNovo(f => ({ ...f, nome: nomeProd, marcasTxt: marcaProd })); setAbaColab("novo");
        setScanStatus("Encontrado: " + nomeProd + " (" + marcaProd + ")");
      } else { setScanStatus("Código " + codigo + " não encontrado. Cadastre manualmente."); setAbaColab("novo"); }
    } catch { setScanStatus("Código lido: " + codigo); }
  };
  const iniciarCamera = () => {
    setCameraAtiva(true); setScanStatus("Aponte a câmera para o Código de Barras ou QR Code...");
    setTimeout(() => {
      const html5Qr = new Html5Qrcode("leitor-camera", { experimentalFeatures: { useBarCodeDetectorIfSupported: true } }); scannerRef.current = html5Qr;
      html5Qr.start({ facingMode: "environment" }, { fps: 15, qrbox: { width: 240, height: 240 }, aspectRatio: 1.0, videoConstraints: { facingMode: "environment", width: { ideal: 1920 }, height: { ideal: 1080 }, focusMode: "continuous" } }, (txt) => processarCodigoLido(txt), () => {})
        .catch(() => { setScanStatus("Câmera indisponível neste dispositivo. Use o envio de imagem."); setCameraAtiva(false); });
    }, 200);
  };
    const normTxt = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  const blobParaBase64 = (blob) => new Promise((resolve) => {
    const r = new FileReader();
    r.onloadend = () => resolve((r.result || "").split(",")[1] || "");
    r.readAsDataURL(blob);
  });

  const lerFotoComGemini = async (blob, mercado) => {
    const b64 = await blobParaBase64(blob);
    const hoje = new Date().toISOString().split("T")[0];
    const padraoVal = new Date(Date.now() + 3 * 86400000).toISOString().split("T")[0];
    const prompt = `Analise esta imagem (pode ser encarte de ofertas OU cupom/nota fiscal NFC-e, mesmo se estiver de lado ou de cabeça para baixo) do mercado ${mercado}, Ceilândia-DF. Hoje é ${hoje}. Extraia TODOS os produtos com preço UNITÁRIO visível (em nota fiscal, pegue sempre o valor unitário de cada item e ignore totais, descontos e pagamentos). Se não houver produtos visíveis mas houver uma Chave de Acesso de 44 dígitos da NFC-e, retorne [{"id":"chave_nfce","nome":"CHAVE_NFCE","marca":"SEFAZ","preco":1,"chave44":"OS_44_DIGITOS"}]. Se o item corresponder a algum do catálogo de referência ${JSON.stringify(CATALOGO.map(c => ({id: c.id, nome: c.nome})))}, use o mesmo "id"; caso contrário, crie um id curto "enc_nome". Retorne APENAS JSON: [{"id":"id","nome":"Produto e peso","marca":"Marca","preco":12.99,"valido_ate":"${padraoVal}","catalogo":true}]`;
    const hostG = ["generativelanguage", "googleapis", "com"].join(".");
    const urlG = `https://${hostG}/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(geminiKeyLocal)}`;
    const resp = await fetch(urlG, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        generationConfig: { responseMimeType: "application/json", temperature: 0.1 },
        contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: "image/jpeg", data: b64 } }] }]
      })
    });
    if (!resp.ok) { const errTxt = await resp.text(); throw new Error("HTTP " + resp.status + ": " + errTxt.slice(0, 120)); }
    const data = await resp.json();
    const arr = JSON.parse(data?.candidates?.[0]?.content?.parts?.[0]?.text || "[]");
    return Array.isArray(arr) ? arr : [];
  };

  const comprimirFoto = (file) => new Promise((resolve) => { const img = new Image(); img.onload = () => { const max = 2200, s = Math.min(1, max / Math.max(img.width, img.height)), cv = document.createElement("canvas"); cv.width = Math.round(img.width * s); cv.height = Math.round(img.height * s); cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height); cv.toBlob(b => resolve(b || file), "image/jpeg", 0.92); }; img.onerror = () => resolve(file); img.src = URL.createObjectURL(file); });
  const lerImagemEncarte = async (e) => { cancelarScanRef.current = false; setLendoEncarte(true); setProgressoScan({ atual: 0, total: (e.target.files || []).length });
    const files = Array.from(e.target.files || []); if (!files.length) return;
    setItensEncarte([]);
    const achados = [];
    let repetidos = 0;
    const modoIA = !!geminiKeyLocal;
    const ignorar = ["total", "subtotal", "troco", "dinheiro", "cartao", "credito", "debito", "pix", "desconto", "tributos", "oferta", "valido", "ate"];
    try { for (let idx = 0; idx < files.length; idx++) { if (cancelarScanRef.current) { setScanStatus("🛑 Leitura cancelada."); break; } setProgressoScan({ atual: idx + 1, total: files.length });
      setScanStatus(`${modoIA ? "🤖 IA lendo" : "Lendo"} foto ${idx + 1} de ${files.length} • ${achados.length} item(ns)...`);
      try {
        const fotoLeve = await comprimirFoto(files[idx]);
        if (modoIA) {
          const itensIA = await lerFotoComGemini(fotoLeve, formPreco.mercado);
          for (const it of itensIA) { if (it.chave44 && /^\d{44}$/.test(it.chave44)) { const u = "http://" + ["dec","fazenda","df","gov","br"].join(".") + "/ConsultarNFCe.aspx?chNFe=" + it.chave44 + "&nVersao=100&tpAmb=1"; setTextoExtraido(u); setScanStatus("🧾 Chave 44 números lida! Toque no link azul abaixo para abrir na SEFAZ-DF."); continue; }
            const valor = Number(it.preco);
            if (!it.nome || !valor || valor <= 0.1 || valor >= 1500) continue;
            const pm = catalogo.find(p => p.id === it.id || normTxt(p.nome) === normTxt(it.nome));
            const prodIdFinal = pm ? pm.id : (it.id || "enc_" + normTxt(it.nome).replace(/[^a-z0-9]+/g, "_").slice(0, 24));
            const marcaFinal = (it.marca || (pm ? pm.marcas[0] : "Diversos")).trim();
            const existente = achados.findIndex(x => x.prodId === prodIdFinal && normTxt(x.marca) === normTxt(marcaFinal));
            const novoObj = { texto: `${it.nome} - ${valor}`, valor, prodId: prodIdFinal, prodNome: pm ? pm.nome : it.nome.trim(), marca: marcaFinal, reconhecido: !!pm };
            if (existente >= 0) { repetidos++; achados[existente] = novoObj; } else { achados.push(novoObj); }
          }
        } else {
          const { data: { text } } = await Tesseract.recognize(fotoLeve, "por");
          setTextoExtraido(prev => prev + "\n" + text);
          text.split("\n").map(l => l.trim()).filter(Boolean).forEach(linha => {
            const lNorm = normTxt(linha);
            if (ignorar.some(p => lNorm.includes(p))) return;
            const m = linha.match(/(\d{1,3}[,\.]\d{2})/);
            if (m) {
              const valor = parseFloat(m[1].replace(",", "."));
              if (valor <= 0.5 || valor >= 500) return;
              const pm = catalogo.find(p => lNorm.includes(normTxt(p.nome.split(" ")[0])));
              let marcaDetectada = pm ? pm.marcas[0] : "Diversos";
              if (pm) {
                const mAchada = pm.marcas.find(mc => lNorm.includes(normTxt(mc)));
                if (mAchada) marcaDetectada = mAchada;
              }
              const nomeLimpo = pm ? pm.nome : linha.replace(/(\d{1,3}[,\.]\d{2}).*/, "").replace(/[^a-zA-ZÀ-ÿ0-9\s]/g, "").trim().slice(0, 40);
              if (!nomeLimpo || nomeLimpo.length < 3) return;
              const prodIdFinal = pm ? pm.id : "enc_" + normTxt(nomeLimpo).replace(/\s+/g, "_").slice(0, 24);
              const existente = achados.findIndex(x => x.prodId === prodIdFinal && x.marca === marcaDetectada);
              const novoObj = { texto: linha, valor, prodId: prodIdFinal, prodNome: nomeLimpo, marca: marcaDetectada, reconhecido: !!pm };
              if (existente >= 0) { repetidos++; achados[existente] = novoObj; } else { achados.push(novoObj); }
            }
          });
        }
        setItensEncarte([...achados]);
      } catch (err) {
        setScanStatus("⚠️ Falha na foto " + (idx + 1) + ": " + (err.message || err)); return;
      }
    }
    if (!cancelarScanRef.current) setScanStatus(achados.length ? `✅ ${achados.length} item(ns) único(s) lido(s) em ${files.length} foto(s) (${repetidos} repetido(s) atualizado(s))!` : (modoIA ? "Nenhum preço encontrado pela IA (verifique sua chave Gemini)." : "Nenhum preço legível encontrado. Dica: cadastre sua Chave IA em Minha Conta!")); } finally { setLendoEncarte(false); }
  };
  const aplicarItemEncarte = (item) => {
    const prod = catalogo.find(p => p.id === item.prodId); if (!prod) return;
    setFormPreco({ mercado: formPreco.mercado, prodId: prod.id, marca: item.marca || prod.marcas[0], valor: item.valor.toFixed(2).replace(".", ","), promo: true });
    setAbaColab("preco"); mostrarAviso("Preenchido: " + prod.nome + " (" + (item.marca || prod.marcas[0]) + ")!");
  };

  const aplicarTodosEncarte = () => {
    if (itensEncarte.length) {
      const hojeData = new Date().toLocaleDateString("pt-BR");
      setHistoricoEncartes(prev => {
        const mapa = new Map(prev.map(x => [normTxt(x.nome) + "|" + x.mercado, x]));
        itensEncarte.forEach(it => {
          const nomeFinal = it.prodNome || it.texto.replace(/(\d{1,3}[,\.]\d{2}).*/, "").trim() || it.texto;
          const chave = normTxt(nomeFinal) + "|" + formPreco.mercado;
          mapa.set(chave, { id: it.prodId, nome: nomeFinal, marca: it.marca || "Diversos", mercado: formPreco.mercado, valor: it.valor, data: hojeData, reconhecido: it.reconhecido });
        });
        const listaAtualizada = Array.from(mapa.values());
        localStorage.setItem("rcbl_hist_encartes", JSON.stringify(listaAtualizada));
        return listaAtualizada;
      });
    }
    const validos = itensEncarte.filter(i => i.reconhecido);
    if (!validos.length && !itensEncarte.length) return;
    setCatalogo(prev => prev.map(p => {
      const match = validos.find(v => v.prodId === p.id);
      if (!match) return p;
      const precos = { ...p.precos };
      const tab = { ...(precos[formPreco.mercado] || {}) };
      const mc = match.marca || p.marcas[0];
      tab[mc] = match.valor;
      tab.fontes = { ...(tab.fontes || {}), [mc]: "voce" }; tab.datas = { ...(tab.datas || {}), [mc]: HOJE_ISO() };
      if (tab.validades) { tab.validades = { ...tab.validades }; delete tab.validades[mc]; }
      tab.promo = [...new Set([...(tab.promo || []), mc])];
      precos[formPreco.mercado] = tab;
      return { ...p, precos };
    }));
    setItensEncarte([]);
    itensEncarte.forEach(v => { const pObj = catalogo.find(x => x.id === v.prodId); enviarOfertaNuvem({ prodId: v.prodId, prodNome: v.prodNome || pObj?.nome || "Oferta Encarte", categoria: pObj?.categoria || "Mercearia", marca: v.marca || "Diversos", mercado: formPreco.mercado, preco: v.valor, promo: true }); }); mostrarAviso(itensEncarte.length + " item(ns) publicado(s) na rede!");
  };
  const _sinBusca = { granola: "canola", canla: "canola", mussarela: "mucarela", iogurt: "iogurte", yogurt: "iogurte", acucar: "acucar", linguica: "linguica", refri: "refrigerante", amaciant: "amaciante", sabao: "sabao", leitezero: "zero lactose" };
  const _distLevenshtein = (s1, s2) => { if (Math.abs(s1.length - s2.length) > 2) return 9; const dp = Array.from({ length: s1.length + 1 }, (_, i) => i); for (let j = 1; j <= s2.length; j++) { let prev = dp[0]; dp[0] = j; for (let i = 1; i <= s1.length; i++) { const tmp = dp[i]; dp[i] = s1[i - 1] === s2[j - 1] ? prev : 1 + Math.min(prev, dp[i], dp[i - 1]); prev = tmp; } } return dp[s1.length]; };
  const sugestoes = useMemo(() => {
    const raw = normTxt(busca).replace(/\b(de|da|do|das|dos|com|c|sem|para|e)\b/g, " ").trim();
    if (!raw) return [];
    const tokens = raw.split(/\s+/).filter(Boolean).map(t => _sinBusca[t] || t);
    return catalogo.map(p => {
      const alvo = normTxt(p.nome + " " + p.categoria + " " + (p.marcas || []).join(" "));
      const palavrasAlvo = alvo.split(/[^a-z0-9]+/).filter(Boolean);
      let pontos = 0;
      for (const tk of tokens) {
        if (alvo.includes(tk)) { pontos += 10; continue; }
        if (tk.length >= 4 && palavrasAlvo.some(w => w.length >= 4 && _distLevenshtein(tk, w) <= (tk.length >= 6 ? 2 : 1))) { pontos += 6; }
      }
      return { p, pontos };
    }).filter(x => x.pontos >= tokens.length * 6).sort((a, b) => b.pontos - a.pontos).map(x => x.p).slice(0, 12);
  }, [busca, catalogo]);
  const addItem = (id) => { setLista(prev => { const idx = prev.findIndex(i => i.id === id && i.marca === "Qualquer marca"); if (idx > -1) { const c = [...prev]; c[idx].qtd += 1; return c; } return [...prev, { id, marca: "Qualquer marca", qtd: 1, pego: false }]; }); setBusca(""); }; const togglePego = (idx) => setLista(prev => prev.map((it, i) => i === idx ? { ...it, pego: !it.pego } : it));
  const mudarQtd = (idx, d) => setLista(prev => prev.map((it, i) => i === idx ? { ...it, qtd: it.qtd + d } : it).filter(i => i.qtd > 0));
  const mudarMarca = (idx, marca) => setLista(prev => prev.map((it, i) => i === idx ? { ...it, marca } : it));
  const [listasSalvas, setListasSalvas] = useState(() => { try { const old = JSON.parse(localStorage.getItem("rcbl_favorita") || "[]"); const obj = JSON.parse(localStorage.getItem("rcbl_listas") || "{}"); if (old.length && !Object.keys(obj).length) obj["Minha Lista"] = old; return obj; } catch { return {}; } }); const limparLista = () => { setLista([]); setAberto(null); setVerMista(false); };   const salvarFavorita = () => { if (!lista.length) return; const nome = prompt("Nome desta lista (ex: Compra do Mês, Churrasco):", "Compra do Mês"); if (!nome || !nome.trim()) return; const prox = { ...listasSalvas, [nome.trim()]: lista }; setListasSalvas(prox); localStorage.setItem("rcbl_listas", JSON.stringify(prox)); mostrarAviso("Lista \"" + nome.trim() + "\" salva!"); };   const carregarFavorita = (nome) => { const itens = listasSalvas[nome]; if (!itens) return; setLista(itens.map(i => ({ ...i, pego: false }))); setAberto(null); mostrarAviso("Lista \"" + nome + "\" aberta!"); }; const excluirFavorita = (nome) => { const prox = { ...listasSalvas }; delete prox[nome]; setListasSalvas(prox); localStorage.setItem("rcbl_listas", JSON.stringify(prox)); };
  const salvarPreco = (e) => { e.preventDefault(); const num = parseFloat(String(formPreco.valor).replace(",", ".")); if (!num || num <= 0) return; setCatalogo(prev => prev.map(p => { if (p.id !== formPreco.prodId) return p; const precos = { ...p.precos }; const tab = { ...(precos[formPreco.mercado] || {}) }; tab[formPreco.marca] = num; tab.fontes = { ...(tab.fontes || {}), [formPreco.marca]: "voce" }; tab.datas = { ...(tab.datas || {}), [formPreco.marca]: HOJE_ISO() }; if (tab.validades) { tab.validades = { ...tab.validades }; delete tab.validades[formPreco.marca]; } const promos = new Set(tab.promo || []); formPreco.promo ? promos.add(formPreco.marca) : promos.delete(formPreco.marca); tab.promo = [...promos]; precos[formPreco.mercado] = tab; return { ...p, precos }; })); const pObj = catalogo.find(x => x.id === formPreco.prodId); enviarOfertaNuvem({ prodId: formPreco.prodId, prodNome: pObj?.nome || "", categoria: pObj?.categoria || "Mercearia", marca: formPreco.marca, mercado: formPreco.mercado, preco: num, promo: formPreco.promo }); setFormPreco(prev => ({ ...prev, valor: "" })); mostrarAviso("Salvo neste celular. Validade: " + validade.split("-").reverse().join("/") + "!"); };
  const salvarNovoProduto = (e) => { e.preventDefault(); const num = parseFloat(String(formNovo.valor).replace(",", ".")); const marcas = formNovo.marcasTxt.split(",").map(m => m.trim()).filter(Boolean); if (!formNovo.nome.trim() || !marcas.length || !num || num <= 0) return; const id = "prod_" + Date.now(); const precos = { [formNovo.mercado]: { [marcas[0]]: num, promo: formNovo.promo ? [marcas[0]] : [], fontes: { [marcas[0]]: "voce" }, datas: { [marcas[0]]: HOJE_ISO() } } }; setCatalogo(prev => [...prev, { id, categoria: formNovo.categoria, nome: formNovo.nome.trim(), marcas, precos }]); setFormNovo({ nome: "", categoria: "Mercearia", marcasTxt: "", mercado: formNovo.mercado, valor: "", promo: true }); mostrarAviso("Produto cadastrado neste celular. O preço vale só para " + formNovo.mercado + "."); };
  const resetarDados = () => { localStorage.removeItem("rcbl_catalogo"); setCatalogo(sanearCatalogo(CATALOGO)); mostrarAviso("Catálogo restaurado."); };
  const ranking = useMemo(() => (RAS_DF[ra] || []).map(mercado => {
    let total = 0, promos = 0, reais = 0, faltam = 0, totalEstimado = 0;
    const itens = lista.map(item => {
      const prod = catalogo.find(p => p.id === item.id); if (!prod) return null;
      const r = melhorPrecoProduto(prod, mercado, item.marca, catalogo);
      if (r && fonteConfiavel(r.fonte)) {
        if (r.emPromo) promos++;
        reais++;
        total += r.preco * item.qtd;
        return { nome: prod.nome, qtd: item.qtd, ...r, sub: r.preco * item.qtd };
      }
      faltam++;
      const refs = (RAS_DF[ra] || []).map(m2 => melhorPrecoProduto(prod, m2, item.marca, catalogo)).filter(x => x && fonteConfiavel(x.fonte));
      const mediaRef = refs.length ? +(refs.reduce((s, x) => s + x.preco, 0) / refs.length).toFixed(2) : null;
      if (mediaRef) totalEstimado += mediaRef * item.qtd;
      return { nome: prod.nome, marcaUsada: r ? r.marcaUsada : item.marca, qtd: item.qtd, preco: null, mediaRef, sub: 0, emPromo: false, validoAte: r ? r.validoAte : null, fonte: r ? r.fonte : null, data: r ? r.data : null };
    }).filter(Boolean);
    return { mercado, total, totalEstimado, promos, reais, itens, faltam, completo: reais === itens.length && itens.length > 0 };
  }).sort((a, b) => (b.reais - a.reais) || (a.total - b.total)), [lista, ra, catalogo]);
  const compraMista = useMemo(() => {
    const mercados = RAS_DF[ra] || []; if (!mercados.length || !lista.length) return { total: 0, itens: [], semPreco: [] };
    let total = 0; const semPreco = [];
    const itens = lista.map(item => {
      const prod = catalogo.find(p => p.id === item.id); if (!prod) return null;
      let best = null;
      mercados.forEach(mercado => {
        const r = melhorPrecoProduto(prod, mercado, item.marca, catalogo);
        if (r && fonteConfiavel(r.fonte) && (!best || r.preco < best.preco)) best = { nome: prod.nome, mercado, qtd: item.qtd, ...r, sub: r.preco * item.qtd };
      });
      if (!best) { semPreco.push(prod.nome); return null; }
      total += best.sub; return best;
    }).filter(Boolean);
    return { total, itens, semPreco };
  }, [lista, ra, catalogo]);
  const melhor = ranking.find(r => r.reais > 0) || null;
  const mesmosItens = melhor ? ranking.filter(r => r.reais === melhor.reais && r.reais > 0) : [];
  const pior = mesmosItens[mesmosItens.length - 1] || null;
  const economia = melhor && pior && pior.total > melhor.total ? pior.total - melhor.total : 0;
  const economiaMista = melhor && melhor.reais > 0 && compraMista.itens.length === melhor.reais ? melhor.total - compraMista.total : 0;
  const enviarWhatsApp = (misto = false) => { if (!melhor) return; const tag = (it) => fonteConfiavel(it.fonte) ? "" : " (" + rotuloFonte(it.fonte) + ")"; let txt = `*Feira de Casa RCBL - ${ra}*\n\n`; let temEstimado = false; if (misto) { txt += `*Compra Mista - Total: ${fmt(compraMista.total)}*\n\n`; compraMista.itens.forEach(it => { if (!fonteConfiavel(it.fonte)) temEstimado = true; txt += `- ${it.qtd}x ${it.nome} (${it.marcaUsada}) -> *${it.mercado}*: ${fmt(it.sub)}${tag(it)}\n`; }); } else { txt += `*${melhor.mercado} - Total: ${fmt(melhor.total)}*\n\n`; melhor.itens.forEach(it => { if (!fonteConfiavel(it.fonte)) temEstimado = true; txt += `- ${it.qtd}x ${it.nome} (${it.marcaUsada}): ${fmt(it.sub)}${tag(it)}\n`; }); } if (temEstimado) txt += `\n_Preços marcados como estimado ou desatualizado não foram confirmados recentemente._\n`; navigator.clipboard.writeText(txt); mostrarAviso("Lista copiada!"); };
  const prodSelecionado = catalogo.find(p => p.id === formPreco.prodId) || catalogo[0];

  const [abaNav, setAbaNav] = useState("inicio"); const [modalRadar, setModalRadar] = useState(false); const [modalOfertas, setModalOfertas] = useState(false); const [buscaOfertas, setBuscaOfertas] = useState(""); const [catAbertaOfertas, setCatAbertaOfertas] = useState(""); const [modalMercados, setModalMercados] = useState(false); const [modalComparar, setModalComparar] = useState(false); const [verDestaque, setVerDestaque] = useState(true); const [verCatSuspensa, setVerCatSuspensa] = useState(false); const [catSuspensa, setCatSuspensa] = useState("Todas"); const [prodCompId, setProdCompId] = useState("arroz");
  const [historicoEncartes, setHistoricoEncartes] = useState(() => { try { return JSON.parse(localStorage.getItem("rcbl_hist_encartes") || "[]"); } catch { return []; } });
  useEffect(() => {
    if (!historicoEncartes.length) return;
    setCatalogo(prev => {
      let base = [...prev];
      historicoEncartes.forEach(h => {
        const vHist = Number(h.valor || h.preco || 0); if (!h.nome || !vHist) return;
        const pid = h.id || "enc_" + normTxt(h.nome).replace(/[^a-z0-9]+/g, "_").slice(0, 24);
        const mk = h.mercado || "Atacadão Dia a Dia", mc = h.marca || "Diversos";
        const idx = base.findIndex(p => p.id === pid || normTxt(p.nome) === normTxt(h.nome));
        if (idx > -1) {
          const p = { ...base[idx], precos: { ...base[idx].precos } };
          const tab0 = p.precos[mk] || {}; const tab = { ...tab0, [mc]: vHist, fontes: { ...(tab0.fontes || {}), [mc]: "voce" }, datas: { ...(tab0.datas || {}), [mc]: h.data || HOJE_ISO() } };
          if (!p.marcas.includes(mc)) p.marcas = [...p.marcas, mc];
          p.precos[mk] = tab; base[idx] = p;
        } else {
          const n = h.nome.toLowerCase();
          const cat = /vinho|cerveja|refri|suco|agua|energetico/.test(n) ? "Bebidas" : /carne|frango|bife|costela|peixe|linguica|piramutaba/.test(n) ? "Carnes" : /sabao|detergente|amaciante|agua sanitaria|desinfetante/.test(n) ? "Limpeza" : /queijo|leite|manteiga|iogurte|requeijao/.test(n) ? "Laticínios" : /banana|tomate|batata|cebola|maca|manga|mamao/.test(n) ? "Hortifrúti" : "Mercearia";
          base.push({ id: pid, categoria: cat, nome: h.nome, marcas: [mc], precos: { [mk]: { [mc]: vHist, promo: [mc], fontes: { [mc]: "voce" }, datas: { [mc]: h.data || HOJE_ISO() } } } });
        }
      });
      return base;
    });
  }, [historicoEncartes]);
  const [modalHistEncarte, setModalHistEncarte] = useState(false);
  const [buscaHist, setBuscaHist] = useState("");
  const [alertaMelhorOferta, setAlertaMelhorOferta] = useState(null);
  const [geminiKeyLocal, setGeminiKeyLocal] = useState(() => localStorage.getItem("rcbl_gemini_key") || "");
  const cancelarScanRef = React.useRef(false); const [lendoEncarte, setLendoEncarte] = useState(false); const [progressoScan, setProgressoScan] = useState({ atual: 0, total: 0 });
  const salvarGeminiKeyLocal = (k) => { const limpo = (k || "").trim(); setGeminiKeyLocal(limpo); if (limpo) localStorage.setItem("rcbl_gemini_key", limpo); else localStorage.removeItem("rcbl_gemini_key"); mostrarAviso(limpo ? "🔑 Chave IA salva no seu celular!" : "Chave IA removida."); };
  const iconeProduto = (cat, nome) => {
    const n = (nome || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const mapa = { arroz:"🍚", feijao:"🫘", oleo:"🫗", cafe:"☕", acucar:"🧂", macarrao:"🍝", molho:"🥫", leite:"🥛", manteiga:"🧈", ovos:"🥚", frango:"🍗", bife:"🥩", costela:"🥩", carne:"🥩", piramutaba:"🐟", linguica:"🌭", batata:"🥔", banana:"🍌", tomate:"🍅", cebola:"🧅", refrigerante:"🥤", sabao:"🧺", detergente:"🧴", agua:"🧪", papel:"🧻", creme:"🪥", sabonete:"🧼", queijo:"🧀", parmesao:"🧀", pao:"🍞", flocao:"🌽", pringles:"🥫" };
    for (const k in mapa) { if (n.includes(k)) return mapa[k]; }
    return "🛒";
  };
  const [ocultarPegos, setOcultarPegos] = useState(false);
  const [filtroCatProx, setFiltroCatProx] = useState("Todas");
  const [filtroMkProx, setFiltroMkProx] = useState("Todos");
  const [soPromoProx, setSoPromoProx] = useState(false);
  useEffect(() => {
    if (!historicoEncartes.length || !catalogo.length) return;
    let melhorAchado = null;
    historicoEncartes.forEach(hist => {
      const prod = catalogo.find(p => p.id === hist.id || normTxt(p.nome).includes(normTxt(hist.nome).split(" ")[0]));
      if (!prod) return;
      (RAS_DF[ra] || []).forEach(mk => {
        const tab = prod.precos[mk] || {};
        prod.marcas.forEach(mc => {
          const lp = lerPrecoMarca(prod, mk, mc); const precoAtual = lp && fonteConfiavel(lp.fonte) ? lp.preco : undefined;
          const isPromo = (tab.promo || []).includes(mc);
          if (typeof precoAtual === "number" && precoAtual < hist.valor - 0.05) {
            const econ = +(hist.valor - precoAtual).toFixed(2);
            if (!melhorAchado || econ > melhorAchado.economia) {
              melhorAchado = { prodId: prod.id, nome: prod.nome, marca: mc, mercadoOferta: mk, precoNovo: precoAtual, precoAntigo: hist.valor, mercadoAntigo: hist.mercado, economia: econ, isPromo };
            }
          }
        });
      });
    });
    const chaveVisto = melhorAchado ? `${melhorAchado.prodId}_${melhorAchado.mercadoOferta}_${melhorAchado.precoNovo}` : "";
    if (melhorAchado && sessionStorage.getItem("rcbl_alerta_visto") !== chaveVisto) {
      setAlertaMelhorOferta(melhorAchado);
      sessionStorage.setItem("rcbl_alerta_visto", chaveVisto);
    }
  }, [catalogo, historicoEncartes, ra]);
  const ofertasDestaque = useMemo(() => catalogo.map(p => {
    let menor = Infinity, promo = false, melhorMercado = "", isReal = false;
    const mksBusca = [...new Set([...(RAS_DF[ra] || []), ...Object.keys(p.precos || {})])]; mksBusca.forEach(mk => { p.marcas.forEach(m => { const r = lerPrecoMarca(p, mk, m); if (r && r.preco < menor) { menor = r.preco; melhorMercado = mk; promo = r.emPromo; isReal = fonteConfiavel(r.fonte); } }); });
    return { ...p, menorPreco: menor === Infinity ? null : menor, emPromo: promo, isReal, melhorMercado };
  }).filter(x => x.menorPreco !== null).sort((a, b) => (b.isReal - a.isReal) || (b.emPromo - a.emPromo) || (a.menorPreco - b.menorPreco)), [catalogo, ra]);

  const abrirScanner = () => { setAbaColab("scanner"); setModalColab(true); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-slate-100 pb-24">
      <div className="bg-gradient-to-b from-emerald-800 to-emerald-700 text-white px-4 pt-4 pb-5 rounded-b-3xl shadow-md">
        <div className="max-w-3xl mx-auto space-y-3.5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-emerald-600/80 border border-emerald-400/40 flex items-center justify-center text-2xl shrink-0">🛒</div>
              <div className="min-w-0">
                <h1 className="text-[13px] min-[380px]:text-[15px] sm:text-xl font-black leading-tight whitespace-nowrap">Feira de Casa <span className="text-amber-300">RCBL</span></h1>
                <p className="text-xs sm:text-sm text-emerald-100 italic">Economize nas compras da sua família.</p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1.5 shrink-0">
              <div className="bg-emerald-900/70 border border-emerald-500/40 px-2.5 py-1.5 rounded-full flex items-center gap-1 text-xs font-bold">
                <span className="text-amber-300">📍</span>
                <select value={ra} onChange={e => { setRa(e.target.value); setFormPreco(f => ({ ...f, mercado: RAS_DF[e.target.value][0] })); }} className="bg-transparent text-white font-bold text-xs outline-none cursor-pointer max-w-[92px] min-[380px]:max-w-[115px] truncate">
                  {Object.keys(RAS_DF).map(r => <option key={r} value={r} className="text-slate-900">{r}-DF</option>)}
                </select>
              </div>
              {!jaInstalado && <button onClick={instalarApp} className="bg-amber-400 text-emerald-950 font-extrabold text-[11px] px-2.5 py-1 rounded-full shadow-sm whitespace-nowrap">📲 Instalar App</button>}
            </div>
          </div>
          <div className="relative">
            <div className="bg-white rounded-full px-4 py-2.5 flex items-center gap-2.5 shadow-sm">
              <span className="text-slate-400 text-base">🔍</span>
              <input type="text" value={busca} onChange={e => setBusca(e.target.value)} placeholder="Procure um produto ou marca..." className="w-full bg-transparent text-slate-800 placeholder-slate-400 text-sm outline-none" />
              {busca && <button onClick={() => setBusca("")} className="text-slate-400 text-xs font-bold">✕</button>}
            </div>
            {sugestoes.length > 0 && <div className="absolute left-0 right-0 bg-white text-slate-800 border border-slate-200 rounded-2xl shadow-xl mt-1.5 z-30 overflow-hidden">{sugestoes.map(p => <button key={p.id} onClick={() => { addItem(p.id); setAbaNav("lista"); }} className="w-full text-left px-4 py-2.5 hover:bg-emerald-50 text-sm flex items-center justify-between border-b last:border-0"><span className="font-semibold truncate pr-2">{iconeProduto(p.categoria, p.nome)} {p.nome}</span><span className="text-xs bg-emerald-100 text-emerald-800 font-extrabold px-2.5 py-1 rounded-full shrink-0">+ Lista</span></button>)}</div>}
          </div>
        </div>
      </div>
      {modalComparar && (() => { const pComp = catalogo.find(x => x.id === prodCompId) || catalogo[0]; const rows = (RAS_DF[ra] || []).map(mk => { let minV = Infinity, mcMin = "", fonte = null, data = null, val = null; (pComp?.marcas || []).forEach(m => { const r = lerPrecoMarca(pComp, mk, m); if (r && r.preco < minV) { minV = r.preco; mcMin = m; fonte = r.fonte; data = r.data; val = r.validoAte; } }); return { mk, minV: minV === Infinity ? null : minV, mcMin, fonte, data, val }; }).filter(r => r.minV !== null).sort((a, b) => a.minV - b.minV); return (<div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50" onClick={() => setModalComparar(false)}><div className="bg-white rounded-2xl p-4 max-w-md w-full text-slate-800 space-y-3 shadow-2xl max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}><div className="flex justify-between items-center border-b pb-2"><h3 className="font-black text-base text-emerald-900">📈 Comparar Preços • {ra}</h3><button onClick={() => setModalComparar(false)} className="bg-slate-100 text-slate-600 font-bold text-xs px-2.5 py-1 rounded-lg">✕</button></div><select value={prodCompId} onChange={e => setProdCompId(e.target.value)} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold">{catalogo.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}</select><div className="space-y-2">{rows.map((r, i) => (<div key={r.mk} className={`flex items-center justify-between p-2.5 rounded-xl border ${i === 0 ? "bg-emerald-50 border-emerald-400" : "bg-slate-50"}`}><div><p className="font-extrabold text-xs">{i === 0 ? "🏆 " : ""}{r.mk}</p><p className="text-[11px] text-slate-500">Marca: {r.mcMin} • {rotuloFonte(r.fonte)}{r.data ? " • " + r.data.split("-").reverse().join("/") : ""}{r.val ? " • válido até " + r.val.split("-").reverse().join("/") : ""}</p></div><span className="font-black text-sm text-emerald-800">{fmt(r.minV)}</span></div>))}</div><div className="flex gap-2"><button onClick={() => { addItem(pComp.id); setModalComparar(false); setAbaNav("lista"); }} className="flex-1 bg-amber-400 text-emerald-950 font-extrabold py-2 rounded-xl text-xs">+ Adicionar à Lista</button><button onClick={() => setModalComparar(false)} className="bg-slate-200 text-slate-700 font-bold px-4 py-2 rounded-xl text-xs">Fechar</button></div></div></div>); })()}
      {alertaMelhorOferta && <div className="fixed inset-0 bg-black/65 flex items-center justify-center p-4 z-50" onClick={() => setAlertaMelhorOferta(null)}><div className="bg-white rounded-2xl p-5 max-w-sm w-full text-slate-800 space-y-3 shadow-2xl border-2 border-amber-400 animate-bounce-once" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-start">
          <span className="bg-amber-400 text-emerald-950 text-[11px] font-black px-2.5 py-1 rounded-full">🔔 MELHOR OFERTA DETECTADA!</span>
          <button onClick={() => setAlertaMelhorOferta(null)} className="bg-slate-100 text-slate-600 font-bold text-xs px-2 py-1 rounded-lg">✕</button>
        </div>
        <div>
          <h3 className="font-black text-base text-emerald-950">{alertaMelhorOferta.nome}</h3>
          <p className="text-xs text-slate-500 font-bold">Marca: {alertaMelhorOferta.marca}</p>
        </div>
        <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl space-y-1">
          <p className="text-xs text-slate-600">Visto antes em <b>{alertaMelhorOferta.mercadoAntigo}</b>: <span className="line-through text-rose-600 font-bold">{fmt(alertaMelhorOferta.precoAntigo)}</span></p>
          <p className="text-sm font-black text-emerald-800">Agora em 🏪 {alertaMelhorOferta.mercadoOferta}: <span className="text-lg">{fmt(alertaMelhorOferta.precoNovo)}</span></p>
          <p className="text-xs font-extrabold text-emerald-700">💰 Economia imediata de {fmt(alertaMelhorOferta.economia)}!</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => { addItem(alertaMelhorOferta.prodId); setAlertaMelhorOferta(null); setAbaNav("lista"); }} className="flex-1 bg-emerald-700 text-white font-extrabold py-2.5 rounded-xl text-xs">+ Adicionar à Lista</button>
          <button onClick={() => setAlertaMelhorOferta(null)} className="bg-slate-200 text-slate-700 font-bold px-3.5 py-2.5 rounded-xl text-xs">Fechar</button>
        </div>
      </div></div>}

      {modalHistEncarte && <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50" onClick={() => setModalHistEncarte(false)}><div className="bg-white rounded-2xl p-4 max-w-md w-full text-slate-800 space-y-3 shadow-2xl max-h-[85vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center border-b pb-2">
          <h3 className="font-black text-base text-emerald-900">📋 Produtos Lidos de Encartes ({historicoEncartes.length})</h3>
          <button onClick={() => setModalHistEncarte(false)} className="bg-slate-100 text-slate-600 font-bold text-xs px-2.5 py-1 rounded-lg">✕</button>
        </div>
        <input type="text" placeholder="Buscar nos encartes lidos..." value={buscaHist} onChange={e => setBuscaHist(e.target.value)} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold" />
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {historicoEncartes.filter(x => !buscaHist.trim() || normTxt(x.nome).includes(normTxt(buscaHist)) || normTxt(x.mercado).includes(normTxt(buscaHist))).map((it, idx) => (
            <div key={idx} className="p-2.5 rounded-xl bg-slate-50 border flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="font-extrabold text-xs text-slate-800 truncate">{it.nome}</p>
                <p className="text-[11px] text-slate-500">🏪 {it.mercado} • {it.marca} • {it.data}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-black text-sm text-emerald-800">{fmt(it.valor)}</p>
                {it.reconhecido && <button onClick={() => { addItem(it.id); mostrarAviso(`✅ ${it.nome} adicionado!`); }} className="text-[10px] bg-amber-400 text-emerald-950 font-extrabold px-2 py-0.5 rounded-md">+ Lista</button>}
              </div>
            </div>
          ))}
          {!historicoEncartes.length && <p className="text-xs text-slate-500 text-center py-6">Nenhum encarte lido ainda. Use o Scanner de Encartes para salvar todos os produtos automaticamente!</p>}
        </div>
        <div className="flex gap-2">{historicoEncartes.length > 0 && <button onClick={async () => { let okN = 0, ultErro = ""; for (const h of historicoEncartes) { const v = Number(h.valor || h.preco || 0); if (v > 0.2) { const r = await enviarOfertaNuvem({ prodId: h.id || "enc_" + normTxt(h.nome).replace(/[^a-z0-9]+/g, "_").slice(0, 24), prodNome: h.nome, marca: h.marca || "Diversos", mercado: h.mercado, preco: v, promo: true }); if (r && r.ok) okN++; else if (r && r.msg) ultErro = r.msg; } } mostrarAviso(okN ? `✅ ${okN} de ${historicoEncartes.length} item(ns) gravados no banco!` : `⚠️ Falha: ${ultErro || "sem resposta do banco"}`); }} className="flex-1 bg-amber-400 text-emerald-950 font-extrabold py-2 rounded-xl text-xs">☁️ Publicar na Nuvem</button>}<button onClick={() => setModalHistEncarte(false)} className="flex-1 bg-emerald-700 text-white font-bold py-2 rounded-xl text-xs">Fechar</button></div>
      </div></div>}
            {modalOfertas && <div className="fixed inset-0 bg-black/75 flex items-center justify-center p-3 z-50" onClick={() => { setModalOfertas(false); setBuscaOfertas(""); }}><div className="bg-white rounded-2xl p-4 max-w-lg w-full max-h-[88vh] flex flex-col space-y-3 shadow-2xl" onClick={e => e.stopPropagation()}><div className="flex justify-between items-center border-b pb-2"><h3 className="font-black text-base text-emerald-900">🏷️ Ofertas Próximas • {ra}</h3><button onClick={() => { setModalOfertas(false); setBuscaOfertas(""); }} className="bg-rose-100 text-rose-700 font-bold text-xs px-2.5 py-1 rounded-lg">✕ Fechar</button></div><div className="relative"><input type="text" value={buscaOfertas} onChange={e => setBuscaOfertas(e.target.value)} placeholder="🔍 Buscar produto, mercado ou categoria..." className="w-full px-3 py-2 pr-8 text-xs border border-emerald-200 rounded-xl bg-slate-50 focus:outline-none focus:border-emerald-600" />{buscaOfertas && <button onClick={() => setBuscaOfertas("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">✕</button>}</div><div className="flex-1 overflow-y-auto space-y-2">{(() => { const q = buscaOfertas.trim().toLowerCase(); const filtradas = ofertasDestaque.filter(p => !q || p.nome.toLowerCase().includes(q) || (p.melhorMercado || "").toLowerCase().includes(q) || (p.categoria || "").toLowerCase().includes(q)); if (!filtradas.length) return <p className="text-center text-xs text-slate-500 py-6">Nenhuma oferta encontrada para "{buscaOfertas}".</p>; const normCat = (raw, nomeProd) => { const s = ((raw || "") + " " + (nomeProd || "")).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase(); if (/ACOUGUE|CARNE|AVE|PEIX|BOVIN|SUIN/.test(s)) return "Açougue, Aves e Peixaria"; if (/BEBIDA|SUCO|REFRIG|CERVEJA|AGUA|VINHO/.test(s)) return "Bebidas"; if (/CONGELAD|SORVET/.test(s)) return "Congelados"; if (/FRIO|LATICIN|QUEIJO|IOGURT|EMBUTID/.test(s)) return "Frios e Laticínios"; if (/HIGIEN|PERFUM|BELEZA|PESSOAL|BUCAL|ANTISSEPT|LISTERINE|CREME DENTAL|SABONETE|SHAMPOO|DESODORANTE|FRALDA/.test(s)) return "Higiene e Perfumaria"; if (/HORTI|FRUTA|VERDUR|LEGUME|FEIRA/.test(s)) return "Hortifrúti"; if (/LIMPEZ|LAR|LAVAND/.test(s)) return "Limpeza"; if (/PADAR|PAO|PAES|BOLO|CONFEIT/.test(s)) return "Padaria e Confeitaria"; if (/BAZAR|PET|UTILIDAD/.test(s)) return "Bazar e Utilidades"; return "Mercearia"; }; const vistos = new Set(); const grupos = {}; filtradas.forEach(p => { const chaveDup = normTxt(p.nome).replace(/\b(com|de|da|do|tipo\s*1)\b/g, " ").replace(/\s+/g, " ").trim() + "|" + (p.melhorMercado || "") + "|" + p.menorPreco; if (vistos.has(chaveDup)) return; vistos.add(chaveDup); const c = normCat(p.categoria, p.nome); if (!grupos[c]) grupos[c] = []; grupos[c].push(p); }); return Object.keys(grupos).sort((a, b) => a.localeCompare(b, "pt-BR")).map(cat => { const aberta = !!q || catAbertaOfertas === cat; return (<div key={cat} className="space-y-1.5"><button type="button" onClick={() => setCatAbertaOfertas(aberta && !q ? "" : cat)} className="w-full sticky top-0 z-10 bg-emerald-100/95 hover:bg-emerald-200/90 backdrop-blur-sm px-3 py-2 rounded-xl flex justify-between items-center border border-emerald-200 text-left transition"><span className="font-black text-xs uppercase tracking-wide text-emerald-950">{aberta ? "▾" : "▸"} {cat}</span><span className="text-[11px] font-bold bg-white/80 text-emerald-800 px-2 py-0.5 rounded-full">{grupos[cat].length} {grupos[cat].length === 1 ? "item" : "itens"}</span></button>{aberta && grupos[cat].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR")).map(prod => { const naL = lista.find(x => x.id === prod.id); return (<div key={prod.id} className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border"><div onClick={() => { setProdCompId(prod.id); setModalOfertas(false); setModalComparar(true); }} className="min-w-0 flex-1 cursor-pointer"><p className="font-bold text-xs text-slate-800 truncate">{iconeProduto(prod.categoria, prod.nome)} {prod.nome}</p><p className="text-[11px] text-emerald-700 font-semibold truncate">🏪 {prod.melhorMercado || ra} • <b>{fmt(prod.menorPreco)}</b></p></div><button onClick={() => { addItem(prod.id); mostrarAviso(`✅ ${prod.nome} adicionado!`); }} className={`${naL ? "bg-amber-400 text-emerald-950" : "bg-emerald-700 text-white"} font-extrabold text-[11px] px-2.5 py-1.5 rounded-lg shrink-0`}>{naL ? `✓ (${naL.qtd})` : "+ Lista"}</button></div>); })}</div>); }); })()}</div></div></div>}
      {modalMercados && <div className="fixed inset-0 bg-black/75 flex items-center justify-center p-3 z-50" onClick={() => setModalMercados(false)}><div className="bg-white rounded-2xl p-4 max-w-lg w-full max-h-[88vh] flex flex-col space-y-3 shadow-2xl" onClick={e => e.stopPropagation()}><div className="flex justify-between items-center border-b pb-2"><h3 className="font-black text-base text-emerald-900">🏪 Mercados e Feiras • {ra}</h3><button onClick={() => setModalMercados(false)} className="bg-rose-100 text-rose-700 font-bold text-xs px-2.5 py-1 rounded-lg">✕ Fechar</button></div><div className="flex-1 overflow-y-auto space-y-2">{(RAS_DF[ra] || []).map(mk => (<div key={mk} className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 flex justify-between items-center"><div><p className="font-extrabold text-xs text-emerald-950">🏪 {mk}</p><p className="text-[11px] text-slate-600">{ra} • Ofertas atualizadas</p></div><button onClick={() => { setModalMercados(false); setModalOfertas(true); }} className="bg-emerald-700 text-white text-[11px] font-bold px-2.5 py-1.5 rounded-lg">Ver preços ›</button></div>))}</div></div></div>}
      {modalRadar && <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50" onClick={() => setModalRadar(false)}><div className="bg-white rounded-2xl p-4 max-w-md w-full text-slate-800 space-y-3 shadow-2xl max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}><div className="flex justify-between items-center border-b pb-2"><h3 className="font-black text-base text-emerald-900">💡 Radar de Economia • {ra}</h3><button onClick={() => setModalRadar(false)} className="bg-slate-100 text-slate-600 font-bold text-xs px-2.5 py-1 rounded-lg">✕</button></div><p className="text-xs text-slate-600 bg-amber-50 border border-amber-200 p-2.5 rounded-xl"><b>Dica de hoje:</b> Toque no <b>produto</b> para ver as marcas e preços, ou em <b>+ Lista</b> para salvar:</p>{aviso && <div className="bg-emerald-100 border border-emerald-400 text-emerald-900 text-xs font-bold px-3 py-2 rounded-xl">{aviso}</div>}<div className="space-y-2">{ofertasDestaque.slice(0, 5).map(p => { let mkTop = ""; let minP = Infinity; (RAS_DF[ra] || []).forEach(mk => { const t = p.precos[mk] || {}; p.marcas.forEach(m => { if (t[m] && t[m] < minP) { minP = t[m]; mkTop = mk; } }); }); const naLista = lista.find(x => x.id === p.id); return (<div key={p.id} className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border hover:border-emerald-400 transition"><div onClick={() => { setProdCompId(p.id); setModalRadar(false); setModalComparar(true); }} className="min-w-0 flex-1 cursor-pointer"><p className="font-bold text-xs text-slate-800 truncate">{iconeProduto(p.categoria, p.nome)} {p.nome}</p><p className="text-[11px] text-emerald-700 font-semibold truncate">🏪 {mkTop || ra} • <b>{fmt(p.menorPreco)}</b></p><p className="text-[10px] text-slate-500 font-bold mt-0.5">🏷️ Ver {p.marcas.length} marca(s) ›</p></div><button onClick={() => { addItem(p.id); mostrarAviso(`✅ ${p.nome} adicionado à sua lista!`); }} className={`${naLista ? "bg-amber-400 text-emerald-950" : "bg-emerald-700 text-white"} font-extrabold text-[11px] px-2.5 py-1.5 rounded-lg shrink-0`}>{naLista ? `✓ Na lista (${naLista.qtd})` : "+ Lista"}</button></div>); })}</div><button onClick={() => setModalRadar(false)} className="w-full bg-emerald-700 text-white font-bold py-2 rounded-xl text-xs">Fechar Radar</button></div></div>}
      {dicaIos && <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50" onClick={() => setDicaIos(false)}><div className="bg-white rounded-2xl p-5 max-w-sm text-slate-800 space-y-3 shadow-xl" onClick={e => e.stopPropagation()}><h3 className="font-extrabold text-base text-emerald-900">📲 Como instalar</h3><p className="text-sm">Toque nos 3 pontinhos (⋮) ou Compartilhar ⬆️ e escolha Adicionar à tela inicial.</p><button onClick={() => setDicaIos(false)} className="w-full bg-emerald-700 text-white font-bold py-2 rounded-xl text-sm">Entendi</button></div></div>}
      {aviso && <div className="max-w-3xl mx-auto px-4 mt-3"><div className="bg-emerald-100 border border-emerald-400 text-emerald-900 text-xs font-bold px-3.5 py-2.5 rounded-xl">{aviso}</div></div>}
      {modalColab && <div className="fixed inset-0 bg-black/75 flex items-center justify-center p-3 z-50" onClick={() => { pararCamera(); setModalColab(false); }}><div className="bg-white p-4 rounded-2xl shadow-2xl border-2 border-amber-400 max-w-lg w-full max-h-[90vh] overflow-y-auto space-y-3" onClick={e => e.stopPropagation()}>
  <div className="flex justify-between items-center">
    <span className="font-black text-xs text-emerald-900">📷 Scanner / Cadastro • v{APP_VERSAO}</span>
    <button onClick={() => { pararCamera(); setModalColab(false); }} className="text-xs bg-rose-100 text-rose-700 font-bold px-2.5 py-1 rounded-lg">✕ Fechar</button>
  </div>
  <div className="flex gap-1.5 flex-wrap">
    <button onClick={() => setAbaColab("scan")} className={`text-[11px] font-extrabold px-2.5 py-1 rounded-lg ${abaColab === "scan" ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-600"}`}>📷 Scanner / Foto</button>
    <button onClick={() => setAbaColab("preco")} className={`text-[11px] font-extrabold px-2.5 py-1 rounded-lg ${abaColab === "preco" ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-600"}`}>💲 Preço Manual</button>
    <button onClick={() => setAbaColab("novo")} className={`text-[11px] font-extrabold px-2.5 py-1 rounded-lg ${abaColab === "novo" ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-600"}`}>➕ Novo Produto</button>
  </div>
  {abaColab === "scan" && <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
    <div className="p-3 bg-slate-50 rounded-xl border space-y-2"><h4 className="font-bold text-xs">1. Câmera (Código/QR)</h4>{!cameraAtiva ? <button onClick={iniciarCamera} className="bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg">Abrir Câmera</button> : <button onClick={pararCamera} className="bg-rose-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg">Parar Câmera</button>}<div id="leitor-camera" className="w-full max-w-xs mx-auto overflow-hidden rounded-lg"></div></div>
    <div className="p-3.5 bg-emerald-50/70 rounded-xl border-2 border-emerald-200 space-y-3"><div><span className="text-[11px] font-black uppercase text-emerald-800">1º Passo • Escolha o supermercado</span><select value={formPreco.mercado} onChange={e => setFormPreco(f => ({ ...f, mercado: e.target.value }))} disabled={lendoEncarte} className="mt-1 w-full border-2 border-emerald-300 rounded-xl p-2 text-xs font-extrabold bg-white">{(RAS_DF[ra] || []).map(mk => <option key={mk} value={mk}>🏪 {mk}</option>)}</select></div><div><span className="text-[11px] font-black uppercase text-emerald-800">2º Passo • Envie fotos de encarte ou nota fiscal</span><label className={`mt-1 flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-xl font-black text-sm cursor-pointer ${lendoEncarte ? "bg-slate-300 text-slate-500 pointer-events-none" : "bg-amber-400 text-emerald-950"}`}><span>📸 {lendoEncarte ? "Lendo fotos..." : "Toque aqui para escolher as fotos"}</span><input type="file" accept="image/*" multiple disabled={lendoEncarte} onChange={lerImagemEncarte} className="hidden" /></label><p className="mt-2 text-xs leading-relaxed text-emerald-950 bg-white/90 border border-emerald-200 p-2.5 rounded-xl">💡 <b>Dica fácil:</b> Se o QR Code da nota falhar, basta tirar uma foto dos <b>produtos</b> ou daqueles <b>44 números</b> impressos no final da nota e enviar aqui — o app lê tudo sozinho sem você precisar digitar nada!</p></div>{lendoEncarte && progressoScan.total > 0 && <div className="bg-white p-2.5 rounded-xl border border-emerald-200 space-y-2"><div className="flex justify-between text-[11px] font-extrabold text-emerald-900"><span>Foto {progressoScan.atual} de {progressoScan.total}</span><span>{Math.round((progressoScan.atual / progressoScan.total) * 100)}%</span></div><div className="w-full bg-slate-200 rounded-full h-2.5"><div className="bg-emerald-600 h-2.5 rounded-full" style={{ width: `${Math.round((progressoScan.atual / progressoScan.total) * 100)}%` }}></div></div><button type="button" onClick={() => { cancelarScanRef.current = true; }} className="w-full bg-rose-600 text-white font-extrabold text-xs py-2 rounded-lg">🛑 Cancelar Leitura</button></div>}</div>
  </div>}
  {abaColab === "preco" && <form onSubmit={salvarPreco} className="space-y-2 text-xs">
    <select value={formPreco.prodId} onChange={e => { const p = catalogo.find(x => x.id === e.target.value); setFormPreco(f => ({ ...f, prodId: e.target.value, marca: p?.marcas[0] || "" })); }} className="w-full border rounded-xl p-2 font-bold">{catalogo.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}</select>
    <div className="grid grid-cols-2 gap-2">
      <select value={formPreco.marca} onChange={e => setFormPreco(f => ({ ...f, marca: e.target.value }))} className="border rounded-xl p-2 font-bold">{(catalogo.find(x => x.id === formPreco.prodId)?.marcas || []).map(m => <option key={m} value={m}>{m}</option>)}</select>
      <select value={formPreco.mercado} onChange={e => setFormPreco(f => ({ ...f, mercado: e.target.value }))} className="border rounded-xl p-2 font-bold">{(RAS_DF[ra] || []).map(mk => <option key={mk} value={mk}>{mk}</option>)}</select>
    </div>
    <div className="flex gap-2 items-center">
      <input type="text" inputMode="decimal" placeholder="Preço (ex: 19,90)" value={formPreco.valor} onChange={e => setFormPreco(f => ({ ...f, valor: e.target.value }))} className="flex-1 border rounded-xl p-2 font-bold" required />
      <label className="flex items-center gap-1 font-bold"><input type="checkbox" checked={formPreco.promo} onChange={e => setFormPreco(f => ({ ...f, promo: e.target.checked }))} /> Promo</label>
      <button type="submit" className="bg-emerald-700 text-white font-extrabold px-4 py-2 rounded-xl">Salvar</button>
    </div>
  </form>}
  {abaColab === "novo" && <form onSubmit={salvarNovoProduto} className="space-y-2 text-xs">
    <input type="text" placeholder="Nome do produto (ex: Café 500g)" value={formNovo.nome} onChange={e => setFormNovo(f => ({ ...f, nome: e.target.value }))} className="w-full border rounded-xl p-2 font-bold" required />
    <div className="grid grid-cols-2 gap-2">
      <select value={formNovo.categoria} onChange={e => setFormNovo(f => ({ ...f, categoria: e.target.value }))} className="border rounded-xl p-2 font-bold">{["Mercearia","Laticínios","Carnes","Hortifrúti","Bebidas","Limpeza","Higiene"].map(c => <option key={c} value={c}>{c}</option>)}</select>
      <input type="text" placeholder="Marca(s) (ex: Pilão)" value={formNovo.marcasTxt} onChange={e => setFormNovo(f => ({ ...f, marcasTxt: e.target.value }))} className="border rounded-xl p-2 font-bold" required />
    </div>
    <div className="flex gap-2 items-center">
      <select value={formNovo.mercado} onChange={e => setFormNovo(f => ({ ...f, mercado: e.target.value }))} className="flex-1 border rounded-xl p-2 font-bold">{(RAS_DF[ra] || []).map(mk => <option key={mk} value={mk}>{mk}</option>)}</select>
      <input type="text" inputMode="decimal" placeholder="Preço (ex: 14,90)" value={formNovo.valor} onChange={e => setFormNovo(f => ({ ...f, valor: e.target.value }))} className="w-28 border rounded-xl p-2 font-bold" required />
      <button type="submit" className="bg-amber-400 text-emerald-950 font-extrabold px-3 py-2 rounded-xl">+ Criar</button>
    </div>
  </form>}
  {scanStatus && <div className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-2 rounded-lg space-y-1.5"><p>{scanStatus}</p>{textoExtraido.startsWith("http") && <a href={textoExtraido} target="_blank" rel="noreferrer" className="inline-block bg-blue-600 text-white px-3 py-1.5 rounded-lg font-extrabold">🌐 Abrir Nota na SEFAZ-DF ›</a>}</div>}
  {itensEncarte.length > 0 && <div className="space-y-2 border-t pt-2">
    <div className="bg-emerald-50 border border-emerald-300 p-2.5 rounded-xl space-y-2"><div className="flex justify-between items-center"><span className="text-[11px] font-black uppercase text-emerald-900">3º Passo • Confirme e Salve ({itensEncarte.length} itens)</span>{!lendoEncarte && <button type="button" onClick={() => { setItensEncarte([]); setScanStatus(""); }} className="text-[11px] text-rose-700 font-bold underline">🗑️ Limpar</button>}</div><button type="button" onClick={aplicarTodosEncarte} className="w-full bg-emerald-700 text-white text-xs font-extrabold py-2.5 rounded-xl">💾 Salvar Todos no {formPreco.mercado}</button></div>
    <div className="max-h-40 overflow-y-auto space-y-1">{itensEncarte.map((it, idx) => (<div key={idx} onClick={() => aplicarItemEncarte(it)} className="flex justify-between items-center text-xs bg-slate-50 p-2 rounded-lg border cursor-pointer hover:border-emerald-400"><span><b>{it.prodNome}</b> ({it.marca})</span><span className="font-black text-emerald-700">{fmt(it.valor)}</span></div>))}</div>
  </div>}
</div></div>}
      {abaNav === "inicio" && (
        <div className="max-w-3xl mx-auto px-4 pt-4 space-y-4">
          <button onClick={() => { setAbaNav("lista"); setModalColab(false); setTimeout(() => { const el = document.getElementById("secao-itens-lista"); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); else window.scrollTo({ top: 0, behavior: "smooth" }); }, 80); }} className="w-full bg-gradient-to-r from-amber-400 to-amber-300 text-emerald-950 p-4 rounded-2xl shadow-sm flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 rounded-xl bg-amber-500/30 flex items-center justify-center text-2xl shrink-0">🧺</div>
              <div className="text-left min-w-0">
                <h2 className="font-black text-base sm:text-lg leading-tight">Minha Lista de Compras</h2>
                <p className="text-sm text-emerald-900 font-medium">{lista.length > 0 ? `${lista.length} itens • Melhor: ${melhor ? fmt(melhor.total) : ""}` : "Organize sua compra de forma fácil"}</p>
              </div>
            </div>
            <span className="w-8 h-8 rounded-full bg-emerald-950 text-amber-300 flex items-center justify-center font-black shrink-0">›</span>
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button onClick={() => setModalOfertas(true)} className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-200/80 flex items-center gap-2.5 text-left"><span className="text-2xl shrink-0">🏷️</span><div className="min-w-0"><p className="font-extrabold text-sm text-slate-800 leading-tight">Ofertas Próximas</p><p className="text-xs text-slate-600">Economize mais</p></div></button>
            <button onClick={() => setModalMercados(true)} className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-200/80 flex items-center gap-2.5 text-left"><span className="text-2xl shrink-0">🏪</span><div className="min-w-0"><p className="font-extrabold text-sm text-slate-800 leading-tight">Feiras e Mercados</p><p className="text-xs text-slate-600">{(RAS_DF[ra] || []).length} locais em {ra}</p></div></button>
            <button onClick={abrirScanner} className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-200/80 flex items-center gap-2.5 text-left"><span className="text-2xl shrink-0">📷</span><div className="min-w-0"><p className="font-extrabold text-sm text-slate-800 leading-tight">Scanner Produtos</p><p className="text-xs text-slate-600">Código ou encarte</p></div></button>
            <button onClick={() => { if (lista.length > 0) { setAbaNav("lista"); setTimeout(() => resumoRef.current?.scrollIntoView({ behavior: "smooth" }), 100); } else { setModalComparar(true); } }} className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-200/80 flex items-center gap-2.5 text-left"><span className="text-2xl shrink-0">📈</span><div className="min-w-0"><p className="font-extrabold text-sm text-slate-800 leading-tight">Comparar Preços</p><p className="text-xs text-slate-600">Onde é mais barato</p></div></button>
          </div>
          <div className="bg-emerald-50/90 border border-emerald-200/80 p-3.5 rounded-2xl space-y-2.5">
            <div className="flex items-center justify-between">
              <button onClick={() => setVerDestaque(!verDestaque)} className="font-extrabold text-sm text-emerald-950 flex items-center gap-1.5"><span>⭐</span> Ofertas em Destaque <span className="text-[11px] text-emerald-700 font-bold">({verDestaque ? "Ocultar ▲" : "Mostrar ▼"})</span></button>
              <button onClick={() => { setAbaNav("proximidade"); setModalColab(false); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="text-xs font-extrabold text-emerald-700">Ver todas ›</button>
            </div>
            {verDestaque && <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {ofertasDestaque.slice(0, 4).map(prod => { const naL = lista.find(x => x.id === prod.id); return (
                <div key={prod.id} className="bg-white p-2.5 rounded-xl border border-slate-200/70 shadow-sm flex flex-col justify-between text-center">
                  <div onClick={() => { setProdCompId(prod.id); setModalComparar(true); }} className="cursor-pointer">
                    <FotoProduto prod={prod} icone={iconeProduto(prod.categoria, prod.nome)} />
                    {prod.isReal ? <span className="inline-block bg-emerald-100 text-emerald-800 text-[9px] font-black px-1.5 py-0.5 rounded-full mb-0.5">🟢 CONFIRMADO</span> : <span className="inline-block bg-amber-100 text-amber-800 text-[9px] font-black px-1.5 py-0.5 rounded-full mb-0.5">🟡 SEM CONFIRMAÇÃO</span>}
                    <p className="font-bold text-sm text-slate-800 line-clamp-2">{prod.nome}</p>
                    <p className="font-black text-sm text-emerald-800 mt-0.5">{fmt(prod.menorPreco)}</p>
                    {prod.melhorMercado && <p className="text-[10px] text-slate-500 font-semibold truncate">🏪 {prod.melhorMercado}</p>}
                  </div>
                  <button onClick={() => { addItem(prod.id); mostrarAviso(`${prod.nome} adicionado à lista!`); }} className={`mt-2 w-full ${naL ? "bg-amber-400 text-emerald-950" : "bg-emerald-700 text-white"} font-bold text-[11px] py-1 rounded-lg`}>{naL ? `✓ Na lista (${naL.qtd})` : "+ Lista"}</button>
                </div>
              ); })}
            </div>}
          </div>
          <div className="bg-white rounded-2xl p-3 border border-slate-200 shadow-sm space-y-2.5">
            <button onClick={() => setVerCatSuspensa(!verCatSuspensa)} className="w-full flex justify-between items-center font-extrabold text-sm text-emerald-950">
              <span>📂 Produtos por Categoria ({ofertasDestaque.length})</span>
              <span className="text-xs bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-lg">{verCatSuspensa ? "Fechar ▲" : "Abrir Lista ▼"}</span>
            </button>
            {verCatSuspensa && <div className="space-y-2.5 pt-1 border-t">
              <select value={catSuspensa} onChange={e => setCatSuspensa(e.target.value)} className="w-full border-2 border-emerald-200 rounded-xl p-2 text-xs font-extrabold bg-emerald-50/60 text-emerald-950">
                {categorias.map(c => <option key={c} value={c}>{c === "Todas" ? `Todas as Categorias (${ofertasDestaque.length})` : `${c} (${ofertasDestaque.filter(x => x.categoria === c).length})`}</option>)}
              </select>
              <div className="max-h-80 overflow-y-auto space-y-1.5 pr-0.5">
                {ofertasDestaque.filter(p => catSuspensa === "Todas" || p.categoria === catSuspensa).map(prod => { const naL = lista.find(x => x.id === prod.id); return (
                  <div key={prod.id} className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-50 border">
                    <div onClick={() => { setProdCompId(prod.id); setModalComparar(true); }} className="min-w-0 flex-1 cursor-pointer">
                      <p className="font-bold text-xs text-slate-800 truncate">{iconeProduto(prod.categoria, prod.nome)} {prod.nome}</p>
                      <p className="text-[11px] text-emerald-700 font-semibold truncate">{prod.categoria} • 🏪 {prod.melhorMercado || ra} • <b>{fmt(prod.menorPreco)}</b></p>
                    </div>
                    <button onClick={() => { addItem(prod.id); mostrarAviso(`✅ ${prod.nome} adicionado!`); }} className={`${naL ? "bg-amber-400 text-emerald-950" : "bg-emerald-700 text-white"} font-extrabold text-[11px] px-2.5 py-1.5 rounded-lg shrink-0`}>{naL ? `✓ (${naL.qtd})` : "+ Lista"}</button>
                  </div>
                ); })}
              </div>
            </div>}
          </div>

          <div className="bg-amber-50 border border-amber-300/80 p-3.5 rounded-2xl flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-2xl shrink-0">💡</span>
              <div className="min-w-0">
                <p className="font-black text-xs text-slate-800">Dica do Radar!</p>
                <p className="text-[11px] text-slate-600 truncate">{economia > 0 ? `Economize até ${fmt(economia)} em ${ra}.` : `Aproveite as ofertas da estação em ${ra}.`}</p>
              </div>
            </div>
            <button onClick={() => setModalRadar(true)} className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-3 py-1.5 rounded-full shrink-0">Saiba Mais ›</button>
          </div>
        </div>
      )}
      {abaNav === "lista" && (
        <div className="max-w-3xl mx-auto px-4 pt-4 space-y-4">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 space-y-3">
            <div className="flex flex-wrap justify-between items-center gap-2">
              <h2 className="font-black text-base text-slate-800">Minha Lista ({lista.length})</h2>
              {lista.length > 0 && <div className="flex gap-2">{lista.some(i => i.marca !== "Qualquer marca") && <button onClick={() => { setLista(prev => prev.map(i => ({ ...i, id: String(i.marca || "").includes("::") ? i.marca.split("::")[0] : i.id, marca: "Qualquer marca" }))); mostrarAviso("🔓 Todas as marcas liberadas para menor preço!"); }} className="bg-emerald-100 text-emerald-900 font-bold text-xs px-2.5 py-1.5 rounded-lg">🔓 Liberar marcas</button>}<button onClick={salvarFavorita} className="bg-blue-600 text-white font-bold text-xs px-3 py-1.5 rounded-lg">💾 Salvar</button><button onClick={limparLista} className="text-xs text-rose-600 font-bold">Limpar</button></div>}
            </div>
            <div className="flex flex-wrap gap-1.5">{categorias.map(cat => <button key={cat} onClick={() => setCatAtiva(cat)} className={`text-xs px-2.5 py-1 rounded-full font-medium ${catAtiva === cat ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-600"}`}>{cat}</button>)}</div>
            <div className="flex flex-wrap gap-1.5">{(verTodosProds || catAtiva !== "Todas" ? catalogoFiltrado : catalogoFiltrado.slice(0, 6)).map(p => <button key={p.id} onClick={() => addItem(p.id)} className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-full">+ {p.nome}</button>)}{catAtiva === "Todas" && catalogoFiltrado.length > 6 && <button onClick={() => setVerTodosProds(!verTodosProds)} className="text-xs bg-slate-200 text-slate-700 font-bold px-2.5 py-1 rounded-full">{verTodosProds ? "Menos" : "+ Ver todos"}</button>}</div>
            {lista.length > 0 && (() => { const pegos = lista.filter(x => x.pego).length; const pct = Math.round((pegos / lista.length) * 100); return (<div className="bg-slate-50 p-2.5 rounded-xl border space-y-1.5"><div className="flex justify-between items-center text-xs"><span className="font-bold text-slate-700">🛒 <span id="secao-itens-lista"></span>No carrinho: {pegos}/{lista.length} ({pct}%)</span>{pegos > 0 && <button onClick={() => setOcultarPegos(!ocultarPegos)} className="text-[11px] font-extrabold text-emerald-700 underline">{ocultarPegos ? "Mostrar pegos" : "Ocultar pegos"}</button>}</div><div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden"><div className="h-full bg-emerald-600 transition-all" style={{ width: pct + "%" }}></div></div></div>); })()}
            {lista.length === 0 ? <div className="text-center py-5 bg-slate-50 rounded-xl space-y-2"><p className="text-xs font-bold text-slate-500">Busque ou toque nos itens acima para montar sua lista</p>{Object.entries(listasSalvas).map(([nome, its]) => <div key={nome} className="flex gap-1.5"><button onClick={() => carregarFavorita(nome)} className="flex-1 bg-amber-400 text-amber-950 font-extrabold text-xs py-2 px-3 rounded-xl text-left">📂 {nome} ({its.length})</button><button onClick={() => excluirFavorita(nome)} className="bg-rose-100 text-rose-700 font-bold px-3 rounded-xl">✕</button></div>)}</div> : <div className="space-y-2">{lista.map((item, idx) => { if (ocultarPegos && item.pego) return null; const prod = catalogo.find(p => p.id === item.id); if (!prod) return null; return (<div key={idx} className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 ${item.pego ? "bg-emerald-50 opacity-75" : "bg-slate-50"}`}><input type="checkbox" checked={!!item.pego} onChange={() => togglePego(idx)} className="w-5 h-5 accent-emerald-700 shrink-0" /><div className="min-w-0 flex-1"><p className={`font-semibold text-sm truncate ${item.pego ? "line-through text-slate-500" : ""}`}>{prod.nome}</p><select value={item.marca} onChange={e => mudarMarca(idx, e.target.value)} className="mt-1 w-full text-xs bg-white border rounded px-2 py-1"><option value="Qualquer marca">Qualquer marca (Menor)</option>{(() => {
  window._catMap = Object.fromEntries(catalogo.map(x => [x.id, x]));
  const fam = chaveFamilia(prod);
  const opts = prod.marcas.map(m => { const inf = infoMarcaRA(prod, m); return <option key={m} value={m}>{m}{inf.min ? ` — ${fmt(inf.min)}` : ""}</option>; });
  catalogo.filter(x => x.id !== prod.id && chaveFamilia(x) === fam).forEach(vp => {
    const tipo = vp.nome.replace(/\s*\d+(ml|l|kg|g|un)\b/gi, "").trim();
    vp.marcas.forEach(vm => {
      const inf = infoMarcaRA(vp, vm);
      opts.push(<option key={vp.id + "::" + vm} value={vp.id + "::" + vm}>{tipo} ({vm}){inf.min ? ` — ${fmt(inf.min)}` : ""}</option>);
    });
  });
  return opts;
})()}</select></div><div className="flex items-center gap-1.5 shrink-0"><button onClick={() => mudarQtd(idx, -1)} className="w-7 h-7 bg-white border rounded font-bold">-</button><span className="font-bold text-sm w-4 text-center">{item.qtd}</span><button onClick={() => mudarQtd(idx, 1)} className="w-7 h-7 bg-emerald-600 text-white rounded font-bold">+</button><button onClick={() => setLista(prev => prev.filter((_, i) => i !== idx))} className="px-1">🗑️</button></div></div>); })}</div>}
          </div>
          {lista.length > 0 && (
            <div ref={resumoRef} className="space-y-3">
              {!melhor && <div className="bg-amber-50 border border-amber-300 text-amber-900 p-4 rounded-2xl text-sm"><p className="font-extrabold">Ainda não dá para comparar</p><p className="text-xs mt-1">Nenhum mercado de {ra} tem preço para todos os itens da sua lista. Abra o ranking abaixo para ver o que falta em cada um.</p></div>}
              {melhor && <div className="bg-emerald-700 text-white p-4 rounded-2xl shadow-md">
                <div className="flex justify-between items-center mb-1"><span className="text-xs uppercase font-bold text-emerald-200">{melhor.completo ? "Melhor em" : "Melhor parcial (" + melhor.reais + "/" + melhor.itens.length + " itens reais) em"} {ra}</span>{economia > 0 && <span className="bg-amber-400 text-emerald-950 text-xs font-extrabold px-2 py-0.5 rounded-full">Economia {fmt(economia)}</span>}</div>
                <h3 className="text-xl font-black">{melhor.mercado}</h3>
                <div className="flex justify-between items-end mt-1">
                  <div><p className="text-2xl font-extrabold text-amber-300">{fmt(melhor.total)}</p><p className="text-xs text-emerald-100">{melhor.reais} preço(s) confirmado(s) • {melhor.promos} em encarte</p></div>
                  <div className="flex gap-1.5"><a href={urlRota(melhor.mercado)} target="_blank" rel="noopener noreferrer" className="bg-amber-400 text-emerald-950 text-xs font-extrabold px-3 py-1.5 rounded-lg">📍 Rota</a><button onClick={() => enviarWhatsApp(false)} className="bg-white text-emerald-800 text-xs font-bold px-3 py-1.5 rounded-lg">Copiar</button></div>
                </div>
                {melhor.faltam > 0 && <p className="text-xs text-amber-200 font-bold mt-2">⚠️ Faltam {melhor.faltam} item(ns) sem oferta neste mercado{melhor.totalEstimado > 0 ? " (média regional: ~" + fmt(melhor.totalEstimado) + ")" : ""}.</p>}
              </div>}
              {melhor && economiaMista > 0.05 && <div className="bg-amber-50 border border-amber-300 p-3 rounded-2xl"><div className="flex justify-between items-center"><div><p className="text-xs font-extrabold text-amber-800">CAÇADOR DE OFERTAS</p><p className="text-xs">Dividindo: <b>{fmt(compraMista.total)}</b> (-{fmt(economiaMista)})</p></div><button onClick={() => setVerMista(!verMista)} className="text-xs bg-amber-400 font-bold px-2.5 py-1.5 rounded-lg">{verMista ? "Ocultar" : "Ver"}</button></div>{verMista && <div className="mt-2 pt-2 border-t border-amber-200 space-y-1 text-xs">{compraMista.itens.map((it, i) => <div key={i} className="flex justify-between"><span className="truncate">{it.qtd}x {it.nome} ({it.marcaUsada})</span><span><b>{it.mercado}</b>: {fmt(it.sub)}</span></div>)}<button onClick={() => enviarWhatsApp(true)} className="mt-2 bg-emerald-700 text-white font-bold px-3 py-1 rounded-lg">Copiar Mista</button></div>}</div>}
              <div className="bg-white p-4 rounded-2xl shadow-sm border space-y-2"><h3 className="font-bold text-sm">Ranking ({ra})</h3>{ranking.map((r, pos) => (<div key={r.mercado} className={`border rounded-xl ${r === melhor ? "border-emerald-500 bg-emerald-50/30" : ""}`}><button onClick={() => setAberto(aberto === r.mercado ? null : r.mercado)} className="w-full p-3 flex justify-between items-center text-left"><span className="font-bold text-sm">#{pos + 1} {r.mercado}</span><span className="font-extrabold text-sm">{r.reais > 0 ? <span className="text-right block">{fmt(r.total)} <span className="text-[11px] font-bold text-emerald-700">({r.reais}/{r.itens.length} reais)</span>{r.faltam > 0 && <span className="block text-[10px] text-slate-500 font-semibold">Cesta completa: ~{fmt(r.total + r.totalEstimado)}</span>}</span> : <span className="text-xs font-semibold text-slate-400">sem ofertas hoje</span>}</span></button>{aberto === r.mercado && <div className="px-3 pb-3 pt-2 border-t text-xs space-y-1">{r.itens.map((it, i) => <div key={i} className="flex justify-between"><span>{it.qtd}x {it.nome} ({String(it.marcaUsada || "").includes("::") ? it.marcaUsada.split("::")[1] : it.marcaUsada})</span>{it.preco === null ? <span className="text-right"><span className="font-bold text-amber-700">sem preço</span>{it.mediaRef && <span className="block text-[10px] text-slate-400">média DF: ~{fmt(it.mediaRef * it.qtd)}</span>}</span> : <span className="font-bold text-right">{fmt(it.sub)}<span className="block text-[10px] font-semibold text-slate-400">{rotuloFonte(it.fonte)}{it.data ? " • " + it.data.split("-").reverse().join("/") : ""}{it.validoAte ? " • válido até " + it.validoAte.split("-").reverse().join("/") : ""}</span></span>}</div>)}</div>}</div>))}</div>
            </div>
          )}
        </div>
      )}
      {abaNav === "proximidade" && (
        <div className="max-w-3xl mx-auto px-4 pt-4 space-y-4">
          <div className="bg-white p-4 rounded-2xl shadow-sm border space-y-2.5">
            <h2 className="font-black text-base text-slate-800">🏪 Mercados em {ra}-DF</h2>
            {(RAS_DF[ra] || []).map(mk => (
              <div key={mk} className="p-3 rounded-xl border bg-slate-50 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div><p className="font-extrabold text-sm">{mk}</p><p className="text-[11px] text-slate-500">{ra} • DF</p></div>
                  <div className="flex gap-1.5"><button onClick={() => setMapaAberto(mapaAberto === mk ? null : mk)} className="bg-white border font-bold text-xs px-2.5 py-1.5 rounded-lg">{mapaAberto === mk ? "Fechar" : "🗺️ Mapa"}</button><a href={urlRota(mk)} target="_blank" rel="noopener noreferrer" className="bg-emerald-700 text-white font-bold text-xs px-3 py-1.5 rounded-lg">📍 Rota</a></div>
                </div>
                {mapaAberto === mk && <iframe src={urlEmbed(mk)} className="w-full h-44 rounded-xl border" loading="lazy"></iframe>}
              </div>
            ))}
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-sm border space-y-3">
            <div className="flex flex-wrap justify-between items-center gap-2"><h3 className="font-black text-base text-slate-800">🏷️ Ofertas em {ra}</h3><button onClick={() => setSoPromoProx(!soPromoProx)} className={`text-xs font-extrabold px-2.5 py-1 rounded-full border ${soPromoProx ? "bg-amber-400 text-emerald-950 border-amber-500" : "bg-slate-100 text-slate-600"}`}>{soPromoProx ? "🔥 Só Promoções (Ativo)" : "🔥 Só Promoções"}</button></div>
            <div className="flex gap-1.5 overflow-x-auto pb-1">{["Todos", ...(RAS_DF[ra] || [])].map(mk => <button key={mk} onClick={() => setFiltroMkProx(mk)} className={`text-xs px-2.5 py-1 rounded-full font-bold whitespace-nowrap ${filtroMkProx === mk ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-600"}`}>{mk === "Todos" ? "🏪 Todos mercados" : mk}</button>)}</div>
            <div className="flex gap-1.5 overflow-x-auto pb-1">{categorias.map(cat => <button key={cat} onClick={() => setFiltroCatProx(cat)} className={`text-xs px-2.5 py-1 rounded-full font-medium whitespace-nowrap ${filtroCatProx === cat ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-600"}`}>{cat}</button>)}</div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">{ofertasDestaque.filter(p => (filtroCatProx === "Todas" || p.categoria === filtroCatProx) && (filtroMkProx === "Todos" || p.melhorMercado === filtroMkProx) && (!soPromoProx || p.emPromo || p.isReal)).map(prod => { const naL = lista.find(x => x.id === prod.id); return (<div key={prod.id} className="bg-slate-50 border rounded-xl p-2.5 text-center flex flex-col justify-between"><div onClick={() => { setProdCompId(prod.id); setModalComparar(true); }} className="cursor-pointer"><FotoProduto prod={prod} icone={iconeProduto(prod.categoria, prod.nome)} /><p className="font-bold text-xs line-clamp-1">{prod.nome}</p><p className="font-black text-sm text-emerald-700 mt-0.5">{fmt(prod.menorPreco)}</p>{prod.melhorMercado && <p className="text-[10px] text-slate-500 font-semibold truncate">🏪 {prod.melhorMercado}</p>}</div><button onClick={() => { addItem(prod.id); mostrarAviso(`${prod.nome} adicionado!`); }} className={`mt-1.5 w-full ${naL ? "bg-amber-400 text-emerald-950" : "bg-emerald-700 text-white"} font-bold text-[11px] py-1 rounded-lg`}>{naL ? `✓ Na lista (${naL.qtd})` : "+ Lista"}</button></div>); })}</div>
          </div>
        </div>
      )}

      {abaNav === "conta" && (
        <div className="max-w-3xl mx-auto px-4 pt-4 space-y-3">
          <div className="bg-white p-4 rounded-2xl shadow-sm border space-y-3">
            <div className="flex items-center gap-3"><div className="w-11 h-11 rounded-full bg-emerald-100 flex items-center justify-center text-2xl">👤</div><div><h2 className="font-black text-base">Consumidor DF</h2><p className="text-xs text-slate-500">Região: <b>{ra}-DF</b> • {nuvemOk ? "🟢 Nuvem Ativa" : "🟡 Offline"}</p><p className="text-xs text-slate-400">Versão {APP_VERSAO}</p></div></div>
            <button onClick={abrirScanner} className="w-full bg-amber-400 text-emerald-950 font-extrabold text-xs py-3 px-4 rounded-xl flex justify-between"><span>📷 Escanear Encarte ou Código</span><span>›</span></button>
            <button onClick={() => { setAbaColab("preco"); setModalColab(true); }} className="w-full bg-emerald-700 text-white font-extrabold text-xs py-3 px-4 rounded-xl flex justify-between"><span>💲 Informar Preço Manual</span><span>›</span></button>
            <button onClick={() => setModalHistEncarte(true)} className="w-full bg-amber-100 text-amber-950 border border-amber-300 font-extrabold text-xs py-3 px-4 rounded-xl flex justify-between"><span>📋 Itens Lidos dos Encartes ({historicoEncartes.length})</span><span>›</span></button>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
              <div className="flex justify-between items-center"><span className="font-extrabold text-xs text-slate-700">🔑 Chave IA Gemini (Leitor de Encartes)</span><span className="text-[10px] font-bold">{geminiKeyLocal ? "🟢 IA Visão Ativa" : "⚪ OCR Básico"}</span></div>
              <input type="password" placeholder="Cole sua chave Gemini aqui (salva só no celular)" value={geminiKeyLocal} onChange={e => salvarGeminiKeyLocal(e.target.value)} className="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs bg-white" />
            </div>
            {!jaInstalado && <button onClick={instalarApp} className="w-full bg-slate-800 text-white font-extrabold text-xs py-3 px-4 rounded-xl flex justify-between"><span>📲 Instalar Aplicativo</span><span>›</span></button>}
            <button onClick={async () => { if ("caches" in window) { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } location.reload(true); }} className="w-full bg-blue-50 text-blue-900 border border-blue-200 font-extrabold text-xs py-3 px-4 rounded-xl flex justify-between"><span>🚀 Forçar Atualização do App (v{APP_VERSAO})</span><span>›</span></button><button onClick={resetarDados} className="w-full bg-slate-100 text-slate-700 font-bold text-xs py-3 px-4 rounded-xl flex justify-between"><span>🔄 Restaurar Catálogo Padrão</span><span>›</span></button>
          </div>
        </div>
      )}
      <nav className="fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 shadow-lg z-30">
        <div className="max-w-3xl mx-auto grid grid-cols-4 py-1.5">
          <button onClick={() => { setAbaNav("inicio"); setModalColab(false); window.scrollTo({ top: 0, behavior: "smooth" }); }} className={`flex flex-col items-center py-1 text-[11px] font-bold ${abaNav === "inicio" ? "text-emerald-700" : "text-slate-400"}`}><span className="text-lg leading-none mb-0.5">🏠</span><span>Início</span></button>
          <button onClick={() => { setAbaNav("lista"); setModalColab(false); setTimeout(() => { const el = document.getElementById("secao-itens-lista"); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); else window.scrollTo({ top: 0, behavior: "smooth" }); }, 80); }} className={`relative flex flex-col items-center py-1 text-[11px] font-bold ${abaNav === "lista" ? "text-emerald-700" : "text-slate-400"}`}><span className="text-lg leading-none mb-0.5">📋</span><span>Minha Lista</span>{lista.length > 0 && <span className="absolute top-0.5 right-1/4 bg-amber-400 text-emerald-950 text-[10px] font-black px-1.5 rounded-full">{lista.length}</span>}</button>
          <button onClick={() => { setAbaNav("proximidade"); setModalColab(false); window.scrollTo({ top: 0, behavior: "smooth" }); }} className={`flex flex-col items-center py-1 text-[11px] font-bold ${abaNav === "proximidade" ? "text-emerald-700" : "text-slate-400"}`}><span className="text-lg leading-none mb-0.5">📍</span><span>Proximidade</span></button>
          <button onClick={() => setAbaNav("conta")} className={`flex flex-col items-center py-1 text-[11px] font-bold ${abaNav === "conta" ? "text-emerald-700" : "text-slate-400"}`}><span className="text-lg leading-none mb-0.5">👤</span><span>Minha Conta</span></button>
        </div>
      </nav>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);

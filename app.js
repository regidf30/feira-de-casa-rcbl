const { useState, useMemo, useEffect, useRef } = React;
function App() {
  const [ra, setRa] = useState(() => localStorage.getItem("rcbl_ra") || "Ceilândia");
  const [catalogo, setCatalogo] = useState(() => {
    try { const s = JSON.parse(localStorage.getItem("rcbl_catalogo")); if (s) return s.map(p => { const ref = CATALOGO.find(c => c.id === p.id); return ref ? { ...p, marcas: [...new Set([...ref.marcas, ...p.marcas])], precos: Object.fromEntries(Object.entries(ref.precos).map(([mk, tb]) => [mk, { ...tb, ...(p.precos[mk] || {}) }])) } : p; }); } catch {} try { const s = localStorage.getItem("rcbl_catalogo"); return s ? JSON.parse(s) : CATALOGO; } catch { return CATALOGO; } });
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
  useEffect(() => { localStorage.setItem("rcbl_catalogo", JSON.stringify(catalogo)); }, [catalogo]);
    const aplicarOfertasNuvem = (listaNuvem) => {
    if (!listaNuvem || !listaNuvem.length) return;
    setCatalogo(prev => {
      let base = [...prev];
      listaNuvem.forEach(of => {
        const idx = base.findIndex(p => p.id === of.produto_id);
        if (idx > -1) {
          const p = { ...base[idx], precos: { ...base[idx].precos } };
          const tab = { ...(p.precos[of.mercado] || {}) }; if (of.marca && !p.marcas.includes(of.marca)) p.marcas = [...p.marcas, of.marca];
          tab[of.marca] = Number(of.preco);
          const promos = new Set(tab.promo || []);
          of.em_promo ? promos.add(of.marca) : promos.delete(of.marca);
          tab.promo = [...promos];
          tab.validades = { ...(tab.validades || {}) };
          if (of.valido_ate) tab.validades[of.marca] = of.valido_ate;
          p.precos[of.mercado] = tab;
          base[idx] = p;
        }
      });
      return base;
    });
  };

  useEffect(() => {
    const hoje = new Date().toISOString().split("T")[0];
    sb.from("ofertas").select("*").gte("valido_ate", hoje).order("criado_em", { ascending: true })
      .then(({ data, error }) => {
        if (!error) { setNuvemOk(true); aplicarOfertasNuvem(data); }
      });
  }, []);

  const enviarOfertaNuvem = async (item) => {
    await sb.from("ofertas").upsert([{ 
      produto_id: item.prodId,
      produto_nome: item.prodNome,
      categoria: item.categoria,
      marca: item.marca,
      mercado: item.mercado,
      preco: item.preco,
      valido_ate: validade,
      em_promo: item.promo }], { onConflict: "produto_id,marca,mercado" });
  };
  const mostrarAviso = (msg) => { setAviso(msg); setTimeout(() => setAviso(""), 4000); };
  const fmt = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const [mapaAberto, setMapaAberto] = useState(null);
  const [promptInstalar, setPromptInstalar] = useState(null);
  const [dicaIos, setDicaIos] = useState(false);
  const jaInstalado = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;
  useEffect(() => { const h = (e) => { e.preventDefault(); setPromptInstalar(e); }; window.addEventListener("beforeinstallprompt", h); return () => window.removeEventListener("beforeinstallprompt", h); }, []);
  const instalarApp = async () => { if (promptInstalar) { promptInstalar.prompt(); await promptInstalar.userChoice; setPromptInstalar(null); } else { setDicaIos(true); } };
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
    let min = Infinity, promo = false;
    ms.forEach(mk => { const t = prod.precos[mk] || {}; if (t[m] && t[m] < min) { min = t[m]; promo = (t.promo || []).includes(m); } });
    return { min: min === Infinity ? null : min, promo };
  };
  const categorias = ["Todas", ...new Set(catalogo.map(p => p.categoria))];
  const catalogoFiltrado = catalogo.filter(p => catAtiva === "Todas" || p.categoria === catAtiva);
  const pararCamera = async () => { if (scannerRef.current) { try { await scannerRef.current.stop(); scannerRef.current.clear(); } catch {} scannerRef.current = null; } setCameraAtiva(false); };

  const processarCodigoLido = async (codigo) => {
    await pararCamera();
    if (codigo.startsWith("http")) { setScanStatus("QR Code da Nota detectado!"); setTextoExtraido(codigo); window.open(codigo, "_blank"); return; }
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
      const html5Qr = new Html5Qrcode("leitor-camera"); scannerRef.current = html5Qr;
      html5Qr.start({ facingMode: "environment" }, { fps: 10, qrbox: { width: 250, height: 150 } }, (txt) => processarCodigoLido(txt), () => {})
        .catch(() => { setScanStatus("Câmera indisponível neste dispositivo. Use o envio de imagem."); setCameraAtiva(false); });
    }, 200);
  };
    const normTxt = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  const lerImagemEncarte = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    setScanStatus("Lendo imagem do encarte/etiqueta (aguarde)..."); setItensEncarte([]);
    try {
      const { data: { text } } = await Tesseract.recognize(file, "por"); setTextoExtraido(text);
      const achados = [];
      const ignorar = ["total", "subtotal", "troco", "dinheiro", "cartao", "credito", "debito", "pix", "desconto", "tributos"];
      text.split("\n").map(l => l.trim()).filter(Boolean).forEach(linha => {
        const lNorm = normTxt(linha);
        if (ignorar.some(p => lNorm.includes(p))) return;
        const m = linha.match(/(\d{1,3}[,\.]\d{2})/);
        if (m) {
          const valor = parseFloat(m[1].replace(",", "."));
          if (valor <= 0.5 || valor >= 500) return;
          const pm = catalogo.find(p => lNorm.includes(normTxt(p.nome.split(" ")[0])));
          let marcaDetectada = pm ? pm.marcas[0] : "";
          if (pm) {
            const mAchada = pm.marcas.find(mc => lNorm.includes(normTxt(mc)));
            if (mAchada) marcaDetectada = mAchada;
          }
          achados.push({ texto: linha, valor, prodId: pm ? pm.id : catalogo[0].id, prodNome: pm ? pm.nome : "", marca: marcaDetectada, reconhecido: !!pm });
        }
      });
      setItensEncarte(achados);
      setScanStatus(achados.length ? achados.length + " item(ns) detectado(s)!" : "Nenhum preço encontrado.");
    } catch { setScanStatus("Erro ao ler imagem."); }
  };

  const aplicarItemEncarte = (item) => {
    const prod = catalogo.find(p => p.id === item.prodId); if (!prod) return;
    setFormPreco({ mercado: formPreco.mercado, prodId: prod.id, marca: item.marca || prod.marcas[0], valor: item.valor.toFixed(2).replace(".", ","), promo: true });
    setAbaColab("preco"); mostrarAviso("Preenchido: " + prod.nome + " (" + (item.marca || prod.marcas[0]) + ")!");
  };

  const aplicarTodosEncarte = () => {
    const validos = itensEncarte.filter(i => i.reconhecido);
    if (!validos.length) return;
    setCatalogo(prev => prev.map(p => {
      const match = validos.find(v => v.prodId === p.id);
      if (!match) return p;
      const precos = { ...p.precos };
      const tab = { ...(precos[formPreco.mercado] || {}) };
      const mc = match.marca || p.marcas[0];
      tab[mc] = match.valor;
      tab.promo = [...new Set([...(tab.promo || []), mc])];
      precos[formPreco.mercado] = tab;
      return { ...p, precos };
    }));
    setItensEncarte([]);
    validos.forEach(v => { const pObj = catalogo.find(x => x.id === v.prodId); enviarOfertaNuvem({ prodId: v.prodId, prodNome: pObj?.nome || "", categoria: pObj?.categoria || "Mercearia", marca: v.marca || pObj?.marcas[0], mercado: formPreco.mercado, preco: v.valor, promo: true }); }); mostrarAviso(validos.length + " oferta(s) salva(s) na nuvem até " + validade.split("-").reverse().join("/") + "!");
  };
  const sugestoes = busca.trim() ? catalogo.filter(p => p.nome.toLowerCase().includes(busca.toLowerCase()) || p.marcas.some(m => m.toLowerCase().includes(busca.toLowerCase()))) : [];
  const addItem = (id) => { setLista(prev => { const idx = prev.findIndex(i => i.id === id && i.marca === "Qualquer marca"); if (idx > -1) { const c = [...prev]; c[idx].qtd += 1; return c; } return [...prev, { id, marca: "Qualquer marca", qtd: 1, pego: false }]; }); setBusca(""); }; const togglePego = (idx) => setLista(prev => prev.map((it, i) => i === idx ? { ...it, pego: !it.pego } : it));
  const mudarQtd = (idx, d) => setLista(prev => prev.map((it, i) => i === idx ? { ...it, qtd: it.qtd + d } : it).filter(i => i.qtd > 0));
  const mudarMarca = (idx, marca) => setLista(prev => prev.map((it, i) => i === idx ? { ...it, marca } : it));
  const [listasSalvas, setListasSalvas] = useState(() => { try { const old = JSON.parse(localStorage.getItem("rcbl_favorita") || "[]"); const obj = JSON.parse(localStorage.getItem("rcbl_listas") || "{}"); if (old.length && !Object.keys(obj).length) obj["Minha Lista"] = old; return obj; } catch { return {}; } }); const limparLista = () => { setLista([]); setAberto(null); setVerMista(false); };   const salvarFavorita = () => { if (!lista.length) return; const nome = prompt("Nome desta lista (ex: Compra do Mês, Churrasco):", "Compra do Mês"); if (!nome || !nome.trim()) return; const prox = { ...listasSalvas, [nome.trim()]: lista }; setListasSalvas(prox); localStorage.setItem("rcbl_listas", JSON.stringify(prox)); mostrarAviso("Lista \"" + nome.trim() + "\" salva!"); };   const carregarFavorita = (nome) => { const itens = listasSalvas[nome]; if (!itens) return; setLista(itens.map(i => ({ ...i, pego: false }))); setAberto(null); mostrarAviso("Lista \"" + nome + "\" aberta!"); }; const excluirFavorita = (nome) => { const prox = { ...listasSalvas }; delete prox[nome]; setListasSalvas(prox); localStorage.setItem("rcbl_listas", JSON.stringify(prox)); };
  const salvarPreco = (e) => { e.preventDefault(); const num = parseFloat(String(formPreco.valor).replace(",", ".")); if (!num || num <= 0) return; setCatalogo(prev => prev.map(p => { if (p.id !== formPreco.prodId) return p; const precos = { ...p.precos }; const tab = { ...(precos[formPreco.mercado] || {}) }; tab[formPreco.marca] = num; const promos = new Set(tab.promo || []); formPreco.promo ? promos.add(formPreco.marca) : promos.delete(formPreco.marca); tab.promo = [...promos]; precos[formPreco.mercado] = tab; return { ...p, precos }; })); const pObj = catalogo.find(x => x.id === formPreco.prodId); enviarOfertaNuvem({ prodId: formPreco.prodId, prodNome: pObj?.nome || "", categoria: pObj?.categoria || "Mercearia", marca: formPreco.marca, mercado: formPreco.mercado, preco: num, promo: formPreco.promo }); setFormPreco(prev => ({ ...prev, valor: "" })); mostrarAviso("Salvo na nuvem até " + validade.split("-").reverse().join("/") + "!"); };
  const salvarNovoProduto = (e) => { e.preventDefault(); const num = parseFloat(String(formNovo.valor).replace(",", ".")); const marcas = formNovo.marcasTxt.split(",").map(m => m.trim()).filter(Boolean); if (!formNovo.nome.trim() || !marcas.length || !num || num <= 0) return; const id = "prod_" + Date.now(); const todosMercados = [...new Set(Object.values(RAS_DF).flat())]; const precos = {}; todosMercados.forEach(m => { const tab = { promo: m === formNovo.mercado && formNovo.promo ? [marcas[0]] : [] }; marcas.forEach((mc, i) => { tab[mc] = m === formNovo.mercado && i === 0 ? num : +(num * (1 + i * 0.05)).toFixed(2); }); precos[m] = tab; }); setCatalogo(prev => [...prev, { id, categoria: formNovo.categoria, nome: formNovo.nome.trim(), marcas, precos }]); setFormNovo({ nome: "", categoria: "Mercearia", marcasTxt: "", mercado: formNovo.mercado, valor: "", promo: true }); mostrarAviso("Produto cadastrado!"); };
  const resetarDados = () => { localStorage.removeItem("rcbl_catalogo"); setCatalogo(CATALOGO); mostrarAviso("Catálogo restaurado."); };
  const ranking = useMemo(() => { return (RAS_DF[ra] || []).map(mercado => { let total = 0, promos = 0; const itens = lista.map(item => { const prod = catalogo.find(p => p.id === item.id); if (!prod) return null; const tab = prod.precos[mercado] || Object.values(prod.precos)[0] || {}; let marcaUsada = item.marca; let preco = item.marca === "Qualquer marca" ? Math.min(...prod.marcas.map(m => tab[m]).filter(v => typeof v === "number")) : (tab[item.marca] || Math.min(...Object.values(tab).filter(v => typeof v === "number"))); if (item.marca === "Qualquer marca") marcaUsada = prod.marcas.find(m => tab[m] === preco); const emPromo = (tab.promo || []).includes(marcaUsada);
      const validoAte = (tab.validades || {})[marcaUsada] || null;
      if (emPromo) promos++;
      total += preco * item.qtd;
      return { nome: prod.nome, marcaUsada, qtd: item.qtd, preco, sub: preco * item.qtd, emPromo, validoAte }; }).filter(Boolean); return { mercado, total, promos, itens }; }).sort((a, b) => a.total - b.total); }, [lista, ra, catalogo]);
  const compraMista = useMemo(() => { const mercados = RAS_DF[ra] || []; if (!mercados.length || !lista.length) return { total: 0, itens: [] }; let total = 0; const itens = lista.map(item => { const prod = catalogo.find(p => p.id === item.id); if (!prod) return null; let best = null; mercados.forEach(mercado => { const tab = prod.precos[mercado] || Object.values(prod.precos)[0] || {}; let marcaUsada = item.marca; let preco = item.marca === "Qualquer marca" ? Math.min(...prod.marcas.map(m => tab[m]).filter(v => typeof v === "number")) : (tab[item.marca] || Math.min(...Object.values(tab).filter(v => typeof v === "number"))); if (item.marca === "Qualquer marca") marcaUsada = prod.marcas.find(m => tab[m] === preco); if (!best || preco < best.preco) {
        const emPromo = (tab.promo || []).includes(marcaUsada);
        const validoAte = (tab.validades || {})[marcaUsada] || null;
        best = { nome: prod.nome, mercado, marcaUsada, qtd: item.qtd, preco, sub: preco * item.qtd, emPromo, validoAte };
      } }); total += best.sub; return best; }).filter(Boolean); return { total, itens }; }, [lista, ra, catalogo]);
  const melhor = ranking[0]; const pior = ranking[ranking.length - 1]; const economia = melhor && pior ? pior.total - melhor.total : 0; const economiaMista = melhor ? melhor.total - compraMista.total : 0;
  const enviarWhatsApp = (misto = false) => { if (!melhor) return; let txt = `*Feira de Casa RCBL - ${ra}*\n\n`; if (misto) { txt += `*Compra Mista - Total: ${fmt(compraMista.total)}*\n\n`; compraMista.itens.forEach(it => { txt += `- ${it.qtd}x ${it.nome} (${it.marcaUsada}) -> *${it.mercado}*: ${fmt(it.sub)}\n`; }); } else { txt += `*${melhor.mercado} - Total: ${fmt(melhor.total)}*\n\n`; melhor.itens.forEach(it => { txt += `- ${it.qtd}x ${it.nome} (${it.marcaUsada}): ${fmt(it.sub)}\n`; }); } navigator.clipboard.writeText(txt); mostrarAviso("Lista copiada!"); };
  const prodSelecionado = catalogo.find(p => p.id === formPreco.prodId) || catalogo[0];

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-hidden pb-24">
      <div className="bg-emerald-700 text-white px-3 py-3.5 shadow">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2.5">
          <div><h1 className="text-xl sm:text-2xl font-extrabold leading-tight">Feira de Casa <span className="text-amber-300">RCBL</span></h1><p className="text-[11px] sm:text-xs text-emerald-100">Comparador por marca • DF {nuvemOk ? "• Nuvem Ativa" : ""}</p></div>
          <div className="flex items-center justify-between gap-2 w-full sm:w-auto">
            {!jaInstalado && <button onClick={instalarApp} className="bg-white text-emerald-900 hover:bg-emerald-50 font-extrabold text-xs px-3 py-2 rounded-lg shadow-sm whitespace-nowrap">📲 Instalar App</button>}<button onClick={() => { setModalColab(!modalColab); if (modalColab) pararCamera(); }} className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs px-3 py-2 rounded-lg shadow-sm whitespace-nowrap">{modalColab ? "Fechar" : "+ Encarte / Scanner"}</button>
            <div className="bg-emerald-800 px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 min-w-0"><span className="text-xs text-emerald-200">RA:</span><select value={ra} onChange={e => { setRa(e.target.value); setFormPreco(f => ({ ...f, mercado: RAS_DF[e.target.value][0] })); }} className="bg-transparent font-bold text-xs sm:text-sm outline-none cursor-pointer truncate">{Object.keys(RAS_DF).map(r => <option key={r} value={r} className="text-slate-900">{r}</option>)}</select></div>
          </div>
        </div>
      </div>
      {dicaIos && <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50" onClick={() => setDicaIos(false)}><div className="bg-white rounded-2xl p-5 max-w-sm text-slate-800 space-y-3 shadow-xl" onClick={e => e.stopPropagation()}><h3 className="font-extrabold text-base text-emerald-900">📲 Como instalar no celular</h3><p className="text-sm">1. Toque nos <b>3 pontinhos (⋮)</b> no alto do navegador (ou no ícone <b>Compartilhar ⬆️</b> no iPhone).</p><p className="text-sm">2. Escolha <b>"Instalar aplicativo"</b> ou <b>"Adicionar à tela inicial"</b>.</p><button onClick={() => setDicaIos(false)} className="w-full bg-emerald-700 text-white font-bold py-2 rounded-xl text-sm">Entendi</button></div></div>}{dicaIos && <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50" onClick={() => setDicaIos(false)}><div className="bg-white rounded-2xl p-5 max-w-sm text-slate-800 space-y-3 shadow-xl" onClick={e => e.stopPropagation()}><h3 className="font-extrabold text-base text-emerald-900">📲 Como instalar no celular</h3><p className="text-sm">1. Toque nos <b>3 pontinhos (⋮)</b> no alto do navegador (ou no ícone <b>Compartilhar ⬆️</b> no iPhone).</p><p className="text-sm">2. Escolha <b>"Instalar aplicativo"</b> ou <b>"Adicionar à tela inicial"</b>.</p><button onClick={() => setDicaIos(false)} className="w-full bg-emerald-700 text-white font-bold py-2 rounded-xl text-sm">Entendi</button></div></div>}{aviso && <div className="max-w-5xl mx-auto px-3 mt-3"><div className="bg-emerald-100 border border-emerald-400 text-emerald-900 text-xs font-bold px-3 py-2 rounded-xl">{aviso}</div></div>}
      {modalColab && (
        <div className="max-w-5xl mx-auto px-3 mt-3"><div className="bg-white p-4 rounded-2xl shadow-md border-2 border-amber-400">
          <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
            <div className="flex flex-wrap gap-1.5">
              <button onClick={() => setAbaColab("scanner")} className={`text-xs font-bold px-2.5 py-1.5 rounded-lg ${abaColab === "scanner" ? "bg-amber-400 text-emerald-950" : "bg-slate-100"}`}>Encarte / QR</button>
              <button onClick={() => { pararCamera(); setAbaColab("preco"); }} className={`text-xs font-bold px-2.5 py-1.5 rounded-lg ${abaColab === "preco" ? "bg-emerald-700 text-white" : "bg-slate-100"}`}>Preço</button>
              <button onClick={() => { pararCamera(); setAbaColab("novo"); }} className={`text-xs font-bold px-2.5 py-1.5 rounded-lg ${abaColab === "novo" ? "bg-emerald-700 text-white" : "bg-slate-100"}`}>+ Produto</button>
            </div>
            <div className="flex items-center gap-2"><label className="text-[11px] font-bold text-slate-600 flex items-center gap-1">Válido até: <input type="date" value={validade} onChange={e => setValidade(e.target.value)} className="border rounded px-1.5 py-0.5 text-xs" /></label><button onClick={resetarDados} className="text-xs text-slate-400 hover:text-rose-600 underline">Restaurar</button></div>
          </div>
          {abaColab === "scanner" && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2"><h4 className="font-bold text-xs sm:text-sm text-slate-800">1. Câmera (Código / QR Nota)</h4>{!cameraAtiva ? <button onClick={iniciarCamera} className="bg-emerald-700 text-white text-xs font-bold px-3.5 py-2 rounded-lg">Abrir Câmera</button> : <button onClick={pararCamera} className="bg-rose-600 text-white text-xs font-bold px-3.5 py-2 rounded-lg">Parar Câmera</button>}<div id="leitor-camera" className="w-full max-w-xs mx-auto overflow-hidden rounded-lg"></div></div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2"><h4 className="font-bold text-xs sm:text-sm text-slate-800">2. Foto de Encarte ou Etiqueta</h4><input type="file" accept="image/*" onChange={lerImagemEncarte} className="block w-full text-xs text-slate-600 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-amber-400 file:text-emerald-950" /></div>
              </div>
              {scanStatus && <p className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg">{scanStatus}</p>}
              {itensEncarte.length > 0 && <div className="space-y-2"><div className="flex items-center justify-between"><span className="text-xs font-bold text-slate-700">Detectados ({formPreco.mercado}):</span>{itensEncarte.some(x => x.reconhecido) && <button onClick={aplicarTodosEncarte} className="bg-emerald-700 text-white font-bold px-2.5 py-1 rounded text-xs">Aplicar todos ({itensEncarte.filter(x => x.reconhecido).length})</button>}</div>{itensEncarte.map((it, i) => <div key={i} className="flex justify-between items-center gap-2 bg-amber-50 border border-amber-200 p-2 rounded-lg text-xs"><span className="truncate flex-1 min-w-0">{it.texto}</span><div className="flex items-center gap-1.5 shrink-0"><span className="font-extrabold text-emerald-700">{fmt(it.valor)}</span><button onClick={() => aplicarItemEncarte(it)} className="bg-emerald-700 text-white font-bold px-2 py-1 rounded">Usar</button></div></div>)}</div>}
            </div>
          )}
          {abaColab === "preco" && (<form onSubmit={salvarPreco} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-2.5 items-end"><div><label className="block text-xs font-bold text-slate-600 mb-1">Mercado</label><select value={formPreco.mercado} onChange={e => setFormPreco({ ...formPreco, mercado: e.target.value })} className="w-full border rounded-lg px-2 py-2 text-xs">{(RAS_DF[ra] || []).map(m => <option key={m} value={m}>{m}</option>)}</select></div><div><label className="block text-xs font-bold text-slate-600 mb-1">Produto</label><select value={formPreco.prodId} onChange={e => { const p = catalogo.find(x => x.id === e.target.value); setFormPreco({ ...formPreco, prodId: p.id, marca: p.marcas[0] }); }} className="w-full border rounded-lg px-2 py-2 text-xs">{catalogo.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}</select></div><div><label className="block text-xs font-bold text-slate-600 mb-1">Marca</label><select value={formPreco.marca} onChange={e => setFormPreco({ ...formPreco, marca: e.target.value })} className="w-full border rounded-lg px-2 py-2 text-xs">{prodSelecionado.marcas.map(m => <option key={m} value={m}>{m}</option>)}</select></div><div><label className="block text-xs font-bold text-slate-600 mb-1">Preço (R$)</label><input type="text" required placeholder="21,90" value={formPreco.valor} onChange={e => setFormPreco({ ...formPreco, valor: e.target.value })} className="w-full border rounded-lg px-2 py-2 text-xs" /></div><div className="flex items-center justify-between gap-2"><label className="flex items-center gap-1.5 text-xs font-semibold"><input type="checkbox" checked={formPreco.promo} onChange={e => setFormPreco({ ...formPreco, promo: e.target.checked })} /> Oferta</label><button type="submit" className="bg-emerald-700 text-white font-bold text-xs px-4 py-2 rounded-lg">Salvar</button></div></form>)}
          {abaColab === "novo" && (<form onSubmit={salvarNovoProduto} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-2.5 items-end"><div><label className="block text-xs font-bold text-slate-600 mb-1">Produto</label><input type="text" required placeholder="Macarrão 500g" value={formNovo.nome} onChange={e => setFormNovo({ ...formNovo, nome: e.target.value })} className="w-full border rounded-lg px-2 py-2 text-xs" /></div><div><label className="block text-xs font-bold text-slate-600 mb-1">Categoria</label><select value={formNovo.categoria} onChange={e => setFormNovo({ ...formNovo, categoria: e.target.value })} className="w-full border rounded-lg px-2 py-2 text-xs"><option>Mercearia</option><option>Laticínios</option><option>Carnes</option><option>Limpeza</option><option>Hortifrúti</option><option>Bebidas</option><option>Higiene</option></select></div><div><label className="block text-xs font-bold text-slate-600 mb-1">Marcas</label><input type="text" required placeholder="Barilla, Galo" value={formNovo.marcasTxt} onChange={e => setFormNovo({ ...formNovo, marcasTxt: e.target.value })} className="w-full border rounded-lg px-2 py-2 text-xs" /></div><div><label className="block text-xs font-bold text-slate-600 mb-1">Mercado & R$</label><div className="flex gap-1"><select value={formNovo.mercado} onChange={e => setFormNovo({ ...formNovo, mercado: e.target.value })} className="w-1/2 border rounded-lg px-1 py-2 text-xs">{(RAS_DF[ra] || []).map(m => <option key={m} value={m}>{m}</option>)}</select><input type="text" required placeholder="4,99" value={formNovo.valor} onChange={e => setFormNovo({ ...formNovo, valor: e.target.value })} className="w-1/2 border rounded-lg px-2 py-2 text-xs" /></div></div><button type="submit" className="bg-emerald-700 text-white font-bold text-xs px-4 py-2 rounded-lg">Cadastrar</button></form>)}
        </div></div>
      )}
      <div className="max-w-5xl mx-auto px-3 py-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 min-w-0">
          <div className="flex justify-between items-center mb-2.5"><div className="flex items-center gap-2"><h2 className="font-bold text-base sm:text-lg">1. Sua Lista</h2>{lista.length > 0 && <span className="text-[11px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">{lista.filter(i => i.pego).length}/{lista.length} no carrinho</span>}</div>{lista.length > 0 && <div className="flex items-center gap-2"><button onClick={salvarFavorita} className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3 py-1.5 rounded-lg shadow-sm">💾 Salvar Minha Lista</button><button onClick={limparLista} className="text-xs text-rose-600 font-semibold px-1.5">Limpar</button></div>}</div>
          <div className="relative mb-2.5"><input type="text" value={busca} onChange={e => setBusca(e.target.value)} placeholder="Buscar produto ou marca..." className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm outline-none" />{sugestoes.length > 0 && <div className="absolute w-full bg-white border border-slate-200 rounded-xl shadow-lg mt-1 z-10">{sugestoes.map(p => <button key={p.id} onClick={() => addItem(p.id)} className="w-full text-left px-3 py-2 hover:bg-emerald-50 text-sm flex justify-between border-b last:border-0"><span>{p.nome}</span><span className="text-emerald-600 font-bold">+ Add</span></button>)}</div>}</div>
          <div className="flex flex-wrap gap-1.5 mb-2.5">{categorias.map(cat => <button key={cat} onClick={() => setCatAtiva(cat)} className={`text-xs px-2.5 py-1 rounded-full font-medium shrink-0 ${catAtiva === cat ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-600"}`}>{cat}</button>)}</div>
          <div className="flex flex-wrap gap-1.5 mb-3">{(verTodosProds || catAtiva !== "Todas" ? catalogoFiltrado : catalogoFiltrado.slice(0, 6)).map(p => <button key={p.id} onClick={() => addItem(p.id)} className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-full">+ {p.nome}</button>)}{catAtiva === "Todas" && catalogoFiltrado.length > 6 && <button onClick={() => setVerTodosProds(!verTodosProds)} className="text-xs bg-slate-200 text-slate-700 font-bold px-2.5 py-1 rounded-full">{verTodosProds ? "Menos" : "+ Ver todos (" + catalogoFiltrado.length + ")"}</button>}</div>
          {lista.length === 0 ? <div className="text-center py-6 px-3 bg-slate-50 rounded-xl space-y-2.5"><p className="text-xs font-bold uppercase tracking-wide text-slate-500">{Object.keys(listasSalvas).length > 0 ? "📋 Suas Listas Salvas (toque para abrir):" : "Busque produtos acima para montar sua lista"}</p>{Object.entries(listasSalvas).map(([nome, its]) => (<div key={nome} className="flex gap-1.5"><button onClick={() => carregarFavorita(nome)} className="flex-1 bg-amber-400 hover:bg-amber-500 text-amber-950 font-extrabold text-sm py-2.5 px-3 rounded-xl shadow-sm text-left">📂 {nome} ({its.length} itens)</button><button onClick={() => excluirFavorita(nome)} title="Excluir lista" className="bg-rose-100 text-rose-700 font-bold px-3 rounded-xl">✕</button></div>))}</div> : <div className="space-y-2">{lista.map((item, idx) => { const prod = catalogo.find(p => p.id === item.id); if (!prod) return null; return (<div key={idx} className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 transition-colors ${item.pego ? "bg-emerald-50/70 border-emerald-300 opacity-75" : "bg-slate-50 border-slate-200"}`}><input type="checkbox" checked={!!item.pego} onChange={() => togglePego(idx)} className="w-5 h-5 accent-emerald-700 rounded cursor-pointer shrink-0" /><div className="min-w-0 flex-1"><p className={`font-semibold text-sm truncate ${item.pego ? "line-through text-slate-500" : ""}`}>{prod.nome}</p><select value={item.marca} onChange={e => mudarMarca(idx, e.target.value)} className="mt-1 w-full max-w-[275px] text-xs bg-white border border-slate-300 rounded px-2 py-1"><option value="Qualquer marca">Qualquer marca (Menor)</option>{(() => { const infos = prod.marcas.map(m => ({ m, ...infoMarcaRA(prod, m) })); const menorGeral = Math.min(...infos.map(x => x.min || Infinity)); return infos.map(x => <option key={x.m} value={x.m}>{x.m}{x.min ? ` — ${fmt(x.min)}` : ""}{x.promo ? " 🔥 OFERTA" : (x.min === menorGeral ? " (Mais barata)" : "")}</option>); })()}</select></div><div className="flex items-center gap-1.5 shrink-0"><button onClick={() => mudarQtd(idx, -1)} className="w-7 h-7 bg-white border rounded font-bold">-</button><span className="font-bold text-sm w-4 text-center">{item.qtd}</span><button onClick={() => mudarQtd(idx, 1)} className="w-7 h-7 bg-emerald-600 text-white rounded font-bold">+</button><button onClick={() => setLista(prev => prev.filter((_, i) => i !== idx))} title="Remover item" className="px-1 text-base hover:opacity-75 transition-opacity ml-0.5">🗑️</button></div></div>); })}</div>}
        </div>
        <div ref={resumoRef} className="space-y-4 min-w-0">
          {lista.length > 0 && melhor && (<>
            <div className="bg-emerald-700 text-white p-4 rounded-2xl shadow-md"><div className="flex flex-wrap justify-between items-center gap-1 mb-1"><span className="text-xs uppercase font-bold text-emerald-200">Melhor em {ra}</span>{economia > 0 && <span className="bg-amber-400 text-emerald-950 text-xs font-extrabold px-2 py-0.5 rounded-full">Economia até {fmt(economia)}</span>}</div><h3 className="text-xl sm:text-2xl font-black">{melhor.mercado}</h3><div className="flex justify-between items-end gap-2 mt-1"><div><p className="text-2xl sm:text-3xl font-extrabold text-amber-300">{fmt(melhor.total)}</p><p className="text-xs text-emerald-100">{melhor.promos} oferta(s) na cesta</p></div><div className="flex flex-col sm:flex-row gap-1.5 shrink-0"><a href={urlRota(melhor.mercado)} target="_blank" rel="noopener noreferrer" className="bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-extrabold px-3 py-1.5 rounded-lg text-center shadow-sm">📍 Como chegar</a><button onClick={() => enviarWhatsApp(false)} className="bg-white text-emerald-800 text-xs font-bold px-3 py-1.5 rounded-lg">Copiar Lista</button></div></div></div>
            {economiaMista > 0.05 && (<div className="bg-amber-50 border border-amber-300 p-3.5 rounded-2xl"><div className="flex justify-between items-center gap-2"><div><p className="text-xs font-extrabold text-amber-800 uppercase">Modo Caçador de Ofertas</p><p className="text-xs sm:text-sm text-slate-700">Dividindo: <b className="text-emerald-700">{fmt(compraMista.total)}</b> (-{fmt(economiaMista)})</p></div><button onClick={() => setVerMista(!verMista)} className="text-xs bg-amber-400 text-amber-950 font-bold px-2.5 py-1.5 rounded-lg shrink-0">{verMista ? "Ocultar" : "Ver divisão"}</button></div>{verMista && (<div className="mt-3 pt-3 border-t border-amber-200 space-y-1.5 text-xs">{compraMista.itens.map((it, i) => <div key={i} className="flex justify-between gap-2"><span className="truncate">{it.qtd}x {it.nome} (<b>{it.marcaUsada}</b>){it.emPromo && it.validoAte ? <span className="ml-1 bg-amber-200 text-amber-950 px-1 rounded font-bold">até {it.validoAte.split("-").slice(1).reverse().join("/")}</span> : null}</span><span className="shrink-0"><b className="text-emerald-700">{it.mercado}</b>: {fmt(it.sub)}</span></div>)}<div className="pt-2 text-right"><button onClick={() => enviarWhatsApp(true)} className="bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-lg">Copiar Mista</button></div></div>)}</div>)}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 space-y-2"><h3 className="font-bold text-base mb-2">2. Ranking dos Mercados ({ra})</h3>{ranking.map((r, pos) => (<div key={r.mercado} className={`border rounded-xl ${pos === 0 ? "border-emerald-500 bg-emerald-50/30" : "border-slate-200"}`}><button onClick={() => setAberto(aberto === r.mercado ? null : r.mercado)} className="w-full p-3 flex justify-between items-center gap-2 text-left"><div className="min-w-0"><span className={`text-xs font-bold px-1.5 py-0.5 rounded mr-1.5 ${pos === 0 ? "bg-emerald-600 text-white" : "bg-slate-200"}`}>#{pos + 1}</span><span className="font-bold text-sm">{r.mercado}</span><p className="text-xs text-slate-500 mt-0.5">{r.promos} oferta(s) • Ver itens</p></div><div className="text-right shrink-0"><p className="font-extrabold text-sm">{fmt(r.total)}</p>{pos > 0 && <p className="text-xs text-rose-600">+{fmt(r.total - melhor.total)}</p>}</div></button>{aberto === r.mercado && <div className="px-3 pb-3 pt-2 border-t text-xs space-y-1">{r.itens.map((it, i) => <div key={i} className="flex justify-between gap-2"><span className="truncate">{it.qtd}x {it.nome} (<b>{it.marcaUsada}</b>) {it.emPromo && <span className="bg-amber-200 text-amber-950 px-1.5 py-0.5 rounded font-bold">OFERTA • {it.validoAte ? `até ${it.validoAte.split("-").slice(1).reverse().join("/")}` : "válido hoje"}</span>}</span><span className="font-bold shrink-0">{fmt(it.sub)}</span></div>)}<div className="pt-2.5 mt-2 border-t border-slate-100 flex flex-wrap gap-2"><button onClick={() => setMapaAberto(mapaAberto === r.mercado ? null : r.mercado)} className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-2.5 py-1.5 rounded-lg">{mapaAberto === r.mercado ? "Fechar mapa" : "🗺️ Ver mapa"}</button><a href={urlRota(r.mercado)} target="_blank" rel="noopener noreferrer" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-lg">📍 Traçar rota GPS</a></div>{mapaAberto === r.mercado && <iframe src={urlEmbed(r.mercado)} className="w-full h-48 rounded-xl border border-slate-200 mt-2" loading="lazy"></iframe>}</div>}</div>))}</div>
          </>)}
        </div>
      </div>
      {lista.length > 0 && melhor && (<div className="fixed bottom-0 inset-x-0 bg-emerald-900 text-white px-4 py-2.5 shadow-lg border-t border-emerald-700 flex items-center justify-between md:hidden z-20"><div className="min-w-0 pr-2"><p className="text-[11px] text-emerald-200 uppercase font-bold truncate">Melhor: {melhor.mercado}</p><p className="text-base font-black text-amber-300 leading-tight">{fmt(melhor.total)} {economia > 0 && <span className="text-xs font-normal text-emerald-100">(-{fmt(economia)})</span>}</p></div><button onClick={() => resumoRef.current?.scrollIntoView({ behavior: "smooth" })} className="bg-amber-400 text-emerald-950 font-extrabold text-xs px-3 py-2 rounded-lg shrink-0">Ver Ranking</button></div>)}
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);





























const { useState, useMemo } = React;

function App() {
  const [ra, setRa] = useState('Ceilândia');
  const [busca, setBusca] = useState('');
  const [aberto, setAberto] = useState(null);
  const [lista, setLista] = useState([
    { id: 'arroz', marca: 'Tio João', qtd: 2 },
    { id: 'feijao', marca: 'Qualquer marca', qtd: 3 },
    { id: 'cafe', marca: 'Pilão', qtd: 2 }
  ]);

  const fmt = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const sugestoes = busca.trim()
    ? CATALOGO.filter(p => p.nome.toLowerCase().includes(busca.toLowerCase()) || p.marcas.some(m => m.toLowerCase().includes(busca.toLowerCase())))
    : [];

  const addItem = (id) => {
    setLista(prev => {
      const idx = prev.findIndex(i => i.id === id && i.marca === 'Qualquer marca');
      if (idx > -1) {
        const copia = [...prev];
        copia[idx].qtd += 1;
        return copia;
      }
      return [...prev, { id, marca: 'Qualquer marca', qtd: 1 }];
    });
    setBusca('');
  };

  const mudarQtd = (idx, delta) => {
    setLista(prev => prev.map((item, i) => i === idx ? { ...item, qtd: item.qtd + delta } : item).filter(i => i.qtd > 0));
  };

  const mudarMarca = (idx, marca) => {
    setLista(prev => prev.map((item, i) => i === idx ? { ...item, marca } : item));
  };

  const ranking = useMemo(() => {
    return (RAS_DF[ra] || []).map(mercado => {
      let total = 0, promos = 0;
      const itens = lista.map(item => {
        const prod = CATALOGO.find(p => p.id === item.id);
        const tab = prod.precos[mercado];
        let marcaUsada = item.marca;
        let preco = 0;

        if (item.marca === 'Qualquer marca') {
          preco = Math.min(...prod.marcas.map(m => tab[m]));
          marcaUsada = prod.marcas.find(m => tab[m] === preco);
        } else {
          preco = tab[item.marca];
        }

        const emPromo = tab.promo.includes(marcaUsada);
        if (emPromo) promos++;
        total += preco * item.qtd;
        return { nome: prod.nome, marcaUsada, qtd: item.qtd, preco, sub: preco * item.qtd, emPromo };
      });
      return { mercado, total, promos, itens };
    }).sort((a, b) => a.total - b.total);
  }, [lista, ra]);

  const melhor = ranking[0];
  const pior = ranking[ranking.length - 1];
  const economia = melhor && pior ? pior.total - melhor.total : 0;

  return (
    <div className="min-h-screen pb-10">
      <header className="bg-emerald-700 text-white p-4 shadow">
        <div className="max-w-5xl mx-auto flex flex-wrap justify-between items-center gap-3">
          <div>
            <h1 className="text-2xl font-extrabold">Feira de Casa <span className="text-amber-300">RCBL</span></h1>
            <p className="text-xs text-emerald-100">Comparador de compras por marca • Distrito Federal</p>
          </div>
          <div className="bg-emerald-800 px-3 py-1.5 rounded-lg flex items-center gap-2">
            <span className="text-xs text-emerald-200">Região (RA):</span>
            <select value={ra} onChange={e => setRa(e.target.value)} className="bg-transparent font-bold text-sm outline-none cursor-pointer">
              {Object.keys(RAS_DF).map(r => <option key={r} value={r} className="text-slate-900">{r}</option>)}
            </select>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 grid md:grid-cols-2 gap-6 mt-2">
        <section className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="font-bold text-lg mb-3">1. Sua Lista de Feira</h2>
          <div className="relative mb-3">
            <input type="text" value={busca} onChange={e => setBusca(e.target.value)} placeholder="Buscar produto ou marca..." className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm outline-none" />
            {sugestoes.length > 0 && (
              <div className="absolute w-full bg-white border border-slate-200 rounded-xl shadow-lg mt-1 z-10">
                {sugestoes.map(p => (
                  <button key={p.id} onClick={() => addItem(p.id)} className="w-full text-left px-3 py-2 hover:bg-emerald-50 text-sm flex justify-between border-b last:border-0">
                    <span>{p.nome}</span><span className="text-emerald-600 font-bold">+ Adicionar</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {CATALOGO.map(p => (
              <button key={p.id} onClick={() => addItem(p.id)} className="text-xs bg-slate-100 hover:bg-emerald-100 px-2.5 py-1 rounded-full">
                + {p.nome.split(' ')[0]}
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            {lista.map((item, idx) => {
              const prod = CATALOGO.find(p => p.id === item.id);
              return (
                <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-sm">{prod.nome}</p>
                    <select value={item.marca} onChange={e => mudarMarca(idx, e.target.value)} className="mt-1 text-xs bg-white border border-slate-300 rounded px-2 py-1">
                      <option value="Qualquer marca">Qualquer marca (Menor preço)</option>
                      {prod.marcas.map(m => <option key={m} value={m}>Exigir: {m}</option>)}
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => mudarQtd(idx, -1)} className="w-7 h-7 bg-white border rounded font-bold">-</button>
                    <span className="font-bold text-sm w-4 text-center">{item.qtd}</span>
                    <button onClick={() => mudarQtd(idx, 1)} className="w-7 h-7 bg-emerald-600 text-white rounded font-bold">+</button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-4">
          {lista.length > 0 && melhor && (
            <>
              <div className="bg-emerald-700 text-white p-5 rounded-2xl shadow-md">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs uppercase font-bold text-emerald-200">Melhor Compra em {ra}</span>
                  {economia > 0 && <span className="bg-amber-400 text-emerald-950 text-xs font-extrabold px-2 py-0.5 rounded-full">Economia de até {fmt(economia)}</span>}
                </div>
                <h3 className="text-2xl font-black">{melhor.mercado}</h3>
                <p className="text-3xl font-extrabold text-amber-300 mt-1">{fmt(melhor.total)}</p>
                <p className="text-xs text-emerald-100 mt-1">{melhor.promos} item(ns) em oferta nessa cesta</p>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-2.5">
                <h3 className="font-bold text-base mb-2">2. Ranking dos Mercados ({ra})</h3>
                {ranking.map((r, pos) => (
                  <div key={r.mercado} className={`border rounded-xl ${pos === 0 ? 'border-emerald-500 bg-emerald-50/30' : 'border-slate-200'}`}>
                    <button onClick={() => setAberto(aberto === r.mercado ? null : r.mercado)} className="w-full p-3.5 flex justify-between items-center text-left">
                      <div>
                        <span className={`text-xs font-bold px-2 py-0.5 rounded mr-2 ${pos === 0 ? 'bg-emerald-600 text-white' : 'bg-slate-200'}`}>#{pos + 1}</span>
                        <span className="font-bold">{r.mercado}</span>
                        <p className="text-xs text-slate-500 mt-0.5">{r.promos} oferta(s) • Ver detalhes</p>
                      </div>
                      <div className="text-right">
                        <p className="font-extrabold">{fmt(r.total)}</p>
                        {pos > 0 && <p className="text-xs text-rose-600">+{fmt(r.total - melhor.total)}</p>}
                      </div>
                    </button>
                    {aberto === r.mercado && (
                      <div className="px-3.5 pb-3 pt-2 border-t text-xs space-y-1">
                        {r.itens.map((it, i) => (
                          <div key={i} className="flex justify-between">
                            <span>{it.qtd}x {it.nome} (<b>{it.marcaUsada}</b>) {it.emPromo && <span className="bg-amber-200 px-1 rounded font-bold">OFERTA</span>}</span>
                            <span className="font-bold">{fmt(it.sub)}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);

// Guarda tudo no próprio aparelho (IndexedDB). Nada sai daqui sem a pessoa pedir.
const Local = (() => {
  const urls = new Map(), docs = new Map(), ouvintes = new Set(); let bd;
  const pedir = r => new Promise((s, n) => { r.onsuccess = () => s(r.result); r.onerror = () => n(r.error); });
  const fim = t => new Promise((s, n) => { t.oncomplete = () => s(); t.onerror = t.onabort = () => n(t.error || new Error('sem espaço')); });
  const por = async (loja, id, v) => { const t = bd.transaction(loja, 'readwrite'); v === undefined ? t.objectStore(loja).delete(id) : t.objectStore(loja).put(v, id); await fim(t); };
  const pronto = (async () => {
    const r = indexedDB.open('close', 1); r.onupgradeneeded = () => { r.result.createObjectStore('docs'); r.result.createObjectStore('fotos'); }; bd = await pedir(r);
    const ler = async loja => { const s = bd.transaction(loja).objectStore(loja), [k, v] = await Promise.all([pedir(s.getAllKeys()), pedir(s.getAll())]); return k.map((x, i) => [x, v[i]]); };
    for (const [k, v] of await ler('docs')) docs.set(k, v); for (const [k, v] of await ler('fotos')) urls.set(k, URL.createObjectURL(new Blob([v.b], { type: v.t })));
  })();
  const avisa = p => { for (const o of ouvintes) if (p === o.p || p.startsWith(o.p + '/')) o.f(); };
  const foto = p => ({ id: p.split('/').pop(), exists: docs.has(p), data: () => docs.get(p) });
  const ouvir = (p, f) => { const o = { p, f }; ouvintes.add(o); setTimeout(f, 0); return () => ouvintes.delete(o); };
  const doc = p => ({ get: async () => foto(p), set: async d => { const v = JSON.parse(JSON.stringify(d)); await por('docs', p, v); docs.set(p, v); avisa(p); }, delete: async () => { await por('docs', p); docs.delete(p); avisa(p); }, onSnapshot: f => ouvir(p, () => f(foto(p))) });
  const db = { doc, collection: c => ({ doc: i => doc(c + '/' + i), onSnapshot: f => ouvir(c, () => f({ docs: [...docs.keys()].filter(k => k.startsWith(c + '/')).map(foto) })) }) };
  let n = 0; const guardar = async (id, blob) => { const b = await blob.arrayBuffer(); await por('fotos', id, { b, t: blob.type }); if (urls.has(id)) URL.revokeObjectURL(urls.get(id)); urls.set(id, URL.createObjectURL(blob)); };
  const assets = { upload: async b => { const id = 'f' + Date.now().toString(36) + (n++).toString(36); await guardar(id, b); return { id }; }, delete: async id => { await por('fotos', id); if (urls.has(id)) { URL.revokeObjectURL(urls.get(id)); urls.delete(id); } } };
  const baixar = (nome, data) => { const a = document.createElement('a'), u = URL.createObjectURL(data); a.href = u; a.download = nome; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 6e4); };
  const downloads = { save: async ({ filename, data }) => { const f = new File([data], filename, { type: data.type }); if (matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) try { return await navigator.share({ files: [f] }); } catch (e) { if (e.name === 'AbortError') throw e; } baixar(filename, data); } };
  const b64 = b => new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); });
  async function exportar() { await pronto; const fotos = {}, s = bd.transaction('fotos').objectStore('fotos'), [k, v] = await Promise.all([pedir(s.getAllKeys()), pedir(s.getAll())]); for (let i = 0; i < k.length; i++) fotos[k[i]] = await b64(new Blob([v[i].b], { type: v[i].t })); return new Blob([JSON.stringify({ app: 'close', versao: 1, docs: Object.fromEntries(docs), fotos })], { type: 'application/json' }); }
  async function importar(arq) { // confere tudo antes de tocar no que existe
    const j = JSON.parse(await arq.text()); if (j.app !== 'close' || !j.docs || !j.fotos) throw new Error('formato'); const fs = [];
    for (const [k, v] of Object.entries(j.fotos)) { const m = /^data:(image\/(?:webp|png|jpeg));base64,/.exec(v); if (!m) throw new Error('foto'); const s = atob(v.slice(m[0].length)), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); fs.push([k, { b: b.buffer, t: m[1] }]); }
    const t = bd.transaction(['docs', 'fotos'], 'readwrite'), d = t.objectStore('docs'), f = t.objectStore('fotos'); d.clear(); f.clear(); for (const [k, v] of Object.entries(j.docs)) if (k.startsWith('data/users/eu/')) d.put(v, k); for (const [k, v] of fs) f.put(v, k); await fim(t);
  }
  async function apagarTudo() { const t = bd.transaction(['docs', 'fotos'], 'readwrite'); t.objectStore('docs').clear(); t.objectStore('fotos').clear(); await fim(t); }
  const url = id => urls.get(id) || '';
  return { url, exportar, importar, apagarTudo, baixar, pronto, use: async k => { if (k === 'downloads') return downloads; if (k === 'user') return { id: async () => 'eu' }; if (k === 'sample') return null; await pronto; return { db, assets }[k] || null; } };
})();
window.claude = { use: Local.use };
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator && location.protocol !== 'file:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

// Recorte: junta o que o Claude disse (qual peça, onde, que cor) com a máscara do modelo local.
const Recorte = (() => {
  let w, seq = 0, aoProgredir = () => {}, leve = false;
  const espera = new Map();
  const worker = () => {
    if (w) return w;
    w = new Worker('motor.js');
    w.onmessage = ({ data }) => {
      if (data.progresso != null) return aoProgredir(data.progresso);
      const p = espera.get(data.id); espera.delete(data.id);
      if (p) data.erro ? p.nao(new Error(data.erro)) : p.sim(data);
    };
    w.onerror = e => { for (const p of espera.values()) p.nao(new Error(e.message || 'motor')); espera.clear(); w.terminate(); w = null; };
    return w;
  };
  const rodar = (modelo, pixels, lado) => new Promise((sim, nao) => {
    const id = ++seq; espera.set(id, { sim, nao });
    worker().postMessage({ id, modelo, pixels, lado });
  });
  const tela = (l, a) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(l)); c.height = Math.max(1, Math.round(a)); return c; };
  const ctx = c => c.getContext('2d', { willReadFrequently: true });
  const reduzir = (fonte, max) => {
    const l = fonte.width, a = fonte.height, k = Math.min(1, max / Math.max(l, a)), c = tela(l * k, a * k), x = ctx(c);
    x.imageSmoothingQuality = 'high'; x.drawImage(fonte, 0, 0, c.width, c.height); return c;
  };
  async function abrir(arquivo, max = 2200) {
    const url = URL.createObjectURL(arquivo);
    try {
      const im = new Image(); im.src = url; await im.decode();
      const k = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight)), c = tela(im.naturalWidth * k, im.naturalHeight * k);
      const x = ctx(c); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height); return c;
    } finally { URL.revokeObjectURL(url); }
  }
  // acabamento de catálogo: preto com dobra visível, branco sem estourar, sem margem sobrando
  function acabar(c) {
    const l = c.width, a = c.height, g = ctx(c), d = g.getImageData(0, 0, l, a), p = d.data, h = new Uint32Array(256); let n = 0, x0 = l, y0 = a, x1 = 0, y1 = 0;
    for (let i = 0, k = 0; i < p.length; i += 4, k++) if (p[i + 3] > 24) { const x = k % l, y = k / l | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (p[i + 3] > 200) { h[p[i] * .299 + p[i + 1] * .587 + p[i + 2] * .114 | 0]++; n++; } }
    if (n < 400) return c; const pc = q => { let s = 0; for (let i = 0; i < 256; i++) { s += h[i]; if (s >= n * q) return i; } return 255; }, md = pc(.5), al = pc(.97), t = new Float32Array(256);
    const e = Math.max(-1, Math.min(1, md < 48 ? (34 - md) / 20 : 0)), br = md > 214 ? 1 : 0;
    for (let i = 0; i < 256; i++) { let v = i; if (md < 48 && al < 150) v = i + e * 15 * Math.exp(-(((i - md) / 55) ** 2)) * Math.min(1, i / 9); if (br) v = i > 205 ? 205 + (i - 205) * .84 : i; t[i] = v; }
    if (Math.abs(e) > .12 && md < 48 && al < 150 || br) { for (let i = 0; i < p.length; i += 4) if (p[i + 3]) { const y = p[i] * .299 + p[i + 1] * .587 + p[i + 2] * .114, q = t[y | 0] - (y | 0); p[i] = Math.max(0, p[i] + q); p[i + 1] = Math.max(0, p[i + 1] + q); p[i + 2] = Math.max(0, p[i + 2] + q); } g.putImageData(d, 0, 0); }
    if (x1 - x0 + 1 >= l - 4 && y1 - y0 + 1 >= a - 4) return c; const r = tela(x1 - x0 + 1, y1 - y0 + 1); ctx(r).drawImage(c, -x0, -y0); return r;
  }
  const pedaco = (c, b, l, a) => { const r = tela(l, a), x = ctx(r); x.imageSmoothingQuality = 'high'; x.drawImage(c, b[0], b[1], b[2] - b[0], b[3] - b[1], 0, 0, r.width, r.height); return r; };
  const ampliar = (src, sl, sa, l, a, off = 0) => { // bilinear
    const o = new Float32Array(l * a);
    for (let y = 0; y < a; y++) {
      const fy = Math.max(0, Math.min(sa - 1, (y + .5) * sa / a - .5)), y0 = fy | 0, y1 = Math.min(sa - 1, y0 + 1), ty = fy - y0;
      for (let x = 0; x < l; x++) {
        const fx = Math.max(0, Math.min(sl - 1, (x + .5) * sl / l - .5)), x0 = fx | 0, x1 = Math.min(sl - 1, x0 + 1), tx = fx - x0;
        o[y * l + x] = (src[off + y0 * sl + x0] * (1 - tx) + src[off + y0 * sl + x1] * tx) * (1 - ty) + (src[off + y1 * sl + x0] * (1 - tx) + src[off + y1 * sl + x1] * tx) * ty;
      }
    }
    return o;
  };
  const media = (m, l, a, r) => { // filtro de caixa por soma acumulada
    const t = new Float32Array(l * a), o = new Float32Array(l * a);
    for (let y = 0; y < a; y++) { let s = 0; const k = y * l; for (let x = -r; x < l; x++) { if (x + r < l) s += m[k + x + r]; if (x - r - 1 >= 0) s -= m[k + x - r - 1]; if (x >= 0) t[k + x] = s / (Math.min(l - 1, x + r) - Math.max(0, x - r) + 1); } }
    for (let x = 0; x < l; x++) { let s = 0; for (let y = -r; y < a; y++) { if (y + r < a) s += t[(y + r) * l + x]; if (y - r - 1 >= 0) s -= t[(y - r - 1) * l + x]; if (y >= 0) o[y * l + x] = s / (Math.min(a - 1, y + r) - Math.max(0, y - r) + 1); } }
    return o;
  };
  const guiado = (px, p, l, a, r, eps) => { // a borda da máscara segue a borda da foto
    const n = l * a, g = new Float32Array(n), gg = new Float32Array(n), gp = new Float32Array(n);
    for (let i = 0; i < n; i++) { g[i] = (px[i * 4] * .3 + px[i * 4 + 1] * .59 + px[i * 4 + 2] * .11) / 255; gg[i] = g[i] * g[i]; gp[i] = g[i] * p[i]; }
    const mg = media(g, l, a, r), mp = media(p, l, a, r), mgg = media(gg, l, a, r), mgp = media(gp, l, a, r), A = new Float32Array(n), B = new Float32Array(n);
    for (let i = 0; i < n; i++) { A[i] = (mgp[i] - mg[i] * mp[i]) / (mgg[i] - mg[i] * mg[i] + eps); B[i] = mp[i] - A[i] * mg[i]; }
    const ma = media(A, l, a, r), mb = media(B, l, a, r), o = new Float32Array(n);
    for (let i = 0; i < n; i++) o[i] = Math.max(0, Math.min(1, ma[i] * g[i] + mb[i]));
    return o;
  };
  const limpar = (m, l, a, parte) => { // tira respingos longe da peça
    const v = new Int32Array(l * a).fill(-1), tam = [], pilha = [];
    for (let i = 0; i < l * a; i++) {
      if (v[i] >= 0 || m[i] < .5) continue;
      const k = tam.length; let n = 0; pilha.push(i); v[i] = k;
      while (pilha.length) {
        const j = pilha.pop(), x = j % l; n++;
        for (const q of [x > 0 ? j - 1 : -1, x < l - 1 ? j + 1 : -1, j - l, j + l]) if (q >= 0 && q < l * a && v[q] < 0 && m[q] >= .5) { v[q] = k; pilha.push(q); }
      }
      tam.push(n);
    }
    const maior = Math.max(0, ...tam), fica = new Float32Array(l * a);
    for (let i = 0; i < l * a; i++) if (v[i] >= 0 && tam[v[i]] >= maior * parte) fica[i] = 1;
    const perto = media(fica, l, a, 3);
    for (let i = 0; i < l * a; i++) if (perto[i] <= 0) m[i] = 0;
    return maior;
  };
  const firme = v => v < .34 ? 0 : v > .72 ? 1 : (v - .34) / .38;
  function montar(foto, alfa, l, a, cheia, R) { // devolve a peça aparada, na resolução da foto original
    const px = ctx(foto).getImageData(0, 0, l, a).data, am = [];
    let x0 = l, y0 = a, x1 = 0, y1 = 0, cheio = 0;
    for (let i = 0; i < l * a; i++) {
      const v = firme(alfa[i]);
      if (v > .4) { const x = i % l, y = i / l | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; cheio++; }
      if (v > .95 && i % 5 === 0) am.push([px[i * 4], px[i * 4 + 1], px[i * 4 + 2]]);
    }
    if (cheio < l * a * .0008 || x1 - x0 < 6 || y1 - y0 < 6) return null;
    const g = 3, b = [Math.max(0, x0 - g), Math.max(0, y0 - g), Math.min(l, x1 + g), Math.min(a, y1 + g)], bl = b[2] - b[0], ba = b[3] - b[1];
    const ex = (R[2] - R[0]) / l, ey = (R[3] - R[1]) / a, s = Math.min(1, 760 / Math.max(bl * ex, ba * ey)), ol = Math.max(8, Math.round(bl * ex * s)), oa = Math.max(8, Math.round(ba * ey * s));
    const orig = pedaco(cheia, [R[0] + b[0] * ex, R[1] + b[1] * ey, R[0] + b[2] * ex, R[1] + b[3] * ey], ol, oa), sub = new Float32Array(bl * ba);
    for (let y = 0; y < ba; y++) for (let x = 0; x < bl; x++) sub[y * bl + x] = alfa[(y + b[1]) * l + x + b[0]];
    const A = ampliar(sub, bl, ba, ol, oa), d = ctx(orig).getImageData(0, 0, ol, oa); for (let i = 0; i < A.length; i++) d.data[i * 4 + 3] = firme(A[i]) * 255;
    const t = tela(ol, oa); ctx(t).putImageData(d, 0, 0);
    const mid = c => { const q = am.map(p => p[c]).sort((p, q) => p - q); return q[q.length >> 1] || 0; };
    return { tela: t, orig, hex: '#' + [0, 1, 2].map(c => mid(c).toString(16).padStart(2, '0')).join('') };
  }
  const GRUPO = { chapeu: [1], bolsa: [16], cachecol: [17], cinto: [8], oculos: [3] };
  const PREF = { cima: { 4: 1, 7: .5 }, casaco: { 4: 1, 7: .4 }, baixo: { 6: 1, 5: .8, 7: .3 }, inteiro: { 7: 1, 4: .6, 5: .6, 6: .3 }, meia: { 6: 1, 12: .5, 13: .5 } };
  const caixa = (p, l, a) => { const b = (p.box || [0, 0, 1000, 1000]).map(Number); return [b[0] * l / 1000, b[1] * a / 1000, b[2] * l / 1000, b[3] * a / 1000]; };
  const folga = (b, k, l, a) => { const h = (b[2] - b[0]) * k, v = (b[3] - b[1]) * k; return [Math.max(0, b[0] - h), Math.max(0, b[1] - v), Math.min(l, b[2] + h), Math.min(a, b[3] + v)].map(Math.round); };

  async function vestido(foto, pecas) {
    const L = foto.width, A = foto.height, cx = pecas.map(p => caixa(p, L, A));
    const u = [Math.min(...cx.map(b => b[0])), Math.min(...cx.map(b => b[1])), Math.max(...cx.map(b => b[2])), Math.max(...cx.map(b => b[3]))];
    // peça pequena precisa de contexto: o modelo se perde se só vê um boné
    const fh = Math.max((u[2] - u[0]) * .12, (.55 * L - u[2] + u[0]) / 2), fv = Math.max((u[3] - u[1]) * .12, (.6 * A - u[3] + u[1]) / 2);
    const R = [Math.max(0, u[0] - fh), Math.max(0, u[1] - fv), Math.min(L, u[2] + fh), Math.min(A, u[3] + fv)].map(Math.round);
    const rl = R[2] - R[0], ra = R[3] - R[1], k = Math.min(1.6, 760 / Math.max(rl, ra)), l = Math.round(rl * k), a = Math.round(ra * k), n = l * a;
    const quadro = pedaco(foto, R, 512, 512), modelo = leve ? 'roupa-leve.onnx' : 'roupa.onnx';
    const px5 = ctx(quadro).getImageData(0, 0, 512, 512).data;
    let s;
    try { s = await rodar(modelo, px5, 512); } catch (e) { if (leve) throw e; leve = true; w && w.terminate(); w = null; s = await rodar('roupa-leve.onnx', px5, 512); }
    const [, C, sa, sl] = s.dims, prob = new Float32Array(s.dados.length), m = sa * sl;
    for (let i = 0; i < m; i++) { let mx = -1e9, t = 0; for (let c = 0; c < C; c++) mx = Math.max(mx, s.dados[c * m + i]); for (let c = 0; c < C; c++) t += prob[c * m + i] = Math.exp(s.dados[c * m + i] - mx); for (let c = 0; c < C; c++) prob[c * m + i] /= t; }
    const cache = {}, canal = c => cache[c] || (cache[c] = ampliar(prob, sl, sa, l, a, c * m));
    const recorte = pedaco(foto, R, l, a), px = ctx(recorte).getImageData(0, 0, l, a).data;
    const lab = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const q = Cor.lab(px[i * 4], px[i * 4 + 1], px[i * 4 + 2]); lab[i * 3] = q[0]; lab[i * 3 + 1] = q[1]; lab[i * 3 + 2] = q[2]; }
    const tipo = p => p.categoria === 'acessorio' ? p.sub : p.categoria, saida = [];
    const roupas = pecas.map((p, i) => i).filter(i => PREF[tipo(pecas[i])]);
    const donos = roupas.map(i => {
      const p = pecas[i], pref = PREF[tipo(p)], b = cx[i].map((v, j) => (v - R[j % 2]) * k), fx = (b[2] - b[0]) * .07 + 4, fy = (b[3] - b[1]) * .05 + 4;
      const alvo = Cor.labHex(p.hex || '#777777'), o = new Float32Array(n), area = (b[2] - b[0]) * (b[3] - b[1]);
      const cs = Object.keys(pref).map(c => [canal(+c), pref[c]]);
      for (let y = 0; y < a; y++) for (let x = 0; x < l; x++) {
        const j = y * l + x, dx = Math.max(b[0] - x, x - b[2], 0) / fx, dy = Math.max(b[1] - y, y - b[3], 0) / fy, dd = dx * dx + dy * dy;
        if (dd > 6) continue;
        let v = .02; for (const [q, w] of cs) v += q[j] * w;
        const e = ((lab[j * 3] - alvo[0]) ** 2) * .6 + (lab[j * 3 + 1] - alvo[1]) ** 2 + (lab[j * 3 + 2] - alvo[2]) ** 2;
        o[j] = v * Math.exp(-dd) * (.12 + Math.exp(-e / 900)) * (1 + 40000 / (area + 40000) * .3);
      }
      return media(o, l, a, 5);
    });
    for (let i = 0; i < pecas.length; i++) {
      const p = pecas[i], t = tipo(p), r = roupas.indexOf(i); let alfa = new Float32Array(n);
      if (r >= 0) {
        for (let j = 0; j < n; j++) { let melhor = donos[r][j] > 1e-4; for (let q = 0; melhor && q < donos.length; q++) if (q !== r && donos[q][j] > donos[r][j]) melhor = false; alfa[j] = melhor ? 1 : 0; }
        const meu = new Float32Array(n), cs = [...new Set([t, ...roupas.map(q => tipo(pecas[q]))].flatMap(q => Object.keys(PREF[q]).map(Number)).filter(c => c < 12 || t === 'meia')), ...(t !== 'meia' && !pecas.some(p => p.sub === 'cinto') ? [8] : [])];
        for (const c of cs) { const q = canal(c); for (let j = 0; j < n; j++) meu[j] += q[j]; }
        alfa = media(alfa, l, a, 2); for (let j = 0; j < n; j++) alfa[j] = Math.min(alfa[j] * 1.15, meu[j]);
      } else if (p.categoria === 'calcado' || GRUPO[t]) {
        const b = folga(cx[i].map((v, j) => (v - R[j % 2]) * k), .15, l, a);
        for (const c of p.categoria === 'calcado' ? [9, 10] : GRUPO[t]) { const q = canal(c); for (let y = b[1]; y < b[3]; y++) for (let x = b[0]; x < b[2]; x++) alfa[y * l + x] += q[y * l + x]; }
      } else { saida.push(await objeto(foto, p)); continue; }
      limpar(alfa, l, a, p.categoria === 'calcado' ? .2 : .09);
      const f = montar(recorte, guiado(px, alfa, l, a, 3, 1.5e-3), l, a, foto, R);
      saida.push(f || await objeto(foto, p));
    }
    return saida;
  }
  async function objeto(foto, p) {
    const L = foto.width, A = foto.height, b = folga(caixa(p, L, A), .06, L, A), k = Math.min(2, 720 / Math.max(b[2] - b[0], b[3] - b[1])), l = Math.round((b[2] - b[0]) * k), a = Math.round((b[3] - b[1]) * k);
    const rec = pedaco(foto, b, l, a);
    try {
      const s = await rodar('objeto.onnx', ctx(pedaco(foto, b, 320, 320)).getImageData(0, 0, 320, 320).data, 320);
      let mi = 1e9, ma = -1e9; for (const v of s.dados) { if (v < mi) mi = v; if (v > ma) ma = v; }
      const m = ampliar(s.dados, 320, 320, l, a); for (let i = 0; i < m.length; i++) m[i] = (m[i] - mi) / (ma - mi || 1);
      limpar(m, l, a, .06);
      const f = montar(rec, guiado(ctx(rec).getImageData(0, 0, l, a).data, m, l, a, 3, 1.5e-3), l, a, foto, b); if (f) return f;
    } catch (e) { console.warn('recorte simples', e); }
    return { tela: rec, orig: rec, hex: p.hex || '#777777', inteiro: true };
  }
  async function detectar(foto, progresso) { // o próprio modelo diz que tipo de roupa há na foto
    aoProgredir = progresso || (() => {}); const px = ctx(pedaco(foto, [0, 0, foto.width, foto.height], 512, 512)).getImageData(0, 0, 512, 512).data; let s;
    try { s = await rodar(leve ? 'roupa-leve.onnx' : 'roupa.onnx', px, 512); } catch (e) { if (leve) throw e; leve = true; w && w.terminate(); w = null; s = await rodar('roupa-leve.onnx', px, 512); }
    const [, C, sa, sl] = s.dims, m = sa * sl, cl = new Uint8Array(m), n = new Array(C).fill(0); for (let i = 0; i < m; i++) { let b = 0; for (let c = 1; c < C; c++) if (s.dados[c * m + i] > s.dados[b * m + i]) b = c; cl[i] = b; n[b]++; }
    const pele = (n[11] + n[12] + n[13] + n[14] + n[15]) / m, tot = m - n[0], T = [[[4], 'cima', '', 'Camiseta'], [[5], 'baixo', '', 'Minissaia'], [[6], 'baixo', '', 'Jeans'], [[7], 'inteiro', '', 'Vestido curto'], [[9, 10], 'calcado', '', 'Tênis'], [[16], 'acessorio', 'bolsa'], [[1], 'acessorio', 'chapeu'], [[3], 'acessorio', 'oculos'], [[17], 'acessorio', 'cachecol'], [[8], 'acessorio', 'cinto']];
    const l = T.map(([cs, categoria, sub, tipo]) => { const q = cs.reduce((a, c) => a + n[c], 0), sx = new Array(sl).fill(0), sy = new Array(sa).fill(0); for (let i = 0; i < m; i++) if (cs.includes(cl[i])) { sx[i % sl]++; sy[i / sl | 0]++; } const lim = (h, z) => { const t = Math.max(1, q * .004), a = h.findIndex(v => v > t), b = h.length - 1 - [...h].reverse().findIndex(v => v > t); return [Math.max(0, a - 1) * 1000 / z, Math.min(z, b + 2) * 1000 / z]; }, [x0, x1] = lim(sx, sl), [y0, y1] = lim(sy, sa); return { categoria, sub, tipo, q, box: [x0, y0, x1, y1] }; }).sort((a, b) => b.q - a.q);
    const vestida = pele > .012; if (!vestida) { const p = l[0].q > m * .01 ? l[0] : { categoria: 'cima', sub: '', tipo: 'Camiseta' }; return { vestida: false, certa: /baixo|inteiro/.test(p.categoria) || p.sub === 'bolsa' ? (p.q || 0) > tot * .8 : false, pecas: [{ ...p, box: [0, 0, 1000, 1000] }] }; } // peça solta: uma por foto, recorte pelo contorno
    const r = l.filter(p => p.sub !== 'cinto' && (p.sub !== 'cachecol' || p.q > tot * .06)).filter(p => p.q > Math.max(m * (p.categoria === 'acessorio' ? .003 : .006), tot * (p.categoria === 'acessorio' ? .012 : .03))).slice(0, 7); return { vestida: true, pecas: r.length ? r : [{ ...l[0], box: [0, 0, 1000, 1000] }] };
  }
  async function recortar(foto, pecas, vestida, progresso) {
    aoProgredir = progresso || (() => {});
    if (!pecas.length) return [];
    if (vestida) try { return await vestido(foto, pecas); } catch (e) { console.warn('sem o modelo de roupa', e); }
    const r = []; for (const p of pecas) r.push(await objeto(foto, p)); return r;
  }
  const blob = (c, tipo = 'image/webp', q = .88) => new Promise(r => c.toBlob(b => b && b.type === tipo || tipo === 'image/png' ? r(b) : c.toBlob(r, 'image/png'), tipo, q));
  return { abrir, detectar, recortar, reduzir, acabar, blob, tela, ctx, set leve(v) { leve = v; } };
})();

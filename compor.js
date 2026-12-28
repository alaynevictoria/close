// Compor: mede cada recorte e monta o look em proporção real, como uma stylist faria no chão do estúdio.
const Compor = (() => {
  let foto = () => '', aoMedir = () => {}; const M = new Map(), indo = new Set(); let avisa;
  try { for (const [k, v] of Object.entries(JSON.parse(localStorage.armarioMedidas || '{}'))) M.set(k, v); } catch {}
  const PADRAO = { cima: [.9, 1], casaco: [.85, 1], baixo: [.42, 1], inteiro: [.45, 1], calcado: [1.6, 1], acessorio: [1, 1] };
  function medida(p) {
    const s = foto(p), k = s.length > 200 ? s.length + s.slice(-60) : s; if (M.has(k)) return M.get(k);
    if (s && !indo.has(k)) { indo.add(k); const i = new Image(); i.onload = () => { M.set(k, medir(i, p.categoria)); clearTimeout(avisa); avisa = setTimeout(() => { try { localStorage.armarioMedidas = JSON.stringify(Object.fromEntries([...M].filter(x => x[0].length < 200).slice(-900))); } catch {} aoMedir(); }, 60); }; i.src = s; }
    const d = PADRAO[p.categoria] || [1, 1]; return s ? { ar: d[0], barra: d[1] } : { ar: 1, barra: 1 };
  }
  function medir(i, cat) {
    const ar = i.naturalWidth / i.naturalHeight; let barra = 1;
    if (/cima|casaco/.test(cat)) try { // a barra do corpo pode ficar acima da ponta da manga
      const l = 48, a = Math.max(8, Math.round(l / ar)), c = document.createElement('canvas'); c.width = l; c.height = a; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0, l, a); const d = g.getImageData(0, 0, l, a).data; let y = a - 1; const cheia = v => { let n = 0; for (let x = 19; x < 29; x++) n += d[(v * l + x) * 4 + 3] > 128; return n > 5; }; while (y > a * .5 && !cheia(y)) y--; barra = (y + 1) / a;
    } catch {}
    return { ar: +ar.toFixed(4), barra: +barra.toFixed(3) };
  }
  const texto = p => `${p.nome} ${p.tipo || ''} ${(p.tags || []).join(' ')}`.toLowerCase();
  function cm(p) { // altura e largura aproximadas em centímetros
    const m = medida(p), t = texto(p), alt = h => ({ h, w: h * m.ar, barra: m.barra }), larg = w => ({ w, h: w / m.ar, barra: 1 }), c = p.categoria; let r;
    if (c === 'cima') r = alt((/cropped/.test(t) ? 43 : /peplum|fluida|túnica|bata/.test(t) ? 64 : /colete|regata|\btop\b|alça/.test(t) ? 54 : 59) / m.barra);
    else if (c === 'casaco') r = alt((/sobretudo|trench|longo|acinturado/.test(t) ? 100 : /capa|poncho|parka/.test(t) ? 80 : /curta|curto|cropped|bolero/.test(t) ? 54 : 66) / m.barra);
    else if (c === 'baixo') r = alt(/short|minissaia/.test(t) ? 35 : /bermuda/.test(t) ? 45 : /saia/.test(t) ? (/longa/.test(t) ? 95 : /midi/.test(t) ? 75 : 46) : 97);
    else if (c === 'inteiro') r = alt(/longo|macac/.test(t) ? 138 : /curto|mini/.test(t) ? 88 : 112);
    else if (c === 'calcado') r = larg(/bota|coturno/.test(t) ? 36 : 38);
    else r = ({ bolsa: () => alt(44), cachecol: () => alt(70), lenco: () => alt(38), chapeu: () => larg(27), cabelo: () => larg(17), oculos: () => larg(22), cinto: () => larg(30), brinco: () => larg(17), colar: () => alt(27), pulseira: () => larg(15), relogio: () => alt(27), anel: () => larg(10), luva: () => alt(27), meia: () => alt(60), joia: () => alt(17) }[p.sub] || (() => alt(27)))();
    const teto = { cima: 74, casaco: 88, baixo: 68, inteiro: 86 }[c] || 60; if (r.w > teto) { const k = teto / r.w; r.w *= k; r.h *= k; } return r;
  }
  const giro = (p, n) => ((String(p.id).charCodeAt(String(p.id).length - 1) % 2) ? 1 : -1) * n;
  const ANC = { chapeu: .02, cabelo: .05, oculos: .1, brinco: .14, colar: .2, joia: .2, cachecol: .16, lenco: .18, cinto: .4, pulseira: .46, relogio: .46, anel: .5, luva: .5, bolsa: .5, meia: .72, outro: .4 };
  // devolve caixas em % de um quadro com proporção ar (largura/altura)
  function layout(s, ar, { topo = 4, base = 4, lado = 4 } = {}) {
    const a = c => s.filter(p => p.categoria === c), B = [], poe = (p, x, y, d, z, r = 0, m = {}) => { B.push({ p, x, y, w: d.w, h: d.h, z, r, ...m }); return d; };
    const vest = a('inteiro')[0], ca = Moda.camadas(s), cima = ca.base, sobre = ca.camada, baixo = vest ? null : a('baixo')[0], casaco = a('casaco')[0], sap = a('calcado')[0]; let fim = 0, meio = 30, lc = 0, lb = 0, longa = false; const fino = ar < .62;
    if (vest) { const d = cm(vest); poe(vest, -d.w / 2, 0, d, 2); fim = d.h; meio = d.h * .38; lb = d.w; lc = d.w * .62; longa = d.h > 100; }
    else {
      let y = 0; if (cima) { const d = cm(cima); poe(cima, -d.w / 2, 0, d, 3); y = d.h * d.barra; lc = d.w; meio = y; fim = d.h; }
      if (baixo) { const d = cm(baixo), so = cima ? (/cropped/.test(texto(cima)) ? 3 : 8) : 0; poe(baixo, -d.w / 2, Math.max(0, y - so), d, 2); fim = Math.max(fim, Math.max(0, y - so) + d.h); lb = d.w; longa = d.h > 80; if (!cima) lc = d.w; }
    }
    if (sobre) { const d = cm(sobre); if (ca.aberta) { const v = Math.min(17, d.w * .28), w = d.w * 1.04 + v; poe(sobre, -w / 2, -1.5, { w, h: d.h * 1.04 }, 4, 0, { ab: d.w * 1.04 / w }); lc = Math.max(lc, w); fim = Math.max(fim, d.h); } else { poe(sobre, -d.w / 2, -2.5, d, vest ? 1 : 2); lc = Math.max(lc, d.w); fim = Math.max(fim, d.h); } }
    const nada = !vest && !cima && !baixo; let esq = -Math.max(lc, lb) / 2, dir = Math.max(lc, lb) / 2, base0 = fim, ocupE = false;
    if (casaco) { const d = cm(casaco), x = nada ? -d.w / 2 : -lc / 2 - d.w + (fino ? d.w * .46 : Math.min(d.w * .2, 13)); poe(casaco, x, nada ? 0 : Math.max(0, Math.min(3, fim - d.h)), d, 1, nada ? 0 : -2); fim = Math.max(fim, d.h); esq = Math.min(esq, x); ocupE = !nada; if (nada) dir = d.w / 2; }
    const acs = a('acessorio'), bolsa = acs.some(p => p.sub === 'bolsa');
    if (sap) {
      const d = cm(sap);
      if (nada && !casaco) { poe(sap, -d.w / 2, 0, d, 4); fim = d.h; dir = d.w / 2; esq = -dir; }
      else if (!longa) { const y = casaco ? Math.max(base0 + 5, fim - d.h) : base0 + 5; poe(sap, -d.w / 2, y, d, 4); fim = Math.max(fim, y + d.h); }
      else if (bolsa && !ocupE) { const x = -lb / 2 - d.w + 6; poe(sap, x, fim - d.h, d, 4); esq = Math.min(esq, x); }
      else { const x = lb / 2 - (vest ? 14 : 5); poe(sap, x, fim - d.h, d, 4); dir = Math.max(dir, x + d.w); }
    }
    // acessórios: cada um procura o lugar livre mais perto de onde seria usado
    const sobra = fino ? Math.max(0, (dir - esq) / ar - fim) : 0, alvoW = Math.max(dir - esq, fim * ar * .98), topoA = -sobra * .4, fundoA = fim + sobra * .6;
    for (const p of [...acs].sort((x, y) => { const m = cm(x), n = cm(y); return n.w * n.h - m.w * m.h; }).slice(0, 12)) {
      const d = cm(p); if (!B.length) { poe(p, -d.w / 2, 0, d, 5); esq = -d.w / 2; dir = d.w / 2; fim = d.h; continue; }
      const anc = nada ? d.h / 2 : fim * (ANC[p.sub] ?? .4) + d.h / 2, H = Math.max(fino ? fundoA : fim, d.h); let m = null;
      for (let y = topoA; y <= H - d.h + .1; y += 2.5) for (let x = esq - d.w - 5; x <= dir + 6; x += 2.5) {
        let o = 0; for (const b of B) { const g = b.p.categoria === 'acessorio' ? 2.6 : /cima|casaco/.test(b.p.categoria) ? 1 : 2, w = Math.min(x + d.w + g, b.x + b.w) - Math.max(x - g, b.x), h = Math.min(y + d.h + g, b.y + b.h) - Math.max(y - g, b.y); if (w > 0 && h > 0) o += w * h; }
        const nw = Math.max(dir, x + d.w) - Math.min(esq, x), v = o * 1.6 + Math.abs(y + d.h / 2 - anc) * .75 + Math.max(0, nw - (dir - esq)) * .5 + Math.max(0, nw - alvoW) * 3 + (x + d.w / 2 < 0 ? 5 : 0); if (!m || v < m.v) m = { x, y, v };
      }
      poe(p, m.x, m.y, d, 5, p.sub === 'bolsa' ? 2 : /oculos|cinto|relogio|colar|brinco/.test(p.sub) ? 0 : giro(p, 4)); esq = Math.min(esq, m.x); dir = Math.max(dir, m.x + d.w); fim = Math.max(fim, m.y + d.h);
    }
    if (!B.length) return [];
    const x1 = Math.min(...B.map(b => b.x)), x2 = Math.max(...B.map(b => b.x + b.w)), y1 = Math.min(...B.map(b => b.y)), y2 = Math.max(...B.map(b => b.y + b.h));
    const W = ar * 100, H = 100, dw = W - 2 * lado * Math.min(1, ar), dh = H - topo - base, k = Math.min(dw / (x2 - x1), dh / (y2 - y1), dh / 62), ox = (W - (x2 - x1) * k) / 2 - x1 * k, oy = H - base - (y2 - y1) * k - y1 * k - Math.max(0, dh - (y2 - y1) * k) * .3;
    return B.map(b => ({ ...b, x: (b.x * k + ox) / W * 100, y: b.y * k + oy, w: b.w * k / W * 100, h: b.h * k }));
  }
  const sobrepoe = (q, B, f = .05) => B.reduce((s, b) => { const w = Math.min(q.x + q.w, b.x + b.w * (1 - f)) - Math.max(q.x, b.x + b.w * f), h = Math.min(q.y + q.h, b.y + b.h * (1 - f * .4)) - Math.max(q.y, b.y + b.h * f * .4); return s + (w > 0 && h > 0 ? w * h : 0); }, 0);
  // acha lugar vazio para bilhetes e doodles
  function vaga(B, w, h, perto, ini = 8) { let m = null; for (let y = ini; y <= 96 - h; y += 3) for (let x = 2; x <= 98 - w; x += 4) { const q = { x, y, w, h }, o = sobrepoe(q, B); if (o > w * h * .02) continue; const v = perto ? Math.hypot(x + w / 2 - perto.x - perto.w / 2, y + h / 2 - perto.y - perto.h / 2) : -Math.min(...B.map(b => Math.hypot(x + w / 2 - b.x - b.w / 2, y + h / 2 - b.y - b.h / 2))); if (!m || v < m.v) m = { ...q, v }; } return m; }
  return { usar: (f, g) => { foto = f; aoMedir = g; }, medida, cm, layout, vaga, sobrepoe, texto };
})();

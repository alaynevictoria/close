// Lê um print da grade do Google Fotos (ou de app parecido) e separa cada peça do quadradinho.
const Print = (() => {
  const mais = (px, idx) => { const m = new Map(); let k = 0, n = 0; for (const i of idx) { const c = px[i * 4] << 16 | px[i * 4 + 1] << 8 | px[i * 4 + 2], v = (m.get(c) || 0) + 1; m.set(c, v); if (v > n) { n = v; k = c; } } return { c: [k >> 16, k >> 8 & 255, k & 255], parte: n / idx.length }; };
  const longe = (px, i, c) => Math.max(Math.abs(px[i * 4] - c[0]), Math.abs(px[i * 4 + 1] - c[1]), Math.abs(px[i * 4 + 2] - c[2]));
  function manchas(ok, l, a, oito) { // componentes ligados
    const v = new Int32Array(l * a).fill(-1), r = [], p = new Int32Array(l * a);
    for (let i = 0; i < l * a; i++) {
      if (v[i] >= 0 || !ok[i]) continue;
      const k = r.length, o = { n: 0, x0: l, y0: a, x1: 0, y1: 0 }; let t = 0; p[t++] = i; v[i] = k;
      while (t) {
        const j = p[--t], x = j % l, y = j / l | 0; o.n++; if (x < o.x0) o.x0 = x; if (x > o.x1) o.x1 = x; if (y < o.y0) o.y0 = y; if (y > o.y1) o.y1 = y;
        for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) { if (!dx && !dy || !oito && dx && dy) continue; const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= l || Y >= a) continue; const q = Y * l + X; if (v[q] < 0 && ok[q]) { v[q] = k; p[t++] = q; } }
      }
      r.push(o);
    }
    return { v, r };
  }
  function quadros(tela) {
    const l = tela.width, a = tela.height, px = Recorte.ctx(tela).getImageData(0, 0, l, a).data, borda = [];
    for (let y = a * .12 | 0; y < a * .95; y += 3) borda.push(y * l + 3, y * l + l - 4);
    const fundo = mais(px, borda).c, f = Math.max(1, Math.round(l / 400)), sl = l / f | 0, sa = a / f | 0, ok = new Uint8Array(sl * sa);
    for (let y = 0; y < sa; y++) for (let x = 0; x < sl; x++) ok[y * sl + x] = longe(px, y * f * l + x * f, fundo) > 9 ? 1 : 0;
    const todos = manchas(ok, sl, sa).r.map(o => ({ x: o.x0 * f, y: o.y0 * f, w: (o.x1 - o.x0 + 1) * f, h: (o.y1 - o.y0 + 1) * f, cheio: o.n / ((o.x1 - o.x0 + 1) * (o.y1 - o.y0 + 1)) })),
      unico = todos.filter(q => q.w > l * .8 && q.h / q.w > .85 && q.h / q.w < 1.3 && q.cheio > .8); // tela de uma peça só
    if (unico.length) return [{ ...unico[0], so: true }];
    return todos.filter(q => q.w > l * .17 && q.w < l * .56 && q.h / q.w > .85 && q.h / q.w < 1.4 && q.cheio > .8).sort((p, q) => Math.abs(p.y - q.y) > p.h / 2 ? p.y - q.y : p.x - q.x);
  }
  function peca(tela, q) {
    const { x, y, w: l, h: a } = q, c = Recorte.tela(l, a), g = Recorte.ctx(c); g.drawImage(tela, x, y, l, a, 0, 0, l, a);
    const d = g.getImageData(0, 0, l, a), px = d.data, n = l * a, anel = [];
    const e = Math.round(l * .035); for (let i = Math.round(l * .3); i < l * .7; i++) anel.push(e * l + i, (a - 1 - e) * l + i); for (let i = Math.round(a * .35); i < a * .7; i++) anel.push(i * l + e, i * l + l - 1 - e);
    const f = mais(px, anel), tol = f.parte > .7 ? 1 : 6, R = l * .23, ig = new Uint8Array(n); // canto arredondado conta como fundo
    for (let i = 0; i < n; i++) { const X = i % l, Y = i / l | 0, dx = R - Math.min(X, l - 1 - X), dy = R - Math.min(Y, a - 1 - Y); ig[i] = longe(px, i, f.c) <= tol || dx > 0 && dy > 0 && dx * dx + dy * dy > (R * .93) ** 2 || Math.min(X, Y, l - 1 - X, a - 1 - Y) < 3 ? 1 : 0; }
    const b = manchas(ig, l, a, tol === 1), fora = new Set(); for (let i = 0; i < l; i++) fora.add(b.v[i]).add(b.v[(a - 1) * l + i]);
    const alto = longe([...f.c, 0], 0, [0, 0, 0]) < 90, m = new Uint8Array(n); let claro = 0, tot = 0;
    for (let i = 0; i < n; i++) if (!ig[i]) { tot++; if (longe(px, i, f.c) > 60) claro++; }
    const vao = alto && claro / (tot || 1) < .3 ? n * .012 : n * .0008; // roupa preta em quadro escuro: só fura vão grande
    for (let i = 0; i < n; i++) m[i] = b.v[i] >= 0 && (fora.has(b.v[i]) || b.r[b.v[i]].n > vao) ? 0 : 1;
    const p = manchas(m, l, a, true), maior = Math.max(0, ...p.r.map(o => o.n)); if (maior < n * .035 && !(maior > n * .012 && p.r.some(o => o.x1 - o.x0 > l * .6))) return null;
    const vale = p.r.map(o => o.n === maior || !(q.so && o.x0 > l * .86 && o.y1 < a * .13) && o.n > maior * .03 && o.x0 > 5 && o.x1 < l - 6 && !(o.y1 < a * .33 && (o.x0 > l * .55 || o.x1 < l * .45) && o.y0 < 6)), al = new Float32Array(n);
    for (let i = 0; i < n; i++) al[i] = m[i] && vale[p.v[i]] ? 1 : 0;
    let x0 = l, y0 = a, x1 = 0, y1 = 0; const am = [];
    for (let Y = 1; Y < a - 1; Y++) for (let X = 1; X < l - 1; X++) { const i = Y * l + X; let s = 0; for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) s += al[i + v * l + u]; const t = al[i] ? Math.max(0, (s - 3) / 6) : 0; px[i * 4 + 3] = t * 255; if (t) { if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y; if (t === 1 && i % 7 === 0) am.push(i); } }
    for (let X = 0; X < l; X++) px[X * 4 + 3] = px[((a - 1) * l + X) * 4 + 3] = 0; for (let Y = 0; Y < a; Y++) px[Y * l * 4 + 3] = px[(Y * l + l - 1) * 4 + 3] = 0;
    if (x1 <= x0 || y1 <= y0) return null;
    g.putImageData(d, 0, 0); const t = Recorte.tela(x1 - x0 + 1, y1 - y0 + 1), h = Recorte.tela(t.width, t.height); Recorte.ctx(t).drawImage(c, -x0, -y0); Recorte.ctx(h).drawImage(tela, x + x0, y + y0, t.width, t.height, 0, 0, t.width, t.height);
    const mid = k => { const s = am.map(i => px[i * 4 + k]).sort((u, v) => u - v); return s[s.length >> 1] || 0; };
    return { tela: t, orig: h, hex: '#' + [0, 1, 2].map(k => mid(k).toString(16).padStart(2, '0')).join(''), quadro: q };
  }
  const ler = tela => quadros(tela).map(q => peca(tela, q)).filter(Boolean);
  function folha(ps) { // folha numerada para o Claude catalogar tudo de uma vez
    const c = 4, s = 230, t = Recorte.tela(c * s, Math.ceil(ps.length / c) * (s + 26)), g = Recorte.ctx(t); g.fillStyle = '#e9ecf1'; g.fillRect(0, 0, t.width, t.height); g.font = 'bold 20px sans-serif'; g.fillStyle = '#000';
    ps.forEach((p, i) => { const x = i % c * s, y = (i / c | 0) * (s + 26), k = Math.min((s - 16) / p.tela.width, (s - 16) / p.tela.height); g.fillText(String(i), x + 6, y + 20); g.drawImage(p.tela, x + (s - p.tela.width * k) / 2, y + 24 + (s - 16 - p.tela.height * k) / 2, p.tela.width * k, p.tela.height * k); });
    return t;
  }
  return { ler, folha };
})();

// Cor: medidas em Lab, cartelas e veredito local (sem gastar Claude).
const Cor = (() => {
  const lin = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
  const f = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
  const lab = (r, g, b) => {
    r = lin(r); g = lin(g); b = lin(b);
    const x = f((.4124 * r + .3576 * g + .1805 * b) / .95047), y = f(.2126 * r + .7152 * g + .0722 * b), z = f((.0193 * r + .1192 * g + .9505 * b) / 1.08883);
    return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
  };
  const rgb = h => { h = String(h || '').replace('#', ''); if (!/^[0-9a-f]{6}$/i.test(h)) h = '777777'; return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
  const labHex = h => lab(...rgb(h));
  const lch = h => { const [L, a, b] = labHex(h); return { L, C: Math.hypot(a, b), H: (Math.atan2(b, a) * 180 / Math.PI + 360) % 360, a, b }; };
  const dist = (p, q) => { // CIEDE2000 reduzida: pesa menos o croma em cores vivas
    const A = labHex(p), B = labHex(q), c1 = Math.hypot(A[1], A[2]), c2 = Math.hypot(B[1], B[2]), dL = A[0] - B[0], dC = c1 - c2, dH2 = Math.max(0, (A[1] - B[1]) ** 2 + (A[2] - B[2]) ** 2 - dC * dC), c = Math.sqrt(c1 * c2);
    return Math.sqrt((dL / 1.15) ** 2 + (dC / (1 + .045 * c)) ** 2 + dH2 / (1 + .015 * c) ** 2);
  };
  const hex = (r, g, b) => '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const CARTELAS = {
    sem: { nome: 'Ainda não sei', resumo: 'Um pouco de cada família. Escolha uma cartela em Ajustes quando descobrir a sua.', metal: 'O que você gostar', fria: 0, evitar: 'nada', cores: [['Preto', '#101014'], ['Branco', '#ffffff'], ['Marinho', '#17203f'], ['Azul', '#2650c4'], ['Verde', '#2f6b4a'], ['Vinho', '#5c1626'], ['Vermelho', '#c01a2b'], ['Rosa', '#e58fb0'], ['Lilás', '#b7a3dc'], ['Amarelo', '#edc13a'], ['Caramelo', '#a5713f'], ['Creme', '#f1e7d3']] },
    'inverno-frio': { nome: 'Inverno Frio', resumo: 'Tons frios, puros e profundos, com contraste alto.', metal: 'Prata', fria: 1, evitar: 'laranja, mostarda, caramelo, oliva e creme amarelado', cores: [['Preto', '#0b0b0f'], ['Branco puro', '#ffffff'], ['Cinza-chumbo', '#3b3f48'], ['Prateado', '#b9bec8'], ['Gelo azulado', '#dfe8f5'], ['Marinho', '#141c3f'], ['Azul-royal', '#1f3fbf'], ['Cobalto', '#0a49c9'], ['Azul-gelo', '#a9c6ee'], ['Magenta', '#c2126f'], ['Fúcsia', '#d6248e'], ['Rosa-frio', '#e889b5'], ['Rosa-gelo', '#f6dcea'], ['Framboesa', '#a3123f'], ['Vermelho-azulado', '#c20f35'], ['Bordô frio', '#5e0f2b'], ['Ameixa', '#4b1742'], ['Roxo-real', '#4a2391'], ['Verde-esmeralda', '#00704f'], ['Verde-pinho', '#0d4536'], ['Petróleo', '#0e4a58'], ['Turquesa-frio', '#0091a8']] },
    'inverno-escuro': { nome: 'Inverno Escuro', resumo: 'Profundidade em primeiro lugar, com temperatura neutra a fria.', metal: 'Prata', fria: .5, evitar: 'pastéis claros, bege amarelado e laranja', cores: [['Preto', '#0c0b0e'], ['Branco', '#fafafa'], ['Grafite', '#35363c'], ['Marinho profundo', '#121a35'], ['Café frio', '#30211f'], ['Vinho', '#58122a'], ['Berinjela', '#35152f'], ['Framboesa', '#9c1742'], ['Vermelho-sangue', '#a3142a'], ['Ameixa', '#54204b'], ['Azul-royal', '#22409f'], ['Petróleo', '#0f4650'], ['Esmeralda', '#04664a'], ['Verde-garrafa', '#17402f'], ['Gelo', '#e2e6ec'], ['Prata envelhecida', '#9b9ca1'], ['Rosa-queimado', '#a4546a']] },
    'outono-escuro': { nome: 'Outono Escuro', resumo: 'Tons profundos e quentes, com riqueza de terra.', metal: 'Ouro ou prata envelhecidos', fria: -1, evitar: 'pastéis frios, rosa-chiclete, azul-gelo e branco óptico', cores: [['Chocolate', '#3b241b'], ['Café', '#2c1d17'], ['Creme', '#f1e6d2'], ['Marfim', '#f7f0e1'], ['Caramelo escuro', '#8a5128'], ['Ferrugem', '#9a3c1c'], ['Terracota', '#b0532f'], ['Tomate', '#b92b1c'], ['Tijolo', '#7f2a20'], ['Vinho amarronzado', '#571a23'], ['Berinjela', '#38182f'], ['Mostarda', '#b5821f'], ['Oliva', '#55552a'], ['Musgo', '#3c4a25'], ['Verde-garrafa', '#1c3f2e'], ['Petróleo', '#114a4e'], ['Bronze', '#7b5a34']] }
  };
  function avaliar(h, id) {
    const p = CARTELAS[id] || CARTELAS['inverno-frio'], c = lch(h), perto = p.cores.map(([n, x]) => ({ nome: n, hex: x, d: dist(h, x) })).sort((a, b) => a.d - b.d);
    const neutra = c.C < 7, quente = !neutra && c.H > 28 && c.H < 118 || c.C < 14 && c.b > 5, fria = !neutra && !quente;
    const temp = neutra ? 'neutra' : quente ? 'quente' : 'fria', escura = c.L < 30;
    let d = perto[0].d;
    if (p.fria > 0 && quente) d += 9 * p.fria * Math.min(1, c.C / 22);
    if (p.fria < 0 && fria && !escura) d += 8;
    const nivel = d < 13 ? 2 : d < 22 ? 1 : 0;
    const n = temp === 'neutra', prof = escura ? (n ? 'profundo' : 'profunda') : c.L > 78 ? (n ? 'claro' : 'clara') : n ? 'médio' : c.C < 20 ? 'suave' : 'viva', cor = n ? `É um neutro ${prof}` : `É uma cor ${temp} e ${prof}`;
    const frase = nivel === 2 ? `${cor}, muito perto de ${perto[0].nome.toLowerCase()}. Está na sua cartela.`
      : nivel === 1 ? `${cor}. Fica perto de ${perto[0].nome.toLowerCase()}, mas não é igual. Compare as duas junto do rosto.`
      : `${cor}, longe da sua cartela. Perto do rosto pode pesar; em calça, saia ou sapato interfere pouco.`;
    if (id === 'sem' || !CARTELAS[id]) return { nivel: 1, temp, frase: `${cor}. Sem uma cartela escolhida, vale o seu espelho: aproxime do rosto na luz do dia.`, perto: perto.slice(0, 3), nota: 60 };
    return { nivel, temp, frase, perto: perto.slice(0, 3), nota: Math.max(0, Math.min(100, Math.round(100 - d * 2.3))) };
  }
  const neutro = h => { const c = lch(h); return c.C < 13 || c.L < 19 || c.L > 93; };
  function harmonia(hs) { // 0 a 1 para um conjunto de peças
    const v = hs.filter(h => !neutro(h)).map(lch);
    if (v.length < 2) return 1;
    let s = 1;
    for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) { let d = Math.abs(v[i].H - v[j].H); d = Math.min(d, 360 - d); s -= d < 28 ? 0 : d > 140 ? .16 : d < 70 ? .3 : .4; }
    return Math.max(0, s);
  }
  const claro = h => labHex(h)[0] > 62;
  return { lab, labHex, lch, rgb, hex, dist, CARTELAS, avaliar, neutro, harmonia, claro };
})();

// Worker do recorte: roda os modelos no próprio aparelho, sem enviar a foto para fora.
importScripts('ort.wasm.min.js');
const base = self.location.href.replace(/[^/]*$/, '');
ort.env.wasm.wasmPaths = base;
ort.env.wasm.numThreads = 1;
ort.env.wasm.proxy = false;
const sessoes = {};
const MEAN = [.485, .456, .406], STD = [.229, .224, .225];

async function baixar(nome) {
  if (nome === 'roupa.onnx') { const p = [await parte('roupa.onnx.1', 0), await parte('roupa.onnx.2', .5)], t = new Uint8Array(p[0].length + p[1].length); t.set(p[0]); t.set(p[1], p[0].length); return t; } // dividido por causa do limite de envio do GitHub
  return parte(nome, null);
}
async function parte(nome, ini) {
  const r = await fetch(base + nome);
  if (!r.ok) throw new Error('modelo ' + r.status);
  const total = +r.headers.get('content-length') || (ini != null ? 14418980 : 0) || { 'roupa.onnx': 28837959, 'roupa-leve.onnx': 4384537 }[nome] || 4574861;
  const leitor = r.body.getReader(), partes = [];
  let n = 0;
  for (;;) {
    const { done, value } = await leitor.read();
    if (done) break;
    partes.push(value); n += value.length;
    postMessage({ progresso: Math.min(.99, ini == null ? n / total : ini + n / total / 2), bytes: n });
  }
  const tudo = new Uint8Array(n);
  let o = 0;
  for (const p of partes) { tudo.set(p, o); o += p.length; }
  return tudo;
}
async function sessao(nome) {
  if (!sessoes[nome]) sessoes[nome] = baixar(nome).then(b => ort.InferenceSession.create(b, { executionProviders: ['wasm'] }));
  try { return await sessoes[nome]; } catch (e) { delete sessoes[nome]; throw e; }
}
onmessage = async ({ data: { id, modelo, pixels, lado } }) => {
  try {
    const s = await sessao(modelo);
    postMessage({ progresso: 1 });
    const n = lado * lado, x = new Float32Array(3 * n);
    let max = 255;
    if (modelo === 'objeto.onnx') { max = 1; for (let i = 0; i < pixels.length; i++) if (i % 4 < 3 && pixels[i] > max) max = pixels[i]; }
    for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) x[c * n + i] = (pixels[i * 4 + c] / max - MEAN[c]) / STD[c];
    const saida = await s.run({ [s.inputNames[0]]: new ort.Tensor('float32', x, [1, 3, lado, lado]) });
    const t = saida[s.outputNames[0]];
    const dados = new Float32Array(t.data);
    postMessage({ id, dados, dims: t.dims }, [dados.buffer]);
  } catch (e) { postMessage({ id, erro: String(e && e.message || e) }); }
};

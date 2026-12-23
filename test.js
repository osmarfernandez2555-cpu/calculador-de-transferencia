// Compara la fórmula de index.html con los casos de referencia.
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const code = html.split('/*CALC*/')[1].split('/*END*/')[0];
const { P0, calc } = new Function(code + ';return {P0,calc}')();
// Valores fijos: la prueba no depende de que se actualicen los aranceles.
const P = { mrpa: 1109, arT: 1, minT: 32, cert: 3320, d90: 10, ar0: 1, runa: 0.8, sGen: 1.5, sF17: 0.6, s0: 1.5, sPr: 1.2, arPr: 0.1, minPr: 12, gPr: 47500, hon: 135000 };
const V = { ...P, cert: 3080 }; // firma 8A anterior, usada en los casos A y B
const z = { op: 'gen', tabla: 0, precio: 0, fiscal: 0, prenda: 0, rv: 0, rp: 0, mv: 0, mp: 0, mu: 0, quien: 'nada' };
const casos = [
  ['Gol Trend', { tabla: 15620300 }, V, 528587.5],
  ['Gol Trend con F17', { tabla: 15620300, op: 'f17' }, V, 388004.8],
  ['Taos', { tabla: 39379400 }, V, 1122565],
  ['Taos con F17', { tabla: 39379400, op: 'f17' }, V, 768150.4],
  ['Caso E', { tabla: 37622300 }, P, 1078877.5],
  ['Caso E con F17', { tabla: 37622300, op: 'f17' }, P, 740276.8],
  ['Shineray G01', { tabla: 30459000 }, P, 899795],
  ['Shineray G01 con F17', { tabla: 30459000, op: 'f17' }, P, 625664],
  ['Shineray G01 con F17 en 90 días', { tabla: 30459000, op: 'f17', d90: true }, P, 595205],
];
let mal = Object.keys(P).some(k => !(k in P0)) ? 1 : 0;
for (const [n, v, p, esperado] of casos) {
  const t = calc({ ...z, ...v }, p).total, ok = Math.abs(t - esperado) <= 1;
  if (!ok) mal++;
  console.log(ok ? 'OK ' : 'MAL', n, t, 'esperado', esperado);
}
process.exit(mal ? 1 : 0);

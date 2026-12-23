// Gera vetores a partir das fontes oficiais:
//   node scripts/build-vectors.mjs            marca (docs-site/public/marca/SVG/principal.svg)
//   node scripts/build-vectors.mjs malha.json  também o mapa, com a malha de UFs do IBGE:
//   https://servicodados.ibge.gov.br/api/v3/malhas/paises/BR?formato=application/vnd.geo+json&qualidade=minima&intrarregiao=UF
import { readFileSync, writeFileSync } from 'node:fs';

const svg = readFileSync('docs-site/public/marca/SVG/principal.svg', 'utf8');
const ds = [...svg.matchAll(/ d="([^"]+)"/g)].map((m) => m[1].trim());
const [u, , pista, bi, cargas] = ds;
const partes = (d) => d.replace(/M/g, '\nM').trim().split('\n').map((s) => s.trim());
const [b1, b2, b3, i] = partes(bi);
// Miolos (A e R) pertencem à letra anterior: começam dentro da caixa dela.
const letras = [];
for (const p of partes(cargas)) {
  const xs = [...p.matchAll(/-?[\d.]+/g)].map(Number);
  const x = xs[0];
  const ultima = letras.at(-1);
  if (ultima && x < ultima.fim) ultima.d += p;
  else {
    const nums = [...p.matchAll(/[ML Q]?(-?[\d.]+)[ ,](-?[\d.]+)/g)].map((m) => Number(m[1]));
    letras.push({ d: p, fim: Math.max(...nums) });
  }
}
if (letras.length !== 6) throw new Error(`CARGAS deveria ter 6 letras, veio ${letras.length}`);
const carga = /transform="(translate\(0 116\)[^"]+)"/.exec(svg)[1];
writeFileSync('src/components/brand-paths.ts', `// Gerado por scripts/build-vectors.mjs a partir da marca oficial. Não edite à mão.
export const BRAND = ${JSON.stringify({ u, pista: partes(pista), b: `${b1} ${b2} ${b3}`, i, cargas: letras.map((l) => l.d), cargasTransform: carga }, null, 2)} as const;
`);
console.log('marca: U, pista, B, I e', letras.length, 'letras');

if (process.argv[2]) {
  const UF = { 11: 'RO', 12: 'AC', 13: 'AM', 14: 'RR', 15: 'PA', 16: 'AP', 17: 'TO', 21: 'MA', 22: 'PI', 23: 'CE', 24: 'RN', 25: 'PB', 26: 'PE', 27: 'AL', 28: 'SE', 29: 'BA', 31: 'MG', 32: 'ES', 33: 'RJ', 35: 'SP', 41: 'PR', 42: 'SC', 43: 'RS', 50: 'MS', 51: 'MT', 52: 'GO', 53: 'DF' };
  const NOME = { RO: 'Rondônia', AC: 'Acre', AM: 'Amazonas', RR: 'Roraima', PA: 'Pará', AP: 'Amapá', TO: 'Tocantins', MA: 'Maranhão', PI: 'Piauí', CE: 'Ceará', RN: 'Rio Grande do Norte', PB: 'Paraíba', PE: 'Pernambuco', AL: 'Alagoas', SE: 'Sergipe', BA: 'Bahia', MG: 'Minas Gerais', ES: 'Espírito Santo', RJ: 'Rio de Janeiro', SP: 'São Paulo', PR: 'Paraná', SC: 'Santa Catarina', RS: 'Rio Grande do Sul', MS: 'Mato Grosso do Sul', MT: 'Mato Grosso', GO: 'Goiás', DF: 'Distrito Federal' };
  const geo = JSON.parse(readFileSync(process.argv[2], 'utf8'));
  const K = 11.4;
  const proj = ([lon, lat]) => [(lon + 74) * K, (5.4 - lat) * K * 1.02];
  const area = (r) => Math.abs(r.reduce((a, [x, y], n) => { const [x2, y2] = r[(n + 1) % r.length]; return a + x * y2 - x2 * y; }, 0) / 2);
  // Arredonda todos os pontos na mesma grade: divisas vizinhas continuam coladas e o arquivo encolhe.
  const caminho = (r) => 'M' + r.map((p) => p.map((v) => Math.round(v)).join(' ')).filter((p, n, l) => p !== l[n - 1]).join('L') + 'Z';
  const estados = geo.features.map((f) => {
    const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
    const rings = polys.map((p) => p[0].map(proj)).filter((r) => area(r) > 1.2).sort((a, b) => area(b) - area(a));
    const [cx, cy] = rings[0].reduce(([a, b], [x, y]) => [a + x, b + y], [0, 0]).map((v) => Math.round((v / rings[0].length) * 10) / 10);
    const uf = UF[f.properties.codarea];
    return { uf, nome: NOME[uf], x: cx, y: cy, d: rings.map(caminho).join('') };
  }).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  if (estados.length !== 27) throw new Error('faltam UFs');
  writeFileSync('src/components/brazil.ts', `// Gerado por scripts/build-vectors.mjs. Fonte: IBGE, malha das unidades da federação.
export const BRAZIL_VIEWBOX = '0 0 450 455';
export const STATES = ${JSON.stringify(estados, null, 1)} as const;
export type Uf = (typeof STATES)[number]['uf'];
`);
  console.log('mapa:', estados.length, 'UFs,', JSON.stringify(estados).length, 'caracteres');
}

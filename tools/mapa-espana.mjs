// Mapa de España para la página de yacimientos.
// Datos: IGN (es-atlas: comunidades, provincias y municipios) y Natural Earth (world-atlas 10m: países vecinos).
// Uso: cd /tmp/mapas && node /ruta/tools/mapa-espana.mjs   (necesita es-atlas, world-atlas, d3-geo y topojson-client)
// Actualiza en 2-ACTUALIZABLE/datos-mapa.js el fondo y la posición (xy) de cada lugar a partir de lat/lon.
import fs from 'fs';
import {createRequire} from 'module';
const require = createRequire(process.cwd() + '/');
const {feature, mesh} = require('topojson-client');
const {presimplify, simplify, quantile} = require('topojson-simplify');
const {geoConicConformal, geoPath, geoGraticule} = require('d3-geo');
const ES0 = require('es-atlas/es/provinces.json');
const PE = presimplify(JSON.parse(JSON.stringify(ES0))); const ES = simplify(PE, quantile(PE, 0.25));
const WD0 = require('world-atlas/countries-10m.json');
const PW = presimplify(JSON.parse(JSON.stringify(WD0))); const WD = simplify(PW, quantile(PW, 0.08));
const DATOS = new URL('../2-ACTUALIZABLE/datos-mapa.js', import.meta.url).pathname;

// Coordenadas (lat, lon) de cada lugar: centroide del municipio según el IGN, o media de los municipios citados.
const LL = {
  vicalvaro: [40.36, -3.62],      // Vicálvaro (40.40, −3.58), Paracuellos de Jarama y Torrejón de Velasco: media
  toledosep: [40.11, -3.83],      // La Sagra: Illescas, Esquivias, Yuncos
  orera: [41.308, -1.461],
  bercimuel: [41.399, -3.567],
  torrejonrubio: [39.755, -5.976],
  gata: [36.84, -2.06],           // Cabo de Gata: entre los yacimientos de Cortijo de Archidona, Los Trancos y Morrón de Mateo (Níjar)
  cuevas: [37.323, -1.815],
  vimianzo: [43.095, -9.037],
  burela: [43.618, -7.347],       // Burela, Foz y Cervo
  poveda: [40.629, -2.014],
  arguisuelas: [39.829, -1.830],
  arino: [40.975, -0.625],        // Ariño, Oliete y Estercuel
  tamame: [41.287, -5.892],       // Tamame pertenece al municipio de Peñausende
  bailen: [38.093, -3.779],
  castellon: [40.038, -0.190],    // Onda, l’Alcora y Sant Joan de Moró
  lillo: [43.028, -5.290],
  villar: [39.710, -0.846],       // Villar del Arzobispo, Higueruelas y Chulilla
  alpuente: [39.902, -1.058],     // Alpuente, La Yesa, Titaguas y Aras de los Olmos
  pedroso: [43.435, -6.015],      // Sierra del Pedroso: Candamo y Las Regueras
  basconcillos: [42.681, -3.951],
  galve: [40.646, -0.870],
  alfaro: [42.122, -1.738],       // Alfaro y Tudela
  lebrija: [36.811, -6.014],      // Lebrija y Jerez de la Frontera
  agost: [38.442, -0.641],
  yebenes: [39.426, -3.929],
  villace: [42.343, -5.594],
  mesia: [43.098, -8.234],
  alpicat: [41.670, 0.559],
  calaf: [41.721, 1.505],
};

const W = 1000, H = 745;
const prov = feature(ES, ES.objects.provinces);
const can = {type: 'FeatureCollection', features: prov.features.filter(f => f.id === '35' || f.id === '38')};
const pen = {type: 'FeatureCollection', features: prov.features.filter(f => f.id !== '35' && f.id !== '38')};
const proj = geoConicConformal().parallels([37, 43]).rotate([3.5, 0]).fitExtent([[70, 52], [W - 40, H - 110]], pen);
proj.clipExtent([[0, 0], [W, H]]);
const path = geoPath(proj).digits(1);
// Canarias en recuadro (abajo a la izquierda, sobre el Atlántico)
const IX = 14, IY = 608, IW = 250, IH = 124;
const pc = geoConicConformal().parallels([27.5, 29.5]).rotate([15.8, 0]).fitExtent([[IX + 10, IY + 22], [IX + IW - 10, IY + IH - 10]], can);
const pathC = geoPath(pc).digits(1);

const paises = feature(WD, WD.objects.countries).features;
const vec = paises.filter(f => ['620', '250', '504', '012', '020', '380', '756'].includes(f.id));
const esp = paises.find(f => f.id === '724');
const grat = geoGraticule().step([2, 2]).extent([[-14, 34], [8, 46]])();

const fillV = '#efe9de', strokeV = '#cfc2ab', fillE = '#e7dcc8', costa = '#9c8466';
let s = '';
s += `<rect width="${W}" height="${H}" fill="#e3edf2"/>`;
s += `<path d="${path(grat)}" fill="none" stroke="#d3e1e8" stroke-width=".8"/>`;
s += vec.map(f => `<path d="${path(f)}" fill="${fillV}" stroke="${strokeV}" stroke-width="1"/>`).join('');
s += `<path d="${path(esp)}" fill="${fillE}"/>`;   // España de Natural Earth debajo, para que no queden rendijas
s += `<path d="${path(pen)}" fill="${fillE}"/>`;
s += `<path d="${path(mesh(ES, ES.objects.provinces, (a, b) => a !== b && a.id !== '35' && a.id !== '38'))}" fill="none" stroke="#cdbb9e" stroke-width=".7" stroke-dasharray="3 2"/>`;
s += `<path d="${path(mesh(ES, ES.objects.autonomous_regions, (a, b) => a !== b))}" fill="none" stroke="#b9a283" stroke-width="1.3"/>`;
s += `<path d="${path(mesh(ES, ES.objects.border))}" fill="none" stroke="#a48e70" stroke-width="1.6"/>`;
s += `<path d="${path(mesh(ES, ES.objects.provinces, (a, b) => a === b && a.id !== '35' && a.id !== '38'))}" fill="none" stroke="${costa}" stroke-width="1.4"/>`;
// Rótulos de mares y países
const rot = (t, ll, o = {}) => { const [x, y] = proj([ll[1], ll[0]]); return `<text x="${x.toFixed(0)}" y="${y.toFixed(0)}" text-anchor="middle" font-family="Instrument Sans, Arial, sans-serif" font-size="${o.fs || 15}" ${o.it ? 'font-style="italic"' : ''} letter-spacing="${o.ls || 1}" fill="${o.c || '#8aa4b2'}">{{${t}}}</text>`; };
s += rot('Mar Cantábrico|Bay of Biscay', [44.2, -4.6], {it: 1});
s += rot('Océano Atlántico|Atlantic Ocean', [38.3, -10.2], {it: 1});
s += rot('Mar Mediterráneo|Mediterranean Sea', [37.7, 3.0], {it: 1});
s += rot('PORTUGAL|PORTUGAL', [39.4, -8.35], {c: '#a99a82', fs: 13, ls: 2});
s += rot('FRANCIA|FRANCE', [44.2, 1.0], {c: '#a99a82', fs: 13, ls: 2});
s += rot('MARRUECOS|MOROCCO', [35.0, -5.0], {c: '#a99a82', fs: 13, ls: 2});
s += rot('ARGELIA|ALGERIA', [35.6, 0.6], {c: '#a99a82', fs: 13, ls: 2});
// Recuadro de Canarias
s += `<rect x="${IX}" y="${IY}" width="${IW}" height="${IH}" fill="#e3edf2" stroke="#b7c7cf" stroke-width="1.2"/>`;
s += `<path d="${pathC(can)}" fill="${fillE}" stroke="${costa}" stroke-width="1.2"/>`;
s += `<path d="${pathC(mesh(ES, ES.objects.provinces, (a, b) => a !== b && (a.id === '35' || a.id === '38')))}" fill="none" stroke="#cdbb9e" stroke-width=".7"/>`;
s += `<text x="${IX + 10}" y="${IY + 17}" font-family="Instrument Sans, Arial, sans-serif" font-size="13" letter-spacing="1" fill="#8aa4b2">{{Canarias|Canary Islands}}</text>`;

// Lugares
const src = fs.readFileSync(DATOS, 'utf8');
globalThis.window = {}; (0, eval)(src);
const M = window.MAPA;
for (const k in M.lugares) if (!LL[k] && M.lugares[k].ll) LL[k] = M.lugares[k].ll;   // los lugares añadidos después llevan su ll en datos-mapa.js
const faltan = Object.keys(M.lugares).filter(k => !LL[k]);
if (faltan.length) { console.error('Faltan coordenadas de:', faltan.join(', ')); process.exit(1); }
const xy = {};
for (const k in LL) { const [x, y] = proj([LL[k][1], LL[k][0]]); xy[k] = [+x.toFixed(1), +y.toFixed(1)]; }
// Separación mínima entre puntos de radio 10: si dos quedan a menos de 21 px, se apartan lo justo (1–2 km)
for (let it = 0; it < 30; it++) { const ks0 = Object.keys(xy); for (let i = 0; i < ks0.length; i++) for (let j = i + 1; j < ks0.length; j++) { const a = xy[ks0[i]], b = xy[ks0[j]]; const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy); if (d < 21.5) { const m = (21.5 - d) / 2 / d; a[0] -= dx * m; a[1] -= dy * m; b[0] += dx * m; b[1] += dy * m; } } }
for (const k in xy) xy[k] = [+xy[k][0].toFixed(1), +xy[k][1].toFixed(1)];
for (const k in xy) { const [x0, y0] = proj([LL[k][1], LL[k][0]]); const d = Math.hypot(xy[k][0] - x0, xy[k][1] - y0); if (d > 3) console.log('desplazado', k, d.toFixed(1), 'px'); }
// Comprobar solapes
const ks = Object.keys(xy); let sol = [];
for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) { const d = Math.hypot(xy[ks[i]][0] - xy[ks[j]][0], xy[ks[i]][1] - xy[ks[j]][1]); if (d < 24) sol.push(`${ks[i]}–${ks[j]} ${d.toFixed(1)}`); }
console.log('solapes (<24 px):', sol.join('; ') || 'ninguno');

// Reescribir datos-mapa.js: fondo nuevo + xy recalculados + lat/lon guardadas
// Se sustituye la cabecera (W, H, peninsula, islas, vecinos) por el fondo nuevo y se actualizan los lugares
M.W = W; M.H = H; M.fondo = s; delete M.peninsula; delete M.islas; delete M.vecinos;
for (const k in M.lugares) { M.lugares[k].xy = xy[k]; M.lugares[k].ll = LL[k]; }
const cab = '/* Mapa de España (IGN y Natural Earth, proyección cónica conforme) y yacimientos y explotaciones de arcilla.\n   El fondo y las posiciones (xy) se generan con tools/mapa-espana.mjs a partir de la latitud y longitud de cada lugar (ll).\n   Para añadir un lugar: escribe su ll aquí y en LL de tools/mapa-espana.mjs, y vuelve a ejecutarlo. */\n';
// Se conservan todas las demás variables del archivo (por ejemplo window.MANO, las muestras de mano)
const otras = Object.keys(window).filter(k => k !== 'MAPA').map(k => 'window.' + k + '=' + JSON.stringify(window[k]) + ';\n').join('');
fs.writeFileSync(DATOS, cab + 'window.MAPA=' + JSON.stringify(M) + ';\n' + otras);
console.log('tamaño', fs.statSync(DATOS).size, 'fondo', s.length);

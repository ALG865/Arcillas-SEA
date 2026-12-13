// Mapa del mundo con recuadro de Europa. Uso: cd /tmp/mapas && node /ruta/tools/mundo.mjs
// (necesita world-atlas, d3-geo, topojson-client y topojson-simplify en el directorio actual)
import fs from 'fs';
import {createRequire} from 'module';
const require=createRequire(process.cwd()+'/');
const {feature,mesh}=require('topojson-client');
const {presimplify,simplify,quantile}=require('topojson-simplify');
const {geoNaturalEarth1,geoConicConformal,geoPath,geoGraticule}=require('d3-geo');
const T0=require('world-atlas/countries-50m.json');
const P0=presimplify(JSON.parse(JSON.stringify(T0)));const T=simplify(P0,quantile(P0,0.06));
const land=feature(T,T.objects.land), borders=mesh(T,T.objects.countries,(a,b)=>a!==b);
const W=1000,H=520;
const proj=geoNaturalEarth1().fitExtent([[5,5],[W-5,H-5]],{type:"Sphere"});
const path=geoPath(proj).digits(1);
const P=[
 // [id, tipo, lon, lat, es, en]
 ["cornualles","caolin",-4.8,50.4,"Caolín: Cornualles (Reino Unido)","Kaolin: Cornwall (UK)"],
 ["devon","caolin",-3.7,50.6,"Arcillas plásticas (ball clays): Devon (Reino Unido)","Ball clays: Devon (UK)"],
 ["georgia","caolin",-82.9,32.9,"Caolín: Georgia (EE. UU.)","Kaolin: Georgia (USA)"],
 ["para","caolin",-47.5,-2.56,"Caolín: Pará (Brasil)","Kaolin: Pará (Brazil)"],
 ["charentes","caolin",-0.23,45.18,"Caolín: Charentes (Francia)","Kaolin: Charentes (France)"],
 ["sedlec","caolin",12.9,50.2,"Caolín: Sedlec, Karlovy Vary (Chequia)","Kaolin: Sedlec, Karlovy Vary (Czechia)"],
 ["westerwald","caolin",7.9,50.5,"Arcillas plásticas (ball clays): Westerwald (Alemania)","Ball clays: Westerwald (Germany)"],
 ["gaoling","caolin",117.4,29.4,"Caolín: Gaoling, Jingdezhen (China), que da nombre al mineral","Kaolin: Gaoling, Jingdezhen (China), which gave the mineral its name"],
 ["hirschau","caolin",11.95,49.55,"Caolín: Hirschau-Schnaittenbach, Baviera (Alemania)","Kaolin: Hirschau-Schnaittenbach, Bavaria (Germany)"],
 ["angren","caolin",70.1,41.0,"Caolín asociado al carbón: Angren (Uzbekistán)","Coal-hosted kaolin: Angren (Uzbekistan)"],
 ["kerala","caolin",76.95,8.6,"Caolín: Kerala (India)","Kaolin: Kerala (India)"],
 ["belitung","caolin",107.9,-2.8,"Caolín: islas de Belitung y Bangka (Indonesia)","Kaolin: Belitung and Bangka islands (Indonesia)"],
 ["weipa","caolin",141.9,-12.6,"Caolín: Weipa, Queensland (Australia)","Kaolin: Weipa, Queensland (Australia)"],
 ["zhuravlinyi","caolin",60.9,54.4,"Caolín: Zhuravlinyi Log, Cheliábinsk (Rusia)","Kaolin: Zhuravlinyi Log, Chelyabinsk (Russia)"],
 ["glukhovets","caolin",28.75,49.73,"Caolín: Glukhovets, Vínnytsia (Ucrania)","Kaolin: Glukhovets, Vinnytsia (Ukraine)"],
 ["wyoming","bentonita",-108.0,44.5,"Bentonita sódica: Wyoming (EE. UU.)","Sodium bentonite: Wyoming (USA)"],
 ["milos","bentonita",24.4,36.7,"Bentonita: Milos (Grecia)","Bentonite: Milos (Greece)"],
 ["cerdena","bentonita",8.7,40.5,"Bentonita: Cerdeña (Italia)","Bentonite: Sardinia (Italy)"],
 ["anatolia","bentonita",32.9,39.9,"Bentonita: Anatolia (Turquía)","Bentonite: Anatolia (Turkey)"],
 ["kutch","bentonita",69.5,23.2,"Bentonita: Kutch, Gujarat (India)","Bentonite: Kutch, Gujarat (India)"],
 ["landshut","bentonita",12.0,48.55,"Bentonita: Landshut-Moosburg-Mainburg, Baviera (Alemania)","Bentonite: Landshut-Moosburg-Mainburg, Bavaria (Germany)"],
 ["nador","bentonita",-3.2,35.1,"Bentonita: Nador (Marruecos)","Bentonite: Nador (Morocco)"],
 ["boavista","bentonita",-36.24,-7.26,"Bentonita: Boa Vista, Paraíba (Brasil)","Bentonite: Boa Vista, Paraíba (Brazil)"],
 ["heishan","bentonita",122.1,41.7,"Bentonita sódica: Heishan, Liaoning (China)","Sodium bentonite: Heishan, Liaoning (China)"],
 ["tsukinuno","bentonita",140.3,38.4,"Bentonita sódica: Tsukinuno, Yamagata (Japón)","Sodium bentonite: Tsukinuno, Yamagata (Japan)"],
 ["pellegrini","bentonita",-68.03,-38.82,"Bentonita sódica: lago Pellegrini, Cinco Saltos, Río Negro (Argentina)","Sodium bentonite: Lake Pellegrini, Cinco Saltos, Río Negro (Argentina)"],
 ["kremnicka","bentonita",18.88,48.63,"Bentonita: Stará Kremnička-Jelšový Potok (Eslovaquia)","Bentonite: Stará Kremnička-Jelšový Potok (Slovakia)"],
 ["maghnia","bentonita",-1.65,34.9,"Bentonita: Hammam Boughrara, Maghnia (Argelia)","Bentonite: Hammam Boughrara, Maghnia (Algeria)"],
 ["koppies","bentonita",27.58,-27.24,"Bentonita cálcica: Koppies, Estado Libre (Sudáfrica)","Calcium bentonite: Koppies, Free State (South Africa)"],
 ["miles","bentonita",150.18,-26.66,"Bentonita: Miles, Queensland (Australia)","Bentonite: Miles, Queensland (Australia)"],
 ["madrid","fibrosa",-3.6,40.4,"Sepiolita: cuenca de Madrid (España), el mayor yacimiento del mundo","Sepiolite: Madrid Basin (Spain), the world’s largest deposit"],
 ["eskisehir","fibrosa",30.5,39.8,"Sepiolita: Eskişehir (Turquía), la «espuma de mar»","Sepiolite: Eskişehir (Turkey), the “meerschaum”"],
 ["amboseli","fibrosa",37.3,-2.7,"Sepiolita: Amboseli (Kenia y Tanzania)","Sepiolite: Amboseli (Kenya and Tanzania)"],
 ["attapulgus","fibrosa",-84.5,30.75,"Palygorskita: Attapulgus, Georgia y norte de Florida (EE. UU.)","Palygorskite: Attapulgus, Georgia and northern Florida (USA)"],
 ["thies","fibrosa",-16.9,14.8,"Palygorskita: Thiès (Senegal)","Palygorskite: Thiès (Senegal)"],
 ["cherkasy","fibrosa",32.0,49.4,"Palygorskita: Cherkasy (Ucrania)","Palygorskite: Cherkasy (Ukraine)"],
 ["xuyi","fibrosa",118.5,33.0,"Palygorskita: Xuyi, Jiangsu y Anhui (China)","Palygorskite: Xuyi, Jiangsu and Anhui (China)"],
 ["amargosa","fibrosa",-116.4,36.4,"Sepiolita: Amargosa Valley, Nevada (EE. UU.)","Sepiolite: Amargosa Valley, Nevada (USA)"],
 ["ventzia","fibrosa",21.6,40.1,"Palygorskita: cuenca de Ventzia, Grevena (Grecia), la mayor de Europa","Palygorskite: Ventzia Basin, Grevena (Greece), Europe’s largest"],
 ["elbur","fibrosa",46.6,4.7,"Sepiolita: El Bur (Somalia)","Sepiolite: El Bur (Somalia)"],
 ["nerramyne","fibrosa",115.5,-28.4,"Palygorskita: lago Nerramyne, Australia Occidental","Palygorskite: Lake Nerramyne, Western Australia"],
 ["yucatan","fibrosa",-89.55,20.45,"Palygorskita: Ticul y Sacalum, Yucatán (México), la del azul maya","Palygorskite: Ticul and Sacalum, Yucatán (Mexico), used in Maya Blue"],
 ["dragon","halloysita",-112.1,39.95,"Halloysita: Dragon Mine, Utah (EE. UU.)","Halloysite: Dragon Mine, Utah (USA)"],
 ["matauri","halloysita",173.9,-35.0,"Halloysita: Matauri Bay (Nueva Zelanda)","Halloysite: Matauri Bay (New Zealand)"],
 ["dunino","halloysita",16.05,51.18,"Halloysita: Dunino (Polonia)","Halloysite: Dunino (Poland)"],
 ["balikesir","halloysita",27.9,39.6,"Halloysita: Balıkesir (Turquía)","Halloysite: Balıkesir (Turkey)"],
 ["palabora","otros",31.1,-24.0,"Vermiculita: Palabora (Sudáfrica)","Vermiculite: Phalaborwa (South Africa)"],
 ["libby","otros",-115.55,48.4,"Vermiculita: Libby, Montana (EE. UU.), cerrada","Vermiculite: Libby, Montana (USA), closed"],
 ["hector","otros",-116.4,34.8,"Hectorita: Hector, California (EE. UU.)","Hectorite: Hector, California (USA)"],
 ["trimouns","talco",1.8,42.8,"Talco: Trimouns, Pirineos (Francia)","Talc: Trimouns, Pyrenees (France)"],
 ["thacker","otros",-118.0,41.7,"Arcillas con litio: Thacker Pass, Nevada (EE. UU.)","Lithium clays: Thacker Pass, Nevada (USA)"],
 ["namekara","otros",34.17,0.98,"Vermiculita: Namekara (Uganda)","Vermiculite: Namekara (Uganda)"],
 ["yuli","otros",86.26,41.35,"Vermiculita: Yuli, Xinjiang (China)","Vermiculite: Yuli, Xinjiang (China)"],
 ["sonora","otros",-109.1,29.8,"Arcillas con litio: Bacadéhuachi, Sonora (México)","Lithium clays: Bacadéhuachi, Sonora (Mexico)"],
 ["barqueiros", "caolin", -8.69, 41.48, "Caolín: Barqueiros y Alvarães, Minho (Portugal)", "Kaolin: Barqueiros and Alvarães, Minho (Portugal)"],
 ["kemmlitz", "caolin", 13.04, 51.23, "Caolín: Kemmlitz, Sajonia (Alemania)", "Kaolin: Kemmlitz, Saxony (Germany)"],
 ["abuzenima", "caolin", 33.3, 29.0, "Caolín: Abu Zenima, Sinaí (Egipto)", "Kaolin: Abu Zenima, Sinai (Egypt)"],
 ["maoming", "caolin", 110.92, 21.66, "Caolín: Maoming, Guangdong (China)", "Kaolin: Maoming, Guangdong (China)"],
 ["donbas", "caolin", 37.53, 48.62, "Arcillas plásticas (ball clays): Donbás (Ucrania)", "Ball clays: Donbas (Ukraine)"],
 ["kardzhali", "bentonita", 25.37, 41.65, "Bentonita: Kardzhali, Ródope oriental (Bulgaria)", "Bentonite: Kardzhali, Eastern Rhodopes (Bulgaria)"],
 ["chipre", "bentonita", 33.24, 34.73, "Bentonita: Pentakomo, Limasol (Chipre)", "Bentonite: Pentakomo, Limassol (Cyprus)"],
 ["ponza", "bentonita", 12.94, 40.92, "Bentonita: Le Forna, isla de Ponza (Italia), cerrada", "Bentonite: Le Forna, Ponza island (Italy), closed"],
 ["redhill", "bentonita", -0.13, 51.24, "Tierra de batán (fuller's earth): Redhill, Surrey (Reino Unido), cerrada", "Fuller's earth: Redhill, Surrey (UK), closed"],
 ["semnan", "bentonita", 53.08, 35.62, "Bentonita: Aftar, Semnán (Irán)", "Bentonite: Aftar, Semnan (Iran)"],
 ["jakasia", "bentonita", 91.09, 53.79, "Bentonita: 10.º Jútor, Jakasia (Rusia)", "Bentonite: 10th Khutor, Khakassia (Russia)"],
 ["aberdeen", "bentonita", -88.52, 33.77, "Bentonita cálcica: Aberdeen, Mississippi (EE. UU.)", "Calcium bentonite: Aberdeen, Mississippi (USA)"],
 ["debbagh", "halloysita", 7.27, 36.53, "Halloysita: Djebel Debbagh, Guelma (Argelia)", "Halloysite: Djebel Debbagh, Guelma (Algeria)"],
 ["poochera", "halloysita", 134.84, -32.72, "Halloysita y caolín: Poochera, Australia Meridional", "Halloysite and kaolin: Poochera, South Australia"],
 ["hadong", "halloysita", 127.75, 35.07, "Halloysita: Hadong-Sancheong (Corea del Sur)", "Halloysite: Hadong-Sancheong (South Korea)"],
 ["sotkamo", "talco", 28.1, 64.06, "Talco: Sotkamo (Finlandia)", "Talc: Sotkamo (Finland)"],
 ["rabenwald", "talco", 15.83, 47.33, "Talco: Rabenwald, Estiria (Austria)", "Talc: Rabenwald, Styria (Austria)"],
 ["haicheng", "talco", 122.75, 40.85, "Talco: Haicheng, Liaoning (China)", "Talc: Haicheng, Liaoning (China)"],
 ["montana", "talco", -111.8, 45.1, "Talco: suroeste de Montana (EE. UU.)", "Talc: south-western Montana (USA)"],
 ["rajastan", "talco", 73.71, 24.58, "Talco: Udaipur, Rajastán (India)", "Talc: Udaipur, Rajasthan (India)"],
 ["ghassoul", "otros", -4.05, 33.1, "Ghassoul (estevensita): Jbel Rhassoul, Missour (Marruecos)", "Ghassoul (stevensite): Jbel Rhassoul, Missour (Morocco)"],
 ["tamazert", "caolin", 6.3, 36.73, "Caolín: Tamazert, El Milia, Jijel (Argelia)", "Kaolin: Tamazert, El Milia, Jijel (Algeria)"],
 ["kalabsha", "caolin", 32.2, 23.4, "Caolín: Wadi Kalabsha, Asuán (Egipto)", "Kaolin: Wadi Kalabsha, Aswan (Egypt)"],
 ["kankara", "caolin", 7.41, 11.93, "Caolín: Kankara, Katsina (Nigeria)", "Kaolin: Kankara, Katsina (Nigeria)"],
 ["pugu", "caolin", 39.1, -6.9, "Caolín: colinas de Pugu, Dar es Salaam (Tanzania)", "Kaolin: Pugu Hills, Dar es Salaam (Tanzania)"],
 ["boane", "bentonita", 32.33, -26.04, "Bentonita: Boane, Maputo (Mozambique)", "Bentonite: Boane, Maputo (Mozambique)"],
 ["grahamstown", "caolin", 26.53, -33.31, "Caolín: Makhanda (Grahamstown), Cabo Oriental (Sudáfrica)", "Kaolin: Makhanda (Grahamstown), Eastern Cape (South Africa)"],
 ["kentucky", "caolin", -88.64, 36.74, "Arcillas plásticas (ball clays): oeste de Kentucky y Tennessee (EE. UU.)", "Ball clays: western Kentucky and Tennessee (USA)"],
 ["goias", "otros", -50.37, -16.52, "Vermiculita: São Luís de Montes Belos, Goiás (Brasil)", "Vermiculite: São Luís de Montes Belos, Goiás (Brazil)"],
 ["patagonia", "caolin", -68.5, -45.5, "Caolín: Chubut y Santa Cruz, Patagonia (Argentina)", "Kaolin: Chubut and Santa Cruz, Patagonia (Argentina)"],
 ["seto", "caolin", 137.08, 35.22, "Arcillas de cerámica: Seto, Aichi (Japón)", "Ceramic clays: Seto, Aichi (Japan)"],
 ["longyan", "caolin", 117.02, 25.08, "Caolín: Longyan, Fujian (China)", "Kaolin: Longyan, Fujian (China)"],
 ["bidor", "caolin", 101.29, 4.11, "Caolín: Bidor y Tapah, Perak (Malasia)", "Kaolin: Bidor and Tapah, Perak (Malaysia)"],
 ["bikaner", "caolin", 72.95, 27.83, "Arcillas plásticas (ball clays): Bikaner, Rajastán (India)", "Ball clays: Bikaner, Rajasthan (India)"],
 ["pittong", "caolin", 143.48, -37.67, "Caolín: Pittong, Victoria (Australia)", "Kaolin: Pittong, Victoria (Australia)"],
 ["threesprings", "talco", 115.86, -29.51, "Talco: Three Springs, Australia Occidental", "Talc: Three Springs, Western Australia"],
 ["penhorwood", "talco", -82.0, 48.2, "Talco: Penhorwood, Ontario (Canadá)", "Talc: Penhorwood, Ontario (Canada)"],
 ["valchisone", "talco", 7.03, 44.95, "Talco: valles Chisone y Germanasca, Piamonte (Italia)", "Talc: Chisone and Germanasca valleys, Piedmont (Italy)"],
 ["nangarhar", "talco", 70.7, 34.2, "Talco: Nangarhar (Afganistán)", "Talc: Nangarhar (Afghanistan)"],
 ["clayton", "otros", -117.55, 37.75, "Arcillas con litio: Clayton Valley, Nevada (EE. UU.)", "Lithium clays: Clayton Valley, Nevada (USA)"],
 ["yunnan", "otros", 102.9, 24.9, "Arcillas con litio: centro de Yunnan (China)", "Lithium clays: central Yunnan (China)"],
 ["kirka", "otros", 30.53, 39.29, "Arcillas con litio: Kırka, Eskişehir (Turquía)", "Lithium clays: Kırka, Eskişehir (Turkey)"],
 ["asbestos", "otros", -71.95, 45.77, "Crisotilo (serpentina): Asbestos (Val-des-Sources), Quebec (Canadá), cerrada", "Chrysotile (serpentine): Asbestos (Val-des-Sources), Quebec (Canada), closed"],
 ["texas", "bentonita", -97.37, 29.5, "Montmorillonita cálcica: condado de Gonzales, Texas (EE. UU.)", "Calcium montmorillonite: Gonzales County, Texas (USA)"],
 ["cheto", "bentonita", -109.3, 35.2, "Montmorillonita «Cheto»: condado de Apache, Arizona (EE. UU.)", "«Cheto» montmorillonite: Apache County, Arizona (USA)"],
 ["silverhill", "otros", -111.95, 45.85, "Illita: Silver Hill, Montana (EE. UU.)", "Illite: Silver Hill, Montana (USA)"],
 ["uley", "otros", 135.6, -34.8, "Nontronita: mina Uley, Australia Meridional", "Nontronite: Uley mine, South Australia"],
 ["ballarat", "otros", -117.22, 36.05, "Saponita: Ballarat, California (EE. UU.)", "Saponite: Ballarat, California (USA)"],
 ["febex", "bentonita", -2.05, 36.95, "Bentonita FEBEX: Cortijo de Archidona, Serrata de Níjar (España)", "FEBEX bentonite: Cortijo de Archidona, Serrata de Níjar (Spain)"],
 ["mitsuishi", "talco", 134.27, 34.85, "Pirofilita (roseki): Mitsuishi, Okayama (Japón)", "Pyrophyllite (roseki): Mitsuishi, Okayama (Japan)"],
 ["carolina", "talco", -79.58, 35.43, "Pirofilita: Robbins y Glendon, Carolina del Norte (EE. UU.)", "Pyrophyllite: Robbins and Glendon, North Carolina (USA)"],
 ["paraminas", "talco", -44.61, -19.86, "Pirofilita (agalmatolito): Pará de Minas, Minas Gerais (Brasil)", "Pyrophyllite (agalmatolite): Pará de Minas, Minas Gerais (Brazil)"]
];
// Recuadro de Europa (en el Pacífico sur, abajo a la izquierda)
const EU=[[-11,34],[36,58]];
const IX=12,IY=268,IW=300,IH=228;
const euBox={type:"Polygon",coordinates:[[[EU[0][0],EU[0][1]],[EU[1][0],EU[0][1]],[EU[1][0],EU[1][1]],[EU[0][0],EU[1][1]],[EU[0][0],EU[0][1]]]]};
const pe=geoConicConformal().parallels([38,54]).rotate([-12,0]).fitExtent([[IX+4,IY+4],[IX+IW-4,IY+IH-4]],{type:"MultiPoint",coordinates:[[-11,34],[36,34],[36,58],[-11,58],[12,59],[12,34]]});
pe.clipExtent([[IX,IY],[IX+IW,IY+IH]]);
const pathE=geoPath(pe).digits(1);
const P1=presimplify(JSON.parse(JSON.stringify(T0)));const T1=simplify(P1,quantile(P1,0.5));
const landE=feature(T1,T1.objects.land), bordE=mesh(T1,T1.objects.countries,(a,b)=>a!==b);
const enEU=p=>{const q=pe([p[2],p[3]]);return q&&q[0]>IX+8&&q[0]<IX+IW-8&&q[1]>IY+8&&q[1]<IY+IH-20;};
const pts=P.map(p=>{const e=enEU(p);const [x,y]=(e?pe:proj)([p[2],p[3]]);return {id:p[0],t:p[1],xy:[+x.toFixed(1),+y.toFixed(1)],ll:[p[3],p[2]],eu:e?1:0,es:p[4],en:p[5]};});
const FIJOS=['cornualles'];   // puntos que no se mueven (el otro se aparta entero), para que no caigan en el mar
// Separación mínima de 10 px entre puntos (radio 4,5): si dos quedan más cerca, se apartan lo justo
for(let it=0;it<40;it++)for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const a=pts[i],b=pts[j];if(a.eu!==b.eu)continue;const dx=b.xy[0]-a.xy[0],dy=b.xy[1]-a.xy[1],d=Math.hypot(dx,dy);if(d<10.2){const m=(10.2-d)/d, fa=FIJOS.includes(a.id)?0:FIJOS.includes(b.id)?1:.5, fb=1-fa;a.xy=[a.xy[0]-dx*m*fa,a.xy[1]-dy*m*fa];b.xy=[b.xy[0]+dx*m*fb,b.xy[1]+dy*m*fb];}}
pts.forEach(q=>q.xy=[+q.xy[0].toFixed(1),+q.xy[1].toFixed(1)]);
// solapes
const S=[];for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){if(pts[i].eu!==pts[j].eu)continue;const d=Math.hypot(pts[i].xy[0]-pts[j].xy[0],pts[i].xy[1]-pts[j].xy[1]);if(d<10)S.push(pts[i].id+'-'+pts[j].id+' '+d.toFixed(1));}
console.log('solapes <11 px:',S.join('; ')||'ninguno');
const grat=geoGraticule().step([30,30])();
let f='';
f+=`<path d="${path({type:'Sphere'})}" fill="#e3edf2"/>`;
f+=`<path d="${path(grat)}" fill="none" stroke="#d0dee5" stroke-width=".6"/>`;
f+=`<path d="${path(land)}" fill="#e7dcc8" stroke="#a48e70" stroke-width=".5"/>`;
f+=`<path d="${path(borders)}" fill="none" stroke="#c9b89c" stroke-width=".4"/>`;
// Contorno, en el mapa grande, de la zona exacta que muestra el recuadro
const marco=[];const N=40;for(let i=0;i<=N;i++)marco.push([IX+IW*i/N,IY]);for(let i=0;i<=N;i++)marco.push([IX+IW,IY+IH*i/N]);for(let i=0;i<=N;i++)marco.push([IX+IW*(1-i/N),IY+IH]);for(let i=0;i<=N;i++)marco.push([IX,IY+IH*(1-i/N)]);
const zona={type:'LineString',coordinates:marco.map(p=>pe.invert(p))};
f+=`<path d="${path(zona)}" fill="none" stroke="#7f95a1" stroke-width=".9" stroke-dasharray="3 2"/>`;
f+=`<path d="${path({type:'Sphere'})}" fill="none" stroke="#b7c7cf" stroke-width=".8"/>`;
// recuadro
f+=`<rect x="${IX}" y="${IY}" width="${IW}" height="${IH}" fill="#e3edf2" stroke="#7f95a1" stroke-width="1"/>`;
f+=`<g><path d="${pathE(geoGraticule().step([10,10])())}" fill="none" stroke="#d0dee5" stroke-width=".6"/><path d="${pathE(landE)}" fill="#e7dcc8" stroke="#a48e70" stroke-width=".6"/><path d="${pathE(bordE)}" fill="none" stroke="#c9b89c" stroke-width=".5"/></g>`;
f+=`<rect x="${IX}" y="${IY}" width="${IW}" height="${IH}" fill="none" stroke="#7f95a1" stroke-width="1"/>`;
f+=`<text x="${IX+8}" y="${IY+IH-8}" font-family="Instrument Sans, Arial, sans-serif" font-size="11" letter-spacing="1" fill="#6f8794">{{Europa y Mediterráneo|Europe and the Mediterranean}}</text>`;
fs.writeFileSync(new URL('../2-ACTUALIZABLE/datos-mundo.js',import.meta.url).pathname,'/* Mapa del mundo (Natural Earth 50m, proyección Natural Earth) con recuadro de Europa, y yacimientos de arcillas de referencia (ll = latitud, longitud; eu = dibujado en el recuadro). Generado por tools/mundo.mjs. */\nwindow.MUNDO_MAPA='+JSON.stringify({W,H,fondo:f,puntos:pts})+';\n');
console.log(fs.statSync(new URL('../2-ACTUALIZABLE/datos-mundo.js',import.meta.url).pathname).size);

/* Producción de arcillas en España, con el máximo detalle publicado.
   Fuente: Estadística Minera de España (Ministerio), recogida y comentada en el Panorama Minero 2022 del IGME (datos de 2021)
   y en el Panorama Minero 2018-20 (arcillas comunes y refractarias, datos de 2019). Cifras en toneladas (t) o miles de toneladas (kt).
   "a": true marca una cifra redondeada en la fuente (se muestra con «≈»). Las cifras de empresas son las publicadas por el IGME. */
window.PRODUCCION_ES = {
 fuente: {
  es: "Estadística Minera de España (Ministerio para la Transición Ecológica y el Reto Demográfico), recogida en el Panorama Minero del IGME. Últimos datos publicados por provincias: 2021 para arcillas especiales y caolín, y 2019 para arcillas comunes y refractarias. Las capacidades y producciones de empresas son las que recoge el IGME.",
  en: "Spanish Mining Statistics (Ministry for the Ecological Transition), compiled in the IGME Mining Overview (Panorama Minero). Latest published provincial data: 2021 for special clays and kaolin, and 2019 for common and refractory clays. Company capacities and outputs are those reported by the IGME."
 },
 items: [
  { id: "sepiolita", m: "sepiolita", anio: 2021, total: 574000,
    es: { n: "Sepiolita", nota: "España es el único productor de sepiolita de la Unión Europea y el primero del mundo." },
    en: { n: "Sepiolite", nota: "Spain is the only sepiolite producer in the European Union and the world's leading producer." },
    serie: { desde: 2012, kt: [622, 600, 556, 525, 519, 483, 698, 595, 532, 574] },
    prov: [["Madrid", 333765], ["Zaragoza", 213000, true], ["Toledo", 28000, true]],
    destino: { anio: 2020, es: [["Absorbentes y filtrantes", 82.1], ["Exportación", 9.9], ["Otros", 8.0]], en: [["Absorbents and filters", 82.1], ["Exports", 9.9], ["Other", 8.0]] },
    empresas: {
     es: ["TOLSA: explotaciones Victoria (Madrid) y Santa Catalina (Toledo); su planta de Madrid puede tratar 600 kt al año.", "SEPIOLSA (grupo MINERSA): explotación Belén, en Paracuellos del Jarama y Barajas (Madrid).", "MYTA (grupo SAMCA): cantera Isabel, en Orera (Zaragoza)."],
     en: ["TOLSA: Victoria (Madrid) and Santa Catalina (Toledo) workings; its Madrid plant can process 600 kt a year.", "SEPIOLSA (MINERSA group): Belén working, Paracuellos del Jarama and Barajas (Madrid).", "MYTA (SAMCA group): Isabel quarry, Orera (Zaragoza)."] },
    reservas: { es: "Más de 67 Mt, de ellas unos 52 Mt en Madrid.", en: "More than 67 Mt, about 52 Mt of them in Madrid." } },
  { id: "bentonita", m: "montmorillonita", anio: 2021, total: 171572,
    es: { n: "Bentonita", nota: "España es el sexto productor de bentonita de la Unión Europea." },
    en: { n: "Bentonite", nota: "Spain is the sixth bentonite producer in the European Union." },
    serie: { desde: 2012, kt: [97, 103, 106, 101, 155, 178, 178, 160, 206, 172] },
    prov: [["Toledo", 153234], ["Zaragoza", 16658], ["Almería", 1680]],
    destino: { anio: 2020, es: [["Industria alimentaria", 46.5], ["Absorbentes y filtrantes", 37.6], ["Exportación", 14.7], ["Cemento", 1.2]], en: [["Food industry", 46.5], ["Absorbents and filters", 37.6], ["Exports", 14.7], ["Cement", 1.2]] },
    empresas: {
     es: ["BENESA (Bentonitas Especiales): Cuevas de Almanzora y Níjar (Almería); Illescas-Yuncos y Yunclillos-Cabañas de la Sagra (Toledo); Marisa VI, en Torrejón de Velasco (Madrid).", "Süd-Chemie España: Níjar (Almería) y Yuncos (Toledo).", "MYTA: bentonita de la zona de Zamora, del orden de 6–8 kt al año."],
     en: ["BENESA (Bentonitas Especiales): Cuevas de Almanzora and Níjar (Almería); Illescas-Yuncos and Yunclillos-Cabañas de la Sagra (Toledo); Marisa VI at Torrejón de Velasco (Madrid).", "Süd-Chemie España: Níjar (Almería) and Yuncos (Toledo).", "MYTA: bentonite from the Zamora area, about 6–8 kt a year."] },
    reservas: { es: "Unos 15 Mt seguras y 3 Mt probables, sobre todo en Almería.", en: "About 15 Mt proven and 3 Mt probable, mostly in Almería." } },
  { id: "attapulgita", m: "palygorskita", anio: 2021, total: 33008,
    es: { n: "Attapulgita (palygorskita)", nota: "Toda la producción se destina a productos absorbentes y filtrantes." },
    en: { n: "Attapulgite (palygorskite)", nota: "All output goes into absorbent and filtering products." },
    serie: { desde: 2012, kt: [24, 27, 27, 26, 29, 59, 28, 30, 31, 33] },
    prov: [["Segovia", 33008]],
    destino: { anio: 2020, es: [["Absorbentes y filtrantes", 100]], en: [["Absorbents and filters", 100]] },
    empresas: {
     es: ["MYTA (grupo SAMCA): cantera Río Riaza, en Bercimuel (Segovia), unas 20–25 kt al año; planta de tratamiento en Maderuelo, con capacidad para 40 kt al año.", "MITOSA (grupo TOLSA): Torrejón el Rubio (Cáceres)."],
     en: ["MYTA (SAMCA group): Río Riaza quarry at Bercimuel (Segovia), about 20–25 kt a year; processing plant at Maderuelo with a capacity of 40 kt a year.", "MITOSA (TOLSA group): Torrejón el Rubio (Cáceres)."] },
    reservas: { es: "Más de 30 Mt, de ellas 4,5 Mt probadas; MYTA declara unos 20 Mt en Segovia.", en: "More than 30 Mt, 4.5 Mt of them proven; MYTA reports about 20 Mt in Segovia." } },
  { id: "caolin", m: "caolinita", anio: 2021, total: 304000,
    es: { n: "Caolín lavado", nota: "Además se extrajeron 510 kt de caolín bruto: 270 kt en Castilla-La Mancha y 240 kt en la Comunidad Valenciana. En Asturias se extrae caolín pétreo (flint clay), que no se lava y se usa para chamotas cerámicas." },
    en: { n: "Washed kaolin", nota: "In addition, 510 kt of crude kaolin were extracted: 270 kt in Castilla-La Mancha and 240 kt in the Valencian Community. Asturias produces flint clay, which is not washed and is used for ceramic chamottes." },
    prov: [["Castilla-La Mancha (Guadalajara y Cuenca)", 223000, true, "Castilla-La Mancha (Guadalajara and Cuenca)"], ["Asturias", 74000, true], ["Galicia", 7000, true]],
    destino: { anio: 2020, es: [["Cerámica fina (loza, porcelana)", 66.7], ["Exportación", 8.5], ["Cargas (papel, pinturas, fertilizantes)", 7.0], ["Cemento", 7.0], ["Cerámica basta", 6.1], ["Refractarios", 4.7]], en: [["Fine ceramics (earthenware, porcelain)", 66.7], ["Exports", 8.5], ["Fillers (paper, paints, fertilisers)", 7.0], ["Cement", 7.0], ["Coarse ceramics", 6.1], ["Refractories", 4.7]] },
    empresas: {
     es: ["ECESA (Explotaciones Cerámicas Españolas): unas 140 kt al año en total; minas en Burela y Foz (Lugo) y en Poveda de la Sierra y Villanueva de Alcorón (Guadalajara).", "Caobar: unas 90 kt, en Taracena (Guadalajara), del grupo minero María José de Poveda de la Sierra.", "Sibelco Minerales Cerámicos: más de 50 kt de caolín; su planta de Higueruelas (Valencia) produce unas 45 kt al año.", "CAVISA (Caolines de Vimianzo, A Coruña): unas 25 kt al año.", "SICA (Arguisuelas, Cuenca): capacidad de 25 kt al año.", "KAOSA (Villar del Arzobispo e Higueruelas, Valencia): unas 8 kt al año de caolines cerámicos."],
     en: ["ECESA (Explotaciones Cerámicas Españolas): about 140 kt a year in total; mines at Burela and Foz (Lugo) and at Poveda de la Sierra and Villanueva de Alcorón (Guadalajara).", "Caobar: about 90 kt at Taracena (Guadalajara), from the María José mining group at Poveda de la Sierra.", "Sibelco Minerales Cerámicos: more than 50 kt of kaolin; its Higueruelas plant (Valencia) produces about 45 kt a year.", "CAVISA (Caolines de Vimianzo, A Coruña): about 25 kt a year.", "SICA (Arguisuelas, Cuenca): capacity of 25 kt a year.", "KAOSA (Villar del Arzobispo and Higueruelas, Valencia): about 8 kt a year of ceramic kaolins."] } },
  { id: "comun", m: "illita", anio: 2019, total: 8375000,
    es: { n: "Arcilla común (ladrillos, tejas y baldosas)", nota: "Además se extrajeron 1166 kt de arcilla refractaria, casi toda en Teruel (1158 kt)." },
    en: { n: "Common clay (bricks, roof tiles and floor tiles)", nota: "In addition, 1,166 kt of refractory clay were extracted, almost all in Teruel (1,158 kt)." },
    serie: { desde: 2011, kt: [9940, 8289, 7314, 7811, 8647, 8274, 8586, 8123, 8375] },
    prov: [["Comunidad Valenciana", 1827000, false, "Valencian Community"], ["Cataluña", 1330000, false, "Catalonia"], ["Castilla-La Mancha", 956000], ["Andalucía", 944000, false, "Andalusia"], ["Aragón", 935000], ["Castilla y León", 677000], ["Galicia", 208000], ["Murcia", 115000], ["Navarra", 110000], ["La Rioja", 80000], ["Extremadura", 79000]],
    empresas: {
     es: ["Pastas rojas para baldosas: San Juan de Moró (Castellón), Villar del Arzobispo, Chulilla e Higueruelas (Valencia) y Galve (Teruel); entre otras empresas, Sibelco, Arcillar, Arcigres, SAEVI, Zirto, Tierras Castellón y Gabarda.", "Pastas blancas (arcillas de bola): Ariño, Estercuel, Los Olmos, Crivillén y Gargallo (Teruel); Aragón Minero (grupo SAMCA) y Minera Sabater, entre otras."],
     en: ["Red-firing clays for tiles: San Juan de Moró (Castellón), Villar del Arzobispo, Chulilla and Higueruelas (Valencia) and Galve (Teruel); companies include Sibelco, Arcillar, Arcigres, SAEVI, Zirto, Tierras Castellón and Gabarda.", "White-firing (ball) clays: Ariño, Estercuel, Los Olmos, Crivillén and Gargallo (Teruel); Aragón Minero (SAMCA group) and Minera Sabater, among others."] } }
 ]
};

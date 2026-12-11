/* Producción de arcillas en España, con el máximo detalle publicado.
   Fuente de las cifras de producción: Estadística Minera de España 2024 (Ministerio para la Transición Ecológica, publicada en 2026),
   tablas de producción por provincias y comunidades autónomas. Destinos, empresas y reservas: Panorama Minero 2022 del IGME.
   Cifras en toneladas (t); las series nacionales, en miles de toneladas (kt). Al actualizar, comprueba que la suma de provincias da el total. */
window.PRODUCCION_ES = {
 fuente: {
  es: "Producción: Estadística Minera de España 2024 (Ministerio para la Transición Ecológica y el Reto Demográfico), tablas por provincias y comunidades autónomas. Destino de la producción, empresas y reservas: Panorama Minero del IGME (últimos datos publicados, 2020–2021).",
  en: "Production: Spanish Mining Statistics 2024 (Ministry for the Ecological Transition), tables by province and region. Use of output, companies and reserves: IGME Mining Overview (Panorama Minero; latest published data, 2020–2021)."
 },
 items: [
  { id: "sepiolita", m: "sepiolita", anio: 2024, total: 655269,
    es: { n: "Sepiolita", nota: "España es el único productor de sepiolita de la Unión Europea y el primero del mundo." },
    en: { n: "Sepiolite", nota: "Spain is the only sepiolite producer in the European Union and the world's leading producer." },
    serie: { desde: 2012, kt: [622, 600, 556, 525, 519, 483, 698, 595, 532, 574, 581, 646, 655] },
    prov: [["Madrid", 375412], ["Zaragoza", 253556], ["Toledo", 26301]],
    destino: { anio: 2020, es: [["Absorbentes y filtrantes", 82.1], ["Exportación", 9.9], ["Otros", 8.0]], en: [["Absorbents and filters", 82.1], ["Exports", 9.9], ["Other", 8.0]] },
    empresas: {
     es: ["TOLSA: explotaciones Victoria (Madrid) y Santa Catalina (Toledo); su planta de Madrid puede tratar 600 kt al año.", "SEPIOLSA (grupo MINERSA): explotación Belén, en Paracuellos del Jarama y Barajas (Madrid).", "MYTA (grupo SAMCA): cantera Isabel, en Orera (Zaragoza)."],
     en: ["TOLSA: Victoria (Madrid) and Santa Catalina (Toledo) workings; its Madrid plant can process 600 kt a year.", "SEPIOLSA (MINERSA group): Belén working, Paracuellos del Jarama and Barajas (Madrid).", "MYTA (SAMCA group): Isabel quarry, Orera (Zaragoza)."] },
    reservas: { es: "Más de 67 Mt, de ellas unos 52 Mt en Madrid.", en: "More than 67 Mt, about 52 Mt of them in Madrid." } },
  { id: "bentonita", m: "montmorillonita", anio: 2024, total: 197406,
    es: { n: "Bentonita", nota: "España es el sexto productor de bentonita de la Unión Europea." },
    en: { n: "Bentonite", nota: "Spain is the sixth bentonite producer in the European Union." },
    serie: { desde: 2012, kt: [97, 103, 106, 101, 155, 178, 178, 160, 206, 172, 186, 118, 197] },
    prov: [["Toledo", 166196], ["Teruel", 14321], ["Zaragoza", 12579], ["Almería", 4310]],
    destino: { anio: 2020, es: [["Industria alimentaria", 46.5], ["Absorbentes y filtrantes", 37.6], ["Exportación", 14.7], ["Cemento", 1.2]], en: [["Food industry", 46.5], ["Absorbents and filters", 37.6], ["Exports", 14.7], ["Cement", 1.2]] },
    empresas: {
     es: ["BENESA (Bentonitas Especiales): Cuevas de Almanzora y Níjar (Almería); Illescas-Yuncos y Yunclillos-Cabañas de la Sagra (Toledo); Marisa VI, en Torrejón de Velasco (Madrid).", "Süd-Chemie España: Níjar (Almería) y Yuncos (Toledo).", "MYTA: bentonita de la zona de Zamora, del orden de 6–8 kt al año; sin producción en la estadística de 2024."],
     en: ["BENESA (Bentonitas Especiales): Cuevas de Almanzora and Níjar (Almería); Illescas-Yuncos and Yunclillos-Cabañas de la Sagra (Toledo); Marisa VI at Torrejón de Velasco (Madrid).", "Süd-Chemie España: Níjar (Almería) and Yuncos (Toledo).", "MYTA: bentonite from the Zamora area, about 6–8 kt a year; no output in the 2024 statistics."] },
    reservas: { es: "Unos 15 Mt seguras y 3 Mt probables, sobre todo en Almería.", en: "About 15 Mt proven and 3 Mt probable, mostly in Almería." } },
  { id: "attapulgita", m: "palygorskita", anio: 2024, total: 45597,
    es: { n: "Attapulgita (palygorskita)", nota: "Toda la producción se destina a productos absorbentes y filtrantes." },
    en: { n: "Attapulgite (palygorskite)", nota: "All output goes into absorbent and filtering products." },
    serie: { desde: 2012, kt: [24, 27, 27, 26, 29, 59, 28, 30, 31, 33, 38, 43, 46] },
    prov: [["Segovia", 45597]],
    destino: { anio: 2020, es: [["Absorbentes y filtrantes", 100]], en: [["Absorbents and filters", 100]] },
    empresas: {
     es: ["MYTA (grupo SAMCA): cantera Río Riaza, en Bercimuel (Segovia), unas 20–25 kt al año; planta de tratamiento en Maderuelo, con capacidad para 40 kt al año.", "MITOSA (grupo TOLSA): Torrejón el Rubio (Cáceres); sin producción en la estadística de 2024."],
     en: ["MYTA (SAMCA group): Río Riaza quarry at Bercimuel (Segovia), about 20–25 kt a year; processing plant at Maderuelo with a capacity of 40 kt a year.", "MITOSA (TOLSA group): Torrejón el Rubio (Cáceres); no output in the 2024 statistics."] },
    reservas: { es: "Más de 30 Mt, de ellas 4,5 Mt probadas; MYTA declara unos 20 Mt en Segovia.", en: "More than 30 Mt, 4.5 Mt of them proven; MYTA reports about 20 Mt in Segovia." } },
  { id: "caolin", m: "caolinita", anio: 2024, total: 510668,
    es: { n: "Caolín lavado", nota: "Además se extrajeron 298 899 t de caolín bruto: Castilla-La Mancha 162 750 t (Toledo 80 650, Cuenca 60 100 y Albacete 22 000), Comunidad Valenciana 120 049 t y Lugo 16 100 t. En Asturias se extrae caolín pétreo (flint clay), que se usa para chamotas cerámicas." },
    en: { n: "Washed kaolin", nota: "In addition, 298,899 t of crude kaolin were extracted: Castilla-La Mancha 162,750 t (Toledo 80,650, Cuenca 60,100 and Albacete 22,000), Valencian Community 120,049 t and Lugo 16,100 t. Asturias produces flint clay, used for ceramic chamottes." },
    prov: [["Guadalajara", 185000], ["Zamora", 163594], ["Asturias", 104696], ["Cuenca", 53769], ["A Coruña", 3609]],
    destino: { anio: 2020, es: [["Cerámica fina (loza, porcelana)", 66.7], ["Exportación", 8.5], ["Cargas (papel, pinturas, fertilizantes)", 7.0], ["Cemento", 7.0], ["Cerámica basta", 6.1], ["Refractarios", 4.7]], en: [["Fine ceramics (earthenware, porcelain)", 66.7], ["Exports", 8.5], ["Fillers (paper, paints, fertilisers)", 7.0], ["Cement", 7.0], ["Coarse ceramics", 6.1], ["Refractories", 4.7]] },
    empresas: {
     es: ["ECESA (Explotaciones Cerámicas Españolas): unas 140 kt al año en total; minas en Burela y Foz (Lugo) y en Poveda de la Sierra y Villanueva de Alcorón (Guadalajara).", "Caobar: unas 90 kt, en Taracena (Guadalajara), del grupo minero María José de Poveda de la Sierra.", "Sibelco Minerales Cerámicos: más de 50 kt de caolín; su planta de Higueruelas (Valencia) produce unas 45 kt al año.", "CAVISA (Caolines de Vimianzo, A Coruña): unas 25 kt al año.", "SICA (Arguisuelas, Cuenca): capacidad de 25 kt al año.", "KAOSA (Villar del Arzobispo e Higueruelas, Valencia): unas 8 kt al año de caolines cerámicos."],
     en: ["ECESA (Explotaciones Cerámicas Españolas): about 140 kt a year in total; mines at Burela and Foz (Lugo) and at Poveda de la Sierra and Villanueva de Alcorón (Guadalajara).", "Caobar: about 90 kt at Taracena (Guadalajara), from the María José mining group at Poveda de la Sierra.", "Sibelco Minerales Cerámicos: more than 50 kt of kaolin; its Higueruelas plant (Valencia) produces about 45 kt a year.", "CAVISA (Caolines de Vimianzo, A Coruña): about 25 kt a year.", "SICA (Arguisuelas, Cuenca): capacity of 25 kt a year.", "KAOSA (Villar del Arzobispo and Higueruelas, Valencia): about 8 kt a year of ceramic kaolins."] } },
  { id: "comun", m: "illita", anio: 2024, total: 6542201,
    es: { n: "Arcilla común (ladrillos, tejas y baldosas)", nota: "Son 168 explotaciones. Por provincias destacan Teruel (1 324 434 t), Toledo (863 523 t), Jaén (785 960 t), Castellón (449 917 t) y León (418 927 t). Además se extrajeron 1 242 307 t de arcilla refractaria, todas en Teruel, y algo más de arcilla en minas de caolín y de arcilla refractaria: en total, 7,5 millones de toneladas de arcilla." },
    en: { n: "Common clay (bricks, roof tiles and floor tiles)", nota: "There are 168 workings. Leading provinces are Teruel (1,324,434 t), Toledo (863,523 t), Jaén (785,960 t), Castellón (449,917 t) and León (418,927 t). In addition, 1,242,307 t of refractory clay were extracted, all in Teruel, plus some clay from kaolin and refractory-clay mines: 7.5 million tonnes of clay in all." },
    serie: { desde: 2016, kt: [8274, 8586, 8123, 8375, 8413, 8224, 8251, 7661, 7498] },
    prov: [["Aragón", 1324934], ["Andalucía", 1183110, false, "Andalusia"], ["Castilla-La Mancha", 923923], ["Comunidad Valenciana", 901037, false, "Valencian Community"], ["Cataluña", 753289, false, "Catalonia"], ["Castilla y León", 653119], ["Galicia", 213622], ["Asturias", 180174], ["Murcia", 135188], ["La Rioja", 88767], ["Extremadura", 82888], ["Baleares", 50010, false, "Balearic Islands"], ["Navarra", 28000], ["Canarias", 16640, false, "Canary Islands"], ["Madrid", 7500]],

    empresas: {
     es: ["Pastas rojas para baldosas: San Juan de Moró (Castellón), Villar del Arzobispo, Chulilla e Higueruelas (Valencia) y Galve (Teruel); entre otras empresas, Sibelco, Arcillar, Arcigres, SAEVI, Zirto, Tierras Castellón y Gabarda.", "Pastas blancas (arcillas de bola): Ariño, Estercuel, Los Olmos, Crivillén y Gargallo (Teruel); Aragón Minero (grupo SAMCA) y Minera Sabater, entre otras."],
     en: ["Red-firing clays for tiles: San Juan de Moró (Castellón), Villar del Arzobispo, Chulilla and Higueruelas (Valencia) and Galve (Teruel); companies include Sibelco, Arcillar, Arcigres, SAEVI, Zirto, Tierras Castellón and Gabarda.", "White-firing (ball) clays: Ariño, Estercuel, Los Olmos, Crivillén and Gargallo (Teruel); Aragón Minero (SAMCA group) and Minera Sabater, among others."] } }
 ]
};

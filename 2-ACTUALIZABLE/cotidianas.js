/* «Las arcillas en tu día a día»: escenas con objetos numerados, cifras, un día con arcillas y usos de cada arcilla.
   Cada objeto: id, x/y (posición del número), lx/ly (punto al que señala su línea; lienzo 800 × 460), dib (dibujo SVG del objeto), es/en {n: objeto, a: qué arcilla, t: para qué y por qué, s: ¿sabías que…? (opcional)},
   apl (id de la aplicación en datos.js, para el enlace «Saber más») y m (fichas de minerales).
   Contenido basado en obras de referencia (Murray, 2007; Bergaya y Lagaly, 2013), revisiones en Applied Clay Science y Clay Minerals, artículos científicos y patentes. Todo dato nuevo debe tener respaldo bibliográfico. */
window.COTIDIANAS = {
 "escenas": [
  {
   "id": "energia",
   "es": "Energía",
   "en": "Energy",
   "icono": "<path d=\"M14 58L22 10h4l8 48\"/><path d=\"M16 44h16M18 30h12M20 18h8\"/><path d=\"M40 58V34h16v24M44 34v-8h8v8\"/>",
   "fondo": "<defs><linearGradient id=\"renergia9e8468\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b9a68f\"/><stop offset=\".55\" stop-color=\"#9e8468\"/><stop offset=\"1\" stop-color=\"#846e56\"/></linearGradient><linearGradient id=\"renergiac9b58f\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d8c9ab\"/><stop offset=\".55\" stop-color=\"#c9b58f\"/><stop offset=\"1\" stop-color=\"#a79576\"/></linearGradient><linearGradient id=\"renergiac7b088\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d7c5a6\"/><stop offset=\".55\" stop-color=\"#c7b088\"/><stop offset=\"1\" stop-color=\"#a59170\"/></linearGradient><linearGradient id=\"renergiab0a99f\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c6c0b7\"/><stop offset=\".55\" stop-color=\"#b0a99f\"/><stop offset=\"1\" stop-color=\"#938c82\"/></linearGradient><linearGradient id=\"renergia8f8a80\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#aeaaa0\"/><stop offset=\".55\" stop-color=\"#8f8a80\"/><stop offset=\"1\" stop-color=\"#78736a\"/></linearGradient><linearGradient id=\"renergiac9d6e3\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d8e1e8\"/><stop offset=\".55\" stop-color=\"#c9d6e3\"/><stop offset=\"1\" stop-color=\"#a7b0b9\"/></linearGradient><linearGradient id=\"renergiac9ced2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d8dbdc\"/><stop offset=\".55\" stop-color=\"#c9ced2\"/><stop offset=\"1\" stop-color=\"#a7a9ab\"/></linearGradient><linearGradient id=\"renergiaa69d8d\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#bfb8aa\"/><stop offset=\".55\" stop-color=\"#a69d8d\"/><stop offset=\"1\" stop-color=\"#8b8274\"/></linearGradient><linearGradient id=\"renergia3b3733\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#726e69\"/><stop offset=\".55\" stop-color=\"#3b3733\"/><stop offset=\"1\" stop-color=\"#35302c\"/></linearGradient><linearGradient id=\"renergia6f675b\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#979186\"/><stop offset=\".55\" stop-color=\"#6f675b\"/><stop offset=\"1\" stop-color=\"#5f574c\"/></linearGradient><linearGradient id=\"renergiab9b4ad\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#cdc8c1\"/><stop offset=\".55\" stop-color=\"#b9b4ad\"/><stop offset=\"1\" stop-color=\"#9a948e\"/></linearGradient><linearGradient id=\"renergiaf1efe9\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f5f3ec\"/><stop offset=\".55\" stop-color=\"#f1efe9\"/><stop offset=\"1\" stop-color=\"#c7c4be\"/></linearGradient><linearGradient id=\"renergiae4ddcf\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ece6d9\"/><stop offset=\".55\" stop-color=\"#e4ddcf\"/><stop offset=\"1\" stop-color=\"#bcb5a9\"/></linearGradient><linearGradient id=\"renergia7b8288\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a0a4a6\"/><stop offset=\".55\" stop-color=\"#7b8288\"/><stop offset=\"1\" stop-color=\"#686c70\"/></linearGradient><linearGradient id=\"renergiacbb79a\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#dacab3\"/><stop offset=\".55\" stop-color=\"#cbb79a\"/><stop offset=\"1\" stop-color=\"#a8977e\"/></linearGradient><linearGradient id=\"renergiae2ddd4\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#eae6dd\"/><stop offset=\".55\" stop-color=\"#e2ddd4\"/><stop offset=\"1\" stop-color=\"#bbb5ad\"/></linearGradient><filter id=\"renergiash\" x=\"-10%\" y=\"-10%\" width=\"125%\" height=\"130%\"><feDropShadow dx=\"1.6\" dy=\"2.2\" stdDeviation=\"1.8\" flood-color=\"#2a1f15\" flood-opacity=\".22\"/></filter><radialGradient id=\"renergialuz\" cx=\".2\" cy=\".1\" r=\".9\"><stop offset=\"0\" stop-color=\"rgba(255,250,235,.28)\"/><stop offset=\"1\" stop-color=\"rgba(255,250,235,0)\"/></radialGradient></defs><defs><linearGradient id=\"dCr\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#8e959b\"/><stop offset=\"0.3\" stop-color=\"#f4f6f7\"/><stop offset=\"0.55\" stop-color=\"#b7bec4\"/><stop offset=\"1\" stop-color=\"#6f767c\"/></linearGradient><linearGradient id=\"dCrV\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f4f6f7\"/><stop offset=\"1\" stop-color=\"#8e959b\"/></linearGradient><linearGradient id=\"dVid\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c9dbe3\"/><stop offset=\"0.35\" stop-color=\"#f4f9fb\"/><stop offset=\"0.6\" stop-color=\"#d7e5ea\"/><stop offset=\"1\" stop-color=\"#a9c0c9\"/></linearGradient><linearGradient id=\"dGoma\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#5a5550\"/><stop offset=\"0.4\" stop-color=\"#2e2b28\"/><stop offset=\"1\" stop-color=\"#1d1b19\"/></linearGradient><linearGradient id=\"dAmar\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e9b949\"/><stop offset=\"0.4\" stop-color=\"#f7d77a\"/><stop offset=\"1\" stop-color=\"#b88a25\"/></linearGradient><linearGradient id=\"dRojo\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c2464a\"/><stop offset=\"1\" stop-color=\"#6e1c20\"/></linearGradient><linearGradient id=\"dVerde\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#86a272\"/><stop offset=\"1\" stop-color=\"#4f6a41\"/></linearGradient><linearGradient id=\"dHierba\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#93ad78\"/><stop offset=\"1\" stop-color=\"#6c8757\"/></linearGradient><linearGradient id=\"dMadera\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a98763\"/><stop offset=\"1\" stop-color=\"#7a5a3e\"/></linearGradient><linearGradient id=\"dBlanco\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#dcdad3\"/></linearGradient><linearGradient id=\"dLlama\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff2b0\"/><stop offset=\"0.5\" stop-color=\"#f6a33a\"/><stop offset=\"1\" stop-color=\"#d1491f\"/></linearGradient><linearGradient id=\"dAzul\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7aa6c9\"/><stop offset=\"1\" stop-color=\"#355f86\"/></linearGradient><linearGradient id=\"dEsp\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#10131c\"/><stop offset=\"1\" stop-color=\"#2a2f3d\"/></linearGradient><filter id=\"dBl\"><feGaussianBlur stdDeviation=\"1.2\"/></filter><filter id=\"dBl3\" x=\"-40%\" y=\"-40%\" width=\"180%\" height=\"180%\"><feGaussianBlur stdDeviation=\"3\"/></filter></defs><rect width=\"800\" height=\"206\" fill=\"#eef2f4\"/><defs><linearGradient id=\"renergiacielo\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#bcd3e2\"/><stop offset=\".7\" stop-color=\"#e6eef2\"/><stop offset=\"1\" stop-color=\"#f4f2ec\"/></linearGradient><filter id=\"renergianb\" x=\"-20%\" y=\"-50%\" width=\"140%\" height=\"200%\"><feGaussianBlur stdDeviation=\"2.2\"/></filter><filter id=\"renergialj\"><feGaussianBlur stdDeviation=\"1\"/></filter></defs><rect width=\"800\" height=\"206\" fill=\"url(#renergiacielo)\"/><g opacity=\".85\" filter=\"url(#renergianb)\"><ellipse cx=\"560\" cy=\"37.08\" rx=\"37.400000000000006\" ry=\"9.9\" fill=\"#fff\"/><ellipse cx=\"544.6\" cy=\"30.479999999999997\" rx=\"17.6\" ry=\"11\" fill=\"#fff\"/><ellipse cx=\"571\" cy=\"27.18\" rx=\"22\" ry=\"13.200000000000001\" fill=\"#fff\"/></g><g opacity=\".85\" filter=\"url(#renergianb)\"><ellipse cx=\"150\" cy=\"24.72\" rx=\"27.200000000000003\" ry=\"7.2\" fill=\"#fff\"/><ellipse cx=\"138.8\" cy=\"19.919999999999998\" rx=\"12.8\" ry=\"8\" fill=\"#fff\"/><ellipse cx=\"158\" cy=\"17.52\" rx=\"16\" ry=\"9.600000000000001\" fill=\"#fff\"/></g><g opacity=\".85\" filter=\"url(#renergianb)\"><ellipse cx=\"720\" cy=\"61.8\" rx=\"23.799999999999997\" ry=\"6.3\" fill=\"#fff\"/><ellipse cx=\"710.2\" cy=\"57.599999999999994\" rx=\"11.2\" ry=\"7\" fill=\"#fff\"/><ellipse cx=\"727\" cy=\"55.5\" rx=\"14\" ry=\"8.399999999999999\" fill=\"#fff\"/></g><path d=\"M0 200Q60 172 130 182T260 170T400 186T540 166T680 184T800 174V206H0Z\" fill=\"#b9c8c6\" opacity=\".55\" filter=\"url(#renergialj)\"/><path d=\"M0 200Q90 186 180 192T380 184T560 194T800 188V206H0Z\" fill=\"#a9b9a6\" opacity=\".55\" filter=\"url(#renergialj)\"/><path d=\"M0 200Q100 194 200 200T400 200T600 198T800 200V250H0Z\" fill=\"url(#renergia9e8468)\"/><path d=\"M0 200Q100 194 200 200T400 200T600 198T800 200V250H0Z\" fill=\"url(#pdot)\"/><path d=\"M0 250H800V300H0Z\" fill=\"url(#renergiac9b58f)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M0 250H800V300H0Z\" fill=\"url(#pdot)\"/><path d=\"M0 340H800V400H0Z\" fill=\"url(#renergiac7b088)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M0 340H800V400H0Z\" fill=\"url(#pdot)\"/><path d=\"M0 400H800V460H0Z\" fill=\"url(#renergiab0a99f)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M0 400H800V460H0Z\" fill=\"url(#pgran)\"/><path d=\"M0 200Q100 194 200 200T400 200T600 198T800 200\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect width=\"800\" height=\"460\" fill=\"url(#renergialuz)\" pointer-events=\"none\"/><path d=\"M450 200V150M440 156H460M442 162H458\" stroke=\"#7d848a\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M610 200V150M600 156H620M602 162H618\" stroke=\"#7d848a\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M450 156Q530 168 610 156\" fill=\"none\" stroke=\"#5d646a\" stroke-width=\".7\"/><circle cx=\"236\" cy=\"182.4\" r=\"2.5600000000000005\" fill=\"#d9b49a\"/><path d=\"M232.8 192.0V186.4Q236 184.0 239.2 186.4V192.0Z\" fill=\"#e0802f\"/><path d=\"M234.0 192.0V200M238.0 192.0V200\" stroke=\"#3d4650\" stroke-width=\"1.7600000000000002\" stroke-linecap=\"round\"/><circle cx=\"530\" cy=\"182.4\" r=\"2.5600000000000005\" fill=\"#d9b49a\"/><path d=\"M526.8 192.0V186.4Q530 184.0 533.2 186.4V192.0Z\" fill=\"#e0802f\"/><path d=\"M528.0 192.0V200M532.0 192.0V200\" stroke=\"#3d4650\" stroke-width=\"1.7600000000000002\" stroke-linecap=\"round\"/>",
   "items": [
    {
     "id": "sello",
     "x": 740,
     "y": 290,
     "lx": 700,
     "ly": 322,
     "apl": "barreras",
     "m": [
      "illita",
      "montmorillonita"
     ],
     "es": {
      "n": "Almacenamiento geológico de CO₂",
      "a": "Rocas arcillosas (lutitas) como roca sello",
      "t": "Para almacenar CO₂ bajo tierra se inyecta en rocas porosas profundas cubiertas por capas de arcilla compactada. Sus poros son tan finos que el gas no puede atravesarlas: la arcilla actúa como una tapa natural durante miles de años.",
      "s": "En el proyecto Sleipner, en el mar del Norte, se inyecta CO₂ desde 1996 en una arenisca sellada por una potente capa de arcillas."
     },
     "en": {
      "n": "Geological CO₂ storage",
      "a": "Clay-rich rocks (shales) as caprock",
      "t": "To store CO₂ underground it is injected into deep porous rocks capped by layers of compacted clay. Their pores are so fine that the gas cannot pass through: the clay acts as a natural lid for thousands of years.",
      "s": "At the Sleipner project in the North Sea, CO₂ has been injected since 1996 into a sandstone sealed by a thick clay layer."
     },
     "dib": "<g filter=\"url(#renergiash)\"><path d=\"M0 300H800V340H0Z\" fill=\"url(#renergia8f8a80)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M0 300H800V340H0Z\" fill=\"url(#pshale)\"/><path d=\"M470 344Q520 338 560 341T650 344Q680 352 676 372Q600 382 520 378Q470 374 470 358Z\" fill=\"url(#renergiac9d6e3)\" stroke=\"#4b7398\" stroke-width=\"1\"/><rect x=\"556\" y=\"190\" width=\"8\" height=\"10\" fill=\"url(#renergiac9ced2)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M560 200V352\" stroke=\"#4b7398\" stroke-width=\"3\"/><path d=\"M500 352V346M497 349l3-4 3 4\" fill=\"none\" stroke=\"#4b7398\" stroke-width=\"1\"/><path d=\"M600 352V346M597 349l3-4 3 4\" fill=\"none\" stroke=\"#4b7398\" stroke-width=\"1\"/><path d=\"M640 352V346M637 349l3-4 3 4\" fill=\"none\" stroke=\"#4b7398\" stroke-width=\"1\"/><path d=\"M548 186h24v4h-24z\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M556 176h8v10h-8z\" fill=\"url(#dRojo)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><circle cx=\"560\" cy=\"174\" r=\"4\" fill=\"none\" stroke=\"#c2464a\" stroke-width=\"1.6\"/><rect x=\"506\" y=\"178\" width=\"34\" height=\"22\" fill=\"#e1ddd5\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M506 178l17-8 17 8\" fill=\"#c9c3b8\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><rect x=\"512\" y=\"186\" width=\"8\" height=\"7\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M515 190L516.4 189H518.0L513.6 190Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"510.5\" y=\"193\" width=\"11\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><path d=\"M540 192H556\" stroke=\"url(#dCr)\" stroke-width=\"3\"/></g>"
    },
    {
     "id": "sondeo",
     "x": 60,
     "y": 50,
     "lx": 104,
     "ly": 74,
     "apl": "perforacion",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Lodos de perforación",
      "a": "Bentonita",
      "t": "En los sondeos de petróleo, gas, agua o geotermia se bombea un lodo de bentonita por el interior de la tubería. Enfría la broca, sube los detritos a la superficie, equilibra la presión del terreno y forma en la pared del pozo una película fina que evita pérdidas de fluido.",
      "s": "El lodo es tixotrópico: si se detiene el bombeo, se convierte en gel y mantiene los detritos en suspensión en lugar de dejarlos caer al fondo."
     },
     "en": {
      "n": "Drilling muds",
      "a": "Bentonite",
      "t": "In oil, gas, water and geothermal wells a bentonite mud is pumped down the drill pipe. It cools the bit, carries the cuttings to the surface, balances the formation pressure and forms a thin cake on the borehole wall that prevents fluid loss.",
      "s": "The mud is thixotropic: if pumping stops it turns into a gel and keeps the cuttings suspended instead of letting them fall to the bottom."
     },
     "dib": "<g filter=\"url(#renergiash)\"><ellipse cx=\"110\" cy=\"201\" rx=\"50\" ry=\"3\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><ellipse cx=\"193\" cy=\"201\" rx=\"40\" ry=\"2.5\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><rect x=\"106\" y=\"200\" width=\"8\" height=\"200\" fill=\"url(#renergiaa69d8d)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M110 200V396\" stroke=\"#555\" stroke-width=\"2\"/><path d=\"M110 240l-2-5h4z\" fill=\"url(#renergia3b3733)\"/><path d=\"M110 300l-2-5h4z\" fill=\"url(#renergia3b3733)\"/><path d=\"M110 360l-2-5h4z\" fill=\"url(#renergia3b3733)\"/><path d=\"M104 260l-2 5h4zM116 260l-2 5h4z\" fill=\"url(#renergia6f675b)\"/><path d=\"M104 330l-2 5h4zM116 330l-2 5h4z\" fill=\"url(#renergia6f675b)\"/><path d=\"M80 200L104 70H116L140 200\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M100.3 90H119.7\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M96.6 110H123.4\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M92.9 130H127.1\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M89.2 150H130.8\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M85.5 170H134.5\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M81.8 190H138.2\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M104.0 70L119.7 90\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M100.3 90L123.4 110\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M96.6 110L127.1 130\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M92.9 130L130.8 150\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M89.2 150L134.5 170\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M85.5 170L138.2 190\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><rect x=\"70\" y=\"196\" width=\"80\" height=\"6\" fill=\"url(#renergiac9ced2)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"100\" y=\"62\" width=\"20\" height=\"8\" fill=\"url(#renergiac9ced2)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"158\" y=\"186\" width=\"70\" height=\"14\" fill=\"url(#renergiaa69d8d)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"158\" y=\"186\" width=\"70\" height=\"14\" fill=\"url(#pwave)\"/><path d=\"M150 192H158\" stroke=\"#8d9398\" stroke-width=\"3\"/><path d=\"M110 70V196\" stroke=\"#4b4f53\" stroke-width=\"1\"/><rect x=\"104\" y=\"120\" width=\"12\" height=\"9\" rx=\"1\" fill=\"url(#dAmar)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><rect x=\"40\" y=\"176\" width=\"34\" height=\"22\" fill=\"#d9d2c4\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><rect x=\"40\" y=\"172\" width=\"34\" height=\"5\" fill=\"#a9a196\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><rect x=\"46\" y=\"182\" width=\"10\" height=\"8\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M49 187L51.5 185H53.5L48.0 187Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"44.5\" y=\"190\" width=\"13\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"61\" y=\"182\" width=\"7\" height=\"14\" fill=\"#8f877b\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><path d=\"M74 196L86 182\" stroke=\"#6f767c\" stroke-width=\"1.5\"/><path d=\"M76 194.0h3\" stroke=\"#6f767c\" stroke-width=\"1\"/><path d=\"M79 190.5h3\" stroke=\"#6f767c\" stroke-width=\"1\"/><path d=\"M82 187.0h3\" stroke=\"#6f767c\" stroke-width=\"1\"/><path d=\"M85 183.5h3\" stroke=\"#6f767c\" stroke-width=\"1\"/><rect x=\"160\" y=\"176\" width=\"22\" height=\"10\" rx=\"2\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><circle cx=\"166\" cy=\"186\" r=\"2\" fill=\"#555\"/><circle cx=\"177\" cy=\"186\" r=\"2\" fill=\"#555\"/><path d=\"M100 62h20\" stroke=\"#c94a3a\" stroke-width=\"2\"/><circle cx=\"110\" cy=\"58\" r=\"1.6\" fill=\"#e04a3a\"/><path d=\"M106 80L98 190\" stroke=\"#fff\" stroke-width=\"1.2\" stroke-linecap=\"round\" opacity=\"0.5\" filter=\"url(#dBl)\"/></g>"
    },
    {
     "id": "fcc",
     "x": 540,
     "y": 40,
     "lx": 500,
     "ly": 52,
     "apl": "catalisis",
     "m": [
      "caolinita"
     ],
     "es": {
      "n": "Catalizadores de refinería",
      "a": "Caolín calcinado (metacaolín) transformado en zeolita",
      "t": "El craqueo catalítico rompe las moléculas pesadas del petróleo para obtener gasolina y otros combustibles. Una parte importante de sus catalizadores se fabrica con microesferas de caolín calcinado, dentro de las cuales se hace crecer zeolita Y, el componente activo.",
      "s": "Estas microesferas, de unas decenas de micras, circulan como un fluido entre el reactor y el regenerador miles de veces."
     },
     "en": {
      "n": "Refinery catalysts",
      "a": "Calcined kaolin (metakaolin) converted into zeolite",
      "t": "Catalytic cracking breaks heavy petroleum molecules to obtain petrol and other fuels. A large share of its catalysts is made from calcined kaolin microspheres inside which zeolite Y, the active component, is grown.",
      "s": "These microspheres, a few tens of microns across, circulate like a fluid between the reactor and the regenerator thousands of times."
     },
     "dib": "<g filter=\"url(#renergiash)\"><ellipse cx=\"272\" cy=\"201\" rx=\"18\" ry=\"3\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><ellipse cx=\"350\" cy=\"201\" rx=\"30\" ry=\"3\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><ellipse cx=\"385\" cy=\"201\" rx=\"8\" ry=\"2\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><rect x=\"258\" y=\"72\" width=\"26\" height=\"128\" rx=\"8\" fill=\"url(#renergiac9ced2)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><line x1=\"258\" y1=\"92\" x2=\"284\" y2=\"92\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><line x1=\"258\" y1=\"108\" x2=\"284\" y2=\"108\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><line x1=\"258\" y1=\"124\" x2=\"284\" y2=\"124\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><line x1=\"258\" y1=\"140\" x2=\"284\" y2=\"140\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><line x1=\"258\" y1=\"156\" x2=\"284\" y2=\"156\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><line x1=\"258\" y1=\"172\" x2=\"284\" y2=\"172\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><line x1=\"258\" y1=\"188\" x2=\"284\" y2=\"188\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><rect x=\"300\" y=\"96\" width=\"18\" height=\"104\" rx=\"5\" fill=\"url(#renergiac9ced2)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"328\" y=\"118\" width=\"44\" height=\"82\" rx=\"10\" fill=\"url(#renergiac9ced2)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M318 110H340V118M318 180H328\" fill=\"none\" stroke=\"#8d9398\" stroke-width=\"4\"/><rect x=\"380\" y=\"60\" width=\"10\" height=\"140\" fill=\"url(#renergiab9b4ad)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M385 56q-4-10 4-16t2-14\" fill=\"none\" stroke=\"#9aa0a5\" stroke-width=\"1.4\"/><clipPath id=\"cFc\"><circle cx=\"450\" cy=\"95\" r=\"62\"/></clipPath><circle cx=\"450\" cy=\"95\" r=\"62\" fill=\"#fff\"/><g clip-path=\"url(#cFc)\"><rect x=\"380\" y=\"30\" width=\"140\" height=\"130\" fill=\"url(#renergiaf1efe9)\"/><circle cx=\"420\" cy=\"70\" r=\"20\" fill=\"url(#renergiae4ddcf)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.1\"/><path d=\"M412.0 63.0l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><path d=\"M426.0 60.0l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><path d=\"M420 74.0l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><path d=\"M429.0 72.0l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><path d=\"M413.0 75.0l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><circle cx=\"468\" cy=\"64\" r=\"16\" fill=\"url(#renergiae4ddcf)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.1\"/><path d=\"M461.6 57.8l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><path d=\"M472.8 55.4l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><path d=\"M468 66.6l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><path d=\"M475.2 65.0l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><path d=\"M462.4 67.4l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><circle cx=\"444\" cy=\"112\" r=\"22\" fill=\"url(#renergiae4ddcf)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.1\"/><path d=\"M435.2 104.6l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><path d=\"M450.6 101.3l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><path d=\"M444 116.7l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><path d=\"M453.9 114.5l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><path d=\"M436.3 117.8l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><circle cx=\"492\" cy=\"108\" r=\"15\" fill=\"url(#renergiae4ddcf)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.1\"/><path d=\"M486.0 102.0l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><path d=\"M496.5 99.75l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><path d=\"M492 110.25l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><path d=\"M498.75 108.75l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><path d=\"M486.75 111.0l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><circle cx=\"404\" cy=\"128\" r=\"13\" fill=\"url(#renergiae4ddcf)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.1\"/><path d=\"M398.8 122.4l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><path d=\"M407.9 120.45l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><path d=\"M404 129.55l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><path d=\"M409.85 128.25l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/><path d=\"M399.45 130.2l3 3-3 3-3-3z\" fill=\"url(#renergia7b8288)\"/></g><circle cx=\"450\" cy=\"95\" r=\"62\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.15\"/><circle cx=\"352\" cy=\"130\" r=\"8\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><line x1=\"352\" y1=\"130\" x2=\"392\" y2=\"110\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><path d=\"M256 110H286\" stroke=\"#7d848a\" stroke-width=\"1.6\"/><path d=\"M286 110v-6\" stroke=\"#7d848a\" stroke-width=\".8\"/><path d=\"M256 150H286\" stroke=\"#7d848a\" stroke-width=\"1.6\"/><path d=\"M286 150v-6\" stroke=\"#7d848a\" stroke-width=\".8\"/><path d=\"M287 100V196\" stroke=\"#7d848a\" stroke-width=\".8\"/><path d=\"M287 104h4\" stroke=\"#7d848a\" stroke-width=\".7\"/><path d=\"M287 110h4\" stroke=\"#7d848a\" stroke-width=\".7\"/><path d=\"M287 116h4\" stroke=\"#7d848a\" stroke-width=\".7\"/><path d=\"M287 122h4\" stroke=\"#7d848a\" stroke-width=\".7\"/><path d=\"M287 128h4\" stroke=\"#7d848a\" stroke-width=\".7\"/><path d=\"M287 134h4\" stroke=\"#7d848a\" stroke-width=\".7\"/><path d=\"M287 140h4\" stroke=\"#7d848a\" stroke-width=\".7\"/><path d=\"M287 146h4\" stroke=\"#7d848a\" stroke-width=\".7\"/><path d=\"M287 152h4\" stroke=\"#7d848a\" stroke-width=\".7\"/><path d=\"M287 158h4\" stroke=\"#7d848a\" stroke-width=\".7\"/><path d=\"M287 164h4\" stroke=\"#7d848a\" stroke-width=\".7\"/><path d=\"M287 170h4\" stroke=\"#7d848a\" stroke-width=\".7\"/><path d=\"M287 176h4\" stroke=\"#7d848a\" stroke-width=\".7\"/><path d=\"M287 182h4\" stroke=\"#7d848a\" stroke-width=\".7\"/><path d=\"M287 188h4\" stroke=\"#7d848a\" stroke-width=\".7\"/><path d=\"M287 194h4\" stroke=\"#7d848a\" stroke-width=\".7\"/><path d=\"M284 170H300M318 150H328M240 196H258\" stroke=\"url(#dCr)\" stroke-width=\"5\"/><path d=\"M230 196V180H258\" fill=\"none\" stroke=\"#a7aeb4\" stroke-width=\"3.5\"/><path d=\"M264 80L264 196\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\"0.5\" filter=\"url(#dBl)\"/><path d=\"M305 102L305 196\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\"0.5\" filter=\"url(#dBl)\"/><path d=\"M338 126L338 196\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\"0.45\" filter=\"url(#dBl)\"/><path d=\"M385 58q-5-9 0-14\" fill=\"none\" stroke=\"url(#dLlama)\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"262\" y=\"132\" width=\"3\" height=\"3\" fill=\"#ffd36b\"/><rect x=\"276\" y=\"168\" width=\"3\" height=\"3\" fill=\"#ffd36b\"/><rect x=\"332\" y=\"140\" width=\"3\" height=\"3\" fill=\"#ffd36b\"/><rect x=\"360\" y=\"162\" width=\"3\" height=\"3\" fill=\"#ffd36b\"/></g>"
    },
    {
     "id": "litio",
     "x": 660,
     "y": 150,
     "lx": 690,
     "ly": 204,
     "apl": "litio",
     "m": [
      "hectorita",
      "illita"
     ],
     "es": {
      "n": "Baterías de litio",
      "a": "Arcillas con litio (esmectitas e illitas)",
      "t": "Algunos depósitos de arcilla de origen volcánico concentran litio. Se investigan y desarrollan como nueva fuente de este metal, imprescindible para las baterías de móviles y coches eléctricos.",
      "s": "Uno de los mayores recursos de litio de Estados Unidos, en Nevada, está en arcillas depositadas dentro de una antigua caldera volcánica."
     },
     "en": {
      "n": "Lithium batteries",
      "a": "Lithium-bearing clays (smectites and illites)",
      "t": "Some clay deposits of volcanic origin concentrate lithium. They are being investigated and developed as a new source of this metal, which is essential for phone and electric-car batteries.",
      "s": "One of the largest lithium resources in the United States, in Nevada, lies in clays deposited inside an ancient volcanic caldera."
     },
     "dib": "<g filter=\"url(#renergiash)\"><ellipse cx=\"722\" cy=\"201\" rx=\"30\" ry=\"2.5\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><path d=\"M640 200L660 214H680L692 224H732L744 214H764L780 200Z\" fill=\"url(#renergiacbb79a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M660 214H764M680 224H744\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M640 200L660 214L680 214L692 224\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"700\" y=\"170\" width=\"44\" height=\"30\" fill=\"url(#renergiae2ddd4)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M700 170l22-12 22 12\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"706\" y=\"178\" width=\"10\" height=\"8\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M709 183L711.5 181H713.5L708.0 183Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"704.5\" y=\"186\" width=\"13\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"724\" y=\"178\" width=\"10\" height=\"8\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M727 183L729.5 181H731.5L726.0 183Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"722.5\" y=\"186\" width=\"13\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"716\" y=\"188\" width=\"8\" height=\"12\" fill=\"#9a8f80\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><path d=\"M696 214h22l4-6h-14z\" fill=\"url(#dAmar)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><circle cx=\"702\" cy=\"216\" r=\"3\" fill=\"url(#dGoma)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><circle cx=\"702\" cy=\"216\" r=\"1.6500000000000001\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M702 216L703.5 216.0\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M702 216L702.8 217.3\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M702 216L701.2 217.3\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M702 216L700.5 216.0\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M702 216L701.2 214.7\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M702 216L702.8 214.7\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><circle cx=\"702\" cy=\"216\" r=\"0.44999999999999996\" fill=\"#5d646a\"/><circle cx=\"714\" cy=\"216\" r=\"3\" fill=\"url(#dGoma)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><circle cx=\"714\" cy=\"216\" r=\"1.6500000000000001\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M714 216L715.5 216.0\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M714 216L714.8 217.3\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M714 216L713.2 217.3\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M714 216L712.5 216.0\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M714 216L713.2 214.7\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M714 216L714.8 214.7\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><circle cx=\"714\" cy=\"216\" r=\"0.44999999999999996\" fill=\"#5d646a\"/><path d=\"M744 196L776 178\" stroke=\"#6f767c\" stroke-width=\"3\"/><path d=\"M744 196L776 178\" stroke=\"#c9b48e\" stroke-width=\"1.4\" stroke-dasharray=\"3 2\"/><path d=\"M770 180l10 8\" stroke=\"#6f767c\" stroke-width=\"1.5\"/><path d=\"M772 196q8-12 20 0Z\" fill=\"#d8c9ad\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/></g>"
    }
   ],
   "cifras": [
    {
     "v": "≈ 1 Mt",
     "es": "Toneladas de CO₂ que se inyectan cada año en Sleipner (mar del Norte) desde 1996, bajo una capa de arcillas que hace de tapa.",
     "en": "Tonnes of CO₂ injected every year at Sleipner (North Sea) since 1996, beneath a clay layer that acts as a lid.",
     "en_v": "About 1 Mt"
    },
    {
     "v": "≈ 1000 m",
     "es": "Profundidad bajo el fondo marino a la que se guarda el CO₂ de Sleipner.",
     "en": "Depth below the sea floor at which the Sleipner CO₂ is stored.",
     "en_v": "≈ 1,000 m"
    },
    {
     "v": "≈ 70 µm",
     "es": "Tamaño medio de las microesferas de catalizador de refinería hechas con caolín.",
     "en": "Average size of the refinery catalyst microspheres made from kaolin."
    },
    {
     "v": "Miles",
     "es": "Veces que cada microesfera de catalizador circula entre el reactor y el regenerador de una refinería.",
     "en": "Times each catalyst microsphere circulates between a refinery's reactor and regenerator.",
     "en_v": "Thousands"
    },
    {
     "v": "80–120",
     "es": "Miliequivalentes de cationes por 100 g que puede intercambiar la montmorillonita; la caolinita, solo 3–15.",
     "en": "Milliequivalents of cations per 100 g that montmorillonite can exchange; kaolinite only 3–15.",
     "m": "montmorillonita"
    },
    {
     "v": "60–120 °C",
     "es": "Temperatura a la que la esmectita enterrada se transforma en illita: una pista para buscar petróleo.",
     "en": "Temperature at which buried smectite turns into illite: a clue in the search for oil.",
     "m": "illita"
    }
   ]
  },
  {
   "id": "industria",
   "es": "Industria",
   "en": "Industry",
   "icono": "<path d=\"M6 56V30l12 8V30l12 8V30l12 8V14h12v42z\"/><path d=\"M14 48h6M28 48h6M42 48h6\"/>",
   "fondo": "<defs><linearGradient id=\"rindustriad9cbb2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e4d9c4\"/><stop offset=\".55\" stop-color=\"#d9cbb2\"/><stop offset=\"1\" stop-color=\"#b4a792\"/></linearGradient><linearGradient id=\"rindustriae2763a\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ea9c6e\"/><stop offset=\".55\" stop-color=\"#e2763a\"/><stop offset=\"1\" stop-color=\"#bb6332\"/></linearGradient><linearGradient id=\"rindustria7b7f83\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a0a2a3\"/><stop offset=\".55\" stop-color=\"#7b7f83\"/><stop offset=\"1\" stop-color=\"#686a6c\"/></linearGradient><linearGradient id=\"rindustriaf3ede2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f6f1e7\"/><stop offset=\".55\" stop-color=\"#f3ede2\"/><stop offset=\"1\" stop-color=\"#c8c2b8\"/></linearGradient><linearGradient id=\"rindustriae9dcc3\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#efe5d1\"/><stop offset=\".55\" stop-color=\"#e9dcc3\"/><stop offset=\"1\" stop-color=\"#c0b49f\"/></linearGradient><linearGradient id=\"rindustriab9b4ad\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#cdc8c1\"/><stop offset=\".55\" stop-color=\"#b9b4ad\"/><stop offset=\"1\" stop-color=\"#9a948e\"/></linearGradient><linearGradient id=\"rindustria8d8780\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ada8a0\"/><stop offset=\".55\" stop-color=\"#8d8780\"/><stop offset=\"1\" stop-color=\"#77706a\"/></linearGradient><linearGradient id=\"rindustria3f3a36\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#75706b\"/><stop offset=\".55\" stop-color=\"#3f3a36\"/><stop offset=\"1\" stop-color=\"#38332e\"/></linearGradient><linearGradient id=\"rindustria46403b\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7a756f\"/><stop offset=\".55\" stop-color=\"#46403b\"/><stop offset=\"1\" stop-color=\"#3e3832\"/></linearGradient><linearGradient id=\"rindustria7b746d\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a09a93\"/><stop offset=\".55\" stop-color=\"#7b746d\"/><stop offset=\"1\" stop-color=\"#68615a\"/></linearGradient><linearGradient id=\"rindustriaf1eee9\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f5f2ec\"/><stop offset=\".55\" stop-color=\"#f1eee9\"/><stop offset=\"1\" stop-color=\"#c7c3be\"/></linearGradient><linearGradient id=\"rindustria5b5550\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#89847e\"/><stop offset=\".55\" stop-color=\"#5b5550\"/><stop offset=\"1\" stop-color=\"#4f4843\"/></linearGradient><linearGradient id=\"rindustriad9b08c\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e4c5a9\"/><stop offset=\".55\" stop-color=\"#d9b08c\"/><stop offset=\"1\" stop-color=\"#b49173\"/></linearGradient><linearGradient id=\"rindustriafbe2b8\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fce9c9\"/><stop offset=\".55\" stop-color=\"#fbe2b8\"/><stop offset=\"1\" stop-color=\"#cfb996\"/></linearGradient><linearGradient id=\"rindustriae99a4a\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#efb57a\"/><stop offset=\".55\" stop-color=\"#e99a4a\"/><stop offset=\"1\" stop-color=\"#c0803e\"/></linearGradient><linearGradient id=\"rindustriaf6c561\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f9d48a\"/><stop offset=\".55\" stop-color=\"#f6c561\"/><stop offset=\"1\" stop-color=\"#cba251\"/></linearGradient><linearGradient id=\"rindustriac9ced2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d8dbdc\"/><stop offset=\".55\" stop-color=\"#c9ced2\"/><stop offset=\"1\" stop-color=\"#a7a9ab\"/></linearGradient><linearGradient id=\"rindustriae9e6df\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#efece5\"/><stop offset=\".55\" stop-color=\"#e9e6df\"/><stop offset=\"1\" stop-color=\"#c0bcb6\"/></linearGradient><linearGradient id=\"rindustriad9d5cc\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e4e0d7\"/><stop offset=\".55\" stop-color=\"#d9d5cc\"/><stop offset=\"1\" stop-color=\"#b4afa6\"/></linearGradient><linearGradient id=\"rindustriafbfaf7\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fcfbf6\"/><stop offset=\".55\" stop-color=\"#fbfaf7\"/><stop offset=\"1\" stop-color=\"#cfccc9\"/></linearGradient><linearGradient id=\"rindustria3d3a37\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#73706c\"/><stop offset=\".55\" stop-color=\"#3d3a37\"/><stop offset=\"1\" stop-color=\"#37332f\"/></linearGradient><linearGradient id=\"rindustriaf4f2ee\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f7f5f0\"/><stop offset=\".55\" stop-color=\"#f4f2ee\"/><stop offset=\"1\" stop-color=\"#c9c6c2\"/></linearGradient><linearGradient id=\"rindustria5f6a72\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8c9396\"/><stop offset=\".55\" stop-color=\"#5f6a72\"/><stop offset=\"1\" stop-color=\"#52595e\"/></linearGradient><linearGradient id=\"rindustriae9e6e1\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#efece6\"/><stop offset=\".55\" stop-color=\"#e9e6e1\"/><stop offset=\"1\" stop-color=\"#c0bcb7\"/></linearGradient><linearGradient id=\"rindustria9aa0a5\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b6babb\"/><stop offset=\".55\" stop-color=\"#9aa0a5\"/><stop offset=\"1\" stop-color=\"#818487\"/></linearGradient><linearGradient id=\"rindustriacfd8de\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#dce2e4\"/><stop offset=\".55\" stop-color=\"#cfd8de\"/><stop offset=\"1\" stop-color=\"#acb1b5\"/></linearGradient><linearGradient id=\"rindustriae6ddd0\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ede6da\"/><stop offset=\".55\" stop-color=\"#e6ddd0\"/><stop offset=\"1\" stop-color=\"#beb5aa\"/></linearGradient><linearGradient id=\"rindustriaf6f4f0\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f9f6f1\"/><stop offset=\".55\" stop-color=\"#f6f4f0\"/><stop offset=\"1\" stop-color=\"#cbc8c3\"/></linearGradient><linearGradient id=\"rindustria5f86a8\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8ca7bd\"/><stop offset=\".55\" stop-color=\"#5f86a8\"/><stop offset=\"1\" stop-color=\"#52708a\"/></linearGradient><linearGradient id=\"rindustriaf6f1e8\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f9f4eb\"/><stop offset=\".55\" stop-color=\"#f6f1e8\"/><stop offset=\"1\" stop-color=\"#cbc5bd\"/></linearGradient><linearGradient id=\"rindustriab84a3a\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#cc7c6e\"/><stop offset=\".55\" stop-color=\"#b84a3a\"/><stop offset=\"1\" stop-color=\"#994032\"/></linearGradient><filter id=\"rindustriash\" x=\"-10%\" y=\"-10%\" width=\"125%\" height=\"130%\"><feDropShadow dx=\"1.6\" dy=\"2.2\" stdDeviation=\"1.8\" flood-color=\"#2a1f15\" flood-opacity=\".22\"/></filter><radialGradient id=\"rindustrialuz\" cx=\".2\" cy=\".1\" r=\".9\"><stop offset=\"0\" stop-color=\"rgba(255,250,235,.28)\"/><stop offset=\"1\" stop-color=\"rgba(255,250,235,0)\"/></radialGradient></defs><defs><linearGradient id=\"dCr\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#8e959b\"/><stop offset=\"0.3\" stop-color=\"#f4f6f7\"/><stop offset=\"0.55\" stop-color=\"#b7bec4\"/><stop offset=\"1\" stop-color=\"#6f767c\"/></linearGradient><linearGradient id=\"dCrV\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f4f6f7\"/><stop offset=\"1\" stop-color=\"#8e959b\"/></linearGradient><linearGradient id=\"dVid\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c9dbe3\"/><stop offset=\"0.35\" stop-color=\"#f4f9fb\"/><stop offset=\"0.6\" stop-color=\"#d7e5ea\"/><stop offset=\"1\" stop-color=\"#a9c0c9\"/></linearGradient><linearGradient id=\"dGoma\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#5a5550\"/><stop offset=\"0.4\" stop-color=\"#2e2b28\"/><stop offset=\"1\" stop-color=\"#1d1b19\"/></linearGradient><linearGradient id=\"dAmar\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e9b949\"/><stop offset=\"0.4\" stop-color=\"#f7d77a\"/><stop offset=\"1\" stop-color=\"#b88a25\"/></linearGradient><linearGradient id=\"dRojo\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c2464a\"/><stop offset=\"1\" stop-color=\"#6e1c20\"/></linearGradient><linearGradient id=\"dVerde\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#86a272\"/><stop offset=\"1\" stop-color=\"#4f6a41\"/></linearGradient><linearGradient id=\"dHierba\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#93ad78\"/><stop offset=\"1\" stop-color=\"#6c8757\"/></linearGradient><linearGradient id=\"dMadera\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a98763\"/><stop offset=\"1\" stop-color=\"#7a5a3e\"/></linearGradient><linearGradient id=\"dBlanco\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#dcdad3\"/></linearGradient><linearGradient id=\"dLlama\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff2b0\"/><stop offset=\"0.5\" stop-color=\"#f6a33a\"/><stop offset=\"1\" stop-color=\"#d1491f\"/></linearGradient><linearGradient id=\"dAzul\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7aa6c9\"/><stop offset=\"1\" stop-color=\"#355f86\"/></linearGradient><linearGradient id=\"dEsp\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#10131c\"/><stop offset=\"1\" stop-color=\"#2a2f3d\"/></linearGradient><filter id=\"dBl\"><feGaussianBlur stdDeviation=\"1.2\"/></filter><filter id=\"dBl3\" x=\"-40%\" y=\"-40%\" width=\"180%\" height=\"180%\"><feGaussianBlur stdDeviation=\"3\"/></filter></defs><rect width=\"800\" height=\"460\" fill=\"#f6f4f0\"/><rect x=\"10.0\" y=\"10.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect x=\"273.3\" y=\"10.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect x=\"536.7\" y=\"10.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect x=\"10.0\" y=\"235.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect x=\"273.3\" y=\"235.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect x=\"536.7\" y=\"235.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect width=\"800\" height=\"460\" fill=\"url(#rindustrialuz)\" pointer-events=\"none\"/>",
   "items": [
    {
     "id": "fundicion",
     "x": 32,
     "y": 32,
     "lx": 49.5,
     "ly": 112.6,
     "apl": "fundicion",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Moldes de fundición",
      "a": "Bentonita",
      "t": "La mayoría de las piezas de hierro y acero, como los bloques de motor, se cuelan en moldes de arena aglomerada con bentonita (arena verde). La arcilla recubre los granos y los une; el molde aguanta el metal fundido y después se deshace para sacar la pieza. La arena se recicla.",
      "s": "Una arena de moldeo lleva en torno al 8–10 % de bentonita."
     },
     "en": {
      "n": "Foundry moulds",
      "a": "Bentonite",
      "t": "Most iron and steel castings, such as engine blocks, are poured into moulds of sand bonded with bentonite (green sand). The clay coats the grains and binds them; the mould withstands the molten metal and then breaks up to release the casting. The sand is recycled.",
      "s": "A moulding sand contains about 8–10 % bentonite."
     },
     "dib": "<g filter=\"url(#rindustriash)\"><g transform=\"translate(3.42 40.18) scale(0.6580)\"><path d=\"M40.0 100.0H260.0V210.0H40.0Z\" fill=\"url(#rindustriad9cbb2)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M40.0 100.0H260.0V210.0H40.0Z\" fill=\"url(#pdot)\"/><path d=\"M40.0 155.0H260.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.15\"/><path d=\"M90.0 140.0H210.0V170.0H90.0Z\" fill=\"url(#rindustriae2763a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M130.0 100.0V140.0H142.0V100.0Z\" fill=\"url(#rindustriae2763a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M100.0 50.0L160.0 40.0L166.0 70.0L110.0 78.0Z\" fill=\"url(#rindustria7b7f83)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M140.0 74.0Q138.0 88.0 136.0 102.0\" fill=\"none\" stroke=\"#e2763a\" stroke-width=\"5\"/><clipPath id=\"cSa\"><circle cx=\"325.0\" cy=\"115.0\" r=\"56\"/></clipPath><circle cx=\"325.0\" cy=\"115.0\" r=\"56\" fill=\"#fff\"/><g clip-path=\"url(#cSa)\"><rect x=\"260.0\" y=\"50.0\" width=\"130\" height=\"130\" fill=\"url(#rindustriaf3ede2)\"/><circle cx=\"286.0\" cy=\"80.0\" r=\"15\" fill=\"url(#rindustriae9dcc3)\" stroke=\"#6f6658\" stroke-width=\"3.2\"/><circle cx=\"286.0\" cy=\"80.0\" r=\"15\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"322.0\" cy=\"76.0\" r=\"15\" fill=\"url(#rindustriae9dcc3)\" stroke=\"#6f6658\" stroke-width=\"3.2\"/><circle cx=\"322.0\" cy=\"76.0\" r=\"15\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"358.0\" cy=\"86.0\" r=\"15\" fill=\"url(#rindustriae9dcc3)\" stroke=\"#6f6658\" stroke-width=\"3.2\"/><circle cx=\"358.0\" cy=\"86.0\" r=\"15\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"300.0\" cy=\"114.0\" r=\"15\" fill=\"url(#rindustriae9dcc3)\" stroke=\"#6f6658\" stroke-width=\"3.2\"/><circle cx=\"300.0\" cy=\"114.0\" r=\"15\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"336.0\" cy=\"114.0\" r=\"15\" fill=\"url(#rindustriae9dcc3)\" stroke=\"#6f6658\" stroke-width=\"3.2\"/><circle cx=\"336.0\" cy=\"114.0\" r=\"15\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"314.0\" cy=\"150.0\" r=\"15\" fill=\"url(#rindustriae9dcc3)\" stroke=\"#6f6658\" stroke-width=\"3.2\"/><circle cx=\"314.0\" cy=\"150.0\" r=\"15\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"350.0\" cy=\"146.0\" r=\"15\" fill=\"url(#rindustriae9dcc3)\" stroke=\"#6f6658\" stroke-width=\"3.2\"/><circle cx=\"350.0\" cy=\"146.0\" r=\"15\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"282.0\" cy=\"148.0\" r=\"15\" fill=\"url(#rindustriae9dcc3)\" stroke=\"#6f6658\" stroke-width=\"3.2\"/><circle cx=\"282.0\" cy=\"148.0\" r=\"15\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/></g><circle cx=\"325.0\" cy=\"115.0\" r=\"56\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.15\"/><circle cx=\"230.0\" cy=\"190.0\" r=\"8\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><line x1=\"230.0\" y1=\"190.0\" x2=\"270.0\" y2=\"140.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><path d=\"M96 48L164 38\" stroke=\"url(#dCr)\" stroke-width=\"2\"/><path d=\"M130 40V18\" stroke=\"#5d646a\" stroke-width=\"2\"/><path d=\"M136 88q-6 6 -2 14\" stroke=\"url(#dLlama)\" stroke-width=\"3\" fill=\"none\"/><ellipse cx=\"136\" cy=\"100\" rx=\"8\" ry=\"3\" fill=\"#ffcf6b\" opacity=\".8\" filter=\"url(#dBl)\"/><rect x=\"90\" y=\"140\" width=\"120\" height=\"6\" fill=\"#ffd27a\" opacity=\".6\"/></g></g>"
    },
    {
     "id": "pelets",
     "x": 295.3,
     "y": 32,
     "lx": 312.8,
     "ly": 115.2,
     "apl": "pelets",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Peletización del mineral de hierro",
      "a": "Bentonita",
      "t": "El mineral de hierro molido se convierte en bolitas (pélets) para alimentar los altos hornos. Un poco de bentonita, en torno al 0,5–1 %, hace de aglomerante: da resistencia a los pélets húmedos para que no se rompan antes de cocerse.",
      "s": "Es uno de los usos industriales de la bentonita que más toneladas consume en el mundo."
     },
     "en": {
      "n": "Iron ore pelletising",
      "a": "Bentonite",
      "t": "Ground iron ore is made into small balls (pellets) to feed blast furnaces. A little bentonite, about 0.5–1 %, acts as a binder: it gives the wet pellets strength so they do not break before firing.",
      "s": "It is one of the industrial uses of bentonite that consumes the most tonnes worldwide."
     },
     "dib": "<g filter=\"url(#rindustriash)\"><g transform=\"translate(6.84 40.18) scale(0.6580)\"><ellipse cx=\"525.0\" cy=\"130.0\" rx=\"90\" ry=\"40\" fill=\"url(#rindustriab9b4ad)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\" transform=\"rotate(-25 525.0 130.0)\"/><ellipse cx=\"525.0\" cy=\"130.0\" rx=\"80\" ry=\"33\" fill=\"url(#rindustria8d8780)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\" transform=\"rotate(-25 525.0 130.0)\"/><circle cx=\"489.0\" cy=\"150.0\" r=\"6\" fill=\"url(#rindustria3f3a36)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"503.0\" cy=\"142.0\" r=\"7\" fill=\"url(#rindustria3f3a36)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"517.0\" cy=\"150.0\" r=\"6\" fill=\"url(#rindustria3f3a36)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"533.0\" cy=\"134.0\" r=\"7\" fill=\"url(#rindustria3f3a36)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"505.0\" cy=\"160.0\" r=\"5\" fill=\"url(#rindustria3f3a36)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"545.0\" cy=\"128.0\" r=\"6\" fill=\"url(#rindustria3f3a36)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"521.0\" cy=\"138.0\" r=\"5\" fill=\"url(#rindustria3f3a36)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M525.0 180.0V210.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"3\"/><circle cx=\"665.0\" cy=\"200.0\" r=\"9\" fill=\"url(#rindustria46403b)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"662.0\" cy=\"197.0\" r=\"2\" fill=\"url(#rindustria7b746d)\"/><circle cx=\"683.0\" cy=\"200.0\" r=\"9\" fill=\"url(#rindustria46403b)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"680.0\" cy=\"197.0\" r=\"2\" fill=\"url(#rindustria7b746d)\"/><circle cx=\"701.0\" cy=\"200.0\" r=\"9\" fill=\"url(#rindustria46403b)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"698.0\" cy=\"197.0\" r=\"2\" fill=\"url(#rindustria7b746d)\"/><circle cx=\"719.0\" cy=\"200.0\" r=\"9\" fill=\"url(#rindustria46403b)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"716.0\" cy=\"197.0\" r=\"2\" fill=\"url(#rindustria7b746d)\"/><circle cx=\"737.0\" cy=\"200.0\" r=\"9\" fill=\"url(#rindustria46403b)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"734.0\" cy=\"197.0\" r=\"2\" fill=\"url(#rindustria7b746d)\"/><circle cx=\"674.0\" cy=\"185.0\" r=\"9\" fill=\"url(#rindustria46403b)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"671.0\" cy=\"182.0\" r=\"2\" fill=\"url(#rindustria7b746d)\"/><circle cx=\"692.0\" cy=\"185.0\" r=\"9\" fill=\"url(#rindustria46403b)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"689.0\" cy=\"182.0\" r=\"2\" fill=\"url(#rindustria7b746d)\"/><circle cx=\"710.0\" cy=\"185.0\" r=\"9\" fill=\"url(#rindustria46403b)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"707.0\" cy=\"182.0\" r=\"2\" fill=\"url(#rindustria7b746d)\"/><circle cx=\"728.0\" cy=\"185.0\" r=\"9\" fill=\"url(#rindustria46403b)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"725.0\" cy=\"182.0\" r=\"2\" fill=\"url(#rindustria7b746d)\"/><circle cx=\"683.0\" cy=\"170.0\" r=\"9\" fill=\"url(#rindustria46403b)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"680.0\" cy=\"167.0\" r=\"2\" fill=\"url(#rindustria7b746d)\"/><circle cx=\"701.0\" cy=\"170.0\" r=\"9\" fill=\"url(#rindustria46403b)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"698.0\" cy=\"167.0\" r=\"2\" fill=\"url(#rindustria7b746d)\"/><circle cx=\"719.0\" cy=\"170.0\" r=\"9\" fill=\"url(#rindustria46403b)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"716.0\" cy=\"167.0\" r=\"2\" fill=\"url(#rindustria7b746d)\"/><circle cx=\"692.0\" cy=\"155.0\" r=\"9\" fill=\"url(#rindustria46403b)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"689.0\" cy=\"152.0\" r=\"2\" fill=\"url(#rindustria7b746d)\"/><circle cx=\"710.0\" cy=\"155.0\" r=\"9\" fill=\"url(#rindustria46403b)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"707.0\" cy=\"152.0\" r=\"2\" fill=\"url(#rindustria7b746d)\"/><clipPath id=\"cPe\"><circle cx=\"710.0\" cy=\"75.0\" r=\"48\"/></clipPath><circle cx=\"710.0\" cy=\"75.0\" r=\"48\" fill=\"#fff\"/><g clip-path=\"url(#cPe)\"><rect x=\"655.0\" y=\"20.0\" width=\"110\" height=\"110\" fill=\"url(#rindustriaf1eee9)\"/><circle cx=\"710.0\" cy=\"75.0\" r=\"42\" fill=\"url(#rindustria5b5550)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"695.0\" cy=\"60.0\" r=\"7\" fill=\"url(#rindustria3f3a36)\"/><circle cx=\"723.0\" cy=\"62.0\" r=\"7\" fill=\"url(#rindustria3f3a36)\"/><circle cx=\"705.0\" cy=\"86.0\" r=\"7\" fill=\"url(#rindustria3f3a36)\"/><circle cx=\"729.0\" cy=\"90.0\" r=\"7\" fill=\"url(#rindustria3f3a36)\"/><circle cx=\"689.0\" cy=\"84.0\" r=\"7\" fill=\"url(#rindustria3f3a36)\"/><line x1=\"700.2\" y1=\"50.7\" x2=\"703.2\" y2=\"61.6\" stroke=\"#c9b894\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"708.7\" y1=\"90.9\" x2=\"722.2\" y2=\"85.7\" stroke=\"#c9b894\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"719.1\" y1=\"76.4\" x2=\"733.3\" y2=\"84.3\" stroke=\"#c9b894\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"731.2\" y1=\"75.8\" x2=\"736.3\" y2=\"65.7\" stroke=\"#c9b894\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"718.5\" y1=\"48.9\" x2=\"732.7\" y2=\"54.5\" stroke=\"#c9b894\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"677.1\" y1=\"90.2\" x2=\"681.2\" y2=\"99.6\" stroke=\"#c9b894\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"728.0\" y1=\"49.8\" x2=\"739.8\" y2=\"60.4\" stroke=\"#c9b894\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"682.3\" y1=\"81.6\" x2=\"685.2\" y2=\"92.2\" stroke=\"#c9b894\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"718.8\" y1=\"111.4\" x2=\"727.6\" y2=\"105.8\" stroke=\"#c9b894\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"716.4\" y1=\"77.2\" x2=\"720.4\" y2=\"88.0\" stroke=\"#c9b894\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"729.4\" y1=\"58.3\" x2=\"739.1\" y2=\"63.9\" stroke=\"#c9b894\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"696.9\" y1=\"88.7\" x2=\"710.1\" y2=\"84.2\" stroke=\"#c9b894\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"671.4\" y1=\"45.0\" x2=\"681.7\" y2=\"53.9\" stroke=\"#c9b894\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"702.2\" y1=\"85.5\" x2=\"707.4\" y2=\"98.8\" stroke=\"#c9b894\" stroke-width=\"2\" stroke-linecap=\"round\"/></g><circle cx=\"710.0\" cy=\"75.0\" r=\"48\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.15\"/><circle cx=\"701.0\" cy=\"170.0\" r=\"8\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><line x1=\"701.0\" y1=\"170.0\" x2=\"705.0\" y2=\"123.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><path d=\"M465 100q40-24 120 -10\" stroke=\"#fff\" stroke-width=\"2.4\" opacity=\".4\" fill=\"none\" filter=\"url(#dBl)\"/><ellipse cx=\"701\" cy=\"208\" rx=\"44\" ry=\"3\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/></g></g>"
    },
    {
     "id": "refractarios",
     "x": 558.7,
     "y": 32,
     "lx": 574.8,
     "ly": 106,
     "apl": "refractarios",
     "m": [
      "caolinita"
     ],
     "es": {
      "n": "Refractarios para hornos",
      "a": "Caolín y arcillas refractarias (chamota)",
      "t": "Los hornos de la siderurgia, el vidrio y el cemento se revisten de ladrillos refractarios que aguantan temperaturas de más de 1400 °C sin fundirse ni deformarse. Muchos se fabrican con caolín y arcillas refractarias ricas en alúmina, cocidas previamente (chamota).",
      "s": "Al cocerse, la caolinita forma mullita, un mineral muy resistente al calor y a los cambios bruscos de temperatura."
     },
     "en": {
      "n": "Furnace refractories",
      "a": "Kaolin and fireclays (chamotte)",
      "t": "Furnaces for steel, glass and cement are lined with refractory bricks that withstand temperatures above 1400 °C without melting or deforming. Many are made from kaolin and alumina-rich fireclays, pre-fired (chamotte).",
      "s": "On firing, kaolinite forms mullite, a mineral highly resistant to heat and thermal shock."
     },
     "dib": "<g filter=\"url(#rindustriash)\"><g transform=\"translate(530.09 -107.87) scale(0.6580)\"><path d=\"M50.0 435.0V295.0Q50.0 265.0 80.0 265.0H240.0Q270.0 265.0 270.0 295.0V435.0Z\" fill=\"url(#rindustria7b7f83)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M62.0 435.0V299.0Q62.0 277.0 84.0 277.0H236.0Q258.0 277.0 258.0 299.0V435.0Z\" fill=\"url(#rindustriad9b08c)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M62.0 435.0V299.0Q62.0 277.0 84.0 277.0H236.0Q258.0 277.0 258.0 299.0V435.0Z\" fill=\"url(#pbrick2)\"/><path d=\"M86.0 435.0V313.0Q86.0 301.0 98.0 301.0H222.0Q234.0 301.0 234.0 313.0V435.0Z\" fill=\"url(#rindustriafbe2b8)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M120.0 435.0Q110.0 395.0 140.0 365.0Q136.0 395.0 160.0 405.0Q170.0 355.0 196.0 345.0Q186.0 385.0 206.0 435.0Z\" fill=\"url(#rindustriae99a4a)\"/><path d=\"M150.0 435.0Q148.0 411.0 166.0 395.0Q170.0 419.0 186.0 435.0Z\" fill=\"url(#rindustriaf6c561)\"/><ellipse cx=\"160\" cy=\"385\" rx=\"70\" ry=\"50\" fill=\"#ffd27a\" opacity=\".35\" filter=\"url(#dBl3)\"/><path d=\"M56 305L56 431\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\"0.4\" filter=\"url(#dBl)\"/></g></g>"
    },
    {
     "id": "pinturas",
     "x": 32,
     "y": 257,
     "lx": 54,
     "ly": 331,
     "apl": "cargas",
     "m": [
      "caolinita",
      "palygorskita",
      "sepiolita",
      "montmorillonita"
     ],
     "es": {
      "n": "Pinturas",
      "a": "Caolín, palygorskita, sepiolita y bentonita",
      "t": "Las pinturas al agua llevan una proporción importante de caolín: aporta blancura y opacidad y permite usar menos pigmento de titanio, que es más caro. Las arcillas fibrosas y las bentonitas modificadas forman una red que espesa la pintura para que no gotee y evitan que los pigmentos se depositen en el fondo del bote.",
      "s": "El caolín calcinado actúa como «extensor»: las burbujas de aire entre sus partículas dispersan la luz y aumentan el poder cubriente."
     },
     "en": {
      "n": "Paints",
      "a": "Kaolin, palygorskite, sepiolite and bentonite",
      "t": "Water-based paints contain a large share of kaolin: it adds whiteness and opacity and allows less of the more expensive titanium pigment to be used. Fibrous clays and modified bentonites form a network that thickens the paint so it does not drip and stops pigments settling at the bottom of the tin.",
      "s": "Calcined kaolin acts as an \"extender\": the air voids between its particles scatter light and increase hiding power."
     },
     "dib": "<g filter=\"url(#rindustriash)\"><ellipse cx=\"85.0\" cy=\"417\" rx=\"50\" ry=\"3\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><rect x=\"40.0\" y=\"325.0\" width=\"90\" height=\"90\" fill=\"url(#rindustriac9ced2)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><ellipse cx=\"85.0\" cy=\"325.0\" rx=\"45\" ry=\"9\" fill=\"url(#rindustriae9e6df)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M40.0 339.0h90\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M70.0 327.0q4 30 0 44\" stroke=\"#e9e6df\" stroke-width=\"6\" fill=\"none\"/><path d=\"M110.0 275.0L150.0 335.0\" stroke=\"#8a6a52\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"140.0\" y=\"331.0\" width=\"22\" height=\"20\" fill=\"url(#rindustriad9d5cc)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\" transform=\"rotate(-34 151.0 341.0)\"/><clipPath id=\"cPi\"><circle cx=\"206.0\" cy=\"330.0\" r=\"46\"/></clipPath><circle cx=\"206.0\" cy=\"330.0\" r=\"46\" fill=\"#fff\"/><g clip-path=\"url(#cPi)\"><rect x=\"150.0\" y=\"275.0\" width=\"110\" height=\"110\" fill=\"url(#rindustriafbfaf7)\"/><line x1=\"176.4\" y1=\"328.9\" x2=\"187.4\" y2=\"331.5\" stroke=\"#c9c4ba\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"172.1\" y1=\"335.3\" x2=\"189.5\" y2=\"334.1\" stroke=\"#c9c4ba\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"239.9\" y1=\"350.2\" x2=\"254.3\" y2=\"351.5\" stroke=\"#c9c4ba\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"203.8\" y1=\"318.0\" x2=\"221.7\" y2=\"316.8\" stroke=\"#c9c4ba\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"243.5\" y1=\"362.6\" x2=\"253.6\" y2=\"360.9\" stroke=\"#c9c4ba\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"197.3\" y1=\"357.9\" x2=\"208.7\" y2=\"358.8\" stroke=\"#c9c4ba\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"184.5\" y1=\"354.1\" x2=\"201.6\" y2=\"357.3\" stroke=\"#c9c4ba\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"170.8\" y1=\"351.9\" x2=\"184.0\" y2=\"355.0\" stroke=\"#c9c4ba\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"193.6\" y1=\"364.6\" x2=\"211.0\" y2=\"368.6\" stroke=\"#c9c4ba\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"227.2\" y1=\"360.4\" x2=\"241.5\" y2=\"357.1\" stroke=\"#c9c4ba\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"243.7\" y1=\"327.0\" x2=\"253.8\" y2=\"326.5\" stroke=\"#c9c4ba\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"188.8\" y1=\"305.4\" x2=\"205.9\" y2=\"300.7\" stroke=\"#c9c4ba\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"235.7\" y1=\"335.0\" x2=\"247.1\" y2=\"333.9\" stroke=\"#c9c4ba\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"192.5\" y1=\"294.7\" x2=\"208.5\" y2=\"296.4\" stroke=\"#c9c4ba\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"240.7\" y1=\"356.9\" x2=\"256.1\" y2=\"362.5\" stroke=\"#c9c4ba\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"236.7\" y1=\"342.8\" x2=\"251.0\" y2=\"343.1\" stroke=\"#c9c4ba\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M160.0 285.0q8 40 -4 90\" fill=\"none\" stroke=\"#8a7a64\" stroke-width=\".95\"/><path d=\"M174.0 285.0q8 40 -4 90\" fill=\"none\" stroke=\"#8a7a64\" stroke-width=\".95\"/><path d=\"M188.0 285.0q8 40 -4 90\" fill=\"none\" stroke=\"#8a7a64\" stroke-width=\".95\"/><path d=\"M202.0 285.0q8 40 -4 90\" fill=\"none\" stroke=\"#8a7a64\" stroke-width=\".95\"/><path d=\"M216.0 285.0q8 40 -4 90\" fill=\"none\" stroke=\"#8a7a64\" stroke-width=\".95\"/><path d=\"M230.0 285.0q8 40 -4 90\" fill=\"none\" stroke=\"#8a7a64\" stroke-width=\".95\"/><path d=\"M244.0 285.0q8 40 -4 90\" fill=\"none\" stroke=\"#8a7a64\" stroke-width=\".95\"/></g><circle cx=\"206.0\" cy=\"330.0\" r=\"46\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.15\"/><rect x=\"44.0\" y=\"355\" width=\"82\" height=\"40\" fill=\"url(#dAzul)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><path d=\"M54.0 367h40M54.0 377h28\" stroke=\"#fff\" stroke-width=\"2\"/><path d=\"M48.0 343L48.0 411\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\"0.6\" filter=\"url(#dBl)\"/><path d=\"M40.0 325q4 14 0 24\" stroke=\"#e9e6df\" stroke-width=\"3\" fill=\"none\"/></g>"
    },
    {
     "id": "cargas",
     "x": 295.3,
     "y": 257,
     "lx": 315.3,
     "ly": 335,
     "apl": "cargas",
     "m": [
      "caolinita",
      "talco"
     ],
     "es": {
      "n": "Cargas para caucho y plásticos",
      "a": "Caolín y talco",
      "t": "El caolín refuerza el caucho de suelas, juntas, mangueras y cubiertas de cables, y el caolín calcinado mejora el aislamiento eléctrico de los cables de PVC. El talco se añade al polipropileno de los parachoques y salpicaderos de los coches para hacerlos más rígidos y estables.",
      "s": "Las partículas laminares se orientan durante el moldeo y refuerzan la pieza en la dirección del flujo."
     },
     "en": {
      "n": "Fillers for rubber and plastics",
      "a": "Kaolin and talc",
      "t": "Kaolin reinforces the rubber in soles, seals, hoses and cable sheaths, and calcined kaolin improves the electrical insulation of PVC cables. Talc is added to the polypropylene of car bumpers and dashboards to make them stiffer and more stable.",
      "s": "The platy particles align during moulding and reinforce the part in the flow direction."
     },
     "dib": "<g filter=\"url(#rindustriash)\"><ellipse cx=\"353.333\" cy=\"413\" rx=\"56\" ry=\"3\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><circle cx=\"353.33333333333337\" cy=\"355.0\" r=\"56\" fill=\"url(#rindustria3d3a37)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"353.33333333333337\" cy=\"355.0\" r=\"30\" fill=\"url(#rindustriaf4f2ee)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M409.3 355.0l-6.0 -0.0\" stroke=\"#77716b\" stroke-width=\"3\"/><path d=\"M406.0 374.2l-5.6 -2.1\" stroke=\"#77716b\" stroke-width=\"3\"/><path d=\"M396.2 391.0l-4.6 -3.9\" stroke=\"#77716b\" stroke-width=\"3\"/><path d=\"M381.3 403.5l-3.0 -5.2\" stroke=\"#77716b\" stroke-width=\"3\"/><path d=\"M363.1 410.1l-1.0 -5.9\" stroke=\"#77716b\" stroke-width=\"3\"/><path d=\"M343.6 410.1l1.0 -5.9\" stroke=\"#77716b\" stroke-width=\"3\"/><path d=\"M325.3 403.5l3.0 -5.2\" stroke=\"#77716b\" stroke-width=\"3\"/><path d=\"M310.4 391.0l4.6 -3.9\" stroke=\"#77716b\" stroke-width=\"3\"/><path d=\"M300.7 374.2l5.6 -2.1\" stroke=\"#77716b\" stroke-width=\"3\"/><path d=\"M297.3 355.0l6.0 -0.0\" stroke=\"#77716b\" stroke-width=\"3\"/><path d=\"M300.7 335.8l5.6 2.1\" stroke=\"#77716b\" stroke-width=\"3\"/><path d=\"M310.4 319.0l4.6 3.9\" stroke=\"#77716b\" stroke-width=\"3\"/><path d=\"M325.3 306.5l3.0 5.2\" stroke=\"#77716b\" stroke-width=\"3\"/><path d=\"M343.6 299.9l1.0 5.9\" stroke=\"#77716b\" stroke-width=\"3\"/><path d=\"M363.1 299.9l-1.0 5.9\" stroke=\"#77716b\" stroke-width=\"3\"/><path d=\"M381.3 306.5l-3.0 5.2\" stroke=\"#77716b\" stroke-width=\"3\"/><path d=\"M396.2 319.0l-4.6 3.9\" stroke=\"#77716b\" stroke-width=\"3\"/><path d=\"M406.0 335.8l-5.6 2.1\" stroke=\"#77716b\" stroke-width=\"3\"/><path d=\"M423.33333333333337 385.0h80l-6 26h-68z\" fill=\"url(#rindustria5f6a72)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M429.33333333333337 391.0h68\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><clipPath id=\"cCg\"><circle cx=\"473.33333333333337\" cy=\"305.0\" r=\"42\"/></clipPath><circle cx=\"473.33333333333337\" cy=\"305.0\" r=\"42\" fill=\"#fff\"/><g clip-path=\"url(#cCg)\"><rect x=\"423.33333333333337\" y=\"255.0\" width=\"100\" height=\"100\" fill=\"url(#rindustriae9e6e1)\"/><line x1=\"464.8\" y1=\"310.8\" x2=\"481.0\" y2=\"308.3\" stroke=\"#fbfaf7\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"452.1\" y1=\"321.3\" x2=\"465.9\" y2=\"319.6\" stroke=\"#fbfaf7\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"460.1\" y1=\"290.7\" x2=\"471.4\" y2=\"292.0\" stroke=\"#fbfaf7\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"497.4\" y1=\"321.2\" x2=\"512.3\" y2=\"319.0\" stroke=\"#fbfaf7\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"460.2\" y1=\"277.9\" x2=\"475.8\" y2=\"275.1\" stroke=\"#fbfaf7\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"450.9\" y1=\"340.9\" x2=\"462.5\" y2=\"346.0\" stroke=\"#fbfaf7\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"475.6\" y1=\"328.0\" x2=\"490.0\" y2=\"323.8\" stroke=\"#fbfaf7\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"484.1\" y1=\"287.8\" x2=\"496.7\" y2=\"283.6\" stroke=\"#fbfaf7\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"433.0\" y1=\"294.9\" x2=\"443.0\" y2=\"293.9\" stroke=\"#fbfaf7\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"495.0\" y1=\"347.1\" x2=\"507.6\" y2=\"342.6\" stroke=\"#fbfaf7\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"455.2\" y1=\"269.5\" x2=\"466.9\" y2=\"270.7\" stroke=\"#fbfaf7\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"475.7\" y1=\"268.0\" x2=\"489.6\" y2=\"267.0\" stroke=\"#fbfaf7\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"459.0\" y1=\"278.0\" x2=\"471.3\" y2=\"273.6\" stroke=\"#fbfaf7\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"480.7\" y1=\"317.6\" x2=\"495.7\" y2=\"316.3\" stroke=\"#fbfaf7\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"504.1\" y1=\"295.1\" x2=\"515.7\" y2=\"293.9\" stroke=\"#fbfaf7\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"498.9\" y1=\"274.6\" x2=\"513.8\" y2=\"280.6\" stroke=\"#fbfaf7\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"495.0\" y1=\"300.1\" x2=\"507.9\" y2=\"304.4\" stroke=\"#fbfaf7\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"484.5\" y1=\"329.0\" x2=\"495.8\" y2=\"330.1\" stroke=\"#fbfaf7\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"486.8\" y1=\"282.3\" x2=\"498.0\" y2=\"285.8\" stroke=\"#fbfaf7\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"472.0\" y1=\"299.2\" x2=\"485.6\" y2=\"296.3\" stroke=\"#fbfaf7\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"501.5\" y1=\"285.4\" x2=\"513.6\" y2=\"272.3\" stroke=\"#8a8580\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"464.1\" y1=\"336.7\" x2=\"476.9\" y2=\"337.0\" stroke=\"#8a8580\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"441.7\" y1=\"349.6\" x2=\"450.8\" y2=\"334.2\" stroke=\"#8a8580\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"438.6\" y1=\"297.4\" x2=\"447.7\" y2=\"308.2\" stroke=\"#8a8580\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"457.3\" y1=\"316.6\" x2=\"464.2\" y2=\"307.8\" stroke=\"#8a8580\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"432.9\" y1=\"306.1\" x2=\"446.4\" y2=\"311.3\" stroke=\"#8a8580\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"501.9\" y1=\"290.3\" x2=\"514.5\" y2=\"288.8\" stroke=\"#8a8580\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"503.0\" y1=\"291.0\" x2=\"515.0\" y2=\"288.2\" stroke=\"#8a8580\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><circle cx=\"473.33333333333337\" cy=\"305.0\" r=\"42\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.15\"/><circle cx=\"463.33333333333337\" cy=\"395.0\" r=\"7\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><line x1=\"463.33333333333337\" y1=\"395.0\" x2=\"467.33333333333337\" y2=\"347.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><circle cx=\"353.333\" cy=\"355\" r=\"30\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><circle cx=\"371.3\" cy=\"355.0\" r=\"4\" fill=\"#5d646a\"/><circle cx=\"358.9\" cy=\"372.1\" r=\"4\" fill=\"#5d646a\"/><circle cx=\"338.8\" cy=\"365.6\" r=\"4\" fill=\"#5d646a\"/><circle cx=\"338.8\" cy=\"344.4\" r=\"4\" fill=\"#5d646a\"/><circle cx=\"358.9\" cy=\"337.9\" r=\"4\" fill=\"#5d646a\"/><circle cx=\"353.333\" cy=\"355\" r=\"6\" fill=\"#7d848a\"/><path d=\"M313.333 315a56 56 0 0 1 40 -16\" stroke=\"#8a8580\" stroke-width=\"3\" opacity=\".6\" fill=\"none\"/></g>"
    },
    {
     "id": "anticorrosion",
     "x": 558.7,
     "y": 257,
     "lx": 576.1,
     "ly": 349.4,
     "apl": "nanocompuestos",
     "m": [
      "halloysita"
     ],
     "es": {
      "n": "Recubrimientos anticorrosión inteligentes",
      "a": "Halloysita",
      "t": "Se desarrollan pinturas para acero con nanotubos de halloysita cargados de inhibidor de corrosión. Si el recubrimiento se raya, el inhibidor sale de los tubos justo en la grieta y frena la oxidación del metal: es un recubrimiento que se «autorrepara».",
      "s": "El hueco interior de estos nanotubos mide unos 15 nanómetros."
     },
     "en": {
      "n": "Smart anti-corrosion coatings",
      "a": "Halloysite",
      "t": "Paints for steel are being developed with halloysite nanotubes loaded with corrosion inhibitor. If the coating is scratched, the inhibitor leaves the tubes right at the crack and slows the rusting of the metal: a \"self-healing\" coating.",
      "s": "The inner cavity of these nanotubes is about 15 nanometres across."
     },
     "dib": "<g filter=\"url(#rindustriash)\"><g transform=\"translate(270.17 117.13) scale(0.6580)\"><rect x=\"435.0\" y=\"365.0\" width=\"320\" height=\"50\" fill=\"url(#rindustria9aa0a5)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"435.0\" y=\"345.0\" width=\"320\" height=\"20\" fill=\"url(#rindustriacfd8de)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"455.0\" y=\"351.0\" width=\"22\" height=\"7\" rx=\"3.5\" fill=\"url(#rindustriae6ddd0)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><rect x=\"497.0\" y=\"351.0\" width=\"22\" height=\"7\" rx=\"3.5\" fill=\"url(#rindustriae6ddd0)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><rect x=\"545.0\" y=\"351.0\" width=\"22\" height=\"7\" rx=\"3.5\" fill=\"url(#rindustriae6ddd0)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><rect x=\"635.0\" y=\"351.0\" width=\"22\" height=\"7\" rx=\"3.5\" fill=\"url(#rindustriae6ddd0)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><rect x=\"681.0\" y=\"351.0\" width=\"22\" height=\"7\" rx=\"3.5\" fill=\"url(#rindustriae6ddd0)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><rect x=\"723.0\" y=\"351.0\" width=\"22\" height=\"7\" rx=\"3.5\" fill=\"url(#rindustriae6ddd0)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M585.0 345.0l8 20 8-20\" fill=\"url(#rindustriaf6f4f0)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M591.0 365.0h6\" stroke=\"#b8773f\" stroke-width=\"3\"/><circle cx=\"581.0\" cy=\"355.0\" r=\"2.2\" fill=\"url(#rindustria5f86a8)\"/><circle cx=\"587.0\" cy=\"347.0\" r=\"2.2\" fill=\"url(#rindustria5f86a8)\"/><circle cx=\"603.0\" cy=\"349.0\" r=\"2.2\" fill=\"url(#rindustria5f86a8)\"/><circle cx=\"609.0\" cy=\"357.0\" r=\"2.2\" fill=\"url(#rindustria5f86a8)\"/><clipPath id=\"cAn\"><circle cx=\"680.0\" cy=\"293.0\" r=\"46\"/></clipPath><circle cx=\"680.0\" cy=\"293.0\" r=\"46\" fill=\"#fff\"/><g clip-path=\"url(#cAn)\"><rect x=\"625.0\" y=\"245.0\" width=\"110\" height=\"100\" fill=\"url(#rindustriaf4f2ee)\"/><path d=\"M633.5 287.4L722.6 274.9A6 14 -8 0 1 726.5 302.6L637.4 315.1A6 14 -8 0 1 633.5 287.4Z\" fill=\"url(#rindustriae6ddd0)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M634.6 295.3L723.7 282.8M636.3 307.2L725.4 294.7\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><ellipse cx=\"724.6\" cy=\"288.7\" rx=\"6\" ry=\"14\" transform=\"rotate(-8 724.6 288.7)\" fill=\"url(#rindustriaf6f1e8)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"645.3\" cy=\"299.9\" r=\"2.2\" fill=\"url(#rindustriab84a3a)\"/><circle cx=\"657.2\" cy=\"298.2\" r=\"2.2\" fill=\"url(#rindustriab84a3a)\"/><circle cx=\"669.1\" cy=\"296.5\" r=\"2.2\" fill=\"url(#rindustriab84a3a)\"/><circle cx=\"681.0\" cy=\"294.9\" r=\"2.2\" fill=\"url(#rindustriab84a3a)\"/><circle cx=\"692.9\" cy=\"293.2\" r=\"2.2\" fill=\"url(#rindustriab84a3a)\"/><circle cx=\"704.8\" cy=\"291.5\" r=\"2.2\" fill=\"url(#rindustriab84a3a)\"/><circle cx=\"716.6\" cy=\"289.9\" r=\"2.2\" fill=\"url(#rindustriab84a3a)\"/></g><circle cx=\"680.0\" cy=\"293.0\" r=\"46\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.15\"/><circle cx=\"555.0\" cy=\"355.0\" r=\"8\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><line x1=\"555.0\" y1=\"355.0\" x2=\"637.0\" y2=\"315.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><circle cx=\"449\" cy=\"390\" r=\"3\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><circle cx=\"525\" cy=\"390\" r=\"3\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><circle cx=\"601\" cy=\"390\" r=\"3\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><circle cx=\"677\" cy=\"390\" r=\"3\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><circle cx=\"741\" cy=\"390\" r=\"3\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><path d=\"M439 348L751 348\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\" opacity=\"0.7\" filter=\"url(#dBl)\"/></g></g>"
    }
   ],
   "cifras": [
    {
     "v": "8–10 %",
     "es": "Proporción de bentonita en una arena de moldeo para fundición.",
     "en": "Proportion of bentonite in a foundry moulding sand."
    },
    {
     "v": "0,5–1 %",
     "es": "Bentonita que basta para dar resistencia a los pélets de mineral de hierro de los altos hornos.",
     "en": "Bentonite needed to give strength to the iron-ore pellets that feed blast furnaces.",
     "en_v": "0.5–1 %"
    },
    {
     "v": "+1400 °C",
     "es": "Temperatura que aguantan sin deformarse los ladrillos refractarios de los hornos de acero, vidrio y cemento.",
     "en": "Temperature that refractory bricks in steel, glass and cement furnaces withstand without deforming."
    },
    {
     "v": "+200 °C",
     "es": "Temperatura a la que siguen funcionando las grasas lubricantes espesadas con organoarcillas.",
     "en": "Temperature at which greases thickened with organoclays keep working."
    },
    {
     "v": "1100 °C",
     "es": "Por encima de esta temperatura la caolinita forma mullita, que da resistencia a la porcelana y a los refractarios.",
     "en": "Above this temperature kaolinite forms mullite, which gives porcelain and refractories their strength.",
     "m": "caolinita"
    },
    {
     "v": "1",
     "es": "Dureza del talco en la escala de Mohs: es el mineral más blando.",
     "en": "Mohs hardness of talc: it is the softest mineral.",
     "m": "talco"
    }
   ]
  },
  {
   "id": "materiales",
   "es": "Materiales avanzados",
   "en": "Advanced materials",
   "icono": "<circle cx=\"22\" cy=\"22\" r=\"14\"/><path d=\"M14 18h16M12 24h14M16 30h12\"/><path d=\"M38 40l10-6 10 6v12l-10 6-10-6z\"/>",
   "fondo": "<defs><linearGradient id=\"rmaterialesd3d9de\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#dfe3e4\"/><stop offset=\".55\" stop-color=\"#d3d9de\"/><stop offset=\"1\" stop-color=\"#afb2b5\"/></linearGradient><linearGradient id=\"rmateriales3d3a37\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#73706c\"/><stop offset=\".55\" stop-color=\"#3d3a37\"/><stop offset=\"1\" stop-color=\"#37332f\"/></linearGradient><linearGradient id=\"rmaterialesc9a27a\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d8bb9c\"/><stop offset=\".55\" stop-color=\"#c9a27a\"/><stop offset=\"1\" stop-color=\"#a78665\"/></linearGradient><linearGradient id=\"rmaterialesefe7dc\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f3ede3\"/><stop offset=\".55\" stop-color=\"#efe7dc\"/><stop offset=\"1\" stop-color=\"#c5bdb3\"/></linearGradient><linearGradient id=\"rmaterialesd9e36a\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e4ea91\"/><stop offset=\".55\" stop-color=\"#d9e36a\"/><stop offset=\"1\" stop-color=\"#b4ba58\"/></linearGradient><linearGradient id=\"rmateriales5b5753\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#898580\"/><stop offset=\".55\" stop-color=\"#5b5753\"/><stop offset=\"1\" stop-color=\"#4f4a46\"/></linearGradient><linearGradient id=\"rmaterialesf6f6f2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f9f8f3\"/><stop offset=\".55\" stop-color=\"#f6f6f2\"/><stop offset=\"1\" stop-color=\"#cbc9c5\"/></linearGradient><linearGradient id=\"rmateriales8a8580\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#aba6a0\"/><stop offset=\".55\" stop-color=\"#8a8580\"/><stop offset=\"1\" stop-color=\"#746f6a\"/></linearGradient><linearGradient id=\"rmaterialesf0ede6\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f4f1ea\"/><stop offset=\".55\" stop-color=\"#f0ede6\"/><stop offset=\"1\" stop-color=\"#c6c2bb\"/></linearGradient><linearGradient id=\"rmaterialesd8d3c8\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e3ded4\"/><stop offset=\".55\" stop-color=\"#d8d3c8\"/><stop offset=\"1\" stop-color=\"#b3ada3\"/></linearGradient><linearGradient id=\"rmaterialesb8773f\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#cc9c72\"/><stop offset=\".55\" stop-color=\"#b8773f\"/><stop offset=\"1\" stop-color=\"#996436\"/></linearGradient><linearGradient id=\"rmateriales5d5853\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8a8680\"/><stop offset=\".55\" stop-color=\"#5d5853\"/><stop offset=\"1\" stop-color=\"#504b46\"/></linearGradient><linearGradient id=\"rmateriales2f2d2b\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#696763\"/><stop offset=\".55\" stop-color=\"#2f2d2b\"/><stop offset=\"1\" stop-color=\"#2c2826\"/></linearGradient><linearGradient id=\"rmaterialese9eaea\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#efefed\"/><stop offset=\".55\" stop-color=\"#e9eaea\"/><stop offset=\"1\" stop-color=\"#c0c0be\"/></linearGradient><linearGradient id=\"rmaterialesfbfbfa\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fcfbf8\"/><stop offset=\".55\" stop-color=\"#fbfbfa\"/><stop offset=\"1\" stop-color=\"#cfcdcb\"/></linearGradient><linearGradient id=\"rmaterialesc9ced2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d8dbdc\"/><stop offset=\".55\" stop-color=\"#c9ced2\"/><stop offset=\"1\" stop-color=\"#a7a9ab\"/></linearGradient><linearGradient id=\"rmateriales3f6b4f\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#75947d\"/><stop offset=\".55\" stop-color=\"#3f6b4f\"/><stop offset=\"1\" stop-color=\"#385a42\"/></linearGradient><linearGradient id=\"rmaterialese9e5dc\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#efebe3\"/><stop offset=\".55\" stop-color=\"#e9e5dc\"/><stop offset=\"1\" stop-color=\"#c0bcb3\"/></linearGradient><linearGradient id=\"rmaterialese9ebec\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#eff0ee\"/><stop offset=\".55\" stop-color=\"#e9ebec\"/><stop offset=\"1\" stop-color=\"#c0c0c0\"/></linearGradient><linearGradient id=\"rmaterialesf0f1f2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f4f4f3\"/><stop offset=\".55\" stop-color=\"#f0f1f2\"/><stop offset=\"1\" stop-color=\"#c6c5c5\"/></linearGradient><linearGradient id=\"rmaterialesa9634a\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c18e7a\"/><stop offset=\".55\" stop-color=\"#a9634a\"/><stop offset=\"1\" stop-color=\"#8d543e\"/></linearGradient><filter id=\"rmaterialessh\" x=\"-10%\" y=\"-10%\" width=\"125%\" height=\"130%\"><feDropShadow dx=\"1.6\" dy=\"2.2\" stdDeviation=\"1.8\" flood-color=\"#2a1f15\" flood-opacity=\".22\"/></filter><radialGradient id=\"rmaterialesluz\" cx=\".2\" cy=\".1\" r=\".9\"><stop offset=\"0\" stop-color=\"rgba(255,250,235,.28)\"/><stop offset=\"1\" stop-color=\"rgba(255,250,235,0)\"/></radialGradient></defs><defs><linearGradient id=\"dCr\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#8e959b\"/><stop offset=\"0.3\" stop-color=\"#f4f6f7\"/><stop offset=\"0.55\" stop-color=\"#b7bec4\"/><stop offset=\"1\" stop-color=\"#6f767c\"/></linearGradient><linearGradient id=\"dCrV\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f4f6f7\"/><stop offset=\"1\" stop-color=\"#8e959b\"/></linearGradient><linearGradient id=\"dVid\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c9dbe3\"/><stop offset=\"0.35\" stop-color=\"#f4f9fb\"/><stop offset=\"0.6\" stop-color=\"#d7e5ea\"/><stop offset=\"1\" stop-color=\"#a9c0c9\"/></linearGradient><linearGradient id=\"dGoma\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#5a5550\"/><stop offset=\"0.4\" stop-color=\"#2e2b28\"/><stop offset=\"1\" stop-color=\"#1d1b19\"/></linearGradient><linearGradient id=\"dAmar\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e9b949\"/><stop offset=\"0.4\" stop-color=\"#f7d77a\"/><stop offset=\"1\" stop-color=\"#b88a25\"/></linearGradient><linearGradient id=\"dRojo\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c2464a\"/><stop offset=\"1\" stop-color=\"#6e1c20\"/></linearGradient><linearGradient id=\"dVerde\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#86a272\"/><stop offset=\"1\" stop-color=\"#4f6a41\"/></linearGradient><linearGradient id=\"dHierba\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#93ad78\"/><stop offset=\"1\" stop-color=\"#6c8757\"/></linearGradient><linearGradient id=\"dMadera\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a98763\"/><stop offset=\"1\" stop-color=\"#7a5a3e\"/></linearGradient><linearGradient id=\"dBlanco\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#dcdad3\"/></linearGradient><linearGradient id=\"dLlama\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff2b0\"/><stop offset=\"0.5\" stop-color=\"#f6a33a\"/><stop offset=\"1\" stop-color=\"#d1491f\"/></linearGradient><linearGradient id=\"dAzul\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7aa6c9\"/><stop offset=\"1\" stop-color=\"#355f86\"/></linearGradient><linearGradient id=\"dEsp\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#10131c\"/><stop offset=\"1\" stop-color=\"#2a2f3d\"/></linearGradient><filter id=\"dBl\"><feGaussianBlur stdDeviation=\"1.2\"/></filter><filter id=\"dBl3\" x=\"-40%\" y=\"-40%\" width=\"180%\" height=\"180%\"><feGaussianBlur stdDeviation=\"3\"/></filter></defs><rect width=\"800\" height=\"460\" fill=\"#f6f4f0\"/><rect x=\"10.0\" y=\"10.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect x=\"273.3\" y=\"10.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect x=\"536.7\" y=\"10.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect x=\"10.0\" y=\"235.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect x=\"273.3\" y=\"235.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect x=\"536.7\" y=\"235.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect width=\"800\" height=\"460\" fill=\"url(#rmaterialesluz)\" pointer-events=\"none\"/>",
   "items": [
    {
     "id": "nanocompuesto",
     "x": 32,
     "y": 32,
     "lx": 70,
     "ly": 138,
     "apl": "nanocompuestos",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Nanocompuestos polímero-arcilla",
      "a": "Montmorillonita modificada (organoarcilla)",
      "t": "Si las láminas de arcilla, de solo un nanómetro de espesor, se separan y se reparten dentro de un plástico, unos pocos gramos por cada cien bastan para hacerlo más rígido, más resistente al calor y menos permeable a los gases.",
      "s": "Una de las primeras piezas de nanocompuesto de arcilla, una cubierta de nailon del motor, se instaló en un coche japonés a comienzos de los años noventa."
     },
     "en": {
      "n": "Polymer-clay nanocomposites",
      "a": "Modified montmorillonite (organoclay)",
      "t": "If clay layers, just one nanometre thick, are separated and spread through a plastic, a few per cent is enough to make it stiffer, more heat-resistant and less permeable to gases.",
      "s": "One of the first clay nanocomposite parts, a nylon engine cover, was fitted to a Japanese car in the early 1990s."
     },
     "dib": "<g filter=\"url(#rmaterialessh)\"><ellipse cx=\"142.0\" cy=\"177\" rx=\"104\" ry=\"3\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><path d=\"M40.0 160.0l8-22q5-8 14-9l36-3q18-17 36-21l52-2q16 0 26 10l20 15 22 5q9 2 9 11v16Z\" fill=\"url(#rmaterialesd3d9de)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"78.0\" cy=\"162.0\" r=\"15\" fill=\"url(#rmateriales3d3a37)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"206.0\" cy=\"162.0\" r=\"15\" fill=\"url(#rmateriales3d3a37)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"192.0\" y=\"128.0\" width=\"40\" height=\"14\" rx=\"3\" fill=\"url(#rmaterialesc9a27a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><clipPath id=\"cNa\"><circle cx=\"210.0\" cy=\"62.0\" r=\"40\"/></clipPath><circle cx=\"210.0\" cy=\"62.0\" r=\"40\" fill=\"#fff\"/><g clip-path=\"url(#cNa)\"><rect x=\"160.0\" y=\"20.0\" width=\"110\" height=\"110\" fill=\"url(#rmaterialesefe7dc)\"/><line x1=\"184.9\" y1=\"78.7\" x2=\"197.9\" y2=\"79.3\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"221.3\" y1=\"35.2\" x2=\"231.3\" y2=\"36.6\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"184.4\" y1=\"51.2\" x2=\"202.3\" y2=\"51.0\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"237.8\" y1=\"74.0\" x2=\"252.8\" y2=\"71.8\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"220.1\" y1=\"107.4\" x2=\"234.2\" y2=\"108.8\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"222.4\" y1=\"35.5\" x2=\"238.5\" y2=\"36.1\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"188.7\" y1=\"32.9\" x2=\"205.6\" y2=\"32.7\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"227.0\" y1=\"107.7\" x2=\"242.4\" y2=\"110.5\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"198.9\" y1=\"100.9\" x2=\"212.2\" y2=\"103.3\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"243.6\" y1=\"39.4\" x2=\"254.6\" y2=\"38.1\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"249.4\" y1=\"69.9\" x2=\"264.4\" y2=\"68.6\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"209.3\" y1=\"64.5\" x2=\"222.1\" y2=\"65.0\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"215.0\" y1=\"110.0\" x2=\"230.2\" y2=\"112.8\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"239.5\" y1=\"120.3\" x2=\"254.7\" y2=\"118.1\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"238.8\" y1=\"116.6\" x2=\"256.1\" y2=\"117.1\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"225.9\" y1=\"48.7\" x2=\"242.6\" y2=\"49.3\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"187.4\" y1=\"34.0\" x2=\"203.9\" y2=\"37.4\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"171.4\" y1=\"103.0\" x2=\"184.5\" y2=\"101.1\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"188.1\" y1=\"100.8\" x2=\"204.8\" y2=\"97.6\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"217.5\" y1=\"34.6\" x2=\"233.2\" y2=\"33.5\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"242.4\" y1=\"116.8\" x2=\"256.2\" y2=\"119.7\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"190.6\" y1=\"38.4\" x2=\"205.1\" y2=\"35.5\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"180.4\" y1=\"67.8\" x2=\"195.1\" y2=\"65.6\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"167.7\" y1=\"106.9\" x2=\"180.0\" y2=\"109.3\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"243.9\" y1=\"63.9\" x2=\"257.5\" y2=\"64.1\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"220.7\" y1=\"83.2\" x2=\"235.2\" y2=\"84.0\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"248.0\" y1=\"75.0\" x2=\"261.4\" y2=\"76.3\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"182.5\" y1=\"57.0\" x2=\"200.3\" y2=\"57.2\" stroke=\"#4f4a44\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></g><circle cx=\"210.0\" cy=\"62.0\" r=\"40\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.15\"/><circle cx=\"212.0\" cy=\"135.0\" r=\"8\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><line x1=\"212.0\" y1=\"135.0\" x2=\"210.0\" y2=\"102.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><path d=\"M114.0 131L132.0 114H172.0L182.0 131ZM186.0 131L178.0 115H200.0L220.0 131Z\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M182.0 132V160M130.0 134Q160.0 138 240.0 136\" fill=\"none\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"160.0\" y=\"142\" width=\"10\" height=\"2.5\" rx=\"1\" fill=\"url(#dCr)\"/><circle cx=\"78.0\" cy=\"162\" r=\"15\" fill=\"url(#dGoma)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><circle cx=\"78.0\" cy=\"162\" r=\"8.25\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M78.0 162L85.5 162.0\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M78.0 162L81.8 168.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M78.0 162L74.2 168.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M78.0 162L70.5 162.0\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M78.0 162L74.2 155.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M78.0 162L81.8 155.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><circle cx=\"78.0\" cy=\"162\" r=\"2.25\" fill=\"#5d646a\"/><circle cx=\"206.0\" cy=\"162\" r=\"15\" fill=\"url(#dGoma)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><circle cx=\"206.0\" cy=\"162\" r=\"8.25\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M206.0 162L213.5 162.0\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M206.0 162L209.8 168.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M206.0 162L202.2 168.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M206.0 162L198.5 162.0\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M206.0 162L202.2 155.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M206.0 162L209.8 155.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><circle cx=\"206.0\" cy=\"162\" r=\"2.25\" fill=\"#5d646a\"/><path d=\"M242.0 142h10v6h-10z\" fill=\"#fff4c6\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><path d=\"M40.0 150h8v6h-8z\" fill=\"url(#dRojo)\"/><path d=\"M80.0 138L240.0 134\" stroke=\"#fff\" stroke-width=\"2.5\" stroke-linecap=\"round\" opacity=\"0.5\" filter=\"url(#dBl)\"/></g>"
    },
    {
     "id": "barrera",
     "x": 295.3,
     "y": 32,
     "lx": 323.3,
     "ly": 90,
     "apl": "nanocompuestos",
     "m": [],
     "es": {
      "n": "Barreras contra los gases",
      "a": "Nanoláminas de arcilla en un recubrimiento",
      "t": "Las láminas de arcilla, alineadas en una película, obligan a las moléculas de gas a dar un largo rodeo (camino tortuoso). Así se fabrican envases que conservan mejor los alimentos y recubrimientos que retienen el aire.",
      "s": "Una pelota de tenis con el núcleo recubierto de nanoarcilla mantiene su presión y su bote durante más tiempo que una pelota normal."
     },
     "en": {
      "n": "Gas barriers",
      "a": "Clay nanoplatelets in a coating",
      "t": "Clay platelets aligned in a film force gas molecules to take a long detour (tortuous path). This is how packaging that keeps food fresher and coatings that hold air are made.",
      "s": "A tennis ball whose core is coated with nanoclay keeps its pressure and bounce for longer than a standard ball."
     },
     "dib": "<g filter=\"url(#rmaterialessh)\"><ellipse cx=\"353.333\" cy=\"186\" rx=\"46\" ry=\"3\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><circle cx=\"353.33333333333337\" cy=\"130.0\" r=\"52\" fill=\"url(#rmaterialesd9e36a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"353.33333333333337\" cy=\"130.0\" r=\"40\" fill=\"url(#rmateriales5b5753)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"353.33333333333337\" cy=\"130.0\" r=\"35\" fill=\"#fff\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"353.33333333333337\" cy=\"130.0\" r=\"37.5\" fill=\"none\" stroke=\"#5f86a8\" stroke-width=\"2.4\" stroke-dasharray=\"4 1.5\"/><path d=\"M303.33333333333337 112.0q22 18 0 40M403.33333333333337 112.0q-22 18 0 40\" fill=\"none\" stroke=\"#f4f2ee\" stroke-width=\"2\"/><rect x=\"423.33333333333337\" y=\"50.0\" width=\"100\" height=\"110\" fill=\"url(#rmaterialesf6f6f2)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><line x1=\"429.33333333333337\" y1=\"68.0\" x2=\"469.33333333333337\" y2=\"68.0\" stroke=\"#4f4a44\" stroke-width=\"3\"/><line x1=\"477.33333333333337\" y1=\"68.0\" x2=\"517.3333333333334\" y2=\"68.0\" stroke=\"#4f4a44\" stroke-width=\"3\"/><line x1=\"453.33333333333337\" y1=\"90.0\" x2=\"493.33333333333337\" y2=\"90.0\" stroke=\"#4f4a44\" stroke-width=\"3\"/><line x1=\"429.33333333333337\" y1=\"112.0\" x2=\"469.33333333333337\" y2=\"112.0\" stroke=\"#4f4a44\" stroke-width=\"3\"/><line x1=\"477.33333333333337\" y1=\"112.0\" x2=\"517.3333333333334\" y2=\"112.0\" stroke=\"#4f4a44\" stroke-width=\"3\"/><line x1=\"453.33333333333337\" y1=\"134.0\" x2=\"493.33333333333337\" y2=\"134.0\" stroke=\"#4f4a44\" stroke-width=\"3\"/><path d=\"M429.33333333333337 56.0V62.0H463.33333333333337V80.0H459.33333333333337V102.0H477.33333333333337V124.0H475.33333333333337V154.0\" fill=\"none\" stroke=\"#b84a3a\" stroke-width=\"1.15\" stroke-dasharray=\"3 2\"/><circle cx=\"353.333\" cy=\"130\" r=\"52\" fill=\"none\" stroke=\"#c9d65a\" stroke-width=\"5\" opacity=\".6\"/><path d=\"M317.333 96a50 50 0 0 1 40 -16\" stroke=\"#fff\" stroke-width=\"5\" opacity=\".45\" fill=\"none\" filter=\"url(#dBl)\"/></g>"
    },
    {
     "id": "ignifugo",
     "x": 558.7,
     "y": 32,
     "lx": 588.7,
     "ly": 82,
     "apl": "nanocompuestos",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Cables y plásticos ignífugos",
      "a": "Organoarcillas",
      "t": "Al arder un plástico con arcilla, las láminas forman en la superficie una costra carbonizada que frena la salida de gases combustibles y la entrada de calor. Se usan en cubiertas de cables eléctricos y otros plásticos técnicos para retrasar la propagación del fuego.",
      "s": "Combinadas con otros retardantes, permiten reducir la cantidad de aditivos halogenados."
     },
     "en": {
      "n": "Fire-retardant cables and plastics",
      "a": "Organoclays",
      "t": "When a plastic containing clay burns, the layers form a charred crust on the surface that slows the escape of flammable gases and the entry of heat. They are used in electrical cable sheaths and other engineering plastics to delay the spread of fire.",
      "s": "Combined with other retardants, they help reduce the amount of halogenated additives."
     },
     "dib": "<g filter=\"url(#rmaterialessh)\"><circle cx=\"631.6666666666667\" cy=\"125.0\" r=\"60\" fill=\"url(#rmateriales8a8580)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><clipPath id=\"cCb\"><circle cx=\"631.6666666666667\" cy=\"125.0\" r=\"58\"/></clipPath><g clip-path=\"url(#cCb)\"><line x1=\"610.6\" y1=\"94.0\" x2=\"614.0\" y2=\"79.2\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"630.4\" y1=\"110.1\" x2=\"640.8\" y2=\"110.3\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"579.3\" y1=\"122.8\" x2=\"582.3\" y2=\"112.6\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"619.8\" y1=\"165.2\" x2=\"626.9\" y2=\"156.8\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"638.8\" y1=\"176.6\" x2=\"652.6\" y2=\"171.9\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"677.4\" y1=\"80.3\" x2=\"690.7\" y2=\"69.9\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"589.1\" y1=\"77.7\" x2=\"595.9\" y2=\"88.2\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"589.6\" y1=\"136.9\" x2=\"603.5\" y2=\"131.0\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"633.8\" y1=\"81.1\" x2=\"640.1\" y2=\"72.7\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"645.5\" y1=\"115.4\" x2=\"657.5\" y2=\"118.7\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"619.9\" y1=\"98.2\" x2=\"633.1\" y2=\"107.8\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"600.8\" y1=\"126.6\" x2=\"606.2\" y2=\"139.7\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"653.7\" y1=\"110.0\" x2=\"660.1\" y2=\"93.4\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"617.1\" y1=\"153.5\" x2=\"628.3\" y2=\"153.1\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"573.1\" y1=\"141.7\" x2=\"588.8\" y2=\"145.3\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"665.5\" y1=\"102.2\" x2=\"680.4\" y2=\"106.8\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"639.0\" y1=\"111.9\" x2=\"641.9\" y2=\"128.4\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"624.6\" y1=\"140.0\" x2=\"633.0\" y2=\"146.2\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"641.4\" y1=\"184.4\" x2=\"654.3\" y2=\"174.1\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"614.1\" y1=\"144.2\" x2=\"624.2\" y2=\"142.9\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"591.7\" y1=\"79.0\" x2=\"598.6\" y2=\"86.8\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"588.3\" y1=\"91.2\" x2=\"593.5\" y2=\"103.3\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"583.0\" y1=\"112.7\" x2=\"588.1\" y2=\"126.1\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"660.9\" y1=\"166.6\" x2=\"672.7\" y2=\"163.4\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"612.1\" y1=\"175.1\" x2=\"620.2\" y2=\"159.4\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"590.1\" y1=\"95.8\" x2=\"602.0\" y2=\"95.2\" stroke=\"#2f2d2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></g><circle cx=\"631.6666666666667\" cy=\"125.0\" r=\"44\" fill=\"url(#rmaterialesf0ede6)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"631.7\" cy=\"103.0\" r=\"15\" fill=\"url(#rmaterialesd8d3c8)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"631.7\" cy=\"103.0\" r=\"9\" fill=\"url(#rmaterialesb8773f)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"650.7\" cy=\"136.0\" r=\"15\" fill=\"url(#rmaterialesd8d3c8)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"650.7\" cy=\"136.0\" r=\"9\" fill=\"url(#rmaterialesb8773f)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"612.6\" cy=\"136.0\" r=\"15\" fill=\"url(#rmaterialesd8d3c8)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"612.6\" cy=\"136.0\" r=\"9\" fill=\"url(#rmaterialesb8773f)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M706.6666666666667 80.0h70v90h-70z\" fill=\"url(#rmateriales5d5853)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M706.6666666666667 80.0h70v14h-70z\" fill=\"url(#rmateriales2f2d2b)\"/><path d=\"M716.6666666666667 80.0q-4-10 2-18\" fill=\"none\" stroke=\"#b87a3a\" stroke-width=\"1.4\"/><path d=\"M728.6666666666667 80.0q-4-10 2-18\" fill=\"none\" stroke=\"#b87a3a\" stroke-width=\"1.4\"/><path d=\"M740.6666666666667 80.0q-4-10 2-18\" fill=\"none\" stroke=\"#b87a3a\" stroke-width=\"1.4\"/><path d=\"M752.6666666666667 80.0q-4-10 2-18\" fill=\"none\" stroke=\"#b87a3a\" stroke-width=\"1.4\"/><path d=\"M764.6666666666667 80.0q-4-10 2-18\" fill=\"none\" stroke=\"#b87a3a\" stroke-width=\"1.4\"/><path d=\"M631.666 65a60 60 0 0 1 52 30\" stroke=\"#fff\" stroke-width=\"3\" opacity=\".35\" fill=\"none\" filter=\"url(#dBl)\"/><path d=\"M714.666 72q4-10-2-18q8 6 6 18\" fill=\"url(#dLlama)\" opacity=\".9\"/><path d=\"M726.666 72q4-10-2-18q8 6 6 18\" fill=\"url(#dLlama)\" opacity=\".9\"/><path d=\"M738.666 72q4-10-2-18q8 6 6 18\" fill=\"url(#dLlama)\" opacity=\".9\"/><path d=\"M750.666 72q4-10-2-18q8 6 6 18\" fill=\"url(#dLlama)\" opacity=\".9\"/><path d=\"M762.666 72q4-10-2-18q8 6 6 18\" fill=\"url(#dLlama)\" opacity=\".9\"/></g>"
    },
    {
     "id": "fibravidrio",
     "x": 32,
     "y": 257,
     "lx": 90,
     "ly": 299,
     "apl": "ceramica",
     "m": [
      "caolinita"
     ],
     "es": {
      "n": "Fibra de vidrio: palas eólicas y placas de circuito",
      "a": "Caolín",
      "t": "El caolín es uno de los ingredientes principales del vidrio tipo E, porque aporta sílice y alúmina. Con sus fibras se refuerzan las palas de los aerogeneradores, las placas de circuito impreso de los aparatos electrónicos, piezas de coche y materiales de construcción.",
      "s": "Una placa de circuito impreso es, en esencia, tejido de fibra de vidrio impregnado de resina."
     },
     "en": {
      "n": "Glass fibre: wind blades and circuit boards",
      "a": "Kaolin",
      "t": "Kaolin is one of the main ingredients of E-glass, because it provides silica and alumina. Its fibres reinforce wind-turbine blades, printed circuit boards in electronic devices, car parts and building materials.",
      "s": "A printed circuit board is, essentially, glass-fibre fabric impregnated with resin."
     },
     "dib": "<g filter=\"url(#rmaterialessh)\"><path d=\"M76.0 440.0L78.0 315.0H82.0L84.0 440.0Z\" fill=\"url(#rmaterialese9eaea)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M80.0 315.0l10.4 -59.1l5.9 1.0z\" fill=\"url(#rmaterialesfbfbfa)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M80.0 315.0l46.0 38.6l-3.9 4.6z\" fill=\"url(#rmaterialesfbfbfa)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M80.0 315.0l-56.4 20.5l-2.1 -5.6z\" fill=\"url(#rmaterialesfbfbfa)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"80.0\" cy=\"315.0\" r=\"6\" fill=\"url(#rmaterialesc9ced2)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"160.0\" y=\"345.0\" width=\"100\" height=\"70\" fill=\"url(#rmateriales3f6b4f)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M166.0 355.0H210.0V361.0\" fill=\"none\" stroke=\"#c9a24b\" stroke-width=\"1\"/><path d=\"M166.0 365.0H210.0V371.0\" fill=\"none\" stroke=\"#c9a24b\" stroke-width=\"1\"/><path d=\"M166.0 375.0H210.0V381.0\" fill=\"none\" stroke=\"#c9a24b\" stroke-width=\"1\"/><path d=\"M166.0 385.0H210.0V391.0\" fill=\"none\" stroke=\"#c9a24b\" stroke-width=\"1\"/><path d=\"M166.0 395.0H210.0V401.0\" fill=\"none\" stroke=\"#c9a24b\" stroke-width=\"1\"/><rect x=\"218.0\" y=\"357.0\" width=\"30\" height=\"24\" fill=\"url(#rmateriales2f2d2b)\"/><path d=\"M160.0 415.0h100\" stroke=\"#e8e2cf\" stroke-width=\"3\"/><line x1=\"162.0\" y1=\"421.0\" x2=\"162.0\" y2=\"431.0\" stroke=\"#d9d3c0\" stroke-width=\"2\"/><line x1=\"169.0\" y1=\"421.0\" x2=\"169.0\" y2=\"431.0\" stroke=\"#d9d3c0\" stroke-width=\"2\"/><line x1=\"176.0\" y1=\"421.0\" x2=\"176.0\" y2=\"431.0\" stroke=\"#d9d3c0\" stroke-width=\"2\"/><line x1=\"183.0\" y1=\"421.0\" x2=\"183.0\" y2=\"431.0\" stroke=\"#d9d3c0\" stroke-width=\"2\"/><line x1=\"190.0\" y1=\"421.0\" x2=\"190.0\" y2=\"431.0\" stroke=\"#d9d3c0\" stroke-width=\"2\"/><line x1=\"197.0\" y1=\"421.0\" x2=\"197.0\" y2=\"431.0\" stroke=\"#d9d3c0\" stroke-width=\"2\"/><line x1=\"204.0\" y1=\"421.0\" x2=\"204.0\" y2=\"431.0\" stroke=\"#d9d3c0\" stroke-width=\"2\"/><line x1=\"211.0\" y1=\"421.0\" x2=\"211.0\" y2=\"431.0\" stroke=\"#d9d3c0\" stroke-width=\"2\"/><line x1=\"218.0\" y1=\"421.0\" x2=\"218.0\" y2=\"431.0\" stroke=\"#d9d3c0\" stroke-width=\"2\"/><line x1=\"225.0\" y1=\"421.0\" x2=\"225.0\" y2=\"431.0\" stroke=\"#d9d3c0\" stroke-width=\"2\"/><line x1=\"232.0\" y1=\"421.0\" x2=\"232.0\" y2=\"431.0\" stroke=\"#d9d3c0\" stroke-width=\"2\"/><line x1=\"239.0\" y1=\"421.0\" x2=\"239.0\" y2=\"431.0\" stroke=\"#d9d3c0\" stroke-width=\"2\"/><line x1=\"246.0\" y1=\"421.0\" x2=\"246.0\" y2=\"431.0\" stroke=\"#d9d3c0\" stroke-width=\"2\"/><line x1=\"253.0\" y1=\"421.0\" x2=\"253.0\" y2=\"431.0\" stroke=\"#d9d3c0\" stroke-width=\"2\"/><rect x=\"70.0\" y=\"309\" width=\"24\" height=\"12\" rx=\"5\" fill=\"url(#dBlanco)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><ellipse cx=\"80.0\" cy=\"441\" rx=\"14\" ry=\"2\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><rect x=\"224.0\" y=\"387\" width=\"10\" height=\"6\" fill=\"#c9a24b\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"238.0\" y=\"387\" width=\"12\" height=\"14\" fill=\"#2f2d2b\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"170.0\" y=\"395\" width=\"8\" height=\"8\" fill=\"#d9d3c0\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"182.0\" y=\"397\" width=\"14\" height=\"6\" fill=\"#5d646a\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"200.0\" y=\"393\" width=\"6\" height=\"12\" fill=\"#7d4a2f\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><circle cx=\"250.0\" cy=\"351\" r=\"2\" fill=\"#c9a24b\"/><circle cx=\"166.0\" cy=\"351\" r=\"2\" fill=\"#c9a24b\"/></g>"
    },
    {
     "id": "cordierita",
     "x": 295.3,
     "y": 257,
     "lx": 333.3,
     "ly": 299,
     "apl": "ceramica",
     "m": [
      "caolinita",
      "talco"
     ],
     "es": {
      "n": "Catalizador del coche",
      "a": "Caolín y talco (cordierita)",
      "t": "El interior del catalizador es un panal cerámico de cordierita, que se fabrica cociendo caolín, talco y alúmina. Resiste los cambios bruscos de temperatura del tubo de escape y sirve de soporte a los metales que eliminan los gases contaminantes.",
      "s": "Cada catalizador tiene miles de canales finísimos para que los gases toquen la mayor superficie posible."
     },
     "en": {
      "n": "Car catalytic converter",
      "a": "Kaolin and talc (cordierite)",
      "t": "Inside the converter is a ceramic honeycomb of cordierite, made by firing kaolin, talc and alumina. It withstands the sudden temperature changes of the exhaust and carries the metals that remove polluting gases.",
      "s": "Each converter has thousands of very fine channels so that the gases touch as much surface as possible."
     },
     "dib": "<g filter=\"url(#rmaterialessh)\"><ellipse cx=\"383.333\" cy=\"401\" rx=\"80\" ry=\"3\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><path d=\"M313.33333333333337 295.0h120a20 50 0 0 1 0 100h-120z\" fill=\"url(#rmaterialese9e5dc)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><ellipse cx=\"313.33333333333337\" cy=\"345.0\" rx=\"20\" ry=\"50\" fill=\"url(#rmaterialese9ebec)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><clipPath id=\"cMo\"><ellipse cx=\"313.33333333333337\" cy=\"345.0\" rx=\"20\" ry=\"50\"/></clipPath><rect x=\"291.33333333333337\" y=\"293.0\" width=\"44\" height=\"104\" fill=\"url(#phex)\" clip-path=\"url(#cMo)\"/><clipPath id=\"cCe\"><circle cx=\"469.33333333333337\" cy=\"305.0\" r=\"50\"/></clipPath><circle cx=\"469.33333333333337\" cy=\"305.0\" r=\"50\" fill=\"#fff\"/><g clip-path=\"url(#cCe)\"><rect x=\"423.33333333333337\" y=\"245.0\" width=\"120\" height=\"120\" fill=\"url(#rmaterialesf0f1f2)\"/><rect x=\"429.33333333333337\" y=\"251.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"429.33333333333337\" y=\"273.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"429.33333333333337\" y=\"295.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"429.33333333333337\" y=\"317.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"429.33333333333337\" y=\"339.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"451.33333333333337\" y=\"251.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"451.33333333333337\" y=\"273.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"451.33333333333337\" y=\"295.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"451.33333333333337\" y=\"317.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"451.33333333333337\" y=\"339.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"473.33333333333337\" y=\"251.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"473.33333333333337\" y=\"273.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"473.33333333333337\" y=\"295.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"473.33333333333337\" y=\"317.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"473.33333333333337\" y=\"339.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"495.33333333333337\" y=\"251.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"495.33333333333337\" y=\"273.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"495.33333333333337\" y=\"295.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"495.33333333333337\" y=\"317.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"495.33333333333337\" y=\"339.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"517.3333333333334\" y=\"251.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"517.3333333333334\" y=\"273.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"517.3333333333334\" y=\"295.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"517.3333333333334\" y=\"317.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/><rect x=\"517.3333333333334\" y=\"339.0\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#6d7277\" stroke-width=\"2.2\"/></g><circle cx=\"469.33333333333337\" cy=\"305.0\" r=\"50\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.15\"/><circle cx=\"313.33333333333337\" cy=\"335.0\" r=\"10\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><line x1=\"313.33333333333337\" y1=\"335.0\" x2=\"421.33333333333337\" y2=\"319.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><path d=\"M333.333 299H431.333\" stroke=\"#fff\" stroke-width=\"3\" opacity=\".5\" filter=\"url(#dBl)\"/></g>"
    },
    {
     "id": "aisladores",
     "x": 558.7,
     "y": 257,
     "lx": 638.7,
     "ly": 297,
     "apl": "ceramica",
     "m": [
      "caolinita",
      "illita"
     ],
     "es": {
      "n": "Aisladores de alta tensión",
      "a": "Caolín y arcillas de bola (porcelana eléctrica)",
      "t": "Los aisladores que sujetan los cables de las líneas eléctricas son de porcelana: caolín, arcillas plásticas, feldespato y alúmina cocidos a alta temperatura. El resultado no conduce la electricidad, resiste esfuerzos mecánicos y aguanta la intemperie durante décadas.",
      "s": "La forma de disco con faldones alarga el camino que tendría que recorrer una descarga por la superficie mojada."
     },
     "en": {
      "n": "High-voltage insulators",
      "a": "Kaolin and ball clays (electrical porcelain)",
      "t": "The insulators that hold power-line cables are made of porcelain: kaolin, plastic clays, feldspar and alumina fired at high temperature. The result does not conduct electricity, withstands mechanical loads and lasts outdoors for decades.",
      "s": "The disc shape with skirts lengthens the path a discharge would have to travel over the wet surface."
     },
     "dib": "<g filter=\"url(#rmaterialessh)\"><path d=\"M556.6666666666667 265.0H776.6666666666667\" stroke=\"#7b7f83\" stroke-width=\"6\"/><path d=\"M666.6666666666667 268.0V283.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M636.6666666666667 293.0Q666.6666666666667 279.0 696.6666666666667 293.0Q666.6666666666667 301.0 636.6666666666667 293.0Z\" fill=\"url(#rmaterialesa9634a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M666.6666666666667 293.0v10\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M636.6666666666667 311.0Q666.6666666666667 297.0 696.6666666666667 311.0Q666.6666666666667 319.0 636.6666666666667 311.0Z\" fill=\"url(#rmaterialesa9634a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M666.6666666666667 311.0v10\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M636.6666666666667 329.0Q666.6666666666667 315.0 696.6666666666667 329.0Q666.6666666666667 337.0 636.6666666666667 329.0Z\" fill=\"url(#rmaterialesa9634a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M666.6666666666667 329.0v10\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M636.6666666666667 347.0Q666.6666666666667 333.0 696.6666666666667 347.0Q666.6666666666667 355.0 636.6666666666667 347.0Z\" fill=\"url(#rmaterialesa9634a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M666.6666666666667 347.0v10\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M636.6666666666667 365.0Q666.6666666666667 351.0 696.6666666666667 365.0Q666.6666666666667 373.0 636.6666666666667 365.0Z\" fill=\"url(#rmaterialesa9634a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M666.6666666666667 365.0v10\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M636.6666666666667 383.0Q666.6666666666667 369.0 696.6666666666667 383.0Q666.6666666666667 391.0 636.6666666666667 383.0Z\" fill=\"url(#rmaterialesa9634a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M666.6666666666667 383.0v10\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M636.6666666666667 401.0Q666.6666666666667 387.0 696.6666666666667 401.0Q666.6666666666667 409.0 636.6666666666667 401.0Z\" fill=\"url(#rmaterialesa9634a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M666.6666666666667 401.0v10\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M636.6666666666667 419.0Q666.6666666666667 405.0 696.6666666666667 419.0Q666.6666666666667 427.0 636.6666666666667 419.0Z\" fill=\"url(#rmaterialesa9634a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M666.6666666666667 419.0v10\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M666.6666666666667 427.0V439.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M576.6666666666667 441.0Q666.6666666666667 431.0 766.6666666666667 441.0\" fill=\"none\" stroke=\"#5b5753\" stroke-width=\"3\"/><path d=\"M640.666 291Q666.666 281 692.666 291\" stroke=\"#fff\" stroke-width=\"1.6\" opacity=\".55\" fill=\"none\"/><path d=\"M640.666 309Q666.666 299 692.666 309\" stroke=\"#fff\" stroke-width=\"1.6\" opacity=\".55\" fill=\"none\"/><path d=\"M640.666 327Q666.666 317 692.666 327\" stroke=\"#fff\" stroke-width=\"1.6\" opacity=\".55\" fill=\"none\"/><path d=\"M640.666 345Q666.666 335 692.666 345\" stroke=\"#fff\" stroke-width=\"1.6\" opacity=\".55\" fill=\"none\"/><path d=\"M640.666 363Q666.666 353 692.666 363\" stroke=\"#fff\" stroke-width=\"1.6\" opacity=\".55\" fill=\"none\"/><path d=\"M640.666 381Q666.666 371 692.666 381\" stroke=\"#fff\" stroke-width=\"1.6\" opacity=\".55\" fill=\"none\"/><path d=\"M640.666 399Q666.666 389 692.666 399\" stroke=\"#fff\" stroke-width=\"1.6\" opacity=\".55\" fill=\"none\"/><path d=\"M640.666 417Q666.666 407 692.666 417\" stroke=\"#fff\" stroke-width=\"1.6\" opacity=\".55\" fill=\"none\"/><rect x=\"660.666\" y=\"275\" width=\"12\" height=\"10\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><rect x=\"660.666\" y=\"431\" width=\"12\" height=\"8\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/></g>"
    }
   ],
   "cifras": [
    {
     "v": "1 nm",
     "es": "Espesor de una lámina de montmorillonita, la base de los nanocompuestos.",
     "en": "Thickness of a montmorillonite layer, the basis of nanocomposites.",
     "m": "montmorillonita"
    },
    {
     "v": "≈ 5 %",
     "es": "Nanoarcilla que basta para hacer un plástico más rígido, ligero y resistente al calor.",
     "en": "Nanoclay needed to make a plastic stiffer, lighter and more heat-resistant."
    },
    {
     "v": "Años 90",
     "es": "Cuando se instaló en un coche japonés una de las primeras piezas de nanocompuesto de arcilla.",
     "en": "When one of the first clay-nanocomposite parts was fitted to a Japanese car.",
     "en_v": "1990s"
    },
    {
     "v": "Miles",
     "es": "Canales finísimos del panal cerámico de cordierita de un catalizador de coche.",
     "en": "Very fine channels in the cordierite ceramic honeycomb of a car catalytic converter.",
     "en_v": "Thousands"
    },
    {
     "v": "× 20",
     "es": "La vermiculita puede expandirse hasta unas veinte veces al calentarla: así se fabrican aislantes y protecciones contra el fuego.",
     "en": "Vermiculite can expand up to about twenty times when heated: that is how insulation and fire protection are made.",
     "m": "vermiculita"
    },
    {
     "v": "≈ 750 m²",
     "es": "Superficie de un gramo de montmorillonita, contando sus láminas: casi tres pistas de tenis.",
     "en": "Surface area of one gram of montmorillonite, counting its layers: almost three tennis courts.",
     "m": "montmorillonita"
    }
   ]
  },
  {
   "id": "salud",
   "es": "Biomedicina y salud",
   "en": "Biomedicine and health",
   "icono": "<path d=\"M10 40l20-20a8 8 0 0 1 12 12L22 52a8 8 0 0 1-12-12z\"/><path d=\"M20 30l12 12\"/><circle cx=\"48\" cy=\"16\" r=\"3\"/><circle cx=\"54\" cy=\"26\" r=\"2\"/>",
   "fondo": "<defs><linearGradient id=\"rsaludf7f5ef\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f9f7f0\"/><stop offset=\".55\" stop-color=\"#f7f5ef\"/><stop offset=\"1\" stop-color=\"#ccc8c2\"/></linearGradient><linearGradient id=\"rsaludf6e9e6\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f9eeea\"/><stop offset=\".55\" stop-color=\"#f6e9e6\"/><stop offset=\"1\" stop-color=\"#cbbfbb\"/></linearGradient><linearGradient id=\"rsaludc4584e\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d5867c\"/><stop offset=\".55\" stop-color=\"#c4584e\"/><stop offset=\"1\" stop-color=\"#a34b42\"/></linearGradient><linearGradient id=\"rsaludc9ced2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d8dbdc\"/><stop offset=\".55\" stop-color=\"#c9ced2\"/><stop offset=\"1\" stop-color=\"#a7a9ab\"/></linearGradient><linearGradient id=\"rsalud9aa0a5\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b6babb\"/><stop offset=\".55\" stop-color=\"#9aa0a5\"/><stop offset=\"1\" stop-color=\"#818487\"/></linearGradient><linearGradient id=\"rsaludeef4f1\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f3f6f2\"/><stop offset=\".55\" stop-color=\"#eef4f1\"/><stop offset=\"1\" stop-color=\"#c4c8c4\"/></linearGradient><linearGradient id=\"rsalud3b3733\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#726e69\"/><stop offset=\".55\" stop-color=\"#3b3733\"/><stop offset=\"1\" stop-color=\"#35302c\"/></linearGradient><linearGradient id=\"rsalude6ddd0\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ede6da\"/><stop offset=\".55\" stop-color=\"#e6ddd0\"/><stop offset=\"1\" stop-color=\"#beb5aa\"/></linearGradient><linearGradient id=\"rsaludf6f1e8\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f9f4eb\"/><stop offset=\".55\" stop-color=\"#f6f1e8\"/><stop offset=\"1\" stop-color=\"#cbc5bd\"/></linearGradient><linearGradient id=\"rsaludb84a3a\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#cc7c6e\"/><stop offset=\".55\" stop-color=\"#b84a3a\"/><stop offset=\"1\" stop-color=\"#994032\"/></linearGradient><linearGradient id=\"rsalude8b9ae\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#eeccc2\"/><stop offset=\".55\" stop-color=\"#e8b9ae\"/><stop offset=\"1\" stop-color=\"#c0988e\"/></linearGradient><linearGradient id=\"rsalud7fa36b\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a3bc91\"/><stop offset=\".55\" stop-color=\"#7fa36b\"/><stop offset=\"1\" stop-color=\"#6c8759\"/></linearGradient><linearGradient id=\"rsaludfbfbf8\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fcfbf7\"/><stop offset=\".55\" stop-color=\"#fbfbf8\"/><stop offset=\"1\" stop-color=\"#cfcdca\"/></linearGradient><linearGradient id=\"rsaludeef3ef\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f3f6f0\"/><stop offset=\".55\" stop-color=\"#eef3ef\"/><stop offset=\"1\" stop-color=\"#c4c7c2\"/></linearGradient><linearGradient id=\"rsalud7d8f87\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a1aea6\"/><stop offset=\".55\" stop-color=\"#7d8f87\"/><stop offset=\"1\" stop-color=\"#6a776f\"/></linearGradient><linearGradient id=\"rsaludd8cfbf\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e3dcce\"/><stop offset=\".55\" stop-color=\"#d8cfbf\"/><stop offset=\"1\" stop-color=\"#b3aa9c\"/></linearGradient><linearGradient id=\"rsaludfcfcfa\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fdfcf8\"/><stop offset=\".55\" stop-color=\"#fcfcfa\"/><stop offset=\"1\" stop-color=\"#d0cecb\"/></linearGradient><linearGradient id=\"rsalud7b6853\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a09180\"/><stop offset=\".55\" stop-color=\"#7b6853\"/><stop offset=\"1\" stop-color=\"#685846\"/></linearGradient><filter id=\"rsaludsh\" x=\"-10%\" y=\"-10%\" width=\"125%\" height=\"130%\"><feDropShadow dx=\"1.6\" dy=\"2.2\" stdDeviation=\"1.8\" flood-color=\"#2a1f15\" flood-opacity=\".22\"/></filter><radialGradient id=\"rsaludluz\" cx=\".2\" cy=\".1\" r=\".9\"><stop offset=\"0\" stop-color=\"rgba(255,250,235,.28)\"/><stop offset=\"1\" stop-color=\"rgba(255,250,235,0)\"/></radialGradient></defs><defs><linearGradient id=\"dCr\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#8e959b\"/><stop offset=\"0.3\" stop-color=\"#f4f6f7\"/><stop offset=\"0.55\" stop-color=\"#b7bec4\"/><stop offset=\"1\" stop-color=\"#6f767c\"/></linearGradient><linearGradient id=\"dCrV\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f4f6f7\"/><stop offset=\"1\" stop-color=\"#8e959b\"/></linearGradient><linearGradient id=\"dVid\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c9dbe3\"/><stop offset=\"0.35\" stop-color=\"#f4f9fb\"/><stop offset=\"0.6\" stop-color=\"#d7e5ea\"/><stop offset=\"1\" stop-color=\"#a9c0c9\"/></linearGradient><linearGradient id=\"dGoma\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#5a5550\"/><stop offset=\"0.4\" stop-color=\"#2e2b28\"/><stop offset=\"1\" stop-color=\"#1d1b19\"/></linearGradient><linearGradient id=\"dAmar\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e9b949\"/><stop offset=\"0.4\" stop-color=\"#f7d77a\"/><stop offset=\"1\" stop-color=\"#b88a25\"/></linearGradient><linearGradient id=\"dRojo\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c2464a\"/><stop offset=\"1\" stop-color=\"#6e1c20\"/></linearGradient><linearGradient id=\"dVerde\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#86a272\"/><stop offset=\"1\" stop-color=\"#4f6a41\"/></linearGradient><linearGradient id=\"dHierba\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#93ad78\"/><stop offset=\"1\" stop-color=\"#6c8757\"/></linearGradient><linearGradient id=\"dMadera\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a98763\"/><stop offset=\"1\" stop-color=\"#7a5a3e\"/></linearGradient><linearGradient id=\"dBlanco\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#dcdad3\"/></linearGradient><linearGradient id=\"dLlama\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff2b0\"/><stop offset=\"0.5\" stop-color=\"#f6a33a\"/><stop offset=\"1\" stop-color=\"#d1491f\"/></linearGradient><linearGradient id=\"dAzul\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7aa6c9\"/><stop offset=\"1\" stop-color=\"#355f86\"/></linearGradient><linearGradient id=\"dEsp\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#10131c\"/><stop offset=\"1\" stop-color=\"#2a2f3d\"/></linearGradient><filter id=\"dBl\"><feGaussianBlur stdDeviation=\"1.2\"/></filter><filter id=\"dBl3\" x=\"-40%\" y=\"-40%\" width=\"180%\" height=\"180%\"><feGaussianBlur stdDeviation=\"3\"/></filter></defs><rect width=\"800\" height=\"460\" fill=\"#f6f4f0\"/><rect x=\"10.0\" y=\"10.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect x=\"273.3\" y=\"10.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect x=\"536.7\" y=\"10.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect x=\"10.0\" y=\"235.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect x=\"273.3\" y=\"235.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect x=\"536.7\" y=\"235.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect width=\"800\" height=\"460\" fill=\"url(#rsaludluz)\" pointer-events=\"none\"/>",
   "items": [
    {
     "id": "hemostatico",
     "x": 32,
     "y": 32,
     "lx": 50,
     "ly": 102,
     "apl": "farmacia",
     "m": [
      "caolinita"
     ],
     "es": {
      "n": "Apósitos hemostáticos",
      "a": "Caolín",
      "t": "Algunas gasas para hemorragias graves están impregnadas de caolín. Al contacto con la sangre, la arcilla activa el factor XII, la proteína que pone en marcha la coagulación, y el coágulo se forma mucho antes.",
      "s": "Son el apósito de referencia en la atención a heridos de las fuerzas armadas de Estados Unidos."
     },
     "en": {
      "n": "Haemostatic dressings",
      "a": "Kaolin",
      "t": "Some gauzes for severe bleeding are impregnated with kaolin. On contact with blood the clay activates factor XII, the protein that starts coagulation, and a clot forms much sooner.",
      "s": "They are the reference dressing for treating casualties in the US armed forces."
     },
     "dib": "<g filter=\"url(#rsaludsh)\"><ellipse cx=\"85.0\" cy=\"182\" rx=\"58\" ry=\"3\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><rect x=\"30.0\" y=\"100.0\" width=\"110\" height=\"80\" fill=\"url(#rsaludf7f5ef)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M30.0 106.0H140.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M30.0 114.0H140.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M30.0 122.0H140.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M30.0 130.0H140.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M30.0 138.0H140.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M30.0 146.0H140.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M30.0 154.0H140.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M30.0 162.0H140.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M30.0 170.0H140.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M30.0 178.0H140.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M36.0 100.0V180.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M44.0 100.0V180.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M52.0 100.0V180.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M60.0 100.0V180.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M68.0 100.0V180.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M76.0 100.0V180.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M84.0 100.0V180.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M92.0 100.0V180.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M100.0 100.0V180.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M108.0 100.0V180.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M116.0 100.0V180.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M124.0 100.0V180.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><path d=\"M132.0 100.0V180.0\" stroke=\"#d9d4c8\" stroke-width=\"1\"/><rect x=\"30.0\" y=\"100.0\" width=\"110\" height=\"80\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><clipPath id=\"cHe\"><circle cx=\"215.0\" cy=\"115.0\" r=\"58\"/></clipPath><circle cx=\"215.0\" cy=\"115.0\" r=\"58\" fill=\"#fff\"/><g clip-path=\"url(#cHe)\"><rect x=\"150.0\" y=\"50.0\" width=\"130\" height=\"130\" fill=\"url(#rsaludf6e9e6)\"/><ellipse cx=\"160.0\" cy=\"70.0\" rx=\"9\" ry=\"5\" fill=\"url(#rsaludc4584e)\" stroke=\"#8a2f28\" stroke-width=\"1\" transform=\"rotate(0 160.0 70.0)\"/><ellipse cx=\"197.0\" cy=\"123.0\" rx=\"9\" ry=\"5\" fill=\"url(#rsaludc4584e)\" stroke=\"#8a2f28\" stroke-width=\"1\" transform=\"rotate(47 197.0 123.0)\"/><ellipse cx=\"234.0\" cy=\"76.0\" rx=\"9\" ry=\"5\" fill=\"url(#rsaludc4584e)\" stroke=\"#8a2f28\" stroke-width=\"1\" transform=\"rotate(94 234.0 76.0)\"/><ellipse cx=\"161.0\" cy=\"129.0\" rx=\"9\" ry=\"5\" fill=\"url(#rsaludc4584e)\" stroke=\"#8a2f28\" stroke-width=\"1\" transform=\"rotate(141 161.0 129.0)\"/><ellipse cx=\"198.0\" cy=\"82.0\" rx=\"9\" ry=\"5\" fill=\"url(#rsaludc4584e)\" stroke=\"#8a2f28\" stroke-width=\"1\" transform=\"rotate(8 198.0 82.0)\"/><ellipse cx=\"235.0\" cy=\"135.0\" rx=\"9\" ry=\"5\" fill=\"url(#rsaludc4584e)\" stroke=\"#8a2f28\" stroke-width=\"1\" transform=\"rotate(55 235.0 135.0)\"/><ellipse cx=\"162.0\" cy=\"88.0\" rx=\"9\" ry=\"5\" fill=\"url(#rsaludc4584e)\" stroke=\"#8a2f28\" stroke-width=\"1\" transform=\"rotate(102 162.0 88.0)\"/><ellipse cx=\"199.0\" cy=\"141.0\" rx=\"9\" ry=\"5\" fill=\"url(#rsaludc4584e)\" stroke=\"#8a2f28\" stroke-width=\"1\" transform=\"rotate(149 199.0 141.0)\"/><ellipse cx=\"236.0\" cy=\"94.0\" rx=\"9\" ry=\"5\" fill=\"url(#rsaludc4584e)\" stroke=\"#8a2f28\" stroke-width=\"1\" transform=\"rotate(16 236.0 94.0)\"/><ellipse cx=\"163.0\" cy=\"147.0\" rx=\"9\" ry=\"5\" fill=\"url(#rsaludc4584e)\" stroke=\"#8a2f28\" stroke-width=\"1\" transform=\"rotate(63 163.0 147.0)\"/><ellipse cx=\"200.0\" cy=\"100.0\" rx=\"9\" ry=\"5\" fill=\"url(#rsaludc4584e)\" stroke=\"#8a2f28\" stroke-width=\"1\" transform=\"rotate(110 200.0 100.0)\"/><ellipse cx=\"237.0\" cy=\"153.0\" rx=\"9\" ry=\"5\" fill=\"url(#rsaludc4584e)\" stroke=\"#8a2f28\" stroke-width=\"1\" transform=\"rotate(157 237.0 153.0)\"/><ellipse cx=\"164.0\" cy=\"106.0\" rx=\"9\" ry=\"5\" fill=\"url(#rsaludc4584e)\" stroke=\"#8a2f28\" stroke-width=\"1\" transform=\"rotate(24 164.0 106.0)\"/><ellipse cx=\"201.0\" cy=\"159.0\" rx=\"9\" ry=\"5\" fill=\"url(#rsaludc4584e)\" stroke=\"#8a2f28\" stroke-width=\"1\" transform=\"rotate(71 201.0 159.0)\"/><path d=\"M160.0 60.0q40 14 110 -8\" fill=\"none\" stroke=\"#e8d27a\" stroke-width=\".95\"/><path d=\"M160.0 82.0q40 14 110 -8\" fill=\"none\" stroke=\"#e8d27a\" stroke-width=\".95\"/><path d=\"M160.0 104.0q40 14 110 -8\" fill=\"none\" stroke=\"#e8d27a\" stroke-width=\".95\"/><path d=\"M160.0 126.0q40 14 110 -8\" fill=\"none\" stroke=\"#e8d27a\" stroke-width=\".95\"/><path d=\"M160.0 148.0q40 14 110 -8\" fill=\"none\" stroke=\"#e8d27a\" stroke-width=\".95\"/><path d=\"M160.0 170.0q40 14 110 -8\" fill=\"none\" stroke=\"#e8d27a\" stroke-width=\".95\"/><line x1=\"201.6\" y1=\"122.2\" x2=\"218.9\" y2=\"120.9\" stroke=\"#f1efe8\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"210.0\" y1=\"124.5\" x2=\"221.5\" y2=\"124.8\" stroke=\"#f1efe8\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"223.1\" y1=\"149.4\" x2=\"232.9\" y2=\"145.1\" stroke=\"#f1efe8\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"169.6\" y1=\"155.4\" x2=\"178.5\" y2=\"142.7\" stroke=\"#f1efe8\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"255.8\" y1=\"164.3\" x2=\"270.6\" y2=\"167.9\" stroke=\"#f1efe8\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"176.5\" y1=\"67.3\" x2=\"185.0\" y2=\"56.0\" stroke=\"#f1efe8\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"178.9\" y1=\"87.0\" x2=\"189.1\" y2=\"86.2\" stroke=\"#f1efe8\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"202.3\" y1=\"150.6\" x2=\"215.8\" y2=\"154.7\" stroke=\"#f1efe8\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"208.9\" y1=\"135.9\" x2=\"221.1\" y2=\"129.8\" stroke=\"#f1efe8\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"257.2\" y1=\"166.0\" x2=\"272.3\" y2=\"173.1\" stroke=\"#f1efe8\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"192.7\" y1=\"90.1\" x2=\"200.4\" y2=\"80.4\" stroke=\"#f1efe8\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"233.5\" y1=\"106.0\" x2=\"249.8\" y2=\"102.1\" stroke=\"#f1efe8\" stroke-width=\"3.2\" stroke-linecap=\"round\"/></g><circle cx=\"215.0\" cy=\"115.0\" r=\"58\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.15\"/><circle cx=\"120.0\" cy=\"140.0\" r=\"8\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><line x1=\"120.0\" y1=\"140.0\" x2=\"158.0\" y2=\"128.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><rect x=\"38.0\" y=\"62\" width=\"70\" height=\"32\" rx=\"3\" fill=\"url(#dBlanco)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M66.0 70h14v6h6v8h-6v6h-14v-6h-6v-8h6z\" fill=\"url(#dRojo)\" transform=\"translate(-3 -2) scale(1)\"/></g>"
    },
    {
     "id": "biotinta",
     "x": 295.3,
     "y": 32,
     "lx": 385.3,
     "ly": 50,
     "apl": "farmacia",
     "m": [
      "hectorita",
      "halloysita"
     ],
     "es": {
      "n": "Biotintas para impresión 3D de tejidos",
      "a": "Laponita (hectorita sintética), montmorillonita y halloysita",
      "t": "En la bioimpresión 3D se depositan capa a capa hidrogeles con células para fabricar andamios de tejido. Las nanoarcillas hacen que la tinta fluya al salir de la boquilla y conserve después su forma, la refuerzan y, en el caso del hueso, favorecen su formación.",
      "s": "La laponita forma en agua una estructura en «castillo de naipes» que le da su comportamiento de gel."
     },
     "en": {
      "n": "Bioinks for 3D tissue printing",
      "a": "Laponite (synthetic hectorite), montmorillonite and halloysite",
      "t": "In 3D bioprinting, cell-laden hydrogels are deposited layer by layer to build tissue scaffolds. Nanoclays make the ink flow out of the nozzle and then keep its shape, reinforce it and, for bone, help it to form.",
      "s": "In water, Laponite forms a \"house of cards\" structure that gives it its gel behaviour."
     },
     "dib": "<g filter=\"url(#rsaludsh)\"><rect x=\"383.33333333333337\" y=\"30.0\" width=\"40\" height=\"60\" rx=\"4\" fill=\"url(#rsaludc9ced2)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M395.33333333333337 90.0L403.33333333333337 114.0L411.33333333333337 90.0Z\" fill=\"url(#rsalud9aa0a5)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M313.33333333333337 160.0\" /><line x1=\"323.33333333333337\" y1=\"190.0\" x2=\"483.33333333333337\" y2=\"190.0\" stroke=\"#7fae9c\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"333.33333333333337\" y1=\"188.0\" x2=\"333.33333333333337\" y2=\"188.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"361.33333333333337\" y1=\"188.0\" x2=\"361.33333333333337\" y2=\"188.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"389.33333333333337\" y1=\"188.0\" x2=\"389.33333333333337\" y2=\"188.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"417.33333333333337\" y1=\"188.0\" x2=\"417.33333333333337\" y2=\"188.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"445.33333333333337\" y1=\"188.0\" x2=\"445.33333333333337\" y2=\"188.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"473.33333333333337\" y1=\"188.0\" x2=\"473.33333333333337\" y2=\"188.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"329.33333333333337\" y1=\"180.0\" x2=\"489.33333333333337\" y2=\"180.0\" stroke=\"#7fae9c\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"339.33333333333337\" y1=\"178.0\" x2=\"339.33333333333337\" y2=\"178.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"367.33333333333337\" y1=\"178.0\" x2=\"367.33333333333337\" y2=\"178.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"395.33333333333337\" y1=\"178.0\" x2=\"395.33333333333337\" y2=\"178.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"423.33333333333337\" y1=\"178.0\" x2=\"423.33333333333337\" y2=\"178.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"451.33333333333337\" y1=\"178.0\" x2=\"451.33333333333337\" y2=\"178.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"479.33333333333337\" y1=\"178.0\" x2=\"479.33333333333337\" y2=\"178.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"335.33333333333337\" y1=\"170.0\" x2=\"495.33333333333337\" y2=\"170.0\" stroke=\"#7fae9c\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"345.33333333333337\" y1=\"168.0\" x2=\"345.33333333333337\" y2=\"168.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"373.33333333333337\" y1=\"168.0\" x2=\"373.33333333333337\" y2=\"168.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"401.33333333333337\" y1=\"168.0\" x2=\"401.33333333333337\" y2=\"168.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"429.33333333333337\" y1=\"168.0\" x2=\"429.33333333333337\" y2=\"168.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"457.33333333333337\" y1=\"168.0\" x2=\"457.33333333333337\" y2=\"168.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"485.33333333333337\" y1=\"168.0\" x2=\"485.33333333333337\" y2=\"168.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"341.33333333333337\" y1=\"160.0\" x2=\"501.33333333333337\" y2=\"160.0\" stroke=\"#7fae9c\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"351.33333333333337\" y1=\"158.0\" x2=\"351.33333333333337\" y2=\"158.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"379.33333333333337\" y1=\"158.0\" x2=\"379.33333333333337\" y2=\"158.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"407.33333333333337\" y1=\"158.0\" x2=\"407.33333333333337\" y2=\"158.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"435.33333333333337\" y1=\"158.0\" x2=\"435.33333333333337\" y2=\"158.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"463.33333333333337\" y1=\"158.0\" x2=\"463.33333333333337\" y2=\"158.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"491.33333333333337\" y1=\"158.0\" x2=\"491.33333333333337\" y2=\"158.0\" stroke=\"#5f8f7c\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M403.33333333333337 114.0V160.0\" stroke=\"#7fae9c\" stroke-width=\"4\" stroke-dasharray=\"2 3\"/><clipPath id=\"cLa\"><circle cx=\"481.33333333333337\" cy=\"72.0\" r=\"34\"/></clipPath><circle cx=\"481.33333333333337\" cy=\"72.0\" r=\"34\" fill=\"#fff\"/><g clip-path=\"url(#cLa)\"><rect x=\"443.33333333333337\" y=\"34.0\" width=\"80\" height=\"80\" fill=\"url(#rsaludeef4f1)\"/><ellipse cx=\"453.33333333333337\" cy=\"44.0\" rx=\"9\" ry=\"2.2\" fill=\"url(#rsalud3b3733)\" transform=\"rotate(0 453.33333333333337 44.0)\"/><ellipse cx=\"482.33333333333337\" cy=\"85.0\" rx=\"9\" ry=\"2.2\" fill=\"url(#rsalud3b3733)\" transform=\"rotate(61 482.33333333333337 85.0)\"/><ellipse cx=\"511.33333333333337\" cy=\"64.0\" rx=\"9\" ry=\"2.2\" fill=\"url(#rsalud3b3733)\" transform=\"rotate(122 511.33333333333337 64.0)\"/><ellipse cx=\"478.33333333333337\" cy=\"105.0\" rx=\"9\" ry=\"2.2\" fill=\"url(#rsalud3b3733)\" transform=\"rotate(3 478.33333333333337 105.0)\"/><ellipse cx=\"507.33333333333337\" cy=\"84.0\" rx=\"9\" ry=\"2.2\" fill=\"url(#rsalud3b3733)\" transform=\"rotate(64 507.33333333333337 84.0)\"/><ellipse cx=\"474.33333333333337\" cy=\"63.0\" rx=\"9\" ry=\"2.2\" fill=\"url(#rsalud3b3733)\" transform=\"rotate(125 474.33333333333337 63.0)\"/><ellipse cx=\"503.33333333333337\" cy=\"104.0\" rx=\"9\" ry=\"2.2\" fill=\"url(#rsalud3b3733)\" transform=\"rotate(6 503.33333333333337 104.0)\"/><ellipse cx=\"470.33333333333337\" cy=\"83.0\" rx=\"9\" ry=\"2.2\" fill=\"url(#rsalud3b3733)\" transform=\"rotate(67 470.33333333333337 83.0)\"/><ellipse cx=\"499.33333333333337\" cy=\"62.0\" rx=\"9\" ry=\"2.2\" fill=\"url(#rsalud3b3733)\" transform=\"rotate(128 499.33333333333337 62.0)\"/><ellipse cx=\"466.33333333333337\" cy=\"103.0\" rx=\"9\" ry=\"2.2\" fill=\"url(#rsalud3b3733)\" transform=\"rotate(9 466.33333333333337 103.0)\"/><ellipse cx=\"495.33333333333337\" cy=\"82.0\" rx=\"9\" ry=\"2.2\" fill=\"url(#rsalud3b3733)\" transform=\"rotate(70 495.33333333333337 82.0)\"/><ellipse cx=\"462.33333333333337\" cy=\"61.0\" rx=\"9\" ry=\"2.2\" fill=\"url(#rsalud3b3733)\" transform=\"rotate(131 462.33333333333337 61.0)\"/><ellipse cx=\"491.33333333333337\" cy=\"102.0\" rx=\"9\" ry=\"2.2\" fill=\"url(#rsalud3b3733)\" transform=\"rotate(12 491.33333333333337 102.0)\"/><ellipse cx=\"458.33333333333337\" cy=\"81.0\" rx=\"9\" ry=\"2.2\" fill=\"url(#rsalud3b3733)\" transform=\"rotate(73 458.33333333333337 81.0)\"/><ellipse cx=\"487.33333333333337\" cy=\"60.0\" rx=\"9\" ry=\"2.2\" fill=\"url(#rsalud3b3733)\" transform=\"rotate(134 487.33333333333337 60.0)\"/><ellipse cx=\"454.33333333333337\" cy=\"101.0\" rx=\"9\" ry=\"2.2\" fill=\"url(#rsalud3b3733)\" transform=\"rotate(15 454.33333333333337 101.0)\"/></g><circle cx=\"481.33333333333337\" cy=\"72.0\" r=\"34\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.15\"/><path d=\"M313.333 24H493.333\" stroke=\"url(#dCr)\" stroke-width=\"6\"/><path d=\"M317.333 24V206M489.333 24V206\" stroke=\"#9aa0a5\" stroke-width=\"3\"/><rect x=\"387.333\" y=\"40\" width=\"32\" height=\"24\" rx=\"3\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><rect x=\"389.333\" y=\"50\" width=\"28\" height=\"12\" fill=\"#e8b9ae\" opacity=\".8\"/><ellipse cx=\"403.333\" cy=\"196\" rx=\"90\" ry=\"3\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/></g>"
    },
    {
     "id": "halloysita",
     "x": 558.7,
     "y": 32,
     "lx": 600.7,
     "ly": 100,
     "apl": "farmacia",
     "m": [
      "halloysita"
     ],
     "es": {
      "n": "Nanotubos para liberar fármacos",
      "a": "Halloysita",
      "t": "La halloysita es una arcilla que se enrolla formando nanotubos huecos. Su interior puede cargarse con fármacos, antisépticos o anticorrosivos que salen poco a poco por los extremos, lo que permite dosis más prolongadas y localizadas.",
      "s": "Su cavidad interior mide unos 15 nanómetros, unas cinco mil veces menos que el grosor de un cabello."
     },
     "en": {
      "n": "Nanotubes for drug release",
      "a": "Halloysite",
      "t": "Halloysite is a clay that rolls up into hollow nanotubes. Its interior can be loaded with drugs, antiseptics or anticorrosives that leave slowly through the ends, allowing longer and more localised doses.",
      "s": "Its inner cavity is about 15 nanometres across, some five thousand times less than the thickness of a hair."
     },
     "dib": "<g filter=\"url(#rsaludsh)\"><path d=\"M580.6 110.9L725.5 72.1A6 14 -15 0 1 732.7 99.1L587.8 137.9A6 14 -15 0 1 580.6 110.9Z\" fill=\"url(#rsalude6ddd0)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M582.7 118.6L727.6 79.8M585.8 130.2L730.7 91.4\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><ellipse cx=\"729.1\" cy=\"85.6\" rx=\"6\" ry=\"14\" transform=\"rotate(-15 729.1 85.6)\" fill=\"url(#rsaludf6f1e8)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"593.9\" cy=\"121.8\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"605.5\" cy=\"118.7\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"617.1\" cy=\"115.6\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"628.7\" cy=\"112.5\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"640.2\" cy=\"109.4\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"651.8\" cy=\"106.3\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"663.4\" cy=\"103.2\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"675.0\" cy=\"100.1\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"686.6\" cy=\"97.0\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"698.2\" cy=\"93.9\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"709.8\" cy=\"90.8\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"721.4\" cy=\"87.7\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"747.6666666666667\" cy=\"74.0\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"757.6666666666667\" cy=\"68.0\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"753.6666666666667\" cy=\"82.0\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"765.6666666666667\" cy=\"76.0\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><path d=\"M594.2 148.5L703.1 163.8A6 14 8 0 1 699.2 191.5L590.3 176.2A6 14 8 0 1 594.2 148.5Z\" fill=\"url(#rsalude6ddd0)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M593.0 156.4L702.0 171.7M591.4 168.3L700.3 183.6\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><ellipse cx=\"701.1\" cy=\"177.7\" rx=\"6\" ry=\"14\" transform=\"rotate(8 701.1 177.7)\" fill=\"url(#rsaludf6f1e8)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"602.1\" cy=\"163.7\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"614.0\" cy=\"165.4\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"625.9\" cy=\"167.1\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"637.8\" cy=\"168.7\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"649.6\" cy=\"170.4\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"661.5\" cy=\"172.1\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"673.4\" cy=\"173.8\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/><circle cx=\"685.3\" cy=\"175.4\" r=\"2.2\" fill=\"url(#rsaludb84a3a)\"/></g>"
    },
    {
     "id": "antidiarreico",
     "x": 32,
     "y": 257,
     "lx": 66,
     "ly": 319,
     "apl": "farmacia",
     "m": [
      "montmorillonita",
      "palygorskita",
      "caolinita"
     ],
     "es": {
      "n": "Antidiarreicos",
      "a": "Esmectita (diosmectita), palygorskita y caolín",
      "t": "Estas arcillas recubren la mucosa intestinal y retienen en su superficie agua, toxinas y algunos microorganismos. Por eso forman parte de medicamentos contra la diarrea que se toman en polvo disuelto en agua.",
      "s": "El uso medicinal de las arcillas es muy antiguo: ya lo recogen textos de Mesopotamia, Egipto y la Grecia clásica."
     },
     "en": {
      "n": "Antidiarrhoeals",
      "a": "Smectite (diosmectite), palygorskite and kaolin",
      "t": "These clays coat the intestinal lining and hold water, toxins and some microorganisms on their surface. That is why they are found in antidiarrhoeal medicines taken as a powder dissolved in water.",
      "s": "The medicinal use of clays is very old: it already appears in texts from Mesopotamia, Egypt and classical Greece."
     },
     "dib": "<g filter=\"url(#rsaludsh)\"><path d=\"M20.0 425.0V385.0Q32.0 295.0 44.0 385.0V385.0Q66.0 295.0 78.0 385.0V385.0Q100.0 295.0 112.0 385.0V385.0Q134.0 295.0 146.0 385.0V385.0Q168.0 295.0 180.0 385.0V385.0Q202.0 295.0 214.0 385.0V385.0Q236.0 295.0 248.0 385.0V385.0H260.0V425.0Z\" fill=\"url(#rsalude8b9ae)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M20.0 381.0Q32.0 287.0 44.0 381.0Q66.0 287.0 78.0 381.0Q100.0 287.0 112.0 381.0Q134.0 287.0 146.0 381.0Q168.0 287.0 180.0 381.0Q202.0 287.0 214.0 381.0Q236.0 287.0 248.0 381.0\" fill=\"none\" stroke=\"#8a7a64\" stroke-width=\"5\" stroke-opacity=\".75\"/><path d=\"M20.0 425.0H260.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"275.0\" r=\"4\" fill=\"url(#rsalud7fa36b)\"/><circle cx=\"80.0\" cy=\"285.0\" r=\"4\" fill=\"url(#rsalud7fa36b)\"/><circle cx=\"110.0\" cy=\"295.0\" r=\"4\" fill=\"url(#rsalud7fa36b)\"/><circle cx=\"140.0\" cy=\"275.0\" r=\"4\" fill=\"url(#rsalud7fa36b)\"/><circle cx=\"170.0\" cy=\"285.0\" r=\"4\" fill=\"url(#rsalud7fa36b)\"/><circle cx=\"200.0\" cy=\"295.0\" r=\"4\" fill=\"url(#rsalud7fa36b)\"/><circle cx=\"230.0\" cy=\"275.0\" r=\"4\" fill=\"url(#rsalud7fa36b)\"/><path d=\"M30.0 375Q36.0 325 44.0 355\" stroke=\"#fff\" stroke-width=\"2\" opacity=\".35\" fill=\"none\"/><path d=\"M64.0 375Q70.0 325 78.0 355\" stroke=\"#fff\" stroke-width=\"2\" opacity=\".35\" fill=\"none\"/><path d=\"M98.0 375Q104.0 325 112.0 355\" stroke=\"#fff\" stroke-width=\"2\" opacity=\".35\" fill=\"none\"/><path d=\"M132.0 375Q138.0 325 146.0 355\" stroke=\"#fff\" stroke-width=\"2\" opacity=\".35\" fill=\"none\"/><path d=\"M166.0 375Q172.0 325 180.0 355\" stroke=\"#fff\" stroke-width=\"2\" opacity=\".35\" fill=\"none\"/><path d=\"M200.0 375Q206.0 325 214.0 355\" stroke=\"#fff\" stroke-width=\"2\" opacity=\".35\" fill=\"none\"/><path d=\"M234.0 375Q240.0 325 248.0 355\" stroke=\"#fff\" stroke-width=\"2\" opacity=\".35\" fill=\"none\"/></g>"
    },
    {
     "id": "excipientes",
     "x": 295.3,
     "y": 257,
     "lx": 339.3,
     "ly": 295,
     "apl": "farmacia",
     "m": [
      "talco",
      "caolinita",
      "montmorillonita"
     ],
     "es": {
      "n": "Excipientes, cremas y geles",
      "a": "Talco, caolín, bentonita y hectorita",
      "t": "Muchos comprimidos llevan minerales que ayudan a fabricarlos: el talco hace que el polvo fluya y no se pegue a las máquinas, y algunas arcillas sirven de relleno o ayudan a que la pastilla se deshaga. En agua, las esmectitas forman redes que espesan cremas, geles y suspensiones.",
      "s": "Las arcillas también se estudian para liberar fármacos poco a poco, guardándolos entre sus láminas."
     },
     "en": {
      "n": "Excipients, creams and gels",
      "a": "Talc, kaolin, bentonite and hectorite",
      "t": "Many tablets contain minerals that help to make them: talc makes the powder flow and stops it sticking to the machines, and some clays act as fillers or help the tablet break up. In water, smectites form networks that thicken creams, gels and suspensions.",
      "s": "Clays are also studied for releasing drugs slowly by storing them between their layers."
     },
     "dib": "<g filter=\"url(#rsaludsh)\"><ellipse cx=\"373.333\" cy=\"401\" rx=\"74\" ry=\"3\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><ellipse cx=\"492.333\" cy=\"397\" rx=\"32\" ry=\"2.5\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><path d=\"M303.33333333333337 355.0a70 26 0 0 1 140 0v20a70 26 0 0 1 -140 0z\" fill=\"url(#rsaludfbfbf8)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><ellipse cx=\"373.33333333333337\" cy=\"355.0\" rx=\"70\" ry=\"26\" fill=\"#fff\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M303.33333333333337 367.0a70 26 0 0 0 140 0\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><rect x=\"463.33333333333337\" y=\"325.0\" width=\"58\" height=\"70\" rx=\"6\" fill=\"url(#rsaludeef3ef)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"459.33333333333337\" y=\"315.0\" width=\"66\" height=\"14\" rx=\"3\" fill=\"url(#rsalud7d8f87)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><clipPath id=\"cTa\"><circle cx=\"378.33333333333337\" cy=\"295.0\" r=\"42\"/></clipPath><circle cx=\"378.33333333333337\" cy=\"295.0\" r=\"42\" fill=\"#fff\"/><g clip-path=\"url(#cTa)\"><rect x=\"333.33333333333337\" y=\"255.0\" width=\"90\" height=\"90\" fill=\"#fff\"/><circle cx=\"339.33333333333337\" cy=\"261.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><circle cx=\"362.33333333333337\" cy=\"292.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><circle cx=\"385.33333333333337\" cy=\"323.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><circle cx=\"408.33333333333337\" cy=\"274.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><circle cx=\"351.33333333333337\" cy=\"305.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><circle cx=\"374.33333333333337\" cy=\"336.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><circle cx=\"397.33333333333337\" cy=\"287.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><circle cx=\"340.33333333333337\" cy=\"318.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><circle cx=\"363.33333333333337\" cy=\"269.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><circle cx=\"386.33333333333337\" cy=\"300.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><circle cx=\"409.33333333333337\" cy=\"331.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><circle cx=\"352.33333333333337\" cy=\"282.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><circle cx=\"375.33333333333337\" cy=\"313.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><circle cx=\"398.33333333333337\" cy=\"264.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><circle cx=\"341.33333333333337\" cy=\"295.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><circle cx=\"364.33333333333337\" cy=\"326.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><circle cx=\"387.33333333333337\" cy=\"277.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><circle cx=\"410.33333333333337\" cy=\"308.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><circle cx=\"353.33333333333337\" cy=\"339.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><circle cx=\"376.33333333333337\" cy=\"290.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><circle cx=\"399.33333333333337\" cy=\"321.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><circle cx=\"342.33333333333337\" cy=\"272.0\" r=\"5\" fill=\"url(#rsaludd8cfbf)\" stroke=\"#8a7d6b\" stroke-width=\".8\"/><line x1=\"344.0\" y1=\"315.6\" x2=\"359.1\" y2=\"314.7\" stroke=\"#5a564f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"347.4\" y1=\"323.1\" x2=\"363.8\" y2=\"323.7\" stroke=\"#5a564f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"374.0\" y1=\"280.7\" x2=\"383.4\" y2=\"277.1\" stroke=\"#5a564f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"379.2\" y1=\"271.1\" x2=\"391.2\" y2=\"260.0\" stroke=\"#5a564f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"349.9\" y1=\"257.8\" x2=\"364.0\" y2=\"268.9\" stroke=\"#5a564f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"403.8\" y1=\"311.6\" x2=\"412.9\" y2=\"306.9\" stroke=\"#5a564f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"369.9\" y1=\"272.4\" x2=\"386.4\" y2=\"266.1\" stroke=\"#5a564f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"348.7\" y1=\"320.3\" x2=\"352.7\" y2=\"330.5\" stroke=\"#5a564f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"368.2\" y1=\"304.4\" x2=\"380.9\" y2=\"303.9\" stroke=\"#5a564f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"347.0\" y1=\"268.7\" x2=\"359.5\" y2=\"257.3\" stroke=\"#5a564f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"396.7\" y1=\"268.8\" x2=\"404.8\" y2=\"284.6\" stroke=\"#5a564f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"392.8\" y1=\"316.6\" x2=\"404.6\" y2=\"325.4\" stroke=\"#5a564f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"342.6\" y1=\"304.3\" x2=\"353.7\" y2=\"291.9\" stroke=\"#5a564f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"406.0\" y1=\"333.4\" x2=\"418.4\" y2=\"328.6\" stroke=\"#5a564f\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></g><circle cx=\"378.33333333333337\" cy=\"295.0\" r=\"42\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.15\"/><rect x=\"469.333\" y=\"339\" width=\"46\" height=\"30\" fill=\"url(#dBlanco)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><path d=\"M475.333 347h34M475.333 355h24\" stroke=\"#7d8f87\" stroke-width=\"1.4\"/><path d=\"M468.333 331L468.333 391\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\"0.6\" filter=\"url(#dBl)\"/><ellipse cx=\"313.333\" cy=\"405\" rx=\"9\" ry=\"4\" fill=\"url(#dBlanco)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M307.333 405h12\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><ellipse cx=\"331.333\" cy=\"411\" rx=\"9\" ry=\"4\" fill=\"url(#dBlanco)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M325.333 411h12\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><ellipse cx=\"425.333\" cy=\"409\" rx=\"9\" ry=\"4\" fill=\"url(#dBlanco)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M419.333 409h12\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/></g>"
    },
    {
     "id": "peloide",
     "x": 558.7,
     "y": 257,
     "lx": 596.7,
     "ly": 359,
     "apl": "farmacia",
     "m": [
      "montmorillonita",
      "illita"
     ],
     "es": {
      "n": "Barros terapéuticos (peloides)",
      "a": "Arcillas mezcladas con agua mineromedicinal y maduradas",
      "t": "En los balnearios se aplican barros calientes sobre la piel. Las arcillas retienen bien el calor y lo ceden poco a poco, lo que ayuda a relajar músculos y articulaciones. Su preparación y control son objeto de investigación científica.",
      "s": "Los barros pueden «madurar» durante meses en contacto con el agua del manantial antes de usarse."
     },
     "en": {
      "n": "Therapeutic muds (peloids)",
      "a": "Clays mixed with mineral spring water and matured",
      "t": "In spas, warm muds are applied to the skin. Clays hold heat well and release it slowly, which helps to relax muscles and joints. Their preparation and quality control are the subject of scientific research.",
      "s": "Muds may \"mature\" for months in contact with the spring water before use."
     },
     "dib": "<g filter=\"url(#rsaludsh)\"><ellipse cx=\"666.666\" cy=\"413\" rx=\"112\" ry=\"3\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><path d=\"M556.6666666666667 345.0H776.6666666666667V375.0Q776.6666666666667 411.0 742.6666666666667 411.0H590.6666666666667Q556.6666666666667 411.0 556.6666666666667 375.0Z\" fill=\"url(#rsaludfcfcfa)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M568.6666666666667 359.0H764.6666666666667V375.0Q764.6666666666667 399.0 740.6666666666667 399.0H592.6666666666667Q568.6666666666667 399.0 568.6666666666667 375.0Z\" fill=\"url(#rsalud7b6853)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M568.6666666666667 359.0H764.6666666666667V375.0Q764.6666666666667 399.0 740.6666666666667 399.0H592.6666666666667Q568.6666666666667 399.0 568.6666666666667 375.0Z\" fill=\"url(#pdot)\"/><path d=\"M616.6666666666667 349.0q-4-8 0-16t0-16\" fill=\"none\" stroke=\"#b07a5a\" stroke-width=\".95\"/><path d=\"M666.6666666666667 349.0q-4-8 0-16t0-16\" fill=\"none\" stroke=\"#b07a5a\" stroke-width=\".95\"/><path d=\"M716.6666666666667 349.0q-4-8 0-16t0-16\" fill=\"none\" stroke=\"#b07a5a\" stroke-width=\".95\"/><rect x=\"732.6666666666667\" y=\"295.0\" width=\"7\" height=\"70\" rx=\"3.5\" fill=\"url(#rsaludfcfcfa)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"736.1666666666667\" cy=\"369.0\" r=\"6\" fill=\"url(#rsaludb84a3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M736.1666666666667 311.0V365.0\" stroke=\"#b84a3a\" stroke-width=\"2.5\"/><path d=\"M566.666 349L766.666 349\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\"0.7\" filter=\"url(#dBl)\"/><rect x=\"572.666\" y=\"411\" width=\"10\" height=\"8\" fill=\"url(#dCr)\"/><rect x=\"750.666\" y=\"411\" width=\"10\" height=\"8\" fill=\"url(#dCr)\"/></g>"
    }
   ],
   "cifras": [
    {
     "v": "Miles de años",
     "es": "Antigüedad del uso medicinal de las arcillas: ya lo recogen textos de Mesopotamia y Egipto.",
     "en": "Age of the medicinal use of clays: texts from Mesopotamia and Egypt already describe it.",
     "en_v": "Thousands of years"
    },
    {
     "v": "Meses",
     "es": "Tiempo que maduran algunos barros termales en contacto con el agua del manantial antes de usarse.",
     "en": "Time some thermal muds mature in contact with spring water before use.",
     "en_v": "Months"
    },
    {
     "v": "1961",
     "es": "Año en que se añadió caolín como activador a la prueba de coagulación de la sangre; por eso aún se llama tiempo de tromboplastina parcial «activada».",
     "en": "Year kaolin was added as an activator to the blood-clotting test; that is why it is still called the «activated» partial thromboplastin time.",
     "m": "caolinita"
    },
    {
     "v": "≈ 25 nm",
     "es": "Diámetro de los discos de laponita, una hectorita sintética que se usa en biotintas para imprimir tejidos.",
     "en": "Diameter of the discs of Laponite, a synthetic hectorite used in bioinks for printing tissues.",
     "m": "hectorita"
    },
    {
     "v": "3 g",
     "es": "Arcilla que contiene un sobre de diosmectita, uno de los antidiarreicos más usados.",
     "en": "Clay in a sachet of diosmectite, one of the most widely used antidiarrhoeals.",
     "m": "montmorillonita"
    },
    {
     "v": "≈ 15 nm",
     "es": "Diámetro del hueco de los nanotubos de halloysita, donde se guardan fármacos o inhibidores de corrosión.",
     "en": "Diameter of the hollow in halloysite nanotubes, where drugs or corrosion inhibitors are stored.",
     "m": "halloysita"
    }
   ]
  },
  {
   "id": "ambiente",
   "es": "Medio ambiente",
   "en": "Environment",
   "icono": "<path d=\"M4 26q14-6 28 0t28 0\"/><path d=\"M4 26v30h56V26\"/><path d=\"M32 26v16\"/><rect x=\"27\" y=\"42\" width=\"10\" height=\"10\" rx=\"2\"/>",
   "fondo": "<defs><linearGradient id=\"rambiente9e8468\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b9a68f\"/><stop offset=\".55\" stop-color=\"#9e8468\"/><stop offset=\"1\" stop-color=\"#846e56\"/></linearGradient><linearGradient id=\"rambienteb9a283\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#cdbba3\"/><stop offset=\".55\" stop-color=\"#b9a283\"/><stop offset=\"1\" stop-color=\"#9a866c\"/></linearGradient><linearGradient id=\"rambienteb0a99f\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c6c0b7\"/><stop offset=\".55\" stop-color=\"#b0a99f\"/><stop offset=\"1\" stop-color=\"#938c82\"/></linearGradient><linearGradient id=\"rambiente4b7398\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7d99b2\"/><stop offset=\".55\" stop-color=\"#4b7398\"/><stop offset=\"1\" stop-color=\"#42607d\"/></linearGradient><linearGradient id=\"rambiente9d9384\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b8b0a3\"/><stop offset=\".55\" stop-color=\"#9d9384\"/><stop offset=\"1\" stop-color=\"#847a6d\"/></linearGradient><linearGradient id=\"rambientedcd8d1\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e6e2db\"/><stop offset=\".55\" stop-color=\"#dcd8d1\"/><stop offset=\"1\" stop-color=\"#b6b1aa\"/></linearGradient><linearGradient id=\"rambientec9ad83\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d8c3a3\"/><stop offset=\".55\" stop-color=\"#c9ad83\"/><stop offset=\"1\" stop-color=\"#a78f6c\"/></linearGradient><linearGradient id=\"rambienteb8773f\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#cc9c72\"/><stop offset=\".55\" stop-color=\"#b8773f\"/><stop offset=\"1\" stop-color=\"#996436\"/></linearGradient><linearGradient id=\"rambienteb3aca2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c8c2b9\"/><stop offset=\".55\" stop-color=\"#b3aca2\"/><stop offset=\"1\" stop-color=\"#958e85\"/></linearGradient><linearGradient id=\"rambiente8d9398\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#adb0b2\"/><stop offset=\".55\" stop-color=\"#8d9398\"/><stop offset=\"1\" stop-color=\"#777a7d\"/></linearGradient><linearGradient id=\"rambientebcd3e0\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#cfdee6\"/><stop offset=\".55\" stop-color=\"#bcd3e0\"/><stop offset=\"1\" stop-color=\"#9cadb6\"/></linearGradient><linearGradient id=\"rambiente9b8d76\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b7ac99\"/><stop offset=\".55\" stop-color=\"#9b8d76\"/><stop offset=\"1\" stop-color=\"#827562\"/></linearGradient><linearGradient id=\"rambiente8c7d64\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#aca18c\"/><stop offset=\".55\" stop-color=\"#8c7d64\"/><stop offset=\"1\" stop-color=\"#766853\"/></linearGradient><linearGradient id=\"rambiented8bd86\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e3cfa5\"/><stop offset=\".55\" stop-color=\"#d8bd86\"/><stop offset=\"1\" stop-color=\"#b39c6e\"/></linearGradient><linearGradient id=\"rambientea69d8d\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#bfb8aa\"/><stop offset=\".55\" stop-color=\"#a69d8d\"/><stop offset=\"1\" stop-color=\"#8b8274\"/></linearGradient><linearGradient id=\"rambientea97c50\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c1a07e\"/><stop offset=\".55\" stop-color=\"#a97c50\"/><stop offset=\"1\" stop-color=\"#8d6843\"/></linearGradient><linearGradient id=\"rambiented9d6d0\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e4e1da\"/><stop offset=\".55\" stop-color=\"#d9d6d0\"/><stop offset=\"1\" stop-color=\"#b4b0aa\"/></linearGradient><linearGradient id=\"rambientec9c4bc\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d8d4cc\"/><stop offset=\".55\" stop-color=\"#c9c4bc\"/><stop offset=\"1\" stop-color=\"#a7a19a\"/></linearGradient><linearGradient id=\"rambiente6b6864\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#94918c\"/><stop offset=\".55\" stop-color=\"#6b6864\"/><stop offset=\"1\" stop-color=\"#5c5853\"/></linearGradient><linearGradient id=\"rambiente2f2d2b\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#696763\"/><stop offset=\".55\" stop-color=\"#2f2d2b\"/><stop offset=\"1\" stop-color=\"#2c2826\"/></linearGradient><filter id=\"rambientesh\" x=\"-10%\" y=\"-10%\" width=\"125%\" height=\"130%\"><feDropShadow dx=\"1.6\" dy=\"2.2\" stdDeviation=\"1.8\" flood-color=\"#2a1f15\" flood-opacity=\".22\"/></filter><radialGradient id=\"rambienteluz\" cx=\".2\" cy=\".1\" r=\".9\"><stop offset=\"0\" stop-color=\"rgba(255,250,235,.28)\"/><stop offset=\"1\" stop-color=\"rgba(255,250,235,0)\"/></radialGradient></defs><defs><linearGradient id=\"dCr\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#8e959b\"/><stop offset=\"0.3\" stop-color=\"#f4f6f7\"/><stop offset=\"0.55\" stop-color=\"#b7bec4\"/><stop offset=\"1\" stop-color=\"#6f767c\"/></linearGradient><linearGradient id=\"dCrV\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f4f6f7\"/><stop offset=\"1\" stop-color=\"#8e959b\"/></linearGradient><linearGradient id=\"dVid\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c9dbe3\"/><stop offset=\"0.35\" stop-color=\"#f4f9fb\"/><stop offset=\"0.6\" stop-color=\"#d7e5ea\"/><stop offset=\"1\" stop-color=\"#a9c0c9\"/></linearGradient><linearGradient id=\"dGoma\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#5a5550\"/><stop offset=\"0.4\" stop-color=\"#2e2b28\"/><stop offset=\"1\" stop-color=\"#1d1b19\"/></linearGradient><linearGradient id=\"dAmar\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e9b949\"/><stop offset=\"0.4\" stop-color=\"#f7d77a\"/><stop offset=\"1\" stop-color=\"#b88a25\"/></linearGradient><linearGradient id=\"dRojo\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c2464a\"/><stop offset=\"1\" stop-color=\"#6e1c20\"/></linearGradient><linearGradient id=\"dVerde\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#86a272\"/><stop offset=\"1\" stop-color=\"#4f6a41\"/></linearGradient><linearGradient id=\"dHierba\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#93ad78\"/><stop offset=\"1\" stop-color=\"#6c8757\"/></linearGradient><linearGradient id=\"dMadera\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a98763\"/><stop offset=\"1\" stop-color=\"#7a5a3e\"/></linearGradient><linearGradient id=\"dBlanco\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#dcdad3\"/></linearGradient><linearGradient id=\"dLlama\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff2b0\"/><stop offset=\"0.5\" stop-color=\"#f6a33a\"/><stop offset=\"1\" stop-color=\"#d1491f\"/></linearGradient><linearGradient id=\"dAzul\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7aa6c9\"/><stop offset=\"1\" stop-color=\"#355f86\"/></linearGradient><linearGradient id=\"dEsp\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#10131c\"/><stop offset=\"1\" stop-color=\"#2a2f3d\"/></linearGradient><filter id=\"dBl\"><feGaussianBlur stdDeviation=\"1.2\"/></filter><filter id=\"dBl3\" x=\"-40%\" y=\"-40%\" width=\"180%\" height=\"180%\"><feGaussianBlur stdDeviation=\"3\"/></filter></defs><rect width=\"800\" height=\"230\" fill=\"#eef2f4\"/><defs><linearGradient id=\"rambientecielo\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#bcd3e2\"/><stop offset=\".7\" stop-color=\"#e6eef2\"/><stop offset=\"1\" stop-color=\"#f4f2ec\"/></linearGradient><filter id=\"rambientenb\" x=\"-20%\" y=\"-50%\" width=\"140%\" height=\"200%\"><feGaussianBlur stdDeviation=\"2.2\"/></filter><filter id=\"rambientelj\"><feGaussianBlur stdDeviation=\"1\"/></filter></defs><rect width=\"800\" height=\"230\" fill=\"url(#rambientecielo)\"/><g opacity=\".85\" filter=\"url(#rambientenb)\"><ellipse cx=\"560\" cy=\"41.4\" rx=\"37.400000000000006\" ry=\"9.9\" fill=\"#fff\"/><ellipse cx=\"544.6\" cy=\"34.8\" rx=\"17.6\" ry=\"11\" fill=\"#fff\"/><ellipse cx=\"571\" cy=\"31.5\" rx=\"22\" ry=\"13.200000000000001\" fill=\"#fff\"/></g><g opacity=\".85\" filter=\"url(#rambientenb)\"><ellipse cx=\"150\" cy=\"27.599999999999998\" rx=\"27.200000000000003\" ry=\"7.2\" fill=\"#fff\"/><ellipse cx=\"138.8\" cy=\"22.799999999999997\" rx=\"12.8\" ry=\"8\" fill=\"#fff\"/><ellipse cx=\"158\" cy=\"20.4\" rx=\"16\" ry=\"9.600000000000001\" fill=\"#fff\"/></g><g opacity=\".85\" filter=\"url(#rambientenb)\"><ellipse cx=\"720\" cy=\"69\" rx=\"23.799999999999997\" ry=\"6.3\" fill=\"#fff\"/><ellipse cx=\"710.2\" cy=\"64.8\" rx=\"11.2\" ry=\"7\" fill=\"#fff\"/><ellipse cx=\"727\" cy=\"62.7\" rx=\"14\" ry=\"8.399999999999999\" fill=\"#fff\"/></g><path d=\"M0 224Q60 196 130 206T260 194T400 210T540 190T680 208T800 198V230H0Z\" fill=\"#b9c8c6\" opacity=\".55\" filter=\"url(#rambientelj)\"/><path d=\"M0 224Q90 210 180 216T380 208T560 218T800 212V230H0Z\" fill=\"#a9b9a6\" opacity=\".55\" filter=\"url(#rambientelj)\"/><path d=\"M0 222Q100 214 200 222T400 222T600 220T800 222V262H0Z\" fill=\"url(#rambiente9e8468)\"/><path d=\"M0 222Q100 214 200 222T400 222T600 220T800 222V262H0Z\" fill=\"url(#pdot)\"/><path d=\"M0 262H800V322H0Z\" fill=\"url(#rambienteb9a283)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M0 262H800V322H0Z\" fill=\"url(#ph)\"/><path d=\"M0 322H800V460H0Z\" fill=\"url(#rambienteb0a99f)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M0 322H800V460H0Z\" fill=\"url(#pgran)\"/><path d=\"M0 222Q100 214 200 222T400 222T600 220T800 222\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M0 282q50-3 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0\" fill=\"none\" stroke=\"#4b7398\" stroke-width=\"1\" stroke-dasharray=\"6 3\"/><path d=\"M60 274h12l-6 7z\" fill=\"url(#rambiente4b7398)\"/><rect width=\"800\" height=\"460\" fill=\"url(#rambienteluz)\" pointer-events=\"none\"/><ellipse cx=\"652\" cy=\"222\" rx=\"8.399999999999999\" ry=\"2.5\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><rect x=\"650.6\" y=\"209.4\" width=\"2.8\" height=\"12.6\" fill=\"url(#dMadera)\"/><ellipse cx=\"652\" cy=\"201.0\" rx=\"9.799999999999999\" ry=\"11.899999999999999\" fill=\"url(#dHierba)\"/><ellipse cx=\"648.5\" cy=\"197.5\" rx=\"4.8999999999999995\" ry=\"5.6\" fill=\"#a9c091\" opacity=\".8\"/><ellipse cx=\"656.2\" cy=\"205.9\" rx=\"5.6\" ry=\"4.8999999999999995\" fill=\"#5f7a4c\" opacity=\".6\"/><ellipse cx=\"788\" cy=\"222\" rx=\"8.399999999999999\" ry=\"2.5\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><rect x=\"786.6\" y=\"209.4\" width=\"2.8\" height=\"12.6\" fill=\"url(#dMadera)\"/><ellipse cx=\"788\" cy=\"201.0\" rx=\"9.799999999999999\" ry=\"11.899999999999999\" fill=\"url(#dHierba)\"/><ellipse cx=\"784.5\" cy=\"197.5\" rx=\"4.8999999999999995\" ry=\"5.6\" fill=\"#a9c091\" opacity=\".8\"/><ellipse cx=\"792.2\" cy=\"205.9\" rx=\"5.6\" ry=\"4.8999999999999995\" fill=\"#5f7a4c\" opacity=\".6\"/>",
   "items": [
    {
     "id": "vertedero",
     "x": 155,
     "y": 128,
     "lx": 155,
     "ly": 166,
     "apl": "ingenieria",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Vertederos y balsas",
      "a": "Bentonita",
      "t": "El fondo de los vertederos y de muchas balsas se impermeabiliza con capas de bentonita, que al mojarse se hincha y cierra el paso al agua. Así se evita que los líquidos contaminados lleguen a las aguas subterráneas.",
      "s": "Hay láminas fabricadas con una capa de bentonita entre dos geotextiles que se extienden como una alfombra."
     },
     "en": {
      "n": "Landfills and ponds",
      "a": "Bentonite",
      "t": "The base of landfills and many ponds is sealed with bentonite layers, which swell when wet and block the passage of water. This stops polluted liquids from reaching groundwater.",
      "s": "There are liners made of a bentonite layer between two geotextiles that are rolled out like a carpet."
     },
     "dib": "<g filter=\"url(#rambientesh)\"><path d=\"M40 222L82 270H228L270 222\" fill=\"none\" stroke=\"#8a7f6e\" stroke-width=\"7\"/><path d=\"M44 218L84 264H226L266 218\" fill=\"none\" stroke=\"#2f2d2b\" stroke-width=\"1.15\"/><path d=\"M48 218L86 260H224L262 218Q155 140 48 218Z\" fill=\"url(#rambiente9d9384)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M48 218L86 260H224L262 218Q155 140 48 218Z\" fill=\"url(#ph2)\"/><path d=\"M48 218Q155 140 262 218\" fill=\"none\" stroke=\"#6f8f64\" stroke-width=\"5\"/><circle cx=\"155\" cy=\"257\" r=\"4\" fill=\"#fff\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M120 188V174\" stroke=\"#7d848a\" stroke-width=\"2.4\"/><path d=\"M117 174h6\" stroke=\"#7d848a\" stroke-width=\"2\"/><path d=\"M170 182V168\" stroke=\"#7d848a\" stroke-width=\"2.4\"/><path d=\"M167 168h6\" stroke=\"#7d848a\" stroke-width=\"2\"/><path d=\"M210 194V180\" stroke=\"#7d848a\" stroke-width=\"2.4\"/><path d=\"M207 180h6\" stroke=\"#7d848a\" stroke-width=\"2\"/><path d=\"M80 206q2-6 4 0M83 206q2-7 4 0\" fill=\"none\" stroke=\"#5f7a4c\" stroke-width=\"1\"/><path d=\"M100 196q2-6 4 0M103 196q2-7 4 0\" fill=\"none\" stroke=\"#5f7a4c\" stroke-width=\"1\"/><path d=\"M140 184q2-6 4 0M143 184q2-7 4 0\" fill=\"none\" stroke=\"#5f7a4c\" stroke-width=\"1\"/><path d=\"M190 186q2-6 4 0M193 186q2-7 4 0\" fill=\"none\" stroke=\"#5f7a4c\" stroke-width=\"1\"/><path d=\"M232 200q2-6 4 0M235 200q2-7 4 0\" fill=\"none\" stroke=\"#5f7a4c\" stroke-width=\"1\"/><path d=\"M250 212q2-6 4 0M253 212q2-7 4 0\" fill=\"none\" stroke=\"#5f7a4c\" stroke-width=\"1\"/><path d=\"M48 218Q155 140 262 218\" fill=\"none\" stroke=\"#9db487\" stroke-width=\"2\" opacity=\".8\"/></g>"
    },
    {
     "id": "residuos",
     "x": 624,
     "y": 334,
     "lx": 598,
     "ly": 356,
     "apl": "barreras",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Residuos radiactivos",
      "a": "Bentonita",
      "t": "En los almacenamientos geológicos profundos, los contenedores de residuos de alta actividad se rodean de bentonita compactada. Al hidratarse, sella los huecos, frena el paso del agua y retiene los elementos radiactivos durante miles de años.",
      "s": "Investigadores españoles, entre ellos socios de la SEA, llevan décadas estudiando el comportamiento de estas barreras de bentonita."
     },
     "en": {
      "n": "Radioactive waste",
      "a": "Bentonite",
      "t": "In deep geological repositories, high-level waste canisters are surrounded by compacted bentonite. As it takes up water it seals the gaps, slows water flow and retains radioactive elements for thousands of years.",
      "s": "Spanish researchers, including SEA members, have studied the behaviour of these bentonite barriers for decades."
     },
     "dib": "<g filter=\"url(#rambientesh)\"><rect x=\"394\" y=\"222\" width=\"12\" height=\"160\" fill=\"url(#rambientedcd8d1)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"330\" y=\"382\" width=\"160\" height=\"34\" fill=\"url(#rambientedcd8d1)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"396\" y=\"416\" width=\"28\" height=\"40\" fill=\"url(#rambientec9ad83)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"396\" y=\"416\" width=\"28\" height=\"40\" fill=\"url(#pdot)\"/><rect x=\"404\" y=\"422\" width=\"12\" height=\"28\" rx=\"2\" fill=\"url(#rambienteb8773f)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><clipPath id=\"cKb\"><circle cx=\"560\" cy=\"398\" r=\"52\"/></clipPath><circle cx=\"560\" cy=\"398\" r=\"52\" fill=\"#fff\"/><g clip-path=\"url(#cKb)\"><rect x=\"500\" y=\"340\" width=\"120\" height=\"120\" fill=\"url(#rambienteb3aca2)\"/><rect x=\"500\" y=\"340\" width=\"120\" height=\"120\" fill=\"url(#pgran)\"/><circle cx=\"560\" cy=\"398\" r=\"34\" fill=\"url(#rambientec9ad83)\"/><circle cx=\"560\" cy=\"398\" r=\"34\" fill=\"url(#pdot)\"/><circle cx=\"560\" cy=\"398\" r=\"16\" fill=\"url(#rambienteb8773f)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.2\"/><circle cx=\"560\" cy=\"398\" r=\"11\" fill=\"url(#rambiente8d9398)\"/></g><circle cx=\"560\" cy=\"398\" r=\"52\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.15\"/><circle cx=\"410\" cy=\"436\" r=\"9\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><line x1=\"410\" y1=\"436\" x2=\"508\" y2=\"404\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><path d=\"M388 222L392 176H408L412 222\" fill=\"none\" stroke=\"#7d848a\" stroke-width=\"1.6\"/><path d=\"M390 196H410M389 210H411\" stroke=\"#7d848a\" stroke-width=\"1\"/><circle cx=\"400\" cy=\"174\" r=\"6\" fill=\"none\" stroke=\"#5d646a\" stroke-width=\"1.6\"/><path d=\"M400 180V222\" stroke=\"#4b4f53\" stroke-width=\".8\"/></g>"
    },
    {
     "id": "agua",
     "x": 495,
     "y": 150,
     "lx": 495,
     "ly": 190,
     "apl": "agua",
     "m": [
      "montmorillonita",
      "sepiolita",
      "palygorskita"
     ],
     "es": {
      "n": "Depuración del agua",
      "a": "Bentonita, sepiolita, palygorskita y arcillas modificadas",
      "t": "Las arcillas ayudan a que la suciedad en suspensión se agrupe y se deposite, y en su superficie retienen metales pesados, colorantes y otros contaminantes. Modificadas químicamente, también atrapan contaminantes orgánicos.",
      "s": "Algunos filtros cerámicos de arcilla cocida se usan para potabilizar agua en zonas sin red de abastecimiento."
     },
     "en": {
      "n": "Water treatment",
      "a": "Bentonite, sepiolite, palygorskite and modified clays",
      "t": "Clays help suspended dirt to clump and settle, and they hold heavy metals, dyes and other pollutants on their surface. When chemically modified, they also trap organic pollutants.",
      "s": "Some fired-clay ceramic filters are used to make water drinkable in places without a water supply."
     },
     "dib": "<g filter=\"url(#rambientesh)\"><ellipse cx=\"495\" cy=\"222\" rx=\"70\" ry=\"3\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><path d=\"M430 190H560V232L525 258H465L430 232Z\" fill=\"url(#rambientebcd3e0)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M442 240L465 254H525L548 240Z\" fill=\"url(#rambiente9b8d76)\"/><path d=\"M430 190H560V232L525 258H465L430 232Z\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"452\" cy=\"204\" r=\"1.6\" fill=\"url(#rambiente8c7d64)\"/><circle cx=\"476\" cy=\"214\" r=\"2\" fill=\"url(#rambiente8c7d64)\"/><circle cx=\"502\" cy=\"206\" r=\"1.5\" fill=\"url(#rambiente8c7d64)\"/><circle cx=\"520\" cy=\"222\" r=\"2.2\" fill=\"url(#rambiente8c7d64)\"/><circle cx=\"546\" cy=\"210\" r=\"1.7\" fill=\"url(#rambiente8c7d64)\"/><circle cx=\"466\" cy=\"228\" r=\"2.4\" fill=\"url(#rambiente8c7d64)\"/><circle cx=\"494\" cy=\"234\" r=\"2.6\" fill=\"url(#rambiente8c7d64)\"/><circle cx=\"530\" cy=\"234\" r=\"2.2\" fill=\"url(#rambiente8c7d64)\"/><path d=\"M410 196H430\" stroke=\"#8d9398\" stroke-width=\"5\"/><path d=\"M426 186H564\" stroke=\"#7d848a\" stroke-width=\"1.6\"/><path d=\"M430 186V176\" stroke=\"#7d848a\" stroke-width=\"1\"/><path d=\"M442 186V176\" stroke=\"#7d848a\" stroke-width=\"1\"/><path d=\"M454 186V176\" stroke=\"#7d848a\" stroke-width=\"1\"/><path d=\"M466 186V176\" stroke=\"#7d848a\" stroke-width=\"1\"/><path d=\"M478 186V176\" stroke=\"#7d848a\" stroke-width=\"1\"/><path d=\"M490 186V176\" stroke=\"#7d848a\" stroke-width=\"1\"/><path d=\"M502 186V176\" stroke=\"#7d848a\" stroke-width=\"1\"/><path d=\"M514 186V176\" stroke=\"#7d848a\" stroke-width=\"1\"/><path d=\"M526 186V176\" stroke=\"#7d848a\" stroke-width=\"1\"/><path d=\"M538 186V176\" stroke=\"#7d848a\" stroke-width=\"1\"/><path d=\"M550 186V176\" stroke=\"#7d848a\" stroke-width=\"1\"/><path d=\"M562 186V176\" stroke=\"#7d848a\" stroke-width=\"1\"/><path d=\"M426 176H564\" stroke=\"#7d848a\" stroke-width=\"1\"/><path d=\"M495 176V200M470 200H520\" stroke=\"url(#dCr)\" stroke-width=\"3\"/><rect x=\"489\" y=\"168\" width=\"12\" height=\"8\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M434 196Q495 190 556 196\" stroke=\"#fff\" stroke-width=\"1.5\" opacity=\".7\" fill=\"none\"/><circle cx=\"450\" cy=\"170.6\" r=\"2.2399999999999998\" fill=\"#d9b49a\"/><path d=\"M447.2 179.0V174.1Q450 172.0 452.8 174.1V179.0Z\" fill=\"#e0802f\"/><path d=\"M448.25 179.0V186M451.75 179.0V186\" stroke=\"#3d4650\" stroke-width=\"1.54\" stroke-linecap=\"round\"/></g>"
    },
    {
     "id": "liberacion",
     "x": 726,
     "y": 160,
     "lx": 726,
     "ly": 206,
     "apl": "agricultura",
     "m": [
      "montmorillonita",
      "sepiolita"
     ],
     "es": {
      "n": "Fitosanitarios de liberación controlada",
      "a": "Organoarcillas y arcillas fibrosas",
      "t": "Si un herbicida o un plaguicida se fija en una arcilla modificada, se libera en el suelo poco a poco. Así actúa durante más tiempo, hace falta menos producto y se reduce su arrastre hacia los ríos y las aguas subterráneas.",
      "s": "Grupos de investigación españoles, con socios de la SEA, han sido pioneros en estas formulaciones."
     },
     "en": {
      "n": "Controlled-release agrochemicals",
      "a": "Organoclays and fibrous clays",
      "t": "If a herbicide or pesticide is bound to a modified clay, it is released into the soil gradually. It works for longer, less product is needed and less of it is washed into rivers and groundwater.",
      "s": "Spanish research groups, including SEA members, have pioneered these formulations."
     },
     "dib": "<g filter=\"url(#rambientesh)\"><path d=\"M664 222V204M664 212q-6-2-8-8q6 0 8 6M664 208q6-4 9-3q-3 6-9 6\" fill=\"none\" stroke=\"#6f8f64\" stroke-width=\".95\"/><path d=\"M680 222V204M680 212q-6-2-8-8q6 0 8 6M680 208q6-4 9-3q-3 6-9 6\" fill=\"none\" stroke=\"#6f8f64\" stroke-width=\".95\"/><path d=\"M696 222V204M696 212q-6-2-8-8q6 0 8 6M696 208q6-4 9-3q-3 6-9 6\" fill=\"none\" stroke=\"#6f8f64\" stroke-width=\".95\"/><path d=\"M712 222V204M712 212q-6-2-8-8q6 0 8 6M712 208q6-4 9-3q-3 6-9 6\" fill=\"none\" stroke=\"#6f8f64\" stroke-width=\".95\"/><path d=\"M728 222V204M728 212q-6-2-8-8q6 0 8 6M728 208q6-4 9-3q-3 6-9 6\" fill=\"none\" stroke=\"#6f8f64\" stroke-width=\".95\"/><path d=\"M744 222V204M744 212q-6-2-8-8q6 0 8 6M744 208q6-4 9-3q-3 6-9 6\" fill=\"none\" stroke=\"#6f8f64\" stroke-width=\".95\"/><path d=\"M760 222V204M760 212q-6-2-8-8q6 0 8 6M760 208q6-4 9-3q-3 6-9 6\" fill=\"none\" stroke=\"#6f8f64\" stroke-width=\".95\"/><path d=\"M776 222V204M776 212q-6-2-8-8q6 0 8 6M776 208q6-4 9-3q-3 6-9 6\" fill=\"none\" stroke=\"#6f8f64\" stroke-width=\".95\"/><circle cx=\"672\" cy=\"238\" r=\"2.6\" fill=\"url(#rambiented8bd86)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"672\" cy=\"238\" r=\"7\" fill=\"none\" stroke=\"#c9a24b\" stroke-width=\".8\" stroke-dasharray=\"1.5 1.5\"/><circle cx=\"700\" cy=\"246\" r=\"2.6\" fill=\"url(#rambiented8bd86)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"700\" cy=\"246\" r=\"7\" fill=\"none\" stroke=\"#c9a24b\" stroke-width=\".8\" stroke-dasharray=\"1.5 1.5\"/><circle cx=\"728\" cy=\"236\" r=\"2.6\" fill=\"url(#rambiented8bd86)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"728\" cy=\"236\" r=\"7\" fill=\"none\" stroke=\"#c9a24b\" stroke-width=\".8\" stroke-dasharray=\"1.5 1.5\"/><circle cx=\"756\" cy=\"246\" r=\"2.6\" fill=\"url(#rambiented8bd86)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"756\" cy=\"246\" r=\"7\" fill=\"none\" stroke=\"#c9a24b\" stroke-width=\".8\" stroke-dasharray=\"1.5 1.5\"/><circle cx=\"782\" cy=\"238\" r=\"2.6\" fill=\"url(#rambiented8bd86)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"782\" cy=\"238\" r=\"7\" fill=\"none\" stroke=\"#c9a24b\" stroke-width=\".8\" stroke-dasharray=\"1.5 1.5\"/><path d=\"M656 222V214\" stroke=\"#5b4b3a\" stroke-width=\"1.6\"/><path d=\"M796 222V214\" stroke=\"#5b4b3a\" stroke-width=\"1.6\"/><path d=\"M656 216H796\" stroke=\"#8a7a64\" stroke-width=\".6\"/></g>"
    },
    {
     "id": "piensos",
     "x": 613,
     "y": 110,
     "lx": 613,
     "ly": 140,
     "apl": "pienso",
     "m": [
      "montmorillonita",
      "sepiolita"
     ],
     "es": {
      "n": "Piensos para ganadería",
      "a": "Bentonita y sepiolita",
      "t": "Se añaden en pequeñas cantidades a los piensos para que los gránulos no se deshagan y porque retienen micotoxinas, sustancias tóxicas producidas por hongos en los cereales, lo que mejora la salud de los animales.",
      "s": "La bentonita y la sepiolita están autorizadas como aditivos para piensos en la Unión Europea."
     },
     "en": {
      "n": "Animal feed",
      "a": "Bentonite and sepiolite",
      "t": "They are added in small amounts to feed so that the pellets do not crumble and because they bind mycotoxins, toxic substances produced by moulds in cereals, which improves animal health.",
      "s": "Bentonite and sepiolite are authorised as feed additives in the European Union."
     },
     "dib": "<g filter=\"url(#rambientesh)\"><ellipse cx=\"613\" cy=\"210\" rx=\"30\" ry=\"2.5\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><path d=\"M582 210H646L640 222H588Z\" fill=\"url(#rambientea69d8d)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"594\" cy=\"208\" r=\"3\" fill=\"url(#rambientea97c50)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"604\" cy=\"205\" r=\"3\" fill=\"url(#rambientea97c50)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"614\" cy=\"207\" r=\"3\" fill=\"url(#rambientea97c50)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"624\" cy=\"205\" r=\"3\" fill=\"url(#rambientea97c50)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"634\" cy=\"208\" r=\"3\" fill=\"url(#rambientea97c50)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"609\" cy=\"202\" r=\"3\" fill=\"url(#rambientea97c50)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"620\" cy=\"201\" r=\"3\" fill=\"url(#rambientea97c50)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><rect x=\"596\" y=\"150\" width=\"34\" height=\"58\" rx=\"4\" fill=\"url(#rambiented9d6d0)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M596 160h34M596 196h34\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M613 150l-17-14h34z\" fill=\"url(#rambientec9c4bc)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M626 150V208\" stroke=\"#7d848a\" stroke-width=\".9\"/><path d=\"M626 154h5\" stroke=\"#7d848a\" stroke-width=\".8\"/><path d=\"M626 159h5\" stroke=\"#7d848a\" stroke-width=\".8\"/><path d=\"M626 164h5\" stroke=\"#7d848a\" stroke-width=\".8\"/><path d=\"M626 169h5\" stroke=\"#7d848a\" stroke-width=\".8\"/><path d=\"M626 174h5\" stroke=\"#7d848a\" stroke-width=\".8\"/><path d=\"M626 179h5\" stroke=\"#7d848a\" stroke-width=\".8\"/><path d=\"M626 184h5\" stroke=\"#7d848a\" stroke-width=\".8\"/><path d=\"M626 189h5\" stroke=\"#7d848a\" stroke-width=\".8\"/><path d=\"M626 194h5\" stroke=\"#7d848a\" stroke-width=\".8\"/><path d=\"M626 199h5\" stroke=\"#7d848a\" stroke-width=\".8\"/><path d=\"M626 204h5\" stroke=\"#7d848a\" stroke-width=\".8\"/><path d=\"M596 172h34\" stroke=\"#b9b4ac\" stroke-width=\"1.2\"/><path d=\"M596 184h34\" stroke=\"#b9b4ac\" stroke-width=\"1.2\"/><path d=\"M602 152L602 206\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\"0.5\" filter=\"url(#dBl)\"/></g>"
    },
    {
     "id": "derrames",
     "x": 336,
     "y": 172,
     "lx": 336,
     "ly": 206,
     "apl": "absorbentes",
     "m": [
      "sepiolita",
      "palygorskita"
     ],
     "es": {
      "n": "Derrames de aceite y gasóleo",
      "a": "Sepiolita y palygorskita",
      "t": "Los granulados de estas arcillas fibrosas absorben aceites, combustibles y otros líquidos derramados en talleres, carreteras e industrias, y facilitan su recogida.",
      "s": "Sus partículas en forma de fibra tienen canales internos que actúan como diminutas esponjas."
     },
     "en": {
      "n": "Oil and diesel spills",
      "a": "Sepiolite and palygorskite",
      "t": "Granules of these fibrous clays absorb oils, fuels and other liquids spilled in workshops, on roads and in industry, and make them easy to collect.",
      "s": "Their fibre-shaped particles have internal channels that act as tiny sponges."
     },
     "dib": "<g filter=\"url(#rambientesh)\"><rect x=\"290\" y=\"214\" width=\"96\" height=\"8\" fill=\"url(#rambiente6b6864)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><ellipse cx=\"336\" cy=\"212\" rx=\"34\" ry=\"4\" fill=\"url(#rambiente2f2d2b)\"/><circle cx=\"316\" cy=\"208\" r=\"2.2\" fill=\"url(#rambiented8bd86)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"326\" cy=\"206\" r=\"2.2\" fill=\"url(#rambiented8bd86)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"338\" cy=\"207\" r=\"2.2\" fill=\"url(#rambiented8bd86)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"350\" cy=\"208\" r=\"2.2\" fill=\"url(#rambiented8bd86)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"332\" cy=\"210\" r=\"2.2\" fill=\"url(#rambiented8bd86)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"344\" cy=\"210\" r=\"2.2\" fill=\"url(#rambiented8bd86)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"322\" cy=\"211\" r=\"2.2\" fill=\"url(#rambiented8bd86)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M298 214l14-18 10 6-14 18z\" fill=\"url(#dAzul)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><ellipse cx=\"317\" cy=\"199\" rx=\"5\" ry=\"3\" fill=\"#2f4f6a\" transform=\"rotate(33 317 199)\"/><path d=\"M310 214q6 2 12-1\" stroke=\"#2f2d2b\" stroke-width=\"2\" fill=\"none\"/></g>"
    }
   ],
   "cifras": [
    {
     "v": "× 10",
     "es": "La bentonita sódica puede hinchar más de diez veces su volumen al mojarse: así sella vertederos y almacenes de residuos.",
     "en": "Sodium bentonite can swell more than ten times its volume when wet: that is how it seals landfills and waste repositories.",
     "m": "montmorillonita"
    },
    {
     "v": "100 000 años",
     "es": "Orden de magnitud del tiempo durante el que las barreras de bentonita deben aislar los residuos radiactivos.",
     "en": "Order of magnitude of the time bentonite barriers must isolate radioactive waste.",
     "en_v": "100,000 years"
    },
    {
     "v": "0,4 × 1 nm",
     "es": "Sección de los canales que recorren las fibras de sepiolita, donde quedan atrapados agua, olores y contaminantes.",
     "en": "Cross-section of the channels running through sepiolite fibres, where water, odours and pollutants are trapped.",
     "m": "sepiolita",
     "en_v": "0.4 × 1 nm"
    },
    {
     "v": "Cientos de m²",
     "es": "Superficie de un gramo de arcillas absorbentes como la sepiolita, donde se fijan las impurezas.",
     "en": "Surface area of one gram of absorbent clays such as sepiolite, where impurities are captured.",
     "m": "sepiolita",
     "en_v": "Hundreds of m²"
    },
    {
     "v": "1.º",
     "es": "Puesto de España como productor mundial de sepiolita, con los yacimientos de Madrid y Toledo.",
     "en": "Spain's rank as the world's producer of sepiolite, with the deposits of Madrid and Toledo.",
     "en_v": "1st"
    },
    {
     "v": "> su peso",
     "es": "Líquido que pueden absorber las arcillas fibrosas como la palygorskita y la sepiolita: por eso recogen derrames y orina de mascotas.",
     "en": "Liquid that fibrous clays such as palygorskite and sepiolite can absorb: that is why they soak up spills and pet urine.",
     "m": "palygorskita",
     "en_v": "> its weight"
    }
   ]
  },
  {
   "id": "ciencia",
   "es": "Ciencia y espacio",
   "en": "Science and space",
   "icono": "<circle cx=\"28\" cy=\"32\" r=\"16\"/><path d=\"M8 40q20 10 46-8\"/><circle cx=\"52\" cy=\"14\" r=\"4\"/><path d=\"M20 26h4M30 36h6\"/>",
   "fondo": "<defs><linearGradient id=\"rcienciae9cdb5\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#efdac7\"/><stop offset=\".55\" stop-color=\"#e9cdb5\"/><stop offset=\"1\" stop-color=\"#c0a894\"/></linearGradient><linearGradient id=\"rcienciac98e6b\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d8ad91\"/><stop offset=\".55\" stop-color=\"#c98e6b\"/><stop offset=\"1\" stop-color=\"#a77659\"/></linearGradient><linearGradient id=\"rcienciab87a58\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#cc9e84\"/><stop offset=\".55\" stop-color=\"#b87a58\"/><stop offset=\"1\" stop-color=\"#99664a\"/></linearGradient><linearGradient id=\"rcienciac99273\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d8b097\"/><stop offset=\".55\" stop-color=\"#c99273\"/><stop offset=\"1\" stop-color=\"#a7795f\"/></linearGradient><linearGradient id=\"rcienciaa96d4f\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c1957d\"/><stop offset=\".55\" stop-color=\"#a96d4f\"/><stop offset=\"1\" stop-color=\"#8d5c42\"/></linearGradient><linearGradient id=\"rcienciabf8463\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d1a68c\"/><stop offset=\".55\" stop-color=\"#bf8463\"/><stop offset=\"1\" stop-color=\"#9f6e52\"/></linearGradient><linearGradient id=\"rciencia9e6347\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b98e77\"/><stop offset=\".55\" stop-color=\"#9e6347\"/><stop offset=\"1\" stop-color=\"#84543c\"/></linearGradient><linearGradient id=\"rcienciab07455\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c69a82\"/><stop offset=\".55\" stop-color=\"#b07455\"/><stop offset=\"1\" stop-color=\"#936147\"/></linearGradient><linearGradient id=\"rcienciad6a588\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e1bda6\"/><stop offset=\".55\" stop-color=\"#d6a588\"/><stop offset=\"1\" stop-color=\"#b18870\"/></linearGradient><linearGradient id=\"rcienciae8e6e2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#eeece7\"/><stop offset=\".55\" stop-color=\"#e8e6e2\"/><stop offset=\"1\" stop-color=\"#c0bcb8\"/></linearGradient><linearGradient id=\"rcienciad0d0cc\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#dddcd7\"/><stop offset=\".55\" stop-color=\"#d0d0cc\"/><stop offset=\"1\" stop-color=\"#acaba6\"/></linearGradient><linearGradient id=\"rcienciacfcfca\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#dcdcd6\"/><stop offset=\".55\" stop-color=\"#cfcfca\"/><stop offset=\"1\" stop-color=\"#acaaa5\"/></linearGradient><linearGradient id=\"rciencia5b5753\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#898580\"/><stop offset=\".55\" stop-color=\"#5b5753\"/><stop offset=\"1\" stop-color=\"#4f4a46\"/></linearGradient><linearGradient id=\"rciencia5b5652\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#89847f\"/><stop offset=\".55\" stop-color=\"#5b5652\"/><stop offset=\"1\" stop-color=\"#4f4945\"/></linearGradient><linearGradient id=\"rciencia4a4643\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7d7975\"/><stop offset=\".55\" stop-color=\"#4a4643\"/><stop offset=\"1\" stop-color=\"#413c39\"/></linearGradient><linearGradient id=\"rcienciac9ced2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d8dbdc\"/><stop offset=\".55\" stop-color=\"#c9ced2\"/><stop offset=\"1\" stop-color=\"#a7a9ab\"/></linearGradient><linearGradient id=\"rcienciae8e4dc\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#eeebe3\"/><stop offset=\".55\" stop-color=\"#e8e4dc\"/><stop offset=\"1\" stop-color=\"#c0bbb3\"/></linearGradient><linearGradient id=\"rciencia2f2d2b\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#696763\"/><stop offset=\".55\" stop-color=\"#2f2d2b\"/><stop offset=\"1\" stop-color=\"#2c2826\"/></linearGradient><linearGradient id=\"rcienciad9c9b0\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e4d7c3\"/><stop offset=\".55\" stop-color=\"#d9c9b0\"/><stop offset=\"1\" stop-color=\"#b4a590\"/></linearGradient><linearGradient id=\"rciencia5f86a8\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8ca7bd\"/><stop offset=\".55\" stop-color=\"#5f86a8\"/><stop offset=\"1\" stop-color=\"#52708a\"/></linearGradient><linearGradient id=\"rcienciab84a3a\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#cc7c6e\"/><stop offset=\".55\" stop-color=\"#b84a3a\"/><stop offset=\"1\" stop-color=\"#994032\"/></linearGradient><linearGradient id=\"rcienciac9a24b\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d8bb7a\"/><stop offset=\".55\" stop-color=\"#c9a24b\"/><stop offset=\"1\" stop-color=\"#a7863f\"/></linearGradient><linearGradient id=\"rciencia6f8f64\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#97ae8c\"/><stop offset=\".55\" stop-color=\"#6f8f64\"/><stop offset=\"1\" stop-color=\"#5f7753\"/></linearGradient><linearGradient id=\"rcienciae9dfcb\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#efe7d6\"/><stop offset=\".55\" stop-color=\"#e9dfcb\"/><stop offset=\"1\" stop-color=\"#c0b7a6\"/></linearGradient><linearGradient id=\"rciencia3c7bae\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#739fc2\"/><stop offset=\".55\" stop-color=\"#3c7bae\"/><stop offset=\"1\" stop-color=\"#36678e\"/></linearGradient><linearGradient id=\"rcienciaf4efe4\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f7f3e8\"/><stop offset=\".55\" stop-color=\"#f4efe4\"/><stop offset=\"1\" stop-color=\"#c9c4ba\"/></linearGradient><linearGradient id=\"rcienciacdbca0\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#dbceb8\"/><stop offset=\".55\" stop-color=\"#cdbca0\"/><stop offset=\"1\" stop-color=\"#aa9b83\"/></linearGradient><linearGradient id=\"rcienciab3a084\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c8baa3\"/><stop offset=\".55\" stop-color=\"#b3a084\"/><stop offset=\"1\" stop-color=\"#95846d\"/></linearGradient><linearGradient id=\"rcienciad9cbb4\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e4d9c6\"/><stop offset=\".55\" stop-color=\"#d9cbb4\"/><stop offset=\"1\" stop-color=\"#b4a793\"/></linearGradient><linearGradient id=\"rcienciaa8957a\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c0b29c\"/><stop offset=\".55\" stop-color=\"#a8957a\"/><stop offset=\"1\" stop-color=\"#8c7c65\"/></linearGradient><linearGradient id=\"rcienciac7b597\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d7c9b1\"/><stop offset=\".55\" stop-color=\"#c7b597\"/><stop offset=\"1\" stop-color=\"#a5957c\"/></linearGradient><linearGradient id=\"rciencia9e8b70\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b9ab95\"/><stop offset=\".55\" stop-color=\"#9e8b70\"/><stop offset=\"1\" stop-color=\"#84745d\"/></linearGradient><linearGradient id=\"rcienciad3c3a8\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#dfd3bd\"/><stop offset=\".55\" stop-color=\"#d3c3a8\"/><stop offset=\"1\" stop-color=\"#afa08a\"/></linearGradient><linearGradient id=\"rcienciab6a387\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#cabca6\"/><stop offset=\".55\" stop-color=\"#b6a387\"/><stop offset=\"1\" stop-color=\"#98876f\"/></linearGradient><linearGradient id=\"rcienciaa39074\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#bdae98\"/><stop offset=\".55\" stop-color=\"#a39074\"/><stop offset=\"1\" stop-color=\"#887860\"/></linearGradient><linearGradient id=\"rcienciacfbea2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#dccfb9\"/><stop offset=\".55\" stop-color=\"#cfbea2\"/><stop offset=\"1\" stop-color=\"#ac9c85\"/></linearGradient><linearGradient id=\"rcienciaad9a7e\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c4b59f\"/><stop offset=\".55\" stop-color=\"#ad9a7e\"/><stop offset=\"1\" stop-color=\"#908068\"/></linearGradient><linearGradient id=\"rcienciab0a99f\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c6c0b7\"/><stop offset=\".55\" stop-color=\"#b0a99f\"/><stop offset=\"1\" stop-color=\"#938c82\"/></linearGradient><linearGradient id=\"rcienciaa59e93\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#beb8ae\"/><stop offset=\".55\" stop-color=\"#a59e93\"/><stop offset=\"1\" stop-color=\"#8a8379\"/></linearGradient><linearGradient id=\"rciencia8a7a64\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ab9e8c\"/><stop offset=\".55\" stop-color=\"#8a7a64\"/><stop offset=\"1\" stop-color=\"#746653\"/></linearGradient><linearGradient id=\"rcienciaece5d8\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f1ebe0\"/><stop offset=\".55\" stop-color=\"#ece5d8\"/><stop offset=\"1\" stop-color=\"#c3bcb0\"/></linearGradient><filter id=\"rcienciash\" x=\"-10%\" y=\"-10%\" width=\"125%\" height=\"130%\"><feDropShadow dx=\"1.6\" dy=\"2.2\" stdDeviation=\"1.8\" flood-color=\"#2a1f15\" flood-opacity=\".22\"/></filter><radialGradient id=\"rciencialuz\" cx=\".2\" cy=\".1\" r=\".9\"><stop offset=\"0\" stop-color=\"rgba(255,250,235,.28)\"/><stop offset=\"1\" stop-color=\"rgba(255,250,235,0)\"/></radialGradient></defs><defs><linearGradient id=\"dCr\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#8e959b\"/><stop offset=\"0.3\" stop-color=\"#f4f6f7\"/><stop offset=\"0.55\" stop-color=\"#b7bec4\"/><stop offset=\"1\" stop-color=\"#6f767c\"/></linearGradient><linearGradient id=\"dCrV\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f4f6f7\"/><stop offset=\"1\" stop-color=\"#8e959b\"/></linearGradient><linearGradient id=\"dVid\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c9dbe3\"/><stop offset=\"0.35\" stop-color=\"#f4f9fb\"/><stop offset=\"0.6\" stop-color=\"#d7e5ea\"/><stop offset=\"1\" stop-color=\"#a9c0c9\"/></linearGradient><linearGradient id=\"dGoma\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#5a5550\"/><stop offset=\"0.4\" stop-color=\"#2e2b28\"/><stop offset=\"1\" stop-color=\"#1d1b19\"/></linearGradient><linearGradient id=\"dAmar\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e9b949\"/><stop offset=\"0.4\" stop-color=\"#f7d77a\"/><stop offset=\"1\" stop-color=\"#b88a25\"/></linearGradient><linearGradient id=\"dRojo\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c2464a\"/><stop offset=\"1\" stop-color=\"#6e1c20\"/></linearGradient><linearGradient id=\"dVerde\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#86a272\"/><stop offset=\"1\" stop-color=\"#4f6a41\"/></linearGradient><linearGradient id=\"dHierba\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#93ad78\"/><stop offset=\"1\" stop-color=\"#6c8757\"/></linearGradient><linearGradient id=\"dMadera\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a98763\"/><stop offset=\"1\" stop-color=\"#7a5a3e\"/></linearGradient><linearGradient id=\"dBlanco\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#dcdad3\"/></linearGradient><linearGradient id=\"dLlama\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff2b0\"/><stop offset=\"0.5\" stop-color=\"#f6a33a\"/><stop offset=\"1\" stop-color=\"#d1491f\"/></linearGradient><linearGradient id=\"dAzul\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7aa6c9\"/><stop offset=\"1\" stop-color=\"#355f86\"/></linearGradient><linearGradient id=\"dEsp\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#10131c\"/><stop offset=\"1\" stop-color=\"#2a2f3d\"/></linearGradient><filter id=\"dBl\"><feGaussianBlur stdDeviation=\"1.2\"/></filter><filter id=\"dBl3\" x=\"-40%\" y=\"-40%\" width=\"180%\" height=\"180%\"><feGaussianBlur stdDeviation=\"3\"/></filter></defs><rect width=\"800\" height=\"460\" fill=\"#f6f4f0\"/><rect x=\"10.0\" y=\"10.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect x=\"273.3\" y=\"10.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect x=\"536.7\" y=\"10.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect x=\"10.0\" y=\"235.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect x=\"273.3\" y=\"235.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect x=\"536.7\" y=\"235.0\" width=\"253.3\" height=\"215.0\" fill=\"#fff\" stroke=\"#cfc8bc\" stroke-width=\"1\"/><rect width=\"800\" height=\"460\" fill=\"url(#rciencialuz)\" pointer-events=\"none\"/>",
   "items": [
    {
     "id": "marte",
     "x": 32,
     "y": 32,
     "lx": 160,
     "ly": 170,
     "apl": null,
     "m": [
      "montmorillonita",
      "saponita",
      "nontronita"
     ],
     "es": {
      "n": "Arcillas en Marte",
      "a": "Esmectitas (saponita, nontronita, montmorillonita)",
      "t": "Los vehículos que exploran Marte han encontrado arcillas en antiguos lagos y deltas. Como las arcillas se forman en presencia de agua, demuestran que el planeta fue húmedo y quizá habitable. El laboratorio a bordo del Curiosity identifica los minerales por difracción de rayos X, la misma técnica que puedes probar en esta web.",
      "s": "Las arcillas conservan bien la materia orgánica, por eso son un objetivo prioritario en la búsqueda de rastros de vida."
     },
     "en": {
      "n": "Clays on Mars",
      "a": "Smectites (saponite, nontronite, montmorillonite)",
      "t": "The rovers exploring Mars have found clays in ancient lakes and deltas. Because clays form in the presence of water, they show that the planet was wet and perhaps habitable. The laboratory on board Curiosity identifies minerals by X-ray diffraction, the same technique you can try on this website.",
      "s": "Clays preserve organic matter well, which makes them a priority target in the search for traces of life."
     },
     "dib": "<g filter=\"url(#rcienciash)\"><rect x=\"10.0\" y=\"10.0\" width=\"253.3\" height=\"215.0\" fill=\"url(#rcienciae9cdb5)\"/><path d=\"M10.0 120.0Q86.0 110.0 149.3 122.0T263.3 118.0V225.0H10.0Z\" fill=\"url(#rcienciac98e6b)\" opacity=\".9\"/><path d=\"M10.0 134.0Q86.0 124.0 149.3 136.0T263.3 132.0V225.0H10.0Z\" fill=\"url(#rcienciab87a58)\" opacity=\".9\"/><path d=\"M10.0 148.0Q86.0 138.0 149.3 150.0T263.3 146.0V225.0H10.0Z\" fill=\"url(#rcienciac99273)\" opacity=\".9\"/><path d=\"M10.0 162.0Q86.0 152.0 149.3 164.0T263.3 160.0V225.0H10.0Z\" fill=\"url(#rcienciaa96d4f)\" opacity=\".9\"/><path d=\"M10.0 176.0Q86.0 166.0 149.3 178.0T263.3 174.0V225.0H10.0Z\" fill=\"url(#rcienciabf8463)\" opacity=\".9\"/><path d=\"M10.0 190.0Q86.0 180.0 149.3 192.0T263.3 188.0V225.0H10.0Z\" fill=\"url(#rciencia9e6347)\" opacity=\".9\"/><path d=\"M10.0 204.0Q86.0 194.0 149.3 206.0T263.3 202.0V225.0H10.0Z\" fill=\"url(#rcienciab07455)\" opacity=\".9\"/><path d=\"M10.0 122.0L80.0 66.0L140.0 110.0L180.0 86.0L263.3 116.0V130.0H10.0Z\" fill=\"url(#rcienciad6a588)\" opacity=\".8\"/><rect x=\"130.0\" y=\"160.0\" width=\"70\" height=\"20\" rx=\"3\" fill=\"url(#rcienciae8e6e2)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M186.0 160.0V132.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"178.0\" y=\"122.0\" width=\"18\" height=\"10\" fill=\"url(#rcienciad0d0cc)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M138.0 160.0l-10-8h26z\" fill=\"url(#rcienciacfcfca)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"138.0\" cy=\"190.0\" r=\"8\" fill=\"url(#rciencia5b5753)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"165.0\" cy=\"190.0\" r=\"8\" fill=\"url(#rciencia5b5753)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"192.0\" cy=\"190.0\" r=\"8\" fill=\"url(#rciencia5b5753)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M138.0 180.0V184.0M165.0 180.0V184.0M192.0 180.0V184.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"130.0\" y=\"24.0\" width=\"118\" height=\"64\" fill=\"#fff\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M138.0 80.0H242.0M138.0 80.0V30.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M140.0 78.0L147.0 74.0L151.0 40.0L155.0 74.0L176.0 75.0L180.0 62.0L184.0 75.0L204.0 72.0L208.0 54.0L212.0 73.0L240.0 76.0\" fill=\"none\" stroke=\"#b84a3a\" stroke-width=\"1.4\"/><rect x=\"140.0\" y=\"154\" width=\"54\" height=\"5\" fill=\"url(#dAzul)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M142.0 154v5\" stroke=\"#9cc0dc\" stroke-width=\".5\"/><path d=\"M148.0 154v5\" stroke=\"#9cc0dc\" stroke-width=\".5\"/><path d=\"M154.0 154v5\" stroke=\"#9cc0dc\" stroke-width=\".5\"/><path d=\"M160.0 154v5\" stroke=\"#9cc0dc\" stroke-width=\".5\"/><path d=\"M166.0 154v5\" stroke=\"#9cc0dc\" stroke-width=\".5\"/><path d=\"M172.0 154v5\" stroke=\"#9cc0dc\" stroke-width=\".5\"/><path d=\"M178.0 154v5\" stroke=\"#9cc0dc\" stroke-width=\".5\"/><path d=\"M184.0 154v5\" stroke=\"#9cc0dc\" stroke-width=\".5\"/><path d=\"M190.0 154v5\" stroke=\"#9cc0dc\" stroke-width=\".5\"/><circle cx=\"138.0\" cy=\"190\" r=\"8\" fill=\"url(#dGoma)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><circle cx=\"138.0\" cy=\"190\" r=\"4.4\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M138.0 190L142.0 190.0\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M138.0 190L140.0 193.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M138.0 190L136.0 193.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M138.0 190L134.0 190.0\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M138.0 190L136.0 186.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M138.0 190L140.0 186.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><circle cx=\"138.0\" cy=\"190\" r=\"1.2\" fill=\"#5d646a\"/><circle cx=\"165.0\" cy=\"190\" r=\"8\" fill=\"url(#dGoma)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><circle cx=\"165.0\" cy=\"190\" r=\"4.4\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M165.0 190L169.0 190.0\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M165.0 190L167.0 193.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M165.0 190L163.0 193.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M165.0 190L161.0 190.0\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M165.0 190L163.0 186.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M165.0 190L167.0 186.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><circle cx=\"165.0\" cy=\"190\" r=\"1.2\" fill=\"#5d646a\"/><circle cx=\"192.0\" cy=\"190\" r=\"8\" fill=\"url(#dGoma)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><circle cx=\"192.0\" cy=\"190\" r=\"4.4\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M192.0 190L196.0 190.0\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M192.0 190L194.0 193.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M192.0 190L190.0 193.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M192.0 190L188.0 190.0\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M192.0 190L190.0 186.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M192.0 190L194.0 186.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><circle cx=\"192.0\" cy=\"190\" r=\"1.2\" fill=\"#5d646a\"/><circle cx=\"192.0\" cy=\"127\" r=\"3\" fill=\"url(#dEsp)\"/><circle cx=\"240.0\" cy=\"106\" r=\"10\" fill=\"#f3e2c8\" opacity=\".55\" filter=\"url(#dBl)\"/><ellipse cx=\"166.0\" cy=\"199\" rx=\"40\" ry=\"2.5\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/></g>"
    },
    {
     "id": "ryugu",
     "x": 295.3,
     "y": 32,
     "lx": 335.3,
     "ly": 88,
     "apl": null,
     "m": [
      "saponita",
      "lizardita"
     ],
     "es": {
      "n": "Arcillas en asteroides",
      "a": "Saponita y serpentina",
      "t": "Las muestras que la sonda japonesa Hayabusa2 trajo del asteroide Ryugu en 2020 están formadas sobre todo por arcillas: una matriz de serpentina y saponita. Se formaron cuando el agua líquida alteró las rocas del asteroide del que procede Ryugu, en los primeros millones de años del sistema solar.",
      "s": "Las muestras del asteroide Bennu, traídas por la misión OSIRIS-REx, también son ricas en minerales de la arcilla."
     },
     "en": {
      "n": "Clays in asteroids",
      "a": "Saponite and serpentine",
      "t": "The samples that the Japanese Hayabusa2 probe brought back from asteroid Ryugu in 2020 consist mainly of clays: a matrix of serpentine and saponite. They formed when liquid water altered the rocks of Ryugu's parent asteroid, in the first few million years of the Solar System.",
      "s": "Samples from asteroid Bennu, brought back by the OSIRIS-REx mission, are also rich in clay minerals."
     },
     "dib": "<g filter=\"url(#rcienciash)\"><rect x=\"273.333\" y=\"10\" width=\"253.333\" height=\"215\" fill=\"url(#dEsp)\"/><circle cx=\"293.333\" cy=\"40\" r=\"0.8\" fill=\"#fff\" opacity=\"0.8\"/><circle cx=\"333.333\" cy=\"28\" r=\"0.6\" fill=\"#fff\" opacity=\"0.6\"/><circle cx=\"473.333\" cy=\"34\" r=\"1\" fill=\"#fff\" opacity=\"0.9\"/><circle cx=\"513.3330000000001\" cy=\"70\" r=\"0.7\" fill=\"#fff\" opacity=\"0.7\"/><circle cx=\"303.333\" cy=\"200\" r=\"0.8\" fill=\"#fff\" opacity=\"0.7\"/><circle cx=\"443.333\" cy=\"210\" r=\"0.6\" fill=\"#fff\" opacity=\"0.6\"/><circle cx=\"383.333\" cy=\"30\" r=\"0.5\" fill=\"#fff\" opacity=\"0.5\"/><circle cx=\"287.333\" cy=\"130\" r=\"0.6\" fill=\"#fff\" opacity=\"0.6\"/><path d=\"M313.33333333333337 120.0Q317.33333333333337 70.0 363.33333333333337 62.0Q403.33333333333337 50.0 423.33333333333337 90.0Q449.33333333333337 130.0 419.33333333333337 166.0Q383.33333333333337 196.0 343.33333333333337 176.0Q309.33333333333337 160.0 313.33333333333337 120.0Z\" fill=\"url(#rciencia5b5652)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><ellipse cx=\"353.33333333333337\" cy=\"102.0\" rx=\"10\" ry=\"7.0\" fill=\"url(#rciencia4a4643)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><ellipse cx=\"393.33333333333337\" cy=\"130.0\" rx=\"13\" ry=\"9.1\" fill=\"url(#rciencia4a4643)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><ellipse cx=\"365.33333333333337\" cy=\"156.0\" rx=\"7\" ry=\"4.9\" fill=\"url(#rciencia4a4643)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><ellipse cx=\"403.33333333333337\" cy=\"86.0\" rx=\"6\" ry=\"4.2\" fill=\"url(#rciencia4a4643)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><ellipse cx=\"337.33333333333337\" cy=\"134.0\" rx=\"5\" ry=\"3.5\" fill=\"url(#rciencia4a4643)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><rect x=\"333.33333333333337\" y=\"200.0\" width=\"40\" height=\"12\" rx=\"6\" fill=\"url(#rcienciac9ced2)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><clipPath id=\"cRy\"><circle cx=\"478.33333333333337\" cy=\"145.0\" r=\"50\"/></clipPath><circle cx=\"478.33333333333337\" cy=\"145.0\" r=\"50\" fill=\"#fff\"/><g clip-path=\"url(#cRy)\"><rect x=\"423.33333333333337\" y=\"90.0\" width=\"110\" height=\"110\" fill=\"url(#rcienciae8e4dc)\"/><g transform=\"rotate(20 453.33333333333337 120.0)\"><line x1=\"441.33333333333337\" y1=\"114.0\" x2=\"465.33333333333337\" y2=\"114.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"441.33333333333337\" y1=\"117.0\" x2=\"465.33333333333337\" y2=\"117.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"441.33333333333337\" y1=\"120.0\" x2=\"465.33333333333337\" y2=\"120.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"441.33333333333337\" y1=\"123.0\" x2=\"465.33333333333337\" y2=\"123.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"441.33333333333337\" y1=\"126.0\" x2=\"465.33333333333337\" y2=\"126.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/></g><g transform=\"rotate(-30 489.33333333333337 114.0)\"><line x1=\"477.33333333333337\" y1=\"108.0\" x2=\"501.33333333333337\" y2=\"108.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"477.33333333333337\" y1=\"111.0\" x2=\"501.33333333333337\" y2=\"111.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"477.33333333333337\" y1=\"114.0\" x2=\"501.33333333333337\" y2=\"114.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"477.33333333333337\" y1=\"117.0\" x2=\"501.33333333333337\" y2=\"117.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"477.33333333333337\" y1=\"120.0\" x2=\"501.33333333333337\" y2=\"120.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/></g><g transform=\"rotate(60 471.33333333333337 152.0)\"><line x1=\"459.33333333333337\" y1=\"146.0\" x2=\"483.33333333333337\" y2=\"146.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"459.33333333333337\" y1=\"149.0\" x2=\"483.33333333333337\" y2=\"149.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"459.33333333333337\" y1=\"152.0\" x2=\"483.33333333333337\" y2=\"152.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"459.33333333333337\" y1=\"155.0\" x2=\"483.33333333333337\" y2=\"155.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"459.33333333333337\" y1=\"158.0\" x2=\"483.33333333333337\" y2=\"158.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/></g><g transform=\"rotate(5 509.33333333333337 150.0)\"><line x1=\"497.33333333333337\" y1=\"144.0\" x2=\"521.3333333333334\" y2=\"144.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"497.33333333333337\" y1=\"147.0\" x2=\"521.3333333333334\" y2=\"147.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"497.33333333333337\" y1=\"150.0\" x2=\"521.3333333333334\" y2=\"150.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"497.33333333333337\" y1=\"153.0\" x2=\"521.3333333333334\" y2=\"153.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"497.33333333333337\" y1=\"156.0\" x2=\"521.3333333333334\" y2=\"156.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/></g><g transform=\"rotate(-45 443.33333333333337 170.0)\"><line x1=\"431.33333333333337\" y1=\"164.0\" x2=\"455.33333333333337\" y2=\"164.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"431.33333333333337\" y1=\"167.0\" x2=\"455.33333333333337\" y2=\"167.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"431.33333333333337\" y1=\"170.0\" x2=\"455.33333333333337\" y2=\"170.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"431.33333333333337\" y1=\"173.0\" x2=\"455.33333333333337\" y2=\"173.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"431.33333333333337\" y1=\"176.0\" x2=\"455.33333333333337\" y2=\"176.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/></g><g transform=\"rotate(35 487.33333333333337 180.0)\"><line x1=\"475.33333333333337\" y1=\"174.0\" x2=\"499.33333333333337\" y2=\"174.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"475.33333333333337\" y1=\"177.0\" x2=\"499.33333333333337\" y2=\"177.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"475.33333333333337\" y1=\"180.0\" x2=\"499.33333333333337\" y2=\"180.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"475.33333333333337\" y1=\"183.0\" x2=\"499.33333333333337\" y2=\"183.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/><line x1=\"475.33333333333337\" y1=\"186.0\" x2=\"499.33333333333337\" y2=\"186.0\" stroke=\"#4f4a44\" stroke-width=\"1.15\"/></g><circle cx=\"469.33333333333337\" cy=\"132.0\" r=\"4\" fill=\"url(#rciencia2f2d2b)\"/><circle cx=\"501.33333333333337\" cy=\"132.0\" r=\"4\" fill=\"url(#rciencia2f2d2b)\"/><circle cx=\"459.33333333333337\" cy=\"146.0\" r=\"4\" fill=\"url(#rciencia2f2d2b)\"/></g><circle cx=\"478.33333333333337\" cy=\"145.0\" r=\"50\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.15\"/><circle cx=\"393.33333333333337\" cy=\"130.0\" r=\"7\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><line x1=\"393.33333333333337\" y1=\"130.0\" x2=\"431.33333333333337\" y2=\"138.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><path d=\"M333.333 80Q363.333 66 393.333 72\" stroke=\"#a9a39b\" stroke-width=\"3\" opacity=\".6\" fill=\"none\" filter=\"url(#dBl)\"/><path d=\"M343.333 102a10 7.0 0 0 1 20 0\" stroke=\"#8d8781\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M380.333 130a13 9.1 0 0 1 26 0\" stroke=\"#8d8781\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M358.333 156a7 4.8999999999999995 0 0 1 14 0\" stroke=\"#8d8781\" stroke-width=\"1.2\" fill=\"none\"/></g>"
    },
    {
     "id": "origenvida",
     "x": 558.7,
     "y": 32,
     "lx": 578.7,
     "ly": 120,
     "apl": "catalisis",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "El origen de la vida",
      "a": "Montmorillonita",
      "t": "En el laboratorio, la montmorillonita cataliza la unión de nucleótidos y forma cadenas de ARN de hasta unos 50 eslabones, algo que en agua sola no ocurre. Por eso las arcillas son candidatas a haber participado en la química que precedió a la vida.",
      "s": "La montmorillonita también acelera la formación de vesículas, precursoras de las membranas celulares."
     },
     "en": {
      "n": "The origin of life",
      "a": "Montmorillonite",
      "t": "In the laboratory, montmorillonite catalyses the joining of nucleotides and forms RNA chains of up to about 50 units, something that does not happen in water alone. That is why clays are candidates for a role in the chemistry that preceded life.",
      "s": "Montmorillonite also speeds up the formation of vesicles, precursors of cell membranes."
     },
     "dib": "<g filter=\"url(#rcienciash)\"><rect x=\"556.6666666666667\" y=\"138.0\" width=\"213.3\" height=\"10\" fill=\"url(#rcienciad9c9b0)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"556.6666666666667\" y=\"158.0\" width=\"213.3\" height=\"10\" fill=\"url(#rcienciad9c9b0)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"556.6666666666667\" y=\"178.0\" width=\"213.3\" height=\"10\" fill=\"url(#rcienciad9c9b0)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M566.6666666666667 126.0L566.7 126.0L579.2 124.1L591.7 123.0L604.2 123.4L616.7 125.0L629.2 127.1L641.7 128.6L654.2 128.9L666.7 127.9L679.2 125.9L691.7 124.0L704.2 123.0L716.7 123.4L729.2 125.0L741.7 127.1L754.2 128.6\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1\"/><circle cx=\"566.7\" cy=\"126.0\" r=\"5\" fill=\"url(#rciencia5f86a8)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"579.2\" cy=\"124.1\" r=\"5\" fill=\"url(#rcienciab84a3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"591.7\" cy=\"123.0\" r=\"5\" fill=\"url(#rcienciac9a24b)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"604.2\" cy=\"123.4\" r=\"5\" fill=\"url(#rciencia6f8f64)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"616.7\" cy=\"125.0\" r=\"5\" fill=\"url(#rciencia5f86a8)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"629.2\" cy=\"127.1\" r=\"5\" fill=\"url(#rcienciab84a3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"641.7\" cy=\"128.6\" r=\"5\" fill=\"url(#rcienciac9a24b)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"654.2\" cy=\"128.9\" r=\"5\" fill=\"url(#rciencia6f8f64)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"666.7\" cy=\"127.9\" r=\"5\" fill=\"url(#rciencia5f86a8)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"679.2\" cy=\"125.9\" r=\"5\" fill=\"url(#rcienciab84a3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"691.7\" cy=\"124.0\" r=\"5\" fill=\"url(#rcienciac9a24b)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"704.2\" cy=\"123.0\" r=\"5\" fill=\"url(#rciencia6f8f64)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"716.7\" cy=\"123.4\" r=\"5\" fill=\"url(#rciencia5f86a8)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"729.2\" cy=\"125.0\" r=\"5\" fill=\"url(#rcienciab84a3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"741.7\" cy=\"127.1\" r=\"5\" fill=\"url(#rcienciac9a24b)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"754.2\" cy=\"128.6\" r=\"5\" fill=\"url(#rciencia6f8f64)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"736.6666666666667\" cy=\"80.0\" r=\"5\" fill=\"url(#rciencia6f8f64)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"758.6666666666667\" cy=\"66.0\" r=\"5\" fill=\"url(#rciencia5f86a8)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"742.6666666666667\" cy=\"54.0\" r=\"5\" fill=\"url(#rcienciac9a24b)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M558.666 139L767.999 139\" stroke=\"#fff\" stroke-width=\"1.4\" stroke-linecap=\"round\" opacity=\"0.6\" filter=\"url(#dBl)\"/><path d=\"M558.666 159L767.999 159\" stroke=\"#fff\" stroke-width=\"1.4\" stroke-linecap=\"round\" opacity=\"0.6\" filter=\"url(#dBl)\"/><path d=\"M558.666 179L767.999 179\" stroke=\"#fff\" stroke-width=\"1.4\" stroke-linecap=\"round\" opacity=\"0.6\" filter=\"url(#dBl)\"/></g>"
    },
    {
     "id": "azulmaya",
     "x": 241.3,
     "y": 257,
     "lx": 213.3,
     "ly": 295,
     "apl": "azulmaya",
     "m": [
      "palygorskita"
     ],
     "es": {
      "n": "Azul maya",
      "a": "Palygorskita con añil",
      "t": "Los mayas calentaban palygorskita con añil y obtenían un azul intenso: las moléculas del colorante quedan protegidas dentro de los canales de la arcilla. Por eso ha resistido siglos de clima tropical en murales y esculturas.",
      "s": "Se considera uno de los primeros nanocompuestos de la historia."
     },
     "en": {
      "n": "Maya blue",
      "a": "Palygorskite with indigo",
      "t": "The Maya heated palygorskite with indigo to obtain an intense blue: the dye molecules are protected inside the clay's channels. That is why it has survived centuries of tropical climate on murals and sculptures.",
      "s": "It is considered one of the first nanocomposites in history."
     },
     "dib": "<g filter=\"url(#rcienciash)\"><path d=\"M26.0 431.0V285.0L44.0 275.0L68.0 281.0L94.0 271.0L114.0 279.0L128.0 275.0V431.0Z\" fill=\"url(#rcienciae9dfcb)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M34.0 295.0H120.0V395.0H34.0Z\" fill=\"url(#rciencia3c7bae)\"/><path d=\"M44.0 309.0h20v20h-20zM76.0 309.0h32v8h-32zM76.0 325.0h20v8h-20zM44.0 347.0h64v7h-64zM44.0 365.0h42v10h-42z\" fill=\"url(#rcienciae9dfcb)\" opacity=\".85\"/><clipPath id=\"cMy\"><circle cx=\"210.0\" cy=\"345.0\" r=\"56\"/></clipPath><circle cx=\"210.0\" cy=\"345.0\" r=\"56\" fill=\"#fff\"/><g clip-path=\"url(#cMy)\"><rect x=\"150.0\" y=\"285.0\" width=\"120\" height=\"120\" fill=\"url(#rcienciaf4efe4)\"/><rect x=\"156.0\" y=\"291.0\" width=\"22\" height=\"17\" fill=\"#fff\" stroke=\"#8a7a64\" stroke-width=\"3\"/><rect x=\"156.0\" y=\"319.0\" width=\"22\" height=\"17\" fill=\"#fff\" stroke=\"#8a7a64\" stroke-width=\"3\"/><rect x=\"156.0\" y=\"347.0\" width=\"22\" height=\"17\" fill=\"#fff\" stroke=\"#8a7a64\" stroke-width=\"3\"/><rect x=\"156.0\" y=\"375.0\" width=\"22\" height=\"17\" fill=\"#fff\" stroke=\"#8a7a64\" stroke-width=\"3\"/><rect x=\"186.0\" y=\"291.0\" width=\"22\" height=\"17\" fill=\"#fff\" stroke=\"#8a7a64\" stroke-width=\"3\"/><rect x=\"186.0\" y=\"319.0\" width=\"22\" height=\"17\" fill=\"#fff\" stroke=\"#8a7a64\" stroke-width=\"3\"/><rect x=\"186.0\" y=\"347.0\" width=\"22\" height=\"17\" fill=\"#fff\" stroke=\"#8a7a64\" stroke-width=\"3\"/><rect x=\"186.0\" y=\"375.0\" width=\"22\" height=\"17\" fill=\"#fff\" stroke=\"#8a7a64\" stroke-width=\"3\"/><rect x=\"216.0\" y=\"291.0\" width=\"22\" height=\"17\" fill=\"#fff\" stroke=\"#8a7a64\" stroke-width=\"3\"/><rect x=\"216.0\" y=\"319.0\" width=\"22\" height=\"17\" fill=\"#fff\" stroke=\"#8a7a64\" stroke-width=\"3\"/><rect x=\"216.0\" y=\"347.0\" width=\"22\" height=\"17\" fill=\"#fff\" stroke=\"#8a7a64\" stroke-width=\"3\"/><rect x=\"216.0\" y=\"375.0\" width=\"22\" height=\"17\" fill=\"#fff\" stroke=\"#8a7a64\" stroke-width=\"3\"/><rect x=\"246.0\" y=\"291.0\" width=\"22\" height=\"17\" fill=\"#fff\" stroke=\"#8a7a64\" stroke-width=\"3\"/><rect x=\"246.0\" y=\"319.0\" width=\"22\" height=\"17\" fill=\"#fff\" stroke=\"#8a7a64\" stroke-width=\"3\"/><rect x=\"246.0\" y=\"347.0\" width=\"22\" height=\"17\" fill=\"#fff\" stroke=\"#8a7a64\" stroke-width=\"3\"/><rect x=\"246.0\" y=\"375.0\" width=\"22\" height=\"17\" fill=\"#fff\" stroke=\"#8a7a64\" stroke-width=\"3\"/><path d=\"M161.0 299.5h12\" stroke=\"#2f5f8f\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M191.0 327.5h12\" stroke=\"#2f5f8f\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M221.0 299.5h12\" stroke=\"#2f5f8f\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M251.0 355.5h12\" stroke=\"#2f5f8f\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M161.0 355.5h12\" stroke=\"#2f5f8f\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M221.0 383.5h12\" stroke=\"#2f5f8f\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M191.0 383.5h12\" stroke=\"#2f5f8f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><circle cx=\"210.0\" cy=\"345.0\" r=\"56\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.15\"/><circle cx=\"100.0\" cy=\"345.0\" r=\"8\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><line x1=\"100.0\" y1=\"345.0\" x2=\"154.0\" y2=\"345.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><path d=\"M26.0 431V285\" stroke=\"#fff\" stroke-width=\"2\" opacity=\".4\"/><path d=\"M30.0 405q4-6 8 0\" fill=\"none\" stroke=\"#c9b58f\" stroke-width=\".8\"/><path d=\"M44.0 405q4-6 8 0\" fill=\"none\" stroke=\"#c9b58f\" stroke-width=\".8\"/><path d=\"M58.0 405q4-6 8 0\" fill=\"none\" stroke=\"#c9b58f\" stroke-width=\".8\"/><path d=\"M72.0 405q4-6 8 0\" fill=\"none\" stroke=\"#c9b58f\" stroke-width=\".8\"/><path d=\"M86.0 405q4-6 8 0\" fill=\"none\" stroke=\"#c9b58f\" stroke-width=\".8\"/><path d=\"M100.0 405q4-6 8 0\" fill=\"none\" stroke=\"#c9b58f\" stroke-width=\".8\"/></g>"
    },
    {
     "id": "paleoclima",
     "x": 504.7,
     "y": 257,
     "lx": 337.3,
     "ly": 295,
     "apl": null,
     "m": [
      "caolinita",
      "illita",
      "clorita",
      "montmorillonita"
     ],
     "es": {
      "n": "Archivos del clima del pasado",
      "a": "Caolinita, illita, clorita y esmectitas",
      "t": "Qué arcillas se forman depende del clima: la caolinita abunda en climas cálidos y húmedos; la illita y la clorita, en climas fríos o secos. Analizando las arcillas de los sondeos de sedimentos marinos o lacustres capa a capa, se reconstruyen los cambios del clima de millones de años.",
      "s": "Por eso la difracción de rayos X de arcillas es una herramienta habitual en paleoclimatología."
     },
     "en": {
      "n": "Archives of past climate",
      "a": "Kaolinite, illite, chlorite and smectites",
      "t": "Which clays form depends on climate: kaolinite is abundant in warm, humid climates; illite and chlorite in cold or dry ones. By analysing the clays in marine or lake sediment cores layer by layer, climate changes over millions of years can be reconstructed.",
      "s": "This is why X-ray diffraction of clays is a routine tool in palaeoclimatology."
     },
     "dib": "<g filter=\"url(#rcienciash)\"><rect x=\"303.33333333333337\" y=\"255.0\" width=\"34\" height=\"180\" rx=\"4\" fill=\"url(#rcienciacdbca0)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"303.33333333333337\" y=\"255.0\" width=\"34\" height=\"8\" fill=\"url(#rcienciab3a084)\"/><rect x=\"303.33333333333337\" y=\"273.0\" width=\"34\" height=\"11\" fill=\"url(#rcienciad9cbb4)\"/><rect x=\"303.33333333333337\" y=\"291.0\" width=\"34\" height=\"14\" fill=\"url(#rcienciaa8957a)\"/><rect x=\"303.33333333333337\" y=\"309.0\" width=\"34\" height=\"8\" fill=\"url(#rcienciac7b597)\"/><rect x=\"303.33333333333337\" y=\"327.0\" width=\"34\" height=\"11\" fill=\"url(#rciencia9e8b70)\"/><rect x=\"303.33333333333337\" y=\"345.0\" width=\"34\" height=\"14\" fill=\"url(#rcienciad3c3a8)\"/><rect x=\"303.33333333333337\" y=\"363.0\" width=\"34\" height=\"8\" fill=\"url(#rcienciab6a387)\"/><rect x=\"303.33333333333337\" y=\"381.0\" width=\"34\" height=\"11\" fill=\"url(#rcienciaa39074)\"/><rect x=\"303.33333333333337\" y=\"399.0\" width=\"34\" height=\"14\" fill=\"url(#rcienciacfbea2)\"/><rect x=\"303.33333333333337\" y=\"417.0\" width=\"34\" height=\"8\" fill=\"url(#rcienciaad9a7e)\"/><rect x=\"303.33333333333337\" y=\"255.0\" width=\"34\" height=\"180\" rx=\"4\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M369.33333333333337 255.0V435.0H513.3333333333334\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M369.33333333333337 255.0h-5\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M369.33333333333337 291.0h-5\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M369.33333333333337 327.0h-5\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M369.33333333333337 363.0h-5\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M369.33333333333337 399.0h-5\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M369.33333333333337 435.0h-5\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M428.3 257.0 L460.5 265.9 L457.0 274.8 L451.7 283.7 L464.1 292.6 L452.9 301.5 L413.2 310.4 L396.6 319.3 L405.7 328.2 L398.7 337.1 L390.0 346.0 L418.0 354.9 L453.0 363.8 L454.3 372.7 L450.8 381.6 L466.4 390.5 L461.3 399.4 L423.1 408.3 L402.0 417.2 L408.0 426.1 L399.5 435.0\" fill=\"none\" stroke=\"#b84a3a\" stroke-width=\"1.8\"/><path d=\"M337.33333333333337 295.0H369.33333333333337M337.33333333333337 381.0H369.33333333333337\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><path d=\"M309.333 259L309.333 431\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\"0.45\" filter=\"url(#dBl)\"/></g>"
    },
    {
     "id": "fallas",
     "x": 558.7,
     "y": 257,
     "lx": 654.7,
     "ly": 275,
     "apl": null,
     "m": [
      "illita"
     ],
     "es": {
      "n": "Datar terremotos antiguos",
      "a": "Illita",
      "t": "Cuando una falla se mueve, en la roca triturada crecen cristales nuevos de illita. Como la illita contiene potasio, su edad puede medirse con los métodos potasio-argón, lo que permite saber cuándo estuvo activa la falla, incluso hace cientos de millones de años.",
      "s": "La difracción de rayos X distingue la illita formada en la falla de la que ya había en la roca."
     },
     "en": {
      "n": "Dating ancient earthquakes",
      "a": "Illite",
      "t": "When a fault moves, new illite crystals grow in the crushed rock. Because illite contains potassium, its age can be measured with potassium-argon methods, revealing when the fault was active, even hundreds of millions of years ago.",
      "s": "X-ray diffraction distinguishes the illite formed in the fault from the illite already present in the rock."
     },
     "dib": "<g filter=\"url(#rcienciash)\"><path d=\"M536.6666666666667 265.0H646.6666666666667L686.6666666666667 450.0H536.6666666666667Z\" fill=\"url(#rcienciab0a99f)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M536.6666666666667 265.0H646.6666666666667L686.6666666666667 450.0H536.6666666666667Z\" fill=\"url(#pgran)\"/><path d=\"M662.6666666666667 265.0H790.0V450.0H702.6666666666667Z\" fill=\"url(#rcienciaa59e93)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M662.6666666666667 265.0H790.0V450.0H702.6666666666667Z\" fill=\"url(#pgran)\"/><path d=\"M646.6666666666667 265.0L686.6666666666667 450.0H702.6666666666667L662.6666666666667 265.0Z\" fill=\"url(#rciencia8a7a64)\"/><path d=\"M646.6666666666667 265.0L686.6666666666667 450.0H702.6666666666667L662.6666666666667 265.0Z\" fill=\"url(#pdot)\"/><path d=\"M576.6666666666667 295.0h40M596.6666666666667 287.0l20 8-20 8\" fill=\"none\" stroke=\"#b84a3a\" stroke-width=\"1.15\"/><path d=\"M756.6666666666667 405.0h-40M736.6666666666667 397.0l-20 8 20 8\" fill=\"none\" stroke=\"#b84a3a\" stroke-width=\"1.15\"/><clipPath id=\"cIl\"><circle cx=\"736.6666666666667\" cy=\"325.0\" r=\"44\"/></clipPath><circle cx=\"736.6666666666667\" cy=\"325.0\" r=\"44\" fill=\"#fff\"/><g clip-path=\"url(#cIl)\"><rect x=\"686.6666666666667\" y=\"275.0\" width=\"100\" height=\"100\" fill=\"url(#rcienciaece5d8)\"/><line x1=\"734.3\" y1=\"337.8\" x2=\"750.3\" y2=\"333.4\" stroke=\"#5a564f\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"740.8\" y1=\"359.5\" x2=\"756.8\" y2=\"353.0\" stroke=\"#5a564f\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"742.9\" y1=\"330.6\" x2=\"754.7\" y2=\"338.2\" stroke=\"#5a564f\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"730.3\" y1=\"319.2\" x2=\"747.6\" y2=\"322.1\" stroke=\"#5a564f\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"714.8\" y1=\"313.4\" x2=\"726.7\" y2=\"306.1\" stroke=\"#5a564f\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"739.2\" y1=\"341.1\" x2=\"751.4\" y2=\"346.6\" stroke=\"#5a564f\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"764.0\" y1=\"332.9\" x2=\"777.8\" y2=\"326.0\" stroke=\"#5a564f\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"695.4\" y1=\"365.5\" x2=\"706.9\" y2=\"361.3\" stroke=\"#5a564f\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"763.0\" y1=\"346.2\" x2=\"773.8\" y2=\"343.8\" stroke=\"#5a564f\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"711.1\" y1=\"306.7\" x2=\"721.1\" y2=\"307.0\" stroke=\"#5a564f\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"715.9\" y1=\"319.2\" x2=\"726.1\" y2=\"313.9\" stroke=\"#5a564f\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"691.3\" y1=\"354.2\" x2=\"707.3\" y2=\"355.4\" stroke=\"#5a564f\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"701.2\" y1=\"298.1\" x2=\"711.9\" y2=\"295.7\" stroke=\"#5a564f\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"695.9\" y1=\"309.2\" x2=\"706.7\" y2=\"304.9\" stroke=\"#5a564f\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"742.2\" y1=\"322.8\" x2=\"755.8\" y2=\"320.4\" stroke=\"#5a564f\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"734.4\" y1=\"350.9\" x2=\"745.2\" y2=\"344.7\" stroke=\"#5a564f\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"727.9\" y1=\"319.0\" x2=\"742.4\" y2=\"311.6\" stroke=\"#5a564f\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"759.3\" y1=\"286.7\" x2=\"773.6\" y2=\"285.7\" stroke=\"#5a564f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><circle cx=\"736.6666666666667\" cy=\"325.0\" r=\"44\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.15\"/><circle cx=\"676.6666666666667\" cy=\"375.0\" r=\"8\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><line x1=\"676.6666666666667\" y1=\"375.0\" x2=\"712.6666666666667\" y2=\"359.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/></g>"
    }
   ],
   "cifras": [
    {
     "v": "+1000 años",
     "es": "Tiempo que lleva resistiendo el azul maya en los murales, gracias a la palygorskita.",
     "en": "Time Maya blue has lasted in murals, thanks to palygorskite.",
     "m": "palygorskita",
     "en_v": "+1,000 years"
    },
    {
     "v": "≈ 50",
     "es": "Eslabones de las cadenas de ARN que se forman sobre montmorillonita en el laboratorio, una pista sobre el origen de la vida.",
     "en": "Units in the RNA chains that form on montmorillonite in the laboratory, a clue to the origin of life.",
     "m": "montmorillonita"
    },
    {
     "v": "≈ 3500 Ma",
     "es": "Edad aproximada, en millones de años, de los sedimentos de lago con arcillas del cráter Gale, en Marte.",
     "en": "Approximate age, in millions of years, of the clay-bearing lake sediments of Gale crater on Mars.",
     "en_v": "≈ 3,500 Ma"
    },
    {
     "v": "≈ 4600 Ma",
     "es": "Edad del sistema solar, cuando se formaron por alteración con agua las arcillas del asteroide Ryugu.",
     "en": "Age of the Solar System, when the clays of asteroid Ryugu formed by alteration with water.",
     "en_v": "≈ 4,600 Ma"
    },
    {
     "v": "2 µm",
     "es": "Tamaño máximo de una partícula de arcilla: unas cuarenta veces más fina que un cabello.",
     "en": "Maximum size of a clay particle: about forty times finer than a hair."
    },
    {
     "v": "17 Å",
     "es": "Espaciado que alcanzan las esmectitas tratadas con etilenglicol: así las reconoce la difracción de rayos X.",
     "en": "Spacing reached by smectites treated with ethylene glycol: that is how X-ray diffraction recognises them.",
     "m": "montmorillonita"
    }
   ]
  },
  {
   "id": "ingenieria",
   "es": "Ingeniería y construcción",
   "en": "Engineering and construction",
   "icono": "<path d=\"M4 30h56\"/><path d=\"M4 30v26h56V30\"/><circle cx=\"40\" cy=\"44\" r=\"9\"/><path d=\"M14 12v18M10 12h8M14 18h-6\"/>",
   "fondo": "<defs><linearGradient id=\"ringenieria9e8468\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b9a68f\"/><stop offset=\".55\" stop-color=\"#9e8468\"/><stop offset=\"1\" stop-color=\"#846e56\"/></linearGradient><linearGradient id=\"ringenieriab9a283\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#cdbba3\"/><stop offset=\".55\" stop-color=\"#b9a283\"/><stop offset=\"1\" stop-color=\"#9a866c\"/></linearGradient><linearGradient id=\"ringenieriab0a99f\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c6c0b7\"/><stop offset=\".55\" stop-color=\"#b0a99f\"/><stop offset=\"1\" stop-color=\"#938c82\"/></linearGradient><linearGradient id=\"ringenieriab0603f\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c68c72\"/><stop offset=\".55\" stop-color=\"#b0603f\"/><stop offset=\"1\" stop-color=\"#935136\"/></linearGradient><linearGradient id=\"ringenieriae3ecef\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ebf0f0\"/><stop offset=\".55\" stop-color=\"#e3ecef\"/><stop offset=\"1\" stop-color=\"#bcc1c2\"/></linearGradient><linearGradient id=\"ringenieria8a6a52\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ab937f\"/><stop offset=\".55\" stop-color=\"#8a6a52\"/><stop offset=\"1\" stop-color=\"#745945\"/></linearGradient><linearGradient id=\"ringenieriacfccc6\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#dcd9d3\"/><stop offset=\".55\" stop-color=\"#cfccc6\"/><stop offset=\"1\" stop-color=\"#aca8a2\"/></linearGradient><linearGradient id=\"ringenieriae7dccd\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#eee5d8\"/><stop offset=\".55\" stop-color=\"#e7dccd\"/><stop offset=\"1\" stop-color=\"#bfb4a7\"/></linearGradient><linearGradient id=\"ringenieriaa85e3a\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c08a6e\"/><stop offset=\".55\" stop-color=\"#a85e3a\"/><stop offset=\"1\" stop-color=\"#8c5032\"/></linearGradient><linearGradient id=\"ringenieriaefe6da\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f3ece1\"/><stop offset=\".55\" stop-color=\"#efe6da\"/><stop offset=\"1\" stop-color=\"#c5bcb2\"/></linearGradient><linearGradient id=\"ringenieriae3c3ab\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ebd3bf\"/><stop offset=\".55\" stop-color=\"#e3c3ab\"/><stop offset=\"1\" stop-color=\"#bca08c\"/></linearGradient><linearGradient id=\"ringenieriaa69d8d\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#bfb8aa\"/><stop offset=\".55\" stop-color=\"#a69d8d\"/><stop offset=\"1\" stop-color=\"#8b8274\"/></linearGradient><linearGradient id=\"ringenieriac9ced2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d8dbdc\"/><stop offset=\".55\" stop-color=\"#c9ced2\"/><stop offset=\"1\" stop-color=\"#a7a9ab\"/></linearGradient><linearGradient id=\"ringenieriad9d6d0\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e4e1da\"/><stop offset=\".55\" stop-color=\"#d9d6d0\"/><stop offset=\"1\" stop-color=\"#b4b0aa\"/></linearGradient><linearGradient id=\"ringenieriac9a24b\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d8bb7a\"/><stop offset=\".55\" stop-color=\"#c9a24b\"/><stop offset=\"1\" stop-color=\"#a7863f\"/></linearGradient><linearGradient id=\"ringenieria7b7f83\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a0a2a3\"/><stop offset=\".55\" stop-color=\"#7b7f83\"/><stop offset=\"1\" stop-color=\"#686a6c\"/></linearGradient><filter id=\"ringenieriash\" x=\"-10%\" y=\"-10%\" width=\"125%\" height=\"130%\"><feDropShadow dx=\"1.6\" dy=\"2.2\" stdDeviation=\"1.8\" flood-color=\"#2a1f15\" flood-opacity=\".22\"/></filter><radialGradient id=\"ringenierialuz\" cx=\".2\" cy=\".1\" r=\".9\"><stop offset=\"0\" stop-color=\"rgba(255,250,235,.28)\"/><stop offset=\"1\" stop-color=\"rgba(255,250,235,0)\"/></radialGradient></defs><defs><linearGradient id=\"dCr\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#8e959b\"/><stop offset=\"0.3\" stop-color=\"#f4f6f7\"/><stop offset=\"0.55\" stop-color=\"#b7bec4\"/><stop offset=\"1\" stop-color=\"#6f767c\"/></linearGradient><linearGradient id=\"dCrV\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f4f6f7\"/><stop offset=\"1\" stop-color=\"#8e959b\"/></linearGradient><linearGradient id=\"dVid\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c9dbe3\"/><stop offset=\"0.35\" stop-color=\"#f4f9fb\"/><stop offset=\"0.6\" stop-color=\"#d7e5ea\"/><stop offset=\"1\" stop-color=\"#a9c0c9\"/></linearGradient><linearGradient id=\"dGoma\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#5a5550\"/><stop offset=\"0.4\" stop-color=\"#2e2b28\"/><stop offset=\"1\" stop-color=\"#1d1b19\"/></linearGradient><linearGradient id=\"dAmar\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e9b949\"/><stop offset=\"0.4\" stop-color=\"#f7d77a\"/><stop offset=\"1\" stop-color=\"#b88a25\"/></linearGradient><linearGradient id=\"dRojo\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c2464a\"/><stop offset=\"1\" stop-color=\"#6e1c20\"/></linearGradient><linearGradient id=\"dVerde\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#86a272\"/><stop offset=\"1\" stop-color=\"#4f6a41\"/></linearGradient><linearGradient id=\"dHierba\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#93ad78\"/><stop offset=\"1\" stop-color=\"#6c8757\"/></linearGradient><linearGradient id=\"dMadera\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a98763\"/><stop offset=\"1\" stop-color=\"#7a5a3e\"/></linearGradient><linearGradient id=\"dBlanco\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#dcdad3\"/></linearGradient><linearGradient id=\"dLlama\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff2b0\"/><stop offset=\"0.5\" stop-color=\"#f6a33a\"/><stop offset=\"1\" stop-color=\"#d1491f\"/></linearGradient><linearGradient id=\"dAzul\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7aa6c9\"/><stop offset=\"1\" stop-color=\"#355f86\"/></linearGradient><linearGradient id=\"dEsp\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#10131c\"/><stop offset=\"1\" stop-color=\"#2a2f3d\"/></linearGradient><filter id=\"dBl\"><feGaussianBlur stdDeviation=\"1.2\"/></filter><filter id=\"dBl3\" x=\"-40%\" y=\"-40%\" width=\"180%\" height=\"180%\"><feGaussianBlur stdDeviation=\"3\"/></filter></defs><rect width=\"800\" height=\"300\" fill=\"#eef2f4\"/><defs><linearGradient id=\"ringenieriacielo\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#bcd3e2\"/><stop offset=\".7\" stop-color=\"#e6eef2\"/><stop offset=\"1\" stop-color=\"#f4f2ec\"/></linearGradient><filter id=\"ringenierianb\" x=\"-20%\" y=\"-50%\" width=\"140%\" height=\"200%\"><feGaussianBlur stdDeviation=\"2.2\"/></filter><filter id=\"ringenierialj\"><feGaussianBlur stdDeviation=\"1\"/></filter></defs><rect width=\"800\" height=\"300\" fill=\"url(#ringenieriacielo)\"/><g opacity=\".85\" filter=\"url(#ringenierianb)\"><ellipse cx=\"560\" cy=\"54\" rx=\"37.400000000000006\" ry=\"9.9\" fill=\"#fff\"/><ellipse cx=\"544.6\" cy=\"47.4\" rx=\"17.6\" ry=\"11\" fill=\"#fff\"/><ellipse cx=\"571\" cy=\"44.1\" rx=\"22\" ry=\"13.200000000000001\" fill=\"#fff\"/></g><g opacity=\".85\" filter=\"url(#ringenierianb)\"><ellipse cx=\"150\" cy=\"36\" rx=\"27.200000000000003\" ry=\"7.2\" fill=\"#fff\"/><ellipse cx=\"138.8\" cy=\"31.2\" rx=\"12.8\" ry=\"8\" fill=\"#fff\"/><ellipse cx=\"158\" cy=\"28.8\" rx=\"16\" ry=\"9.600000000000001\" fill=\"#fff\"/></g><g opacity=\".85\" filter=\"url(#ringenierianb)\"><ellipse cx=\"720\" cy=\"90\" rx=\"23.799999999999997\" ry=\"6.3\" fill=\"#fff\"/><ellipse cx=\"710.2\" cy=\"85.8\" rx=\"11.2\" ry=\"7\" fill=\"#fff\"/><ellipse cx=\"727\" cy=\"83.7\" rx=\"14\" ry=\"8.399999999999999\" fill=\"#fff\"/></g><path d=\"M0 294Q60 266 130 276T260 264T400 280T540 260T680 278T800 268V300H0Z\" fill=\"#b9c8c6\" opacity=\".55\" filter=\"url(#ringenierialj)\"/><path d=\"M0 294Q90 280 180 286T380 278T560 288T800 282V300H0Z\" fill=\"#a9b9a6\" opacity=\".55\" filter=\"url(#ringenierialj)\"/><path d=\"M0 306H800V344H0Z\" fill=\"url(#ringenieria9e8468)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M0 306H800V344H0Z\" fill=\"url(#pdot)\"/><path d=\"M0 344H800V402H0Z\" fill=\"url(#ringenieriab9a283)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M0 344H800V402H0Z\" fill=\"url(#ph)\"/><path d=\"M0 402H800V460H0Z\" fill=\"url(#ringenieriab0a99f)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M0 402H800V460H0Z\" fill=\"url(#pgran)\"/><rect y=\"300\" width=\"800\" height=\"6\" fill=\"#8c8984\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect width=\"800\" height=\"460\" fill=\"url(#ringenierialuz)\" pointer-events=\"none\"/><ellipse cx=\"590\" cy=\"300\" rx=\"32\" ry=\"2.5\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><path d=\"M560 294V286Q560 282 566 281L576 280L584 272H602L610 280L618 282Q622 283 622 288V294Z\" fill=\"#b8c7d4\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M579 280L585 274H592V280ZM594 280V274H601L607 280Z\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><circle cx=\"574\" cy=\"295\" r=\"5.5\" fill=\"url(#dGoma)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><circle cx=\"574\" cy=\"295\" r=\"3.0250000000000004\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M574 295L576.8 295.0\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M574 295L575.4 297.4\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M574 295L572.6 297.4\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M574 295L571.2 295.0\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M574 295L572.6 292.6\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M574 295L575.4 292.6\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><circle cx=\"574\" cy=\"295\" r=\"0.825\" fill=\"#5d646a\"/><circle cx=\"608\" cy=\"295\" r=\"5.5\" fill=\"url(#dGoma)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><circle cx=\"608\" cy=\"295\" r=\"3.0250000000000004\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M608 295L610.8 295.0\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M608 295L609.4 297.4\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M608 295L606.6 297.4\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M608 295L605.2 295.0\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M608 295L606.6 292.6\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M608 295L609.4 292.6\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><circle cx=\"608\" cy=\"295\" r=\"0.825\" fill=\"#5d646a\"/><rect x=\"618\" y=\"285\" width=\"4\" height=\"2.5\" fill=\"#fff6c8\"/><ellipse cx=\"695.0\" cy=\"300\" rx=\"28.8\" ry=\"2.5\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><path d=\"M668 294.6V287.4Q668 283.8 673.4 282.9L682.4 282.0L689.6 274.8H705.8L713.0 282.0L720.2 283.8Q723.8 284.7 723.8 289.2V294.6Z\" fill=\"#c97c5d\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M685.1 282.0L690.5 276.6H696.8V282.0ZM698.6 282.0V276.6H704.9L710.3 282.0Z\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><circle cx=\"680.6\" cy=\"295.5\" r=\"4.95\" fill=\"url(#dGoma)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><circle cx=\"680.6\" cy=\"295.5\" r=\"2.7225\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M680.6 295.5L683.1 295.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M680.6 295.5L681.8 297.6\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M680.6 295.5L679.4 297.6\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M680.6 295.5L678.1 295.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M680.6 295.5L679.4 293.4\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M680.6 295.5L681.8 293.4\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><circle cx=\"680.6\" cy=\"295.5\" r=\"0.7425\" fill=\"#5d646a\"/><circle cx=\"711.2\" cy=\"295.5\" r=\"4.95\" fill=\"url(#dGoma)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><circle cx=\"711.2\" cy=\"295.5\" r=\"2.7225\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M711.2 295.5L713.7 295.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M711.2 295.5L712.4 297.6\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M711.2 295.5L710.0 297.6\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M711.2 295.5L708.7 295.5\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M711.2 295.5L710.0 293.4\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><path d=\"M711.2 295.5L712.4 293.4\" stroke=\"#7d848a\" stroke-width=\"1.2\"/><circle cx=\"711.2\" cy=\"295.5\" r=\"0.7425\" fill=\"#5d646a\"/><rect x=\"720.2\" y=\"286.5\" width=\"3.6\" height=\"2.25\" fill=\"#fff6c8\"/><rect x=\"642\" y=\"226\" width=\"3\" height=\"74\" fill=\"#6f767c\"/><path d=\"M643 228q10-4 14 2\" fill=\"none\" stroke=\"#6f767c\" stroke-width=\"2\"/><ellipse cx=\"657\" cy=\"231\" rx=\"4\" ry=\"2\" fill=\"#fff3c4\"/><circle cx=\"280\" cy=\"280.2\" r=\"2.8800000000000003\" fill=\"#d9b49a\"/><path d=\"M276.4 291.0V284.7Q280 282.0 283.6 284.7V291.0Z\" fill=\"#7d6a9c\"/><path d=\"M277.75 291.0V300M282.25 291.0V300\" stroke=\"#3d4650\" stroke-width=\"1.9800000000000002\" stroke-linecap=\"round\"/><g opacity=\".95\"><rect x=\"742.6\" y=\"280.8\" width=\"4.8\" height=\"19.2\" fill=\"#7b5e44\"/><ellipse cx=\"745\" cy=\"266.4\" rx=\"16.8\" ry=\"20.4\" fill=\"#7f9a6a\"/><ellipse cx=\"739\" cy=\"261.6\" rx=\"8.4\" ry=\"9.6\" fill=\"#9db487\"/><ellipse cx=\"752.2\" cy=\"273.6\" rx=\"9.6\" ry=\"8.4\" fill=\"#6c8759\" opacity=\".7\"/></g><g opacity=\".95\"><rect x=\"783.2\" y=\"285.6\" width=\"3.6\" height=\"14.4\" fill=\"#7b5e44\"/><ellipse cx=\"785\" cy=\"274.8\" rx=\"12.6\" ry=\"15.3\" fill=\"#7f9a6a\"/><ellipse cx=\"780.5\" cy=\"271.2\" rx=\"6.3\" ry=\"7.2\" fill=\"#9db487\"/><ellipse cx=\"790.4\" cy=\"280.2\" rx=\"7.2\" ry=\"6.3\" fill=\"#6c8759\" opacity=\".7\"/></g>",
   "items": [
    {
     "id": "ladrillos",
     "x": 150,
     "y": 66,
     "lx": 150,
     "ly": 104,
     "apl": "estructural",
     "m": [
      "illita"
     ],
     "es": {
      "n": "Ladrillos y tejas",
      "a": "Arcillas comunes (illita, con cuarzo, carbonatos y óxidos de hierro)",
      "t": "Se moldean o extruyen con arcilla húmeda y se cuecen hacia 900–1000 °C. Al cocerse, las partículas se sueldan y la pieza gana resistencia; su color rojo procede del hierro. Las tejas se hacen más compactas para que no pase el agua ni las rompan las heladas.",
      "s": "Los ladrillos de adobe, sin cocer, se usan desde hace unos 10 000 años; los cocidos, desde hace unos 5000."
     },
     "en": {
      "n": "Bricks and roof tiles",
      "a": "Common clays (illite, with quartz, carbonates and iron oxides)",
      "t": "They are moulded or extruded from damp clay and fired at about 900–1000 °C. On firing the particles fuse and the piece gains strength; its red colour comes from iron. Roof tiles are made more compact so that water does not pass and frost does not crack them.",
      "s": "Unfired mud bricks have been used for about 10,000 years; fired ones for about 5,000."
     },
     "dib": "<g filter=\"url(#ringenieriash)\"><ellipse cx=\"150\" cy=\"300\" rx=\"110\" ry=\"3\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><path d=\"M34 174L150 102L266 174Z\" fill=\"url(#ringenieriab0603f)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M34 174L150 102L266 174Z\" fill=\"url(#pteja)\"/><path d=\"M28 176H272\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"2\"/><rect x=\"50\" y=\"176\" width=\"200\" height=\"124\" fill=\"url(#pbrick)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"78\" y=\"198\" width=\"46\" height=\"52\" fill=\"url(#ringenieriae3ecef)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M101 198V250M78 224H124\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><rect x=\"160\" y=\"222\" width=\"40\" height=\"78\" fill=\"url(#ringenieria8a6a52)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M44 300H256V318H44Z\" fill=\"url(#ringenieriacfccc6)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M44 300H256V318H44Z\" fill=\"url(#pconc)\"/><rect x=\"200\" y=\"112\" width=\"18\" height=\"36\" fill=\"url(#pbrick)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><rect x=\"197\" y=\"108\" width=\"24\" height=\"5\" fill=\"#8c8984\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M209 104q-6-8 2-14t0-12\" fill=\"none\" stroke=\"#c9c4bc\" stroke-width=\"2\" opacity=\".7\"/><path d=\"M40 176H260\" stroke=\"#7d848a\" stroke-width=\"2.4\"/><path d=\"M256 176V296\" stroke=\"#7d848a\" stroke-width=\"2\"/><rect x=\"80\" y=\"200\" width=\"21\" height=\"23\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M83 220L91.55 203H95.75L84.2 220Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"78.5\" y=\"223\" width=\"24\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"103\" y=\"200\" width=\"19\" height=\"23\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M106 220L113.45 203H117.25L106.8 220Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"101.5\" y=\"223\" width=\"22\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"80\" y=\"226\" width=\"21\" height=\"22\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M83 245L91.55 229H95.75L84.2 245Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"78.5\" y=\"248\" width=\"24\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"103\" y=\"226\" width=\"19\" height=\"22\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M106 245L113.45 229H117.25L106.8 245Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"101.5\" y=\"248\" width=\"22\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"76\" y=\"250\" width=\"50\" height=\"4\" fill=\"#e3ddd2\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><rect x=\"164\" y=\"226\" width=\"32\" height=\"34\" fill=\"#9a7a60\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"164\" y=\"264\" width=\"32\" height=\"34\" fill=\"#9a7a60\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><circle cx=\"194\" cy=\"262\" r=\"2\" fill=\"url(#dCr)\"/><rect x=\"156\" y=\"298\" width=\"48\" height=\"4\" fill=\"#cfccc6\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M210 232h8v6h-8z\" fill=\"#f5e7b5\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><path d=\"M34 174L150 102L266 174\" fill=\"none\" stroke=\"#7f3e26\" stroke-width=\"2\"/><path d=\"M60 160L140 110\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\"0.35\" filter=\"url(#dBl)\"/></g>"
    },
    {
     "id": "cemento",
     "x": 330,
     "y": 30,
     "lx": 346,
     "ly": 60,
     "apl": "cemento",
     "m": [
      "caolinita",
      "illita"
     ],
     "es": {
      "n": "Cemento y hormigón",
      "a": "Arcillas (con caliza); arcillas calcinadas",
      "t": "El cemento se fabrica cociendo caliza con arcilla, que aporta el silicio y el aluminio. Hoy se desarrollan cementos que sustituyen parte del clínker por arcilla caolinítica calcinada, con hasta un 40 % menos de emisiones de CO₂.",
      "s": "La arcilla calcinada se comporta como las cenizas volcánicas que usaban los romanos para su hormigón."
     },
     "en": {
      "n": "Cement and concrete",
      "a": "Clays (with limestone); calcined clays",
      "t": "Cement is made by firing limestone with clay, which provides silicon and aluminium. New cements replace part of the clinker with calcined kaolinitic clay, cutting CO₂ emissions by up to 40 %.",
      "s": "Calcined clay behaves like the volcanic ash the Romans used in their concrete."
     },
     "dib": "<g filter=\"url(#ringenieriash)\"><ellipse cx=\"385\" cy=\"301\" rx=\"92\" ry=\"3\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><rect x=\"300\" y=\"62\" width=\"170\" height=\"238\" fill=\"url(#pconc)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"316\" y=\"82\" width=\"26\" height=\"30\" fill=\"url(#ringenieriae3ecef)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"316\" y=\"132\" width=\"26\" height=\"30\" fill=\"url(#ringenieriae3ecef)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"316\" y=\"182\" width=\"26\" height=\"30\" fill=\"url(#ringenieriae3ecef)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"316\" y=\"232\" width=\"26\" height=\"30\" fill=\"url(#ringenieriae3ecef)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"356\" y=\"82\" width=\"26\" height=\"30\" fill=\"url(#ringenieriae3ecef)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"356\" y=\"132\" width=\"26\" height=\"30\" fill=\"url(#ringenieriae3ecef)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"356\" y=\"182\" width=\"26\" height=\"30\" fill=\"url(#ringenieriae3ecef)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"356\" y=\"232\" width=\"26\" height=\"30\" fill=\"url(#ringenieriae3ecef)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"396\" y=\"82\" width=\"26\" height=\"30\" fill=\"url(#ringenieriae3ecef)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"396\" y=\"132\" width=\"26\" height=\"30\" fill=\"url(#ringenieriae3ecef)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"396\" y=\"182\" width=\"26\" height=\"30\" fill=\"url(#ringenieriae3ecef)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"396\" y=\"232\" width=\"26\" height=\"30\" fill=\"url(#ringenieriae3ecef)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"436\" y=\"82\" width=\"26\" height=\"30\" fill=\"url(#ringenieriae3ecef)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"436\" y=\"132\" width=\"26\" height=\"30\" fill=\"url(#ringenieriae3ecef)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"436\" y=\"182\" width=\"26\" height=\"30\" fill=\"url(#ringenieriae3ecef)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"436\" y=\"232\" width=\"26\" height=\"30\" fill=\"url(#ringenieriae3ecef)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M300 120H470M300 170H470M300 220H470M300 270H470\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><path d=\"M300 306H470V352H300Z\" fill=\"url(#ringenieriacfccc6)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M300 306H470V352H300Z\" fill=\"url(#pconc)\"/><path d=\"M306 346H464M306 312H464\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\" stroke-dasharray=\"2 2\"/><rect x=\"317\" y=\"83\" width=\"24\" height=\"28\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M320 108L330.2 86H335.0L321.8 108Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"315.5\" y=\"111\" width=\"27\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"317\" y=\"133\" width=\"24\" height=\"28\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M320 158L330.2 136H335.0L321.8 158Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"315.5\" y=\"161\" width=\"27\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"317\" y=\"183\" width=\"24\" height=\"28\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M320 208L330.2 186H335.0L321.8 208Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"315.5\" y=\"211\" width=\"27\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"357\" y=\"83\" width=\"24\" height=\"28\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M360 108L370.2 86H375.0L361.8 108Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"355.5\" y=\"111\" width=\"27\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"357\" y=\"133\" width=\"24\" height=\"28\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M360 158L370.2 136H375.0L361.8 158Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"355.5\" y=\"161\" width=\"27\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"357\" y=\"183\" width=\"24\" height=\"28\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M360 208L370.2 186H375.0L361.8 208Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"355.5\" y=\"211\" width=\"27\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"397\" y=\"83\" width=\"24\" height=\"28\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M400 108L410.2 86H415.0L401.8 108Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"395.5\" y=\"111\" width=\"27\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"397\" y=\"133\" width=\"24\" height=\"28\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M400 158L410.2 136H415.0L401.8 158Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"395.5\" y=\"161\" width=\"27\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"397\" y=\"183\" width=\"24\" height=\"28\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M400 208L410.2 186H415.0L401.8 208Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"395.5\" y=\"211\" width=\"27\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"437\" y=\"83\" width=\"24\" height=\"28\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M440 108L450.2 86H455.0L441.8 108Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"435.5\" y=\"111\" width=\"27\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"437\" y=\"133\" width=\"24\" height=\"28\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M440 158L450.2 136H455.0L441.8 158Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"435.5\" y=\"161\" width=\"27\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"437\" y=\"183\" width=\"24\" height=\"28\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M440 208L450.2 186H455.0L441.8 208Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"435.5\" y=\"211\" width=\"27\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"313\" y=\"112\" width=\"32\" height=\"3\" fill=\"#bdb8ae\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M313 112V104H345V112\" fill=\"none\" stroke=\"#6f767c\" stroke-width=\".9\"/><path d=\"M316 104V112\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M320 104V112\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M324 104V112\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M328 104V112\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M332 104V112\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M336 104V112\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M340 104V112\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M344 104V112\" stroke=\"#6f767c\" stroke-width=\".5\"/><rect x=\"313\" y=\"162\" width=\"32\" height=\"3\" fill=\"#bdb8ae\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M313 162V154H345V162\" fill=\"none\" stroke=\"#6f767c\" stroke-width=\".9\"/><path d=\"M316 154V162\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M320 154V162\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M324 154V162\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M328 154V162\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M332 154V162\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M336 154V162\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M340 154V162\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M344 154V162\" stroke=\"#6f767c\" stroke-width=\".5\"/><rect x=\"313\" y=\"212\" width=\"32\" height=\"3\" fill=\"#bdb8ae\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M313 212V204H345V212\" fill=\"none\" stroke=\"#6f767c\" stroke-width=\".9\"/><path d=\"M316 204V212\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M320 204V212\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M324 204V212\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M328 204V212\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M332 204V212\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M336 204V212\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M340 204V212\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M344 204V212\" stroke=\"#6f767c\" stroke-width=\".5\"/><rect x=\"393\" y=\"112\" width=\"32\" height=\"3\" fill=\"#bdb8ae\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M393 112V104H425V112\" fill=\"none\" stroke=\"#6f767c\" stroke-width=\".9\"/><path d=\"M396 104V112\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M400 104V112\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M404 104V112\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M408 104V112\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M412 104V112\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M416 104V112\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M420 104V112\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M424 104V112\" stroke=\"#6f767c\" stroke-width=\".5\"/><rect x=\"393\" y=\"162\" width=\"32\" height=\"3\" fill=\"#bdb8ae\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M393 162V154H425V162\" fill=\"none\" stroke=\"#6f767c\" stroke-width=\".9\"/><path d=\"M396 154V162\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M400 154V162\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M404 154V162\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M408 154V162\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M412 154V162\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M416 154V162\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M420 154V162\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M424 154V162\" stroke=\"#6f767c\" stroke-width=\".5\"/><rect x=\"393\" y=\"212\" width=\"32\" height=\"3\" fill=\"#bdb8ae\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M393 212V204H425V212\" fill=\"none\" stroke=\"#6f767c\" stroke-width=\".9\"/><path d=\"M396 204V212\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M400 204V212\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M404 204V212\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M408 204V212\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M412 204V212\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M416 204V212\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M420 204V212\" stroke=\"#6f767c\" stroke-width=\".5\"/><path d=\"M424 204V212\" stroke=\"#6f767c\" stroke-width=\".5\"/><rect x=\"296\" y=\"56\" width=\"178\" height=\"8\" fill=\"#bdb8ae\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><rect x=\"440\" y=\"40\" width=\"18\" height=\"16\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><rect x=\"330\" y=\"46\" width=\"16\" height=\"10\" fill=\"#d0ccc4\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><rect x=\"317\" y=\"233\" width=\"24\" height=\"28\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M320 258L330.2 236H335.0L321.8 258Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"315.5\" y=\"261\" width=\"27\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"437\" y=\"233\" width=\"24\" height=\"28\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M440 258L450.2 236H455.0L441.8 258Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"435.5\" y=\"261\" width=\"27\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"364\" y=\"262\" width=\"42\" height=\"38\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M385 262V300\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"358\" y=\"256\" width=\"54\" height=\"5\" fill=\"#8c8984\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><rect x=\"460\" y=\"140\" width=\"10\" height=\"8\" fill=\"#dcd8cf\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><rect x=\"300\" y=\"190\" width=\"9\" height=\"8\" fill=\"#dcd8cf\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><path d=\"M304 70L304 296\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\"0.25\" filter=\"url(#dBl)\"/></g>"
    },
    {
     "id": "aislante",
     "x": 640,
     "y": 50,
     "lx": 622,
     "ly": 70,
     "apl": "aislamiento",
     "m": [
      "illita",
      "vermiculita"
     ],
     "es": {
      "n": "Aislantes ligeros",
      "a": "Arcilla expandida y vermiculita",
      "t": "Algunas arcillas, cocidas muy deprisa, se hinchan por los gases que se liberan dentro y forman bolitas huecas, ligeras y aislantes. Se usan en rellenos, hormigones ligeros, cubiertas y jardineras.",
      "s": "Una bolita de arcilla expandida flota en el agua."
     },
     "en": {
      "n": "Lightweight insulation",
      "a": "Expanded clay and vermiculite",
      "t": "Some clays, fired very quickly, swell with the gases released inside and form hollow, light, insulating pellets. They are used for fills, lightweight concrete, roofs and planters.",
      "s": "A pellet of expanded clay floats on water."
     },
     "dib": "<g filter=\"url(#ringenieriash)\"><rect x=\"300\" y=\"50\" width=\"170\" height=\"12\" fill=\"url(#ringenieriae7dccd)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"306\" cy=\"56\" r=\"3.2\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"314\" cy=\"56\" r=\"3.2\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"322\" cy=\"56\" r=\"3.2\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"330\" cy=\"56\" r=\"3.2\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"338\" cy=\"56\" r=\"3.2\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"346\" cy=\"56\" r=\"3.2\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"354\" cy=\"56\" r=\"3.2\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"362\" cy=\"56\" r=\"3.2\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"370\" cy=\"56\" r=\"3.2\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"378\" cy=\"56\" r=\"3.2\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"386\" cy=\"56\" r=\"3.2\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"394\" cy=\"56\" r=\"3.2\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"402\" cy=\"56\" r=\"3.2\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"410\" cy=\"56\" r=\"3.2\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"418\" cy=\"56\" r=\"3.2\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"426\" cy=\"56\" r=\"3.2\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"434\" cy=\"56\" r=\"3.2\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"442\" cy=\"56\" r=\"3.2\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"450\" cy=\"56\" r=\"3.2\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"458\" cy=\"56\" r=\"3.2\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><circle cx=\"466\" cy=\"56\" r=\"3.2\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".8\"/><clipPath id=\"cAi\"><circle cx=\"580\" cy=\"110\" r=\"50\"/></clipPath><circle cx=\"580\" cy=\"110\" r=\"50\" fill=\"#fff\"/><g clip-path=\"url(#cAi)\"><rect x=\"520\" y=\"50\" width=\"130\" height=\"130\" fill=\"url(#ringenieriaefe6da)\"/><circle cx=\"556\" cy=\"96\" r=\"16\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"549.6\" cy=\"91.2\" r=\"1.3\" fill=\"url(#ringenieriae3c3ab)\"/><circle cx=\"560.8\" cy=\"94.4\" r=\"1.3\" fill=\"url(#ringenieriae3c3ab)\"/><circle cx=\"554.4\" cy=\"102.4\" r=\"1.3\" fill=\"url(#ringenieriae3c3ab)\"/><circle cx=\"563.2\" cy=\"101.6\" r=\"1.3\" fill=\"url(#ringenieriae3c3ab)\"/><circle cx=\"596\" cy=\"92\" r=\"14\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"590.4\" cy=\"87.8\" r=\"1.3\" fill=\"url(#ringenieriae3c3ab)\"/><circle cx=\"600.2\" cy=\"90.6\" r=\"1.3\" fill=\"url(#ringenieriae3c3ab)\"/><circle cx=\"594.6\" cy=\"97.6\" r=\"1.3\" fill=\"url(#ringenieriae3c3ab)\"/><circle cx=\"602.3\" cy=\"96.9\" r=\"1.3\" fill=\"url(#ringenieriae3c3ab)\"/><circle cx=\"576\" cy=\"128\" r=\"17\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"569.2\" cy=\"122.9\" r=\"1.3\" fill=\"url(#ringenieriae3c3ab)\"/><circle cx=\"581.1\" cy=\"126.3\" r=\"1.3\" fill=\"url(#ringenieriae3c3ab)\"/><circle cx=\"574.3\" cy=\"134.8\" r=\"1.3\" fill=\"url(#ringenieriae3c3ab)\"/><circle cx=\"583.65\" cy=\"133.95\" r=\"1.3\" fill=\"url(#ringenieriae3c3ab)\"/><circle cx=\"612\" cy=\"128\" r=\"12\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"607.2\" cy=\"124.4\" r=\"1.3\" fill=\"url(#ringenieriae3c3ab)\"/><circle cx=\"615.6\" cy=\"126.8\" r=\"1.3\" fill=\"url(#ringenieriae3c3ab)\"/><circle cx=\"610.8\" cy=\"132.8\" r=\"1.3\" fill=\"url(#ringenieriae3c3ab)\"/><circle cx=\"617.4\" cy=\"132.2\" r=\"1.3\" fill=\"url(#ringenieriae3c3ab)\"/><circle cx=\"548\" cy=\"136\" r=\"11\" fill=\"url(#ringenieriaa85e3a)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"543.6\" cy=\"132.7\" r=\"1.3\" fill=\"url(#ringenieriae3c3ab)\"/><circle cx=\"551.3\" cy=\"134.9\" r=\"1.3\" fill=\"url(#ringenieriae3c3ab)\"/><circle cx=\"546.9\" cy=\"140.4\" r=\"1.3\" fill=\"url(#ringenieriae3c3ab)\"/><circle cx=\"552.95\" cy=\"139.85\" r=\"1.3\" fill=\"url(#ringenieriae3c3ab)\"/></g><circle cx=\"580\" cy=\"110\" r=\"50\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.15\"/><circle cx=\"458\" cy=\"56\" r=\"8\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/><line x1=\"458\" y1=\"56\" x2=\"534\" y2=\"96\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".9\" stroke-dasharray=\"4 3\" fill=\"none\"/></g>"
    },
    {
     "id": "pantalla",
     "x": 470,
     "y": 258,
     "lx": 500,
     "ly": 330,
     "apl": "ingenieria",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Pantallas de cimentación",
      "a": "Bentonita",
      "t": "Para construir sótanos y aparcamientos junto a otros edificios se excavan zanjas profundas llenas de lodo de bentonita, que sostiene las paredes mientras se excava. Después el lodo se sustituye por hormigón, de abajo arriba, y queda un muro enterrado.",
      "s": "El lodo se recicla: se desarena y se vuelve a usar en el siguiente panel."
     },
     "en": {
      "n": "Diaphragm walls",
      "a": "Bentonite",
      "t": "To build basements and car parks next to other buildings, deep trenches are dug and filled with bentonite slurry, which supports the walls during excavation. The slurry is then replaced by concrete from the bottom up, leaving a buried wall.",
      "s": "The slurry is recycled: it is desanded and reused in the next panel."
     },
     "dib": "<g filter=\"url(#ringenieriash)\"><ellipse cx=\"510\" cy=\"300\" rx=\"30\" ry=\"2.5\" fill=\"rgba(40,30,20,.28)\" filter=\"url(#dBl)\"/><path d=\"M500 306H516V440H500Z\" fill=\"url(#ringenieriaa69d8d)\"/><path d=\"M500 306H516V440H500Z\" fill=\"url(#pwave)\"/><path d=\"M500 306V440H516V306\" fill=\"none\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M496 290h24v10h-24z\" fill=\"url(#ringenieriac9ced2)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><path d=\"M508 270V290\" stroke=\"#7b7f83\" stroke-width=\"2\"/><rect x=\"488\" y=\"286\" width=\"44\" height=\"10\" rx=\"5\" fill=\"url(#dGoma)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><rect x=\"494\" y=\"276\" width=\"30\" height=\"11\" fill=\"url(#dAmar)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><rect x=\"514\" y=\"278\" width=\"7\" height=\"6\" fill=\"url(#dVid)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><path d=\"M517 281L517.85 281H519.25L515.4 281Z\" fill=\"#fff\" opacity=\".45\"/><rect x=\"512.5\" y=\"284\" width=\"10\" height=\"2.4\" fill=\"#e7e2d8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><path d=\"M506 276V206M512 276V206\" stroke=\"#c9a24b\" stroke-width=\"2\"/><path d=\"M506 208L512 216\" stroke=\"#c9a24b\" stroke-width=\"1\"/><path d=\"M506 216L512 224\" stroke=\"#c9a24b\" stroke-width=\"1\"/><path d=\"M506 224L512 232\" stroke=\"#c9a24b\" stroke-width=\"1\"/><path d=\"M506 232L512 240\" stroke=\"#c9a24b\" stroke-width=\"1\"/><path d=\"M506 240L512 248\" stroke=\"#c9a24b\" stroke-width=\"1\"/><path d=\"M506 248L512 256\" stroke=\"#c9a24b\" stroke-width=\"1\"/><path d=\"M506 256L512 264\" stroke=\"#c9a24b\" stroke-width=\"1\"/><path d=\"M506 264L512 272\" stroke=\"#c9a24b\" stroke-width=\"1\"/><path d=\"M506 272L512 280\" stroke=\"#c9a24b\" stroke-width=\"1\"/><path d=\"M509 206V290\" stroke=\"#4b4f53\" stroke-width=\".8\"/></g>"
    },
    {
     "id": "tuneladora",
     "x": 746,
     "y": 336,
     "lx": 700,
     "ly": 380,
     "apl": "ingenieria",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Tuneladoras de lodo",
      "a": "Bentonita",
      "t": "Las tuneladoras de escudo de lodo mantienen frente a la rueda de corte una cámara llena de bentonita a presión. El lodo sostiene el frente de excavación en suelos blandos o bajo el nivel freático y transporta el terreno excavado por tubería hasta la superficie.",
      "s": "Así se excavan túneles de metro y ferrocarril bajo ciudades y ríos sin provocar hundimientos."
     },
     "en": {
      "n": "Slurry tunnel boring machines",
      "a": "Bentonite",
      "t": "Slurry-shield tunnel boring machines keep a chamber of pressurised bentonite in front of the cutting wheel. The slurry supports the excavation face in soft ground or below the water table and carries the excavated soil by pipe to the surface.",
      "s": "This is how metro and railway tunnels are dug under cities and rivers without causing subsidence."
     },
     "dib": "<g filter=\"url(#ringenieriash)\"><circle cx=\"680\" cy=\"400\" r=\"46\" fill=\"url(#ringenieriacfccc6)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><rect x=\"634\" y=\"370\" width=\"166\" height=\"60\" fill=\"url(#ringenieriad9d6d0)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><circle cx=\"634\" cy=\"400\" r=\"32\" fill=\"url(#ringenieriac9a24b)\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\".95\" stroke-linejoin=\"round\"/><line x1=\"634\" y1=\"400\" x2=\"664.0\" y2=\"400.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.4\"/><line x1=\"634\" y1=\"400\" x2=\"655.2\" y2=\"421.2\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.4\"/><line x1=\"634\" y1=\"400\" x2=\"634.0\" y2=\"430.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.4\"/><line x1=\"634\" y1=\"400\" x2=\"612.8\" y2=\"421.2\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.4\"/><line x1=\"634\" y1=\"400\" x2=\"604.0\" y2=\"400.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.4\"/><line x1=\"634\" y1=\"400\" x2=\"612.8\" y2=\"378.8\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.4\"/><line x1=\"634\" y1=\"400\" x2=\"634.0\" y2=\"370.0\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.4\"/><line x1=\"634\" y1=\"400\" x2=\"655.2\" y2=\"378.8\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.4\"/><rect x=\"640\" y=\"376\" width=\"28\" height=\"48\" fill=\"url(#ringenieriaa69d8d)\"/><rect x=\"640\" y=\"376\" width=\"28\" height=\"48\" fill=\"url(#pwave)\"/><path d=\"M700 386H790M700 414H790\" stroke=\"#7b7f83\" stroke-width=\"3\"/><path d=\"M780 386l-8-4v8zM708 414l8-4v8z\" fill=\"url(#ringenieria7b7f83)\"/><circle cx=\"652.5\" cy=\"407.5\" r=\"2.6\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><circle cx=\"641.8\" cy=\"418.4\" r=\"2.6\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><circle cx=\"626.5\" cy=\"418.5\" r=\"2.6\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><circle cx=\"615.6\" cy=\"407.8\" r=\"2.6\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><circle cx=\"615.5\" cy=\"392.5\" r=\"2.6\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><circle cx=\"626.2\" cy=\"381.6\" r=\"2.6\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><circle cx=\"641.5\" cy=\"381.5\" r=\"2.6\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><circle cx=\"652.4\" cy=\"392.2\" r=\"2.6\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".55\"/><circle cx=\"634\" cy=\"400\" r=\"6\" fill=\"url(#dCr)\" stroke=\"rgba(45,35,25,.45)\" stroke-width=\".8\" stroke-linejoin=\"round\"/><circle cx=\"634\" cy=\"400\" r=\"32\" fill=\"none\" stroke=\"#8a6d22\" stroke-width=\"2\"/><path d=\"M690 370V430\" stroke=\"#b0aca5\" stroke-width=\"1.2\"/><path d=\"M704 370V430\" stroke=\"#b0aca5\" stroke-width=\"1.2\"/><path d=\"M718 370V430\" stroke=\"#b0aca5\" stroke-width=\"1.2\"/><path d=\"M732 370V430\" stroke=\"#b0aca5\" stroke-width=\"1.2\"/><path d=\"M746 370V430\" stroke=\"#b0aca5\" stroke-width=\"1.2\"/><path d=\"M760 370V430\" stroke=\"#b0aca5\" stroke-width=\"1.2\"/><path d=\"M774 370V430\" stroke=\"#b0aca5\" stroke-width=\"1.2\"/><path d=\"M788 370V430\" stroke=\"#b0aca5\" stroke-width=\"1.2\"/><path d=\"M676 372H700V428H676\" fill=\"none\" stroke=\"#7d848a\" stroke-width=\"2\"/><rect x=\"712\" y=\"398\" width=\"8\" height=\"5\" fill=\"#8a7a64\"/><rect x=\"725\" y=\"398\" width=\"8\" height=\"5\" fill=\"#8a7a64\"/><rect x=\"738\" y=\"398\" width=\"8\" height=\"5\" fill=\"#8a7a64\"/><rect x=\"751\" y=\"398\" width=\"8\" height=\"5\" fill=\"#8a7a64\"/><rect x=\"764\" y=\"398\" width=\"8\" height=\"5\" fill=\"#8a7a64\"/><rect x=\"777\" y=\"398\" width=\"8\" height=\"5\" fill=\"#8a7a64\"/><path d=\"M705 396H795\" stroke=\"#5d646a\" stroke-width=\"1\"/><path d=\"M650 372L790 372\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\"0.55\" filter=\"url(#dBl)\"/></g>"
    }
   ],
   "cifras": [
    {
     "v": "10 000 años",
     "es": "Antigüedad de los ladrillos de adobe, sin cocer; los cocidos se usan desde hace unos 5000.",
     "en": "Age of adobe bricks, unfired; fired bricks have been used for about 5,000.",
     "en_v": "10,000 years"
    },
    {
     "v": "900–1000 °C",
     "es": "Temperatura de cocción de ladrillos y tejas de arcilla común.",
     "en": "Firing temperature of bricks and roof tiles made from common clay.",
     "m": "illita"
    },
    {
     "v": "1450 °C",
     "es": "Temperatura a la que se cuecen caliza y arcilla para fabricar el clínker del cemento.",
     "en": "Temperature at which limestone and clay are fired to make cement clinker."
    },
    {
     "v": "600–800 °C",
     "es": "Temperatura a la que la caolinita se convierte en metacaolín, que permite cementos con menos CO₂.",
     "en": "Temperature at which kaolinite turns into metakaolin, which allows lower-CO₂ cements.",
     "m": "caolinita"
    },
    {
     "v": "< 1",
     "es": "Densidad de una bolita de arcilla expandida: flota en el agua.",
     "en": "Density of an expanded clay pellet: it floats on water."
    },
    {
     "v": "2",
     "es": "Funciones del lodo de bentonita en una tuneladora: sostener el frente de excavación y sacar el terreno.",
     "en": "Jobs of bentonite slurry in a tunnel boring machine: supporting the excavation face and carrying out the spoil."
    }
   ]
  },
  {
   "id": "hogar",
   "es": "En casa",
   "en": "At home",
   "icono": "<path d=\"M8 30L32 10l24 20\"/><path d=\"M14 26v28h36V26\"/><path d=\"M27 54V40h10v14\"/>",
   "fondo": "<defs><linearGradient id=\"h3por\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#e9e8e3\"/><stop offset=\"0.35\" stop-color=\"#ffffff\"/><stop offset=\"0.7\" stop-color=\"#f6f5f1\"/><stop offset=\"1\" stop-color=\"#d9d7d0\"/></linearGradient><linearGradient id=\"h3porV\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#dedcd5\"/></linearGradient><linearGradient id=\"h3cromo\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#8e959b\"/><stop offset=\"0.3\" stop-color=\"#f4f6f7\"/><stop offset=\"0.55\" stop-color=\"#b7bec4\"/><stop offset=\"1\" stop-color=\"#6f767c\"/></linearGradient><linearGradient id=\"h3barro\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#b98458\"/><stop offset=\"0.35\" stop-color=\"#e2b88f\"/><stop offset=\"0.7\" stop-color=\"#cf9d72\"/><stop offset=\"1\" stop-color=\"#9c6a44\"/></linearGradient><linearGradient id=\"h3vino\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#2c0f17\"/><stop offset=\"0.3\" stop-color=\"#6b2a3a\"/><stop offset=\"0.55\" stop-color=\"#4a1a26\"/><stop offset=\"1\" stop-color=\"#1f0a10\"/></linearGradient><linearGradient id=\"h3vidrio\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#cfdde2\"/><stop offset=\"0.3\" stop-color=\"#f6fafb\"/><stop offset=\"0.6\" stop-color=\"#dfe9ec\"/><stop offset=\"1\" stop-color=\"#b9cbd1\"/></linearGradient><linearGradient id=\"h3aceite\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#a8862a\"/><stop offset=\"0.3\" stop-color=\"#f0d36b\"/><stop offset=\"0.6\" stop-color=\"#d8b649\"/><stop offset=\"1\" stop-color=\"#8d6f1e\"/></linearGradient><linearGradient id=\"h3madera\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d9c7aa\"/><stop offset=\"1\" stop-color=\"#bfa682\"/></linearGradient><linearGradient id=\"h3mueble\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ebe4d8\"/><stop offset=\"1\" stop-color=\"#d8cfbf\"/></linearGradient><linearGradient id=\"h3encimera\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9a49b\"/><stop offset=\"1\" stop-color=\"#8a857c\"/></linearGradient><linearGradient id=\"h3pared\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f6f4ef\"/><stop offset=\"1\" stop-color=\"#ede9e1\"/></linearGradient><linearGradient id=\"h3bano\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f1f4f4\"/><stop offset=\"1\" stop-color=\"#e6ebeb\"/></linearGradient><linearGradient id=\"h3espejo\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d7e3e8\"/><stop offset=\"1\" stop-color=\"#b9ccd4\"/></linearGradient><linearGradient id=\"h3cielo\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#cfe0ea\"/><stop offset=\"1\" stop-color=\"#eef4f6\"/></linearGradient><linearGradient id=\"h3plast\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#a9b7c2\"/><stop offset=\"0.4\" stop-color=\"#d9e1e7\"/><stop offset=\"1\" stop-color=\"#93a2ae\"/></linearGradient><linearGradient id=\"h3crema\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#e2ddd2\"/><stop offset=\"0.4\" stop-color=\"#fbfaf6\"/><stop offset=\"1\" stop-color=\"#cfc9bc\"/></linearGradient><linearGradient id=\"h3rojo\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#6e1c20\"/><stop offset=\"0.4\" stop-color=\"#c2464a\"/><stop offset=\"1\" stop-color=\"#5e171b\"/></linearGradient><linearGradient id=\"h3verde\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#6f7f68\"/><stop offset=\"0.4\" stop-color=\"#aab79f\"/><stop offset=\"1\" stop-color=\"#5f6e58\"/></linearGradient><linearGradient id=\"h3revista\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#3f6d8c\"/><stop offset=\"1\" stop-color=\"#a5582f\"/></linearGradient><radialGradient id=\"h3sombra\" cx=\"0.5\" cy=\"0.5\" r=\"0.5\"><stop offset=\"0\" stop-color=\"rgba(40,32,24,.28)\"/><stop offset=\"1\" stop-color=\"rgba(40,32,24,0)\"/></radialGradient><pattern id=\"h3az\" width=\"20\" height=\"20\" patternUnits=\"userSpaceOnUse\"><rect width=\"20\" height=\"20\" fill=\"#e4edf0\"/><path d=\"M0 .5H20M.5 0V20\" stroke=\"#c2cfd4\" stroke-width=\"1\"/><path d=\"M3 4h6\" stroke=\"#fff\" stroke-width=\"1.2\" stroke-linecap=\"round\" opacity=\".8\"/></pattern><pattern id=\"h3metro\" width=\"28\" height=\"14\" patternUnits=\"userSpaceOnUse\"><rect width=\"28\" height=\"14\" fill=\"#efeae1\"/><path d=\"M0 .5H28M.5 0V7M14.5 7V14M0 7.5H28\" stroke=\"#d3cabb\" stroke-width=\"1\"/><path d=\"M3 3h7\" stroke=\"#fff\" stroke-width=\"1\" stroke-linecap=\"round\" opacity=\".9\"/></pattern><pattern id=\"h3suelo\" width=\"34\" height=\"34\" patternUnits=\"userSpaceOnUse\" patternTransform=\"skewX(-35)\"><rect width=\"34\" height=\"34\" fill=\"#d9d2c6\"/><path d=\"M0 .5H34M.5 0V34\" stroke=\"#bdb4a5\" stroke-width=\"1\"/></pattern><pattern id=\"h3arena\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#e8dcc5\"/><circle cx=\"1.5\" cy=\"1.5\" r=\".8\" fill=\"#c9b591\"/><circle cx=\"4.5\" cy=\"4\" r=\".6\" fill=\"#b9a47e\"/></pattern><pattern id=\"h3vetas\" width=\"60\" height=\"8\" patternUnits=\"userSpaceOnUse\"><path d=\"M0 4q15-3 30 0t30 0\" fill=\"none\" stroke=\"#b49c78\" stroke-width=\".6\" opacity=\".6\"/></pattern><filter id=\"h3tex\" x=\"0\" y=\"0\" width=\"1\" height=\"1\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".9\" numOctaves=\"2\" seed=\"3\"/><feColorMatrix values=\"0 0 0 0 .35  0 0 0 0 .22  0 0 0 0 .12  0 0 0 .55 -.18\"/><feComposite in2=\"SourceGraphic\" operator=\"in\"/></filter><filter id=\"h3blur\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feGaussianBlur stdDeviation=\"3\"/></filter><filter id=\"h3blur1\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feGaussianBlur stdDeviation=\"1.2\"/></filter><radialGradient id=\"h3luz\" cx=\"0.5\" cy=\"0.5\" r=\"0.5\"><stop offset=\"0\" stop-color=\"rgba(255,250,232,.75)\"/><stop offset=\"1\" stop-color=\"rgba(255,250,232,0)\"/></radialGradient><linearGradient id=\"h3humedo\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"rgba(110,70,40,0)\"/><stop offset=\"1\" stop-color=\"rgba(110,70,40,.45)\"/></linearGradient><linearGradient id=\"h3cuenco\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d9dcd8\"/><stop offset=\"0.5\" stop-color=\"#f4f5f2\"/><stop offset=\"1\" stop-color=\"#e3e5e1\"/></linearGradient><linearGradient id=\"h3reflejo\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"rgba(255,255,255,.0)\"/><stop offset=\"0.5\" stop-color=\"rgba(255,255,255,.55)\"/><stop offset=\"1\" stop-color=\"rgba(255,255,255,0)\"/></linearGradient></defs><rect width=\"300\" height=\"200\" fill=\"url(#h3bano)\"/><rect x=\"22\" y=\"26\" width=\"128\" height=\"150\" rx=\"8\" fill=\"#9aa6ab\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><rect x=\"28\" y=\"32\" width=\"116\" height=\"138\" rx=\"5\" fill=\"url(#h3espejo)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><path d=\"M44 44L76 44L46 120Z M86 44L98 44L56 160L50 152Z\" fill=\"#fff\" opacity=\".35\"/><rect x=\"164\" y=\"168\" width=\"128\" height=\"8\" fill=\"url(#h3madera)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><rect x=\"164\" y=\"168\" width=\"128\" height=\"8\" fill=\"url(#h3vetas)\"/><path d=\"M174 176v10l6-10M282 176v10l-6-10\" fill=\"#9c8a6c\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><rect x=\"232\" y=\"18\" width=\"46\" height=\"8\" rx=\"4\" fill=\"url(#h3cromo)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M240 26q15 20 30 0\" fill=\"#fff8e6\" opacity=\".6\"/><rect x=\"300\" width=\"500\" height=\"196\" fill=\"url(#h3pared)\"/><ellipse cx=\"420\" cy=\"150\" rx=\"260\" ry=\"190\" fill=\"url(#h3luz)\"/><ellipse cx=\"90\" cy=\"110\" rx=\"170\" ry=\"130\" fill=\"url(#h3luz)\" opacity=\".7\"/><rect x=\"318\" y=\"30\" width=\"118\" height=\"120\" fill=\"#cfc6b6\" stroke=\"rgba(45,35,25,.5)\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><rect x=\"326\" y=\"38\" width=\"102\" height=\"104\" fill=\"url(#h3cielo)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><path d=\"M326 120q18-14 34-6t34-4 34 6V142H326Z\" fill=\"#b9c9b0\" opacity=\".8\"/><path d=\"M326 132q30-8 60-2t42 0V142H326Z\" fill=\"#9fb495\" opacity=\".8\"/><path d=\"M377 38V142M326 90H428\" stroke=\"#cfc6b6\" stroke-width=\"5\"/><rect x=\"312\" y=\"148\" width=\"130\" height=\"7\" fill=\"#d9d1c3\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><rect x=\"548\" y=\"40\" width=\"200\" height=\"7\" fill=\"url(#h3madera)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M560 47l8 14v-14M736 47l-8 14v-14\" fill=\"#9c8a6c\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><rect x=\"664\" y=\"14\" width=\"14\" height=\"26\" rx=\"2\" fill=\"#c7b9a2\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><rect x=\"680\" y=\"18\" width=\"10\" height=\"22\" rx=\"2\" fill=\"#8f9c8a\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><rect x=\"692\" y=\"10\" width=\"16\" height=\"30\" rx=\"2\" fill=\"#b8714f\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><rect x=\"712\" y=\"22\" width=\"12\" height=\"18\" rx=\"2\" fill=\"#d5c9b4\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><path d=\"M566 40q0-22 14-22t14 22Z\" fill=\"url(#h3barro)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M600 40v-16h22v16Z\" fill=\"url(#h3por)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M622 28q8 0 8 6t-8 6\" fill=\"none\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><rect y=\"390\" width=\"300\" height=\"70\" fill=\"url(#h3suelo)\"/><line y1=\"390\" x2=\"300\" y2=\"390\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><line x1=\"300\" y1=\"0\" x2=\"300\" y2=\"460\" stroke=\"#3b3733\" stroke-width=\"2\"/><rect x=\"300\" y=\"196\" width=\"500\" height=\"94\" fill=\"url(#h3metro)\"/><line x1=\"300\" y1=\"196\" x2=\"800\" y2=\"196\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><rect x=\"300\" y=\"290\" width=\"500\" height=\"16\" fill=\"url(#h3encimera)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M300 292H800\" stroke=\"#c9c4ba\" stroke-width=\"1.5\"/><rect x=\"300\" y=\"306\" width=\"500\" height=\"140\" fill=\"url(#h3mueble)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><rect x=\"306\" y=\"314\" width=\"155\" height=\"124\" rx=\"2\" fill=\"none\" stroke=\"#c4baa8\" stroke-width=\"1\"/><rect x=\"367.5\" y=\"322\" width=\"32\" height=\"4\" rx=\"2\" fill=\"url(#h3cromo)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><rect x=\"473\" y=\"314\" width=\"155\" height=\"42\" rx=\"2\" fill=\"none\" stroke=\"#c4baa8\" stroke-width=\"1\"/><rect x=\"534.5\" y=\"318\" width=\"32\" height=\"4\" rx=\"2\" fill=\"url(#h3cromo)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><rect x=\"640\" y=\"314\" width=\"154\" height=\"124\" rx=\"2\" fill=\"none\" stroke=\"#c4baa8\" stroke-width=\"1\"/><rect x=\"701.0\" y=\"322\" width=\"32\" height=\"4\" rx=\"2\" fill=\"url(#h3cromo)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><rect x=\"473\" y=\"364\" width=\"155\" height=\"74\" rx=\"2\" fill=\"none\" stroke=\"#c4baa8\" stroke-width=\"1\"/><rect x=\"534\" y=\"370\" width=\"32\" height=\"4\" rx=\"2\" fill=\"url(#h3cromo)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><line x1=\"467\" y1=\"306\" x2=\"467\" y2=\"446\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><line x1=\"634\" y1=\"306\" x2=\"634\" y2=\"446\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><line x1=\"467\" y1=\"358\" x2=\"634\" y2=\"358\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><rect x=\"300\" y=\"446\" width=\"500\" height=\"14\" fill=\"#9c9388\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><rect x=\"300\" y=\"306\" width=\"500\" height=\"10\" fill=\"rgba(40,30,20,.18)\" filter=\"url(#h3blur1)\"/><rect x=\"548\" y=\"47\" width=\"200\" height=\"6\" fill=\"rgba(40,30,20,.15)\" filter=\"url(#h3blur1)\"/><rect x=\"164\" y=\"176\" width=\"128\" height=\"5\" fill=\"rgba(40,30,20,.15)\" filter=\"url(#h3blur1)\"/><rect x=\"0\" y=\"384\" width=\"300\" height=\"8\" fill=\"rgba(40,30,20,.12)\" filter=\"url(#h3blur1)\"/><path d=\"M760 0V446\" stroke=\"rgba(40,30,20,.06)\" stroke-width=\"60\" filter=\"url(#h3blur)\"/>",
   "items": [
    {
     "id": "baldosas",
     "x": 234,
     "y": 236,
     "lx": 212,
     "ly": 262,
     "apl": "azulejos",
     "m": [
      "illita",
      "caolinita"
     ],
     "es": {
      "n": "Baldosas y azulejos",
      "a": "Arcillas illíticas y caoliníticas (arcillas de bola)",
      "t": "Los suelos y revestimientos cerámicos se fabrican prensando polvo de arcilla y cociéndolo hacia 1100–1200 °C, con un esmalte vidriado encima. El gres porcelánico, casi sin poros, resiste heladas, manchas y desgaste.",
      "s": "España es uno de los mayores fabricantes de baldosas cerámicas del mundo; casi toda la producción se concentra en Castellón."
     },
     "en": {
      "n": "Floor and wall tiles",
      "a": "Illitic and kaolinitic clays (ball clays)",
      "t": "Ceramic floor and wall tiles are made by pressing clay powder and firing it at about 1100–1200 °C, with a glassy glaze on top. Porcelain stoneware, almost free of pores, resists frost, stains and wear.",
      "s": "Spain is one of the world's largest makers of ceramic tiles; almost all production is concentrated in Castellón."
     },
     "dib": "<rect y=\"200\" width=\"300\" height=\"190\" fill=\"url(#h3az)\"/><path d=\"M0 200H300\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><rect y=\"200\" width=\"300\" height=\"6\" fill=\"#d3dfe3\"/><rect x=\"0\" y=\"390\" width=\"300\" height=\"70\" fill=\"url(#h3suelo)\"/><line y1=\"390\" x2=\"300\" y2=\"390\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M0 392H300\" stroke=\"#fff\" stroke-width=\"1\" opacity=\".5\"/>"
    },
    {
     "id": "porcelana",
     "x": 81,
     "y": 200,
     "lx": 81,
     "ly": 248,
     "apl": "ceramica",
     "m": [
      "caolinita",
      "illita"
     ],
     "es": {
      "n": "Sanitarios y vajilla",
      "a": "Caolín y arcillas de bola, con feldespato y cuarzo",
      "t": "La porcelana sanitaria y la vajilla se moldean con pasta de arcilla y se cuecen por encima de 1200 °C. La arcilla da plasticidad y, al cocerse, forma cristales de mullita que dan resistencia; el caolín aporta la blancura.",
      "s": "La palabra «caolín» viene de Gaoling, la colina china de la que salía la arcilla de la porcelana de Jingdezhen."
     },
     "en": {
      "n": "Sanitaryware and tableware",
      "a": "Kaolin and ball clays, with feldspar and quartz",
      "t": "Sanitaryware and tableware are shaped from clay paste and fired above 1200 °C. Clay gives plasticity and, on firing, forms mullite crystals that add strength; kaolin gives whiteness.",
      "s": "The word \"kaolin\" comes from Gaoling, the Chinese hill that supplied the clay for Jingdezhen porcelain."
     },
     "dib": "<ellipse cx=\"81\" cy=\"389\" rx=\"30\" ry=\"5\" fill=\"rgba(40,30,20,.22)\" filter=\"url(#h3blur)\"/><ellipse cx=\"81\" cy=\"388.5\" rx=\"24.0\" ry=\"1.6\" fill=\"rgba(40,30,20,.35)\" filter=\"url(#h3blur1)\"/><path d=\"M62 300L66 388H96L100 300Z\" fill=\"url(#h3por)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M70 306L73 384\" stroke=\"#fff\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M8 248H154V256Q150 302 81 306Q12 302 8 256Z\" fill=\"url(#h3por)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M8 248H154\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M20 262Q40 290 70 298\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3\" opacity=\".7\" filter=\"url(#h3blur1)\"/><path d=\"M22 256Q81 298 140 256Z\" fill=\"url(#h3cuenco)\" stroke=\"rgba(45,35,25,.25)\" stroke-width=\".8\"/><path d=\"M24 257Q81 268 138 257\" stroke=\"rgba(40,30,20,.18)\" stroke-width=\"4\" fill=\"none\" filter=\"url(#h3blur1)\"/><ellipse cx=\"81\" cy=\"272\" rx=\"5\" ry=\"2\" fill=\"url(#h3cromo)\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><ellipse cx=\"81\" cy=\"261\" rx=\"4\" ry=\"1.6\" fill=\"#b9bfc4\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><rect x=\"74\" y=\"222\" width=\"14\" height=\"28\" rx=\"2\" fill=\"url(#h3cromo)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M81 226h24q4 0 4 5v4h-8v-1h-20z\" fill=\"url(#h3cromo)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><circle cx=\"81\" cy=\"219\" r=\"7\" fill=\"url(#h3cromo)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M105 239v8\" stroke=\"#9fc4d6\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".8\"/><ellipse cx=\"354\" cy=\"290\" rx=\"50\" ry=\"5\" fill=\"rgba(40,30,20,.22)\" filter=\"url(#h3blur)\"/><ellipse cx=\"354\" cy=\"289.5\" rx=\"40.0\" ry=\"1.6\" fill=\"rgba(40,30,20,.35)\" filter=\"url(#h3blur1)\"/><path d=\"M306 289L312 284H396L402 289Z\" fill=\"url(#h3porV)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M310 287.5H398\" stroke=\"#5f86a8\" stroke-width=\".9\"/><path d=\"M306 283L312 278H396L402 283Z\" fill=\"url(#h3porV)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M310 281.5H398\" stroke=\"#5f86a8\" stroke-width=\".9\"/><path d=\"M306 277L312 272H396L402 277Z\" fill=\"url(#h3porV)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M310 275.5H398\" stroke=\"#5f86a8\" stroke-width=\".9\"/><path d=\"M306 271L312 266H396L402 271Z\" fill=\"url(#h3porV)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M310 269.5H398\" stroke=\"#5f86a8\" stroke-width=\".9\"/><path d=\"M306 265L312 260H396L402 265Z\" fill=\"url(#h3porV)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M310 263.5H398\" stroke=\"#5f86a8\" stroke-width=\".9\"/><path d=\"M306 259L312 254H396L402 259Z\" fill=\"url(#h3porV)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M310 257.5H398\" stroke=\"#5f86a8\" stroke-width=\".9\"/><path d=\"M314 253Q354 245 394 253\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.4\" opacity=\".8\"/><ellipse cx=\"414\" cy=\"290\" rx=\"16\" ry=\"4\" fill=\"rgba(40,30,20,.22)\" filter=\"url(#h3blur)\"/><ellipse cx=\"414\" cy=\"289.5\" rx=\"12.8\" ry=\"1.2000000000000002\" fill=\"rgba(40,30,20,.35)\" filter=\"url(#h3blur1)\"/><path d=\"M400 259H428L426 286Q414 291 402 286Z\" fill=\"url(#h3por)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M427 265q12 0 11 9t-12 7\" fill=\"none\" stroke=\"#3b3733\" stroke-width=\"3.4\"/><path d=\"M427 265q12 0 11 9t-12 7\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\"/><ellipse cx=\"414\" cy=\"259\" rx=\"14\" ry=\"3\" fill=\"#6b4a33\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><path d=\"M400 267H428\" stroke=\"#5f86a8\" stroke-width=\"1.2\"/>"
    },
    {
     "id": "cosmetica",
     "x": 240,
     "y": 72,
     "lx": 240,
     "ly": 102,
     "apl": "farmacia",
     "m": [
      "talco",
      "caolinita",
      "hectorita"
     ],
     "es": {
      "n": "Cosmética",
      "a": "Caolín, talco, bentonita y hectorita",
      "t": "Las mascarillas de arcilla absorben la grasa de la piel; el talco da tacto suave a polvos y maquillajes; y una pequeña cantidad de hectorita modificada hace que el esmalte de uñas sea espeso en el frasco y fluido al pintar.",
      "s": "Las arcillas para cosmética deben cumplir límites estrictos de metales y microorganismos."
     },
     "en": {
      "n": "Cosmetics",
      "a": "Kaolin, talc, bentonite and hectorite",
      "t": "Clay masks absorb oil from the skin; talc gives powders and make-up a smooth feel; and a little modified hectorite makes nail polish thick in the bottle and fluid when applied.",
      "s": "Clays for cosmetics must meet strict limits for metals and microorganisms."
     },
     "dib": "<path d=\"M174 168V140q0-6 6-6h32q6 0 6 6v28Z\" fill=\"url(#h3crema)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><rect x=\"170\" y=\"126\" width=\"52\" height=\"12\" rx=\"3\" fill=\"url(#h3verde)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M178 148h36M178 156h24\" stroke=\"#8f9c8a\" stroke-width=\"1.4\"/><rect x=\"228\" y=\"104\" width=\"24\" height=\"64\" rx=\"5\" fill=\"url(#h3crema)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M228 110q12-16 24 0z\" fill=\"url(#h3cromo)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M232 128h16M232 136h12\" stroke=\"#b8714f\" stroke-width=\"1.2\"/><path d=\"M260 168V146l5-5h16l5 5v22Z\" fill=\"url(#h3rojo)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><rect x=\"267\" y=\"114\" width=\"12\" height=\"27\" rx=\"2\" fill=\"#2f2d2b\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M263 150v14\" stroke=\"#fff\" stroke-width=\"1.4\" opacity=\".5\"/><ellipse cx=\"200\" cy=\"114\" rx=\"1\" ry=\"1\" fill=\"none\"/>"
    },
    {
     "id": "botijo",
     "x": 475,
     "y": 124,
     "lx": 477,
     "ly": 160,
     "apl": "estructural",
     "m": [
      "illita"
     ],
     "es": {
      "n": "Botijo",
      "a": "Arcilla común poco cocida",
      "t": "Su barro es poroso: el agua rezuma por las paredes y se evapora fuera. La evaporación roba calor, así que el agua de dentro se enfría varios grados por debajo de la temperatura del aire, sin electricidad.",
      "s": "Su funcionamiento se ha estudiado con las ecuaciones de transferencia de calor y de masa en revistas de ingeniería química."
     },
     "en": {
      "n": "Botijo (clay water jug)",
      "a": "Lightly fired common clay",
      "t": "Its clay is porous: water seeps through the walls and evaporates outside. Evaporation takes heat away, so the water inside cools several degrees below the air temperature, with no electricity.",
      "s": "How it works has been studied with heat and mass transfer equations in chemical engineering journals."
     },
     "dib": "<ellipse cx=\"475\" cy=\"290\" rx=\"46\" ry=\"5\" fill=\"rgba(40,30,20,.22)\" filter=\"url(#h3blur)\"/><ellipse cx=\"475\" cy=\"289.5\" rx=\"36.800000000000004\" ry=\"1.6\" fill=\"rgba(40,30,20,.35)\" filter=\"url(#h3blur1)\"/><path d=\"M452 188Q474 134 504 188\" fill=\"none\" stroke=\"#9c6a44\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M452 188Q474 134 504 188\" fill=\"none\" stroke=\"#e2b88f\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M475 184C518 184 534 226 532 252C530 284 506 290 475 290C444 290 420 284 418 252C416 226 432 184 475 184Z\" fill=\"url(#h3barro)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M446 194L438 166H462L464 190Z\" fill=\"url(#h3barro)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><ellipse cx=\"450\" cy=\"166\" rx=\"12\" ry=\"3\" fill=\"#8a5a38\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M500 194L520 156L528 161L509 198Z\" fill=\"url(#h3barro)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><circle cx=\"524\" cy=\"158\" r=\"2\" fill=\"#6b4329\"/><path d=\"M424 230Q475 240 526 230M422 262Q475 272 528 262\" fill=\"none\" stroke=\"#9c6a44\" stroke-width=\"1\" opacity=\".7\"/><path d=\"M475 184C518 184 534 226 532 252C530 284 506 290 475 290C444 290 420 284 418 252C416 226 432 184 475 184Z\" fill=\"#fff\" filter=\"url(#h3tex)\"/><path d=\"M420 250C420 284 444 290 475 290C506 290 530 284 531 250Z\" fill=\"url(#h3humedo)\"/><path d=\"M440 206q-12 32 0 70\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" opacity=\".28\" stroke-linecap=\"round\" filter=\"url(#h3blur1)\"/><path d=\"M452 250q-3 5 0 7q3-2 0-7z\" fill=\"#7aa6bf\" opacity=\".85\"/><path d=\"M500 266q-3 5 0 7q3-2 0-7z\" fill=\"#7aa6bf\" opacity=\".85\"/><path d=\"M470 276q-3 5 0 7q3-2 0-7z\" fill=\"#7aa6bf\" opacity=\".85\"/><path d=\"M538 224q5-6 10 0t10 0\" fill=\"none\" stroke=\"#6c8ea3\" stroke-width=\"1.1\"/><path d=\"M558 224l-4-3v6z\" fill=\"#6c8ea3\"/><path d=\"M538 250q5-6 10 0t10 0\" fill=\"none\" stroke=\"#6c8ea3\" stroke-width=\"1.1\"/><path d=\"M558 250l-4-3v6z\" fill=\"#6c8ea3\"/>"
    },
    {
     "id": "vino",
     "x": 598,
     "y": 92,
     "lx": 598,
     "ly": 124,
     "apl": "alimentos",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Vino (y zumos)",
      "a": "Bentonita",
      "t": "Antes de embotellar el vino se le añade bentonita: sus láminas, con carga negativa, atrapan las proteínas que podrían enturbiarlo. Luego la arcilla se deposita y se separa, y el vino queda limpio y estable.",
      "s": "La bentonita no queda en el vino: se retira con los posos."
     },
     "en": {
      "n": "Wine (and juices)",
      "a": "Bentonite",
      "t": "Before bottling, bentonite is added to wine: its negatively charged layers trap the proteins that could make it cloudy. The clay then settles and is removed, leaving the wine clear and stable.",
      "s": "The bentonite does not stay in the wine: it is removed with the lees."
     },
     "dib": "<ellipse cx=\"598\" cy=\"290\" rx=\"22\" ry=\"4\" fill=\"rgba(40,30,20,.22)\" filter=\"url(#h3blur)\"/><ellipse cx=\"598\" cy=\"289.5\" rx=\"17.6\" ry=\"1.2000000000000002\" fill=\"rgba(40,30,20,.35)\" filter=\"url(#h3blur1)\"/><ellipse cx=\"646\" cy=\"290\" rx=\"16\" ry=\"4\" fill=\"rgba(40,30,20,.22)\" filter=\"url(#h3blur)\"/><ellipse cx=\"646\" cy=\"289.5\" rx=\"12.8\" ry=\"1.2000000000000002\" fill=\"rgba(40,30,20,.35)\" filter=\"url(#h3blur1)\"/><path d=\"M580 290V200Q580 186 588 178L592 150V128H604V150L608 178Q616 186 616 200V290Z\" fill=\"url(#h3vino)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><rect x=\"590\" y=\"122\" width=\"16\" height=\"22\" rx=\"1\" fill=\"#7d1f2c\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M590 132h16\" stroke=\"#c9a85b\" stroke-width=\"1.4\"/><rect x=\"583\" y=\"218\" width=\"30\" height=\"40\" fill=\"#f3ecdc\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M588 226h20\" stroke=\"#7a2a3a\" stroke-width=\"2\"/><path d=\"M590 234h16M592 241h12M590 248h16\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><circle cx=\"598\" cy=\"252\" r=\"1.6\" fill=\"#c9a85b\"/><path d=\"M584 198V286\" stroke=\"#fff\" stroke-width=\"3\" opacity=\".3\" filter=\"url(#h3blur1)\"/><path d=\"M611 200V284\" stroke=\"#fff\" stroke-width=\"1\" opacity=\".18\"/><rect x=\"582\" y=\"291\" width=\"32\" height=\"10\" fill=\"#4a1a26\" opacity=\".18\" filter=\"url(#h3blur1)\"/><path d=\"M626 218Q626 254 646 258Q666 254 666 218Z\" fill=\"url(#h3vidrio)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M628 234Q631 252 646 255Q661 252 664 234Z\" fill=\"#7a2a3a\"/><ellipse cx=\"646\" cy=\"234\" rx=\"18\" ry=\"2\" fill=\"#94394b\"/><path d=\"M632 222q0 18 6 28\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\" opacity=\".8\"/><path d=\"M646 258V286\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><ellipse cx=\"646\" cy=\"288\" rx=\"15\" ry=\"3\" fill=\"url(#h3vidrio)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/>"
    },
    {
     "id": "aceite",
     "x": 719,
     "y": 128,
     "lx": 719,
     "ly": 162,
     "apl": "alimentos",
     "m": [
      "montmorillonita",
      "palygorskita",
      "sepiolita"
     ],
     "es": {
      "n": "Aceites de semillas refinados",
      "a": "Bentonita activada con ácido («tierras decolorantes»), palygorskita y sepiolita",
      "t": "En el refinado de los aceites de girasol, soja o colza, la arcilla activada adsorbe pigmentos, jabones y restos metálicos que dan color y sabor indeseables. El aceite filtrado queda claro y más estable.",
      "s": "Un gramo de estas arcillas tiene cientos de metros cuadrados de superficie donde se fijan las impurezas."
     },
     "en": {
      "n": "Refined seed oils",
      "a": "Acid-activated bentonite (\"bleaching earths\"), palygorskite and sepiolite",
      "t": "When sunflower, soybean or rapeseed oil is refined, the activated clay adsorbs pigments, soaps and metal traces that cause unwanted colour and taste. The filtered oil is clear and more stable.",
      "s": "One gram of these clays has hundreds of square metres of surface on which impurities are held."
     },
     "dib": "<ellipse cx=\"719\" cy=\"290\" rx=\"22\" ry=\"4\" fill=\"rgba(40,30,20,.22)\" filter=\"url(#h3blur)\"/><ellipse cx=\"719\" cy=\"289.5\" rx=\"17.6\" ry=\"1.2000000000000002\" fill=\"rgba(40,30,20,.35)\" filter=\"url(#h3blur1)\"/><path d=\"M700 290V212Q700 200 710 194V176H728V194Q738 200 738 212V290Z\" fill=\"url(#h3aceite)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><rect x=\"707\" y=\"162\" width=\"24\" height=\"15\" rx=\"2\" fill=\"url(#h3verde)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M707 168h24\" stroke=\"#4f5c3a\" stroke-width=\"1\"/><rect x=\"702\" y=\"228\" width=\"34\" height=\"36\" fill=\"#f1ecdf\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M719 236q-8 6 0 14q8-8 0-14z\" fill=\"#7d8f52\"/><path d=\"M707 256h24\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><path d=\"M705 214V286\" stroke=\"#fff\" stroke-width=\"3\" opacity=\".4\" filter=\"url(#h3blur1)\"/><path d=\"M734 216V284\" stroke=\"#fff\" stroke-width=\"1\" opacity=\".25\"/><rect x=\"702\" y=\"291\" width=\"34\" height=\"10\" fill=\"#c9a83c\" opacity=\".2\" filter=\"url(#h3blur1)\"/>"
    },
    {
     "id": "papel",
     "x": 776,
     "y": 172,
     "lx": 776,
     "ly": 208,
     "apl": "papel",
     "m": [
      "caolinita"
     ],
     "es": {
      "n": "Papel de revistas y libros",
      "a": "Caolín",
      "t": "El caolín rellena los huecos entre las fibras de celulosa y, aplicado como capa (estucado), da al papel brillo, blancura y una superficie lisa en la que la tinta no se corre. El papel de revista puede llevar una proporción importante de caolín.",
      "s": "El papel es uno de los mayores consumidores de caolín del mundo."
     },
     "en": {
      "n": "Magazine and book paper",
      "a": "Kaolin",
      "t": "Kaolin fills the gaps between cellulose fibres and, applied as a coating, gives paper gloss, whiteness and a smooth surface on which ink does not spread. Magazine paper can contain a large share of kaolin.",
      "s": "Paper is one of the world's largest consumers of kaolin."
     },
     "dib": "<ellipse cx=\"772\" cy=\"290\" rx=\"26\" ry=\"4\" fill=\"rgba(40,30,20,.22)\" filter=\"url(#h3blur)\"/><ellipse cx=\"772\" cy=\"289.5\" rx=\"20.8\" ry=\"1.2000000000000002\" fill=\"rgba(40,30,20,.35)\" filter=\"url(#h3blur1)\"/><path d=\"M748 290V284H796V290Z\" fill=\"#e9e4da\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M746 284V277H794V284Z\" fill=\"#f7f3ea\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M750 277V270H797V277Z\" fill=\"#dfe6ea\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M754 270L760 208H798L792 270Z\" fill=\"url(#h3revista)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M762 216h28\" stroke=\"#fff\" stroke-width=\"3\"/><path d=\"M766 226L787 226L784 252L763 252Z\" fill=\"#f1e7d6\" opacity=\".9\"/><path d=\"M763 258h24M762 263h18\" stroke=\"#fff\" stroke-width=\"1.2\"/><path d=\"M790 212L784 266\" stroke=\"#fff\" stroke-width=\"2\" opacity=\".45\"/>"
    },
    {
     "id": "arena",
     "x": 222,
     "y": 318,
     "lx": 222,
     "ly": 352,
     "apl": "absorbentes",
     "m": [
      "montmorillonita",
      "sepiolita",
      "palygorskita"
     ],
     "es": {
      "n": "Arena para gatos",
      "a": "Bentonita, sepiolita y palygorskita",
      "t": "La bentonita, al mojarse, hincha y forma terrones fáciles de retirar (arena aglomerante). La sepiolita y la palygorskita absorben líquidos y olores en sus canales internos sin deshacerse.",
      "s": "España, con la sepiolita de Madrid y Toledo, es el primer productor mundial de sepiolita."
     },
     "en": {
      "n": "Cat litter",
      "a": "Bentonite, sepiolite and palygorskite",
      "t": "When wet, bentonite swells and forms clumps that are easy to remove (clumping litter). Sepiolite and palygorskite absorb liquids and odours in their internal channels without falling apart.",
      "s": "Spain, with the sepiolite of Madrid and Toledo, is the world's leading sepiolite producer."
     },
     "dib": "<ellipse cx=\"225\" cy=\"392\" rx=\"66\" ry=\"5\" fill=\"rgba(40,30,20,.22)\" filter=\"url(#h3blur)\"/><ellipse cx=\"225\" cy=\"391.5\" rx=\"52.800000000000004\" ry=\"1.6\" fill=\"rgba(40,30,20,.35)\" filter=\"url(#h3blur1)\"/><path d=\"M160 390L167 350H283L290 390Z\" fill=\"url(#h3plast)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M162 356H288\" stroke=\"#7f8e9a\" stroke-width=\"1.2\"/><path d=\"M171 357H279L283 384H167Z\" fill=\"url(#h3arena)\"/><ellipse cx=\"202\" cy=\"372\" rx=\"12\" ry=\"6\" fill=\"#bfa77c\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><ellipse cx=\"252\" cy=\"378\" rx=\"10\" ry=\"5\" fill=\"#bfa77c\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><path d=\"M268 340l20-28\" stroke=\"#5f86a8\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M256 344l14-6 6 10-14 6z\" fill=\"#7da0bd\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/>"
    },
    {
     "id": "detergente",
     "x": 30,
     "y": 300,
     "lx": 34,
     "ly": 346,
     "m": [
      "montmorillonita",
      "caolinita"
     ],
     "es": {
      "n": "Detergentes",
      "a": "Bentonita y zeolitas fabricadas con caolín",
      "t": "Algunos detergentes llevan bentonita, que se deposita sobre las fibras y suaviza la ropa al lavarla. Las zeolitas que ablandan el agua en los detergentes sin fosfatos pueden fabricarse a partir de caolín.",
      "s": "Las zeolitas sustituyeron a los fosfatos, que favorecían la proliferación de algas en ríos y lagos."
     },
     "en": {
      "n": "Detergents",
      "a": "Bentonite, and zeolites made from kaolin",
      "t": "Some detergents contain bentonite, which deposits on the fibres and softens clothes during washing. The zeolites that soften water in phosphate-free detergents can be made from kaolin.",
      "s": "Zeolites replaced phosphates, which encouraged algal blooms in rivers and lakes."
     },
     "dib": "<ellipse cx=\"34\" cy=\"389\" rx=\"18\" ry=\"4\" fill=\"rgba(40,30,20,.22)\" filter=\"url(#h3blur)\"/><ellipse cx=\"34\" cy=\"388.5\" rx=\"14.4\" ry=\"1.2000000000000002\" fill=\"rgba(40,30,20,.35)\" filter=\"url(#h3blur1)\"/><path d=\"M20 388V352q0-6 6-8h16q6 2 6 8v36Z\" fill=\"url(#h3plast)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><rect x=\"26\" y=\"336\" width=\"14\" height=\"9\" rx=\"2\" fill=\"#3f6d8c\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M40 340h6v4h-6z\" fill=\"#3f6d8c\"/><rect x=\"23\" y=\"358\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#f4f7fa\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><path d=\"M27 364q7-5 14 0M27 370h14\" stroke=\"#3f6d8c\" stroke-width=\"1.4\" fill=\"none\"/><path d=\"M23 354V384\" stroke=\"#fff\" stroke-width=\"2\" opacity=\".5\"/>"
    },
    {
     "id": "maceta",
     "x": 452,
     "y": 64,
     "lx": 418,
     "ly": 126,
     "m": [
      "illita"
     ],
     "es": {
      "n": "Macetas de terracota",
      "a": "Arcilla común cocida",
      "t": "La terracota es arcilla cocida a baja temperatura y queda porosa: deja pasar el aire y el exceso de agua, de modo que las raíces respiran y no se encharcan.",
      "s": "«Terracota» significa en italiano «tierra cocida»."
     },
     "en": {
      "n": "Terracotta pots",
      "a": "Fired common clay",
      "t": "Terracotta is clay fired at a low temperature that stays porous: it lets air and excess water through, so roots can breathe and do not become waterlogged.",
      "s": "«Terracotta» is Italian for «baked earth»."
     },
     "dib": "<path d=\"M404 147L400 126H436L432 147Z\" fill=\"url(#h3barro)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><rect x=\"398\" y=\"122\" width=\"40\" height=\"6\" rx=\"1\" fill=\"#c98f62\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M418 122q-2-14-12-20M418 122q3-16 14-22M418 122V96\" stroke=\"#5f7a4c\" stroke-width=\"1.4\" fill=\"none\"/><ellipse cx=\"404\" cy=\"101\" rx=\"7\" ry=\"3.5\" fill=\"url(#h3verde)\" transform=\"rotate(-30 404 101)\"/><ellipse cx=\"433\" cy=\"99\" rx=\"7\" ry=\"3.5\" fill=\"url(#h3verde)\" transform=\"rotate(25 433 99)\"/><ellipse cx=\"418\" cy=\"93\" rx=\"4\" ry=\"6\" fill=\"url(#h3verde)\"/><path d=\"M406 130L409 145\" stroke=\"#fff\" stroke-width=\"2\" opacity=\".3\"/>"
    },
    {
     "id": "ceramica",
     "x": 470,
     "y": 22,
     "lx": 492,
     "ly": 40,
     "m": [
      "caolinita",
      "illita"
     ],
     "es": {
      "n": "Cerámica decorativa",
      "a": "Arcillas de alfarería y esmaltes",
      "t": "Platos, azulejos pintados y figuras se modelan con arcilla, se decoran con esmaltes y se cuecen. La cerámica es a la vez arte, artesanía e industria.",
      "s": "La cerámica de Talavera de la Reina y El Puente del Arzobispo está inscrita por la UNESCO como Patrimonio Cultural Inmaterial."
     },
     "en": {
      "n": "Decorative ceramics",
      "a": "Pottery clays and glazes",
      "t": "Plates, painted tiles and figures are modelled in clay, decorated with glazes and fired. Ceramics are at once art, craft and industry.",
      "s": "The ceramics of Talavera de la Reina and El Puente del Arzobispo are inscribed by UNESCO as Intangible Cultural Heritage."
     },
     "dib": "<circle cx=\"500\" cy=\"52\" r=\"24\" fill=\"url(#h3por)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><circle cx=\"500\" cy=\"52\" r=\"17\" fill=\"none\" stroke=\"#3f6d8c\" stroke-width=\"2\"/><path d=\"M490 52q10-14 20 0q-10 14-20 0Z\" fill=\"#c9a24b\" opacity=\".85\"/><circle cx=\"500\" cy=\"52\" r=\"3\" fill=\"#3f6d8c\"/><circle cx=\"521.0\" cy=\"52.0\" r=\"1.6\" fill=\"#3f6d8c\"/><circle cx=\"518.2\" cy=\"62.5\" r=\"1.6\" fill=\"#3f6d8c\"/><circle cx=\"510.5\" cy=\"70.2\" r=\"1.6\" fill=\"#3f6d8c\"/><circle cx=\"500.0\" cy=\"73.0\" r=\"1.6\" fill=\"#3f6d8c\"/><circle cx=\"489.5\" cy=\"70.2\" r=\"1.6\" fill=\"#3f6d8c\"/><circle cx=\"481.8\" cy=\"62.5\" r=\"1.6\" fill=\"#3f6d8c\"/><circle cx=\"479.0\" cy=\"52.0\" r=\"1.6\" fill=\"#3f6d8c\"/><circle cx=\"481.8\" cy=\"41.5\" r=\"1.6\" fill=\"#3f6d8c\"/><circle cx=\"489.5\" cy=\"33.8\" r=\"1.6\" fill=\"#3f6d8c\"/><circle cx=\"500.0\" cy=\"31.0\" r=\"1.6\" fill=\"#3f6d8c\"/><circle cx=\"510.5\" cy=\"33.8\" r=\"1.6\" fill=\"#3f6d8c\"/><circle cx=\"518.2\" cy=\"41.5\" r=\"1.6\" fill=\"#3f6d8c\"/><path d=\"M484 40q6-8 14-10\" stroke=\"#fff\" stroke-width=\"2.5\" opacity=\".6\" fill=\"none\"/>"
    },
    {
     "id": "vasija",
     "x": 536,
     "y": 84,
     "lx": 574,
     "ly": 32,
     "m": [
      "illita"
     ],
     "es": {
      "n": "Cazuelas y ollas de barro",
      "a": "Arcilla común o refractaria cocida",
      "t": "El barro cocido reparte el calor de forma uniforme y lo conserva mucho tiempo: por eso se usa desde hace milenios para guisos lentos.",
      "s": "La alfarería tiene más de 15 000 años: es una de las primeras tecnologías de la humanidad."
     },
     "en": {
      "n": "Clay casseroles and pots",
      "a": "Fired common or refractory clay",
      "t": "Fired clay spreads heat evenly and holds it for a long time: that is why it has been used for slow cooking for thousands of years.",
      "s": "Pottery is more than 15,000 years old: it is one of humanity's first technologies."
     },
     "dib": "<path d=\"M562 40q-2-10 4-14h28q6 4 4 14Z\" fill=\"url(#h3barro)\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M560 26h40\" stroke=\"#9c6a44\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M558 30q-5 2-2 6M602 30q5 2 2 6\" stroke=\"#9c6a44\" stroke-width=\"2\" fill=\"none\"/><path d=\"M576 22h8l-1 4h-6z\" fill=\"#8a5a38\"/>"
    },
    {
     "id": "lapiz",
     "x": 652,
     "y": 74,
     "lx": 614,
     "ly": 16,
     "m": [
      "caolinita"
     ],
     "es": {
      "n": "Lápices",
      "a": "Arcilla mezclada con grafito",
      "t": "La mina de un lápiz es grafito mezclado con arcilla y cocido. Cuanta más arcilla, más dura y clara es la mina.",
      "s": "La mezcla de grafito y arcilla la ideó Nicolas-Jacques Conté en Francia en 1795."
     },
     "en": {
      "n": "Pencils",
      "a": "Clay mixed with graphite",
      "t": "Pencil lead is graphite mixed with clay and fired. The more clay, the harder and paler the lead.",
      "s": "The graphite and clay mixture was devised by Nicolas-Jacques Conté in France in 1795."
     },
     "dib": "<path d=\"M606 30L602 6\" stroke=\"#e0a93b\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M602 6l0.5 -4\" stroke=\"#3b3733\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M611 30L611 6\" stroke=\"#5f86a8\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M611 6l0.5 -4\" stroke=\"#3b3733\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M616 30L621 6\" stroke=\"#b84a3a\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M621 6l0.5 -4\" stroke=\"#3b3733\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>"
    },
    {
     "id": "ceras",
     "x": 556,
     "y": 236,
     "lx": 557,
     "ly": 276,
     "m": [
      "caolinita",
      "talco"
     ],
     "es": {
      "n": "Ceras y tizas de colores",
      "a": "Caolín y talco",
      "t": "El caolín y el talco son cargas de las ceras escolares y de muchas tizas de colores: les dan cuerpo, suavidad y un trazo uniforme."
     },
     "en": {
      "n": "Wax crayons and coloured chalks",
      "a": "Kaolin and talc",
      "t": "Kaolin and talc are fillers in school crayons and many coloured chalks: they give them body, smoothness and an even line."
     },
     "dib": "<ellipse cx=\"557\" cy=\"290\" rx=\"18\" ry=\"3\" fill=\"rgba(40,30,20,.22)\" filter=\"url(#h3blur)\"/><ellipse cx=\"557\" cy=\"289.5\" rx=\"14.4\" ry=\"1.2\" fill=\"rgba(40,30,20,.35)\" filter=\"url(#h3blur1)\"/><rect x=\"541\" y=\"272\" width=\"32\" height=\"18\" rx=\"2\" fill=\"#e0a93b\" stroke=\"rgba(45,35,25,.42)\" stroke-width=\".9\" stroke-linejoin=\"round\"/><path d=\"M541 278h32\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><rect x=\"544\" y=\"262\" width=\"4\" height=\"12\" rx=\"1.5\" fill=\"#b84a3a\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><rect x=\"550\" y=\"262\" width=\"4\" height=\"12\" rx=\"1.5\" fill=\"#3f6d8c\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><rect x=\"556\" y=\"262\" width=\"4\" height=\"12\" rx=\"1.5\" fill=\"#6f8f64\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><rect x=\"562\" y=\"262\" width=\"4\" height=\"12\" rx=\"1.5\" fill=\"#8a5aa8\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><rect x=\"568\" y=\"262\" width=\"4\" height=\"12\" rx=\"1.5\" fill=\"#e07b39\" stroke=\"rgba(45,35,25,.35)\" stroke-width=\".6\"/><path d=\"M546 284h22\" stroke=\"#fff\" stroke-width=\"2\"/>"
    }
   ],
   "cifras": [
    {
     "v": "+1200 °C",
     "es": "Temperatura de cocción de la porcelana: el caolín le da blancura y la mullita, resistencia.",
     "en": "Firing temperature of porcelain: kaolin gives it whiteness and mullite, strength.",
     "m": "caolinita"
    },
    {
     "v": "+15 000 años",
     "es": "Antigüedad de la alfarería, una de las primeras tecnologías de la humanidad.",
     "en": "Age of pottery, one of humanity's first technologies.",
     "en_v": "+15,000 years"
    },
    {
     "v": "1712",
     "es": "Año de las cartas de un jesuita desde China que dieron a conocer en Europa el caolín de la porcelana.",
     "en": "Year of the letters from a Jesuit in China that made porcelain kaolin known in Europe."
    },
    {
     "v": "≈ 80 %",
     "es": "Parte del caolín del Reino Unido que se ha destinado a fabricar papel.",
     "en": "Share of the United Kingdom's kaolin that has gone into papermaking."
    },
    {
     "v": "1",
     "es": "Dureza del talco en la escala de Mohs: por eso los polvos cosméticos son tan suaves.",
     "en": "Mohs hardness of talc: that is why cosmetic powders feel so soft.",
     "m": "talco"
    },
    {
     "v": "Varias veces",
     "es": "Su propio peso en agua es lo que puede absorber la bentonita de la arena para gatos, que forma terrones al mojarse.",
     "en": "Its own weight in water is what the bentonite in cat litter can absorb, forming clumps when wet.",
     "m": "montmorillonita",
     "en_v": "Several times"
    }
   ]
  }
 ],
 "dia": [
  {
   "h": "07:00",
   "o": "hogar/porcelana",
   "es": "Te levantas y usas el lavabo: porcelana sanitaria hecha de caolín y arcillas de bola.",
   "en": "You get up and use the washbasin: sanitaryware made from kaolin and ball clays."
  },
  {
   "h": "08:00",
   "o": "energia/fcc",
   "es": "El autobús funciona con un combustible obtenido en la refinería con catalizadores fabricados a partir de caolín.",
   "en": "The bus runs on fuel produced in a refinery with catalysts made from kaolin."
  },
  {
   "h": "08:20",
   "o": "ingenieria/tuneladora",
   "es": "Coges el metro: su túnel se excavó con una tuneladora que sostenía el terreno con lodo de bentonita.",
   "en": "You take the metro: its tunnel was dug by a boring machine that supported the ground with bentonite slurry."
  },
  {
   "h": "09:00",
   "o": "materiales/fibravidrio",
   "es": "Enciendes el ordenador: sus placas de circuito están reforzadas con fibra de vidrio, y el vidrio lleva caolín.",
   "en": "You switch on your computer: its circuit boards are reinforced with glass fibre, and the glass contains kaolin."
  },
  {
   "h": "12:00",
   "o": "materiales/aisladores",
   "es": "La electricidad llega por líneas sujetas con aisladores de porcelana.",
   "en": "Electricity arrives through lines held by porcelain insulators."
  },
  {
   "h": "14:00",
   "o": "hogar/aceite",
   "es": "Comes: el aceite de girasol se refinó con arcillas y el vino se clarificó con bentonita.",
   "en": "Lunch: the sunflower oil was refined with clays and the wine was clarified with bentonite."
  },
  {
   "h": "19:00",
   "o": "materiales/barrera",
   "es": "Juegas al tenis con pelotas cuyo núcleo está recubierto de nanoarcilla para que no pierdan presión.",
   "en": "You play tennis with balls whose core is coated with nanoclay so they keep their pressure."
  },
  {
   "h": "22:00",
   "o": "ciencia/marte",
   "es": "Ves en las noticias que un vehículo en Marte ha analizado arcillas formadas en un antiguo lago.",
   "en": "You see on the news that a rover on Mars has analysed clays formed in an ancient lake."
  }
 ],
 "porArcilla": [
  {
   "m": "caolinita",
   "es": {
    "n": "Caolín (caolinita)",
    "u": "Papel, porcelana, sanitarios y baldosas, pinturas, cargas para caucho y plásticos, fibra de vidrio, refractarios, catalizadores de refinería y de coche, aisladores eléctricos, apósitos hemostáticos y cosmética."
   },
   "en": {
    "n": "Kaolin (kaolinite)",
    "u": "Paper, porcelain, sanitaryware and tiles, paints, fillers for rubber and plastics, glass fibre, refractories, refinery and car catalysts, electrical insulators, haemostatic dressings and cosmetics."
   }
  },
  {
   "m": "montmorillonita",
   "es": {
    "n": "Bentonita (montmorillonita)",
    "u": "Arena para gatos, lodos de perforación, moldes de fundición, peletización del hierro, sellado de vertederos y residuos radiactivos, túneles y pantallas, piensos, nanocompuestos, clarificado del vino y fármacos."
   },
   "en": {
    "n": "Bentonite (montmorillonite)",
    "u": "Cat litter, drilling muds, foundry moulds, iron ore pelletising, sealing landfills and radioactive waste, tunnels and diaphragm walls, animal feed, nanocomposites, wine clarification and medicines."
   }
  },
  {
   "m": "sepiolita",
   "es": {
    "n": "Sepiolita",
    "u": "Absorbentes industriales y de derrames, arena para gatos, piensos, fitosanitarios de liberación controlada, pinturas y espuma de mar."
   },
   "en": {
    "n": "Sepiolite",
    "u": "Industrial and spill absorbents, cat litter, animal feed, controlled-release agrochemicals, paints and meerschaum."
   }
  },
  {
   "m": "palygorskita",
   "es": {
    "n": "Palygorskita",
    "u": "Absorbentes, antidiarreicos, espesantes, refinado de aceites y el azul maya, uno de los primeros nanocompuestos de la historia."
   },
   "en": {
    "n": "Palygorskite",
    "u": "Absorbents, antidiarrhoeals, thickeners, oil refining and Maya blue, one of the earliest nanocomposites in history."
   }
  },
  {
   "m": "illita",
   "es": {
    "n": "Arcillas comunes (illita)",
    "u": "Ladrillos, tejas y baldosas, cemento; las rocas arcillosas sellan los almacenes de CO₂ y registran el clima del pasado."
   },
   "en": {
    "n": "Common clays (illite)",
    "u": "Bricks, roof and floor tiles, cement; clay-rich rocks seal CO₂ stores and record past climate."
   }
  },
  {
   "m": "talco",
   "es": {
    "n": "Talco",
    "u": "Catalizadores de coche (cordierita), plásticos técnicos, papel, pinturas, cosmética y comprimidos."
   },
   "en": {
    "n": "Talc",
    "u": "Car catalytic converters (cordierite), engineering plastics, paper, paints, cosmetics and tablets."
   }
  },
  {
   "m": "vermiculita",
   "es": {
    "n": "Vermiculita",
    "u": "Aislamiento térmico y protección contra el fuego, y sustratos para cultivo."
   },
   "en": {
    "n": "Vermiculite",
    "u": "Thermal insulation and fire protection, and growing media."
   }
  },
  {
   "m": "hectorita",
   "es": {
    "n": "Hectorita",
    "u": "Biotintas para impresión 3D de tejidos (laponita), espesantes y cosmética; algunas arcillas con litio son fuente de este metal."
   },
   "en": {
    "n": "Hectorite",
    "u": "Bioinks for 3D tissue printing (Laponite), thickeners and cosmetics; some lithium-bearing clays are a source of this metal."
   }
  },
  {
   "m": "halloysita",
   "es": {
    "n": "Halloysita",
    "u": "Nanotubos para liberar fármacos y reforzar materiales, y porcelana fina."
   },
   "en": {
    "n": "Halloysite",
    "u": "Nanotubes for drug release and reinforcing materials, and fine porcelain."
   }
  }
 ]
};

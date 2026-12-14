/* «Las arcillas en tu día a día»: escenas con objetos numerados, cifras, un día con arcillas y usos de cada arcilla.
   Cada escena: foto (imagen en 2-ACTUALIZABLE/laminas/), fw/fh (su tamaño en píxeles) y rejilla (true si es una cuadrícula de viñetas).
   Cada objeto: id, f [x, y del número, x, y del punto al que señala; en píxeles de la foto], fr [x, y, ancho, alto de su viñeta, en las cuadrículas], es/en {n: objeto, a: qué arcilla, t: para qué y por qué, s: ¿sabías que…? (opcional)},
   apl (id de la aplicación en datos.js, para el enlace «Saber más») y m (fichas de minerales).
   Contenido basado en obras de referencia (Murray, 2007; Bergaya y Lagaly, 2013), revisiones en Applied Clay Science y Clay Minerals, artículos científicos y patentes. Todo dato nuevo debe tener respaldo bibliográfico. */
window.COTIDIANAS={
 "escenas": [
  {
   "id": "energia",
   "es": "Energía",
   "en": "Energy",
   "icono": "<path d=\"M14 58L22 10h4l8 48\"/><path d=\"M16 44h16M18 30h12M20 18h8\"/><path d=\"M40 58V34h16v24M44 34v-8h8v8\"/>",
   "foto": "2-ACTUALIZABLE/laminas/energia.jpg",
   "fw": 1344,
   "fh": 756,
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
   ],
   "items": [
    {
     "id": "sondeo",
     "f": [
      100,
      150,
      182,
      200
     ],
     "apl": "perforacion",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Lodos de perforación",
      "a": "Bentonita",
      "t": "En los sondeos de petróleo, gas, agua o geotermia se bombea un lodo de bentonita por el interior de la tubería. Enfría la broca, sube los detritos a la superficie, equilibra la presión del terreno y forma en la pared del pozo una película fina que evita pérdidas de fluido. El dibujo muestra la torre de perforación y el pozo.",
      "s": "El lodo es tixotrópico: si se detiene el bombeo, se convierte en gel y mantiene los detritos en suspensión en lugar de dejarlos caer al fondo."
     },
     "en": {
      "n": "Drilling muds",
      "a": "Bentonite",
      "t": "In oil, gas, water and geothermal wells a bentonite mud is pumped down the drill pipe. It cools the bit, carries the cuttings to the surface, balances the formation pressure and forms a thin cake on the borehole wall that prevents fluid loss. The drawing shows the drilling rig and the well.",
      "s": "The mud is thixotropic: if pumping stops it turns into a gel and keeps the cuttings suspended instead of letting them fall to the bottom."
     }
    },
    {
     "id": "cementacion",
     "f": [
      90,
      440,
      182,
      480
     ],
     "apl": "perforacion",
     "m": [
      "montmorillonita",
      "palygorskita"
     ],
     "es": {
      "n": "Cementación de pozos",
      "a": "Bentonita y palygorskita",
      "t": "Cuando se termina un tramo de pozo, se baja una tubería de acero y se rellena con cemento el hueco entre la tubería y la roca. La bentonita aligera esa lechada de cemento y evita que pierda agua antes de fraguar. Así el pozo queda sellado y los acuíferos que atraviesa no se mezclan con el gas o el petróleo. La lupa muestra el pozo cortado: la tubería, el anillo de cemento y la roca."
     },
     "en": {
      "n": "Well cementing",
      "a": "Bentonite and palygorskite",
      "t": "When a section of a well is finished, steel casing is lowered and the gap between casing and rock is filled with cement. Bentonite lightens that cement slurry and stops it losing water before it sets. The well is thus sealed and the aquifers it crosses do not mix with the gas or oil. The magnifier shows the well in cross-section: casing, cement ring and rock."
     }
    },
    {
     "id": "aceites",
     "f": [
      330,
      190,
      350,
      290
     ],
     "apl": "absorbentes",
     "m": [
      "montmorillonita",
      "palygorskita"
     ],
     "es": {
      "n": "Regeneración de aceites usados",
      "a": "Arcillas activadas (bentonita, palygorskita)",
      "t": "El aceite de motor usado se puede volver a refinar en lugar de quemarlo. En la última etapa se trata con arcillas activadas, que retienen los compuestos que lo oscurecen y lo degradan, y se obtiene de nuevo aceite base para lubricantes. El aceite usado se recoge en bidones como los del dibujo."
     },
     "en": {
      "n": "Re-refining used oils",
      "a": "Activated clays (bentonite, palygorskite)",
      "t": "Used engine oil can be re-refined instead of burned. In the final stage it is treated with activated clays, which retain the compounds that darken and degrade it, giving base oil for lubricants once again. Used oil is collected in drums like those in the drawing."
     }
    },
    {
     "id": "fcc",
     "f": [
      400,
      80,
      450,
      190
     ],
     "apl": "catalisis",
     "m": [
      "caolinita"
     ],
     "es": {
      "n": "Catalizadores de refinería",
      "a": "Caolín calcinado (metacaolín) transformado en zeolita",
      "t": "El craqueo catalítico rompe las moléculas pesadas del petróleo para obtener gasolina y otros combustibles. Una parte importante de sus catalizadores se fabrica con microesferas de caolín calcinado, dentro de las cuales se hace crecer zeolita Y, el componente activo. En la lupa se ven las microesferas de catalizador.",
      "s": "Estas microesferas, de unas decenas de micras, circulan como un fluido entre el reactor y el regenerador miles de veces."
     },
     "en": {
      "n": "Refinery catalysts",
      "a": "Calcined kaolin (metakaolin) converted into zeolite",
      "t": "Catalytic cracking breaks heavy petroleum molecules to obtain petrol and other fuels. A large share of its catalysts is made from calcined kaolin microspheres inside which zeolite Y, the active component, is grown. The magnifier shows the catalyst microspheres.",
      "s": "These microspheres, a few tens of microns across, circulate like a fluid between the reactor and the regenerator thousands of times."
     }
    },
    {
     "id": "proppant",
     "f": [
      560,
      700,
      600,
      620
     ],
     "m": [
      "caolinita"
     ],
     "es": {
      "n": "Fracturación: agentes de sostén",
      "a": "Caolín (esferas cerámicas)",
      "t": "En los pozos horizontales de gas y petróleo se abren fisuras en la roca inyectando agua a presión. Para que no se cierren, se rellenan con esferas cerámicas muy duras, del tamaño de un grano de arena, fabricadas con caolín o bauxita calcinados. Por los huecos entre las esferas fluye el gas o el petróleo. Las bolitas de la lupa son esas esferas cerámicas."
     },
     "en": {
      "n": "Fracking: proppants",
      "a": "Kaolin (ceramic beads)",
      "t": "In horizontal gas and oil wells, fissures are opened in the rock by injecting water under pressure. To stop them closing, they are filled with very hard ceramic beads, the size of a sand grain, made from calcined kaolin or bauxite. Gas or oil flows through the gaps between the beads. The beads in the magnifier are those ceramic spheres."
     }
    },
    {
     "id": "cables",
     "f": [
      780,
      210,
      800,
      312
     ],
     "apl": "cargas",
     "m": [
      "caolinita"
     ],
     "es": {
      "n": "Aislamiento de cables eléctricos",
      "a": "Caolín calcinado",
      "t": "Las cubiertas de PVC de los cables eléctricos llevan caolín calcinado como carga. Mejora la resistencia eléctrica del aislante, lo hace más duradero y abarata el material. La lupa muestra un cable cortado."
     },
     "en": {
      "n": "Electrical cable insulation",
      "a": "Calcined kaolin",
      "t": "The PVC sheaths of electrical cables contain calcined kaolin as a filler. It improves the electrical resistance of the insulation, makes it more durable and lowers the cost of the material. The magnifier shows a cable in cross-section."
     }
    },
    {
     "id": "sello",
     "f": [
      780,
      440,
      850,
      530
     ],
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
     }
    },
    {
     "id": "sellado",
     "f": [
      1080,
      450,
      1008,
      420
     ],
     "apl": "perforacion",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Sellado de pozos abandonados",
      "a": "Bentonita",
      "t": "Cuando un pozo deja de usarse, se rellena con tapones de cemento y de bentonita. La bentonita, en forma de pastillas o granulado, se hincha al mojarse y cierra el pozo de forma hermética, de modo que no comunique acuíferos ni deje escapar gas a la superficie. En el dibujo se ven los tapones alternos de cemento y bentonita."
     },
     "en": {
      "n": "Plugging abandoned wells",
      "a": "Bentonite",
      "t": "When a well is no longer used, it is filled with plugs of cement and bentonite. The bentonite, as pellets or granules, swells when wet and seals the well tightly, so that it does not connect aquifers or let gas escape to the surface. The drawing shows the alternating cement and bentonite plugs."
     }
    },
    {
     "id": "litio",
     "f": [
      1100,
      240,
      1190,
      355
     ],
     "apl": "litio",
     "m": [
      "hectorita",
      "illita"
     ],
     "es": {
      "n": "Baterías de litio",
      "a": "Arcillas con litio (esmectitas e illitas)",
      "t": "Algunos depósitos de arcilla de origen volcánico concentran litio. Se investigan y desarrollan como nueva fuente de este metal, imprescindible para las baterías de móviles y coches eléctricos. Estas arcillas se extraen en minas a cielo abierto, como la del dibujo.",
      "s": "Uno de los mayores recursos de litio de Estados Unidos, en Nevada, está en arcillas depositadas dentro de una antigua caldera volcánica."
     },
     "en": {
      "n": "Lithium batteries",
      "a": "Lithium-bearing clays (smectites and illites)",
      "t": "Some clay deposits of volcanic origin concentrate lithium. They are being investigated and developed as a new source of this metal, which is essential for phone and electric-car batteries. These clays are dug from open-pit mines, like the one in the drawing.",
      "s": "One of the largest lithium resources in the United States, in Nevada, lies in clays deposited inside an ancient volcanic caldera."
     }
    },
    {
     "id": "tierrasraras",
     "f": [
      1150,
      60,
      1238,
      128
     ],
     "m": [
      "caolinita"
     ],
     "es": {
      "n": "Imanes de aerogeneradores y coches eléctricos",
      "a": "Arcillas de adsorción iónica (caolinita y halloysita)",
      "t": "Los imanes más potentes, los de los generadores eólicos y los motores de los coches eléctricos, llevan neodimio y tierras raras pesadas como el disprosio. Estas últimas proceden sobre todo de arcillas formadas por meteorización de granitos en el sur de China, en las que las tierras raras están adsorbidas en la superficie de la caolinita y la halloysita y se extraen lavándolas con una disolución salina."
     },
     "en": {
      "n": "Wind-turbine and electric-car magnets",
      "a": "Ion-adsorption clays (kaolinite and halloysite)",
      "t": "The strongest magnets, used in wind-turbine generators and electric-car motors, contain neodymium and heavy rare earths such as dysprosium. The latter come mainly from clays formed by weathering of granites in southern China, where the rare earths are adsorbed on the surface of kaolinite and halloysite and are extracted by washing with a salt solution."
     }
    }
   ]
  },
  {
   "id": "industria",
   "es": "Industria",
   "en": "Industry",
   "icono": "<path d=\"M6 56V30l12 8V30l12 8V30l12 8V14h12v42z\"/><path d=\"M14 48h6M28 48h6M42 48h6\"/>",
   "foto": "2-ACTUALIZABLE/laminas/industria.jpg",
   "fw": 1152,
   "fh": 864,
   "rejilla": true,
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
   ],
   "items": [
    {
     "id": "fundicion",
     "f": [
      54,
      54,
      54,
      54
     ],
     "fr": [
      10,
      10,
      276,
      275
     ],
     "apl": "fundicion",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Moldes de fundición",
      "a": "Bentonita",
      "t": "La mayoría de las piezas de hierro y acero, como los bloques de motor, se cuelan en moldes de arena aglomerada con bentonita (arena verde). La arcilla recubre los granos y los une; el molde aguanta el metal fundido y después se deshace para sacar la pieza. La arena se recicla. En la lupa se ven los granos de arena recubiertos de arcilla.",
      "s": "Una arena de moldeo lleva en torno al 8–10 % de bentonita."
     },
     "en": {
      "n": "Foundry moulds",
      "a": "Bentonite",
      "t": "Most iron and steel castings, such as engine blocks, are poured into moulds of sand bonded with bentonite (green sand). The clay coats the grains and binds them; the mould withstands the molten metal and then breaks up to release the casting. The sand is recycled. The magnifier shows the sand grains coated with clay.",
      "s": "A moulding sand contains about 8–10 % bentonite."
     }
    },
    {
     "id": "pelets",
     "f": [
      339,
      54,
      339,
      54
     ],
     "fr": [
      295,
      10,
      276,
      275
     ],
     "apl": "pelets",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Peletización del mineral de hierro",
      "a": "Bentonita",
      "t": "El mineral de hierro molido se convierte en bolitas (pélets) para alimentar los altos hornos. Un poco de bentonita, en torno al 0,5–1 %, hace de aglomerante: da resistencia a los pélets húmedos para que no se rompan antes de cocerse. Los pélets se forman haciéndolos rodar en un plato giratorio como el del dibujo.",
      "s": "Es uno de los usos industriales de la bentonita que más toneladas consume en el mundo."
     },
     "en": {
      "n": "Iron ore pelletising",
      "a": "Bentonite",
      "t": "Ground iron ore is made into small balls (pellets) to feed blast furnaces. A little bentonite, about 0.5–1 %, acts as a binder: it gives the wet pellets strength so they do not break before firing. The pellets are formed by rolling them in a rotating dish like the one in the drawing.",
      "s": "It is one of the industrial uses of bentonite that consumes the most tonnes worldwide."
     }
    },
    {
     "id": "refractarios",
     "f": [
      625,
      54,
      625,
      54
     ],
     "fr": [
      581,
      10,
      276,
      275
     ],
     "apl": "refractarios",
     "m": [
      "caolinita"
     ],
     "es": {
      "n": "Refractarios para hornos",
      "a": "Caolín y arcillas refractarias (chamota)",
      "t": "Los hornos de la siderurgia, el vidrio y el cemento se revisten de ladrillos refractarios que aguantan temperaturas de más de 1400 °C sin fundirse ni deformarse. Muchos se fabrican con caolín y arcillas refractarias ricas en alúmina, cocidas previamente (chamota). El dibujo muestra un horno revestido de ladrillos refractarios.",
      "s": "Al cocerse, la caolinita forma mullita, un mineral muy resistente al calor y a los cambios bruscos de temperatura."
     },
     "en": {
      "n": "Furnace refractories",
      "a": "Kaolin and fireclays (chamotte)",
      "t": "Furnaces for steel, glass and cement are lined with refractory bricks that withstand temperatures above 1400 °C without melting or deforming. Many are made from kaolin and alumina-rich fireclays, pre-fired (chamotte). The drawing shows a kiln lined with refractory bricks.",
      "s": "On firing, kaolinite forms mullite, a mineral highly resistant to heat and thermal shock."
     }
    },
    {
     "id": "pinturas",
     "f": [
      910,
      54,
      910,
      54
     ],
     "fr": [
      866,
      10,
      276,
      275
     ],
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
      "t": "Las pinturas al agua llevan una proporción importante de caolín: aporta blancura y opacidad y permite usar menos pigmento de titanio, que es más caro. Las arcillas fibrosas y las bentonitas modificadas forman una red que espesa la pintura para que no gotee y evitan que los pigmentos se depositen en el fondo del bote. La lupa muestra la red de partículas que espesa la pintura.",
      "s": "El caolín calcinado actúa como «extensor»: las burbujas de aire entre sus partículas dispersan la luz y aumentan el poder cubriente."
     },
     "en": {
      "n": "Paints",
      "a": "Kaolin, palygorskite, sepiolite and bentonite",
      "t": "Water-based paints contain a large share of kaolin: it adds whiteness and opacity and allows less of the more expensive titanium pigment to be used. Fibrous clays and modified bentonites form a network that thickens the paint so it does not drip and stops pigments settling at the bottom of the tin. The magnifier shows the network of particles that thickens the paint.",
      "s": "Calcined kaolin acts as an \"extender\": the air voids between its particles scatter light and increase hiding power."
     }
    },
    {
     "id": "cargas",
     "f": [
      54,
      339,
      54,
      339
     ],
     "fr": [
      10,
      295,
      276,
      275
     ],
     "apl": "cargas",
     "m": [
      "caolinita",
      "talco"
     ],
     "es": {
      "n": "Cargas para caucho y plásticos",
      "a": "Caolín y talco",
      "t": "El caolín refuerza el caucho de suelas, juntas, mangueras y cubiertas de cables, y el caolín calcinado mejora el aislamiento eléctrico de los cables de PVC. El talco se añade al polipropileno de los parachoques y salpicaderos de los coches para hacerlos más rígidos y estables. En el dibujo, una manguera y un parachoques; la lupa muestra las láminas dentro del plástico.",
      "s": "Las partículas laminares se orientan durante el moldeo y refuerzan la pieza en la dirección del flujo."
     },
     "en": {
      "n": "Fillers for rubber and plastics",
      "a": "Kaolin and talc",
      "t": "Kaolin reinforces the rubber in soles, seals, hoses and cable sheaths, and calcined kaolin improves the electrical insulation of PVC cables. Talc is added to the polypropylene of car bumpers and dashboards to make them stiffer and more stable. The drawing shows a hose and a bumper; the magnifier shows the platelets inside the plastic.",
      "s": "The platy particles align during moulding and reinforce the part in the flow direction."
     }
    },
    {
     "id": "papel",
     "f": [
      339,
      339,
      339,
      339
     ],
     "fr": [
      295,
      295,
      276,
      275
     ],
     "apl": "papel",
     "m": [
      "caolinita",
      "talco"
     ],
     "es": {
      "n": "Papel",
      "a": "Caolín y talco",
      "t": "El caolín y el talco rellenan los huecos entre las fibras de celulosa: el papel resulta más blanco, opaco y liso, y se imprime mejor. Además, en el estucado de revistas y cartones de envases, una capa de caolín da el acabado brillante. Una tonelada de papel de revista puede llevar más de 300 kg de caolín. La lupa muestra las fibras del papel con las partículas de caolín entre ellas."
     },
     "en": {
      "n": "Paper",
      "a": "Kaolin and talc",
      "t": "Kaolin and talc fill the gaps between the cellulose fibres: the paper is whiter, more opaque and smoother, and prints better. In the coating of magazines and packaging board, a layer of kaolin gives the glossy finish. A tonne of magazine paper can contain more than 300 kg of kaolin. The magnifier shows the paper fibres with kaolin particles between them."
     }
    },
    {
     "id": "crisoles",
     "f": [
      625,
      339,
      625,
      339
     ],
     "fr": [
      581,
      295,
      276,
      275
     ],
     "apl": "refractarios",
     "m": [
      "caolinita"
     ],
     "es": {
      "n": "Crisoles de fundición",
      "a": "Arcilla refractaria y grafito",
      "t": "Los crisoles son los recipientes en los que se funden metales como el bronce, el aluminio o el oro. Se fabrican con arcilla refractaria mezclada con grafito, que aguantan más de 1500 °C, no reaccionan con el metal y resisten los cambios bruscos de temperatura."
     },
     "en": {
      "n": "Melting crucibles",
      "a": "Fireclay and graphite",
      "t": "Crucibles are the vessels in which metals such as bronze, aluminium or gold are melted. They are made from fireclay mixed with graphite, which withstand more than 1,500 °C, do not react with the metal and resist sudden changes in temperature."
     }
    },
    {
     "id": "anticorrosion",
     "f": [
      910,
      339,
      910,
      339
     ],
     "fr": [
      866,
      295,
      276,
      275
     ],
     "apl": "nanocompuestos",
     "m": [
      "halloysita"
     ],
     "es": {
      "n": "Recubrimientos anticorrosión inteligentes",
      "a": "Halloysita",
      "t": "Se desarrollan pinturas para acero con nanotubos de halloysita cargados de inhibidor de corrosión. Si el recubrimiento se raya, el inhibidor sale de los tubos justo en la grieta y frena la oxidación del metal: es un recubrimiento que se «autorrepara». El dibujo muestra una chapa pintada con una raya.",
      "s": "El hueco interior de estos nanotubos mide unos 15 nanómetros."
     },
     "en": {
      "n": "Smart anti-corrosion coatings",
      "a": "Halloysite",
      "t": "Paints for steel are being developed with halloysite nanotubes loaded with corrosion inhibitor. If the coating is scratched, the inhibitor leaves the tubes right at the crack and slows the rusting of the metal: a \"self-healing\" coating. The drawing shows a painted steel plate with a scratch.",
      "s": "The inner cavity of these nanotubes is about 15 nanometres across."
     }
    },
    {
     "id": "adhesivos",
     "f": [
      54,
      623,
      54,
      623
     ],
     "fr": [
      10,
      579,
      276,
      275
     ],
     "apl": "cargas",
     "m": [
      "caolinita",
      "montmorillonita",
      "hectorita"
     ],
     "es": {
      "n": "Adhesivos y selladores",
      "a": "Caolín y organoarcillas",
      "t": "En siliconas, masillas y colas, el caolín actúa como carga que da cuerpo y abarata el producto. Las arcillas modificadas con compuestos orgánicos (organoarcillas) lo hacen tixotrópico: fluye al apretar el cartucho pero, una vez aplicado, no se descuelga. En el dibujo, una pistola de silicona sellando unas baldosas."
     },
     "en": {
      "n": "Adhesives and sealants",
      "a": "Kaolin and organoclays",
      "t": "In silicones, mastics and glues, kaolin acts as a filler that gives body and lowers cost. Clays modified with organic compounds (organoclays) make the product thixotropic: it flows when the cartridge is squeezed but, once applied, it does not sag. The drawing shows a silicone gun sealing some tiles."
     }
    },
    {
     "id": "electrodos",
     "f": [
      339,
      623,
      339,
      623
     ],
     "fr": [
      295,
      579,
      276,
      275
     ],
     "m": [
      "caolinita",
      "montmorillonita"
     ],
     "es": {
      "n": "Electrodos de soldadura",
      "a": "Caolín y bentonita",
      "t": "Las varillas que se usan para soldar con arco eléctrico llevan un revestimiento que se funde con el metal. El caolín y la bentonita aglomeran ese revestimiento y forman la escoria que protege la soldadura del aire mientras se enfría. El dibujo muestra un electrodo soldando dos chapas."
     },
     "en": {
      "n": "Welding electrodes",
      "a": "Kaolin and bentonite",
      "t": "The rods used for electric-arc welding have a coating that melts with the metal. Kaolin and bentonite bind that coating and form the slag that protects the weld from the air while it cools. The drawing shows an electrode welding two plates."
     }
    },
    {
     "id": "esmalte",
     "f": [
      625,
      623,
      625,
      623
     ],
     "fr": [
      581,
      579,
      276,
      275
     ],
     "m": [
      "caolinita",
      "illita"
     ],
     "es": {
      "n": "Esmalte vitrificado",
      "a": "Arcillas plásticas",
      "t": "Bañeras de hierro, hornos, cocinas, ollas y señales de tráfico se recubren con un esmalte de vidrio que se funde sobre el metal a unos 800 °C. Antes de cocerlo, una pequeña cantidad de arcilla mantiene en suspensión el polvo de vidrio para que se aplique en una capa uniforme. Una bañera como la del dibujo es un ejemplo de esmalte vitrificado."
     },
     "en": {
      "n": "Vitreous enamel",
      "a": "Plastic clays",
      "t": "Cast-iron bathtubs, ovens, cookers, pans and road signs are coated with a glass enamel that is fused onto the metal at about 800 °C. Before firing, a small amount of clay keeps the glass powder in suspension so that it goes on in an even layer. A bathtub like the one in the drawing is an example of vitreous enamel."
     }
    },
    {
     "id": "zeolitas",
     "f": [
      910,
      623,
      910,
      623
     ],
     "fr": [
      866,
      579,
      276,
      275
     ],
     "apl": "catalisis",
     "m": [
      "caolinita"
     ],
     "es": {
      "n": "Zeolitas sintéticas",
      "a": "Caolín (metacaolín)",
      "t": "El caolín calcinado (metacaolín) se transforma, con sosa y calor, en zeolitas: cristales llenos de cavidades del tamaño de una molécula. Se usan para ablandar el agua en los detergentes, como desecantes y como tamices moleculares que separan gases. Las celdas del dibujo representan esas cavidades."
     },
     "en": {
      "n": "Synthetic zeolites",
      "a": "Kaolin (metakaolin)",
      "t": "Calcined kaolin (metakaolin) is converted, with caustic soda and heat, into zeolites: crystals full of molecule-sized cavities. They are used to soften water in detergents, as desiccants and as molecular sieves that separate gases. The cells in the drawing represent those cavities."
     }
    }
   ]
  },
  {
   "id": "materiales",
   "es": "Materiales avanzados",
   "en": "Advanced materials",
   "icono": "<circle cx=\"22\" cy=\"22\" r=\"14\"/><path d=\"M14 18h16M12 24h14M16 30h12\"/><path d=\"M38 40l10-6 10 6v12l-10 6-10-6z\"/>",
   "foto": "2-ACTUALIZABLE/laminas/materiales.jpg",
   "fw": 1152,
   "fh": 864,
   "rejilla": true,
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
   ],
   "items": [
    {
     "id": "nanocompuesto",
     "f": [
      64,
      64,
      64,
      64
     ],
     "fr": [
      20,
      20,
      265,
      263
     ],
     "apl": "nanocompuestos",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Nanocompuestos polímero-arcilla",
      "a": "Montmorillonita modificada (organoarcilla)",
      "t": "Si las láminas de arcilla, de solo un nanómetro de espesor, se separan y se reparten dentro de un plástico, unos pocos gramos por cada cien bastan para hacerlo más rígido, más resistente al calor y menos permeable a los gases. Se usan, por ejemplo, en piezas de plástico de los coches, como la de la lupa.",
      "s": "Una de las primeras piezas de nanocompuesto de arcilla, una cubierta de nailon del motor, se instaló en un coche japonés a comienzos de los años noventa."
     },
     "en": {
      "n": "Polymer-clay nanocomposites",
      "a": "Modified montmorillonite (organoclay)",
      "t": "If clay layers, just one nanometre thick, are separated and spread through a plastic, a few per cent is enough to make it stiffer, more heat-resistant and less permeable to gases. They are used, for example, in plastic car parts, like the one in the magnifier.",
      "s": "One of the first clay nanocomposite parts, a nylon engine cover, was fitted to a Japanese car in the early 1990s."
     }
    },
    {
     "id": "fibravidrio",
     "f": [
      346,
      64,
      346,
      64
     ],
     "fr": [
      302,
      20,
      265,
      263
     ],
     "apl": "ceramica",
     "m": [
      "caolinita"
     ],
     "es": {
      "n": "Fibra de vidrio: palas eólicas y placas de circuito",
      "a": "Caolín",
      "t": "El caolín es uno de los ingredientes principales del vidrio tipo E, porque aporta sílice y alúmina. Con sus fibras se refuerzan las palas de los aerogeneradores, las placas de circuito impreso de los aparatos electrónicos, piezas de coche y materiales de construcción. El dibujo muestra un aerogenerador y una placa de circuito.",
      "s": "Una placa de circuito impreso es, en esencia, tejido de fibra de vidrio impregnado de resina."
     },
     "en": {
      "n": "Glass fibre: wind blades and circuit boards",
      "a": "Kaolin",
      "t": "Kaolin is one of the main ingredients of E-glass, because it provides silica and alumina. Its fibres reinforce wind-turbine blades, printed circuit boards in electronic devices, car parts and building materials. The drawing shows a wind turbine and a circuit board.",
      "s": "A printed circuit board is, essentially, glass-fibre fabric impregnated with resin."
     }
    },
    {
     "id": "aerogeles",
     "f": [
      629,
      64,
      629,
      64
     ],
     "fr": [
      585,
      20,
      265,
      263
     ],
     "apl": "aislamiento",
     "m": [
      "montmorillonita",
      "hectorita"
     ],
     "es": {
      "n": "Aerogeles de arcilla",
      "a": "Bentonita y hectorita",
      "t": "Si se congela una suspensión de arcilla y polímero y se seca al vacío, queda una espuma con más de un 95 % de aire: un aerogel. Es ultraligero, aísla muy bien del calor y del fuego y absorbe aceites derramados. Se investiga para aislar edificios y para envases. Aísla tanto que una flor puesta encima, como en el dibujo, no se quema aunque debajo haya una llama."
     },
     "en": {
      "n": "Clay aerogels",
      "a": "Bentonite and hectorite",
      "t": "If a suspension of clay and polymer is frozen and dried under vacuum, a foam that is over 95 % air remains: an aerogel. It is ultralight, insulates very well against heat and fire, and absorbs spilt oils. It is being studied for insulating buildings and for packaging. It insulates so well that a flower placed on top, as in the drawing, does not burn even with a flame underneath."
     }
    },
    {
     "id": "bionano",
     "f": [
      911,
      64,
      911,
      64
     ],
     "fr": [
      867,
      20,
      265,
      263
     ],
     "apl": "nanocompuestos",
     "m": [
      "sepiolita",
      "montmorillonita"
     ],
     "es": {
      "n": "Bioplásticos reforzados",
      "a": "Sepiolita y montmorillonita",
      "t": "Los plásticos hechos con almidón, quitosano, gelatina u otros polímeros naturales son biodegradables, pero blandos y sensibles a la humedad. Unas pocas láminas o fibras de arcilla los hacen más resistentes y menos permeables. Se llaman bionanocompuestos y se investiga en España desde hace décadas. Con ellos pueden fabricarse botellas y bolsas como las del dibujo."
     },
     "en": {
      "n": "Reinforced bioplastics",
      "a": "Sepiolite and montmorillonite",
      "t": "Plastics made from starch, chitosan, gelatin or other natural polymers are biodegradable but soft and sensitive to moisture. A few clay platelets or fibres make them stronger and less permeable. They are called bionanocomposites and have been studied in Spain for decades. They can be used to make bottles and bags like those in the drawing."
     }
    },
    {
     "id": "cordierita",
     "f": [
      64,
      344,
      64,
      344
     ],
     "fr": [
      20,
      300,
      265,
      264
     ],
     "apl": "ceramica",
     "m": [
      "caolinita",
      "talco"
     ],
     "es": {
      "n": "Catalizador del coche",
      "a": "Caolín y talco (cordierita)",
      "t": "El interior del catalizador es un panal cerámico de cordierita, que se fabrica cociendo caolín, talco y alúmina. Resiste los cambios bruscos de temperatura del tubo de escape y sirve de soporte a los metales que eliminan los gases contaminantes. El cilindro del dibujo es ese panal cerámico.",
      "s": "Cada catalizador tiene miles de canales finísimos para que los gases toquen la mayor superficie posible."
     },
     "en": {
      "n": "Car catalytic converter",
      "a": "Kaolin and talc (cordierite)",
      "t": "Inside the converter is a ceramic honeycomb of cordierite, made by firing kaolin, talc and alumina. It withstands the sudden temperature changes of the exhaust and carries the metals that remove polluting gases. The cylinder in the drawing is that ceramic honeycomb.",
      "s": "Each converter has thousands of very fine channels so that the gases touch as much surface as possible."
     }
    },
    {
     "id": "aisladores",
     "f": [
      346,
      344,
      346,
      344
     ],
     "fr": [
      302,
      300,
      265,
      264
     ],
     "apl": "ceramica",
     "m": [
      "caolinita",
      "illita"
     ],
     "es": {
      "n": "Aisladores de alta tensión",
      "a": "Caolín y arcillas plásticas (ball clays) (porcelana eléctrica)",
      "t": "Los aisladores que sujetan los cables de las líneas eléctricas son de porcelana: caolín, arcillas plásticas, feldespato y alúmina cocidos a alta temperatura. El resultado no conduce la electricidad, resiste esfuerzos mecánicos y aguanta la intemperie durante décadas.",
      "s": "La forma de disco con faldones alarga el camino que tendría que recorrer una descarga por la superficie mojada."
     },
     "en": {
      "n": "High-voltage insulators",
      "a": "Kaolin and ball clays (electrical porcelain)",
      "t": "The insulators that hold power-line cables are made of porcelain: kaolin, plastic clays, feldspar and alumina fired at high temperature. The result does not conduct electricity, withstands mechanical loads and lasts outdoors for decades.",
      "s": "The disc shape with skirts lengthens the path a discharge would have to travel over the wet surface."
     }
    },
    {
     "id": "ignifugo",
     "f": [
      629,
      344,
      629,
      344
     ],
     "fr": [
      585,
      300,
      265,
      264
     ],
     "apl": "fuego",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Cables y plásticos ignífugos",
      "a": "Organoarcillas",
      "t": "Al arder un plástico con arcilla, las láminas forman en la superficie una costra carbonizada que frena la salida de gases combustibles y la entrada de calor. Se usan en cubiertas de cables eléctricos y otros plásticos técnicos para retrasar la propagación del fuego. El dibujo muestra un cable cortado y un bloque de plástico con la costra formada al arder.",
      "s": "Combinadas con otros retardantes, permiten reducir la cantidad de aditivos halogenados."
     },
     "en": {
      "n": "Fire-retardant cables and plastics",
      "a": "Organoclays",
      "t": "When a plastic containing clay burns, the layers form a charred crust on the surface that slows the escape of flammable gases and the entry of heat. They are used in electrical cable sheaths and other engineering plastics to delay the spread of fire. The drawing shows a cut cable and a block of plastic with the crust formed as it burns.",
      "s": "Combined with other retardants, they help reduce the amount of halogenated additives."
     }
    },
    {
     "id": "envases",
     "f": [
      911,
      344,
      911,
      344
     ],
     "fr": [
      867,
      300,
      265,
      264
     ],
     "apl": "nanocompuestos",
     "m": [
      "montmorillonita",
      "sepiolita"
     ],
     "es": {
      "n": "Envases activos",
      "a": "Esmectitas y sepiolita",
      "t": "Algunas láminas de envase llevan arcillas que absorben el etileno, el gas que madura las frutas, o que liberan poco a poco aceites esenciales antimicrobianos. Así frutas, verduras y otros alimentos se conservan más tiempo. En el dibujo, una lámina con arcilla cubre la fruta."
     },
     "en": {
      "n": "Active packaging",
      "a": "Smectites and sepiolite",
      "t": "Some packaging films contain clays that absorb ethylene, the gas that ripens fruit, or that slowly release antimicrobial essential oils. Fruit, vegetables and other foods thus keep for longer. In the drawing, a clay-containing film covers the fruit."
     }
    },
    {
     "id": "barrera",
     "f": [
      64,
      625,
      64,
      625
     ],
     "fr": [
      20,
      581,
      265,
      263
     ],
     "apl": "nanocompuestos",
     "m": [],
     "es": {
      "n": "Barreras contra los gases",
      "a": "Nanoláminas de arcilla en un recubrimiento",
      "t": "Las láminas de arcilla, alineadas en una película, obligan a las moléculas de gas a dar un largo rodeo (camino tortuoso). Así se fabrican envases que conservan mejor los alimentos y recubrimientos que retienen el aire. En el dibujo, el camino rojo es el rodeo del gas, y a la izquierda una pelota de tenis cortada.",
      "s": "Una pelota de tenis con el núcleo recubierto de nanoarcilla mantiene su presión y su bote durante más tiempo que una pelota normal."
     },
     "en": {
      "n": "Gas barriers",
      "a": "Clay nanoplatelets in a coating",
      "t": "Clay platelets aligned in a film force gas molecules to take a long detour (tortuous path). This is how packaging that keeps food fresher and coatings that hold air are made. In the drawing, the red path is the gas's detour, and on the left is a cut-open tennis ball.",
      "s": "A tennis ball whose core is coated with nanoclay keeps its pressure and bounce for longer than a standard ball."
     }
    },
    {
     "id": "esteatita",
     "f": [
      346,
      625,
      346,
      625
     ],
     "fr": [
      302,
      581,
      265,
      263
     ],
     "apl": "ceramica",
     "m": [
      "talco"
     ],
     "es": {
      "n": "Cerámica de esteatita",
      "a": "Talco",
      "t": "La esteatita es una cerámica fabricada sobre todo con talco. Aísla muy bien la electricidad y aguanta el calor, por eso se usa en portalámparas, fusibles, soportes de resistencias de hornos y estufas y en componentes electrónicos. En el dibujo, un portalámparas con su bombilla y un fusible."
     },
     "en": {
      "n": "Steatite ceramics",
      "a": "Talc",
      "t": "Steatite is a ceramic made mainly from talc. It is an excellent electrical insulator and withstands heat, so it is used in lamp holders, fuses, supports for oven and heater elements, and electronic components. The drawing shows a lamp holder with its bulb and a fuse."
     }
    },
    {
     "id": "diamante",
     "f": [
      629,
      625,
      629,
      625
     ],
     "fr": [
      585,
      581,
      265,
      263
     ],
     "m": [
      "pirofilita"
     ],
     "es": {
      "n": "Diamante sintético",
      "a": "Pirofilita",
      "t": "El diamante para discos de corte, brocas y abrasivos se fabrica con grafito a más de 50 000 atmósferas y 1500 °C. La muestra va dentro de un cubo de pirofilita, una arcilla blanda que transmite la presión de los yunques de la prensa, sella la cámara y aísla del calor. El dibujo muestra el cubo de pirofilita entre los cuatro yunques."
     },
     "en": {
      "n": "Synthetic diamond",
      "a": "Pyrophyllite",
      "t": "Diamond for cutting discs, drill bits and abrasives is made from graphite at over 50,000 atmospheres and 1,500 °C. The sample sits inside a cube of pyrophyllite, a soft clay that transmits the pressure of the press anvils, seals the chamber and insulates against heat. The drawing shows the pyrophyllite cube between the four anvils."
     }
    },
    {
     "id": "sensores",
     "f": [
      911,
      625,
      911,
      625
     ],
     "fr": [
      867,
      581,
      265,
      263
     ],
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Sensores con arcilla",
      "a": "Montmorillonita y otras arcillas",
      "t": "Electrodos recubiertos de una fina capa de arcilla retienen selectivamente contaminantes, metales o biomoléculas, y permiten detectarlos en muy poca cantidad. Es un campo de investigación activo, también en España. En el dibujo, una gota de muestra sobre la tira y el aparato que mide."
     },
     "en": {
      "n": "Clay-based sensors",
      "a": "Montmorillonite and other clays",
      "t": "Electrodes coated with a thin clay layer selectively retain pollutants, metals or biomolecules, allowing them to be detected in very small amounts. It is an active research field, including in Spain. The drawing shows a drop of sample on the strip and the meter."
     }
    }
   ]
  },
  {
   "id": "salud",
   "es": "Biomedicina y salud",
   "en": "Biomedicine and health",
   "icono": "<path d=\"M10 40l20-20a8 8 0 0 1 12 12L22 52a8 8 0 0 1-12-12z\"/><path d=\"M20 30l12 12\"/><circle cx=\"48\" cy=\"16\" r=\"3\"/><circle cx=\"54\" cy=\"26\" r=\"2\"/>",
   "foto": "2-ACTUALIZABLE/laminas/salud.jpg",
   "fw": 1152,
   "fh": 864,
   "rejilla": true,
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
   ],
   "items": [
    {
     "id": "hemostatico",
     "f": [
      71,
      71,
      71,
      71
     ],
     "fr": [
      27,
      27,
      261,
      258
     ],
     "apl": "biomedicina",
     "m": [
      "caolinita"
     ],
     "es": {
      "n": "Apósitos hemostáticos",
      "a": "Caolín",
      "t": "Algunas gasas para hemorragias graves están impregnadas de caolín. Al contacto con la sangre, la arcilla activa el factor XII, la proteína que pone en marcha la coagulación, y el coágulo se forma mucho antes. En la lupa se ven los glóbulos rojos atrapados.",
      "s": "Son el apósito de referencia en la atención a heridos de las fuerzas armadas de Estados Unidos."
     },
     "en": {
      "n": "Haemostatic dressings",
      "a": "Kaolin",
      "t": "Some gauzes for severe bleeding are impregnated with kaolin. On contact with blood the clay activates factor XII, the protein that starts coagulation, and a clot forms much sooner. The magnifier shows trapped red blood cells.",
      "s": "They are the reference dressing for treating casualties in the US armed forces."
     }
    },
    {
     "id": "biotinta",
     "f": [
      351,
      71,
      351,
      71
     ],
     "fr": [
      307,
      27,
      260,
      258
     ],
     "apl": "biomedicina",
     "m": [
      "hectorita",
      "halloysita"
     ],
     "es": {
      "n": "Biotintas para impresión 3D de tejidos",
      "a": "Laponita (hectorita sintética), montmorillonita y halloysita",
      "t": "En la bioimpresión 3D se depositan capa a capa hidrogeles con células para fabricar andamios de tejido. Las nanoarcillas hacen que la tinta fluya al salir de la boquilla y conserve después su forma, la refuerzan y, en el caso del hueso, favorecen su formación. El dibujo muestra la boquilla de la impresora depositando la tinta.",
      "s": "La laponita forma en agua una estructura en «castillo de naipes» que le da su comportamiento de gel."
     },
     "en": {
      "n": "Bioinks for 3D tissue printing",
      "a": "Laponite (synthetic hectorite), montmorillonite and halloysite",
      "t": "In 3D bioprinting, cell-laden hydrogels are deposited layer by layer to build tissue scaffolds. Nanoclays make the ink flow out of the nozzle and then keep its shape, reinforce it and, for bone, help it to form. The drawing shows the printer nozzle laying down the ink.",
      "s": "In water, Laponite forms a \"house of cards\" structure that gives it its gel behaviour."
     }
    },
    {
     "id": "halloysita",
     "f": [
      629,
      71,
      629,
      71
     ],
     "fr": [
      585,
      27,
      260,
      258
     ],
     "apl": "biomedicina",
     "m": [
      "halloysita"
     ],
     "es": {
      "n": "Nanotubos para liberar fármacos",
      "a": "Halloysita",
      "t": "La halloysita es una arcilla que se enrolla formando nanotubos huecos. Su interior puede cargarse con fármacos, antisépticos o anticorrosivos que salen poco a poco por los extremos, lo que permite dosis más prolongadas y localizadas. En el dibujo, los puntos rojos son el fármaco dentro de los tubos.",
      "s": "Su cavidad interior mide unos 15 nanómetros, unas cinco mil veces menos que el grosor de un cabello."
     },
     "en": {
      "n": "Nanotubes for drug release",
      "a": "Halloysite",
      "t": "Halloysite is a clay that rolls up into hollow nanotubes. Its interior can be loaded with drugs, antiseptics or anticorrosives that leave slowly through the ends, allowing longer and more localised doses. In the drawing, the red dots are the drug inside the tubes.",
      "s": "Its inner cavity is about 15 nanometres across, some five thousand times less than the thickness of a hair."
     }
    },
    {
     "id": "dermatologicos",
     "f": [
      908,
      71,
      908,
      71
     ],
     "fr": [
      864,
      27,
      262,
      258
     ],
     "apl": "farmacia",
     "m": [
      "caolinita",
      "montmorillonita"
     ],
     "es": {
      "n": "Protectores de la piel",
      "a": "Caolín, bentonita y talco",
      "t": "Muchas pastas, polvos y cremas para pieles irritadas, rozaduras o la zona del pañal llevan caolín, bentonita o talco. Absorben la humedad y la grasa, forman una capa que protege la piel y la calman."
     },
     "en": {
      "n": "Skin protectants",
      "a": "Kaolin, bentonite and talc",
      "t": "Many pastes, powders and creams for irritated skin, chafing or the nappy area contain kaolin, bentonite or talc. They absorb moisture and grease, form a protective layer on the skin and soothe it."
     }
    },
    {
     "id": "excipientes",
     "f": [
      71,
      347,
      71,
      347
     ],
     "fr": [
      27,
      303,
      261,
      259
     ],
     "apl": "farmacia",
     "m": [
      "talco",
      "caolinita",
      "montmorillonita"
     ],
     "es": {
      "n": "Excipientes, cremas y geles",
      "a": "Talco, caolín, bentonita y hectorita",
      "t": "Muchos comprimidos llevan minerales que ayudan a fabricarlos: el talco hace que el polvo fluya y no se pegue a las máquinas, y algunas arcillas sirven de relleno o ayudan a que la pastilla se deshaga. En agua, las esmectitas forman redes que espesan cremas, geles y suspensiones. La lupa muestra el interior de un comprimido.",
      "s": "Las arcillas también se estudian para liberar fármacos poco a poco, guardándolos entre sus láminas."
     },
     "en": {
      "n": "Excipients, creams and gels",
      "a": "Talc, kaolin, bentonite and hectorite",
      "t": "Many tablets contain minerals that help to make them: talc makes the powder flow and stops it sticking to the machines, and some clays act as fillers or help the tablet break up. In water, smectites form networks that thicken creams, gels and suspensions. The magnifier shows the inside of a tablet.",
      "s": "Clays are also studied for releasing drugs slowly by storing them between their layers."
     }
    },
    {
     "id": "peloide",
     "f": [
      351,
      347,
      351,
      347
     ],
     "fr": [
      307,
      303,
      260,
      259
     ],
     "apl": "peloides",
     "m": [
      "montmorillonita",
      "illita"
     ],
     "es": {
      "n": "Barros terapéuticos (peloides)",
      "a": "Arcillas mezcladas con agua mineromedicinal y maduradas",
      "t": "En los balnearios se aplican barros calientes sobre la piel. Las arcillas retienen bien el calor y lo ceden poco a poco, lo que ayuda a relajar músculos y articulaciones. Su preparación y control son objeto de investigación científica. El dibujo muestra un baño de barro caliente.",
      "s": "Los barros pueden «madurar» durante meses en contacto con el agua del manantial antes de usarse."
     },
     "en": {
      "n": "Therapeutic muds (peloids)",
      "a": "Clays mixed with mineral spring water and matured",
      "t": "In spas, warm muds are applied to the skin. Clays hold heat well and release it slowly, which helps to relax muscles and joints. Their preparation and quality control are the subject of scientific research. The drawing shows a hot mud bath.",
      "s": "Muds may \"mature\" for months in contact with the spring water before use."
     }
    },
    {
     "id": "antidiarreico",
     "f": [
      629,
      347,
      629,
      347
     ],
     "fr": [
      585,
      303,
      260,
      259
     ],
     "apl": "farmacia",
     "m": [
      "montmorillonita",
      "palygorskita",
      "caolinita"
     ],
     "es": {
      "n": "Antidiarreicos",
      "a": "Esmectita (diosmectita), palygorskita y caolín",
      "t": "Estas arcillas recubren la mucosa intestinal y retienen en su superficie agua, toxinas y algunos microorganismos. Por eso forman parte de medicamentos contra la diarrea que se toman en polvo disuelto en agua. El dibujo muestra la pared del intestino recubierta de arcilla, con los microorganismos (puntos verdes).",
      "s": "El uso medicinal de las arcillas es muy antiguo: ya lo recogen textos de Mesopotamia, Egipto y la Grecia clásica."
     },
     "en": {
      "n": "Antidiarrhoeals",
      "a": "Smectite (diosmectite), palygorskite and kaolin",
      "t": "These clays coat the intestinal lining and hold water, toxins and some microorganisms on their surface. That is why they are found in antidiarrhoeal medicines taken as a powder dissolved in water. The drawing shows the intestinal wall coated with clay, with microorganisms (green dots).",
      "s": "The medicinal use of clays is very old: it already appears in texts from Mesopotamia, Egypt and classical Greece."
     }
    },
    {
     "id": "intoxicaciones",
     "f": [
      908,
      347,
      908,
      347
     ],
     "fr": [
      864,
      303,
      262,
      259
     ],
     "apl": "farmacia",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Tratamiento de intoxicaciones",
      "a": "Bentonita y tierra de batán (fuller's earth)",
      "t": "Tomadas por boca, la bentonita y la tierra de batán (fuller's earth) adsorben en el estómago e intestino algunos tóxicos y evitan que pasen a la sangre. Se han usado, por ejemplo, frente a la intoxicación por el herbicida paraquat. En los animales se usan para retener micotoxinas del pienso. En el dibujo, la arcilla retiene los tóxicos (puntos rojos) en el estómago."
     },
     "en": {
      "n": "Treating poisoning",
      "a": "Bentonite and fuller's earth",
      "t": "Taken by mouth, bentonite and fuller's earth adsorb certain poisons in the stomach and intestine and stop them reaching the blood. They have been used, for example, against poisoning by the herbicide paraquat. In animals they are used to retain mycotoxins from feed. In the drawing, the clay holds the poisons (red dots) in the stomach."
     }
    },
    {
     "id": "antibacterianas",
     "f": [
      71,
      624,
      71,
      624
     ],
     "fr": [
      27,
      580,
      261,
      258
     ],
     "apl": "biomedicina",
     "m": [
      "montmorillonita",
      "caolinita"
     ],
     "es": {
      "n": "Apósitos antibacterianos",
      "a": "Montmorillonita y caolinita",
      "t": "Las arcillas pueden cargarse con plata, cobre, zinc o antisépticos que se liberan poco a poco. Se investiga su uso en apósitos, recubrimientos de material sanitario y envases para frenar el crecimiento de bacterias. En el dibujo, una tirita con partículas de plata."
     },
     "en": {
      "n": "Antibacterial dressings",
      "a": "Montmorillonite and kaolinite",
      "t": "Clays can be loaded with silver, copper, zinc or antiseptics that are released slowly. Their use in dressings, coatings for medical equipment and packaging to curb bacterial growth is being researched. The drawing shows a plaster with silver particles."
     }
    },
    {
     "id": "coagulacion",
     "f": [
      351,
      624,
      351,
      624
     ],
     "fr": [
      307,
      580,
      260,
      258
     ],
     "apl": "biomedicina",
     "m": [
      "caolinita"
     ],
     "es": {
      "n": "Análisis de coagulación",
      "a": "Caolín",
      "t": "En los hospitales se mide cuánto tarda en coagular la sangre para vigilar tratamientos anticoagulantes o antes de una operación. En una de las pruebas más comunes, el tiempo de tromboplastina parcial activada (TTPa), se añade caolín como activador: su superficie pone en marcha la coagulación. El dibujo muestra tubos de sangre y el aparato que mide el tiempo de coagulación."
     },
     "en": {
      "n": "Clotting tests",
      "a": "Kaolin",
      "t": "Hospitals measure how long blood takes to clot to monitor anticoagulant treatment or before surgery. In one of the most common tests, the activated partial thromboplastin time (aPTT), kaolin is added as an activator: its surface sets off clotting. The drawing shows blood tubes and the instrument that measures clotting time."
     }
    },
    {
     "id": "rhassoul",
     "f": [
      629,
      624,
      629,
      624
     ],
     "fr": [
      585,
      580,
      260,
      258
     ],
     "apl": "farmacia",
     "m": [
      "estevensita"
     ],
     "es": {
      "n": "Rhassoul",
      "a": "Estevensita (arcilla magnésica)",
      "t": "El rhassoul o ghassoul es una arcilla del Atlas medio de Marruecos, rica en estevensita, que se usa desde hace siglos en los baños tradicionales para lavar el cabello y la piel sin jabón. Hoy se vende en todo el mundo como cosmético natural. Se prepara con agua en cuencos como el del dibujo."
     },
     "en": {
      "n": "Rhassoul",
      "a": "Stevensite (magnesium clay)",
      "t": "Rhassoul or ghassoul is a clay from Morocco's Middle Atlas, rich in stevensite, used for centuries in traditional baths to wash hair and skin without soap. It is now sold worldwide as a natural cosmetic. It is prepared with water in bowls like the one in the drawing."
     }
    },
    {
     "id": "champus",
     "f": [
      908,
      624,
      908,
      624
     ],
     "fr": [
      864,
      580,
      262,
      258
     ],
     "apl": "farmacia",
     "m": [
      "montmorillonita",
      "hectorita",
      "caolinita"
     ],
     "es": {
      "n": "Champús, cremas y lociones",
      "a": "Hectorita, bentonita y caolín",
      "t": "Pequeñas cantidades de hectorita o bentonita espesan champús, geles, cremas y protectores solares, mantienen mezclados el agua y el aceite y evitan que los pigmentos se depositen. El caolín da un tacto suave y mate."
     },
     "en": {
      "n": "Shampoos, creams and lotions",
      "a": "Hectorite, bentonite and kaolin",
      "t": "Small amounts of hectorite or bentonite thicken shampoos, gels, creams and sunscreens, keep water and oil mixed and stop pigments settling. Kaolin gives a soft, matt feel."
     }
    }
   ]
  },
  {
   "id": "ambiente",
   "es": "Medio ambiente",
   "en": "Environment",
   "icono": "<path d=\"M4 26q14-6 28 0t28 0\"/><path d=\"M4 26v30h56V26\"/><path d=\"M32 26v16\"/><rect x=\"27\" y=\"42\" width=\"10\" height=\"10\" rx=\"2\"/>",
   "foto": "2-ACTUALIZABLE/laminas/ambiente.jpg",
   "fw": 1344,
   "fh": 756,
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
   ],
   "items": [
    {
     "id": "piensos",
     "f": [
      70,
      130,
      130,
      275
     ],
     "apl": "pienso",
     "m": [
      "montmorillonita",
      "sepiolita"
     ],
     "es": {
      "n": "Piensos para ganadería",
      "a": "Bentonita y sepiolita",
      "t": "Se añaden en pequeñas cantidades a los piensos para que los gránulos no se deshagan y porque retienen micotoxinas, sustancias tóxicas producidas por hongos en los cereales, lo que mejora la salud de los animales. Los piensos se guardan en silos como el del dibujo.",
      "s": "La bentonita y la sepiolita están autorizadas como aditivos para piensos en la Unión Europea."
     },
     "en": {
      "n": "Animal feed",
      "a": "Bentonite and sepiolite",
      "t": "They are added in small amounts to feed so that the pellets do not crumble and because they bind mycotoxins, toxic substances produced by moulds in cereals, which improves animal health. Feed is stored in silos like the one in the drawing.",
      "s": "Bentonite and sepiolite are authorised as feed additives in the European Union."
     }
    },
    {
     "id": "vertedero",
     "f": [
      200,
      530,
      260,
      380
     ],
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
     }
    },
    {
     "id": "escombrera",
     "f": [
      470,
      120,
      485,
      210
     ],
     "apl": "barreras",
     "m": [
      "illita",
      "montmorillonita"
     ],
     "es": {
      "n": "Cubiertas de escombreras mineras",
      "a": "Arcillas compactadas (illita, esmectita)",
      "t": "Los residuos de algunas minas contienen sulfuros que, con el aire y la lluvia, generan aguas ácidas cargadas de metales. Una capa de arcilla compactada sobre la escombrera limita la entrada de oxígeno y de agua y evita ese drenaje ácido. Encima se pone tierra vegetal para que crezcan plantas. En la lupa, la franja marrón es la capa de arcilla."
     },
     "en": {
      "n": "Covers for mine waste dumps",
      "a": "Compacted clays (illite, smectite)",
      "t": "The waste from some mines contains sulphides that, with air and rain, generate acidic water laden with metals. A layer of compacted clay over the dump limits the entry of oxygen and water and prevents that acid drainage. Topsoil is placed on top so that plants can grow. In the magnifier, the brown band is the clay layer."
     }
    },
    {
     "id": "derrames",
     "f": [
      560,
      415,
      600,
      330
     ],
     "apl": "absorbentes",
     "m": [
      "sepiolita",
      "palygorskita"
     ],
     "es": {
      "n": "Derrames de aceite y gasóleo",
      "a": "Sepiolita y palygorskita",
      "t": "Los granulados de estas arcillas fibrosas absorben aceites, combustibles y otros líquidos derramados en talleres, carreteras e industrias, y facilitan su recogida. En el dibujo, granulado de arcilla alrededor de un bidón volcado.",
      "s": "Sus partículas en forma de fibra tienen canales internos que actúan como diminutas esponjas."
     },
     "en": {
      "n": "Oil and diesel spills",
      "a": "Sepiolite and palygorskite",
      "t": "Granules of these fibrous clays absorb oils, fuels and other liquids spilled in workshops, on roads and in industry, and make them easy to collect. In the drawing, clay granules around an overturned drum.",
      "s": "Their fibre-shaped particles have internal channels that act as tiny sponges."
     }
    },
    {
     "id": "arenosos",
     "f": [
      650,
      130,
      650,
      240
     ],
     "apl": "agricultura",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Mejora de suelos arenosos",
      "a": "Bentonita y otras arcillas",
      "t": "Un suelo muy arenoso deja escapar el agua y los nutrientes. Si se mezcla con arcilla, las láminas recubren los granos de arena, retienen el agua y los nutrientes junto a las raíces y el suelo se vuelve más fértil. Se usa en agricultura de zonas secas y en campos de golf."
     },
     "en": {
      "n": "Improving sandy soils",
      "a": "Bentonite and other clays",
      "t": "A very sandy soil lets water and nutrients escape. When mixed with clay, the platelets coat the sand grains and hold water and nutrients near the roots, and the soil becomes more fertile. It is used in dryland farming and on golf courses."
     }
    },
    {
     "id": "residuos",
     "f": [
      480,
      660,
      630,
      655
     ],
     "apl": "barreras",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Residuos radiactivos",
      "a": "Bentonita",
      "t": "En los almacenamientos geológicos profundos, los contenedores de residuos de alta actividad se rodean de bentonita compactada. Al hidratarse, sella los huecos, frena el paso del agua y retiene los elementos radiactivos durante miles de años. El dibujo muestra un almacén subterráneo y, en la lupa, un contenedor rodeado de bentonita.",
      "s": "Investigadores españoles, entre ellos socios de la SEA, llevan décadas estudiando el comportamiento de estas barreras de bentonita."
     },
     "en": {
      "n": "Radioactive waste",
      "a": "Bentonite",
      "t": "In deep geological repositories, high-level waste canisters are surrounded by compacted bentonite. As it takes up water it seals the gaps, slows water flow and retains radioactive elements for thousands of years. The drawing shows an underground repository and, in the magnifier, a canister surrounded by bentonite.",
      "s": "Spanish researchers, including SEA members, have studied the behaviour of these bentonite barriers for decades."
     }
    },
    {
     "id": "agua",
     "f": [
      880,
      540,
      830,
      350
     ],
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
     }
    },
    {
     "id": "contaminados",
     "f": [
      880,
      110,
      905,
      262
     ],
     "apl": "barreras",
     "m": [
      "montmorillonita",
      "caolinita"
     ],
     "es": {
      "n": "Estabilización de suelos contaminados",
      "a": "Bentonita y otras arcillas",
      "t": "En suelos contaminados por minería o industria, añadir arcilla inmoviliza metales pesados como el plomo, el cadmio o el zinc: quedan retenidos en las láminas y no pasan al agua ni a las plantas. Es más barato que retirar y tratar todo el suelo. En la lupa, los puntos oscuros son los metales retenidos en la arcilla."
     },
     "en": {
      "n": "Stabilising contaminated soils",
      "a": "Bentonite and other clays",
      "t": "In soils contaminated by mining or industry, adding clay immobilises heavy metals such as lead, cadmium and zinc: they are held on the platelets and do not pass into water or plants. It is cheaper than removing and treating all the soil. In the magnifier, the dark dots are metals held on the clay."
     }
    },
    {
     "id": "cesio",
     "f": [
      1000,
      140,
      932,
      208
     ],
     "apl": "barreras",
     "m": [
      "illita",
      "vermiculita"
     ],
     "es": {
      "n": "Retención del cesio radiactivo",
      "a": "Illita y vermiculita",
      "t": "El cesio radiactivo que se dispersó tras los accidentes de Chernóbil y Fukushima quedó atrapado sobre todo en las capas superiores del suelo. La illita y la vermiculita lo fijan con mucha fuerza en los bordes de sus láminas, de modo que apenas pasa a las plantas ni a las aguas subterráneas. Esto ayuda a planificar la descontaminación. En la lupa, los puntos amarillos son el cesio retenido entre las láminas."
     },
     "en": {
      "n": "Retaining radioactive caesium",
      "a": "Illite and vermiculite",
      "t": "The radioactive caesium dispersed after the Chernobyl and Fukushima accidents was trapped mainly in the upper layers of the soil. Illite and vermiculite bind it very strongly at the edges of their layers, so it hardly passes into plants or groundwater. This helps in planning decontamination. In the magnifier, the yellow dots are caesium held between the layers."
     }
    },
    {
     "id": "abonos",
     "f": [
      1120,
      340,
      1108,
      270
     ],
     "apl": "agricultura",
     "m": [
      "montmorillonita",
      "caolinita"
     ],
     "es": {
      "n": "Abonos de liberación lenta",
      "a": "Bentonita, caolín",
      "t": "Los gránulos de abono se recubren o se mezclan con arcilla para que los nutrientes se disuelvan poco a poco. Así las plantas los aprovechan durante más tiempo y se pierde menos nitrógeno arrastrado por el agua hacia ríos y acuíferos."
     },
     "en": {
      "n": "Slow-release fertilisers",
      "a": "Bentonite, kaolin",
      "t": "Fertiliser granules are coated or mixed with clay so that the nutrients dissolve little by little. Plants can then use them for longer, and less nitrogen is washed away into rivers and aquifers."
     }
    },
    {
     "id": "frutales",
     "f": [
      1170,
      140,
      1170,
      225
     ],
     "apl": "agricultura",
     "m": [
      "caolinita"
     ],
     "es": {
      "n": "Frutales protegidos con caolín",
      "a": "Caolín",
      "t": "Se pulveriza sobre manzanos, perales, olivos o viñas una suspensión de caolín que deja una fina película blanca. Refleja el sol, evita las quemaduras de la fruta en verano y dificulta que los insectos se posen y pongan huevos. Está permitido en agricultura ecológica."
     },
     "en": {
      "n": "Fruit trees protected with kaolin",
      "a": "Kaolin",
      "t": "A kaolin suspension is sprayed onto apple, pear and olive trees or vines, leaving a thin white film. It reflects sunlight, prevents sunburn on fruit in summer and makes it harder for insects to land and lay eggs. It is permitted in organic farming."
     }
    },
    {
     "id": "liberacion",
     "f": [
      1260,
      400,
      1250,
      285
     ],
     "apl": "agricultura",
     "m": [
      "montmorillonita",
      "sepiolita"
     ],
     "es": {
      "n": "Fitosanitarios de liberación controlada",
      "a": "Organoarcillas y arcillas fibrosas",
      "t": "Si un herbicida o un plaguicida se fija en una arcilla modificada, se libera en el suelo poco a poco. Así actúa durante más tiempo, hace falta menos producto y se reduce su arrastre hacia los ríos y las aguas subterráneas. En el dibujo, los gránulos enterrados junto a los cultivos.",
      "s": "Grupos de investigación españoles, con socios de la SEA, han sido pioneros en estas formulaciones."
     },
     "en": {
      "n": "Controlled-release agrochemicals",
      "a": "Organoclays and fibrous clays",
      "t": "If a herbicide or pesticide is bound to a modified clay, it is released into the soil gradually. It works for longer, less product is needed and less of it is washed into rivers and groundwater. In the drawing, the granules buried next to the crops.",
      "s": "Spanish research groups, including SEA members, have pioneered these formulations."
     }
    }
   ]
  },
  {
   "id": "ciencia",
   "es": "Ciencia y espacio",
   "en": "Science and space",
   "icono": "<circle cx=\"28\" cy=\"32\" r=\"16\"/><path d=\"M8 40q20 10 46-8\"/><circle cx=\"52\" cy=\"14\" r=\"4\"/><path d=\"M20 26h4M30 36h6\"/>",
   "foto": "2-ACTUALIZABLE/laminas/ciencia.jpg",
   "fw": 1152,
   "fh": 864,
   "rejilla": true,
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
   ],
   "items": [
    {
     "id": "marte",
     "f": [
      56,
      56,
      56,
      56
     ],
     "fr": [
      12,
      12,
      273,
      272
     ],
     "apl": null,
     "m": [
      "montmorillonita",
      "saponita",
      "nontronita"
     ],
     "es": {
      "n": "Arcillas en Marte",
      "a": "Esmectitas (saponita, nontronita, montmorillonita)",
      "t": "Los vehículos que exploran Marte han encontrado arcillas en antiguos lagos y deltas. Como las arcillas se forman en presencia de agua, demuestran que el planeta fue húmedo y quizá habitable. El laboratorio a bordo del Curiosity identifica los minerales por difracción de rayos X, la misma técnica que puedes probar en esta web. El dibujo muestra un vehículo en Marte y, en el recuadro, una gráfica de difracción.",
      "s": "Las arcillas conservan bien la materia orgánica, por eso son un objetivo prioritario en la búsqueda de rastros de vida."
     },
     "en": {
      "n": "Clays on Mars",
      "a": "Smectites (saponite, nontronite, montmorillonite)",
      "t": "The rovers exploring Mars have found clays in ancient lakes and deltas. Because clays form in the presence of water, they show that the planet was wet and perhaps habitable. The laboratory on board Curiosity identifies minerals by X-ray diffraction, the same technique you can try on this website. The drawing shows a rover on Mars and, in the box, a diffraction graph.",
      "s": "Clays preserve organic matter well, which makes them a priority target in the search for traces of life."
     }
    },
    {
     "id": "ryugu",
     "f": [
      342,
      56,
      342,
      56
     ],
     "fr": [
      298,
      12,
      272,
      272
     ],
     "apl": null,
     "m": [
      "saponita",
      "lizardita"
     ],
     "es": {
      "n": "Arcillas en asteroides",
      "a": "Saponita y serpentina",
      "t": "Las muestras que la sonda japonesa Hayabusa2 trajo del asteroide Ryugu en 2020 están formadas sobre todo por arcillas: una matriz de serpentina y saponita. Se formaron cuando el agua líquida alteró las rocas del asteroide del que procede Ryugu, en los primeros millones de años del sistema solar. Las muestras llegaron a la Tierra en una cápsula como la del dibujo.",
      "s": "Las muestras del asteroide Bennu, traídas por la misión OSIRIS-REx, también son ricas en minerales de la arcilla."
     },
     "en": {
      "n": "Clays in asteroids",
      "a": "Saponite and serpentine",
      "t": "The samples that the Japanese Hayabusa2 probe brought back from asteroid Ryugu in 2020 consist mainly of clays: a matrix of serpentine and saponite. They formed when liquid water altered the rocks of Ryugu's parent asteroid, in the first few million years of the Solar System. The samples reached Earth in a capsule like the one in the drawing.",
      "s": "Samples from asteroid Bennu, brought back by the OSIRIS-REx mission, are also rich in clay minerals."
     }
    },
    {
     "id": "origenvida",
     "f": [
      626,
      56,
      626,
      56
     ],
     "fr": [
      582,
      12,
      272,
      272
     ],
     "apl": "catalisis",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "El origen de la vida",
      "a": "Montmorillonita",
      "t": "En el laboratorio, la montmorillonita cataliza la unión de nucleótidos y forma cadenas de ARN de hasta unos 50 eslabones, algo que en agua sola no ocurre. Por eso las arcillas son candidatas a haber participado en la química que precedió a la vida. Las bolitas de colores del dibujo representan esa cadena sobre las láminas.",
      "s": "La montmorillonita también acelera la formación de vesículas, precursoras de las membranas celulares."
     },
     "en": {
      "n": "The origin of life",
      "a": "Montmorillonite",
      "t": "In the laboratory, montmorillonite catalyses the joining of nucleotides and forms RNA chains of up to about 50 units, something that does not happen in water alone. That is why clays are candidates for a role in the chemistry that preceded life. The coloured beads in the drawing represent that chain on the layers.",
      "s": "Montmorillonite also speeds up the formation of vesicles, precursors of cell membranes."
     }
    },
    {
     "id": "azulmaya",
     "f": [
      911,
      56,
      911,
      56
     ],
     "fr": [
      867,
      12,
      273,
      272
     ],
     "apl": "azulmaya",
     "m": [
      "palygorskita"
     ],
     "es": {
      "n": "Azul maya",
      "a": "Palygorskita con añil",
      "t": "Los mayas calentaban palygorskita con añil y obtenían un azul intenso: las moléculas del colorante quedan protegidas dentro de los canales de la arcilla. Por eso ha resistido siglos de clima tropical en murales y esculturas. En la lupa se ven los canales de la arcilla.",
      "s": "Se considera uno de los primeros nanocompuestos de la historia."
     },
     "en": {
      "n": "Maya blue",
      "a": "Palygorskite with indigo",
      "t": "The Maya heated palygorskite with indigo to obtain an intense blue: the dye molecules are protected inside the clay's channels. That is why it has survived centuries of tropical climate on murals and sculptures. The magnifier shows the clay's channels.",
      "s": "It is considered one of the first nanocomposites in history."
     }
    },
    {
     "id": "paleoclima",
     "f": [
      56,
      341,
      56,
      341
     ],
     "fr": [
      12,
      297,
      273,
      270
     ],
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
      "t": "Qué arcillas se forman depende del clima: la caolinita abunda en climas cálidos y húmedos; la illita y la clorita, en climas fríos o secos. Analizando las arcillas de los sondeos de sedimentos marinos o lacustres capa a capa, se reconstruyen los cambios del clima de millones de años. El dibujo muestra un sondeo de sedimentos y la curva de los cambios del clima.",
      "s": "Por eso la difracción de rayos X de arcillas es una herramienta habitual en paleoclimatología."
     },
     "en": {
      "n": "Archives of past climate",
      "a": "Kaolinite, illite, chlorite and smectites",
      "t": "Which clays form depends on climate: kaolinite is abundant in warm, humid climates; illite and chlorite in cold or dry ones. By analysing the clays in marine or lake sediment cores layer by layer, climate changes over millions of years can be reconstructed. The drawing shows a sediment core and the curve of climate change.",
      "s": "This is why X-ray diffraction of clays is a routine tool in palaeoclimatology."
     }
    },
    {
     "id": "fallas",
     "f": [
      342,
      341,
      342,
      341
     ],
     "fr": [
      298,
      297,
      272,
      270
     ],
     "apl": null,
     "m": [
      "illita"
     ],
     "es": {
      "n": "Datar terremotos antiguos",
      "a": "Illita",
      "t": "Cuando una falla se mueve, en la roca triturada crecen cristales nuevos de illita. Como la illita contiene potasio, su edad puede medirse con los métodos potasio-argón, lo que permite saber cuándo estuvo activa la falla, incluso hace cientos de millones de años. En el dibujo, la franja es la roca triturada de la falla y la lupa muestra la illita.",
      "s": "La difracción de rayos X distingue la illita formada en la falla de la que ya había en la roca."
     },
     "en": {
      "n": "Dating ancient earthquakes",
      "a": "Illite",
      "t": "When a fault moves, new illite crystals grow in the crushed rock. Because illite contains potassium, its age can be measured with potassium-argon methods, revealing when the fault was active, even hundreds of millions of years ago. In the drawing, the band is the crushed fault rock and the magnifier shows the illite.",
      "s": "X-ray diffraction distinguishes the illite formed in the fault from the illite already present in the rock."
     }
    },
    {
     "id": "petroleo",
     "f": [
      626,
      341,
      626,
      341
     ],
     "fr": [
      582,
      297,
      272,
      270
     ],
     "m": [
      "illita",
      "montmorillonita",
      "clorita"
     ],
     "es": {
      "n": "Exploración de petróleo y gas",
      "a": "Esmectita, illita y clorita",
      "t": "Al enterrarse y calentarse, la esmectita de los sedimentos se transforma poco a poco en illita. Midiendo esa transformación y la cristalinidad de la illita en las muestras de sondeo, los geólogos saben qué temperatura máxima alcanzaron las rocas y si pudieron generar petróleo o gas. El dibujo muestra muestras de sondeo, la transformación de esmectita en illita y un termómetro."
     },
     "en": {
      "n": "Oil and gas exploration",
      "a": "Smectite, illite and chlorite",
      "t": "When buried and heated, the smectite in sediments gradually turns into illite. By measuring that transformation and the crystallinity of the illite in borehole samples, geologists know the maximum temperature the rocks reached and whether they could have generated oil or gas. The drawing shows borehole samples, the smectite-to-illite change and a thermometer."
     }
    },
    {
     "id": "arqueometria",
     "f": [
      911,
      341,
      911,
      341
     ],
     "fr": [
      867,
      297,
      273,
      270
     ],
     "apl": "azulmaya",
     "m": [
      "illita",
      "caolinita"
     ],
     "es": {
      "n": "Arqueometría de la cerámica",
      "a": "Illita, caolinita y otras arcillas",
      "t": "Analizando los minerales de una vasija antigua se sabe de qué arcilla se hizo, y por tanto dónde se fabricó, y a qué temperatura se coció, porque cada mineral se transforma a una temperatura distinta. Así se reconstruyen las rutas comerciales del pasado, como el comercio de ánforas de aceite de la Bética con Roma. El dibujo muestra un ánfora y su gráfica de difracción de rayos X."
     },
     "en": {
      "n": "Ceramic archaeometry",
      "a": "Illite, kaolinite and other clays",
      "t": "Analysing the minerals in an ancient vessel reveals which clay it was made from, and therefore where it was produced, and at what temperature it was fired, because each mineral transforms at a different temperature. This is how past trade routes are reconstructed, such as the trade in olive-oil amphorae from Baetica to Rome. The drawing shows an amphora and its X-ray diffraction graph."
     }
    },
    {
     "id": "patrimonio",
     "f": [
      56,
      624,
      56,
      624
     ],
     "fr": [
      12,
      580,
      273,
      272
     ],
     "apl": "azulmaya",
     "m": [
      "sepiolita",
      "montmorillonita"
     ],
     "es": {
      "n": "Restauración de monumentos",
      "a": "Sepiolita y bentonita",
      "t": "Las sales que cristalizan dentro de la piedra la van deshaciendo. Los restauradores aplican sobre el muro un apósito de sepiolita o bentonita con agua: al secarse, la arcilla absorbe la humedad y arrastra las sales fuera de la piedra. Se ha usado en catedrales y monumentos españoles. En el dibujo, el recuadro blanco es el apósito y los puntos blancos, las sales."
     },
     "en": {
      "n": "Monument conservation",
      "a": "Sepiolite and bentonite",
      "t": "Salts crystallising inside stone gradually break it apart. Conservators apply a poultice of sepiolite or bentonite with water to the wall: as it dries, the clay absorbs the moisture and draws the salts out of the stone. It has been used on Spanish cathedrals and monuments. In the drawing, the white patch is the poultice and the white dots are salts."
     }
    },
    {
     "id": "forense",
     "f": [
      342,
      624,
      342,
      624
     ],
     "fr": [
      298,
      580,
      272,
      272
     ],
     "m": [
      "illita",
      "caolinita",
      "montmorillonita"
     ],
     "es": {
      "n": "Geología forense",
      "a": "Mezcla de arcillas del suelo",
      "t": "Cada suelo tiene una mezcla de minerales de la arcilla propia de su lugar. Comparando el barro de un zapato, una rueda o una herramienta con muestras del terreno, la policía científica puede relacionar a una persona o un objeto con el lugar de los hechos."
     },
     "en": {
      "n": "Forensic geology",
      "a": "Soil clay mixture",
      "t": "Each soil has a mixture of clay minerals characteristic of its location. By comparing mud from a shoe, a tyre or a tool with soil samples, forensic scientists can link a person or object to the scene of a crime."
     }
    },
    {
     "id": "nubes",
     "f": [
      626,
      624,
      626,
      624
     ],
     "fr": [
      582,
      580,
      272,
      272
     ],
     "m": [
      "caolinita",
      "illita"
     ],
     "es": {
      "n": "Formación de nubes",
      "a": "Caolinita, illita y otras arcillas del polvo",
      "t": "El viento levanta cada año millones de toneladas de polvo de los desiertos, en gran parte arcilla. En las nubes, esas partículas sirven de núcleo sobre el que se forman cristales de hielo, que dan lugar a la lluvia y la nieve e influyen en el clima."
     },
     "en": {
      "n": "Cloud formation",
      "a": "Kaolinite, illite and other dust clays",
      "t": "Every year the wind lifts millions of tonnes of dust from deserts, much of it clay. In clouds, these particles act as nuclei on which ice crystals form, leading to rain and snow and influencing the climate."
     }
    },
    {
     "id": "referencia",
     "f": [
      911,
      624,
      911,
      624
     ],
     "fr": [
      867,
      580,
      273,
      272
     ],
     "m": [
      "caolinita",
      "montmorillonita",
      "illita"
     ],
     "es": {
      "n": "Arcillas de referencia",
      "a": "Caolinita, montmorillonita e illita patrón",
      "t": "Para que los resultados de laboratorios de todo el mundo sean comparables, se usan arcillas de referencia de composición bien conocida, como la caolinita KGa-1 de Georgia o la montmorillonita SWy-2 de Wyoming, distribuidas por la Clay Minerals Society."
     },
     "en": {
      "n": "Reference clays",
      "a": "Standard kaolinite, montmorillonite and illite",
      "t": "So that results from laboratories worldwide can be compared, reference clays of well-known composition are used, such as kaolinite KGa-1 from Georgia or montmorillonite SWy-2 from Wyoming, distributed by the Clay Minerals Society."
     }
    }
   ]
  },
  {
   "id": "ingenieria",
   "es": "Ingeniería y construcción",
   "en": "Engineering and construction",
   "icono": "<path d=\"M4 30h56\"/><path d=\"M4 30v26h56V30\"/><circle cx=\"40\" cy=\"44\" r=\"9\"/><path d=\"M14 12v18M10 12h8M14 18h-6\"/>",
   "foto": "2-ACTUALIZABLE/laminas/ingenieria.jpg",
   "fw": 1344,
   "fh": 756,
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
   ],
   "items": [
    {
     "id": "ladrillos",
     "f": [
      120,
      180,
      200,
      340
     ],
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
     }
    },
    {
     "id": "aislante",
     "f": [
      240,
      590,
      240,
      520
     ],
     "apl": "aislamiento",
     "m": [
      "illita",
      "vermiculita"
     ],
     "es": {
      "n": "Aislantes ligeros",
      "a": "Arcilla expandida y vermiculita",
      "t": "Algunas arcillas, cocidas muy deprisa, se hinchan por los gases que se liberan dentro y forman bolitas huecas, ligeras y aislantes. Se usan en rellenos, hormigones ligeros, cubiertas y jardineras. La lupa muestra esas bolitas, que se usan en la cubierta del edificio.",
      "s": "Una bolita de arcilla expandida flota en el agua."
     },
     "en": {
      "n": "Lightweight insulation",
      "a": "Expanded clay and vermiculite",
      "t": "Some clays, fired very quickly, swell with the gases released inside and form hollow, light, insulating pellets. They are used for fills, lightweight concrete, roofs and planters. The magnifier shows those beads, used on the building's roof.",
      "s": "A pellet of expanded clay floats on water."
     }
    },
    {
     "id": "adoquines",
     "f": [
      440,
      575,
      450,
      497
     ],
     "apl": "estructural",
     "m": [
      "illita"
     ],
     "es": {
      "n": "Adoquines de klinker",
      "a": "Arcillas comunes cocidas a alta temperatura",
      "t": "El klinker es arcilla cocida por encima de 1100 °C hasta que casi se vitrifica. Resulta muy duro, apenas absorbe agua y resiste el tráfico, las heladas y la sal de deshielo, por eso se usa en aceras, plazas y calles peatonales. En el dibujo, la plaza delante del edificio."
     },
     "en": {
      "n": "Clinker pavers",
      "a": "Common clays fired at high temperature",
      "t": "Clinker is clay fired above 1,100 °C until it is almost vitrified. It is very hard, hardly absorbs water and withstands traffic, frost and de-icing salt, so it is used for pavements, squares and pedestrian streets. In the drawing, the square in front of the building."
     }
    },
    {
     "id": "cemento",
     "f": [
      637,
      650,
      560,
      545
     ],
     "apl": "cemento",
     "m": [
      "caolinita",
      "illita"
     ],
     "es": {
      "n": "Cemento y hormigón",
      "a": "Arcillas (con caliza); arcillas calcinadas",
      "t": "El cemento se fabrica cociendo caliza con arcilla, que aporta el silicio y el aluminio. Hoy se desarrollan cementos que sustituyen parte del clínker por arcilla caolinítica calcinada, con hasta un 40 % menos de emisiones de CO₂. Con cemento y hormigón se levantan edificios como el del dibujo.",
      "s": "La arcilla calcinada se comporta como las cenizas volcánicas que usaban los romanos para su hormigón."
     },
     "en": {
      "n": "Cement and concrete",
      "a": "Clays (with limestone); calcined clays",
      "t": "Cement is made by firing limestone with clay, which provides silicon and aluminium. New cements replace part of the clinker with calcined kaolinitic clay, cutting CO₂ emissions by up to 40 %. Cement and concrete are used to build blocks like the one in the drawing.",
      "s": "Calcined clay behaves like the volcanic ash the Romans used in their concrete."
     }
    },
    {
     "id": "fachada",
     "f": [
      840,
      160,
      760,
      250
     ],
     "apl": "azulejos",
     "m": [
      "caolinita",
      "illita"
     ],
     "es": {
      "n": "Fachadas de gres porcelánico",
      "a": "Caolín, arcillas plásticas y feldespato",
      "t": "El gres porcelánico se cuece a unos 1200 °C y queda casi sin poros: no absorbe agua, aguanta las heladas y no se mancha. Se usa en suelos, encimeras y en fachadas ventiladas, donde las placas se cuelgan de una estructura metálica separada del muro, y la cámara de aire aísla el edificio. En el dibujo, el edificio del fondo tiene una fachada así."
     },
     "en": {
      "n": "Porcelain stoneware façades",
      "a": "Kaolin, plastic clays and feldspar",
      "t": "Porcelain stoneware is fired at about 1,200 °C and ends up almost pore-free: it does not absorb water, withstands frost and does not stain. It is used for floors, worktops and ventilated façades, where the slabs hang from a metal frame set apart from the wall, and the air gap insulates the building. In the drawing, the building in the background has such a façade."
     }
    },
    {
     "id": "pantalla",
     "f": [
      900,
      595,
      846,
      600
     ],
     "apl": "ingenieria",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Pantallas de cimentación",
      "a": "Bentonita",
      "t": "Para construir sótanos y aparcamientos junto a otros edificios se excavan zanjas profundas llenas de lodo de bentonita, que sostiene las paredes mientras se excava. Después el lodo se sustituye por hormigón, de abajo arriba, y queda un muro enterrado. El dibujo muestra la zanja y la máquina que la excava.",
      "s": "El lodo se recicla: se desarena y se vuelve a usar en el siguiente panel."
     },
     "en": {
      "n": "Diaphragm walls",
      "a": "Bentonite",
      "t": "To build basements and car parks next to other buildings, deep trenches are dug and filled with bentonite slurry, which supports the walls during excavation. The slurry is then replaced by concrete from the bottom up, leaving a buried wall. The drawing shows the trench and the machine digging it.",
      "s": "The slurry is recycled: it is desanded and reused in the next panel."
     }
    },
    {
     "id": "presa",
     "f": [
      950,
      235,
      985,
      370
     ],
     "apl": "ingenieria",
     "m": [
      "illita",
      "montmorillonita",
      "caolinita"
     ],
     "es": {
      "n": "Presas con núcleo de arcilla",
      "a": "Arcillas compactadas",
      "t": "Muchas presas de tierra y de escollera tienen en el centro un núcleo de arcilla compactada, casi impermeable, protegido por capas de grava y roca. El núcleo impide que el agua del embalse atraviese la presa. En España hay decenas de presas de este tipo. En la lupa, el núcleo de arcilla aparece en marrón."
     },
     "en": {
      "n": "Dams with a clay core",
      "a": "Compacted clays",
      "t": "Many earth and rockfill dams have at their centre a core of compacted, almost impermeable clay, protected by layers of gravel and rock. The core stops the reservoir water passing through the dam. Spain has dozens of dams of this kind. In the magnifier, the clay core is shown in brown."
     }
    },
    {
     "id": "balsas",
     "f": [
      1090,
      330,
      1040,
      438
     ],
     "apl": "barreras",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Balsas, canales y estanques",
      "a": "Bentonita",
      "t": "Una capa de bentonita compactada o de láminas que la contienen (geocompuestos de bentonita) impermeabiliza el fondo de balsas de riego, canales, depósitos y lagos artificiales: al mojarse se hincha y cierra los poros del terreno. La lupa muestra una balsa impermeabilizada."
     },
     "en": {
      "n": "Ponds, canals and reservoirs",
      "a": "Bentonite",
      "t": "A layer of compacted bentonite, or of sheets containing it (geosynthetic clay liners), waterproofs the bottom of irrigation ponds, canals, tanks and artificial lakes: when wet it swells and closes the pores in the ground. The magnifier shows a lined pond."
     }
    },
    {
     "id": "gres",
     "f": [
      1070,
      470,
      1000,
      535
     ],
     "apl": "estructural",
     "m": [
      "illita"
     ],
     "es": {
      "n": "Tuberías de gres para saneamiento",
      "a": "Arcillas cerámicas vitrificadas",
      "t": "Los tubos de gres se fabrican con arcilla cocida a alta temperatura y vidriada por dentro. Resisten como pocos materiales los ácidos y la abrasión de las aguas residuales, y duran más de cien años. Muchas ciudades europeas aún usan redes de alcantarillado de gres del siglo XIX. En el dibujo, la tubería pasa bajo la calle."
     },
     "en": {
      "n": "Vitrified clay sewer pipes",
      "a": "Vitrified ceramic clays",
      "t": "Vitrified clay pipes are made from clay fired at high temperature and glazed on the inside. Few materials resist acids and sewage abrasion as well, and they last more than a hundred years. Many European cities still use 19th-century vitrified clay sewers. In the drawing, the pipe runs under the street."
     }
    },
    {
     "id": "tuneladora",
     "f": [
      985,
      690,
      1100,
      660
     ],
     "apl": "ingenieria",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Tuneladoras de lodo",
      "a": "Bentonita",
      "t": "Las tuneladoras de escudo de lodo mantienen frente a la rueda de corte una cámara llena de bentonita a presión. El lodo sostiene el frente de excavación en suelos blandos o bajo el nivel freático y transporta el terreno excavado por tubería hasta la superficie. El dibujo muestra una tuneladora excavando bajo la calle.",
      "s": "Así se excavan túneles de metro y ferrocarril bajo ciudades y ríos sin provocar hundimientos."
     },
     "en": {
      "n": "Slurry tunnel boring machines",
      "a": "Bentonite",
      "t": "Slurry-shield tunnel boring machines keep a chamber of pressurised bentonite in front of the cutting wheel. The slurry supports the excavation face in soft ground or below the water table and carries the excavated soil by pipe to the surface. The drawing shows a tunnel boring machine digging under the street.",
      "s": "This is how metro and railway tunnels are dug under cities and rivers without causing subsidence."
     }
    },
    {
     "id": "adobe",
     "f": [
      1200,
      300,
      1195,
      400
     ],
     "apl": "tierra",
     "m": [
      "illita",
      "caolinita"
     ],
     "es": {
      "n": "Construcción con tierra",
      "a": "Arcilla mezclada con arena y paja",
      "t": "El adobe, el tapial y los revocos de barro son arcilla mezclada con arena, grava o paja. La arcilla actúa como aglomerante. Buena parte de la humanidad vive en casas de tierra, que regulan la humedad y la temperatura interior, y hoy vuelven a usarse en arquitectura sostenible. La lupa muestra una casa de adobe."
     },
     "en": {
      "n": "Earth building",
      "a": "Clay mixed with sand and straw",
      "t": "Adobe, rammed earth and earth plasters are clay mixed with sand, gravel or straw. The clay acts as the binder. Much of humanity lives in earth houses, which regulate indoor humidity and temperature, and they are now used again in sustainable architecture. The magnifier shows an adobe house."
     }
    },
    {
     "id": "hdd",
     "f": [
      1290,
      575,
      1180,
      548
     ],
     "apl": "perforacion",
     "m": [
      "montmorillonita"
     ],
     "es": {
      "n": "Perforación horizontal dirigida",
      "a": "Bentonita",
      "t": "Para pasar tuberías y cables bajo carreteras, vías de tren o ríos sin abrir zanjas, se perfora un túnel curvo guiado desde la superficie. Un lodo de bentonita lubrica la perforación, sostiene las paredes y saca los detritos; después se tira de la tubería a través del túnel. La lupa muestra el túnel curvo bajo la superficie."
     },
     "en": {
      "n": "Horizontal directional drilling",
      "a": "Bentonite",
      "t": "To run pipes and cables under roads, railways or rivers without digging trenches, a curved tunnel is drilled and steered from the surface. A bentonite mud lubricates the bore, supports the walls and carries out the cuttings; the pipe is then pulled back through the tunnel. The magnifier shows the curved tunnel beneath the surface."
     }
    }
   ]
  },
  {
   "id": "hogar",
   "es": "En casa",
   "en": "At home",
   "icono": "<path d=\"M8 30L32 10l24 20\"/><path d=\"M14 26v28h36V26\"/><path d=\"M27 54V40h10v14\"/>",
   "foto": "2-ACTUALIZABLE/laminas/hogar.jpg",
   "fw": 1344,
   "fh": 756,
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
   ],
   "items": [
    {
     "id": "porcelana",
     "f": [
      60,
      420,
      200,
      428
     ],
     "apl": "ceramica",
     "m": [
      "caolinita",
      "illita"
     ],
     "es": {
      "n": "Sanitarios y vajilla",
      "a": "Caolín y arcillas plásticas (ball clays), con feldespato y cuarzo",
      "t": "La porcelana sanitaria y la vajilla se moldean con pasta de arcilla y se cuecen por encima de 1200 °C. La arcilla da plasticidad y, al cocerse, forma cristales de mullita que dan resistencia; el caolín aporta la blancura.",
      "s": "La palabra «caolín» viene de Gaoling, la colina china de la que salía la arcilla de la porcelana de Jingdezhen."
     },
     "en": {
      "n": "Sanitaryware and tableware",
      "a": "Kaolin and ball clays, with feldspar and quartz",
      "t": "Sanitaryware and tableware are shaped from clay paste and fired above 1200 °C. Clay gives plasticity and, on firing, forms mullite crystals that add strength; kaolin gives whiteness.",
      "s": "The word \"kaolin\" comes from Gaoling, the Chinese hill that supplied the clay for Jingdezhen porcelain."
     }
    },
    {
     "id": "baldosas",
     "f": [
      500,
      360,
      440,
      440
     ],
     "apl": "azulejos",
     "m": [
      "illita",
      "caolinita"
     ],
     "es": {
      "n": "Baldosas y azulejos",
      "a": "Arcillas illíticas y caoliníticas (ball clays)",
      "t": "Los suelos y revestimientos cerámicos se fabrican prensando polvo de arcilla y cociéndolo hacia 1100–1200 °C, con un esmalte vidriado encima. El gres porcelánico, casi sin poros, resiste heladas, manchas y desgaste.",
      "s": "España es uno de los mayores fabricantes de baldosas cerámicas del mundo; casi toda la producción se concentra en Castellón."
     },
     "en": {
      "n": "Floor and wall tiles",
      "a": "Illitic and kaolinitic clays (ball clays)",
      "t": "Ceramic floor and wall tiles are made by pressing clay powder and firing it at about 1100–1200 °C, with a glassy glaze on top. Porcelain stoneware, almost free of pores, resists frost, stains and wear.",
      "s": "Spain is one of the world's largest makers of ceramic tiles; almost all production is concentrated in Castellón."
     }
    },
    {
     "id": "cosmetica",
     "f": [
      450,
      160,
      450,
      240
     ],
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
     }
    },
    {
     "id": "detergente",
     "f": [
      300,
      540,
      305,
      630
     ],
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
     }
    },
    {
     "id": "arena",
     "f": [
      450,
      560,
      455,
      655
     ],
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
     }
    },
    {
     "id": "maceta",
     "f": [
      720,
      240,
      800,
      268
     ],
     "apl": "estructural",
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
     }
    },
    {
     "id": "botijo",
     "f": [
      990,
      330,
      930,
      385
     ],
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
     }
    },
    {
     "id": "ceramica",
     "f": [
      870,
      60,
      955,
      130
     ],
     "apl": "ceramica",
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
     }
    },
    {
     "id": "vasija",
     "f": [
      1100,
      60,
      1105,
      125
     ],
     "apl": "ceramica",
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
     }
    },
    {
     "id": "vino",
     "f": [
      1040,
      225,
      1085,
      360
     ],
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
     }
    },
    {
     "id": "aceite",
     "f": [
      1170,
      250,
      1215,
      370
     ],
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
     }
    },
    {
     "id": "papel",
     "f": [
      1160,
      560,
      1205,
      458
     ],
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
     }
    },
    {
     "id": "lapiz",
     "f": [
      1285,
      300,
      1290,
      395
     ],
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
     }
    },
    {
     "id": "ceras",
     "f": [
      1290,
      560,
      1300,
      465
     ],
     "apl": "cargas",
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
     }
    }
   ]
  }
 ],
 "dia": [
  {
   "h": "07:00",
   "o": "hogar/porcelana",
   "es": "Te levantas y usas el lavabo: porcelana sanitaria hecha de caolín y arcillas plásticas (ball clays).",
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

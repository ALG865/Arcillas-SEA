# Instrucciones para Claude: actualizar la web de la Sociedad Española de Arcillas (SEA)

Si te han adjuntado `web-SEA-para-Claude.zip`, sigue estas instrucciones aunque no te lo digan: quien te escribe solo te dirá qué quiere cambiar. Lee este documento entero antes de hacer nada.

Quien te escribe no es informático. Necesita que hagas el cambio, que le devuelvas DOS archivos zip (sección 3) y que le digas en dos líneas qué hacer con ellos. No le pidas que edite código ni que ejecute nada.

## 1. Cómo está organizada la web

La web es estática (HTML + JavaScript), en español y en inglés, y está en https://sea-arcillas.es/. No hay base de datos. Tiene tres carpetas:

| Carpeta | Qué contiene | ¿La tocas? |
|---|---|---|
| `1-FIJO/` | El programa (`programa/`: `app.js`, `estilo.css`, tipos de letra, logotipos) y el archivo histórico de PDF (`archivo-historico/`). | **No.** Solo si te lo piden expresamente y el cambio lo exige. |
| `2-ACTUALIZABLE/` | Todo el contenido: textos en `.js`, `imagenes/` (fotos, Junta, SEM/TEM, muestras de mano, microfotografías, logotipos de socios institucionales) y `documentos/` (PDF y Word nuevos). | **Sí.** Aquí van todos tus cambios. |
| `3-AUTOMATICO/` | Publicaciones de los socios y trabajos destacados. Los escribe un programa del servidor cada mes. | **Nunca.** Cualquier cambio se perdería en la siguiente ejecución. |

En la raíz están `index.html`, `sw.js`, `404.html`, `.htaccess` (redirecciones de las direcciones de la web antigua) y otros archivos del servidor: no los toques. Los enlaces a `estilo.css` y a los `.js` en `index.html` llevan `?v=N`, el mismo número que `sea-vN` en `sw.js`: así los navegadores descargan al momento la versión nueva. Solo cambia (los dos a la vez, el mismo número) cuando se modifique el programa (`1-FIJO`).

Carpetas `es/` y `en/` y `sitemap.xml`: una página por sección (por ejemplo `es/mineral/sepiolita/`) con su título, descripción y un extracto del texto, para que los buscadores encuentren cada sección; al abrirla se carga la web completa en esa sección. Se generan solas con `tools/paginas.py` (no van en tu paquete): no las edites. Si añades una sección o cambias mucho un título, avisa de que conviene regenerarlas.

Carga diferida: `cotidianas.js`, `cotidianas-catalogo.js`, `datos-mundo.js`, `datos-mundo-info.js` y el visor 3D no están en `index.html`; `app.js` los pide al abrir la sección que los usa. No los añadas a `index.html`.

## 2. Qué recibes

- `web-SEA-para-Claude.zip`: este documento y todos los archivos de texto de `2-ACTUALIZABLE/` (los `.js` y `lista-imagenes.json`). No lleva imágenes ni PDF, que ya están en el servidor.
- Lo nuevo que haya que poner: un texto, fotos, un PDF, un nombre…

## 3. Qué tienes que devolver SIEMPRE

1. **`SUBIR-AL-SERVIDOR.zip`:** solo los archivos nuevos o modificados, dentro de una carpeta `2-ACTUALIZABLE/` con sus subcarpetas (por ejemplo `2-ACTUALIZABLE/noticias.js`, `2-ACTUALIZABLE/imagenes/fotos/2027-asamblea.webp`, `2-ACTUALIZABLE/documentos/bases-2028.pdf`). Nada más.
2. **`web-SEA-para-Claude.zip` actualizado:** el mismo zip que recibiste, con el mismo nombre y la misma estructura, con tus cambios en los archivos de texto (sin imágenes ni PDF). Es el que se usará la próxima vez.
3. **Un resumen breve:**
   - si algo no lo has podido hacer o te falta un dato, dilo al principio;
   - qué has cambiado, en una o dos frases;
   - «Sube por FTP la carpeta 2-ACTUALIZABLE de SUBIR-AL-SERVIDOR.zip a public_html del servidor, sobrescribiendo»;
   - «Guarda el nuevo web-SEA-para-Claude.zip en lugar del anterior».

## 4. Mapa de archivos de `2-ACTUALIZABLE/`

| Archivo | Contenido |
|---|---|
| `noticias.js` | Noticias, convocatorias y eventos (`window.NOTICIAS`), de más reciente a más antigua. Campos: `tipo` (noticia, convocatoria o evento), `fecha` y `plazo` (AAAA-MM-DD; el plazo solo en convocatorias), `id`, `es:{n,t,l}` y `en:{n,t,l}` (título, texto breve y texto ampliado opcional), `url` (enlace externo), `doc` (documento descargable, `2-ACTUALIZABLE/documentos/archivo.pdf`), `img` (imagen opcional, `2-ACTUALIZABLE/imagenes/fotos/archivo.webp`). |
| `sea.js` | Contenido institucional: Junta Directiva (`junta`), premios (`premios`), distinciones, socios de honor (`honor`), reuniones, presencia internacional. |
| `cotidianas.js` | Página «Las arcillas en tu día a día» (`window.COTIDIANAS`): escenas con objetos numerados (texto en `es`/`en`: `n` objeto, `a` arcilla, `t` explicación, `s` «¿sabías que…?») y sus 6 «cifras que sorprenden» (`cifras`: `v` cifra, `m` mineral opcional, `es`/`en` explicación, `en_v` cifra en inglés si cambia), «Un día con arcillas» y usos de cada arcilla. Cada lámina es una foto (`foto`, en `2-ACTUALIZABLE/laminas/`, de `fw` × `fh` píxeles): las escenas llevan en cada objeto `f` [x, y del número, x, y del punto que señala] y las cuadrículas (`rejilla: true`) además `fr` [x, y, ancho, alto de su viñeta], todo en píxeles de la foto; el número de cada objeto es su orden en `items`. Para cambiar un texto, edita solo `es`/`en`; no toques `foto`, `f`, `fr` ni `icono` salvo que te lo pidan. Si se añade un objeto, hace falta que aparezca en la foto. Todo dato nuevo debe estar respaldado por bibliografía científica. |
| `cotidianas-catalogo.js` | Más aplicaciones de la página «Las arcillas en tu día a día» (`window.COT_CATALOGO`), para el gran público: `sectores` e `items`. Cada aplicación: `s` sector, `m` minerales (ids de ficha), `l` objeto dibujado equivalente (`escena/objeto`) o `null`, y `es`/`en` con `n` nombre y `t` explicación de una frase. Cada sector se muestra en una lámina, en «Otras aplicaciones en este campo»; las que ya están dibujadas en esa lámina no se repiten. Para añadir una, copia otra entrada del mismo sector. Sin publicaciones ni enlaces a la investigación de los socios (eso va en «Aplicaciones»). Solo aplicaciones con respaldo científico, técnico o de patentes; si está en investigación, dilo en el texto. |
| `preguntas.js` | Banco de preguntas del cuestionario «¿Cuánto sabes de arcillas?» (`window.PREGUNTAS`, `es` y `en` en el mismo orden). Cada pregunta: `[pregunta, [correcta, incorrecta, incorrecta, incorrecta], explicación]`; la primera opción es siempre la correcta (la web las baraja). En cada partida salen 10 al azar; el número total se actualiza solo en la portada. Solo datos que estén en la web o bien establecidos. |
| `referencias.js` | Referencias completas de las obras citadas con autor y año (`window.REFERENCIAS`). La web añade sola, al final de cada página técnica, un bloque «Referencias» con las obras citadas en ella; no lo pone en las páginas de divulgación e historia (portada, «Las arcillas en tu día a día», «Historia de su estudio») ni en el glosario, que tiene su propia lista. En las páginas de divulgación no se citan autores y años. Cada entrada: `c` formas de cita tal como aparecen en el texto (p. ej. `"Murray, 2007"`, `"Murray (2007)"`), `t` fragmento del título, `r` referencia completa y `d` DOI (opcional). Si escribes en un texto una cita nueva con autor y año, añade aquí su entrada, comprobando los datos en la fuente original. |
| `produccion-espana.js` | Producción de arcillas en España (`window.PRODUCCION_ES`), en la página de yacimientos: por cada arcilla, `anio`, `total` (t), `serie` nacional (kt), `prov` (provincia o comunidad, toneladas, `true` si es cifra redondeada, nombre en inglés si cambia), `destino` (%), `empresas` y `reservas`. Fuente: Estadística Minera de España y Panorama Minero del IGME. Al actualizar, cambia el año y las cifras con los datos oficiales más recientes y comprueba que la suma de provincias cuadra con el total. Revisa también `planes` (recuadro «Planes y proyectos (año)»): pon el año nuevo y quita o actualiza lo que haya cambiado, con fuente pública. No se actualiza solo: se hace una vez al año, cuando el usuario adjunte la Estadística Minera nueva. |
| `datos-mundo-info.js` | Texto que aparece al pulsar cada yacimiento del mapa mundial (`window.MUNDO_INFO`): por cada id de `datos-mundo.js`, `e` («hoy», «pasado» o «proyecto»), `m` (fichas de minerales) y `es`/`en`. Si se añade un punto al mapa mundial, añade aquí su texto. Si el yacimiento es el origen de una arcilla de referencia de la Clay Minerals Society (SWy, STx, SAz, KGa, IMt, NAu, SapCa, SHCa, PFl) o de la bentonita FEBEX, dilo en el texto. |
| `palmares.js` | Ganadores de cada premio por año (`window.PALMARES`). |
| `fotos.js` | Galería de fotos (`window.FOTOS_SEA`). Campos: `f` (nombre del archivo sin extensión), `g` (reuniones, premios, congresos, icc2017 o historia), `y` (año), `es`, `en` (pies) y `src` (fuente). |
| `juntas.js` | Historia de las Juntas Directivas y presidentes. |
| `sea-textos.js` | Textos largos (historia de la SEA…), semblanzas de socios fallecidos y biografías (`biografias`) de socios vivos destacados, enlazadas desde «Historia de su estudio» (campo `bio` en `evolucion.js`). |
| `centros.js` | «Dónde se investiga»: SOLO centros, nunca nombres de personas. |
| `datos.js`, `datos-interes.js`, `datos-mapa.js`, `datos-mundo.js` | Fichas de minerales, sus imágenes SEM/TEM, muestras de mano, microfotografías y datos de interés. |
| `datos-mapa.js`, `datos-mundo.js` (mapas) | Mapas de España y del mundo. Cada lugar tiene su latitud y longitud (`ll`) y su posición en el dibujo (`xy`), que se calcula a partir de `ll`. Para añadir o mover un punto hay que conocer sus coordenadas reales (centroide del municipio del IGN o del yacimiento) y volver a generar el mapa con `tools/mapa-espana.mjs` o `tools/mundo.mjs` (Node con los paquetes es-atlas, world-atlas, d3-geo, topojson-client y topojson-simplify). No escribas `xy` a mano. En el mapa del mundo, los puntos de Europa y el Mediterráneo se dibujan en el recuadro (`eu: 1`). Si dos puntos quedan a menos de 21 px (España) o 10 px (mundo), los programas los apartan lo justo. Mapa del mundo: los puntos se definen en la lista `P` de `tools/mundo.mjs` como `[id, tipo, longitud, latitud, etiqueta es, etiqueta en]`; la etiqueta empieza por el mineral seguido de «: » (p. ej. «Pirofilita (roseki): Mitsuishi, Okayama (Japón)»), porque el listado de debajo del mapa muestra el mineral cuando no coincide con el del grupo. Tipos y colores: `caolin` (caolín y arcillas plásticas), `bentonita`, `fibrosa` (sepiolita y palygorskita), `halloysita`, `talco` (talco y pirofilita, verde como en el mapa de España) y `otros` (otros filosilicatos: vermiculita, illita, nontronita, saponita, estevensita, hectorita, crisotilo, arcillas con litio). Cada punto nuevo necesita su texto en `datos-mundo-info.js`. Criterio para añadir puntos: solo yacimientos comprobados en fuentes geológicas (USGS, servicios geológicos nacionales, publicaciones científicas); ante la duda, fuera. La línea de fuentes y el número de lugares bajo el mapa se calculan solos. |
| `destacados.js` | Comentarios de los trabajos más citados de cada apartado (ver tarea fija, sección 6). |
| `ajustes-rankings.js` | Correcciones a mano de los rankings automáticos: añadidos (`anadir`, `libros`), vetados (`rechazar`), movidos de apartado (`mover`) u ocultos (`ocultar`). Debe ser JSON válido. |
| `afines.js` | Sociedades afines. |
| `glosario.js`, `evolucion.js`, `tecnicas-nuevas.js`, `geologia.js` | Contenidos de divulgación. |
| `docs.js` | Lista de documentos descargables. |
| `lista-imagenes.json` | Lista de todas las imágenes, para que la web funcione sin conexión. |

## 5. Cómo hacer los cambios habituales

**Noticia, convocatoria o evento**
1. Añade un objeto al principio de `noticias.js`, con todos los campos en español y en inglés.
   No hace falta tocar `noticias.xml` (canal RSS): el servidor lo regenera cada noche a partir de `noticias.js`.
2. El `id` se forma con la fecha y unas palabras del título, sin tildes y unidas por guiones: `2027-01-10-asamblea-general`.
3. Si hay un documento, ponlo en `documentos/` con un nombre sin espacios ni tildes y escribe en `doc` la ruta `2-ACTUALIZABLE/documentos/nombre.pdf`.
4. Las convocatorias salen como abiertas hasta su `plazo` y después pasan solas a «cerrada».

**Convocatoria de un premio (abrir, ampliar el plazo, cambiar las bases)**
1. En `sea.js`, en `premios`, cambia el campo `abierto` del premio (la fecha del plazo) y los textos `r` (resumen) y `t` (condiciones) en `es` y en `en`.
2. Los documentos van en `d`, dentro de `es` y de `en`: `d:[["Bases (PDF)","2-ACTUALIZABLE/documentos/bases.pdf"],["Formulario de inscripción (Word)","2-ACTUALIZABLE/documentos/formulario.docx"]]`.
3. Si hay una noticia de esa convocatoria en `noticias.js`, actualízala también con el mismo plazo.

**Reunión o jornada de la SEA (o congreso internacional)**
- En `sea.js`, en `reunionesNac` (o `reunionesInt`), añade al principio: `["AÑO","Nombre","Lugar","AAAA-MM-DD/AAAA-MM-DD",["libro.pdf","guia.pdf"]]`. Si es un solo día, una sola fecha; si no se conoce, `""`. Los PDF van en `documentos/` y también en `publicaciones` (grupo `resumenes` o `guias`), para que salgan en las dos páginas.
- Las listas van de la más reciente a la más antigua.

**Ganador de un premio**
- En `palmares.js`, añade `["AÑO","Nombre"]` al principio de la lista `l` de ese premio.

**Distinción, premio o beca internacional de un socio (AIPEA, CMS, ECGA…)**
1. En `sea.js`, en `SEA.internacional`, añade una línea `{"es":"…","en":"…"}` a la lista `it` del bloque que corresponda:
   - cargos, medallas y premios Bradley de la AIPEA → bloque «Asociación Internacional para el Estudio de las Arcillas (AIPEA)»;
   - becas de viaje o de investigación y premios a estudiantes o jóvenes (ECCS) → bloque «Becas y premios de la AIPEA a jóvenes socios», por orden de fecha, de la más reciente a la más antigua;
   - si no encaja en ninguno, en el bloque más parecido; no crees bloques nuevos sin que te lo pidan.
2. Formato de la línea: nombre, centro si se conoce, qué recibió, congreso o año. Ejemplo: «Becas de viaje de la AIPEA para la XVII International Clay Conference (Estambul, 2022): Adrián Lorenzo Hernández y Andrea García-Vicente.»
3. Si es una distinción mayor (medalla, premio Bradley, Bailey, Pioneer…), añádela también en `SEA.distinciones` de `sea.js`: `{a:"AÑO",n:"Nombre",p:"Nombre del premio"}`.
4. Si hay una noticia de ese congreso en `noticias.js`, añade allí una frase con el mismo dato.
5. Pon solo lo que diga una fuente fiable (boletín de la AIPEA, aipea.org, *Elements*, la propia SEA). Ante la duda, no lo pongas.

**Imágenes (galería, Junta, SEM/TEM, muestras de mano, microfotografías)**
1. Formato WebP, en dos tamaños, en la subcarpeta que toque de `imagenes/` (`fotos`, `sea`, `sem`, `mano` o `micro`):
   - `imagenes/CARPETA/NOMBRE.webp`: lado mayor 1400 px, calidad 82;
   - `imagenes/CARPETA/mini/NOMBRE.webp`: lado mayor 560 px, calidad 78.
2. NOMBRE: sin espacios ni tildes, unido por guiones (`2026-asamblea-madrid`). Aplica la rotación EXIF.
3. Añade la entrada en su archivo: `fotos.js` (galería), `sea.js` (Junta, foto `AAAA-MM-INICIALES.webp`, 450 × 520 px), `datos.js` (SEM/TEM, mano y micro de cada mineral). Copia el formato de las entradas vecinas.
4. Añade las rutas nuevas (`2-ACTUALIZABLE/imagenes/…`) a `lista-imagenes.json`, en orden alfabético.
5. Si no puedes convertir imágenes, en la galería (`fotos.js`) vale la foto JPG tal cual: se guarda en `imagenes/fotos/` y en `f` se pone el nombre con su extensión (`"f": "2027-asamblea.jpg"`). No hace falta miniatura.
6. Fotos de la SEA o de colecciones propias: sin crédito de colección. Fotos de terceros (por ejemplo, Wikimedia Commons): autor y licencia en el pie, siempre. Usa solo imágenes con licencia libre o propias.

**Junta Directiva**
- En `sea.js`, en `junta`: cargo (es y en), nombre, centro, correo y foto.
- Si cambia la Junta entera, añádela también a `juntas.js`.

**Publicaciones de los socios**
- Se actualizan solas cada mes en el servidor (`3-AUTOMATICO/`). No las toques.
- NUNCA pidas ni guardes la lista de socios: tiene datos personales.

## 6. Rankings de los más citados

Haz esta revisión solo si te la piden y te adjuntan `destacados.js` y los archivos de `3-AUTOMATICO/`; si no, no la menciones. Si en esta conversación no puedes consultar internet, dilo y sáltala: se hará la próxima vez. El criterio es estricto: **ante la menor duda, no se añade**. En la web no puede salir un trabajo que no sea de un socio, que no trate de arcillas o atribuido por confusión de nombres.

Cada mes, un programa del servidor (`actualizar.php`) pone al día los rankings **de forma automática**, sin revisión manual:
- **Trabajos de socios** (`aportaciones.js`, `geo-refs.js`): actualiza las citas y añade solo los trabajos nuevos que cumplen todo: socio identificado por OpenAlex, por nombre y por su centro; artículo o revisión en revista; un término de arcillas en el título; el título trata el tema del apartado; y al menos tantas citas como el menos citado del apartado.
- **Otras contribuciones españolas** (`otras.js`): la rehace entera con reglas estrictas: más de 200 citas; arcilla y tema del apartado en el título; primer o último autor en un centro español (en el artículo y en su centro actual); ningún autor es ni ha sido socio (por identificador y por nombre, con la lista privada `nombres-sea.json` del servidor). Máximo 5 por apartado.
- Lo que no cumpla todas las reglas no entra. No hay cola de candidatos que revisar.

**A. Correcciones a mano (solo si alguien detecta un error)**
- Para quitar un trabajo y que no vuelva a entrar: su DOI en `rechazar` (o en `ocultar`) de `ajustes-rankings.js`.
- Para añadir uno que las reglas dejan fuera: `anadir` (`"doi": "apartado"`). Para un libro sin DOI: `libros`.
- Para cambiarlo de apartado: `mover`.
- `ajustes-rankings.js` debe ser JSON válido (sin comas finales): el servidor lo lee y, si no puede, ignora todos los ajustes.

**B. Comentarios de los más citados**
1. Descarga los rankings publicados:
   - https://sea-arcillas.es/3-AUTOMATICO/aportaciones.js (`window.APORTES`)
   - https://sea-arcillas.es/3-AUTOMATICO/geo-refs.js (`window.GEO_REFS`)
2. Aplica `ajustes-rankings.js`. En cada apartado, toma los **3 trabajos más citados** (campo `c`).
3. Los que no estén en `destacados.js` (compara por `doi`, en minúsculas) necesitan comentario. Añádelo con el mismo formato que los demás: `doi`, `a`, `y`, `r`, `c` y `es:{t,x}`, `en:{t,x}`. `t` es un título breve y claro para el público general; `x`, de 3 a 5 frases sobre qué aportó y por qué se cita tanto, escritas con tus palabras a partir del resumen (no lo copies) y sin nada que no esté en el artículo.
4. Si un trabajo ya publicado está en un apartado equivocado, añádelo a `mover`; si no debe estar, a `ocultar`.
5. No borres comentarios existentes ni toques `3-AUTOMATICO/`. Mete `destacados.js` y `ajustes-rankings.js` en los dos zip si los has tocado.

## 6 bis. Si te pegan un «aviso de enlaces rotos»

Cada mes, el servidor revisa todos los enlaces de la web. Si alguno falla **dos meses seguidos**, envía un correo a secretaria@sea-arcillas.es con el asunto «Web de la SEA: N enlaces que no funcionan (aviso mensual, no urgente)». No es una avería: la web sigue funcionando.

- **[normal]**: enlace a otra web (universidad, revista, congreso…) que ha cambiado de dirección o ha desaparecido. No es grave. Busca la dirección nueva en la propia web de esa institución; si la encuentras, sustitúyela; si no, quita el enlace y deja el texto. No inventes direcciones.
- **[IMPORTANTE]**: falta un documento propio de la SEA (PDF de bases, libro de resúmenes, formulario…) en `2-ACTUALIZABLE/documentos/`. Pide a la persona que te lo adjunte de nuevo y mételo en `SUBIR-AL-SERVIDOR.zip`.
- Cada línea dice en qué página aparece el enlace. Corrígelo en el archivo de datos que corresponda (`centros.js`, `tecnicas-nuevas.js`, `sea.js`, `noticias.js`…) y dilo en el resumen.

## 6 ter. Contador de visitas

`index.html` carga GoatCounter (https://sea-arcillas.goatcounter.com), un contador sin cookies; `window.seaContar()` en `app.js` cuenta cada página. No lo quites salvo que te lo pidan; si lo quitan, borra también su párrafo del aviso legal (`P.legal`). Las estadísticas las ve quien tenga la cuenta (Secretaría).

## 7. Reglas de contenido de la SEA (obligatorias)

- **Cambia solo lo que te pidan.** No modifiques por tu cuenta fechas, cargos, nombres ni textos ya publicados, aunque encuentres otra fuente que diga algo distinto: propón el cambio, explica de dónde sale y espera a que te lo confirmen.

1. Solo datos verdaderos y comprobados. Si no estás seguro de algo, pregunta; no lo inventes ni lo deduzcas.
2. Ninguna lista de personas incompleta: es mejor no poner la lista que dejar a alguien fuera.
3. «Dónde se investiga» muestra centros, nunca nombres de personas.
4. Nunca publiques datos personales de socios: teléfonos, NIF, direcciones ni listas de socios.
5. Escribe IACT-CSIC.
6. El contenido de la AIPEA (aipea.org) solo se enlaza, no se copia.
7. Los socios de honor no aparecen como socios de número, salvo Saverio Fiore, que es socio de la SEA.
8. Nombres: «Mercedes Suárez», sin segundo apellido; «Castell-Landete»; «López Galindo», sin guion.
9. Todo texto nuevo va en español y en inglés. El inglés debe ser una traducción correcta y natural.
10. Tono sobrio e informativo, sin adjetivos promocionales.

## 8. Antes de devolver los archivos

- Comprueba que cada `.js` que hayas tocado sigue siendo válido. Si puedes ejecutar código, usa `node --check archivo.js` o lee su contenido con un analizador.
- No borres ni reordenes nada que no te hayan pedido cambiar.
- No hace falta tocar `sw.js`: los textos nuevos llegan solos a los navegadores.
- En `SUBIR-AL-SERVIDOR.zip`, todo dentro de la carpeta `2-ACTUALIZABLE/`; nada fuera de ella.
- Fechas siempre en formato AAAA-MM-DD.
- Revisa que `SUBIR-AL-SERVIDOR.zip` lleva todos los archivos nuevos y modificados, cada uno en su carpeta, y que `web-SEA-para-Claude.zip` lleva los textos actualizados.

## GitHub Pages (desde el 19/12/2026)
La web oficial está en https://sea-arcillas.es (SiteGround, Beppe). La rama gh-pages solo contiene una redirección a sea-arcillas.es: NO volver a publicar en gh-pages. El repositorio sigue siendo la copia de trabajo y de seguridad; los cambios se entregan en zips a Beppe.

## Actualizaciones para el servidor (desde el 21/12/2026)
- Las direcciones del repositorio ya son https://sea-arcillas.es/ (canónica, sitemap, robots): no hace falta sustituir nada al empaquetar.
- Las páginas de es/ y en/ NO llevan número de versión: al abrirse leen index.html y cargan sus scripts y su hoja de estilos con la versión vigente. Tras subir la versión y ejecutar tools/paginas.py solo cambian las páginas cuyo texto cambia (y sitemap.xml).
- Entrega a Beppe: un zip «web-SEA-actualizacion-AAAA-MM-DD.zip» con la carpeta web-SEA/ y SOLO los ficheros nuevos o modificados (sin tools/, .github/, README.md, INSTRUCCIONES), para subir por FTP sobrescribiendo. Siempre incluye index.html y sw.js.

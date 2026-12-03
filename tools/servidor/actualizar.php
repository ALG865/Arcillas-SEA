<?php
/*
 * Actualización automática de la web de la Sociedad Española de Arcillas (SEA)
 * ----------------------------------------------------------------------------
 * Escribe los archivos de la carpeta 3-AUTOMATICO de la web:
 *   - publicaciones.js : artículos de los socios de los últimos 24 meses
 *   - aportaciones.js  : trabajos más citados por aplicación (actualiza las citas)
 *   - geo-refs.js      : trabajos más citados de geología (actualiza las citas)
 *   - candidatos.js    : solo los candidatos aprobados antes a mano (2-ACTUALIZABLE/ajustes-rankings.js).
 *                        Los trabajos nuevos de socios entran SOLOS en los rankings si pasan todas las
 *                        comprobaciones (ver 3b); si no, se descartan. No hay cola de revisión manual.
 *   - otras.js         : otras contribuciones españolas, rehecho entero cada vez con reglas estrictas (ver 3c)
 *   - 2-ACTUALIZABLE/noticias.xml : canal RSS de noticias; se rehace CADA NOCHE si noticias.js ha cambiado
 * Datos: OpenAlex (https://openalex.org), gratuito.
 *
 * Se programa en el cron A DIARIO (por ejemplo a las 4:00). El propio programa decide:
 *   - si han pasado 30 días desde la última actualización completa, la hace;
 *   - si OpenAlex corta por límite diario, guarda por dónde iba y sigue al día siguiente;
 *   - el resto de los días no hace nada y termina en un segundo.
 * Para forzar una actualización ahora:  php actualizar.php --forzar
 *
 * Regla general: ante cualquier duda, un trabajo NO se publica.
 *
 * Todo lo privado (lista de socios, nombres-sea.json, configuración, registro) está en esta misma carpeta,
 * que debe estar FUERA de public_html.
 */

$DIR = __DIR__;
require $DIR . '/config.php';            // define $WEB (ruta a public_html), $CORREO y $CLAVE_OPENALEX
date_default_timezone_set('Europe/Madrid');
$FORZAR = in_array('--forzar', $argv ?? []);
$AUTO = rtrim($WEB, '/') . '/3-AUTOMATICO';
$DIAS = 30;

function registro($t) { global $DIR; file_put_contents("$DIR/registro.log", date('Y-m-d H:i:s') . "  $t\n", FILE_APPEND); echo "$t\n"; }
function leer_json($f, $def) { return is_file($f) ? (json_decode(file_get_contents($f), true) ?? $def) : $def; }
function guardar_json($f, $d) { file_put_contents("$f.tmp", json_encode($d, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT)); rename("$f.tmp", $f); }
function norm($s) {
    $s = (string)$s;
    if (class_exists('Normalizer')) $s = Normalizer::normalize($s, Normalizer::FORM_D);
    $s = preg_replace('/\p{Mn}/u', '', $s);
    $s = iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $s);
    return strtolower($s);
}

class Limite extends Exception {}

// Petición a OpenAlex con reintentos. Si se agota el límite diario, lanza Limite.
function oa($ruta, $param) {
    global $CORREO, $CLAVE_OPENALEX;
    $param['mailto'] = $CORREO;
    if (!empty($CLAVE_OPENALEX)) $param['api_key'] = $CLAVE_OPENALEX;
    $url = 'https://api.openalex.org/' . $ruta . '?' . http_build_query($param);
    for ($i = 1; $i <= 5; $i++) {
        usleep(300000);
        $c = curl_init($url);
        curl_setopt_array($c, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 60, CURLOPT_USERAGENT => "SEA-web (mailto:$CORREO)"]);
        $r = curl_exec($c); $cod = curl_getinfo($c, CURLINFO_HTTP_CODE); $err = curl_error($c); curl_close($c);
        if ($cod == 200 && $r) return json_decode($r, true);
        if ($cod == 429 || $cod == 402 || ($r && stripos($r, 'budget') !== false)) throw new Limite("límite de OpenAlex (HTTP $cod)");
        sleep(5 * $i);
    }
    throw new Exception("OpenAlex no responde: $ruta (HTTP $cod $err " . substr((string)$r, 0, 150) . ")");
}

// Lee un archivo window.X={...}; de la web
function leer_js($f) {
    $t = @file_get_contents($f);
    if ($t === false) return null;
    $w = strpos($t, 'window.'); $i = strpos($t, '=', $w === false ? 0 : $w); $j = strrpos($t, '}');
    return json_decode(substr($t, $i + 1, $j - $i), true);
}
function escribir_js($f, $var, $d, $nota) {
    file_put_contents("$f.tmp", "/* $nota */\nwindow.$var=" . json_encode($d, JSON_UNESCAPED_UNICODE) . ";\n");
    rename("$f.tmp", $f);
}

// ¿Firma el socio este trabajo con su centro del listado de la SEA?
function firma_socio($autoria, $s) {
    $t = norm(implode(' | ', array_merge(array_map(fn($x) => $x['display_name'] ?? '', $autoria['institutions'] ?? []), $autoria['raw_affiliation_strings'] ?? [])));
    $t = str_replace('-', ' ', $t);
    $ciud = array_map('norm', $s['ciudad'] ?? []); $gen = array_map('norm', $s['generico'] ?? []);
    foreach ($s['afil'] ?? [] as $c) {
        $c = str_replace('-', ' ', norm($c));
        if ($c !== '' && strpos($t, $c) !== false) {
            if (!in_array($c, $gen)) return true;
            foreach ($ciud as $x) if ($x !== '' && strpos($t, $x) !== false) return true;
        }
    }
    return false;
}
// ¿Coincide el nombre del autor con el del socio? (apellido y nombre o inicial)
function nombre_socio($autoria, $s) {
    $nom = str_replace('-', ' ', norm($autoria['author']['display_name'] ?? ''));
    $partes = explode(' ', $nom); $pn = $partes[0] ?? '';
    if (strpos($nom, norm($s['apellido'])) === false) return false;
    $n = $s['nombre'] ?? '';
    return $n === '' || $pn === $n || (strlen(rtrim($pn, '.')) == 1 && $pn[0] === $n[0]) || in_array($n, $partes);
}
function resumen($w) {
    $pos = [];
    foreach (($w['abstract_inverted_index'] ?? []) as $pal => $ps) foreach ($ps as $p) $pos[$p] = $pal;
    ksort($pos); return implode(' ', $pos);
}
function doi_limpio($d) { return strtolower(str_replace('https://doi.org/', '', (string)$d)); }
// Término de arcillas en el TÍTULO (más estricto que $TEMA: sin cemento, cerámica ni zeolitas a secas)
$TEMA_TIT = '/clay|argil|arcill|smectit|montmorillon|bentonit|kaolin|caolin|metakaol|\billit|sepiolit|palygorsk|attapulg|vermiculit|chlorit|halloysit|hectorit|saponit|stevensit|kerolit|beidellit|nontronit|phyllosilic|pyrophyllit|\btalc\b|glauconit|celadonit|imogolit|allophan|layered double hydroxide|hydrotalc|\bldhs?\b|porcelain|stoneware|\bbricks?\b|\badobe\b|earthen|maya blue|corrensit|rectorit|tosudit|sudoit|dickit|nacrit/';
function arcilla_titulo($w) { global $TEMA_TIT; return (bool)preg_match($TEMA_TIT, norm($w['title'] ?? '')); }
// ¿Trata el TÍTULO del tema de la consulta? Al menos la mitad de las palabras de la consulta (raíz de 5 letras)
// deben estar en el título. Evita que un trabajo caiga en un apartado que no es el suyo.
function titulo_consulta($w, $q) {
    $t = ' ' . preg_replace('/[^a-z0-9]+/', ' ', norm($w['title'] ?? '')) . ' ';
    $p = array_values(array_filter(explode(' ', preg_replace('/[^a-z0-9]+/', ' ', norm($q))), fn($x) => strlen($x) >= 4));
    if (!$p) return false;
    $n = 0; foreach ($p as $x) if (strpos($t, ' ' . substr($x, 0, 5)) !== false) $n++;
    return $n >= ceil(count($p) / 2);
}
// ¿Se parece el nombre a algún socio actual o histórico? (inicial del nombre + primer apellido). Ante la duda, sí.
$NOMBRES_SEA = [];
function parecido_socio($nombre) {
    global $NOMBRES_SEA;
    $t = array_values(array_filter(explode(' ', preg_replace('/[^a-z ]/', ' ', str_replace(['-', '.'], ' ', norm($nombre)))), fn($x) => $x !== '' && !in_array($x, ['de', 'del', 'la', 'las', 'los', 'y', 'i', 'von', 'van', 'der'])));
    if (count($t) < 2) return true;
    // nombres de pila compuestos fuera: «María Teresa Blanco» → inicial m, apellidos [blanco]
    static $PILA = null;
    if ($PILA === null) $PILA = array_flip(explode(' ', 'maria jose juan luis teresa victoria pilar carmen angel angeles isabel antonio manuel francisco javier jesus ana rosa dolores mercedes josefa carlos miguel pedro pablo emilio eduardo fernando alberto alfonso andres blanca cristina elena eva ines jaime jorge julia julio laura lucia luisa marta mar margarita rafael ramon raquel ricardo santiago sergio vicente concepcion consuelo encarnacion esperanza inmaculada purificacion soledad montserrat nuria jordi josep joan'));
    $ini = $t[0][0]; $resto = array_slice($t, 1);
    while (count($resto) > 1 && (isset($PILA[$resto[0]]) || strlen($resto[0]) == 1)) array_shift($resto);
    foreach ($NOMBRES_SEA as $x) {
        if ($x['i'] !== $ini) continue;
        $k = array_search($x['ap'][0], $resto);
        if ($k === false) continue;
        // mismo primer apellido: es el mismo salvo que los dos tengan segundo apellido y sea distinto
        $s1 = $x['ap'][1] ?? null; $s2 = $resto[$k + 1] ?? null;
        if ($s1 === null || $s2 === null || $s1 === $s2) return true;
    }
    return false;
}
// Canal RSS de noticias (2-ACTUALIZABLE/noticias.xml) a partir de noticias.js; solo si noticias.js ha cambiado
function rss_noticias($WEB) {
    $W = rtrim($WEB, '/'); $js = "$W/2-ACTUALIZABLE/noticias.js"; $xml = "$W/2-ACTUALIZABLE/noticias.xml";
    if (!is_file($js) || (is_file($xml) && filemtime($xml) >= filemtime($js))) return;
    $t = file_get_contents($js); $i = strpos($t, '[', (int)strpos($t, 'window.NOTICIAS')); $j = strrpos($t, ']');
    $N = json_decode(substr($t, $i, $j - $i + 1), true);
    if (!is_array($N)) { registro('RSS: no se pudo leer noticias.js'); return; }
    preg_match('/<link rel="canonical" href="([^"]+)"/', (string)@file_get_contents("$W/index.html"), $m);
    $base = rtrim($m[1] ?? 'https://sea-arcillas.es/', '/') . '/';
    usort($N, fn($a, $b) => strcmp($b['fecha'] ?? '', $a['fecha'] ?? ''));
    $e = fn($x) => htmlspecialchars((string)$x, ENT_XML1 | ENT_QUOTES, 'UTF-8');
    $items = '';
    foreach (array_slice($N, 0, 20) as $n) {
        $id = $n['id'] ?? '';
        if ($id === '') {   // igual que idNoticia() de app.js
            $x = (string)($n['es']['n'] ?? '');
            if (class_exists('Normalizer')) $x = Normalizer::normalize($x, Normalizer::FORM_D);
            $x = mb_strtolower(preg_replace('/\p{Mn}/u', '', $x), 'UTF-8');
            $x = trim(preg_replace('/[^a-z0-9]+/', '-', $x), '-');
            $id = ($n['fecha'] ?? '') . '-' . substr($x, 0, 50);
        }
        $url = $base . '#noticias/' . $id;
        $fecha = gmdate('D, d M Y H:i:s', strtotime(($n['fecha'] ?? 'now') . ' 09:00:00 UTC')) . ' GMT';
        $items .= '<item><title>' . $e($n['es']['n'] ?? '') . '</title><link>' . $e($url) . '</link><guid isPermaLink="true">' . $e($url) . '</guid><pubDate>' . $fecha . '</pubDate><description>' . $e($n['es']['t'] ?? '') . '</description></item>';
    }
    file_put_contents("$xml.tmp", '<?xml version="1.0" encoding="UTF-8"?>' . "\n" . '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Sociedad Española de Arcillas: noticias y convocatorias</title><link>' . $e($base) . '</link><atom:link href="' . $e($base) . '2-ACTUALIZABLE/noticias.xml" rel="self" type="application/rss+xml"/><description>Noticias, convocatorias y eventos de la Sociedad Española de Arcillas (SEA).</description><language>es</language>' . $items . "</channel></rss>\n");
    rename("$xml.tmp", $xml);
    registro('RSS: noticias.xml actualizado');
}


// ---------------------------------------------------------------------------
// Revisión mensual de enlaces. Solo avisa por correo de los enlaces que fallan
// dos meses seguidos (un fallo aislado suele ser una caída pasajera de otra web).
function comprobar_url($u) {
    $c = curl_init($u);
    curl_setopt_array($c, [CURLOPT_NOBODY => false, CURLOPT_RANGE => '0-1023', CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => true, CURLOPT_MAXREDIRS => 8, CURLOPT_TIMEOUT => 25, CURLOPT_CONNECTTIMEOUT => 15,
        CURLOPT_SSL_VERIFYPEER => false, CURLOPT_USERAGENT => 'Mozilla/5.0 (revision de enlaces de la web de la SEA)']);
    curl_exec($c); $code = curl_getinfo($c, CURLINFO_HTTP_CODE); $err = curl_errno($c); curl_close($c);
    if ($err === 6) return 'roto';                       // el dominio ya no existe
    if (in_array($code, [404, 410])) return 'roto';      // la página ya no existe
    if ($code >= 200 && $code < 400) return 'ok';
    return 'dudoso';                                     // 401, 403, 429, 5xx, tiempo agotado: no se avisa
}
function revisar_enlaces($WEB) {
    global $DIR, $AVISOS;
    $PAGINA = ['centros.js' => 'Dónde se investiga', 'tecnicas-nuevas.js' => 'Cómo se estudian (Dónde hacer estos análisis)',
        'sea.js' => 'La Sociedad (Quiénes somos, Premios, Reuniones, Publicaciones)', 'sea-textos.js' => 'Semblanzas y textos de la Sociedad',
        'noticias.js' => 'Noticias y convocatorias', 'tesis.js' => 'Publicaciones › Tesis doctorales', 'fotos.js' => 'Galería de fotos',
        'evolucion.js' => 'Historia de las arcillas', 'afines.js' => 'Arcillas modificadas y materiales afines', 'glosario.js' => 'Glosario',
        'app.js' => 'Texto fijo de la web (varias páginas)', 'index.html' => 'Portada'];
    $archivos = array_merge(glob("$WEB/2-ACTUALIZABLE/*.js") ?: [], ["$WEB/1-FIJO/programa/app.js", "$WEB/index.html"]);
    $enlaces = []; $propios = [];
    foreach ($archivos as $a) {
        $t = @file_get_contents($a); if ($t === false) continue; $b = basename($a);
        preg_match_all('~https?://[^\s"\'<>()\\\\]+~', str_replace('\/', '/', $t), $m);
        foreach ($m[0] as $u) {
            $u = rtrim($u, '.,;:»');
            if (preg_match('~doi\.org/|openalex\.org|alg865\.github\.io|schema\.org|w3\.org|fonts\.(googleapis|gstatic)\.com|cdn\.|unpkg\.com~', $u)) continue;
            $enlaces[$u][$b] = 1;
        }
        preg_match_all('~2-ACTUALIZABLE/documentos/[^"\'\s)]+~', $t, $m2);
        foreach ($m2[0] as $p) $propios[$p][$b] = 1;
        preg_match_all('~"([^"/\\\\]+\\.(?:pdf|docx|zip))"~i', $t, $m3);   // nombres de documento sin carpeta (sea.js)
        foreach ($m3[1] as $n) {
            $p = file_exists("$WEB/1-FIJO/archivo-historico/$n") ? "1-FIJO/archivo-historico/$n" : "2-ACTUALIZABLE/documentos/$n";
            $propios[$p][$b] = 1;
        }
    }
    $prev = leer_json("$DIR/enlaces-estado.json", []); $ahora = []; $avisos = [];
    foreach ($propios as $p => $bs) {
        if (!file_exists("$WEB/" . rawurldecode($p))) { $ahora[$p] = 'roto'; if (($prev[$p] ?? '') === 'roto') $avisos[] = ['IMPORTANTE', $p, array_keys($bs)]; }
    }
    foreach ($enlaces as $u => $bs) {
        $r = comprobar_url($u); $ahora[$u] = $r; usleep(300000);
        if ($r === 'roto' && ($prev[$u] ?? '') === 'roto') $avisos[] = ['normal', $u, array_keys($bs)];
    }
    guardar_json("$DIR/enlaces-estado.json", $ahora);
    $nr = count(array_filter($ahora, fn($x) => $x === 'roto'));
    registro('Enlaces: ' . count($enlaces) . ' externos y ' . count($propios) . " documentos propios revisados; $nr fallan este mes; " . count($avisos) . ' fallan dos meses seguidos');
    if (!$avisos || empty($AVISOS)) return;
    $txt = "Aviso automático de la web de la SEA (sea-arcillas.es)\n\n"
      . "Este correo lo envía cada mes, de forma automática, el programa que mantiene la web. Solo se envía cuando algún enlace lleva al menos dos meses sin funcionar. No es una avería de la web: la web sigue funcionando con normalidad.\n\n"
      . "Qué significa:\n"
      . "- «normal»: un enlace a otra web (una universidad, una revista, un congreso...) que ha cambiado de dirección o ha desaparecido. Es lo habitual con los años y no es grave: la página de la SEA se ve bien; solo ese enlace no lleva a ningún sitio. Se puede corregir con calma en la próxima actualización de la web, o dejarlo.\n"
      . "- «IMPORTANTE»: falta un documento propio de la SEA (un PDF de bases, libro de resúmenes, formulario...). Conviene volver a subirlo en la próxima actualización.\n\n"
      . "Qué hacer: en la próxima actualización de la web con Claude, pegue este correo y pídale que corrija o quite estos enlaces. No hace falta hacer nada urgente.\n\n"
      . "Enlaces que fallan:\n\n";
    usort($avisos, fn($a, $b) => strcmp($a[0], $b[0]));
    foreach ($avisos as [$tipo, $u, $bs]) $txt .= "[$tipo] $u\n    Aparece en: " . implode('; ', array_map(fn($b) => $PAGINA[$b] ?? $b, $bs)) . "\n";
    file_put_contents("$DIR/enlaces-ultimo-aviso.txt", $txt);
    @mail($AVISOS, 'Web de la SEA: ' . count($avisos) . ' enlaces que no funcionan (aviso mensual, no urgente)', $txt,
        "From: Web de la SEA <$AVISOS>\r\nContent-Type: text/plain; charset=UTF-8");
    registro('Enlaces: aviso enviado a ' . $AVISOS);
}
// ---------------------------------------------------------------------------
rss_noticias($WEB);   // cada noche, aunque no toque la actualización completa
$estado = leer_json("$DIR/estado.json", []);
$ultima = $estado['ultima_completa'] ?? '2000-01-01';
$pendiente = $estado['fase'] ?? null;
if (!$FORZAR && !$pendiente && (time() - strtotime($ultima)) < $DIAS * 86400) exit(0);
registro('Inicio' . ($pendiente ? " (continúa en la fase $pendiente)" : ''));

$socios = leer_json("$DIR/socios.json", []);
$honor = leer_json("$DIR/socios-honor-excluidos.json", []);
$socios = array_values(array_filter($socios, fn($s) => !in_array($s['n'], $honor)));
$excl = array_map('strtolower', leer_json("$DIR/pubs-excluidas.json", []));
$incl = array_map('strtolower', leer_json("$DIR/pubs-incluidas.json", []));
$cache = leer_json("$DIR/socios-openalex.json", []);
$NOMBRES_SEA = leer_json("$DIR/nombres-sea.json", []);   // socios actuales e históricos (privado)
if (!$NOMBRES_SEA) { registro('Falta nombres-sea.json: no se actualiza otras.js'); }
$revisados = array_flip(leer_json("$DIR/ya-revisados.json", []));   // trabajos ya valorados al montar los rankings: no se vuelven a proponer
$TEMA = '/clay|arcilla|smectit|montmorillon|bentonit|kaolin|caolin|illit|sepiolit|palygorsk|attapulg|vermiculit|chlorit|tosudit|halloysit|hectorit|saponit|stevensit|kerolit|beidellit|nontronit|phyllosilic|pyrophyllit|\btalc|\bmicas?\b|glauconit|celadonit|imogolit|aluminum silicate|layered double|hydrotalc|hydrocalumit|\bldhs?\b|zeolit|geopolym|metakaol|calcined clay|\bcement|ceramic|porcelain|brick|\btiles?\b|metapelit/';

try {
    // 1. Identificadores de OpenAlex de los socios nuevos (los ya buscados están en socios-openalex.json)
    foreach ($socios as $s) {
        if (isset($cache[$s['n']])) continue;
        $res = oa('authors', ['search' => $s['buscar'], 'per-page' => 25])['results'] ?? [];
        $ids = [];
        foreach ($res as $a) {
            $nom = str_replace('-', ' ', norm($a['display_name'] ?? ''));
            $pn = explode(' ', $nom)[0] ?? '';
            $okn = empty($s['nombre']) || $pn === $s['nombre'] || (strlen(rtrim($pn, '.')) == 1 && $pn[0] === $s['nombre'][0]) || in_array($s['nombre'], explode(' ', $nom));
            if (($a['works_count'] ?? 0) > 0 && $okn && strpos($nom, norm($s['apellido'])) !== false && !empty($s['afil'])) $ids[] = basename($a['id']);
        }
        $cache[$s['n']] = $ids;
        guardar_json("$DIR/socios-openalex.json", $cache);
        registro("Socio nuevo: {$s['n']} (" . count($ids) . ' perfiles en OpenAlex)');
    }
    $porid = [];
    foreach ($socios as $s) foreach ($cache[$s['n']] ?? [] as $id) $porid[$id] = $s;
    $ids = array_keys($porid); sort($ids);
    $lotes = array_chunk($ids, 40);
    $lotesG = array_chunk($ids, 100);   // lotes grandes para las búsquedas de los rankings (menos peticiones)
    $CAMPOS = 'id,doi,title,publication_year,cited_by_count,type,authorships,primary_location,abstract_inverted_index';

    // 2. Publicaciones recientes (24 meses)
    if (!$pendiente || $pendiente === 'publicaciones') {
        $estado['fase'] = 'publicaciones'; guardar_json("$DIR/estado.json", $estado);
        $desde = date('Y-m-d', time() - 730 * 86400);
        $obras = [];
        foreach ($lotes as $lote) {
            for ($np = 1; $np <= 20; $np++) {
                $d = oa('works', ['per-page' => 200, 'page' => $np, 'filter' => 'author.id:' . implode('|', $lote) . ",from_publication_date:$desde,type:article"]);
                foreach ($d['results'] as $w) {
                    $sw = [];
                    foreach ($w['authorships'] ?? [] as $au) {
                        $s = $porid[basename($au['author']['id'] ?? '')] ?? null;
                        if ($s && nombre_socio($au, $s) && firma_socio($au, $s) && !in_array($s['n'], $sw)) $sw[] = $s['n'];
                    }
                    if (!$sw) continue;
                    $k = strtolower($w['doi'] ?? $w['id']);
                    if (in_array($k, $excl)) continue;
                    if (!preg_match($TEMA, norm(($w['title'] ?? '') . ' ' . resumen($w))) && !in_array($k, $incl)) continue;
                    $src = $w['primary_location']['source'] ?? [];
                    if (($src['type'] ?? '') !== 'journal') continue;
                    $b = $w['biblio'] ?? [];
                    $pag = ($b['last_page'] ?? null) && ($b['last_page'] != ($b['first_page'] ?? null)) ? $b['first_page'] . '–' . $b['last_page'] : ($b['first_page'] ?? '');
                    if (!isset($obras[$k])) {
                        $aut = [];
                        foreach (array_slice($w['authorships'] ?? [], 0, 12) as $au) {
                            $s = $porid[basename($au['author']['id'] ?? '')] ?? null;
                            $aut[] = $s ? $s['n'] : ($au['author']['display_name'] ?? '');
                        }
                        $obras[$k] = ['t' => $w['title'] ?? '', 'a' => $aut, 'na' => count($w['authorships'] ?? []), 'r' => $src['display_name'] ?? '',
                            'y' => $w['publication_year'] ?? null, 'f' => $w['publication_date'] ?? '', 'doi' => $w['doi'] ?? '',
                            'v' => $b['volume'] ?? '', 'n' => $b['issue'] ?? '', 'p' => $pag, 's' => []];
                    }
                    foreach ($sw as $n) if (!in_array($n, $obras[$k]['s'])) $obras[$k]['s'][] = $n;
                }
                if ($np * 200 >= ($d['meta']['count'] ?? 0)) break;
            }
        }
        $lista = array_values($obras);
        usort($lista, fn($a, $b) => strcmp($b['f'], $a['f']));
        $prev = leer_js("$AUTO/publicaciones.js");
        $n0 = count($prev['obras'] ?? []);
        if (count($lista) < 0.5 * $n0) registro('Publicaciones: ' . count($lista) . " frente a $n0 la vez anterior; parece un fallo, no se cambia el archivo");
        else {
            escribir_js("$AUTO/publicaciones.js", 'PUBLICACIONES_SOCIOS', ['actualizado' => date('Y-m-d'), 'desde' => $desde, 'obras' => $lista], 'Generado automáticamente desde OpenAlex; no editar a mano.');
            registro('Publicaciones: ' . count($lista) . ' artículos');
        }
        $pendiente = null;
    }

    // 3. Rankings: citas al día y trabajos nuevos de socios con más de 50 citas
    if (!$pendiente || $pendiente === 'rankings') {
        $estado['fase'] = 'rankings'; guardar_json("$DIR/estado.json", $estado);
        $consultas = leer_json("$DIR/consultas.json", []);
        $F = ['aportaciones' => ['aportaciones.js', 'APORTES'], 'geologia' => ['geo-refs.js', 'GEO_REFS'], 'otras' => ['otras.js', 'OTRAS_ES']];
        $D = []; $todos = [];
        foreach ($F as $k => [$f, $v]) { $D[$k] = leer_js("$AUTO/$f") ?? []; foreach ($D[$k] as $sec) foreach ($sec as $z) if (!empty($z['doi'])) $todos[doi_limpio($z['doi'])] = 1; }
        // 3a. Citas
        $dois = array_keys($todos); $citas = [];
        foreach (array_chunk($dois, 40) as $lote) {
            $d = oa('works', ['per-page' => 50, 'select' => 'doi,cited_by_count', 'filter' => 'doi:' . implode('|', array_map(fn($x) => "https://doi.org/$x", $lote))]);
            foreach ($d['results'] as $w) $citas[doi_limpio($w['doi'])] = $w['cited_by_count'] ?? 0;
        }
        $cambios = 0;
        foreach ($D as $k => &$secs) foreach ($secs as &$sec) foreach ($sec as &$z) {
            $c = $citas[doi_limpio($z['doi'] ?? '')] ?? null;
            if ($c !== null && $c > ($z['c'] ?? 0)) { $z['c'] = $c; $cambios++; }
        }
        unset($secs, $sec, $z);
        // 3b. Trabajos nuevos de socios con más de 50 citas. Entran SOLOS en su apartado si cumplen TODO:
        //     - un socio firma con su identificador de OpenAlex, su nombre y su centro del listado de la SEA;
        //     - revista científica, artículo o revisión; término de arcillas en el TÍTULO;
        //     - al menos tantas citas como el trabajo menos citado del apartado.
        //     Si falla algo, se descarta (ante la duda, no se publica). Los rechazados y ocultos de
        //     2-ACTUALIZABLE/ajustes-rankings.js no se vuelven a considerar.
        $aj = leer_js(rtrim($WEB, '/') . '/2-ACTUALIZABLE/ajustes-rankings.js') ?? [];
        $ya = $revisados;
        foreach (array_keys($aj['anadir'] ?? []) as $x) $ya[doi_limpio($x)] = 1;
        $vetados = [];
        foreach (array_merge($aj['rechazar'] ?? [], $aj['ocultar'] ?? []) as $x) { $ya[doi_limpio($x)] = 1; $vetados[doi_limpio($x)] = 1; }
        foreach ($excl as $x) $vetados[doi_limpio($x)] = 1;
        $minimo = function ($L) { $c = []; foreach ($L as $z) if (empty($z['p']) && !empty($z['doi'])) $c[] = $z['c'] ?? 0; return $c ? min($c) : PHP_INT_MAX; };
        $entra = function ($k, $sec, $z) use (&$D, &$todos, $minimo) {
            if (!isset($D[$k][$sec]) || ($z['c'] ?? 0) < $minimo($D[$k][$sec])) return false;
            $D[$k][$sec][] = ['a' => $z['a'], 'y' => $z['y'], 't' => $z['t'], 'r' => $z['r'], 'c' => $z['c'], 'doi' => $z['doi']];
            usort($D[$k][$sec], fn($a, $b) => (empty($b['p']) ? 0 : 1) - (empty($a['p']) ? 0 : 1) ?: ($b['c'] ?? 0) - ($a['c'] ?? 0));
            $todos[$z['doi']] = 1; return true;
        };
        $cand = leer_js("$AUTO/candidatos.js") ?? [];
        $ap = [];   // aprobados a mano antes: se quedan en candidatos.js, porque la web los toma de ahí
        foreach (array_keys($aj['anadir'] ?? []) as $x) $ap[doi_limpio($x)] = 1;
        $nuevos = 0; $descartados = 0;
        foreach ($cand as $doi => $z) {   // la antigua cola de revisión se resuelve con las reglas nuevas
            if (isset($ap[$doi])) { $cand[$doi]['aprobado'] = true; continue; }
            unset($cand[$doi]);
            if (isset($todos[$doi]) || isset($ya[$doi])) continue;
            $descartados++;   // si es válido, la búsqueda de abajo lo vuelve a encontrar y lo comprueba con todas las reglas
        }
        foreach (['aportaciones', 'geologia'] as $k) {
            foreach ($consultas[$k] ?? [] as $sec => $qs) {
                if (!isset($D[$k][$sec])) continue;
                registro("Rankings: buscando trabajos nuevos en $k/$sec");
                foreach ($qs as $q) foreach ($lotesG as $lote) {
                    $d = oa('works', ['per-page' => 25, 'sort' => 'cited_by_count:desc', 'select' => $CAMPOS, 'filter' => 'author.id:' . implode('|', $lote) . ",cited_by_count:>50,type:article|review,title_and_abstract.search:$q"]);
                    foreach ($d['results'] as $w) {
                        $doi = doi_limpio($w['doi'] ?? '');
                        if (!$doi || isset($todos[$doi]) || isset($ya[$doi]) || isset($vetados[$doi])) continue;
                        if (($w['primary_location']['source']['type'] ?? '') !== 'journal') continue;
                        if (!arcilla_titulo($w) || !titulo_consulta($w, $q)) continue;
                        $quien = [];
                        foreach ($w['authorships'] ?? [] as $au) {
                            $s = $porid[basename($au['author']['id'] ?? '')] ?? null;
                            if ($s && nombre_socio($au, $s) && firma_socio($au, $s)) $quien[] = $s['n'];
                        }
                        if (!$quien) { $ya[$doi] = 1; continue; }
                        $au = array_map(fn($x) => $x['author']['display_name'] ?? '', $w['authorships'] ?? []);
                        $z = ['a' => count($au) > 2 ? $au[0] . ' y otros' : implode(' y ', $au), 'y' => $w['publication_year'] ?? null,
                            't' => $w['title'] ?? '', 'r' => $w['primary_location']['source']['display_name'] ?? '', 'c' => $w['cited_by_count'] ?? 0, 'doi' => $doi];
                        if ($entra($k, $sec, $z)) { $nuevos++; registro("Rankings: entra $doi en $sec (" . implode(', ', array_unique($quien)) . ')'); }
                        $ya[$doi] = 1;
                    }
                }
            }
        }
        // citas al día de los candidatos aprobados
        foreach (array_chunk(array_keys($cand), 40) as $lote) {
            $d = oa('works', ['per-page' => 50, 'select' => 'doi,cited_by_count', 'filter' => 'doi:' . implode('|', array_map(fn($x) => "https://doi.org/$x", $lote))]);
            foreach ($d['results'] as $w) { $x = doi_limpio($w['doi']); if (isset($cand[$x])) $cand[$x]['c'] = max($cand[$x]['c'], $w['cited_by_count'] ?? 0); }
        }

        // 3c. Otras contribuciones españolas: se rehace entero. Un trabajo entra solo si cumple TODO:
        //     - más de 200 citas; revista científica; artículo o revisión; término de arcillas en el TÍTULO;
        //     - el primer o el último autor firma con un centro español Y su centro actual (OpenAlex) está en España;
        //     - ningún autor es ni ha sido socio: ni por identificador de OpenAlex ni por parecido de nombre
        //       (nombres-sea.json: socios actuales e históricos);
        //     - no está en los rankings de socios ni en las listas de excluidos, rechazados u ocultos.
        //     Se quedan los 5 más citados de cada apartado. Ante cualquier duda, el trabajo no entra.
        if ($NOMBRES_SEA) {
            $idsSEA = [];
            foreach ($cache as $L) foreach ($L as $x) $idsSEA[$x] = 1;
            $deSocios = [];
            foreach (['aportaciones', 'geologia'] as $k) foreach ($D[$k] as $sec) foreach ($sec as $z) if (!empty($z['doi'])) $deSocios[doi_limpio($z['doi'])] = 1;
            foreach (array_keys($ap) as $x) $deSocios[$x] = 1;
            $prevO = $D['otras']; $O = []; $visto = []; $autCache = [];
            foreach (['aportaciones', 'geologia'] as $k) foreach ($consultas[$k] ?? [] as $sec => $qs) {
                registro("Otras contribuciones: $sec");
                foreach ($qs as $q) {
                    $d = oa('works', ['per-page' => 50, 'sort' => 'cited_by_count:desc', 'select' => 'id,doi,title,publication_year,cited_by_count,type,authorships,primary_location',
                        'filter' => "institutions.country_code:ES,cited_by_count:>200,type:article|review,title_and_abstract.search:$q"]);
                    $pend = [];
                    foreach ($d['results'] as $w) {
                        $doi = doi_limpio($w['doi'] ?? '');
                        if (!$doi || isset($deSocios[$doi]) || isset($vetados[$doi]) || isset($visto["$sec|$doi"])) continue;
                        $visto["$sec|$doi"] = 1;
                        if (($w['primary_location']['source']['type'] ?? '') !== 'journal' || !arcilla_titulo($w) || !titulo_consulta($w, $q)) continue;
                        $A = $w['authorships'] ?? [];
                        if (!$A) continue;
                        $socio = false;
                        foreach ($A as $au) if (isset($idsSEA[basename($au['author']['id'] ?? '')]) || parecido_socio($au['author']['display_name'] ?? '')) { $socio = true; break; }
                        if ($socio) continue;
                        $esES = fn($au) => (bool)array_filter($au['institutions'] ?? [], fn($i) => ($i['country_code'] ?? '') === 'ES');
                        $lider = [];
                        foreach ([$A[0], $A[count($A) - 1]] as $au) if ($esES($au) && !empty($au['author']['id'])) $lider[] = basename($au['author']['id']);
                        if (!$lider) continue;
                        $pend[] = [$w, $doi, array_unique($lider)];
                    }
                    // centro actual de los autores que dirigen (en lote)
                    $faltan = []; foreach ($pend as $p) foreach ($p[2] as $x) if (!isset($autCache[$x])) $faltan[$x] = 1;
                    foreach (array_chunk(array_keys($faltan), 50) as $lote) {
                        $r = oa('authors', ['per-page' => 50, 'select' => 'id,last_known_institutions', 'filter' => 'openalex:' . implode('|', $lote)]);
                        foreach ($r['results'] as $a) $autCache[basename($a['id'])] = (bool)array_filter($a['last_known_institutions'] ?? [], fn($i) => ($i['country_code'] ?? '') === 'ES');
                    }
                    foreach ($pend as [$w, $doi, $lider]) {
                        $ok = false; foreach ($lider as $x) if (!empty($autCache[$x])) $ok = true;
                        if (!$ok) continue;
                        $au = array_map(fn($x) => $x['author']['display_name'] ?? '', $w['authorships']);
                        $O[$sec][$doi] = ['a' => count($au) > 3 ? implode(', ', array_slice($au, 0, 3)) . ' y otros' : (count($au) > 1 ? implode(', ', array_slice($au, 0, -1)) . ' y ' . end($au) : $au[0]),
                            'y' => $w['publication_year'] ?? null, 't' => $w['title'] ?? '', 'r' => $w['primary_location']['source']['display_name'] ?? '', 'c' => $w['cited_by_count'] ?? 0, 'doi' => $doi];
                    }
                }
            }
            $D['otras'] = [];
            foreach ($O as $sec => $L) { $L = array_values($L); usort($L, fn($a, $b) => $b['c'] - $a['c']); $D['otras'][$sec] = array_slice($L, 0, 5); }
            $n0 = 0; foreach ($prevO as $L) $n0 += count($L);
            $n1 = 0; foreach ($D['otras'] as $L) $n1 += count($L);
            if ($n1 < 0.5 * $n0) { registro("Otras contribuciones: $n1 frente a $n0 la vez anterior; parece un fallo, no se cambia otras.js"); $D['otras'] = $prevO; }
            else registro("Otras contribuciones: $n1 trabajos (antes $n0)");
        }
        escribir_js("$AUTO/candidatos.js", 'CANDIDATOS', (object)$cand, 'Candidatos aprobados a mano antes del cambio a la actualización automática (2-ACTUALIZABLE/ajustes-rankings.js, «anadir»). Los trabajos nuevos ya no pasan por aquí: entran solos en los rankings si cumplen todas las comprobaciones.');
        foreach ($F as $k => [$f, $v]) if ($D[$k]) escribir_js("$AUTO/$f", $v, $D[$k], 'Generado automáticamente desde OpenAlex; no editar a mano. Correcciones: 2-ACTUALIZABLE/ajustes-rankings.js');
        registro("Rankings: $cambios citas actualizadas, $nuevos trabajos nuevos de socios publicados, $descartados candidatos antiguos descartados");
    }

    $estado = ['ultima_completa' => date('Y-m-d'), 'fase' => null];
    guardar_json("$DIR/estado.json", $estado);
    registro('Fin: actualización completa');
    try { revisar_enlaces($WEB); } catch (Throwable $e) { registro('Enlaces: error ' . $e->getMessage()); }
} catch (Limite $e) {
    registro('Pausa: ' . $e->getMessage() . '. Se seguirá mañana.');
} catch (Throwable $e) {
    registro('Error: ' . $e->getMessage() . '. Se reintentará mañana.');
}

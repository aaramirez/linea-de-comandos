/* terminal.js — terminal simulada para los laboratorios de «Línea de comandos y PowerShell».
   Sin dependencias, ES2019. Define solo window.cliTerminal. Requiere herramientas/oficina.js (window.cliOficina),
   que se carga antes. Pruebas: node herramientas/test_terminal.js

   MUNDO SIMULADO: usuario «usuario», grupo «ventas», equipo «oficina-pc». Carpeta personal /home/usuario (bash) o
   C:\Users\usuario (powershell); la carpeta de práctica «oficina» está dentro y es el cwd inicial. «Hoy» es
   2026-12-01T09:00:00-05:00. Archivos 644, carpetas 755. Existen además /etc/hosts y ~/.bashrc (bash) o
   C:\Windows\System32\drivers\etc\hosts (powershell). Cada sesión tiene SU PROPIA copia del sistema de archivos.

   API
   cliTerminal.crear({shell:'bash'|'powershell', cwd}) -> sesion
     sesion.ejecutar(linea[, {tty:false}]) -> {salida, error, codigo, etapas, cwd, limpiar?}
        salida/error: texto. codigo: código de salida (bash 0, 1, 2, 127; powershell 0/1 coherente con $?).
        etapas: una por cada comando de la tubería: {comando, entrada, salida, error[, objetos]}; en powershell
        «objetos» es un arreglo de objetos planos con sus propiedades y «tipo» (p. ej. System.IO.FileInfo).
        {tty:false} lista sin comillas ni columnas (como cuando la salida va a una tubería).
     sesion.prompt()   -> texto del prompt actual.   sesion.cwd() -> ruta actual.
     sesion.completar(linea) -> {linea, opciones}  (lo que hace Tab).
     sesion.archivos() -> árbol {nombre, tipo:'carpeta'|'archivo', hijos, actual, oculto, tamano...} para dibujarlo.
     sesion.reiniciar() -> restaura la carpeta de práctica y el cwd.
   cliTerminal.analizar(linea, shell) -> [{tipo:'nombre'|'opcion'|'argumento'|'operador'|'redireccion', texto}]
   cliTerminal.expandir(patron, sesion[, {powershell:true}]) -> nombres que coinciden con un comodín en el cwd
     (reglas de Bash: * no coincide con ocultos ni entra en subcarpetas, ?, [abc], [a-z], distingue mayúsculas;
      con {powershell:true} no distingue mayúsculas).
   cliTerminal.montar(elemento, {shell, cwd, bienvenida, alEjecutar(linea, resultado)}) -> {sesion, ejecutar,
     escribir, enfocar, limpiar, nota}. Widget accesible (role="log", aria-live="polite", <input> con prompt,
     historial con flechas, Tab, clear/Clear-Host). Todo se inserta con textContent. Clases cliT-*.

   EJEMPLO DE USO EN UN LABORATORIO
     <div id="t"></div>
     <script src="oficina.js"></script><script src="terminal.js"></script>
     <script>
       var t = cliTerminal.montar(document.getElementById('t'), {
         shell: 'bash',
         alEjecutar: function (linea, r) { if (/^ls\b/.test(linea) && r.codigo === 0) marcarPaso(1); }
       });
       // Sin interfaz:  var s = cliTerminal.crear({shell:'powershell'}); s.ejecutar('Get-ChildItem *.csv').salida
     </script>

   SOPORTADO (bash): pwd ls(-l -a -R -h -t -r -1 -d) cd cat head tail wc grep(-i -v -c -n -r -E -o -w -m) sort(-n -r -k -t -u)
     uniq(-c) cut tr sed(s///, -n 'Np', 'Nd') echo whoami id hostname date mkdir(-p) touch cp(-r) mv rm(-r -f; -i se rechaza)
     find(-name -iname -type -mtime -size -maxdepth -empty) file du(-sh) man/--help history clear; comillas, \, $VAR, ~, $(…),
     $((…)), comodines, | > >> 2> 2>&1 < && || ;.  tree da «command not found», como en Linux.
   SOPORTADO (powershell): subconjunto de PowerShell 7 con tuberías de objetos: Get-Location Set-Location Get-ChildItem
     Get-Item Get-Content Set-Content Add-Content Out-File Select-String New-Item Copy-Item Move-Item Remove-Item Rename-Item
     Test-Path (-WhatIf, -Confirm que solo describe la pregunta) Measure-Object Import-Csv Export-Csv ConvertTo-Json
     ConvertFrom-Json Where-Object Select-Object Sort-Object Group-Object ForEach-Object Format-Table Format-List
     Get-Member Get-Command Get-Help Get-Date Get-Process(simulado) Get-History Write-Output Write-Host Clear-Host,
     alias habituales, [pscustomobject]@{}, @{n=;e=}, foreach/if, operadores -eq -like -match -split -join -replace -f.
   NO SOPORTADO: bash: awk, jq, chmod, stat, printf, test/[ ]/[[ ]], if/for/while/funciones, expansión de llaves {a,b},
     here-strings, procesos en segundo plano reales, sudo, ssh, pipes con nombre. powershell: funciones propias, try/catch,
     módulos, clases, trabajos, remoting, Invoke-WebRequest, Get-Service y la mayoría de cmdlets fuera de la lista.
   DIFERENCIAS CON LOS SHELLS REALES: el orden alfabético imita una configuración regional es/en; ls entrecomilla nombres
     con espacios como en Linux; en powershell, como en Windows real, un punto inicial no oculta nada (solo el atributo «oculto» lo hace; .preferencias sale sin -Force; con {ocultosPS:'punto'} se imita lo contrario); la versión de
     PowerShell es simulada (7.5.1); las fechas se muestran en formato en-US; Get-Process es una lista inventada; los
     errores de powershell salen en una línea (sin el recuadro «Line |»). */
(function () {
'use strict';

/* ====================================================================
   1. Utilidades: tiempo, colación, tamaños, texto
   ==================================================================== */
var AHORA = Date.UTC(2026, 11, 1, 14, 0, 0);           // 2026-12-01T09:00:00-05:00
var ZONA = -5 * 3600 * 1000;
var DIAS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
var MESES_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function fechaISO(iso) {                                  // «2026-11-27T16:20:00» hora de Quito
  var m = /^(\d+)-(\d+)-(\d+)T(\d+):(\d+):(\d+)/.exec(iso);
  return Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]) - ZONA;
}
function pf(ms) {                                         // partes en hora local (UTC-5)
  var d = new Date(ms + ZONA);
  return { y: d.getUTCFullYear(), mo: d.getUTCMonth(), d: d.getUTCDate(), h: d.getUTCHours(),
           mi: d.getUTCMinutes(), s: d.getUTCSeconds(), ms: d.getUTCMilliseconds(), wd: d.getUTCDay() };
}
function pad(n, w, c) { n = String(n); c = c === undefined ? '0' : c; while (n.length < w) n = c + n; return n; }
function padR(s, w) { s = String(s); while (s.length < w) s += ' '; return s; }
function padL(s, w) { s = String(s); while (s.length < w) s = ' ' + s; return s; }

function utf8Len(s) {
  var n = 0;
  for (var i = 0; i < s.length; i++) {
    var c = s.charCodeAt(i);
    if (c < 0x80) n += 1; else if (c < 0x800) n += 2;
    else if (c >= 0xD800 && c < 0xDC00) { n += 4; i++; } else n += 3;
  }
  return n;
}

function sinAcentos(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, ''); }
function claveCol(s) { return sinAcentos(s).toLowerCase().replace(/[^a-z0-9]/g, ''); }
/* Orden «de configuración regional» (es/en_US.UTF-8): ignora mayúsculas, acentos y signos en la primera pasada. */
function cmpLocale(a, b) {
  if (a === b) return 0;
  var ka = claveCol(a), kb = claveCol(b);
  if (ka < kb) return -1;
  if (ka > kb) return 1;
  var sa = sinAcentos(a), sb = sinAcentos(b);
  if (sa.toLowerCase() !== sb.toLowerCase()) return sa.toLowerCase() < sb.toLowerCase() ? -1 : 1;
  if (sa !== sb) {                                        // minúscula antes que mayúscula
    for (var i = 0; i < sa.length; i++) {
      if (sa[i] !== sb[i]) return sa[i] === sa[i].toLowerCase() ? -1 : 1;
    }
  }
  return a < b ? -1 : 1;
}
function cmpCI(a, b) {                                    // orden ordinal sin mayúsculas (NTFS)
  var x = a.toLowerCase(), y = b.toLowerCase();
  return x < y ? -1 : x > y ? 1 : 0;
}

function humano(n) {                                      // como `ls -h` y `du -h`: redondea hacia arriba
  if (n < 1024) return String(n);
  var u = ['K', 'M', 'G', 'T'], v = n, i = -1;
  do { v /= 1024; i++; } while (v >= 1024 && i < 3);
  var r = v < 10 ? Math.ceil(v * 10) / 10 : Math.ceil(v);
  if (r >= 1024 && i < 3) { r = Math.ceil(r / 1024 * 10) / 10; i++; }
  return (r < 10 ? r.toFixed(1) : String(r)) + u[i];
}

function lineas(texto) {                                  // líneas de un texto, sin la vacía final
  if (texto === '') return [];
  var a = texto.split('\n');
  if (a[a.length - 1] === '') a.pop();
  return a;
}
function unirLineas(a) { return a.length ? a.join('\n') + '\n' : ''; }

/* Fechas con formato .NET (subconjunto) */
function fmtNet(ms, f) {
  var p = pf(ms);
  var h12 = p.h % 12 === 0 ? 12 : p.h % 12;
  if (f.length === 1) {
    var std = { d: 'M/d/yyyy', D: 'dddd, MMMM d, yyyy', t: 'h:mm tt', T: 'h:mm:ss tt', g: 'M/d/yyyy h:mm tt',
                G: 'M/d/yyyy h:mm:ss tt', f: 'dddd, MMMM d, yyyy h:mm tt', F: 'dddd, MMMM d, yyyy h:mm:ss tt',
                s: 'yyyy-MM-ddTHH:mm:ss', u: 'yyyy-MM-dd HH:mm:ssZ', o: 'yyyy-MM-ddTHH:mm:ss.fffffffzzz',
                M: 'MMMM d', m: 'MMMM d', y: 'MMMM yyyy', Y: 'MMMM yyyy' };
    if (std[f]) f = std[f];
  }
  return f.replace(/yyyy|yy|MMMM|MMM|MM|M|dddd|ddd|dd|d|HH|H|hh|h|mm|m|ss|s|tt|fffffff|ffffff|fffff|ffff|fff|ff|f|zzz|K|'[^']*'/g, function (t) {
    switch (t) {
      case 'yyyy': return pad(p.y, 4);
      case 'yy': return pad(p.y % 100, 2);
      case 'MMMM': return MESES_EN[p.mo];
      case 'MMM': return MESES_EN[p.mo].slice(0, 3);
      case 'MM': return pad(p.mo + 1, 2);
      case 'M': return String(p.mo + 1);
      case 'dddd': return DIAS_EN[p.wd];
      case 'ddd': return DIAS_EN[p.wd].slice(0, 3);
      case 'dd': return pad(p.d, 2);
      case 'd': return String(p.d);
      case 'HH': return pad(p.h, 2);
      case 'H': return String(p.h);
      case 'hh': return pad(h12, 2);
      case 'h': return String(h12);
      case 'mm': return pad(p.mi, 2);
      case 'm': return String(p.mi);
      case 'ss': return pad(p.s, 2);
      case 's': return String(p.s);
      case 'tt': return p.h < 12 ? 'AM' : 'PM';
      case 'zzz': return '-05:00';
      case 'K': return '-05:00';
      default:
        if (t[0] === "'") return t.slice(1, -1);
        return pad(Math.floor(p.ms * Math.pow(10, t.length - 3)), t.length).slice(0, t.length);
    }
  });
}
function fechaCorta(ms) { return fmtNet(ms, 'M/d/yyyy h:mm:ss tt'); }
function fechaLarga(ms) { return fmtNet(ms, 'dddd, MMMM d, yyyy h:mm:ss tt'); }

/* ====================================================================
   2. Sistema de archivos simulado (una copia por sesión)
   ==================================================================== */
function nodoD(n, mt) { return { t: 'd', n: n, k: new Map(), mt: mt === undefined ? AHORA : mt, mode: 493, own: 'usuario', grp: 'ventas' }; }
function nodoF(n, data, size, mt) { return { t: 'f', n: n, data: data, size: size, mt: mt === undefined ? AHORA : mt, mode: 420, own: 'usuario', grp: 'ventas', bin: null }; }

function hijo(dir, nombre, ci) {
  var h = dir.k.get(nombre);
  if (h || !ci) return h || null;
  var l = nombre.toLowerCase(), r = null;
  dir.k.forEach(function (v, k) { if (!r && k.toLowerCase() === l) r = v; });
  return r;
}
function hijos(dir) { var a = []; dir.k.forEach(function (v) { a.push(v); }); return a; }

function tamNodo(n) { return n.t === 'd' ? 4096 : n.size; }
function bloquesK(n) { return n.t === 'd' ? 4 : Math.max(0, Math.ceil(n.size / 4096) * 4); }

var DATOS_BIN = { 'foto vitrina.jpg': { kind: 'png', w: 24, h: 16 }, 'logo.png': { kind: 'png', w: 16, h: 16 } };

function construirMundo(shell) {
  var datos = (typeof window !== 'undefined' && window.cliOficina) || (typeof global !== 'undefined' && global.window && global.window.cliOficina);
  if (!datos) throw new Error('cliTerminal: falta cargar oficina.js (window.cliOficina) antes de terminal.js');
  var ps = shell === 'powershell';
  var root = nodoD('');
  function mk(segs, mt) {
    var d = root;
    segs.forEach(function (s) {
      var h = d.k.get(s);
      if (!h) { h = nodoD(s, mt); d.k.set(s, h); }
      d = h;
    });
    return d;
  }
  var home = ps ? ['Users', 'usuario'] : ['home', 'usuario'];
  mk(home);
  var of = mk(home.concat('oficina'), fechaISO('2026-12-01T08:58:00'));
  datos.entradas.forEach(function (e) {
    var partes = e.ruta.split('/');
    var nombre = partes.pop();
    var dir = of;
    partes.forEach(function (s) { var h = dir.k.get(s); if (!h) { h = nodoD(s, fechaISO(e.fecha)); dir.k.set(s, h); } dir = h; });
    if (e.tipo === 'carpeta') {
      var ex = dir.k.get(nombre);
      if (ex) ex.mt = fechaISO(e.fecha); else dir.k.set(nombre, nodoD(nombre, fechaISO(e.fecha)));
    } else {
      var f = nodoF(nombre, e.contenido, e.tam, fechaISO(e.fecha));
      if (e.contenido === null) {
        var hex = (e.inicio || '').split(' ').filter(Boolean);
        f.data = hex.map(function (x) { return String.fromCharCode(parseInt(x, 16)); }).join('');
        f.bin = DATOS_BIN[nombre] || (e.inicio && e.inicio.indexOf('25 50 44 46') === 0 ? { kind: 'pdf' } : { kind: 'bin' });
      }
      dir.k.set(nombre, f);
    }
  });
  var hosts = '127.0.0.1\tlocalhost\n127.0.1.1\toficina-pc\n::1\t\tlocalhost ip6-localhost ip6-loopback\n';
  if (ps) {
    var etc = mk(['Windows', 'System32', 'drivers', 'etc']);
    var h1 = nodoF('hosts', '# Copyright (c) Microsoft Corp.\n# Este es un archivo HOSTS de ejemplo.\n127.0.0.1       localhost\n::1             localhost\n', 114, fechaISO('2026-01-10T08:00:00'));
    h1.own = 'SYSTEM'; h1.grp = 'SYSTEM';
    etc.k.set('hosts', h1);
  } else {
    var e2 = mk(['etc']);
    var h2 = nodoF('hosts', hosts, utf8Len(hosts), fechaISO('2026-01-10T08:00:00'));
    h2.own = 'root'; h2.grp = 'root';
    e2.k.set('hosts', h2);
    var brc = '# ~/.bashrc: se ejecuta en cada terminal interactiva nueva\nalias ll=\'ls -l\'\n';
    mk(home).k.set('.bashrc', nodoF('.bashrc', brc, utf8Len(brc), fechaISO('2026-01-10T08:00:00')));
  }
  return { root: root, home: home, cwd: home.concat('oficina') };
}

function copiarNodo(n) {
  var c = {};
  for (var k in n) if (Object.prototype.hasOwnProperty.call(n, k)) c[k] = n[k];
  if (n.t === 'd') { c.k = new Map(); n.k.forEach(function (v, key) { c.k.set(key, copiarNodo(v)); }); }
  return c;
}


/* ====================================================================
   3. Rutas y operaciones sobre el árbol (dependen de la sesión S)
   ==================================================================== */
function sepRuta(S) { return S.ps ? '\\' : '/'; }
function rutaStr(S, segs) { return S.ps ? 'C:\\' + segs.join('\\') : '/' + segs.join('/'); }
function esPrefijo(a, b) { if (a.length > b.length) return false; for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; }

function partir(S, ruta) {                                // texto → segmentos absolutos
  var r = ruta, base;
  if (S.ps) {
    r = r.replace(/\//g, '\\');
    if (/^[A-Za-z]:/.test(r)) { r = r.slice(2); base = (r[0] === '\\') ? [] : S.cwd.slice(); }
    else if (r[0] === '\\') base = [];
    else if (r === '~' || r.indexOf('~\\') === 0) { base = S.home.slice(); r = r.slice(1); }
    else base = S.cwd.slice();
  } else {
    if (r === '~' || r.indexOf('~/') === 0) { base = S.home.slice(); r = r.slice(1); }
    else if (r[0] === '/') base = [];
    else base = S.cwd.slice();
  }
  var sep = S.ps ? '\\' : '/';
  r.split(sep).forEach(function (s) {
    if (s === '' || s === '.') return;
    if (s === '..') { base.pop(); return; }
    base.push(s);
  });
  return base;
}
function buscar(S, segs) {                                // segmentos → nodo o null
  var n = S.root;
  for (var i = 0; i < segs.length; i++) {
    if (n.t !== 'd') return null;
    n = hijo(n, segs[i], S.ps);
    if (!n) return null;
  }
  return n;
}
function nodoDe(S, ruta) { return buscar(S, partir(S, ruta)); }
function padreDe(S, segs) { return segs.length ? buscar(S, segs.slice(0, -1)) : null; }
function nombreReal(S, segs) {                            // en PowerShell respeta las mayúsculas reales
  if (!S.ps) return segs;
  var n = S.root, out = [];
  for (var i = 0; i < segs.length; i++) {
    var h = n && n.t === 'd' ? hijo(n, segs[i], true) : null;
    out.push(h ? h.n : segs[i]);
    n = h;
  }
  return out;
}
function esCarpetaP(n) { return n && n.t === 'd'; }

function escribir(S, segs, texto, anexar) {               // crea o reemplaza un archivo; devuelve texto de error o null
  var dir = padreDe(S, segs);
  if (!dir || dir.t !== 'd') return 'No such file or directory';
  var nombre = segs[segs.length - 1];
  var f = hijo(dir, nombre, S.ps);
  if (f && f.t === 'd') return 'Is a directory';
  if (!f) { f = nodoF(nombre, '', 0, S.ahora()); dir.k.set(nombre, f); }
  f.data = anexar ? (f.data || '') + texto : texto;
  f.bin = null;
  f.size = utf8Len(f.data);
  f.mt = S.ahora();
  dir.mt = S.ahora();
  return null;
}
function quitar(S, segs) {
  var dir = padreDe(S, segs);
  if (!dir) return;
  var n = hijo(dir, segs[segs.length - 1], S.ps);
  if (n) dir.k.delete(n.n);
  dir.mt = S.ahora();
}
function insertar(S, destSegs, nodo) {                    // pone un nodo (ya copiado) en destSegs
  var dir = padreDe(S, destSegs);
  var nombre = destSegs[destSegs.length - 1];
  nodo.n = nombre;
  dir.k.set(nombre, nodo);
  dir.mt = S.ahora();
}
function contarNodos(n) { var c = 1; if (n.t === 'd') n.k.forEach(function (h) { c += contarNodos(h); }); return c; }

/* ====================================================================
   4. Comodines (glob)
   ==================================================================== */
function claseCar(nombre, c) {
  switch (nombre) {
    case 'alpha': return 'a-zA-Z'; case 'digit': return '0-9'; case 'alnum': return 'a-zA-Z0-9';
    case 'upper': return 'A-Z'; case 'lower': return 'a-z'; case 'space': return ' \\t\\n\\r\\f\\v';
    case 'blank': return ' \\t'; case 'punct': return '!-\\/:-@\\[-`{-~'; case 'xdigit': return '0-9A-Fa-f';
    default: return '';
  }
}
function escRe(c) { return c.replace(/[.*+?^${}()|[\]\\\/-]/g, '\\$&'); }

/* chars: [{c, g}] (g = el carácter es un comodín activo). Devuelve RegExp para un segmento. */
function comodinARegExp(chars, ci) {
  var re = '', i = 0;
  while (i < chars.length) {
    var x = chars[i];
    if (x.g && x.c === '*') { re += '[^]*'; i++; }
    else if (x.g && x.c === '?') { re += '[^]'; i++; }
    else if (x.g && x.c === '[') {
      var j = i + 1, neg = false, cl = '';
      if (j < chars.length && (chars[j].c === '!' || chars[j].c === '^') && chars[j].g) { neg = true; j++; }
      var first = true, ok = false;
      while (j < chars.length) {
        if (chars[j].c === ']' && !first) { ok = true; break; }
        if (chars[j].c === '[' && chars[j + 1] && chars[j + 1].c === ':') {
          var fin = -1;
          for (var q = j + 2; q < chars.length - 1; q++) if (chars[q].c === ':' && chars[q + 1].c === ']') { fin = q; break; }
          if (fin > 0) {
            cl += claseCar(chars.slice(j + 2, fin).map(function (z) { return z.c; }).join(''));
            j = fin + 2; first = false; continue;
          }
        }
        if (chars[j].c === '-' && !first && chars[j + 1] && chars[j + 1].c !== ']') cl += '-';
        else cl += escRe(chars[j].c).replace(/\\-/g, '-');
        first = false; j++;
      }
      if (ok && cl) { re += '[' + (neg ? '^' : '') + cl + ']'; i = j + 1; }
      else { re += '\\['; i++; }
    } else { re += escRe(x.c); i++; }
  }
  return new RegExp('^' + re + '$', ci ? 'i' : '');
}
function tieneComodin(chars) { return chars.some(function (x) { return x.g && (x.c === '*' || x.c === '?' || x.c === '['); }); }

/* Expande un patrón (lista de {c,g}) contra el árbol. Devuelve rutas como se escribieron. */
function globar(S, chars, opt) {
  opt = opt || {};
  var ci = !!opt.ci;
  var segs = [], cur = [];
  chars.forEach(function (x) { if (x.c === '/' || (opt.barra && x.c === '\\')) { segs.push(cur); cur = []; } else cur.push(x); });
  segs.push(cur);
  var absoluta = chars.length && (chars[0].c === '/' || (opt.barra && chars[0].c === '\\'));
  var resultados = [];
  function rec(nodoDir, prefijo, i, rutaSegs) {
    if (i >= segs.length) return;
    var seg = segs[i], ultimo = i === segs.length - 1;
    if (seg.length === 0) {                               // «//» o barra final
      if (ultimo) { resultados.push(prefijo); } else rec(nodoDir, prefijo + '/', i + 1, rutaSegs);
      return;
    }
    if (!tieneComodin(seg)) {
      var lit = seg.map(function (x) { return x.c; }).join('');
      var sig = lit === '.' ? nodoDir : lit === '..' ? buscar(S, rutaSegs.slice(0, -1)) : hijo(nodoDir, lit, ci);
      if (!sig) return;
      var nr = lit === '.' ? rutaSegs : lit === '..' ? rutaSegs.slice(0, -1) : rutaSegs.concat(sig.n);
      var pref = prefijo + lit;
      if (ultimo) { resultados.push(pref); return; }
      if (sig.t === 'd') rec(sig, pref + '/', i + 1, nr);
      return;
    }
    var re = comodinARegExp(seg, ci);
    var puntoLit = seg[0].c === '.';
    hijos(nodoDir).forEach(function (h) {
      if (h.n[0] === '.' && !puntoLit && !opt.ocultos) return;
      if (!re.test(h.n)) return;
      var pref = prefijo + h.n;
      if (ultimo) resultados.push(pref);
      else if (h.t === 'd') rec(h, pref + '/', i + 1, rutaSegs.concat(h.n));
    });
  }
  if (absoluta) rec(S.root, '/', 1, []);
  else rec(buscar(S, S.cwd), '', 0, S.cwd.slice());
  resultados.sort(cmpLocale);
  return resultados;
}
function charsDe(texto, glob) { return texto.split('').map(function (c) { return { c: c, g: glob }; }); }

/* ====================================================================
   5. Bash: análisis léxico y sintáctico
   ==================================================================== */
function errorSintaxis(t) { var e = new Error("bash: syntax error near unexpected token `" + t + "'"); e.codigoBash = 2; return e; }

function leerParen(src, i) {                              // src[i] === '(' ; devuelve índice del ')' que cierra
  var n = 1, j = i + 1;
  while (j < src.length) {
    var c = src[j];
    if (c === "'") { var k = src.indexOf("'", j + 1); if (k < 0) break; j = k; }
    else if (c === '"') { j++; while (j < src.length && src[j] !== '"') { if (src[j] === '\\') j++; j++; } }
    else if (c === '\\') j++;
    else if (c === '(') n++;
    else if (c === ')') { n--; if (n === 0) return j; }
    j++;
  }
  throw Object.assign(new Error('bash: unexpected EOF while looking for matching `)\''), { codigoBash: 2 });
}

function lexBash(src) {
  var i = 0, n = src.length, toks = [];
  function ws(c) { return c === ' ' || c === '\t' || c === '\n' || c === '\r'; }
  function finPalabra(c) { return ws(c) || c === '|' || c === '&' || c === ';' || c === '<' || c === '>'; }
  function dolar(dentroComillas, partes) {                // src[i] === '$'
    var q = dentroComillas, c = src[i + 1];
    if (c === '(') {
      if (src[i + 2] === '(') {
        var f2 = leerParen(src, i + 1);
        partes.push({ t: 'ar', src: src.slice(i + 3, f2 - 1), q: q }); i = f2 + 1; return;
      }
      var f = leerParen(src, i + 1);
      partes.push({ t: 'cmd', src: src.slice(i + 2, f), q: q }); i = f + 1; return;
    }
    if (c === '{') {
      var e = src.indexOf('}', i);
      if (e < 0) throw Object.assign(new Error('bash: ${: bad substitution'), { codigoBash: 1 });
      partes.push({ t: 'var', name: src.slice(i + 2, e), q: q }); i = e + 1; return;
    }
    if (c !== undefined && /[A-Za-z_]/.test(c)) {
      var j = i + 1; while (j < n && /[A-Za-z0-9_]/.test(src[j])) j++;
      partes.push({ t: 'var', name: src.slice(i + 1, j), q: q }); i = j; return;
    }
    if (c !== undefined && /[?$#@*0-9!]/.test(c)) { partes.push({ t: 'var', name: c, q: q }); i += 2; return; }
    partes.push({ t: 'lit', s: '$', q: true }); i++;
  }
  while (i < n) {
    var c = src[i];
    if (ws(c)) { i++; continue; }
    if (c === '#') break;
    var a = i;
    if (src.startsWith('&&', i)) { toks.push({ k: 'op', v: '&&', a: a, b: i += 2 }); continue; }
    if (src.startsWith('||', i)) { toks.push({ k: 'op', v: '||', a: a, b: i += 2 }); continue; }
    if (c === '|') { toks.push({ k: 'op', v: '|', a: a, b: ++i }); continue; }
    if (c === ';') { toks.push({ k: 'op', v: ';', a: a, b: ++i }); continue; }
    if (src.startsWith('&>>', i)) { toks.push({ k: 'redir', fd: 'ambos', modo: '>>', a: a, b: i += 3 }); continue; }
    if (src.startsWith('&>', i)) { toks.push({ k: 'redir', fd: 'ambos', modo: '>', a: a, b: i += 2 }); continue; }
    if (c === '&') { toks.push({ k: 'op', v: '&', a: a, b: ++i }); continue; }
    var m = /^(\d?)(>>|>&|>|<)(\d*)/.exec(src.slice(i, i + 12));
    if (m && (m[1] === '' || true)) {
      var fd = m[1] === '' ? (m[2] === '<' ? 0 : 1) : +m[1];
      if (m[2] === '>&' && m[3] !== '') { toks.push({ k: 'redir', fd: fd, modo: 'dup', destino: +m[3], a: a, b: i += m[0].length }); continue; }
      if (m[2] === '>&') { toks.push({ k: 'redir', fd: 'ambos', modo: '>', a: a, b: i += 2 + m[1].length }); continue; }
      toks.push({ k: 'redir', fd: fd, modo: m[2], a: a, b: i += m[1].length + m[2].length });
      continue;
    }
    var partes = [], lit = '';
    function vaciar() { if (lit !== '') { partes.push({ t: 'lit', s: lit, q: false }); lit = ''; } }
    while (i < n && !finPalabra(src[i])) {
      var ch = src[i];
      if (ch === "'") {
        var e = src.indexOf("'", i + 1);
        if (e < 0) throw Object.assign(new Error("bash: unexpected EOF while looking for matching `''"), { codigoBash: 2 });
        vaciar(); partes.push({ t: 'lit', s: src.slice(i + 1, e), q: true }); i = e + 1;
      } else if (ch === '"') {
        vaciar(); i++;
        var buf = '';
        for (;;) {
          if (i >= n) throw Object.assign(new Error('bash: unexpected EOF while looking for matching `"\''), { codigoBash: 2 });
          var d = src[i];
          if (d === '"') { i++; break; }
          if (d === '\\' && i + 1 < n && '$`"\\'.indexOf(src[i + 1]) >= 0) { buf += src[i + 1]; i += 2; continue; }
          if (d === '$') {
            if (buf) { partes.push({ t: 'lit', s: buf, q: true }); buf = ''; }
            dolar(true, partes); continue;
          }
          if (d === '`') {
            var e2 = src.indexOf('`', i + 1);
            if (e2 < 0) throw Object.assign(new Error('bash: unexpected EOF while looking for matching ``\''), { codigoBash: 2 });
            if (buf) { partes.push({ t: 'lit', s: buf, q: true }); buf = ''; }
            partes.push({ t: 'cmd', src: src.slice(i + 1, e2), q: true }); i = e2 + 1; continue;
          }
          buf += d; i++;
        }
        partes.push({ t: 'lit', s: buf, q: true, vacioOk: true });
      } else if (ch === '\\') {
        if (i + 1 < n) { vaciar(); partes.push({ t: 'lit', s: src[i + 1], q: true }); }
        i += 2;
      } else if (ch === '$') { vaciar(); dolar(false, partes); }
      else if (ch === '`') {
        var e3 = src.indexOf('`', i + 1);
        if (e3 < 0) throw Object.assign(new Error('bash: unexpected EOF while looking for matching ``\''), { codigoBash: 2 });
        vaciar(); partes.push({ t: 'cmd', src: src.slice(i + 1, e3), q: false }); i = e3 + 1;
      } else { lit += ch; i++; }
    }
    vaciar();
    toks.push({ k: 'w', partes: partes, a: a, b: i });
  }
  return toks;
}

function analizarBash(src) {                              // → lista de {tuberia:[cmd], conn}
  var toks = lexBash(src), lista = [], pipe = [], cmd = null, pend = null;
  function nuevoCmd() { return { palabras: [], redirs: [], asigs: [], a: -1, b: -1 }; }
  function cerrarCmd(sigTok) {
    if (!cmd || (cmd.palabras.length === 0 && cmd.redirs.length === 0 && cmd.asigs.length === 0)) {
      throw errorSintaxis(sigTok ? (sigTok.v || 'newline') : 'newline');
    }
    pipe.push(cmd); cmd = null;
  }
  for (var i = 0; i < toks.length; i++) {
    var t = toks[i];
    if (t.k === 'w') {
      if (pend) { pend.destino = t; cmd.redirs.push(pend); pend = null; if (cmd.b < t.b) cmd.b = t.b; continue; }
      if (!cmd) cmd = nuevoCmd();
      if (cmd.a < 0) cmd.a = t.a;
      cmd.b = t.b;
      var p0 = t.partes[0];
      if (cmd.palabras.length === 0 && p0 && p0.t === 'lit' && !p0.q && /^[A-Za-z_][A-Za-z0-9_]*=/.test(p0.s)) {
        var ix = p0.s.indexOf('=');
        var resto = t.partes.slice();
        resto[0] = { t: 'lit', s: p0.s.slice(ix + 1), q: false };
        cmd.asigs.push({ nombre: p0.s.slice(0, ix), palabra: { partes: resto } });
      } else cmd.palabras.push(t);
    } else if (t.k === 'redir') {
      if (pend) throw errorSintaxis('>');
      if (!cmd) cmd = nuevoCmd();
      if (cmd.a < 0) cmd.a = t.a;
      cmd.b = t.b;
      if (t.modo === 'dup') cmd.redirs.push(t); else pend = t;
    } else {                                              // operador
      if (pend) throw errorSintaxis(t.v);
      if (t.v === '&' && !cmd && pipe.length === 0) throw errorSintaxis('&');
      cerrarCmd(t);
      if (t.v === '|') continue;
      lista.push({ tuberia: pipe, conn: t.v === '&' ? ';' : t.v }); pipe = [];
    }
  }
  if (pend) throw errorSintaxis('newline');
  if (cmd) cerrarCmd(null);
  if (pipe.length) lista.push({ tuberia: pipe, conn: ';' });
  else if (lista.length && (lista[lista.length - 1].conn === '&&' || lista[lista.length - 1].conn === '||')) throw errorSintaxis('newline');
  return lista;
}


/* ====================================================================
   6. Bash: expansión y ejecución
   ==================================================================== */
function valorVar(S, nombre) {
  switch (nombre) {
    case '?': return String(S.status);
    case '$': return '4242';
    case '#': return '0';
    case '@': case '*': return '';
    case '0': return 'bash';
    case '!': return '';
  }
  var m = /^([A-Za-z_][A-Za-z0-9_]*):-(.*)$/.exec(nombre);
  if (m) { var v = S.env.get(m[1]); return v === undefined || v === '' ? m[2] : v; }
  var v2 = S.env.get(nombre);
  return v2 === undefined ? '' : v2;
}
function aritmetica(S, expr) {
  var e = expr.replace(/\$?([A-Za-z_][A-Za-z0-9_]*)/g, function (_, n) { var v = parseInt(S.env.get(n), 10); return isNaN(v) ? '0' : String(v); });
  if (!/^[\d\s+\-*\/%()]+$/.test(e)) return '0';
  try { return String(Math.trunc(Function('"use strict";return (' + e + ')')())); } catch (x) { return '0'; }
}

function expandirPalabra(S, palabra, opt) {              // → lista de cadenas
  var campos = [{ ch: [], q: false }];
  function act() { return campos[campos.length - 1]; }
  function nuevo() { campos.push({ ch: [], q: false }); }
  palabra.partes.forEach(function (p, idx) {
    if (p.t === 'lit') {
      var s = p.s;
      if (!p.q && idx === 0 && s[0] === '~' && (s.length === 1 || s[1] === '/')) {
        act().ch.push.apply(act().ch, charsDe(rutaStr(S, S.home) + s.slice(1), false));
        act().q = true;
        return;
      }
      if (p.q) act().q = true;
      act().ch.push.apply(act().ch, charsDe(s, !p.q));
      return;
    }
    var valor;
    if (p.t === 'var') valor = valorVar(S, p.name);
    else if (p.t === 'ar') valor = aritmetica(S, p.src);
    else valor = S.sustituir(p.src);
    if (p.q) { act().q = true; act().ch.push.apply(act().ch, charsDe(valor, false)); return; }
    if (valor === '') return;
    valor.split(/[ \t\n]+/).forEach(function (t, i) {
      if (i > 0) nuevo();
      if (t !== '') act().ch.push.apply(act().ch, charsDe(t, true));
    });
  });
  var salida = [];
  campos.forEach(function (c) {
    if (!c.ch.length && !c.q) return;
    if (!opt || !opt.sinGlob) {
      if (tieneComodin(c.ch)) {
        var r = globar(S, c.ch, {});
        if (r.length) { r.forEach(function (x) { salida.push(x); }); return; }
      }
    }
    salida.push(c.ch.map(function (x) { return x.c; }).join(''));
  });
  return salida;
}

var STDOUT_D = { k: 'std' }, STDERR_D = { k: 'err' };

function correrSimple(S, cmd, entrada, ctxT, linea) {
  var res = { salida: '', error: '', code: 0, vis: [] };
  var fdmap = { 1: STDOUT_D, 2: STDERR_D };
  var archivos = [];
  var stdin = entrada;
  function errTerm(t) { res.error += t; res.vis.push({ c: 'err', t: t }); }
  // asignaciones
  var asigs = cmd.asigs.map(function (a) { return { nombre: a.nombre, valor: expandirPalabra(S, a.palabra, { sinGlob: true }).join(' ') }; });
  var args = [];
  cmd.palabras.forEach(function (w) { args = args.concat(expandirPalabra(S, w)); });
  // redirecciones
  for (var i = 0; i < cmd.redirs.length; i++) {
    var r = cmd.redirs[i];
    if (r.modo === 'dup') { fdmap[r.fd] = fdmap[r.destino] || fdmap[1]; continue; }
    var campos = expandirPalabra(S, r.destino, { sinGlob: true });
    var texto = campos[0] === undefined ? '' : campos[0];
    if (campos.length > 1 || texto === '') {
      errTerm('bash: ' + r.destino.partes.map(function (p) { return p.s || '$' + (p.name || ''); }).join('') + ': ambiguous redirect\n');
      res.code = 1; return res;
    }
    if (r.modo === '<') {
      var nd = nodoDe(S, texto);
      if (!nd) { errTerm('bash: ' + texto + ': No such file or directory\n'); res.code = 1; return res; }
      if (nd.t === 'd') { stdin = ''; continue; }
      stdin = nd.data || '';
      continue;
    }
    var dest;
    if (texto === '/dev/null') dest = { k: 'null' };
    else {
      var segs = partir(S, texto), nd2 = buscar(S, segs), pd = padreDe(S, segs);
      if (!pd || pd.t !== 'd') { errTerm('bash: ' + texto + ': No such file or directory\n'); res.code = 1; return res; }
      if (nd2 && nd2.t === 'd') { errTerm('bash: ' + texto + ': Is a directory\n'); res.code = 1; return res; }
      dest = { k: 'file', segs: segs, buf: '' };
      if (r.modo === '>') escribir(S, segs, '', false); else if (!nd2) escribir(S, segs, '', false);
      archivos.push(dest);
    }
    if (r.fd === 'ambos') { fdmap[1] = dest; fdmap[2] = dest; } else fdmap[r.fd] = dest;
  }
  var seq = [];
  var ctx = {
    S: S, args: args.slice(1), nombre: args[0], stdin: stdin === null || stdin === undefined ? '' : stdin,
    hayStdin: stdin !== null && stdin !== undefined,
    tty: !!ctxT.tty && fdmap[1] === STDOUT_D,
    out: function (t) { seq.push({ fd: 1, t: t }); },
    err: function (t) { seq.push({ fd: 2, t: t }); }
  };
  var code = 0;
  if (args.length === 0) {
    asigs.forEach(function (a) { S.env.set(a.nombre, a.valor); });
  } else {
    var guardado = {};
    asigs.forEach(function (a) { guardado[a.nombre] = S.env.get(a.nombre); S.env.set(a.nombre, a.valor); });
    var f = BASH_CMDS[args[0]];
    if (f) { code = f(ctx); if (typeof code !== 'number') code = 0; }
    else if (args[0].indexOf('/') >= 0) {
      var nd3 = nodoDe(S, args[0]);
      if (!nd3) { ctx.err('bash: ' + args[0] + ': No such file or directory\n'); code = 127; }
      else if (nd3.t === 'd') { ctx.err('bash: ' + args[0] + ': Is a directory\n'); code = 126; }
      else { ctx.err('bash: ' + args[0] + ': Permission denied\n'); code = 126; }
    } else { ctx.err('bash: ' + args[0] + ': command not found\n'); code = 127; }
    asigs.forEach(function (a) { if (guardado[a.nombre] === undefined) S.env.delete(a.nombre); else S.env.set(a.nombre, guardado[a.nombre]); });
  }
  res.code = code;
  if (ctx.limpiar) res.limpiar = true;
  seq.forEach(function (it) {
    var d = fdmap[it.fd];
    if (d === STDOUT_D) { res.salida += it.t; if (ctxT.ultimo) res.vis.push({ c: 'out', t: it.t }); }
    else if (d === STDERR_D) { res.error += it.t; res.vis.push({ c: 'err', t: it.t }); }
    else if (d.k === 'file') d.buf += it.t;
  });
  archivos.forEach(function (d) { if (d.buf) escribir(S, d.segs, d.buf, true); });
  return res;
}

function correrTuberia(S, cmds, R, opt, linea) {
  var entrada = null, stages = [], code = 0;
  for (var i = 0; i < cmds.length; i++) {
    var ultimo = i === cmds.length - 1;
    var r = correrSimple(S, cmds[i], entrada, { tty: opt.tty && ultimo, ultimo: ultimo }, linea);
    stages.push({ comando: linea.slice(cmds[i].a, cmds[i].b).trim(), entrada: entrada === null ? '' : entrada, salida: r.salida, error: r.error });
    r.vis.forEach(function (v) { R.partes.push(v); });
    if (r.limpiar) R.limpiar = true;
    entrada = r.salida;
    code = r.code;
    S.status = code;
  }
  return { code: code, stages: stages };
}

function ejecutarBash(S, linea, opt) {
  var R = { partes: [], etapas: [], codigo: 0 };
  var prev = S.cur; S.cur = R;
  try {
    var lista;
    try { lista = analizarBash(linea); }
    catch (e) {
      if (e.codigoBash === undefined) throw e;
      R.partes.push({ c: 'err', t: e.message + '\n' });
      S.status = e.codigoBash; R.codigo = e.codigoBash;
      return R;
    }
    var ultimoCodigo = 0, saltar = null, ultEtapas = null;
    for (var i = 0; i < lista.length; i++) {
      var it = lista[i];
      var prevConn = i > 0 ? lista[i - 1].conn : ';';
      if ((prevConn === '&&' && S.status !== 0) || (prevConn === '||' && S.status === 0)) continue;
      var r = correrTuberia(S, it.tuberia, R, opt, linea);
      ultimoCodigo = r.code;
      if (!ultEtapas || r.stages.length > 1 || ultEtapas.length <= 1) ultEtapas = r.stages;
    }
    R.codigo = S.status;
    R.etapas = ultEtapas || [];
    return R;
  } finally { S.cur = prev; }
}

/* ====================================================================
   7. Bash: opciones, ayuda y comandos
   ==================================================================== */
var AYUDA = {
  pwd: ['pwd', 'Muestra la ruta de la carpeta donde estás.', []],
  ls: ['ls [OPCIÓN]... [ARCHIVO]...', 'Lista el contenido de una carpeta.', ['-l|formato largo: permisos, dueño, tamaño y fecha', '-a|incluye los ocultos (empiezan con punto)', '-R|entra en las subcarpetas', '-h|tamaños legibles (con -l)', '-t|ordena por fecha, lo más nuevo primero', '-r|invierte el orden', '-1|un nombre por línea']],
  cd: ['cd [CARPETA]', 'Cambia de carpeta. «cd» solo te lleva a tu carpeta personal; «cd -» vuelve a la anterior; «cd ..» sube un nivel.', []],
  cat: ['cat [ARCHIVO]...', 'Muestra el contenido de uno o más archivos.', ['-n|numera las líneas']],
  head: ['head [-n N] [ARCHIVO]...', 'Muestra las primeras líneas (10 por omisión).', ['-n N|cuántas líneas']],
  tail: ['tail [-n N] [ARCHIVO]...', 'Muestra las últimas líneas (10 por omisión).', ['-n N|cuántas líneas; -n +N empieza en la línea N']],
  wc: ['wc [-lwc] [ARCHIVO]...', 'Cuenta líneas, palabras y bytes.', ['-l|solo líneas', '-w|solo palabras', '-c|solo bytes']],
  grep: ['grep [OPCIÓN]... PATRÓN [ARCHIVO]...', 'Muestra las líneas que contienen el patrón.', ['-i|ignora mayúsculas', '-v|invierte: las que NO coinciden', '-c|solo cuenta las líneas', '-n|numera las líneas', '-r|busca dentro de las carpetas', '-E|expresiones regulares extendidas', '-o|muestra solo la parte que coincide', '-w|palabra completa']],
  sort: ['sort [OPCIÓN]... [ARCHIVO]...', 'Ordena las líneas.', ['-n|orden numérico', '-r|de mayor a menor', '-k N|ordena por la columna N', '-t X|separador de columnas', '-u|quita repetidas']],
  uniq: ['uniq [-c] [ARCHIVO]', 'Colapsa líneas iguales y CONSECUTIVAS (por eso se usa después de sort).', ['-c|antepone cuántas veces aparece']],
  cut: ['cut -d SEP -f LISTA [ARCHIVO]...', 'Recorta columnas de cada línea.', ['-d SEP|el separador', '-f LISTA|las columnas, p. ej. 1,3 o 2-']],
  tr: ['tr [-ds] CONJUNTO1 [CONJUNTO2]', 'Cambia o borra caracteres de la entrada estándar.', ['-d|borra los caracteres', '-s|junta repetidos']],
  sed: ['sed [-n] [-E] -e SCRIPT [ARCHIVO]...', 'Edita el texto al pasar. Aquí: s/viejo/nuevo/[g], p y d.', []],
  echo: ['echo [-n] [TEXTO]...', 'Escribe el texto en la salida.', ['-n|sin salto de línea final']],
  whoami: ['whoami', 'Muestra tu nombre de usuario.', []],
  id: ['id', 'Muestra tu identidad: usuario y grupos.', []],
  hostname: ['hostname', 'Muestra el nombre del equipo.', []],
  mkdir: ['mkdir [-p] CARPETA...', 'Crea carpetas.', ['-p|crea también las intermedias y no falla si ya existe']],
  touch: ['touch ARCHIVO...', 'Crea un archivo vacío o actualiza su fecha.', []],
  cp: ['cp [-r] ORIGEN... DESTINO', 'Copia archivos (y carpetas con -r).', ['-r|copia carpetas completas']],
  mv: ['mv ORIGEN... DESTINO', 'Mueve o renombra.', []],
  rm: ['rm [-rf] ARCHIVO...', 'Borra. No hay papelera: lo borrado no vuelve.', ['-r|borra carpetas y su contenido', '-f|no se queja de lo que no existe']],
  find: ['find [RUTA]... [CRITERIOS]', 'Busca archivos por nombre, tipo, fecha o tamaño.', ['-name PAT|por nombre (respeta mayúsculas)', '-iname PAT|por nombre sin distinguir mayúsculas', '-type f|d|solo archivos (f) o carpetas (d)', '-mtime -N|modificados hace menos de N días', '-size +N[kMG]|más grandes que N']],
  file: ['file ARCHIVO...', 'Dice qué tipo de contenido tiene un archivo, sin fijarse en el nombre.', []],
  du: ['du [-sh] [RUTA]...', 'Muestra cuánto espacio ocupa.', ['-s|solo el total', '-h|tamaños legibles']],
  man: ['man COMANDO', 'Muestra el manual de un comando (aquí, una ayuda breve).', []],
  history: ['history', 'Lista los comandos que escribiste en esta sesión.', []],
  clear: ['clear', 'Limpia la pantalla.', []],
  date: ['date [+FORMATO]', 'Muestra la fecha y hora.', []],
  export: ['export NOMBRE=valor', 'Define una variable de entorno.', []]
};
function textoAyuda(cmd, comoMan) {
  var a = AYUDA[cmd];
  if (!a) return null;
  var t = '';
  if (comoMan) {
    t += cmd.toUpperCase() + '(1)                       Terminal simulada                       ' + cmd.toUpperCase() + '(1)\n\nNOMBRE\n       ' + cmd + ' - ' + a[1] + '\n\nSINOPSIS\n       ' + a[0] + '\n';
    if (a[2].length) { t += '\nOPCIONES\n'; a[2].forEach(function (o) { var p = o.split('|'); t += '       ' + p[0] + '\n              ' + p[1] + '\n'; }); }
    t += '\n(Ayuda breve de la terminal simulada. En tu computador, «man ' + cmd + '» muestra el manual completo.)\n';
  } else {
    t += 'Uso: ' + a[0] + '\n' + a[1] + '\n';
    if (a[2].length) { t += '\n'; a[2].forEach(function (o) { var p = o.split('|'); t += '  ' + padR(p[0], 10) + ' ' + p[1] + '\n'; }); }
  }
  return t;
}

/* Analizador de opciones al estilo GNU. spec: {corto:'la', valor:'nfk', largo:{all:'a'}, num:false} */
function opciones(c, nombre, args, spec) {
  var o = {}, resto = [], i = 0, fin = false;
  function trampa(msg) { c.err(nombre + ': ' + msg + '\nTry \'' + nombre + ' --help\' for more information.\n'); return null; }
  for (; i < args.length; i++) {
    var a = args[i];
    if (fin || a === '-' || a[0] !== '-' || a.length === 1) { resto.push(a); continue; }
    if (a === '--') { fin = true; continue; }
    if (a.slice(0, 2) === '--') {
      var eq = a.indexOf('='), nm = eq < 0 ? a.slice(2) : a.slice(2, eq), val = eq < 0 ? null : a.slice(eq + 1);
      if (nm === 'help') { o.help = true; continue; }
      if (spec.ign && spec.ign.indexOf(nm) >= 0) continue;
      var m = spec.largo && spec.largo[nm];
      if (m === undefined && spec.largo) {                      // abreviatura única
        var cand = Object.keys(spec.largo).filter(function (k) { return k.indexOf(nm) === 0; });
        if (cand.length === 1) m = spec.largo[cand[0]];
      }
      if (m === undefined) return trampa("unrecognized option '" + a + "'");
      if (spec.valor && spec.valor.indexOf(m) >= 0) {
        if (val === null) { if (i + 1 >= args.length) return trampa("option '--" + nm + "' requires an argument"); val = args[++i]; }
        o[m] = val;
      } else o[m] = true;
      continue;
    }
    if (spec.num && /^-\d+$/.test(a)) { o.n = a.slice(1); continue; }
    for (var j = 1; j < a.length; j++) {
      var ch = a[j];
      if (spec.valor && spec.valor.indexOf(ch) >= 0) {
        var v = a.slice(j + 1);
        if (v === '') { if (i + 1 >= args.length) return trampa("option requires an argument -- '" + ch + "'"); v = args[++i]; }
        o[ch] = v; break;
      } else if (spec.corto && spec.corto.indexOf(ch) >= 0) o[ch] = true;
      else return trampa("invalid option -- '" + ch + "'");
    }
  }
  o._ = resto;
  return o;
}
function conAyuda(c, nombre, o) { if (o.help) { c.out(textoAyuda(nombre)); return true; } return false; }

function leerEntradas(c, nombre, files, op) {            // → lista de {nombre, texto, nodo} ; marca c._falla
  var out = [];
  if (!files.length) return [{ nombre: '-', texto: c.stdin, nodo: null }];
  files.forEach(function (f) {
    if (f === '-') { out.push({ nombre: '-', texto: c.stdin, nodo: null }); return; }
    var n = nodoDe(c.S, f);
    if (!n) { c.err(op && op.noAbrir ? nombre + ': cannot open \'' + f + '\' for reading: No such file or directory\n' : nombre + ': ' + f + ': No such file or directory\n'); c._falla = true; return; }
    if (n.t === 'd') { c.err(nombre + ': ' + f + ': Is a directory\n'); c._falla = true; return; }
    out.push({ nombre: f, texto: n.data || '', nodo: n });
  });
  return out;
}

/* ---- ls ---- */
function modoStr(n) {
  var m = n.mode, s = n.t === 'd' ? 'd' : '-';
  var t = 'rwxrwxrwx';
  for (var i = 0; i < 9; i++) s += (m & (256 >> i)) ? t[i] : '-';
  return s;
}
function fechaLs(ms) {
  var p = pf(ms), antiguo = AHORA - ms > 15778476000 || ms > AHORA + 3600000;
  var base = MESES_EN[p.mo].slice(0, 3) + ' ' + padL(p.d, 2) + ' ';
  return base + (antiguo ? ' ' + p.y : pad(p.h, 2) + ':' + pad(p.mi, 2));
}
function necesitaComillas(s) { return /[^A-Za-z0-9_.,+\-\/:=@%¡-￿]/.test(s) || s[0] === '~' || s[0] === '#' || s === ''; }
function comillar(s) { return s.indexOf("'") >= 0 && !/["$`\\!]/.test(s) ? '"' + s + '"' : "'" + s.replace(/'/g, "'\\''") + "'"; }

function listarEntradas(c, entradas, o, tty) {           // entradas: [{n (nombre a mostrar), nodo}]
  var ordenar = o.S ? function (a, b) { return tamNodo(b.nodo) - tamNodo(a.nodo) || cmpLocale(a.n, b.n); }
    : o.t ? function (a, b) { return b.nodo.mt - a.nodo.mt || cmpLocale(a.n, b.n); }
    : function (a, b) { return cmpLocale(a.n, b.n); };
  entradas = entradas.slice().sort(ordenar);
  if (o.r) entradas.reverse();
  var alg = tty && entradas.some(function (e) { return necesitaComillas(e.n); });
  entradas.forEach(function (e) {
    var q = tty && necesitaComillas(e.n);
    e.vis = q ? comillar(e.n) : (alg ? ' ' + e.n : e.n);
  });
  if (o.l) {
    var filas = entradas.map(function (e) {
      var nd = e.nodo, enl = nd.t === 'd' ? 2 + hijos(nd).filter(function (h) { return h.t === 'd'; }).length : 1;
      return [modoStr(nd), String(enl), nd.own, nd.grp, o.h ? humano(tamNodo(nd)) : String(tamNodo(nd)), fechaLs(nd.mt), e.vis];
    });
    var w = [0, 1, 2, 3, 4].map(function (i) { return Math.max.apply(null, filas.map(function (f) { return f[i].length; }).concat([0])); });
    filas.forEach(function (f) {
      c.out(f[0] + ' ' + padL(f[1], w[1]) + ' ' + padR(f[2], w[2]) + ' ' + padR(f[3], w[3]) + ' ' + padL(f[4], w[4]) + ' ' + f[5] + ' ' + f[6] + '\n');
    });
    return;
  }
  if (!tty || o['1']) { entradas.forEach(function (e) { c.out(e.vis + '\n'); }); return; }
  var n = entradas.length; if (!n) return;
  var anchoT = 80, nombres = entradas.map(function (e) { return e.vis; });
  for (var cols = Math.min(n, Math.floor(anchoT / 3)); cols >= 1; cols--) {
    var filasN = Math.ceil(n / cols), anchos = [], tot = 0, ok = true;
    for (var j = 0; j < cols; j++) {
      var mx = 0;
      for (var r = 0; r < filasN; r++) { var k = j * filasN + r; if (k < n) mx = Math.max(mx, nombres[k].length); }
      anchos.push(mx); tot += mx + (j ? 2 : 0);
    }
    if (tot <= anchoT || cols === 1) {
      for (var r2 = 0; r2 < filasN; r2++) {
        var linea = '';
        for (var j2 = 0; j2 < cols; j2++) {
          var k2 = j2 * filasN + r2; if (k2 >= n) break;
          var nom = nombres[k2], ult = (j2 + 1) * filasN + r2 >= n;
          linea += ult ? nom : padR(nom, anchos[j2] + 2);
        }
        c.out(linea.replace(/\s+$/, '') + '\n');
      }
      return;
    }
  }
}
function totalK(entradas, o) { var t = 0; entradas.forEach(function (e) { t += bloquesK(e.nodo); }); return o.h ? humano(t * 1024) : String(t); }

function lsListarCarpeta(c, o, nodo, ruta, nombreMostrado, tty, encabezado, ultimo) {
  var S = c.S;
  var kids = hijos(nodo).filter(function (h) { return o.a || o.A || h.n[0] !== '.'; }).map(function (h) { return { n: h.n, nodo: h }; });
  if (o.a) {
    var segs = partir(S, ruta), pd = segs.length ? buscar(S, segs.slice(0, -1)) : nodo;
    kids.push({ n: '.', nodo: nodo }); kids.push({ n: '..', nodo: pd || nodo });
  }
  if (encabezado) c.out(nombreMostrado + ':\n');
  if (o.l) c.out('total ' + totalK(kids, o) + '\n');
  listarEntradas(c, kids, o, tty);
  if (o.R) {
    var sub = kids.filter(function (k) { return k.nodo.t === 'd' && k.n !== '.' && k.n !== '..'; });
    sub.sort(function (a, b) { return cmpLocale(a.n, b.n); });
    sub.forEach(function (k) {
      c.out('\n');
      var hijoRuta = (ruta === '.' ? '.' : ruta.replace(/\/$/, '')) + '/' + k.n;
      lsListarCarpeta(c, o, k.nodo, hijoRuta, (nombreMostrado.replace(/\/$/, '')) + '/' + k.n, tty, true);
    });
  }
}

/* ---- tabla de comandos ---- */
var BASH_CMDS = {};

BASH_CMDS.pwd = function (c) { if (conAyuda(c, 'pwd', opciones(c, 'pwd', c.args, { corto: 'LP' }) || {})) return 0; c.out(rutaStr(c.S, c.S.cwd) + '\n'); return 0; };

BASH_CMDS.cd = function (c) {
  var S = c.S, a = c.args.filter(function (x) { return x !== '--'; });
  if (a.length > 1) { c.err('bash: cd: too many arguments\n'); return 1; }
  var dest = a.length ? a[0] : '~', imprimir = false;
  if (dest === '-') { if (!S.oldpwd) { c.err('bash: cd: OLDPWD not set\n'); return 1; } dest = rutaStr(S, S.oldpwd); imprimir = true; }
  var segs = partir(S, dest), n = buscar(S, segs);
  if (!n) { c.err('bash: cd: ' + (a[0] || dest) + ': No such file or directory\n'); return 1; }
  if (n.t !== 'd') { c.err('bash: cd: ' + a[0] + ': Not a directory\n'); return 1; }
  S.oldpwd = S.cwd; S.cwd = segs; S.sincronizar();
  if (imprimir) c.out(rutaStr(S, segs) + '\n');
  return 0;
};

BASH_CMDS.echo = function (c) {
  var args = c.args, nl = true, esc = false;
  while (args.length && /^-[neE]+$/.test(args[0])) { if (args[0].indexOf('n') >= 0) nl = false; if (args[0].indexOf('e') >= 0) esc = true; args = args.slice(1); }
  var t = args.join(' ');
  if (esc) t = t.replace(/\\(n|t|\\|r)/g, function (_, x) { return x === 'n' ? '\n' : x === 't' ? '\t' : x === 'r' ? '\r' : '\\'; });
  c.out(t + (nl ? '\n' : '')); return 0;
};
BASH_CMDS.true = function () { return 0; };
BASH_CMDS.false = function () { return 1; };
BASH_CMDS.clear = function (c) { c.limpiar = true; return 0; };
BASH_CMDS.whoami = function (c) { c.out('usuario\n'); return 0; };
BASH_CMDS.hostname = function (c) { c.out('oficina-pc\n'); return 0; };
BASH_CMDS.id = function (c) { c.out('uid=1000(usuario) gid=1000(ventas) groups=1000(ventas)\n'); return 0; };
BASH_CMDS.history = function (c) {
  c.S.historial.forEach(function (l, i) { c.out(padL(i + 1, 5) + '  ' + l + '\n'); });
  return 0;
};
BASH_CMDS.export = function (c) {
  c.args.forEach(function (a) { var i = a.indexOf('='); if (i > 0) c.S.env.set(a.slice(0, i), a.slice(i + 1)); });
  return 0;
};
BASH_CMDS.date = function (c) {
  var f = c.args[0], t = AHORA;
  if (f && f[0] === '+') {
    var p = pf(t);
    c.out(f.slice(1).replace(/%([YmdHMSAaBbFTyjZ%e])/g, function (_, x) {
      switch (x) {
        case 'Y': return String(p.y); case 'm': return pad(p.mo + 1, 2); case 'd': return pad(p.d, 2); case 'e': return padL(p.d, 2);
        case 'H': return pad(p.h, 2); case 'M': return pad(p.mi, 2); case 'S': return pad(p.s, 2);
        case 'A': return DIAS_EN[p.wd]; case 'a': return DIAS_EN[p.wd].slice(0, 3);
        case 'B': return MESES_EN[p.mo]; case 'b': return MESES_EN[p.mo].slice(0, 3);
        case 'F': return p.y + '-' + pad(p.mo + 1, 2) + '-' + pad(p.d, 2); case 'T': return pad(p.h, 2) + ':' + pad(p.mi, 2) + ':' + pad(p.s, 2);
        case 'y': return pad(p.y % 100, 2); case 'Z': return '-05'; case '%': return '%';
        case 'j': return pad(Math.floor((Date.UTC(p.y, p.mo, p.d) - Date.UTC(p.y, 0, 1)) / 86400000) + 1, 3);
      }
    }) + '\n');
  } else c.out(fmtNet(t, 'ddd MMM ') + padL(pf(t).d, 2) + fmtNet(t, ' HH:mm:ss') + ' -05 ' + pf(t).y + '\n');
  return 0;
};

BASH_CMDS.man = function (c) {
  if (!c.args.length) { c.err('What manual page do you want?\nFor example, try \'man man\'.\n'); return 1; }
  var t = textoAyuda(c.args[0], true);
  if (!t) { c.err('No manual entry for ' + c.args[0] + '\n'); return 16; }
  c.out(t); return 0;
};

BASH_CMDS.ls = function (c) {
  var o = opciones(c, 'ls', c.args, { corto: 'lAaRhtr1dFSGL', largo: { all: 'a', 'almost-all': 'A', recursive: 'R', 'human-readable': 'h', reverse: 'r', directory: 'd' }, ign: ['color', 'group-directories-first'] });
  if (!o) return 2;
  if (conAyuda(c, 'ls', o)) return 0;
  var S = c.S, tty = c.tty, falla = 0;
  var ops = o._.length ? o._ : ['.'];
  var archivos = [], carpetas = [];
  ops.forEach(function (p) {
    var n = nodoDe(S, p);
    if (!n) { c.err("ls: cannot access '" + p + "': No such file or directory\n"); falla = 2; return; }
    if (n.t === 'd' && !o.d) carpetas.push({ p: p, n: n }); else archivos.push({ n: p, nodo: n });
  });
  if (archivos.length) listarEntradas(c, archivos, o, tty);
  carpetas.sort(function (a, b) { return cmpLocale(a.p, b.p); });
  carpetas.forEach(function (d, i) {
    if (i > 0 || archivos.length) c.out('\n');
    lsListarCarpeta(c, o, d.n, d.p, d.p, tty, ops.length > 1 || o.R);
  });
  return falla;
};

BASH_CMDS.cat = function (c) {
  var o = opciones(c, 'cat', c.args, { corto: 'nAEbs' }); if (!o) return 1;
  if (conAyuda(c, 'cat', o)) return 0;
  var ent = leerEntradas(c, 'cat', o._), k = 0;
  ent.forEach(function (e) {
    if (o.n) lineas(e.texto).forEach(function (l) { c.out(padL(++k, 6) + '\t' + l + '\n'); });
    else c.out(e.texto);
  });
  return c._falla ? 1 : 0;
};

function headTail(c, nombre, esHead) {
  var o = opciones(c, nombre, c.args, { corto: 'qv', valor: 'nc', num: true, largo: { lines: 'n', bytes: 'c' } }); if (!o) return 1;
  if (conAyuda(c, nombre, o)) return 0;
  var por = o.c !== undefined, v = por ? o.c : (o.n === undefined ? '10' : o.n), desde = false, menos = false;
  if (!/^[+-]?\d+$/.test(v)) { c.err(nombre + ': invalid number of ' + (por ? 'bytes' : 'lines') + ": '" + v + "'\n"); return 1; }
  if (v[0] === '+') { desde = true; v = v.slice(1); } else if (v[0] === '-') { menos = true; v = v.slice(1); }
  var k = parseInt(v, 10);
  var ent = leerEntradas(c, nombre, o._, { noAbrir: true });
  var cab = (o._.length > 1 && !o.q) || o.v;
  ent.forEach(function (e, i) {
    if (cab) c.out((i ? '\n' : '') + '==> ' + (e.nombre === '-' ? 'standard input' : e.nombre) + ' <==\n');
    if (por) { c.out(esHead ? e.texto.slice(0, k) : e.texto.slice(-k || e.texto.length)); return; }
    var ls = lineas(e.texto), r;
    if (esHead) r = menos ? ls.slice(0, Math.max(0, ls.length - k)) : ls.slice(0, k);
    else r = desde ? ls.slice(Math.max(0, k - 1)) : (k === 0 ? [] : ls.slice(-k));
    c.out(unirLineas(r));
  });
  return c._falla ? 1 : 0;
}
BASH_CMDS.head = function (c) { return headTail(c, 'head', true); };
BASH_CMDS.tail = function (c) { return headTail(c, 'tail', false); };

BASH_CMDS.wc = function (c) {
  var o = opciones(c, 'wc', c.args, { corto: 'lwcm', largo: { lines: 'l', words: 'w', bytes: 'c', chars: 'm' } }); if (!o) return 1;
  if (conAyuda(c, 'wc', o)) return 0;
  var cols = []; if (o.l) cols.push('l'); if (o.w) cols.push('w'); if (o.m) cols.push('m'); if (o.c) cols.push('c');
  if (!cols.length) cols = ['l', 'w', 'c'];
  var ent = leerEntradas(c, 'wc', o._);
  var filas = ent.map(function (e) {
    var t = e.texto;
    return { nombre: o._.length ? e.nombre : '', l: (t.match(/\n/g) || []).length, w: (t.match(/\S+/g) || []).length, m: Array.from(t).length, c: e.nodo ? e.nodo.size : utf8Len(t), tam: e.nodo ? e.nodo.size : utf8Len(t) };
  });
  var tot = { nombre: 'total', l: 0, w: 0, m: 0, c: 0, tam: 0 };
  filas.forEach(function (f) { ['l', 'w', 'm', 'c', 'tam'].forEach(function (k) { tot[k] += f[k]; }); });
  var ancho = cols.length === 1 && filas.length <= 1 ? 1 : (o._.length ? String(tot.tam).length : 7);
  filas.concat(filas.length > 1 ? [tot] : []).forEach(function (f) {
    c.out(cols.map(function (k) { return padL(f[k], ancho); }).join(' ') + (f.nombre ? ' ' + f.nombre : '') + '\n');
  });
  return c._falla ? 1 : 0;
};

/* ---- expresiones regulares POSIX → JavaScript ---- */
function posixAJs(p, ere) {
  var out = '', i = 0, n = p.length, inicio = true;
  function esp(ch) { return /[.*+?^${}()|[\]\\\/]/.test(ch) ? '\\' + ch : ch; }
  while (i < n) {
    var ch = p[i];
    if (ch === '\\' && i + 1 < n) {
      var d = p[i + 1]; i += 2;
      if (!ere && (d === '(' || d === ')' || d === '|' || d === '{' || d === '}' || d === '+' || d === '?')) { out += d; inicio = d === '(' || d === '|'; continue; }
      if (d === '<' || d === '>') { out += '\\b'; continue; }
      if ('wWsSbB'.indexOf(d) >= 0 || /\d/.test(d)) { out += '\\' + d; inicio = false; continue; }
      if (d === 'n') { out += '\\n'; continue; }
      if (d === 't') { out += '\\t'; continue; }
      out += esp(d); inicio = false; continue;
    }
    if (ch === '[') {
      var j = i + 1, neg = false, cl = '';
      if (p[j] === '^') { neg = true; j++; }
      var prim = true, ok = false;
      while (j < n) {
        if (p[j] === ']' && !prim) { ok = true; break; }
        if (p[j] === '[' && p[j + 1] === ':') {
          var f = p.indexOf(':]', j + 2);
          if (f > 0) { cl += claseCar(p.slice(j + 2, f)); j = f + 2; prim = false; continue; }
        }
        var x = p[j];
        cl += (x === '\\' || x === '[' || x === ']' || x === '^') ? '\\' + x : x;
        prim = false; j++;
      }
      if (ok) { out += '[' + (neg ? '^' : '') + cl + ']'; i = j + 1; inicio = false; continue; }
      out += '\\['; i++; inicio = false; continue;
    }
    if (ch === '.') { out += '[^\\n]'; i++; inicio = false; continue; }
    if (ch === '*') { out += inicio && !ere ? '\\*' : '*'; i++; inicio = false; continue; }
    if (ere) {
      if (ch === '(' || ch === '|') { out += ch; inicio = true; i++; continue; }
      if (ch === ')' || ch === '+' || ch === '?' || ch === '^' || ch === '$') { out += ch; i++; inicio = false; continue; }
      if (ch === '{') { var m = /^\{\d*(,\d*)?\}/.exec(p.slice(i)); if (m) { out += m[0]; i += m[0].length; } else { out += '\\{'; i++; } continue; }
      if (ch === '}') { out += '\\}'; i++; continue; }
    } else {
      if (ch === '^' && i === 0) { out += '^'; i++; continue; }
      if (ch === '$' && i === n - 1) { out += '$'; i++; continue; }
      if (ch === '^' || ch === '$' || ch === '+' || ch === '?' || ch === '(' || ch === ')' || ch === '{' || ch === '}' || ch === '|') { out += '\\' + ch; i++; inicio = false; continue; }
    }
    out += esp(ch); i++; inicio = false;
  }
  return out;
}
function crearRegex(c, nombre, pat, o, global) {
  var src;
  if (o.F) src = pat.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&');
  else src = posixAJs(pat, !!o.E);
  if (o.w) src = '(?<![A-Za-z0-9_])(?:' + src + ')(?![A-Za-z0-9_])';
  try { return new RegExp(src, (o.i ? 'i' : '') + (global ? 'g' : '')); }
  catch (e) { c.err(nombre + ': Invalid regular expression\n'); return null; }
}

BASH_CMDS.grep = function (c) {
  var o = opciones(c, 'grep', c.args, { corto: 'ivcnrREFowlLhHsqy', valor: 'em', largo: { 'ignore-case': 'i', 'invert-match': 'v', count: 'c', 'line-number': 'n', recursive: 'r', 'extended-regexp': 'E', 'fixed-strings': 'F', 'only-matching': 'o', 'word-regexp': 'w', 'files-with-matches': 'l', quiet: 'q', regexp: 'e' }, ign: ['color'] });
  if (!o) return 2;
  if (conAyuda(c, 'grep', o)) return 0;
  var ops = o._.slice(), pat;
  if (o.e !== undefined) pat = o.e; else { if (!ops.length) { c.err('Usage: grep [OPTION]... PATTERNS [FILE]...\nTry \'grep --help\' for more information.\n'); return 2; } pat = ops.shift(); }
  var re = crearRegex(c, 'grep', pat, o, !!o.o); if (!re) return 2;
  var S = c.S, falla = false, hubo = false;
  var archivos = [];
  function agregar(nombreMostrado, nodo, nivelTop) {
    if (nodo.t === 'd') {
      if (!o.r) { if (nivelTop) { c.err('grep: ' + nombreMostrado + ': Is a directory\n'); falla = true; } return; }
      hijos(nodo).sort(function (a, b) { return cmpLocale(a.n, b.n); }).forEach(function (h) {
        agregar((nombreMostrado === '' ? '' : nombreMostrado.replace(/\/$/, '') + '/') + h.n, h, false);
      });
    } else archivos.push({ nombre: nombreMostrado, nodo: nodo });
  }
  if (!ops.length) { if (o.r) agregar('', nodoDe(S, '.'), true); else archivos.push({ nombre: '(standard input)', texto: c.stdin }); }
  else ops.forEach(function (p) {
    if (p === '-') { archivos.push({ nombre: '(standard input)', texto: c.stdin }); return; }
    var n = nodoDe(S, p);
    if (!n) { if (!o.s) c.err('grep: ' + p + ': No such file or directory\n'); falla = true; return; }
    agregar(p, n, true);
  });
  var prefijo = (ops.length > 1 || o.r) && !o.h || o.H;
  archivos.forEach(function (a) {
    var texto = a.texto !== undefined ? a.texto : (a.nodo.data || '');
    var ls = lineas(texto), cuenta = 0, esBin = a.nodo && a.nodo.bin;
    for (var i = 0; i < ls.length; i++) {
      re.lastIndex = 0;
      var coincide = re.test(ls[i]);
      if (!!o.v === coincide) continue;
      cuenta++; hubo = true;
      if (o.q) return;
      if (o.c || o.l || o.L) continue;
      if (esBin) { c.out('Binary file ' + a.nombre + ' matches\n'); return; }
      var pre = (prefijo ? a.nombre + ':' : '') + (o.n ? (i + 1) + ':' : '');
      if (o.o && !o.v) { var m; re.lastIndex = 0; while ((m = re.exec(ls[i])) !== null) { if (m[0] === '') { re.lastIndex++; continue; } c.out(pre + m[0] + '\n'); } }
      else c.out(pre + ls[i] + '\n');
    }
    if (o.c) c.out((prefijo ? a.nombre + ':' : '') + cuenta + '\n');
    if (o.l && cuenta) c.out(a.nombre + '\n');
    if (o.L && !cuenta) c.out(a.nombre + '\n');
  });
  if (o.q) return hubo ? 0 : (falla ? 2 : 1);
  return falla ? 2 : (hubo ? 0 : 1);
};

/* ---- sort, uniq, cut, tr, sed ---- */
function campoSort(linea, sep, i) {                       // i: 1-based; devuelve {ini, fin} (índices) o null
  var campos = [];
  if (sep !== null) { var pos = 0; linea.split(sep).forEach(function (t) { campos.push({ ini: pos, fin: pos + t.length }); pos += t.length + sep.length; }); }
  else { var re = /\s*\S+/g, m; while ((m = re.exec(linea)) !== null) campos.push({ ini: m.index, fin: m.index + m[0].length }); }
  return campos[i - 1] || { ini: linea.length, fin: linea.length, vacio: true };
}
function numDe(s) { var m = /^\s*([-+]?\d*\.?\d+)/.exec(s); return m ? parseFloat(m[1]) : 0; }

BASH_CMDS.sort = function (c) {
  var o = opciones(c, 'sort', c.args, { corto: 'nrufbc', valor: 'kto', largo: { numeric: 'n', reverse: 'r', unique: 'u', 'key': 'k', 'field-separator': 't', 'ignore-case': 'f' } }); if (!o) return 2;
  if (conAyuda(c, 'sort', o)) return 0;
  var ks = [];
  var claves = [];
  c.args.forEach(function (a, i) { if (/^-[a-zA-Z]*k$/.test(a) && c.args[i + 1] !== undefined) claves.push(c.args[i + 1]); else if (/^-[a-zA-Z]*k./.test(a) && a[1] !== '-') claves.push(a.replace(/^-[a-zA-Z]*?k/, '')); else if (/^--key=/.test(a)) claves.push(a.slice(6)); });
  for (var q = 0; q < claves.length; q++) {
    var m = /^(\d+)(?:\.(\d+))?([bdfgiMhnrV]*)(?:,(\d+)(?:\.(\d+))?([bdfgiMhnrV]*))?$/.exec(claves[q]);
    if (!m) { c.err("sort: invalid number at field start: invalid count at start of '" + claves[q] + "'\n"); return 2; }
    ks.push({ f: +m[1], c: m[2] ? +m[2] : 1, f2: m[4] ? +m[4] : 0, o: m[3] + (m[6] || '') });
  }
  var sep = o.t === undefined ? null : o.t;
  if (sep !== null && sep.length !== 1) { c.err('sort: multi-character tab ' + "'" + sep + "'\n"); return 2; }
  var glob = { n: !!o.n, r: !!o.r, f: !!o.f, b: !!o.b };
  var ent = leerEntradas(c, 'sort', o._);
  if (c._falla && o._.length) { c.err = c.err; }
  var ls = [];
  ent.forEach(function (e) { ls = ls.concat(lineas(e.texto)); });
  function extraer(l, k) {
    var a = campoSort(l, sep, k.f), ini = a.ini + (k.c > 1 ? k.c - 1 : 0), fin = l.length;
    if (k.f2) { var b = campoSort(l, sep, k.f2); fin = b.fin; }
    var t = l.slice(Math.min(ini, l.length), Math.max(fin, 0));
    if (k.o.indexOf('b') >= 0 || glob.b) t = t.replace(/^\s+/, '');
    return t;
  }
  var items = ls.map(function (l) { return { l: l, k: ks.length ? ks.map(function (k) { return extraer(l, k); }) : [l] }; });
  function cmpClave(a, b) {
    for (var i = 0; i < a.k.length; i++) {
      var ko = ks.length ? ks[i].o : '', num = ko.indexOf('n') >= 0 || (!ks.length && glob.n) || (ks.length && !ko && glob.n);
      var rev = ko.indexOf('r') >= 0 || (!ko && glob.r), fold = ko.indexOf('f') >= 0 || glob.f;
      var x = a.k[i], y = b.k[i], d;
      if (num) { var nx = numDe(x), ny = numDe(y); d = nx < ny ? -1 : nx > ny ? 1 : 0; }
      else { if (fold) { x = x.toLowerCase(); y = y.toLowerCase(); } d = cmpLocale(x, y); }
      if (d) return rev ? -d : d;
    }
    return 0;
  }
  items.sort(function (a, b) {
    var d = cmpClave(a, b); if (d) return d;
    var dd = cmpLocale(a.l, b.l); return glob.r ? -dd : dd;
  });
  if (o.u) { var r = []; items.forEach(function (it) { if (!r.length || cmpClave(r[r.length - 1], it) !== 0) r.push(it); }); items = r; }
  c.out(unirLineas(items.map(function (i) { return i.l; })));
  return c._falla ? 2 : 0;
};

BASH_CMDS.uniq = function (c) {
  var o = opciones(c, 'uniq', c.args, { corto: 'cduifs', largo: { count: 'c', repeated: 'd', unique: 'u', 'ignore-case': 'i' } }); if (!o) return 1;
  if (conAyuda(c, 'uniq', o)) return 0;
  var ent = leerEntradas(c, 'uniq', o._.slice(0, 1));
  if (!ent.length) return 1;
  var ls = lineas(ent[0].texto), grupos = [];
  ls.forEach(function (l) {
    var g = grupos[grupos.length - 1];
    if (g && (o.i ? g.l.toLowerCase() === l.toLowerCase() : g.l === l)) g.n++; else grupos.push({ l: l, n: 1 });
  });
  grupos.forEach(function (g) {
    if (o.d && g.n < 2) return; if (o.u && g.n > 1) return;
    c.out((o.c ? padL(g.n, 7) + ' ' : '') + g.l + '\n');
  });
  return 0;
};

function listaCampos(txt) {                               // «1,3», «2-», «-3» → función
  var rangos = [];
  var ok = txt.split(',').every(function (p) {
    var m = /^(\d*)-?(\d*)$/.exec(p);
    if (!m || p === '' || p === '-') return false;
    if (p.indexOf('-') < 0) rangos.push([+m[1], +m[1]]); else rangos.push([m[1] === '' ? 1 : +m[1], m[2] === '' ? Infinity : +m[2]]);
    return true;
  });
  if (!ok) return null;
  return function (i) { return rangos.some(function (r) { return i >= r[0] && i <= r[1]; }); };
}
BASH_CMDS.cut = function (c) {
  var o = opciones(c, 'cut', c.args, { corto: 's', valor: 'dfcb', largo: { delimiter: 'd', fields: 'f', characters: 'c', 'only-delimited': 's' } }); if (!o) return 1;
  if (conAyuda(c, 'cut', o)) return 0;
  var lista = o.f !== undefined ? o.f : o.c !== undefined ? o.c : o.b;
  if (lista === undefined) { c.err("cut: you must specify a list of bytes, characters, or fields\nTry 'cut --help' for more information.\n"); return 1; }
  var sel = listaCampos(lista);
  if (!sel) { c.err('cut: invalid field range\nTry \'cut --help\' for more information.\n'); return 1; }
  var d = o.d === undefined ? '\t' : o.d;
  if (d.length !== 1) { c.err('cut: the delimiter must be a single character\nTry \'cut --help\' for more information.\n'); return 1; }
  var ent = leerEntradas(c, 'cut', o._);
  ent.forEach(function (e) {
    lineas(e.texto).forEach(function (l) {
      if (o.f !== undefined) {
        if (l.indexOf(d) < 0) { if (!o.s) c.out(l + '\n'); return; }
        c.out(l.split(d).filter(function (_, i) { return sel(i + 1); }).join(d) + '\n');
      } else c.out(Array.from(l).filter(function (_, i) { return sel(i + 1); }).join('') + '\n');
    });
  });
  return c._falla ? 1 : 0;
};

function expandirConjunto(s) {
  var out = [], i = 0;
  s = s.replace(/\\(n|t|r|\\)/g, function (_, x) { return x === 'n' ? '\n' : x === 't' ? '\t' : x === 'r' ? '\r' : '\\'; });
  while (i < s.length) {
    if (s[i] === '[' && s[i + 1] === ':') {
      var f = s.indexOf(':]', i);
      if (f > 0) {
        var nm = s.slice(i + 2, f);
        var base = { upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', lower: 'abcdefghijklmnopqrstuvwxyz', digit: '0123456789', space: ' \t\n\r\f\v', blank: ' \t', punct: '!"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~' }[nm];
        if (nm === 'alpha') base = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
        if (nm === 'alnum') base = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        if (base) { out = out.concat(base.split('')); i = f + 2; continue; }
      }
    }
    if (s[i + 1] === '-' && i + 2 < s.length) {
      for (var k = s.charCodeAt(i); k <= s.charCodeAt(i + 2); k++) out.push(String.fromCharCode(k));
      i += 3; continue;
    }
    out.push(s[i]); i++;
  }
  return out;
}
BASH_CMDS.tr = function (c) {
  var o = opciones(c, 'tr', c.args, { corto: 'dsc' }); if (!o) return 1;
  if (conAyuda(c, 'tr', o)) return 0;
  var a = o._;
  if (!a.length) { c.err("tr: missing operand\nTry 'tr --help' for more information.\n"); return 1; }
  if (!o.d && !o.s && a.length < 2) { c.err("tr: missing operand after '" + a[0] + "'\nTwo strings must be given when translating.\nTry 'tr --help' for more information.\n"); return 1; }
  var s1 = expandirConjunto(a[0]), s2 = a[1] !== undefined ? expandirConjunto(a[1]) : [];
  var texto = c.stdin, res = '', prev = null;
  Array.from(texto).forEach(function (ch) {
    var en = s1.indexOf(ch) >= 0; if (o.c) en = !en;
    var salida = ch;
    if (en) {
      if (o.d) return;
      if (s2.length) { var ix = o.c ? s2.length - 1 : s1.indexOf(ch); salida = s2[Math.min(ix, s2.length - 1)]; }
    }
    if (o.s && prev === salida && (en || (!o.d && s2.indexOf(salida) >= 0 && en))) return;
    if (o.s && !en && false) return;
    res += salida; prev = en ? salida : null;
  });
  c.out(res); return 0;
};

BASH_CMDS.sed = function (c) {
  var o = opciones(c, 'sed', c.args, { corto: 'nErs', valor: 'e', largo: { quiet: 'n', silent: 'n', regexp: 'e', 'regexp-extended': 'E' } }); if (!o) return 1;
  if (conAyuda(c, 'sed', o)) return 0;
  var ops = o._.slice(), script;
  if (o.e !== undefined) script = c.args.map(function (a, i) { return (a === '-e' ? c.args[i + 1] : null); }).filter(Boolean).join('\n') || o.e;
  else { if (!ops.length) { c.err('Usage: sed [OPTION]... {script-only-if-no-other-script} [input-file]...\n'); return 1; } script = ops.shift(); }
  var ere = !!(o.E || o.r), cmds = [], i = 0, s = script;
  function errSed(m) { c.err("sed: -e expression #1, char " + i + ': ' + m + '\n'); return 1; }
  while (i < s.length) {
    while (i < s.length && /[\s;]/.test(s[i])) i++;
    if (i >= s.length) break;
    var dir = null, m;
    if ((m = /^(\d+|\$)/.exec(s.slice(i)))) { dir = { n: m[1] === '$' ? Infinity : +m[1] }; i += m[0].length; }
    else if (s[i] === '/') {
      var e = i + 1; while (e < s.length && s[e] !== '/') { if (s[e] === '\\') e++; e++; }
      if (e >= s.length) return errSed('unterminated address regex');
      var rg = crearRegex(c, 'sed', s.slice(i + 1, e), { E: ere }); if (!rg) return 1;
      dir = { re: rg }; i = e + 1;
    }
    var ch = s[i++];
    if (ch === 's') {
      var d = s[i++], partes = [], cur = '';
      for (var k = 0; k < 2; k++) {
        cur = '';
        while (i < s.length && s[i] !== d) { if (s[i] === '\\' && i + 1 < s.length) { if (s[i + 1] === d) { cur += d; i += 2; continue; } cur += s[i] + s[i + 1]; i += 2; continue; } cur += s[i++]; }
        if (i >= s.length) return errSed("unterminated `s' command");
        i++; partes.push(cur);
      }
      var fl = ''; while (i < s.length && /[gIipP0-9]/.test(s[i])) fl += s[i++];
      var rx = crearRegex(c, 'sed', partes[0], { E: ere, i: /[Ii]/.test(fl) }, true); if (!rx) return 1;
      cmds.push({ t: 's', dir: dir, re: rx, rep: partes[1], g: fl.indexOf('g') >= 0, p: fl.indexOf('p') >= 0 });
    } else if (ch === 'p' || ch === 'd') cmds.push({ t: ch, dir: dir });
    else return errSed("unknown command: `" + (ch || '') + "'");
  }
  function reemplazo(rep, m) {
    var r = '';
    for (var j = 0; j < rep.length; j++) {
      if (rep[j] === '\\' && j + 1 < rep.length) { var x = rep[++j]; if (/\d/.test(x)) r += m[+x] || ''; else if (x === 'n') r += '\n'; else if (x === 't') r += '\t'; else r += x; }
      else if (rep[j] === '&') r += m[0]; else r += rep[j];
    }
    return r;
  }
  var ent = leerEntradas(c, 'sed', ops), nl = 0;
  ent.forEach(function (e) {
    var ls = lineas(e.texto);
    ls.forEach(function (l, idx) {
      nl++; var borrada = false, extra = '';
      var salidaL = l;
      cmds.forEach(function (cm) {
        if (borrada) return;
        if (cm.dir) { if (cm.dir.re) { cm.dir.re.lastIndex = 0; if (!cm.dir.re.test(salidaL)) return; } else if (cm.dir.n === Infinity ? idx !== ls.length - 1 : nl !== cm.dir.n) return; }
        if (cm.t === 'd') { borrada = true; return; }
        if (cm.t === 'p') { c.out(salidaL + '\n'); return; }
        cm.re.lastIndex = 0; var hecho = false;
        salidaL = salidaL.replace(cm.re, function () {
          if (hecho && !cm.g) return arguments[0];
          hecho = true;
          var m = Array.prototype.slice.call(arguments, 0, arguments.length - 2).filter(function (x) { return typeof x === 'string' || x === undefined; });
          return reemplazo(cm.rep, m);
        });
        if (hecho && cm.p) c.out(salidaL + '\n');
      });
      if (!borrada && !o.n) c.out(salidaL + '\n');
    });
  });
  return c._falla ? 1 : 0;
};


/* ---- mkdir, touch, cp, mv, rm ---- */
function nombreBase(segs, nodo) { return segs.length ? segs[segs.length - 1] : (nodo ? nodo.n : ''); }

BASH_CMDS.mkdir = function (c) {
  var o = opciones(c, 'mkdir', c.args, { corto: 'pv', largo: { parents: 'p', verbose: 'v' } }); if (!o) return 1;
  if (conAyuda(c, 'mkdir', o)) return 0;
  if (!o._.length) { c.err("mkdir: missing operand\nTry 'mkdir --help' for more information.\n"); return 1; }
  var S = c.S, code = 0;
  o._.forEach(function (p) {
    var segs = partir(S, p), ex = buscar(S, segs);
    if (ex) { if (!o.p || ex.t !== 'd') { c.err("mkdir: cannot create directory '" + p + "': File exists\n"); code = 1; } return; }
    var d = S.root;
    for (var i = 0; i < segs.length; i++) {
      var h = hijo(d, segs[i], false);
      if (!h) {
        if (i < segs.length - 1 && !o.p) { c.err("mkdir: cannot create directory '" + p + "': No such file or directory\n"); code = 1; return; }
        h = nodoD(segs[i], S.ahora()); d.k.set(segs[i], h); d.mt = S.ahora();
        if (o.v) c.out("mkdir: created directory '" + p + "'\n");
      } else if (h.t !== 'd') { c.err("mkdir: cannot create directory '" + p + "': Not a directory\n"); code = 1; return; }
      d = h;
    }
  });
  return code;
};

BASH_CMDS.touch = function (c) {
  var o = opciones(c, 'touch', c.args, { corto: 'cam' }); if (!o) return 1;
  if (conAyuda(c, 'touch', o)) return 0;
  if (!o._.length) { c.err("touch: missing file operand\nTry 'touch --help' for more information.\n"); return 1; }
  var S = c.S, code = 0;
  o._.forEach(function (p) {
    var segs = partir(S, p), n = buscar(S, segs);
    if (n) { n.mt = S.ahora(); return; }
    if (o.c) return;
    var pd = padreDe(S, segs);
    if (!pd || pd.t !== 'd') { c.err("touch: cannot touch '" + p + "': No such file or directory\n"); code = 1; return; }
    escribir(S, segs, '', false);
  });
  return code;
};

function fijarFechas(n, ms) { n.mt = ms; if (n.t === 'd') n.k.forEach(function (h) { fijarFechas(h, ms); }); }

function copiarMover(c, nombre, mover) {
  var o = opciones(c, nombre, c.args, { corto: mover ? 'fivnu' : 'rRfivpanu', largo: { recursive: 'r', force: 'f', verbose: 'v' } }); if (!o) return 1;
  if (conAyuda(c, nombre, o)) return 0;
  var S = c.S, ops = o._.slice(), r = o.r || o.R || o.a, code = 0;
  if (!ops.length) { c.err(nombre + ": missing file operand\nTry '" + nombre + " --help' for more information.\n"); return 1; }
  if (ops.length === 1) { c.err(nombre + ": missing destination file operand after '" + ops[0] + "'\nTry '" + nombre + " --help' for more information.\n"); return 1; }
  var destTxt = ops.pop(), destSegs = partir(S, destTxt), destN = buscar(S, destSegs);
  var destDir = destN && destN.t === 'd';
  if (ops.length > 1 && !destDir) {
    c.err(nombre + ": target '" + destTxt + "' is not a directory\n");
    return 1;
  }
  ops.forEach(function (src) {
    var sSegs = partir(S, src), sN = buscar(S, sSegs);
    if (!sN) { c.err(nombre + ": cannot stat '" + src + "': No such file or directory\n"); code = 1; return; }
    if (!mover && sN.t === 'd' && !r) { c.err("cp: -r not specified; omitting directory '" + src + "'\n"); code = 1; return; }
    var tSegs = destDir ? destSegs.concat(nombreBase(sSegs, sN)) : destSegs;
    var tPadre = padreDe(S, tSegs);
    var tN = buscar(S, tSegs);
    var tTxt = destDir ? (destTxt.replace(/\/$/, '') + '/' + nombreBase(sSegs, sN)) : destTxt;
    if (!tPadre || tPadre.t !== 'd') {
      c.err(mover ? nombre + ": cannot move '" + src + "' to '" + tTxt + "': No such file or directory\n"
                  : "cp: cannot create " + (sN.t === 'd' ? 'directory' : 'regular file') + " '" + tTxt + "': No such file or directory\n");
      code = 1; return;
    }
    if (tN === sN || (sSegs.join('/') === tSegs.join('/'))) { c.err(nombre + ": '" + src + "' and '" + tTxt + "' are the same file\n"); code = 1; return; }
    if (sN.t === 'd' && esPrefijo(sSegs, tSegs)) {
      c.err(mover ? "mv: cannot move '" + src + "' to a subdirectory of itself, '" + tTxt + "'\n" : "cp: cannot copy a directory, '" + src + "', into itself, '" + tTxt + "'\n");
      code = 1; return;
    }
    if (tN && tN.t === 'd' && sN.t !== 'd') { c.err(nombre + ": cannot overwrite directory '" + tTxt + "' with non-directory\n"); code = 1; return; }
    if (tN && tN.t !== 'd' && sN.t === 'd') { c.err(nombre + ": cannot overwrite non-directory '" + tTxt + "' with directory '" + src + "'\n"); code = 1; return; }
    if (mover) {
      quitar(S, sSegs);
      insertar(S, tSegs, sN);
      if (o.v) c.out("renamed '" + src + "' -> '" + tTxt + "'\n");
    } else {
      var cp = copiarNodo(sN);
      fijarFechas(cp, S.ahora());
      insertar(S, tSegs, cp);
      if (o.v) c.out("'" + src + "' -> '" + tTxt + "'\n");
    }
  });
  return code;
}
BASH_CMDS.cp = function (c) { return copiarMover(c, 'cp', false); };
BASH_CMDS.mv = function (c) { return copiarMover(c, 'mv', true); };

BASH_CMDS.rm = function (c) {
  var o = opciones(c, 'rm', c.args, { corto: 'rRfidv', largo: { recursive: 'r', force: 'f', verbose: 'v', dir: 'd' } }); if (!o) return 1;
  if (conAyuda(c, 'rm', o)) return 0;
  if (o.i) { c.err('rm: la opción -i (preguntar antes de borrar) no está disponible en la terminal simulada\n'); return 1; }
  var S = c.S, r = o.r || o.R, code = 0;
  if (!o._.length) { if (o.f) return 0; c.err("rm: missing operand\nTry 'rm --help' for more information.\n"); return 1; }
  o._.forEach(function (p) {
    var segs = partir(S, p), ult = p.replace(/\/+$/, '').split('/').pop();
    if (ult === '.' || ult === '..') { c.err("rm: refusing to remove '.' or '..' directory: skipping '" + p + "'\n"); code = 1; return; }
    if (!segs.length) { c.err("rm: it is dangerous to operate recursively on '/'\nrm: use --no-preserve-root to override this failsafe\n"); code = 1; return; }
    var n = buscar(S, segs);
    if (!n) { if (!o.f) { c.err("rm: cannot remove '" + p + "': No such file or directory\n"); code = 1; } return; }
    if (n.t === 'd' && !r) {
      if (o.d && n.k.size === 0) { /* rm -d en carpeta vacía */ }
      else { c.err("rm: cannot remove '" + p + "': " + (o.d ? 'Directory not empty' : 'Is a directory') + '\n'); code = 1; return; }
    }
    quitar(S, segs);
    if (o.v) c.out((n.t === 'd' ? "removed directory '" : "removed '") + p + "'\n");
  });
  return code;
};

/* ---- find ---- */
function nombreCoincide(patron, nombre, ci) {
  var re = comodinARegExp(charsDe(patron, true), ci);
  return re.test(nombre);
}
BASH_CMDS.find = function (c) {
  var S = c.S, a = c.args.slice(), rutas = [];
  if (a[0] === '--help') { c.out(textoAyuda('find')); return 0; }
  while (a.length && a[0][0] !== '-' && a[0] !== '!' && a[0] !== '(') rutas.push(a.shift());
  if (!rutas.length) rutas = ['.'];
  var preds = [], maxd = Infinity, mind = 0;
  function falta(n) { c.err("find: missing argument to `" + n + "'\n"); return null; }
  while (a.length) {
    var t = a.shift(), neg = false;
    if (t === '!' || t === '-not') { neg = true; t = a.shift(); if (t === undefined) { c.err("find: expected an expression after '!'\n"); return 1; } }
    var v;
    switch (t) {
      case '-name': case '-iname': if ((v = a.shift()) === undefined) return falta(t) || 1; (function (v, ci) { preds.push({ neg: neg, f: function (e) { return nombreCoincide(v, e.nombre, ci); } }); })(v, t === '-iname'); break;
      case '-type': if ((v = a.shift()) === undefined) return falta(t) || 1;
        if (['f', 'd', 'l'].indexOf(v) < 0) { c.err("find: Unknown argument to -type: " + v + "\n"); return 1; }
        (function (v) { preds.push({ neg: neg, f: function (e) { return v === 'f' ? e.nodo.t === 'f' : v === 'd' ? e.nodo.t === 'd' : false; } }); })(v); break;
      case '-mtime': case '-atime': case '-ctime': if ((v = a.shift()) === undefined) return falta(t) || 1;
        (function (v) {
          var m = /^([+-]?)(\d+)$/.exec(v);
          if (!m) { c.err("find: invalid argument `" + v + "' to `-mtime'\n"); preds.push({ f: function () { return false; } }); return; }
          var k = +m[2];
          preds.push({ neg: neg, f: function (e) { var dias = Math.floor((AHORA - e.nodo.mt) / 86400000); return m[1] === '-' ? dias < k : m[1] === '+' ? dias > k : dias === k; } });
        })(v); break;
      case '-size': if ((v = a.shift()) === undefined) return falta(t) || 1;
        (function (v) {
          var m = /^([+-]?)(\d+)([bckMGw]?)$/.exec(v);
          if (!m) { c.err("find: invalid argument `" + v + "' to `-size'\n"); preds.push({ f: function () { return false; } }); return; }
          var u = { '': 512, b: 512, c: 1, w: 2, k: 1024, M: 1048576, G: 1073741824 }[m[3]], k = +m[2];
          preds.push({ neg: neg, f: function (e) { var n = Math.ceil(tamNodo(e.nodo) / u); return m[1] === '+' ? n > k : m[1] === '-' ? n < k : n === k; } });
        })(v); break;
      case '-empty': preds.push({ neg: neg, f: function (e) { return e.nodo.t === 'd' ? e.nodo.k.size === 0 : e.nodo.size === 0; } }); break;
      case '-maxdepth': if ((v = a.shift()) === undefined) return falta(t) || 1; maxd = +v; break;
      case '-mindepth': if ((v = a.shift()) === undefined) return falta(t) || 1; mind = +v; break;
      case '-print': break;
      default: c.err('find: unknown predicate `' + t + "'\n"); return 1;
    }
  }
  var code = 0;
  rutas.forEach(function (rp) {
    var segs = partir(S, rp), n = buscar(S, segs);
    if (!n) { c.err("find: '" + rp + "': No such file or directory\n"); code = 1; return; }
    (function rec(nodo, txt, prof) {
      var e = { nodo: nodo, nombre: nodo.n === '' ? '/' : (prof === 0 ? (txt.split('/').filter(Boolean).pop() || txt) : nodo.n) };
      if (prof >= mind && preds.every(function (p) { var r = p.f(e); return p.neg ? !r : r; })) c.out(txt + '\n');
      if (nodo.t === 'd' && prof < maxd) {
        hijos(nodo).sort(function (x, y) { return cmpLocale(x.n, y.n); }).forEach(function (h) {
          rec(h, (txt.slice(-1) === '/' ? txt : txt + '/') + h.n, prof + 1);
        });
      }
    })(n, rp, 0);
  });
  return code;
};

/* ---- file, du ---- */
function tipoArchivo(n) {
  if (n.t === 'd') return 'directory';
  if (n.size === 0) return 'empty';
  if (n.bin) {
    if (n.bin.kind === 'png') return 'PNG image data, ' + n.bin.w + ' x ' + n.bin.h + ', 8-bit/color RGB, non-interlaced';
    if (n.bin.kind === 'pdf') return 'PDF document, version 1.4, 1 page(s)';
    return 'data';
  }
  var d = n.data || '', ascii = /^[\x00-\x7f]*$/.test(d), crlf = /\r\n/.test(d), ext = (/\.([^.]+)$/.exec(n.n) || [])[1];
  var base = ascii ? 'ASCII text' : 'Unicode text, UTF-8 text';
  if (ext && ext.toLowerCase() === 'json') return 'JSON text data';
  if (ext && ext.toLowerCase() === 'csv') base = 'CSV ' + (ascii ? 'text' : 'Unicode text, UTF-8 text');
  return base + (crlf ? ', with CRLF line terminators' : '');
}
BASH_CMDS.file = function (c) {
  var o = opciones(c, 'file', c.args, { corto: 'bi' }); if (!o) return 1;
  if (conAyuda(c, 'file', o)) return 0;
  if (!o._.length) { c.err('Usage: file [OPTION...] [FILE...]\nTry `file --help\' for more information.\n'); return 1; }
  var ancho = Math.max.apply(null, o._.map(function (p) { return p.length; }));
  o._.forEach(function (p) {
    var n = nodoDe(c.S, p);
    var t = n ? tipoArchivo(n) : "cannot open `" + p + "' (No such file or directory)";
    c.out(o.b ? t + '\n' : padR(p + ':', ancho + 1) + ' ' + t + '\n');
  });
  return 0;
};

function kTotal(n) { var t = bloquesK(n); if (n.t === 'd') n.k.forEach(function (h) { t += kTotal(h); }); return t; }
BASH_CMDS.du = function (c) {
  var o = opciones(c, 'du', c.args, { corto: 'shak', largo: { summarize: 's', 'human-readable': 'h', all: 'a' } }); if (!o) return 1;
  if (conAyuda(c, 'du', o)) return 0;
  var code = 0;
  function fmt(n) { var k = kTotal(n); return o.h ? humano(k * 1024) : String(k); }
  (o._.length ? o._ : ['.']).forEach(function (p) {
    var n = nodoDe(c.S, p);
    if (!n) { c.err("du: cannot access '" + p + "': No such file or directory\n"); code = 1; return; }
    if (o.s) { c.out(fmt(n) + '\t' + p + '\n'); return; }
    (function rec(nodo, txt) {
      if (nodo.t === 'd') hijos(nodo).sort(function (x, y) { return cmpLocale(x.n, y.n); }).forEach(function (h) {
        if (h.t === 'd' || o.a) rec(h, (txt.slice(-1) === '/' ? txt : txt + '/') + h.n);
      });
      c.out(fmt(nodo) + '\t' + txt + '\n');
    })(n, p);
  });
  return code;
};


/* ====================================================================
   8. PowerShell: analizador sintáctico
   ==================================================================== */
function ErrPS(msg) { this.message = msg; this.esPS = true; }

function PSParser(src) { this.s = src; this.i = 0; this.sinComa = 0; }
var PP = PSParser.prototype;
PP.eof = function () { return this.i >= this.s.length; };
PP.pk = function (k) { return this.s[this.i + (k || 0)]; };
PP.ws = function () { for (;;) { var c = this.s[this.i]; if (c === ' ' || c === '\t' || c === '\r') this.i++; else if (c === '`' && this.s[this.i + 1] === '\n') this.i += 2; else if (c === '#' ) { while (this.i < this.s.length && this.s[this.i] !== '\n') this.i++; } else break; } };
PP.wsn = function () { for (;;) { this.ws(); var c = this.s[this.i]; if (c === '\n' || c === ';') this.i++; else break; } };
PP.resto = function () { return this.s.slice(this.i); };
PP.error = function (t) { throw new ErrPS(t || ("Unexpected token '" + (this.s.slice(this.i).split(/\s/)[0] || 'newline') + "' in expression or statement.")); };
PP.espera = function (c) { this.ws(); if (this.s[this.i] !== c) this.error("Missing '" + c + "' in expression."); this.i++; };

PP.programa = function (hasta) {
  var stmts = [];
  for (;;) {
    this.wsn();
    if (this.eof()) break;
    if (hasta && this.pk() === hasta) break;
    if (this.pk() === ')' || this.pk() === '}') this.error();
    stmts.push(this.sentencia());
    this.ws();
    var c = this.pk();
    if (!(this.eof() || c === '\n' || c === ';' || (hasta && c === hasta))) this.error();
  }
  return { stmts: stmts };
};

PP.palabraClave = function (kw) {
  var r = new RegExp('^' + kw + '(?![\\w-])', 'i');
  return r.test(this.resto());
};
PP.sentencia = function () {
  this.ws();
  var self = this, m;
  if (this.palabraClave('if')) {
    this.i += 2; var conds = [], otro = null;
    this.espera('('); var c1 = this.tuberia(); this.espera(')'); this.wsn(); this.espera('{'); var b1 = this.programa('}'); this.espera('}');
    conds.push({ c: c1, b: b1 });
    for (;;) {
      this.wsn();
      if (this.palabraClave('elseif')) { this.i += 6; this.espera('('); var c2 = this.tuberia(); this.espera(')'); this.wsn(); this.espera('{'); var b2 = this.programa('}'); this.espera('}'); conds.push({ c: c2, b: b2 }); }
      else if (this.palabraClave('else')) { this.i += 4; this.wsn(); this.espera('{'); otro = this.programa('}'); this.espera('}'); break; }
      else break;
    }
    return { t: 'if', conds: conds, otro: otro };
  }
  if (this.palabraClave('foreach') && /^foreach\s*\(/i.test(this.resto())) {
    this.i += 7; this.espera('(');
    this.ws(); if (this.pk() !== '$') this.error(); this.i++;
    var nm = /^\w+/.exec(this.resto())[0]; this.i += nm.length;
    this.ws(); if (!/^in(?![\w-])/i.test(this.resto())) this.error(); this.i += 2;
    var ex = this.tuberia(); this.espera(')'); this.wsn(); this.espera('{'); var cuerpo = this.programa('}'); this.espera('}');
    return { t: 'foreach', v: nm, e: ex, cuerpo: cuerpo };
  }
  if (this.palabraClave('while')) {
    this.i += 5; this.espera('('); var cw = this.tuberia(); this.espera(')'); this.wsn(); this.espera('{'); var bw = this.programa('}'); this.espera('}');
    return { t: 'while', c: cw, cuerpo: bw };
  }
  m = /^\$(?:(\w+):)?(\w+)\s*(\+=|-=|\*=|=)(?!=)/.exec(this.resto());
  if (m) {
    this.i += m[0].length;
    var val = this.tuberia(true);
    return { t: 'asig', ambito: m[1] ? m[1].toLowerCase() : null, nombre: m[2], op: m[3], valor: val };
  }
  return this.tuberia(false);
};

PP.redirecciones = function () {
  var reds = [];
  for (;;) {
    this.ws();
    var m = /^(\*>&1|2>&1|\*>>|\*>|2>>|2>|>>|>)/.exec(this.resto());
    if (!m) break;
    this.i += m[0].length;
    var r = { op: m[1] };
    if (m[1] !== '2>&1' && m[1] !== '*>&1') { this.ws(); r.destino = this.valorArg(); }
    reds.push(r);
  }
  return reds;
};

PP.tuberia = function (conAsig) {
  var elems = [];
  for (;;) {
    this.ws();
    elems.push(this.elemento());
    this.ws();
    if (this.pk() === '|' && this.pk(1) !== '|') { this.i++; this.wsn2(); continue; }
    break;
  }
  var reds = this.redirecciones();
  return { t: 'pipe', elems: elems, reds: reds };
};
PP.wsn2 = function () { for (;;) { this.ws(); if (this.pk() === '\n') this.i++; else break; } };

PP.esInicioExpresion = function () {
  var c = this.pk(), r = this.resto();
  if (c === '$' || c === '"' || c === "'" || c === '(' || c === '@' || c === '[' || c === '!' || c === '{') return true;
  if (/^\d/.test(c)) return true;
  if (c === '-' && /^-(\d|\.\d|\$|\(|not\b)/i.test(r)) return true;
  if (c === '+' && /^\+\d/.test(r)) return true;
  return false;
};

PP.elemento = function () {
  var ini = this.i;
  if (this.esInicioExpresion()) {
    var e = this.expr();
    return { t: 'expr', e: e, src: this.s.slice(ini, this.i) };
  }
  // comando
  var m = /^[^\s|;)}(]+/.exec(this.resto());
  if (!m) this.error();
  var nombre = m[0];
  if (nombre[0] === '&' && nombre.length === 1) { this.i++; this.ws(); var ne = this.valorPrimario(); return this.argumentos(ne, ini, true); }
  this.i += nombre.length;
  return this.argumentos(nombre, ini, false);
};

PP.argumentos = function (nombre, ini) {
  var items = [];
  for (;;) {
    this.ws();
    var c = this.pk();
    if (c === undefined || c === '\n' || c === '|' || c === ';' || c === ')' || c === '}') break;
    if (/^(\*>&1|2>&1|\*>>|\*>|2>>|2>|>>|>)/.test(this.resto())) break;
    if (c === '-' && /^-[A-Za-z?]/.test(this.resto())) {
      var m = /^-([A-Za-z?][\w-]*)(:)?/.exec(this.resto());
      this.i += m[0].length;
      if (m[2]) { this.ws0 = true; items.push({ p: m[1], v: this.valorArg(), adj: true }); }
      else items.push({ p: m[1] });
      continue;
    }
    items.push({ v: this.valorArg() });
  }
  return { t: 'cmd', nombre: nombre, items: items, src: this.s.slice(ini, this.i).trim() };
};

PP.valorArg = function () {
  this.ws();
  var v = this.valorArg1();
  this.ws();
  if (this.pk() === ',') {
    var items = [v];
    while (this.pk() === ',') { this.i++; this.wsn2(); items.push(this.valorArg1()); this.ws(); }
    return { t: 'lst', items: items };
  }
  return v;
};
PP.valorArg1 = function () {
  var c = this.pk();
  if (c === undefined) this.error();
  /* En modo argumento, '[' no abre una expresión: `Get-ChildItem [ap]*` es un comodín, como en pwsh real. */
  if ('$"\'(@{'.indexOf(c) >= 0 || /\d/.test(c) && /^\d+(\.\d+)?(?=[\s|;)},]|$)/.test(this.resto())) return this.sufijos(this.valorPrimario());
  if (c === '-' && /^-\d+(\.\d+)?(?=[\s|;)},]|$)/.test(this.resto())) { return this.valorPrimario(); }
  var m = /^[^\s|;)}(,"']+/.exec(this.resto());
  if (!m) this.error();
  this.i += m[0].length;
  return { t: 'bare', v: m[0] };
};

/* ---- expresiones ---- */
PP.expr = function () { return this.oLogico(); };
PP.oLogico = function () {
  var l = this.yLogico();
  for (;;) {
    this.ws();
    var m = /^-(or|xor)(?![\w-])/i.exec(this.resto());
    if (!m) return l;
    this.i += m[0].length; this.wsn2();
    l = { t: 'bin', op: m[1].toLowerCase(), l: l, r: this.yLogico() };
  }
};
PP.yLogico = function () {
  var l = this.comparacion();
  for (;;) {
    this.ws();
    var m = /^-and(?![\w-])/i.exec(this.resto());
    if (!m) return l;
    this.i += m[0].length; this.wsn2();
    l = { t: 'bin', op: 'and', l: l, r: this.comparacion() };
  }
};
var OPS_CMP = '(?:[ci]?(?:eq|ne|gt|ge|lt|le|like|notlike|match|notmatch|contains|notcontains|in|notin|replace|split)|is|isnot|join)';
PP.comparacion = function () {
  var l = this.aditiva();
  for (;;) {
    this.ws();
    var m = new RegExp('^-(' + OPS_CMP + ')(?![\\w-])', 'i').exec(this.resto());
    if (!m) return l;
    this.i += m[0].length; this.wsn2();
    l = { t: 'bin', op: m[1].toLowerCase(), l: l, r: this.aditiva() };
  }
};
PP.aditiva = function () {
  var l = this.multiplicativa();
  for (;;) {
    this.ws();
    var c = this.pk();
    if ((c === '+' || c === '-') && !/^-[A-Za-z]/.test(this.resto()) && this.pk(1) !== '=' ) { this.i++; this.wsn2(); l = { t: 'bin', op: c, l: l, r: this.multiplicativa() }; }
    else return l;
  }
};
PP.multiplicativa = function () {
  var l = this.formato();
  for (;;) {
    this.ws();
    var c = this.pk();
    if ((c === '*' || c === '/' || c === '%') && this.pk(1) !== '=') { this.i++; this.wsn2(); l = { t: 'bin', op: c, l: l, r: this.formato() }; }
    else return l;
  }
};
PP.formato = function () {
  var l = this.rango();
  for (;;) {
    this.ws();
    var m = /^-f(?![\w-])/i.exec(this.resto());
    if (!m) return l;
    this.i += m[0].length; this.wsn2();
    l = { t: 'bin', op: 'f', l: l, r: this.rango() };
  }
};
PP.rango = function () {
  var l = this.coma();
  this.ws();
  if (this.pk() === '.' && this.pk(1) === '.') { this.i += 2; return { t: 'rng', l: l, r: this.coma() }; }
  return l;
};
PP.coma = function () {
  var l = this.unaria();
  if (this.sinComa) return l;
  this.ws();
  if (this.pk() !== ',') return l;
  var items = [l];
  while (this.pk() === ',') { this.i++; this.wsn2(); items.push(this.unaria()); this.ws(); }
  return { t: 'lst', items: items };
};
PP.unaria = function () {
  this.ws();
  var r = this.resto(), m;
  if ((m = /^-not(?![\w-])/i.exec(r))) { this.i += m[0].length; return { t: 'un', op: 'not', e: this.unaria() }; }
  if (this.pk() === '!') { this.i++; return { t: 'un', op: 'not', e: this.unaria() }; }
  if (this.pk() === '-' && !/^-[A-Za-z]/.test(r)) { this.i++; return { t: 'un', op: 'neg', e: this.unaria() }; }
  if (this.pk() === '+' && !/^\+[A-Za-z]/.test(r)) { this.i++; return { t: 'un', op: 'pos', e: this.unaria() }; }
  if ((m = /^-(split|join)(?![\w-])/i.exec(r))) { this.i += m[0].length; return { t: 'un', op: m[1].toLowerCase(), e: this.unaria() }; }
  return this.sufijos(this.valorPrimario());
};

PP.sufijos = function (e) {
  for (;;) {
    var c = this.pk();
    if (c === '.' && this.pk(1) !== '.') {
      var m = /^\.([A-Za-z_]\w*)/.exec(this.resto());
      if (!m) {
        if (this.pk(1) === '$' || this.pk(1) === "'" || this.pk(1) === '"') { this.i++; var dn = this.valorPrimario(); e = { t: 'mem', e: e, nombre: dn, call: null }; continue; }
        return e;
      }
      this.i += m[0].length;
      if (this.pk() === '(') { var args = this.argsLlamada(); e = { t: 'mem', e: e, nombre: m[1], call: args }; }
      else e = { t: 'mem', e: e, nombre: m[1], call: null };
    } else if (c === ':' && this.pk(1) === ':') {
      this.i += 2;
      var m2 = /^[A-Za-z_]\w*/.exec(this.resto()); if (!m2) this.error();
      this.i += m2[0].length;
      var call = this.pk() === '(' ? this.argsLlamada() : null;
      e = { t: 'mem', e: e, nombre: m2[0], call: call, est: true };
    } else if (c === '[') {
      this.i++; this.sinComa++; var save = this.sinComa; this.sinComa = 0;
      var ix = this.expr(); this.sinComa = save - 1;
      this.espera(']');
      e = { t: 'idx', e: e, i: ix };
    } else return e;
  }
};
PP.argsLlamada = function () {
  this.i++; var args = []; var save = this.sinComa; this.sinComa = 1;
  this.wsn2();
  if (this.pk() === ')') { this.i++; this.sinComa = save; return args; }
  for (;;) {
    this.wsn2(); args.push(this.expr()); this.wsn2();
    if (this.pk() === ',') { this.i++; continue; }
    this.espera(')'); break;
  }
  this.sinComa = save;
  return args;
};

PP.cadenaSimple = function () {
  var s = '', i = this.i + 1, n = this.s.length;
  for (;;) {
    if (i >= n) this.error("The string is missing the terminator: '.");
    if (this.s[i] === "'") { if (this.s[i + 1] === "'") { s += "'"; i += 2; continue; } i++; break; }
    s += this.s[i++];
  }
  this.i = i;
  return { t: 'str', v: s };
};
PP.cadenaDoble = function () {
  var partes = [], buf = '', i = this.i + 1, n = this.s.length;
  for (;;) {
    if (i >= n) this.error('The string is missing the terminator: ".');
    var c = this.s[i];
    if (c === '"') { if (this.s[i + 1] === '"') { buf += '"'; i += 2; continue; } i++; break; }
    if (c === '`' && i + 1 < n) {
      var d = this.s[i + 1];
      buf += d === 'n' ? '\n' : d === 't' ? '\t' : d === 'r' ? '\r' : d === '0' ? '\0' : d; i += 2; continue;
    }
    if (c === '$') {
      var r = this.s.slice(i + 1);
      var m = /^(?:(env|global|script):)?([A-Za-z_]\w*)/.exec(r) || /^([?_])/.exec(r) && [RegExp.lastMatch, undefined, RegExp.lastMatch];
      if (r[0] === '(') {
        var sub = new PSParser(this.s); sub.i = i + 2;
        var prog = sub.programa(')'); sub.espera(')');
        if (buf) { partes.push(buf); buf = ''; }
        partes.push({ t: 'sub', prog: prog }); i = sub.i; continue;
      }
      if (r[0] === '{') { var e = r.indexOf('}'); if (buf) { partes.push(buf); buf = ''; } partes.push({ t: 'var', nombre: r.slice(1, e), ambito: null }); i += e + 2; continue; }
      if (m) {
        if (buf) { partes.push(buf); buf = ''; }
        partes.push({ t: 'var', nombre: m[2], ambito: m[1] ? m[1].toLowerCase() : null });
        i += 1 + m[0].length; continue;
      }
      buf += '$'; i++; continue;
    }
    buf += c; i++;
  }
  if (buf) partes.push(buf);
  this.i = i;
  if (partes.every(function (p) { return typeof p === 'string'; })) return { t: 'str', v: partes.join('') };
  return { t: 'exp', partes: partes };
};

PP.valorPrimario = function () {
  this.ws();
  var c = this.pk(), r = this.resto(), m;
  if (c === undefined) this.error();
  if (c === '"') return this.cadenaDoble();
  if (c === "'") return this.cadenaSimple();
  if (c === '$') {
    if (r[1] === '(') {
      this.i += 2; var sv = this.sinComa; this.sinComa = 0;
      var prog = this.programa(')'); this.sinComa = sv; this.espera(')');
      return { t: 'sub', prog: prog };
    }
    if ((m = /^\$\{([^}]*)\}/.exec(r))) { this.i += m[0].length; return { t: 'var', nombre: m[1], ambito: null }; }
    if ((m = /^\$(?:(env|global|script|local):)?([A-Za-z_]\w*|\?|\$|\^)/.exec(r))) { this.i += m[0].length; return { t: 'var', nombre: m[2], ambito: m[1] ? m[1].toLowerCase() : null }; }
    this.error();
  }
  if (c === '@') {
    if (r[1] === '(') {
      this.i += 2; var sv2 = this.sinComa; this.sinComa = 0;
      var p2 = this.programa(')'); this.sinComa = sv2; this.espera(')');
      return { t: 'arr', prog: p2 };
    }
    if (r[1] === '{') {
      this.i += 2; var sv3 = this.sinComa; this.sinComa = 0;
      var pares = [];
      for (;;) {
        this.wsn();
        if (this.pk() === '}') { this.i++; break; }
        var k;
        if (this.pk() === "'") k = this.cadenaSimple(); else if (this.pk() === '"') k = this.cadenaDoble();
        else { var km = /^[\w-]+/.exec(this.resto()); if (!km) this.error(); this.i += km[0].length; k = { t: 'str', v: km[0] }; }
        this.ws(); if (this.pk() !== '=') this.error('Missing = operator after key in hash literal.'); this.i++;
        this.wsn2();
        var v = this.tuberia(false);
        pares.push({ k: k, v: v });
        this.ws();
        if (this.pk() === '\n' || this.pk() === ';') continue;
        if (this.pk() === '}') { this.i++; break; }
        this.error();
      }
      this.sinComa = sv3;
      return { t: 'hash', pares: pares };
    }
    this.error();
  }
  if (c === '(') {
    this.i++; var sv4 = this.sinComa; this.sinComa = 0;
    this.wsn2();
    var tp = this.tuberia(false);
    this.wsn2(); this.espera(')'); this.sinComa = sv4;
    return { t: 'paren', p: tp };
  }
  if (c === '{') {
    var ini = this.i; this.i++; var sv5 = this.sinComa; this.sinComa = 0;
    var pb = this.programa('}'); this.espera('}'); this.sinComa = sv5;
    return { t: 'block', prog: pb, src: this.s.slice(ini, this.i) };
  }
  if (c === '[') {
    m = /^\[([A-Za-z_][\w.]*(?:\[\])?)\]/.exec(r);
    if (!m) this.error();
    this.i += m[0].length;
    if (this.pk() === ':' && this.pk(1) === ':') return { t: 'tipo', nombre: m[1] };
    return { t: 'cast', tipo: m[1], e: this.unaria() };
  }
  if ((m = /^0[xX][0-9a-fA-F]+/.exec(r))) { this.i += m[0].length; return { t: 'num', v: parseInt(m[0], 16) }; }
  if ((m = /^-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?(kb|mb|gb|tb)?/i.exec(r))) {
    this.i += m[0].length;
    var f = { kb: 1024, mb: 1048576, gb: 1073741824, tb: 1099511627776 }[(m[1] || '').toLowerCase()] || 1;
    return { t: 'num', v: parseFloat(m[0]) * f };
  }
  this.error();
};


/* ====================================================================
   9. PowerShell: valores, conversión y formato de salida
   ==================================================================== */
function PSO(tipo, pares) { this.tipo = tipo; this.p = new Map(); this.x = null; this.str = null; this.vista = null; var self = this; (pares || []).forEach(function (kv) { self.p.set(kv[0], kv[1]); }); }
function FmtText(texto) { this.texto = texto; }
function Bloque(prog, src) { this.prog = prog; this.src = src; }
var T_CUSTOM = 'System.Management.Automation.PSCustomObject';
var T_HASH = 'System.Collections.Hashtable';

function getProp(o, nombre) {
  var l = nombre.toLowerCase(), r;
  o.p.forEach(function (v, k) { if (r === undefined && k.toLowerCase() === l) r = v; });
  if (r === undefined && o.x) o.x.forEach(function (v, k) { if (r === undefined && k.toLowerCase() === l) r = v; });
  return r;
}
function nombreProp(o, nombre) {
  var l = nombre.toLowerCase(), r;
  o.p.forEach(function (v, k) { if (r === undefined && k.toLowerCase() === l) r = k; });
  if (r === undefined && o.x) o.x.forEach(function (v, k) { if (r === undefined && k.toLowerCase() === l) r = k; });
  return r;
}
function esPSO(v) { return v instanceof PSO; }
function esFecha(v) { return v instanceof Date; }
function esHash(o) { return esPSO(o) && o.tipo === T_HASH; }
function claves(o) { var a = []; o.p.forEach(function (v, k) { a.push(k); }); return a; }
function crearObj(tipo, obj) { var o = new PSO(tipo); Object.keys(obj).forEach(function (k) { o.p.set(k, obj[k]); }); return o; }

function fmtNum(n) {
  if (!isFinite(n)) return n > 0 ? 'Infinity' : n < 0 ? '-Infinity' : 'NaN';
  var s = Number.isInteger(n) ? String(n) : String(parseFloat(n.toPrecision(15)));
  if (/e/.test(s)) { s = s.replace(/e\+?(-?)(\d+)/, function (_, sg, d) { return 'E' + (sg ? '-' : '+') + pad(d, 2); }); }
  return s;
}
function aTexto(v) {
  if (v === null || v === undefined) return '';
  if (typeof v === 'string') return v;
  if (typeof v === 'number') return fmtNum(v);
  if (typeof v === 'boolean') return v ? 'True' : 'False';
  if (esFecha(v)) return fechaCorta(v.getTime());
  if (Array.isArray(v)) return v.map(aTexto).join(' ');
  if (v instanceof Bloque) return v.src.slice(1, -1);
  if (v instanceof FmtText) return v.texto;
  if (esPSO(v)) {
    if (v.str) return v.str(v);
    if (v.tipo === T_HASH) return 'System.Collections.Hashtable';
    if (v.vista === 'fs') return getProp(v, 'FullName');
    return '@{' + claves(v).map(function (k) { return k + '=' + celda(v.p.get(k)); }).join('; ') + '}';
  }
  return String(v);
}
function celda(v) {
  if (v === null || v === undefined) return '';
  if (Array.isArray(v)) return '{' + v.map(celda).join(', ') + '}';
  if (esPSO(v) && v.vista === 'fs') return getProp(v, 'Name');
  if (esPSO(v) && v.tipo === T_HASH) return 'System.Collections.Hashtable';
  return aTexto(v);
}
function aNum(v) {
  if (typeof v === 'number') return v;
  if (typeof v === 'boolean') return v ? 1 : 0;
  if (v === null || v === undefined) return 0;
  if (esFecha(v)) return v.getTime();
  var s = String(v).trim();
  if (s === '') return 0;
  if (/^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/.test(s)) return parseFloat(s);
  if (/^0x[0-9a-f]+$/i.test(s)) return parseInt(s, 16);
  return NaN;
}
function esNumerico(v) { return typeof v === 'number' || (typeof v === 'string' && !isNaN(aNum(v)) && v.trim() !== ''); }
function aBool(v) {
  if (v === null || v === undefined) return false;
  if (typeof v === 'boolean') return v;
  if (typeof v === 'number') return v !== 0;
  if (typeof v === 'string') return v !== '';
  if (Array.isArray(v)) return v.length === 0 ? false : v.length === 1 ? aBool(v[0]) : true;
  return true;
}
function aArr(v) { return v === null || v === undefined ? [] : Array.isArray(v) ? v : [v]; }
function colapsar(a) { return a.length === 0 ? null : a.length === 1 ? a[0] : a; }
function aplanar(a) { var r = []; a.forEach(function (x) { if (Array.isArray(x)) r = r.concat(aplanar(x)); else r.push(x); }); return r; }

function psIgual(a, b, cs) {
  if (a === null || a === undefined) return b === null || b === undefined;
  if (b === null || b === undefined) return false;
  if (typeof a === 'string') { var sb = aTexto(b); return cs ? a === sb : a.toLowerCase() === sb.toLowerCase(); }
  if (typeof a === 'number') { var nb = aNum(b); return a === nb; }
  if (typeof a === 'boolean') return a === aBool(b);
  if (esFecha(a)) return esFecha(b) && a.getTime() === b.getTime();
  return a === b;
}
function psComp(a, b, cs) {
  if (typeof a === 'number') { var nb = aNum(b); return a < nb ? -1 : a > nb ? 1 : 0; }
  if (esFecha(a)) { var tb = esFecha(b) ? b.getTime() : aNum(b); return a.getTime() < tb ? -1 : a.getTime() > tb ? 1 : 0; }
  if (a === null || a === undefined) a = '';
  var sa = aTexto(a), sb = aTexto(b);
  if (!cs) { sa = sa.toLowerCase(); sb = sb.toLowerCase(); }
  return cmpLocale(sa, sb);
}
function psRegex(pat, cs, global) {
  try { return new RegExp(pat, (cs ? '' : 'i') + (global ? 'g' : '')); }
  catch (e) { throw new ErrPS("Cannot process argument because the value of argument \"pattern\" is not valid. Change the value of the \"pattern\" argument and run the operation again."); }
}

/* ---- tablas y listas ---- */
function esNumCelda(v) { return typeof v === 'number'; }
function tabla(cols, filas, ancho) {                    // cols: [{n, der}], filas: [[texto]]
  var w = cols.map(function (c, i) { return Math.max(c.n.length, Math.max.apply(null, filas.map(function (f) { return f[i].length; }).concat([0]))); });
  var tot = w.reduce(function (a, b) { return a + b; }, 0) + cols.length - 1;
  if (tot > ancho) {
    var ult = cols.length - 1, resto = ancho - (tot - w[ult]);
    if (resto >= 4) w[ult] = resto;
  }
  function fila(vals, esCab) {
    return vals.map(function (t, i) {
      if (t.length > w[i]) t = t.slice(0, Math.max(0, w[i] - 1)) + '…';
      return cols[i].der ? padL(t, w[i]) : padR(t, w[i]);
    }).join(' ').replace(/\s+$/, '');
  }
  var out = [fila(cols.map(function (c) { return c.n; }), true), fila(cols.map(function (c, i) { return new Array(c.n.length + 1).join('-'); }))];
  filas.forEach(function (f) { out.push(fila(f)); });
  return out;
}
function listaTexto(obj, nombres, ancho) {
  var w = Math.max.apply(null, nombres.map(function (n) { return n.length; }).concat([0])), out = [];
  nombres.forEach(function (n) {
    var v = getProp(obj, n), t = esFecha(v) ? fechaCorta(v.getTime()) : celda(v);
    var sangria = w + 3, pref = padR(n, w) + ' : ';
    var trozos = [], base = String(t).split('\n');
    base.forEach(function (ln) {
      while (ln.length > ancho - sangria && ln.length > 0) {
        var cut = ln.lastIndexOf(' ', ancho - sangria); if (cut <= 0) cut = ancho - sangria;
        trozos.push(ln.slice(0, cut + (ln[cut] === ' ' ? 1 : 0))); ln = ln.slice(cut + (ln[cut] === ' ' ? 1 : 0));
      }
      trozos.push(ln);
    });
    trozos.forEach(function (tr, i) { out.push(i === 0 ? pref + tr : new Array(sangria + 1).join(' ') + tr); });
  });
  return out;
}
var ANCHO_PS = 120;
function formatearTabla(objs, props) {
  var o0 = objs[0];
  props = props || claves(o0);
  var cols = props.map(function (n) {
    var v0 = getProp(o0, n);
    return { n: nombreProp(o0, n) || n, der: esNumCelda(v0) };
  });
  var filas = objs.map(function (o) { return props.map(function (n) { var v = getProp(o, n); return esFecha(v) ? fechaCorta(v.getTime()) : (typeof v === 'number' && !Number.isInteger(v) ? v.toFixed(3) : celda(v)); }); });
  return [''].concat(tabla(cols, filas, ANCHO_PS)).concat(['']);
}
function formatearLista(objs, props) {
  var out = [''];
  objs.forEach(function (o) { out = out.concat(listaTexto(o, props || claves(o), ANCHO_PS)); out.push(''); });
  return out;
}
function fechaTablaFs(ms) { var p = pf(ms); return padL(fmtNet(ms, 'M/d/yyyy'), 10) + ' ' + padL(fmtNet(ms, 'h:mm tt'), 8); }
function tablaFs(objs) {
  var out = ['', 'Mode' + '   ' + ' ' + padL('LastWriteTime', 26) + ' ' + padL('Length', 14) + ' Name', '----   ' + ' ' + padL('-------------', 26) + ' ' + padL('------', 14) + ' ----'];
  out = [out[0], padR('Mode', 7) + ' ' + padL('LastWriteTime', 26) + ' ' + padL('Length', 14) + ' Name', padR('----', 7) + ' ' + padL('-------------', 26) + ' ' + padL('------', 14) + ' ----'];
  objs.forEach(function (o) {
    var esD = getProp(o, 'PSIsContainer');
    out.push(padR(getProp(o, 'Mode'), 7) + ' ' + padL(fechaTablaFs(getProp(o, 'LastWriteTime').getTime()), 26) + ' ' + padL(esD ? '' : getProp(o, 'Length'), 14) + ' ' + getProp(o, 'Name'));
  });
  out.push('');
  return out;
}
function tablaMiembros(objs) {
  var cols = [{ n: 'Name' }, { n: 'MemberType' }, { n: 'Definition' }];
  var filas = objs.map(function (o) { return [getProp(o, 'Name'), getProp(o, 'MemberType'), getProp(o, 'Definition')]; });
  var w = [0, 1].map(function (i) { return Math.max(cols[i].n.length, Math.max.apply(null, filas.map(function (f) { return f[i].length; }))); });
  function lin(a) { var t = padR(a[0], w[0]) + ' ' + padR(a[1], w[1]) + ' ' + a[2]; return t.length > ANCHO_PS ? t.slice(0, ANCHO_PS - 1) + '…' : t.replace(/\s+$/, ''); }
  var out = ['', lin(['Name', 'MemberType', 'Definition']), lin(['----', '----------', '----------'])];
  filas.forEach(function (f) { out.push(lin(f)); });
  return out;
}
var COLS_PROC = [['NPM(K)', 6], ['PM(M)', 8], ['WS(M)', 8], ['CPU(s)', 8], ['Id', 6], ['SI', 3], ['ProcessName', 0]];
function tablaProc(objs) {
  var out = ['', COLS_PROC.map(function (c) { return c[1] ? padL(c[0], c[1]) : c[0]; }).join(' '), COLS_PROC.map(function (c) { return c[1] ? padL(new Array(c[0].length + 1).join('-'), c[1]) : new Array(c[0].length + 1).join('-'); }).join(' ')];
  objs.forEach(function (o) {
    out.push([padL(getProp(o, 'NPM') , 6), padL((getProp(o, 'PM') / 1048576).toFixed(2), 8), padL((getProp(o, 'WorkingSet') / 1048576).toFixed(2), 8),
              padL(getProp(o, 'CPU') === null ? '' : getProp(o, 'CPU').toFixed(2), 8), padL(getProp(o, 'Id'), 6), padL(getProp(o, 'SI'), 3), getProp(o, 'ProcessName')].join(' '));
  });
  out.push('');
  return out;
}

function formatearSalida(vals) {                        // Out-Default
  var out = '', i = 0;
  vals = aplanar(vals);
  while (i < vals.length) {
    var v = vals[i];
    if (v === null || v === undefined) { i++; continue; }
    if (v instanceof FmtText) { out += v.texto; i++; continue; }
    if (esPSO(v) && v.vista === 'cadena') { out += aTexto(v) + '\n'; i++; continue; }
    if (esPSO(v)) {
      var j = i, grupo = [];
      var clave = v.vista === 'fs' ? 'fs' : v.vista === 'miembro' ? 'm' + getProp(v, 'TypeName') : v.vista ? v.vista : v.tipo + '|' + claves(v).join(',');
      while (j < vals.length && esPSO(vals[j]) && (vals[j].vista === 'fs' ? 'fs' : vals[j].vista === 'miembro' ? 'm' + getProp(vals[j], 'TypeName') : vals[j].vista ? vals[j].vista : vals[j].tipo + '|' + claves(vals[j]).join(',')) === clave) { grupo.push(vals[j]); j++; }
      var lineasG;
      if (v.vista === 'fs') {
        lineasG = [];
        var k = 0;
        while (k < grupo.length) {
          var dir = getProp(grupo[k], 'DirectoryName'), sub = [];
          while (k < grupo.length && getProp(grupo[k], 'DirectoryName') === dir) { sub.push(grupo[k]); k++; }
          lineasG = lineasG.concat(['', '    Directory: ' + dir]).concat(tablaFs(sub));
        }
      } else if (v.vista === 'miembro') lineasG = ['', '   TypeName: ' + getProp(v, 'TypeName')].concat(tablaMiembros(grupo)).concat(['']);
      else if (v.vista === 'proc') lineasG = tablaProc(grupo);
      else if (v.vista === 'ruta') lineasG = formatearTabla(grupo);
      else if (v.vista === 'lista' || (claves(v).length > 4 && v.tipo !== T_HASH)) lineasG = formatearLista(grupo, v.listaDef);
      else if (v.tipo === T_HASH) lineasG = [''].concat(tabla([{ n: 'Name' }, { n: 'Value' }], flatMapHash(grupo[0]), ANCHO_PS)).concat(['']);
      else lineasG = formatearTabla(grupo);
      out += lineasG.join('\n') + '\n';
      i = j; continue;
    }
    if (esFecha(v)) out += fechaLarga(v.getTime()) + '\n';
    else out += aTexto(v) + '\n';
    i++;
  }
  return out;
}
function flatMapHash(h) { return claves(h).map(function (k) { return [k, celda(h.p.get(k))]; }); }

/* Objetos «planos» para el visualizador de tuberías */
function plano(v) {
  if (v === null || v === undefined || typeof v !== 'object') return v;
  if (esFecha(v)) return fmtNet(v.getTime(), "yyyy-MM-dd'T'HH:mm:ss");
  if (Array.isArray(v)) return v.map(plano);
  if (v instanceof FmtText) return v.texto;
  if (!esPSO(v)) return String(v);
  var o = { tipo: v.tipo };
  v.p.forEach(function (val, k) { o[k] = plano(val); });
  if (v.x) v.x.forEach(function (val, k) { if (!(k in o)) o[k] = plano(val); });
  return o;
}


/* ====================================================================
   10. PowerShell: evaluador
   ==================================================================== */
ErrPS.prototype = Object.create(Error.prototype);
function TipoRef(n) { this.nombre = n; }
function tipoCorto(n) { return n.replace(/^system\./i, '').split('.').pop().toLowerCase(); }

function getVar(S, nombre, ambito) {
  var l = nombre.toLowerCase();
  if (ambito === 'env') { var e = S.envPS.get(l); return e === undefined ? null : e; }
  switch (l) {
    case 'true': return true; case 'false': return false; case 'null': return null;
    case '_': case 'psitem': { var u = S.vars.get('_'); return u === undefined ? null : u; }
    case '?': return S.psOk;
    case 'pwd': { var o = new PSO('System.Management.Automation.PathInfo'); var rs = rutaStr(S, S.cwd); o.p.set('Path', rs); o.str = function () { return rs; }; o.x = new Map([['Drive', 'C'], ['Provider', 'Microsoft.PowerShell.Core\\FileSystem'], ['ProviderPath', rs]]); o.vista = 'ruta'; return o; }
    case 'home': return rutaStr(S, S.home);
    case 'lastexitcode': return S.lastExit === undefined ? null : S.lastExit;
    case 'pid': return 4242;
    case 'psversiontable': return S.versionTable();
    case 'psscriptroot': return rutaStr(S, S.cwd);
    case 'ofs': return ' ';
    case 'pshome': return 'C:\\Program Files\\PowerShell\\7';
    case 'args': return [];
  }
  var v = S.vars.get(l);
  return v === undefined ? null : v;
}
function setVar(S, nombre, valor, ambito) {
  var l = nombre.toLowerCase();
  if (ambito === 'env') { if (valor === null) S.envPS.delete(l); else S.envPS.set(l, aTexto(valor)); return; }
  S.vars.set(l, valor);
}

function argValor(S, n) {
  if (n.t === 'bare') { return /^-?\d+(\.\d+)?$/.test(n.v) ? parseFloat(n.v) : n.v; }
  return evalNodo(S, n);
}

function redondeoBanquero(x, d) {
  var f = Math.pow(10, d || 0), y = x * f, r = Math.round(y);
  if (Math.abs(y % 1) === 0.5 && r % 2 !== 0) r -= 1;
  return r / f;
}
function conMiles(s) { var p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return p.join('.'); }
function fmtNumero(v, f) {
  var n = aNum(v), m;
  if ((m = /^([FfNnDdPpXxGgEe])(\d*)$/.exec(f))) {
    var d = m[2] === '' ? null : +m[2], t = m[1].toUpperCase();
    if (t === 'F') return n.toFixed(d === null ? 2 : d);
    if (t === 'N') return conMiles(n.toFixed(d === null ? 2 : d));
    if (t === 'D') return (n < 0 ? '-' : '') + pad(Math.abs(Math.trunc(n)), d || 1);
    if (t === 'P') return (n * 100).toFixed(d === null ? 2 : d) + ' %';
    if (t === 'X') return pad(Math.trunc(n).toString(16)[m[1] === 'x' ? 'toString' : 'toUpperCase'] ? (m[1] === 'x' ? Math.trunc(n).toString(16) : Math.trunc(n).toString(16).toUpperCase()) : '', d || 1);
    if (t === 'E') return n.toExponential(d === null ? 6 : d).replace(/e([+-])(\d+)/, function (_, s, e) { return 'E' + s + pad(e, 3); });
    return fmtNum(n);
  }
  if (/^[#0,]*\.?[#0]*$/.test(f) && /[#0]/.test(f)) {
    var dec = (f.split('.')[1] || '').length, entero = f.split('.')[0], ceros = (entero.replace(/[#,]/g, '')).length;
    var s = Math.abs(n).toFixed(dec), partes = s.split('.');
    partes[0] = pad(partes[0].replace(/^0+(?=\d)/, partes[0] === '0' && ceros === 0 ? '' : ''), ceros);
    if (entero.indexOf(',') >= 0) partes[0] = conMiles(partes[0]);
    return (n < 0 ? '-' : '') + partes.join('.');
  }
  return f;
}
function psFormato(fmt, args) {
  return String(fmt).replace(/\{\{|\}\}|\{(\d+)(?:,(-?\d+))?(?::([^}]*))?\}/g, function (t, i, al, f) {
    if (t === '{{') return '{'; if (t === '}}') return '}';
    var v = args[+i], s;
    if (v === undefined) throw new ErrPS('Index (zero based) must be greater than or equal to zero and less than the size of the argument list.');
    if (f !== undefined && f !== '') s = esFecha(v) ? fmtNet(v.getTime(), f) : (typeof v === 'number' || esNumerico(v) && !/^[A-Za-z]/.test(f) ? fmtNumero(v, f) : aTexto(v));
    else s = esFecha(v) ? fechaCorta(v.getTime()) : aTexto(v);
    if (al !== undefined) s = +al < 0 ? padR(s, -al) : padL(s, +al);
    return s;
  });
}

function comodinPS(pat, texto, cs) { return comodinARegExp(charsDe(pat, true), !cs).test(texto); }

function compararUno(op, a, b, cs) {
  switch (op) {
    case 'eq': return psIgual(a, b, cs);
    case 'ne': return !psIgual(a, b, cs);
    case 'gt': return psComp(a, b, cs) > 0;
    case 'ge': return psComp(a, b, cs) >= 0;
    case 'lt': return psComp(a, b, cs) < 0;
    case 'le': return psComp(a, b, cs) <= 0;
    case 'like': return comodinPS(aTexto(b), aTexto(a), cs);
    case 'notlike': return !comodinPS(aTexto(b), aTexto(a), cs);
    case 'match': return psRegex(aTexto(b), cs).test(aTexto(a));
    case 'notmatch': return !psRegex(aTexto(b), cs).test(aTexto(a));
  }
  return false;
}
function tipoCoincide(v, nombre) {
  var t = tipoCorto(nombre);
  if (t === 'string') return typeof v === 'string';
  if (t === 'int' || t === 'int32' || t === 'long' || t === 'double') return typeof v === 'number';
  if (t === 'bool') return typeof v === 'boolean';
  if (t === 'array') return Array.isArray(v);
  if (t === 'datetime') return esFecha(v);
  if (t === 'hashtable') return esHash(v);
  if (t === 'pscustomobject') return esPSO(v) && v.tipo === T_CUSTOM;
  return false;
}
function timeSpan(ms) {
  var o = new PSO('System.TimeSpan'), t = Math.abs(ms), sg = ms < 0 ? -1 : 1;
  var d = Math.floor(t / 86400000), h = Math.floor(t / 3600000) % 24, mi = Math.floor(t / 60000) % 60, s = Math.floor(t / 1000) % 60;
  [['Days', sg * d], ['Hours', sg * h], ['Minutes', sg * mi], ['Seconds', sg * s], ['Milliseconds', sg * (t % 1000)], ['TotalDays', ms / 86400000], ['TotalHours', ms / 3600000], ['TotalMinutes', ms / 60000], ['TotalSeconds', ms / 1000], ['TotalMilliseconds', ms]].forEach(function (kv) { o.p.set(kv[0], kv[1]); });
  o.str = function () { return (ms < 0 ? '-' : '') + (d ? d + '.' : '') + pad(h, 2) + ':' + pad(mi, 2) + ':' + pad(s, 2); };
  o.vista = 'lista';
  return o;
}

function evalBin(S, n) {
  var op = n.op;
  if (op === 'and') return aBool(evalNodo(S, n.l)) && aBool(evalNodo(S, n.r));
  if (op === 'or') return aBool(evalNodo(S, n.l)) || aBool(evalNodo(S, n.r));
  var l = evalNodo(S, n.l), r = evalNodo(S, n.r);
  return aplicarBin(op, l, r);
}
function aplicarBin(op, l, r) {
  if (op === 'xor') return aBool(l) !== aBool(r);
  var cs = false;
  var m = /^([ci])(eq|ne|gt|ge|lt|le|like|notlike|match|notmatch|contains|notcontains|in|notin|replace|split)$/.exec(op);
  if (m) { cs = m[1] === 'c'; op = m[2]; }
  switch (op) {
    case '+':
      if (Array.isArray(l)) return l.concat(Array.isArray(r) ? r : [r]);
      if (l === null) return r;
      if (typeof l === 'string') return l + aTexto(r);
      if (typeof l === 'number') { var nr = aNum(r); if (isNaN(nr)) throw new ErrPS("Cannot convert value \"" + aTexto(r) + "\" to type \"System.Int32\". Error: \"The input string '" + aTexto(r) + "' was not in a correct format.\""); return l + nr; }
      if (esFecha(l) && esPSO(r)) return new Date(l.getTime() + getProp(r, 'TotalMilliseconds'));
      return l + r;
    case '-':
      if (esFecha(l) && esFecha(r)) return timeSpan(l.getTime() - r.getTime());
      if (esFecha(l) && esPSO(r)) return new Date(l.getTime() - getProp(r, 'TotalMilliseconds'));
      return aNum(l) - aNum(r);
    case '*':
      if (typeof l === 'string') return new Array(Math.max(0, aNum(r)) + 1).join(l);
      if (Array.isArray(l)) { var rr = []; for (var q = 0; q < aNum(r); q++) rr = rr.concat(l); return rr; }
      return aNum(l) * aNum(r);
    case '/': if (aNum(r) === 0) throw new ErrPS('Attempted to divide by zero.'); return aNum(l) / aNum(r);
    case '%': if (aNum(r) === 0) throw new ErrPS('Attempted to divide by zero.'); return aNum(l) % aNum(r);
    case 'f': return psFormato(aTexto(l), aArr(r));
    case 'contains': return aArr(l).some(function (x) { return psIgual(x, r, cs); });
    case 'notcontains': return !aArr(l).some(function (x) { return psIgual(x, r, cs); });
    case 'in': return aArr(r).some(function (x) { return psIgual(x, l, cs); });
    case 'notin': return !aArr(r).some(function (x) { return psIgual(x, l, cs); });
    case 'is': return tipoCoincide(l, r.nombre || aTexto(r));
    case 'isnot': return !tipoCoincide(l, r.nombre || aTexto(r));
    case 'join': return aArr(l).map(aTexto).join(r === null ? '' : aTexto(r));
    case 'replace': {
      var pr = aArr(r), pat = aTexto(pr[0]), rep = pr.length > 1 ? aTexto(pr[1]) : '', rx = psRegex(pat, cs, true);
      return aArr(l).length > 1 || Array.isArray(l) ? l.map(function (x) { return aTexto(x).replace(rx, rep); }) : aTexto(l).replace(rx, rep);
    }
    case 'split': { var sp = aTexto(Array.isArray(r) ? r[0] : r); return aTexto(l).split(psRegex(sp, cs, true)); }
    default:
      if (Array.isArray(l)) return l.filter(function (x) { return compararUno(op, x, r, cs); });
      return compararUno(op, l, r, cs);
  }
}

var PROPS_FECHA = {
  year: function (d) { return pf(d.getTime()).y; }, month: function (d) { return pf(d.getTime()).mo + 1; }, day: function (d) { return pf(d.getTime()).d; },
  hour: function (d) { return pf(d.getTime()).h; }, minute: function (d) { return pf(d.getTime()).mi; }, second: function (d) { return pf(d.getTime()).s; },
  dayofweek: function (d) { return DIAS_EN[pf(d.getTime()).wd]; }, dayofyear: function (d) { var p = pf(d.getTime()); return Math.floor((Date.UTC(p.y, p.mo, p.d) - Date.UTC(p.y, 0, 1)) / 86400000) + 1; },
  date: function (d) { var p = pf(d.getTime()); return new Date(Date.UTC(p.y, p.mo, p.d) - ZONA); }, ticks: function (d) { return d.getTime() * 10000 + 621355968000000000; },
  timeofday: function (d) { var p = pf(d.getTime()); return timeSpan(((p.h * 60 + p.mi) * 60 + p.s) * 1000); }
};
function getMiembro(S, t, nombre) {
  var l = nombre.toLowerCase();
  if (t === null || t === undefined) return l === 'count' || l === 'length' ? 0 : null;
  if (Array.isArray(t)) {
    if (l === 'count' || l === 'length') return t.length;
    var r = [];
    t.forEach(function (x) { var v = getMiembro(S, x, nombre); if (v !== null && v !== undefined) { if (Array.isArray(v)) r = r.concat(v); else r.push(v); } });
    return r.length === 0 ? null : r;
  }
  if (typeof t === 'string') { if (l === 'length') return t.length; if (l === 'count') return 1; return null; }
  if (typeof t === 'number' || typeof t === 'boolean') return l === 'count' ? 1 : null;
  if (esFecha(t)) { var f = PROPS_FECHA[l]; return f ? f(t) : null; }
  if (esPSO(t)) {
    var v = getProp(t, nombre);
    if (v !== undefined) return v;
    if (t.tipo === T_HASH) { if (l === 'keys') return claves(t); if (l === 'values') { var a = []; t.p.forEach(function (x) { a.push(x); }); return a; } if (l === 'count') return t.p.size; }
    if (l === 'count') return 1;
    return null;
  }
  return null;
}

function llamarMetodo(S, t, nombre, args, nodoDestino) {
  var l = nombre.toLowerCase();
  function mal() { throw new ErrPS("Method invocation failed because [" + tipoNombre(t) + "] does not contain a method named '" + nombre + "'."); }
  if (t === null || t === undefined) throw new ErrPS("You cannot call a method on a null-valued expression.");
  if (typeof t === 'string') {
    switch (l) {
      case 'toupper': case 'toupperinvariant': return t.toUpperCase();
      case 'tolower': case 'tolowerinvariant': return t.toLowerCase();
      case 'trim': return args.length ? t.replace(new RegExp('^[' + escRe(aTexto(args[0])) + ']+|[' + escRe(aTexto(args[0])) + ']+$', 'g'), '') : t.trim();
      case 'trimstart': return t.replace(/^\s+/, ''); case 'trimend': return t.replace(/\s+$/, '');
      case 'replace': return t.split(aTexto(args[0])).join(aTexto(args[1]));
      case 'contains': return t.indexOf(aTexto(args[0])) >= 0;
      case 'startswith': return t.toLowerCase().indexOf(aTexto(args[0]).toLowerCase()) === 0 && true;
      case 'endswith': { var e = aTexto(args[0]); return t.length >= e.length && t.slice(t.length - e.length).toLowerCase() === e.toLowerCase(); }
      case 'substring': return args.length > 1 ? t.substr(aNum(args[0]), aNum(args[1])) : t.slice(aNum(args[0]));
      case 'indexof': return t.indexOf(aTexto(args[0]));
      case 'lastindexof': return t.lastIndexOf(aTexto(args[0]));
      case 'padleft': return padL(t, aNum(args[0])); case 'padright': return padR(t, aNum(args[0]));
      case 'split': return args.length ? t.split(aTexto(args[0])) : t.split(/\s+/);
      case 'tostring': return t;
      case 'tochararray': return t.split('');
      case 'equals': return t === aTexto(args[0]);
      case 'insert': return t.slice(0, aNum(args[0])) + aTexto(args[1]) + t.slice(aNum(args[0]));
      case 'remove': return t.slice(0, aNum(args[0])) + (args.length > 1 ? t.slice(aNum(args[0]) + aNum(args[1])) : '');
      case 'normalize': return t.normalize();
    }
    mal();
  }
  if (typeof t === 'number') {
    if (l === 'tostring') return args.length && typeof args[0] === 'string' ? fmtNumero(t, args[0]) : fmtNum(t);
    if (l === 'equals') return t === aNum(args[0]);
    mal();
  }
  if (typeof t === 'boolean') { if (l === 'tostring') return aTexto(t); mal(); }
  if (esFecha(t)) {
    var ms = t.getTime();
    switch (l) {
      case 'adddays': return new Date(ms + aNum(args[0]) * 86400000);
      case 'addhours': return new Date(ms + aNum(args[0]) * 3600000);
      case 'addminutes': return new Date(ms + aNum(args[0]) * 60000);
      case 'addseconds': return new Date(ms + aNum(args[0]) * 1000);
      case 'addmonths': { var p = pf(ms); return new Date(Date.UTC(p.y, p.mo + aNum(args[0]), p.d, p.h, p.mi, p.s) - ZONA); }
      case 'addyears': { var p2 = pf(ms); return new Date(Date.UTC(p2.y + aNum(args[0]), p2.mo, p2.d, p2.h, p2.mi, p2.s) - ZONA); }
      case 'tostring': return args.length ? fmtNet(ms, aTexto(args[0])) : fechaCorta(ms);
      case 'toshortdatestring': return fmtNet(ms, 'M/d/yyyy');
      case 'tolongdatestring': return fmtNet(ms, 'dddd, MMMM d, yyyy');
    }
    mal();
  }
  if (Array.isArray(t)) {
    switch (l) {
      case 'contains': return t.some(function (x) { return psIgual(x, args[0], false); });
      case 'indexof': { var ix = -1; t.forEach(function (x, i) { if (ix < 0 && psIgual(x, args[0], false)) ix = i; }); return ix; }
      case 'tostring': return 'System.Object[]';
      case 'where': return colapsarLista(t.filter(function (x) { return aBool(colapsar(invocarBloque(S, args[0], x))); }));
      case 'foreach': { var r = []; t.forEach(function (x) { r = r.concat(invocarBloque(S, args[0], x)); }); return r; }
      case 'getenumerator': return t;
      case 'join': return t.map(aTexto).join(aTexto(args[0]));
    }
    mal();
  }
  if (esPSO(t)) {
    if (t.tipo === T_HASH) {
      switch (l) {
        case 'containskey': return nombreProp(t, aTexto(args[0])) !== undefined;
        case 'add': t.p.set(aTexto(args[0]), args[1]); return null;
        case 'remove': { var k = nombreProp(t, aTexto(args[0])); if (k !== undefined) t.p.delete(k); return null; }
        case 'tostring': return 'System.Collections.Hashtable';
      }
      mal();
    }
    if (l === 'tostring') return aTexto(t);
    if (l === 'equals') return t === args[0];
    if (l === 'gettype') return crearObj('System.RuntimeType', { Name: tipoNombre(t).split('.').pop(), FullName: t.tipo });
    mal();
  }
  mal();
}
function colapsarLista(a) { return a; }
function tipoNombre(v) {
  if (v === null || v === undefined) return 'null';
  if (typeof v === 'string') return 'System.String'; if (typeof v === 'number') return Number.isInteger(v) ? 'System.Int32' : 'System.Double';
  if (typeof v === 'boolean') return 'System.Boolean'; if (esFecha(v)) return 'System.DateTime'; if (Array.isArray(v)) return 'System.Object[]';
  if (esPSO(v)) return v.tipo; return 'System.Object';
}

function llamarEstatico(S, tipo, nombre, args, esLlamada) {
  var t = tipoCorto(tipo), l = nombre.toLowerCase();
  if (t === 'math') {
    var a = aNum(args[0]), b = aNum(args[1]);
    switch (l) {
      case 'round': return redondeoBanquero(a, args.length > 1 ? b : 0);
      case 'floor': return Math.floor(a); case 'ceiling': return Math.ceil(a); case 'truncate': return Math.trunc(a);
      case 'abs': return Math.abs(a); case 'max': return Math.max(a, b); case 'min': return Math.min(a, b);
      case 'sqrt': return Math.sqrt(a); case 'pow': return Math.pow(a, b); case 'pi': return Math.PI; case 'e': return Math.E;
    }
  } else if (t === 'string') {
    if (l === 'join') return (Array.isArray(args[1]) ? args[1] : args.slice(1)).map(aTexto).join(aTexto(args[0]));
    if (l === 'isnullorempty') return args[0] === null || args[0] === undefined || args[0] === '';
    if (l === 'isnullorwhitespace') return args[0] === null || args[0] === undefined || String(args[0]).trim() === '';
    if (l === 'format') return psFormato(aTexto(args[0]), args.slice(1));
    if (l === 'empty') return '';
  } else if (t === 'cultureinfo') {
    if (l === 'invariantculture' || l === 'currentculture') { var o = new PSO('System.Globalization.CultureInfo'); o.p.set('Name', l === 'invariantculture' ? '' : 'en-US'); o.str = function () { return l === 'invariantculture' ? '' : 'en-US'; }; return o; }
  } else if (t === 'datetime') {
    if (l === 'now' || l === 'utcnow') return new Date(AHORA);
    if (l === 'today') { var p = pf(AHORA); return new Date(Date.UTC(p.y, p.mo, p.d) - ZONA); }
    if (l === 'parse') { var d = parseFecha(aTexto(args[0])); if (d === null) throw new ErrPS('String \'' + aTexto(args[0]) + '\' was not recognized as a valid DateTime.'); return d; }
  } else if (t === 'environment') {
    if (l === 'newline') return '\r\n'; if (l === 'username') return 'usuario'; if (l === 'machinename') return 'oficina-pc';
    if (l === 'currentdirectory') return rutaStr(S, S.cwd);
  } else if (t === 'path') {
    var sp = function (x) { return aTexto(x).replace(/\//g, '\\'); };
    if (l === 'combine') return args.map(sp).reduce(function (a, b) { return /^[A-Za-z]:|^\\/.test(b) ? b : (a.replace(/\\$/, '') + '\\' + b); });
    if (l === 'getfilename') return sp(args[0]).split('\\').pop();
    if (l === 'getextension') { var m = /\.[^.\\]*$/.exec(sp(args[0])); return m ? m[0] : ''; }
    if (l === 'getfilenamewithoutextension') return sp(args[0]).split('\\').pop().replace(/\.[^.]*$/, '');
    if (l === 'getdirectoryname') { var q = sp(args[0]).split('\\'); q.pop(); return q.join('\\'); }
  } else if (t === 'int' || t === 'int32' || t === 'double' || t === 'long') {
    if (l === 'parse' || l === 'tryparse') { var nn = aNum(args[0]); if (isNaN(nn)) throw new ErrPS('Input string was not in a correct format.'); return t === 'double' ? nn : Math.trunc(nn); }
    if (l === 'maxvalue') return t === 'int' || t === 'int32' ? 2147483647 : Number.MAX_SAFE_INTEGER;
  } else if (t === 'convert') {
    if (l === 'toint32' || l === 'toint64') return Math.round(aNum(args[0]));
    if (l === 'todouble') return aNum(args[0]); if (l === 'tostring') return aTexto(args[0]);
  } else if (t === 'guid') { if (l === 'newguid') return '00000000-0000-4000-8000-000000000000'; }
  throw new ErrPS("Unable to find type [" + tipo + "]" + (esLlamada ? '' : '.'));
}
function parseFecha(s) {
  var m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T ](\d{1,2}):(\d{2})(?::(\d{2}))?)?$/.exec(s.trim());
  if (m) return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0)) - ZONA);
  m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s.trim());
  if (m) return new Date(Date.UTC(+m[3], +m[1] - 1, +m[2]) - ZONA);
  return null;
}

function convertirTipo(S, tipo, v) {
  var t = tipoCorto(tipo);
  switch (t) {
    case 'int': case 'int32': case 'long': case 'int64': case 'uint32': case 'byte': {
      var n = aNum(v);
      if (isNaN(n)) throw new ErrPS("Cannot convert value \"" + aTexto(v) + "\" to type \"System." + (t === 'long' ? 'Int64' : 'Int32') + "\". Error: \"The input string '" + aTexto(v) + "' was not in a correct format.\"");
      return redondeoBanquero(n, 0);
    }
    case 'double': case 'float': case 'single': case 'decimal': {
      var d = aNum(v);
      if (isNaN(d)) throw new ErrPS("Cannot convert value \"" + aTexto(v) + "\" to type \"System.Double\". Error: \"The input string '" + aTexto(v) + "' was not in a correct format.\"");
      return d;
    }
    case 'string': return aTexto(v);
    case 'bool': case 'boolean': return aBool(v);
    case 'char': return typeof v === 'number' ? String.fromCharCode(v) : aTexto(v)[0];
    case 'datetime': { if (esFecha(v)) return v; var f = parseFecha(aTexto(v)); if (!f) throw new ErrPS("Cannot convert value \"" + aTexto(v) + "\" to type \"System.DateTime\". Error: \"String '" + aTexto(v) + "' was not recognized as a valid DateTime.\""); return f; }
    case 'array': case 'object[]': return aArr(v);
    case 'pscustomobject': case 'ordered': case 'psobject': {
      if (esPSO(v) && v.tipo === T_HASH) { var o = new PSO(T_CUSTOM); v.p.forEach(function (x, k) { o.p.set(k, x); }); return o; }
      return v;
    }
    case 'regex': return aTexto(v);
    case 'version': return aTexto(v);
    case 'xml': case 'hashtable': return v;
  }
  throw new ErrPS("Unable to find type [" + tipo + "].");
}

function evalNodo(S, n) {
  switch (n.t) {
    case 'num': return n.v;
    case 'str': return n.v;
    case 'bare': return n.v;
    case 'exp': return n.partes.map(function (p) { return typeof p === 'string' ? p : aTexto(evalNodo(S, p)); }).join('');
    case 'var': return getVar(S, n.nombre, n.ambito);
    case 'sub': return colapsar(correrProg(S, n.prog));
    case 'arr': return correrProg(S, n.prog);
    case 'paren': return colapsar(correrTuberiaPS(S, n.p, false));
    case 'block': return new Bloque(n.prog, n.src);
    case 'lst': return n.items.map(function (x) { return evalNodo(S, x); });
    case 'rng': {
      var a = Math.trunc(aNum(evalNodo(S, n.l))), b = Math.trunc(aNum(evalNodo(S, n.r))), r = [];
      if (a <= b) for (var i = a; i <= b; i++) r.push(i); else for (var j = a; j >= b; j--) r.push(j);
      return r;
    }
    case 'hash': {
      var h = new PSO(T_HASH);
      n.pares.forEach(function (p) { h.p.set(aTexto(evalNodo(S, p.k)), colapsar(correrTuberiaPS(S, p.v, false))); });
      return h;
    }
    case 'un': {
      var v = evalNodo(S, n.e);
      switch (n.op) {
        case 'not': return !aBool(v);
        case 'neg': return -aNum(v);
        case 'pos': return aNum(v);
        case 'split': return aTexto(v).split(/\s+/).filter(Boolean);
        case 'join': return aArr(v).map(aTexto).join('');
      }
      break;
    }
    case 'bin': return evalBin(S, n);
    case 'cast': return convertirTipo(S, n.tipo, evalNodo(S, n.e));
    case 'tipo': return new TipoRef(n.nombre);
    case 'idx': {
      var t = evalNodo(S, n.e), ix = evalNodo(S, n.i);
      if (t === null) return null;
      if (Array.isArray(t)) {
        if (Array.isArray(ix)) return ix.map(function (k) { return t[aNum(k) < 0 ? t.length + aNum(k) : aNum(k)]; });
        var k2 = aNum(ix); k2 = k2 < 0 ? t.length + k2 : k2; return t[k2] === undefined ? null : t[k2];
      }
      if (typeof t === 'string') { var k3 = aNum(ix); k3 = k3 < 0 ? t.length + k3 : k3; return t[k3] === undefined ? null : t[k3]; }
      if (esPSO(t)) { var pv = getProp(t, aTexto(ix)); return pv === undefined ? null : pv; }
      return null;
    }
    case 'mem': {
      if (n.est) { var tr = evalNodo(S, n.e); var nm = typeof n.nombre === 'string' ? n.nombre : aTexto(evalNodo(S, n.nombre)); return llamarEstatico(S, tr.nombre, nm, n.call ? n.call.map(function (x) { return evalNodo(S, x); }) : [], !!n.call); }
      var tv = evalNodo(S, n.e), nombre = typeof n.nombre === 'string' ? n.nombre : aTexto(evalNodo(S, n.nombre));
      if (n.call) return llamarMetodo(S, tv, nombre, n.call.map(function (x) { return evalNodo(S, x); }));
      return getMiembro(S, tv, nombre);
    }
  }
  throw new ErrPS('Unsupported expression.');
}

/* ---- ejecución de sentencias y tuberías ---- */
function invocarBloque(S, blk, item) {
  if (!(blk instanceof Bloque)) throw new ErrPS('Cannot convert the value to type "System.Management.Automation.ScriptBlock".');
  var prev = S.vars.get('_'), tenia = S.vars.has('_');
  S.vars.set('_', item === undefined ? null : item);
  try { return correrProg(S, blk.prog); }
  finally { if (tenia) S.vars.set('_', prev); else S.vars.delete('_'); }
}
function correrProg(S, prog) {
  var salida = [];
  S.nivel++;
  try { prog.stmts.forEach(function (st) { ejecutarSt(S, st, function (v) { salida.push(v); }); }); }
  finally { S.nivel--; }
  return salida;
}

function textoErr(e) { return (e.cat || 'InvalidOperation') + ': ' + e.message; }
function fallo(S, texto) { S.psOk = false; S.okStmt = false; S.evSink.push({ k: 'err', t: texto + '\n' }); S.erroresEtapa.push(texto + '\n'); }

function ejecutarSt(S, st, emit) {
  try {
    switch (st.t) {
      case 'pipe': {
        var marca = S.evSink.length;
        S.okStmt = true;
        var salida = correrTuberiaPS(S, st, S.nivel === 0);
        if (st.reds && st.reds.length) salida = aplicarRedirs(S, st.reds, salida, marca);
        salida.forEach(emit);
        S.psOk = S.okStmt;
        return;
      }
      case 'asig': {
        var vals = correrTuberiaPS(S, st.valor, false), v = colapsar(vals);
        if (st.op !== '=') {
          v = aplicarBin(st.op[0], getVar(S, st.nombre, st.ambito), v);
        }
        setVar(S, st.nombre, v, st.ambito);
        S.psOk = true;
        return;
      }
      case 'if': {
        for (var i = 0; i < st.conds.length; i++) {
          if (aBool(colapsar(correrTuberiaPS(S, st.conds[i].c, false)))) { correrProg(S, st.conds[i].b).forEach(emit); return; }
        }
        if (st.otro) correrProg(S, st.otro).forEach(emit);
        return;
      }
      case 'foreach': {
        var lista = aArr(colapsar(correrTuberiaPS(S, st.e, false))), prev = S.vars.get(st.v.toLowerCase());
        lista.forEach(function (x) { S.vars.set(st.v.toLowerCase(), x); correrProg(S, st.cuerpo).forEach(emit); });
        return;
      }
      case 'while': {
        var guard = 0;
        while (aBool(colapsar(correrTuberiaPS(S, st.c, false))) && guard++ < 10000) correrProg(S, st.cuerpo).forEach(emit);
        return;
      }
    }
  } catch (e) {
    if (e instanceof ErrPS) { fallo(S, textoErr(e)); return; }
    throw e;
  }
}

function aplicarRedirs(S, reds, salida, marca) {
  reds.forEach(function (r) {
    var seg = S.evSink.splice(marca);                       // lo que produjo la tubería hasta ahora (errores)
    var errs = seg.filter(function (e) { return e.k === 'err'; });
    var otros = seg.filter(function (e) { return e.k !== 'err'; });
    var destino = r.destino ? aTexto(evalNodo(S, r.destino)) : null;
    function escribirArch(texto, anexar) {
      if (destino === '$null' || destino === null) return;
      var segs = partir(S, destino), err = escribir(S, segs, texto.replace(/\n/g, '\r\n'), anexar);
      if (err) { S.evSink.push({ k: 'err', t: 'Out-File: Could not find a part of the path \'' + rutaStr(S, segs) + '\'.\n' }); S.okStmt = false; }
    }
    function esNulo() { return r.destino && r.destino.t === 'var' && r.destino.nombre.toLowerCase() === 'null'; }
    var nulo = r.destino && r.destino.t === 'var' && r.destino.nombre.toLowerCase() === 'null';
    if (r.op === '2>&1' || r.op === '*>&1') {
      errs.forEach(function (e) { salida.push(e.t.replace(/\n$/, '')); });
      S.evSink.push.apply(S.evSink, otros);
    } else if (r.op === '2>' || r.op === '2>>') {
      if (!nulo) escribirArch(errs.map(function (e) { return e.t; }).join(''), r.op === '2>>');
      S.evSink.push.apply(S.evSink, otros);
    } else if (r.op === '*>' || r.op === '*>>') {
      if (!nulo) escribirArch(formatearSalida(salida) + errs.map(function (e) { return e.t; }).join(''), r.op === '*>>');
      salida = [];
      S.evSink.push.apply(S.evSink, otros);
    } else {
      if (!nulo) escribirArch(formatearSalida(salida), r.op === '>>');
      salida = [];
      S.evSink.push.apply(S.evSink, seg);
    }
  });
  return salida;
}

var COMUNES_SW = ['whatif', 'confirm', 'verbose', 'debug'];
var COMUNES_VAL = ['erroraction', 'errorvariable', 'outvariable'];

function enlazar(S, def, items) {
  var named = {}, pos = [], todos = def.sw.concat(def.val).concat(COMUNES_SW).concat(COMUNES_VAL).concat(def.extra || []);
  for (var i = 0; i < items.length; i++) {
    var it = items[i];
    if (it.p === undefined) { pos.push(argValor(S, it.v)); continue; }
    var low = it.p.toLowerCase(), canon = null;
    if (low === '?') { named.ayuda = true; continue; }
    if (todos.indexOf(low) >= 0) canon = low;
    else { var cand = todos.filter(function (n) { return n.indexOf(low) === 0; }); if (cand.length) canon = cand[0]; }
    if (!canon) throw new ErrPS("A parameter cannot be found that matches parameter name '" + it.p + "'.");
    var esSw = def.sw.indexOf(canon) >= 0 || COMUNES_SW.indexOf(canon) >= 0;
    if (it.adj) { named[canon] = esSw ? aBool(argValor(S, it.v)) : argValor(S, it.v); continue; }
    if (esSw) { named[canon] = true; continue; }
    var nx = items[i + 1];
    if (!nx || nx.p !== undefined) throw new ErrPS("Missing an argument for parameter '" + it.p + "'. Specify a parameter of type 'System.String' and try again.");
    named[canon] = argValor(S, nx.v); i++;
  }
  return { named: named, pos: pos };
}

function resolverComando(S, nombre) {
  var l = nombre.toLowerCase();
  if (PS_ALIAS[l]) l = PS_ALIAS[l].toLowerCase();
  return PS_CMDS[l] || null;
}

function correrTuberiaPS(S, pipe, top) {
  var entrada = null, textoPrev = '', etapas = [];
  var elems = pipe.elems;
  for (var i = 0; i < elems.length; i++) {
    var el = elems[i], outs = [];
    S.erroresEtapa = [];
    function emite(v) { if (Array.isArray(v)) { v.forEach(function (x) { outs.push(x); }); } else if (v !== null && v !== undefined) outs.push(v); }
    try {
      if (el.t === 'expr') {
        var v = evalNodo(S, el.e);
        if (Array.isArray(v)) v.forEach(function (x) { outs.push(x); }); else if (v !== null && v !== undefined) outs.push(v);
      } else {
        var nombre = typeof el.nombre === 'string' ? el.nombre : aTexto(evalNodo(S, el.nombre));
        var def = resolverComando(S, nombre);
        if (!def) { var e = new ErrPS("The term '" + nombre + "' is not recognized as a name of a cmdlet, function, script file, or executable program.\nCheck the spelling of the name, or if a path was included, verify that the path is correct and try again."); e.cat = nombre; throw e; }
        var b = enlazar(S, def, el.items);
        var ctx = {
          S: S, nombre: def.n, pos: b.pos, n: b.named, entrada: entrada,
          emit: emite,
          fail: function (m) { fallo(S, def.n + ': ' + m); },
          host: function (t) { S.evSink.push({ k: 'host', t: t }); },
          get: function (nom, idx) { if (b.named[nom] !== undefined) return b.named[nom]; return idx === undefined ? undefined : b.pos[idx]; },
          whatif: !!b.named.whatif, confirm: b.named.confirm === true
        };
        if (b.named.ayuda) { emite(new FmtText(textoAyudaPS(def))); }
        else def.fn(ctx);
      }
    } catch (e2) {
      if (e2 instanceof ErrPS) fallo(S, textoErr(e2)); else throw e2;
    }
    if (top) {
      var tx = formatearSalida(outs);
      etapas.push({ comando: el.src, entrada: textoPrev, salida: tx, error: S.erroresEtapa.join(''), objetos: outs.map(plano) });
      textoPrev = tx;
    }
    entrada = outs;
  }
  if (top) {
    if (!S.etapasTop || elems.length > 1 || S.etapasTop.length <= 1) S.etapasTop = etapas;
  }
  return entrada || [];
}

function renderEventos(S, evs) {
  var partes = [], lote = [];
  function vaciar() { if (lote.length) { var t = formatearSalida(lote); if (t) partes.push({ c: 'out', t: t }); lote = []; } }
  evs.forEach(function (e) {
    if (e.k === 'out') lote.push(e.v);
    else { vaciar(); partes.push({ c: e.k === 'err' ? 'err' : 'out', t: e.t }); }
  });
  vaciar();
  return partes;
}

function ejecutarPS(S, linea) {
  var R = { partes: [], etapas: [], codigo: 0 };
  S.evSink = []; S.nivel = 0; S.etapasTop = null; S.erroresEtapa = []; S.okStmt = true;
  var prog;
  try { prog = new PSParser(linea).programa(null); }
  catch (e) {
    if (!(e instanceof ErrPS)) throw e;
    R.partes.push({ c: 'err', t: 'ParserError: ' + e.message + '\n' }); R.codigo = 1; S.psOk = false; return R;
  }
  var ultOk = true, ultNativo = null;
  prog.stmts.forEach(function (st) {
    S.nativo = null;
    ejecutarSt(S, st, function (v) { S.evSink.push({ k: 'out', v: v }); });
    ultOk = S.psOk; ultNativo = S.nativo;
  });
  R.partes = renderEventos(S, S.evSink);
  R.etapas = S.etapasTop || [];
  R.codigo = ultNativo !== null ? ultNativo : (ultOk ? 0 : 1);
  if (S.limpiarPS) { R.limpiar = true; S.limpiarPS = false; }
  return R;
}


/* ====================================================================
   11. PowerShell: cmdlets
   ==================================================================== */
var PS_CMDS = {}, PS_ALIAS = {};
function defPS(nombre, o) {
  o.n = nombre; o.sw = o.sw || []; o.val = o.val || [];
  PS_CMDS[nombre.toLowerCase()] = o;
  (o.alias || []).forEach(function (a) { PS_ALIAS[a.toLowerCase()] = nombre; });
}
function nombreVisible(S, segs) { return nombreReal(S, segs); }

function objItem(S, segs, nodo) {
  var real = nombreReal(S, segs), esD = nodo.t === 'd';
  var oculto = nodo.n[0] === '.' && S.ocultosPunto;
  var mode = (esD ? 'd' : '-') + (esD ? '-' : 'a') + (nodo.mode & 128 ? '-' : 'r') + (oculto ? 'h' : '-') + '-';
  var o = new PSO(esD ? 'System.IO.DirectoryInfo' : 'System.IO.FileInfo');
  o.vista = 'fs';
  o.p.set('Mode', mode); o.p.set('LastWriteTime', new Date(nodo.mt));
  if (!esD) o.p.set('Length', nodo.size);
  o.p.set('Name', nodo.n);
  var dirN = real.slice(0, -1), full = rutaStr(S, real);
  var ext = esD ? '' : (/(\.[^.]*)$/.exec(nodo.n) || ['', ''])[1];
  o.x = new Map([['FullName', full], ['BaseName', ext ? nodo.n.slice(0, -ext.length) : nodo.n], ['Extension', ext],
    ['CreationTime', new Date(nodo.mt)], ['LastAccessTime', new Date(nodo.mt)], ['IsReadOnly', !(nodo.mode & 128)],
    ['DirectoryName', rutaStr(S, dirN)], ['Attributes', esD ? 'Directory' : (oculto ? 'Hidden, Archive' : 'Archive')],
    ['PSIsContainer', esD], ['Exists', true], ['LinkType', null], ['Target', null], ['VersionInfo', 'File:             ' + full]]);
  if (esD) { o.x.delete('DirectoryName'); o.x.set('Parent', rutaStr(S, dirN)); o.x.set('DirectoryName', rutaStr(S, dirN)); }
  o.listaDef = esD ? ['Name', 'CreationTime', 'LastWriteTime', 'LastAccessTime', 'Mode', 'LinkType', 'Target']
                   : ['Name', 'Length', 'CreationTime', 'LastWriteTime', 'LastAccessTime', 'Mode', 'LinkType', 'Target', 'VersionInfo'];
  o.segs = real; o.nodo = nodo;
  return o;
}

function textoRuta(v) { return esPSO(v) && v.vista === 'fs' ? getProp(v, 'FullName') : aTexto(v); }
function noExiste(S, txt) { return "Cannot find path '" + rutaStr(S, partir(S, txt.replace(/^~/, rutaStr(S, S.home)))) + "' because it does not exist."; }
function normalizar(S, txt) {
  if (txt[0] === '~') txt = rutaStr(S, S.home) + txt.slice(1);
  return txt;
}
/* Resuelve rutas (con comodines) a [{segs, nodo, txt}] ; avisa de las que no existen. */
function resolverRutas(ctx, vals, o) {
  o = o || {}; var S = ctx.S, res = [];
  aplanar(aArr(vals)).forEach(function (v) {
    var txt = normalizar(S, textoRuta(v));
    if (!o.literal && /[*?\[]/.test(txt)) {
      var t2 = /^[A-Za-z]:/.test(txt) ? '\\' + txt.slice(2).replace(/^\\/, '') : txt;
      var r = globar(S, charsDe(t2, true), { ci: true, barra: true, ocultos: o.ocultos || !S.ocultosPunto });
      /* En PowerShell real un comodín sin coincidencias no da error (Get-ChildItem, Remove-Item, Copy-Item, Move-Item);
         Get-Content sí, con su propio mensaje (opción comodinError). */
      if (!r.length) { if (!o.silencio && o.comodinError) ctx.fail("An object at the specified path " + txt + " does not exist, or has been filtered by the -Include or -Exclude parameter."); return; }
      r.forEach(function (m) { var segs = partir(S, m); var n = buscar(S, segs); if (n) res.push({ segs: segs, nodo: n, txt: m }); });
    } else {
      var segs = partir(S, txt), n = buscar(S, segs);
      if (!n) { if (!o.silencio) ctx.fail(noExiste(S, txt)); return; }
      res.push({ segs: segs, nodo: n, txt: txt });
    }
  });
  return res;
}
function ordenFs(a, b) { return (a.t === 'd' ? 0 : 1) - (b.t === 'd' ? 0 : 1) || cmpCI(a.n, b.n); }
function listarHijos(S, segs, nodo, o, emitir, recursivo) {
  var kids = hijos(nodo).sort(ordenFs);
  kids.forEach(function (h) {
    if (h.n[0] === '.' && S.ocultosPunto && !o.force) return;
    var hs = segs.concat(h.n);
    if (o.filtrar(h)) emitir(hs, h);
  });
  if (recursivo) kids.forEach(function (h) {
    if (h.t === 'd' && !(h.n[0] === '.' && S.ocultosPunto && !o.force)) listarHijos(S, segs.concat(h.n), h, o, emitir, true);
  });
}

defPS('Get-ChildItem', {
  alias: ['ls', 'dir', 'gci'], sw: ['recurse', 'force', 'file', 'directory', 'name'], val: ['path', 'filter', 'include', 'exclude', 'literalpath', 'depth'], mod: 'Microsoft.PowerShell.Management',
  sinopsis: 'Gets the items and child items in one or more specified locations.',
  syn: 'Get-ChildItem [[-Path] <string[]>] [[-Filter] <string>] [-Include <string[]>] [-Exclude <string[]>] [-Recurse] [-Force] [-Name] [-File] [-Directory]',
  fn: function (c) {
    var S = c.S, n = c.n, pat = n.path !== undefined ? n.path : (n.literalpath !== undefined ? n.literalpath : (c.pos.length ? c.pos : '.'));
    var filtroN = n.filter !== undefined ? aTexto(n.filter) : null;
    var incl = n.include !== undefined ? aArr(n.include).map(aTexto) : null, excl = n.exclude !== undefined ? aArr(n.exclude).map(aTexto) : null;
    var o = {
      force: !!n.force,
      filtrar: function (h) {
        if (n.file && h.t === 'd') return false; if (n.directory && h.t !== 'd') return false;
        if (filtroN && !comodinPS(filtroN, h.n, false)) return false;
        if (incl && !incl.some(function (p) { return comodinPS(p, h.n, false); })) return false;
        if (excl && excl.some(function (p) { return comodinPS(p, h.n, false); })) return false;
        return true;
      }
    };
    var res = resolverRutas(c, pat, { ocultos: !!n.force });
    function salida(segs, nodo, baseLen) { c.emit(n.name ? segs.slice(baseLen).join('\\') : objItem(S, segs, nodo)); }
    res.forEach(function (r) {
      if (r.nodo.t === 'd') {
        listarHijos(S, nombreReal(S, r.segs), r.nodo, o, function (hs, h) { salida(hs, h, r.segs.length); }, !!n.recurse);
      } else if (o.filtrar(r.nodo) || true) {
        if (!(n.directory)) salida(r.segs, r.nodo, r.segs.length - 1);
      }
    });
    if (n.name) { /* ya emitidas como texto */ }
  }
});
function rutaRel(S, segs) {                              // nombre relativo a la ruta actual (como -Name)
  var r = nombreReal(S, segs), i = 0;
  while (i < S.cwd.length && i < r.length && S.cwd[i].toLowerCase() === r[i].toLowerCase()) i++;
  return r.slice(i).join('\\') || r[r.length - 1];
}

defPS('Get-Item', {
  alias: ['gi'], sw: ['force'], val: ['path', 'literalpath', 'filter'], mod: 'Microsoft.PowerShell.Management',
  sinopsis: 'Gets the item at the specified location.', syn: 'Get-Item [-Path] <string[]> [-Filter <string>] [-Force]',
  fn: function (c) {
    var res = resolverRutas(c, c.n.path !== undefined ? c.n.path : (c.pos.length ? c.pos : ['.']), { ocultos: true });
    res.forEach(function (r) { c.emit(objItem(c.S, nombreReal(c.S, r.segs), r.nodo)); });
  }
});

defPS('Get-Location', { alias: ['pwd', 'gl'], mod: 'Microsoft.PowerShell.Management', sinopsis: 'Gets information about the current working location.', syn: 'Get-Location', fn: function (c) { c.emit(getVar(c.S, 'PWD')); } });
defPS('Set-Location', {
  alias: ['cd', 'sl', 'chdir'], val: ['path', 'literalpath'], sw: ['passthru'], mod: 'Microsoft.PowerShell.Management',
  sinopsis: 'Sets the current working location to a specified location.', syn: 'Set-Location [[-Path] <string>] [-PassThru]',
  fn: function (c) {
    var S = c.S, v = c.n.path !== undefined ? c.n.path : (c.pos.length ? c.pos[0] : '~');
    var txt = aTexto(v);
    if (txt === '-') { if (!S.oldpwd) { c.fail("There is no previous location to go back to."); return; } txt = rutaStr(S, S.oldpwd); }
    var segs = partir(S, normalizar(S, txt)), n = buscar(S, segs);
    if (!n) { c.fail(noExiste(S, txt)); return; }
    if (n.t !== 'd') { c.fail("Cannot find path '" + txt + "' because it does not exist."); return; }
    S.oldpwd = S.cwd; S.cwd = nombreReal(S, segs); S.sincronizar();
    if (c.n.passthru) c.emit(getVar(S, 'PWD'));
  }
});

function leerLineas(texto) { if (texto === '') return []; var a = texto.split(/\r?\n/); if (a[a.length - 1] === '') a.pop(); return a; }
defPS('Get-Content', {
  alias: ['cat', 'gc', 'type'], sw: ['raw', 'wait', 'force'], val: ['path', 'literalpath', 'totalcount', 'tail', 'head', 'first', 'encoding', 'readcount', 'filter'], mod: 'Microsoft.PowerShell.Management',
  sinopsis: 'Gets the content of the item at the specified location.', syn: 'Get-Content [-Path] <string[]> [-TotalCount <long>] [-Tail <int>] [-Raw] [-Encoding <Encoding>]',
  fn: function (c) {
    var S = c.S, n = c.n, rutas = n.path !== undefined ? n.path : (c.pos.length ? c.pos : (c.entrada || []));
    if (!aArr(rutas).length) { c.fail("Cannot bind argument to parameter 'Path' because it is null."); return; }
    resolverRutas(c, rutas, { ocultos: true, comodinError: true }).forEach(function (r) {
      if (r.nodo.t === 'd') { c.fail("Access to the path '" + rutaStr(S, nombreReal(S, r.segs)) + "' is denied."); return; }
      var texto = r.nodo.data || '';
      if (n.raw) { c.emit(texto); return; }
      var ls = leerLineas(texto), tc = n.totalcount !== undefined ? n.totalcount : (n.head !== undefined ? n.head : n.first);
      if (tc !== undefined) ls = ls.slice(0, aNum(tc));
      if (n.tail !== undefined) ls = ls.slice(-aNum(n.tail) || ls.length);
      ls.forEach(function (l) { c.emit(l); });
    });
  }
});

function textoParaArchivo(vals) { var t = formatearSalida(aArr(vals)); return t; }
function escribirPS(c, rutaV, texto, anexar, nombre) {
  var S = c.S, txt = normalizar(S, textoRuta(rutaV)), segs = partir(S, txt);
  var pd = padreDe(S, segs);
  if (!pd || pd.t !== 'd') { c.fail("Could not find a part of the path '" + rutaStr(S, segs) + "'."); return false; }
  var ex = buscar(S, segs);
  if (ex && ex.t === 'd') { c.fail("Access to the path '" + rutaStr(S, segs) + "' is denied."); return false; }
  var segsReal = ex ? nombreReal(S, segs) : segs;
  if (c.whatif) { c.host('What if: Performing the operation "' + nombre + '" on target "' + (nombre === 'Out-File' ? 'FilePath: ' : 'Path: ') + rutaStr(S, segsReal) + '".\n'); return true; }
  escribir(S, segsReal, texto.replace(/\r?\n/g, '\r\n'), anexar);
  return true;
}
defPS('Set-Content', {
  alias: ['sc'], sw: ['force', 'nonewline'], val: ['path', 'value', 'encoding'], mod: 'Microsoft.PowerShell.Management',
  sinopsis: 'Writes new content or replaces existing content in a file.', syn: 'Set-Content [-Path] <string[]> [-Value] <Object[]>',
  fn: function (c) {
    var val = c.n.value !== undefined ? c.n.value : (c.pos.length > 1 ? c.pos[1] : (c.entrada || []));
    var ls = aplanar(aArr(val)).map(aTexto), texto = ls.join('\n') + (ls.length && !c.n.nonewline ? '\n' : '');
    escribirPS(c, c.n.path !== undefined ? c.n.path : c.pos[0], texto, false, 'Set Content');
  }
});
defPS('Add-Content', {
  alias: ['ac'], sw: ['force', 'nonewline'], val: ['path', 'value', 'encoding'], mod: 'Microsoft.PowerShell.Management',
  sinopsis: 'Appends content, such as words or data, to a file.', syn: 'Add-Content [-Path] <string[]> [-Value] <Object[]>',
  fn: function (c) {
    var val = c.n.value !== undefined ? c.n.value : (c.pos.length > 1 ? c.pos[1] : (c.entrada || []));
    var ls = aplanar(aArr(val)).map(aTexto);
    escribirPS(c, c.n.path !== undefined ? c.n.path : c.pos[0], ls.join('\n') + (ls.length ? '\n' : ''), true, 'Add Content');
  }
});
defPS('Out-File', {
  alias: [], sw: ['append', 'force', 'noclobber', 'nonewline'], val: ['filepath', 'encoding', 'width'], extra: ['path'], mod: 'Microsoft.PowerShell.Utility',
  sinopsis: 'Sends output to a file.', syn: 'Out-File [-FilePath] <string> [-Append] [-Encoding <Encoding>]',
  fn: function (c) {
    var ruta = c.n.filepath !== undefined ? c.n.filepath : (c.n.path !== undefined ? c.n.path : c.pos[0]);
    escribirPS(c, ruta, textoParaArchivo(c.entrada || []), !!c.n.append, 'Out-File');
  }
});
defPS('Out-String', { val: ['width'], sw: ['stream'], mod: 'Microsoft.PowerShell.Utility', sinopsis: 'Sends objects to the host as a series of strings.', syn: 'Out-String [-Stream] [-Width <int>]', fn: function (c) { c.emit(formatearSalida(c.entrada || [])); } });
defPS('Out-Null', { mod: 'Microsoft.PowerShell.Core', sinopsis: 'Hides the output instead of sending it down the pipeline or displaying it.', syn: 'Out-Null', fn: function () { } });
defPS('Out-Host', { mod: 'Microsoft.PowerShell.Core', sinopsis: 'Sends output to the command line.', syn: 'Out-Host', fn: function (c) { c.host(formatearSalida(c.entrada || [])); } });

function nuevoItem(c, tipo, nombreParam) {
  var S = c.S, n = c.n;
  var tipoItem = n.itemtype !== undefined ? aTexto(n.itemtype).toLowerCase() : null;
  var rutas = n.path !== undefined ? aArr(n.path) : c.pos.slice(0, 1).length ? aArr(c.pos[0]) : [];
  if (tipo) tipoItem = tipo;
  if (!tipoItem) { c.fail("Cannot create the item: the -ItemType parameter is required in the simulated terminal (use -ItemType File or -ItemType Directory)."); return; }
  var esDir = tipoItem === 'directory' || tipoItem === 'd';
  var nombres = n.name !== undefined ? aArr(n.name) : [null];
  if (!rutas.length) rutas = ['.'];
  rutas.forEach(function (rv) {
    nombres.forEach(function (nm) {
      var txt = normalizar(S, textoRuta(rv));
      var segs = nm !== null ? partir(S, txt).concat(partir(S, aTexto(nm)).slice(partir(S, '.').length)) : partir(S, txt);
      if (nm !== null) segs = partir(S, txt + (/[\\\/]$/.test(txt) ? '' : '\\') + aTexto(nm));
      var full = rutaStr(S, segs), ex = buscar(S, segs), pd = padreDe(S, segs);
      if (ex) { c.fail(esDir ? 'An item with the specified name ' + rutaStr(S, nombreReal(S, segs)) + ' already exists.' : "The file '" + rutaStr(S, nombreReal(S, segs)) + "' already exists."); return; }
      if (!pd || pd.t !== 'd') { c.fail("Could not find a part of the path '" + full + "'."); return; }
      if (c.whatif) { c.host('What if: Performing the operation "Create ' + (esDir ? 'Directory' : 'File') + '" on target "Destination: ' + full + '".\n'); return; }
      if (esDir) pd.k.set(segs[segs.length - 1], nodoD(segs[segs.length - 1], S.ahora()));
      else escribir(S, segs, n.value !== undefined ? aArr(n.value).map(aTexto).join('\r\n') : '', false);
      pd.mt = S.ahora();
      c.emit(objItem(S, segs, buscar(S, segs)));
    });
  });
}
defPS('New-Item', {
  alias: ['ni'], sw: ['force'], val: ['path', 'name', 'itemtype', 'value'], mod: 'Microsoft.PowerShell.Management',
  sinopsis: 'Creates a new item.', syn: 'New-Item [-Path] <string[]> [-Name <string>] [-ItemType <string>] [-Value <Object>] [-Force]',
  fn: function (c) { nuevoItem(c, null); }
});
defPS('mkdir', { alias: ['md'], sw: ['force'], val: ['path'], mod: 'Microsoft.PowerShell.Management', sinopsis: 'Creates a directory (función que llama a New-Item -ItemType Directory).', syn: 'mkdir [-Path] <string[]>', fn: function (c) { nuevoItem(c, 'directory'); } });

function preguntaConfirmar(c, operacion, objetivo) {
  c.host('\nConfirm\nAre you sure you want to perform this action?\nPerforming the operation "' + operacion + '" on target "' + objetivo + '".\n[Y] Yes  [A] Yes to All  [N] No  [L] No to All  [S] Suspend  [?] Help (default is "Y"): \n(Terminal simulada: no espera tu respuesta; se contesta N y no se hace ningún cambio.)\n');
}
function avisoWhatIf(c, operacion, objetivo) { c.host('What if: Performing the operation "' + operacion + '" on target "' + objetivo + '".\n'); }

defPS('Remove-Item', {
  alias: ['rm', 'del', 'erase', 'ri', 'rmdir', 'rd'], sw: ['recurse', 'force'], val: ['path', 'literalpath', 'filter', 'include', 'exclude'], mod: 'Microsoft.PowerShell.Management',
  sinopsis: 'Deletes the specified items.', syn: 'Remove-Item [-Path] <string[]> [-Filter <string>] [-Recurse] [-Force] [-WhatIf] [-Confirm]',
  fn: function (c) {
    var S = c.S, n = c.n;
    var filtro = n.filter !== undefined ? aTexto(n.filter) : null;
    resolverRutas(c, n.path !== undefined ? n.path : c.pos, { ocultos: true }).forEach(function (r) {
      if (filtro && !comodinPS(filtro, r.nodo.n, false)) return;
      var real = nombreReal(S, r.segs), full = rutaStr(S, real), esD = r.nodo.t === 'd';
      var op = esD ? 'Remove Directory' : 'Remove File';
      if (esD && r.nodo.k.size && !n.recurse) {
        if (c.whatif) { avisoWhatIf(c, op, full); return; }
        c.host('\nConfirm\nThe item at ' + full + ' has children and the -Recurse parameter was not specified. If you continue, all children will be removed with the item. Are you sure you want to continue?\n[Y] Yes  [A] Yes to All  [N] No  [L] No to All  [S] Suspend  [?] Help (default is "Y"): \n(Terminal simulada: no espera tu respuesta; se contesta N y no se hace ningún cambio. Usa -Recurse para borrar la carpeta con su contenido.)\n');
        return;
      }
      if (c.whatif) { avisoWhatIf(c, op, full); return; }
      if (c.confirm) { preguntaConfirmar(c, op, full); return; }
      quitar(S, r.segs);
    });
  }
});

function destinoDeCopia(c, origenSeg, nodo, destTxt) {
  var S = c.S, dsegs = partir(S, normalizar(S, destTxt)), dn = buscar(S, dsegs);
  return { segs: dn && dn.t === 'd' ? dsegs.concat(nodo.n) : dsegs, existe: dn, esDir: dn && dn.t === 'd' };
}
function copiarMoverPS(c, mover) {
  var S = c.S, n = c.n, nombre = mover ? 'Move-Item' : 'Copy-Item';
  var origen = n.path !== undefined ? n.path : c.pos[0], dest = n.destination !== undefined ? n.destination : c.pos[1];
  if (origen === undefined) { c.fail("Cannot bind argument to parameter 'Path' because it is null."); return; }
  var destTxt = dest === undefined ? '.' : aTexto(dest);
  var movidos = 0;
  var fuentes = resolverRutas(c, origen, { ocultos: true });
  fuentes.forEach(function (r) {
    var real = nombreReal(S, r.segs), full = rutaStr(S, real);
    var dsegs = partir(S, normalizar(S, destTxt)), dn = buscar(S, dsegs), dir = dn && dn.t === 'd';
    var tsegs = dir ? dsegs.concat(r.nodo.n) : dsegs;
    var pd = padreDe(S, tsegs);
    if (!pd || pd.t !== 'd') { c.fail("Could not find a part of the path '" + rutaStr(S, tsegs) + "'."); return; }
    var tn = buscar(S, tsegs), tfull = rutaStr(S, tn ? nombreReal(S, tsegs) : tsegs);
    var op = (mover ? 'Move ' : 'Copy ') + (r.nodo.t === 'd' ? 'Directory' : 'File');
    if (r.nodo.t === 'd' && esPrefijo(r.segs, tsegs)) { c.fail((mover ? 'Cannot move ' : 'Cannot copy ') + "'" + full + "' into itself."); return; }
    if (c.whatif) { avisoWhatIf(c, op, 'Item: ' + full + ' Destination: ' + tfull); return; }
    if (tn && !n.force) {
      if (tn.t === 'd' && r.nodo.t === 'd' && !mover) { c.fail("An item with the specified name " + tfull + " already exists."); return; }
      if (tn.t !== 'd') { c.fail(mover ? 'Cannot create a file when that file already exists.' : "The file '" + tfull + "' already exists."); return; }
    }
    if (tn && tn.t === 'd' && r.nodo.t !== 'd') { c.fail('Cannot overwrite the item ' + tfull + ' with another item of a different type.'); return; }
    if (mover) { quitar(S, r.segs); insertar(S, tsegs, r.nodo); }
    else {
      var cp = copiarNodo(r.nodo);
      if (cp.t === 'd' && !n.recurse) cp.k = new Map();
      fijarFechas(cp, S.ahora());
      insertar(S, tsegs, cp);
    }
    if (n.passthru) c.emit(objItem(S, nombreReal(S, tsegs), buscar(S, tsegs)));
    movidos++;
  });
}
defPS('Copy-Item', {
  alias: ['cp', 'copy', 'cpi'], sw: ['recurse', 'force', 'passthru'], val: ['path', 'destination', 'filter'], mod: 'Microsoft.PowerShell.Management',
  sinopsis: 'Copies an item from one location to another.', syn: 'Copy-Item [-Path] <string[]> [[-Destination] <string>] [-Recurse] [-Force] [-WhatIf]',
  fn: function (c) { copiarMoverPS(c, false); }
});
defPS('Move-Item', {
  alias: ['mv', 'move', 'mi'], sw: ['force', 'passthru'], val: ['path', 'destination', 'filter'], mod: 'Microsoft.PowerShell.Management',
  sinopsis: 'Moves an item from one location to another.', syn: 'Move-Item [-Path] <string[]> [[-Destination] <string>] [-Force] [-WhatIf]',
  fn: function (c) { copiarMoverPS(c, true); }
});
defPS('Rename-Item', {
  alias: ['ren', 'rni'], sw: ['force', 'passthru'], val: ['path', 'newname'], mod: 'Microsoft.PowerShell.Management',
  sinopsis: 'Renames an item in a PowerShell provider namespace.', syn: 'Rename-Item [-Path] <string> [-NewName] <string> [-WhatIf]',
  fn: function (c) {
    var S = c.S, nuevo = c.n.newname !== undefined ? c.n.newname : c.pos[1];
    var rs = resolverRutas(c, c.n.path !== undefined ? c.n.path : c.pos[0], { ocultos: true });
    if (nuevo === undefined) { c.fail("Cannot bind argument to parameter 'NewName' because it is null."); return; }
    rs.forEach(function (r) {
      var real = nombreReal(S, r.segs), full = rutaStr(S, real), nn = aTexto(nuevo);
      var dest = real.slice(0, -1).concat(nn), dfull = rutaStr(S, dest);
      if (c.whatif) { avisoWhatIf(c, 'Rename ' + (r.nodo.t === 'd' ? 'Directory' : 'File'), 'Item: ' + full + ' Destination: ' + dfull); return; }
      var ex = buscar(S, dest);
      if (ex && ex !== r.nodo) { c.fail('Cannot create a file when that file already exists.'); return; }
      quitar(S, r.segs); insertar(S, dest, r.nodo);
    });
  }
});
defPS('Test-Path', {
  sw: [], val: ['path', 'pathtype', 'literalpath'], mod: 'Microsoft.PowerShell.Management', sinopsis: 'Determines whether all elements of a path exist.', syn: 'Test-Path [-Path] <string[]> [-PathType <TestPathType>]',
  fn: function (c) {
    var S = c.S, v = c.n.path !== undefined ? c.n.path : c.pos[0], t = c.n.pathtype ? aTexto(c.n.pathtype).toLowerCase() : null;
    var rs = resolverRutas(c, v, { silencio: true, ocultos: true });
    var ok = rs.length > 0 && (!t || (t === 'leaf' ? rs[0].nodo.t !== 'd' : rs[0].nodo.t === 'd'));
    c.emit(ok);
  }
});
defPS('Join-Path', { val: ['path', 'childpath'], mod: 'Microsoft.PowerShell.Management', sinopsis: 'Combines a path and a child path into a single path.', syn: 'Join-Path [-Path] <string[]> [-ChildPath] <string>', fn: function (c) {
  var p = aTexto(c.n.path !== undefined ? c.n.path : c.pos[0]), h = aTexto(c.n.childpath !== undefined ? c.n.childpath : c.pos[1]);
  c.emit(p.replace(/[\\\/]$/, '') + '\\' + h.replace(/^[\\\/]/, ''));
} });

/* ---- texto y objetos ---- */
function aSalidaTexto(c, vals) { return formatearSalida(vals); }
defPS('Write-Output', { alias: ['echo', 'write'], mod: 'Microsoft.PowerShell.Utility', sinopsis: 'Sends the specified objects to the next command in the pipeline.', syn: 'Write-Output [-InputObject] <PSObject[]>', fn: function (c) { c.pos.forEach(function (v) { c.emit(v); }); } });
defPS('Write-Host', { val: ['foregroundcolor', 'backgroundcolor', 'separator'], sw: ['nonewline'], mod: 'Microsoft.PowerShell.Utility', sinopsis: 'Writes customized output to a host.', syn: 'Write-Host [[-Object] <Object>] [-NoNewline]', fn: function (c) { c.host(c.pos.map(aTexto).join(' ') + (c.n.nonewline ? '' : '\n')); } });
defPS('Write-Error', { val: ['message'], mod: 'Microsoft.PowerShell.Utility', sinopsis: 'Writes an object to the error stream.', syn: 'Write-Error [-Message] <string>', fn: function (c) { fallo(c.S, 'Write-Error: ' + aTexto(c.n.message !== undefined ? c.n.message : c.pos[0])); } });
defPS('Write-Warning', { val: ['message'], mod: 'Microsoft.PowerShell.Utility', sinopsis: 'Writes a warning message.', syn: 'Write-Warning [-Message] <string>', fn: function (c) { c.host('WARNING: ' + aTexto(c.n.message !== undefined ? c.n.message : c.pos[0]) + '\n'); } });
defPS('Start-Sleep', { val: ['seconds', 'milliseconds'], mod: 'Microsoft.PowerShell.Utility', sinopsis: 'Suspends the activity in a script or session for the specified period of time.', syn: 'Start-Sleep [-Seconds] <double>', fn: function () { } });
defPS('Clear-Host', { alias: ['cls', 'clear'], mod: 'Microsoft.PowerShell.Core', sinopsis: 'Clears the display in the host program.', syn: 'Clear-Host', fn: function (c) { c.S.limpiarPS = true; } });
defPS('Get-History', { alias: ['h', 'ghy', 'history'], mod: 'Microsoft.PowerShell.Core', sinopsis: 'Gets a list of the commands entered during the current session.', syn: 'Get-History [[-Id] <long[]>] [[-Count] <int>]', fn: function (c) {
  c.S.historial.forEach(function (l, i) { var o = new PSO('Microsoft.PowerShell.Commands.HistoryInfo'); o.p.set('Id', i + 1); o.p.set('CommandLine', l); c.emit(o); });
} });

defPS('Get-Date', {
  val: ['date', 'format', 'uformat', 'year', 'month', 'day', 'hour', 'minute', 'second'], mod: 'Microsoft.PowerShell.Utility', sinopsis: 'Gets the current date and time.', syn: 'Get-Date [[-Date] <datetime>] [-Year <int>] [-Month <int>] [-Day <int>] [-Format <string>]',
  fn: function (c) {
    var d = c.n.date !== undefined ? convertirTipo(c.S, 'datetime', c.n.date) : (c.pos.length && esFecha(c.pos[0]) ? c.pos[0] : new Date(AHORA));
    var pp = pf(d.getTime()), n = c.n;
    if (n.year !== undefined || n.month !== undefined || n.day !== undefined || n.hour !== undefined || n.minute !== undefined || n.second !== undefined)
      d = new Date(Date.UTC(n.year !== undefined ? aNum(n.year) : pp.y, n.month !== undefined ? aNum(n.month) - 1 : pp.mo, n.day !== undefined ? aNum(n.day) : pp.d, n.hour !== undefined ? aNum(n.hour) : pp.h, n.minute !== undefined ? aNum(n.minute) : pp.mi, n.second !== undefined ? aNum(n.second) : pp.s) - ZONA);
    if (c.n.format !== undefined) c.emit(fmtNet(d.getTime(), aTexto(c.n.format))); else c.emit(d);
  }
});

function crearProceso(id, nombre, wsMB, cpu, pmMB) {
  var o = new PSO('System.Diagnostics.Process'); o.vista = 'proc';
  o.p.set('NPM', Math.round(wsMB / 12)); o.p.set('PM', Math.round(pmMB * 1048576)); o.p.set('WorkingSet', Math.round(wsMB * 1048576)); o.p.set('CPU', cpu); o.p.set('Id', id); o.p.set('SI', 1); o.p.set('ProcessName', nombre);
  o.x = new Map([['Name', nombre], ['Handles', 200 + id % 300]]);
  o.listaDef = ['Id', 'Handles', 'CPU', 'SI', 'Name'];
  return o;
}
var PROCESOS_SIM = [[1000, 'navegador', 412.5, 98.4, 380.2], [1001, 'pwsh', 96.3, 4.2, 70.1], [1002, 'python3', 58.7, 12.9, 41.5], [1003, 'bash', 12.1, 0.3, 6.4], [1004, 'sleep', 3.2, 0.0, 1.1], [1005, 'explorer', 130.8, 21.7, 90.9], [1006, 'svchost', 22.4, 2.1, 14.7]];
defPS('Get-Process', {
  alias: ['ps', 'gps'], val: ['name', 'id'], mod: 'Microsoft.PowerShell.Management', sinopsis: 'Gets the processes that are running on the local computer.', syn: 'Get-Process [[-Name] <string[]>] [-Id <int[]>]',
  fn: function (c) {
    var nom = c.n.name !== undefined ? aArr(c.n.name) : (c.pos.length ? aArr(c.pos[0]) : null), ids = c.n.id !== undefined ? aArr(c.n.id).map(aNum) : null, hay = false;
    PROCESOS_SIM.forEach(function (p) {
      if (nom && !nom.some(function (x) { return comodinPS(aTexto(x), p[1], false); })) return;
      if (ids && ids.indexOf(p[0]) < 0) return;
      hay = true; c.emit(crearProceso(p[0], p[1], p[2], p[3], p[4]));
    });
    if (!hay && (nom || ids)) c.fail((nom ? "Cannot find a process with the name \"" + aTexto(nom[0]) + "\"" : "Cannot find a process with the process identifier " + ids[0]) + '. Verify the process name and call the cmdlet again.');
  }
});
defPS('whoami', { mod: 'native', nativo: true, sinopsis: 'Muestra el usuario actual (programa del sistema).', syn: 'whoami', fn: function (c) { c.emit('oficina-pc\\usuario'); c.S.nativo = 0; c.S.lastExit = 0; } });
defPS('hostname', { mod: 'native', nativo: true, sinopsis: 'Muestra el nombre del equipo (programa del sistema).', syn: 'hostname', fn: function (c) { c.emit('oficina-pc'); c.S.nativo = 0; c.S.lastExit = 0; } });
defPS('tree', { sw: ['f', 'a'], mod: 'native', nativo: true, sinopsis: 'Dibuja la estructura de carpetas (programa de cmd, tree.com).', syn: 'tree [ruta] [/F]', fn: function (c) {
  var S = c.S, conArch = c.pos.some(function (p) { return /^\/f$/i.test(aTexto(p)); }) || c.n.f;
  var ruta = c.pos.filter(function (p) { return !/^\//.test(aTexto(p)); })[0], segs = partir(S, ruta === undefined ? '.' : aTexto(ruta)), n = buscar(S, segs);
  if (!n || n.t !== 'd') { c.emit('Invalid path - ' + rutaStr(S, segs)); S.nativo = 1; S.lastExit = 1; return; }
  c.emit('Folder PATH listing'); c.emit('Volume serial number is 0000-0001'); c.emit(rutaStr(S, nombreReal(S, segs)).toUpperCase());
  (function rec(nodo, pref) {
    var kids = hijos(nodo).sort(ordenFs).filter(function (h) { return conArch || h.t === 'd'; });
    kids.forEach(function (h, i) {
      var ult = i === kids.length - 1;
      c.emit(pref + (ult ? '└───' : '├───') + h.n);
      if (h.t === 'd') rec(h, pref + (ult ? '    ' : '│   '));
    });
  })(n, '');
  S.nativo = 0; S.lastExit = 0;
} });


/* ---- cmdlets de objetos ---- */
function valorProp(S, item, spec) {                      // spec: nombre, Bloque o tabla {e}
  if (spec instanceof Bloque) return colapsar(invocarBloque(S, spec, item));
  if (esHash(spec)) {
    var e = getProp(spec, 'expression'); if (e === undefined) e = getProp(spec, 'e');
    if (e instanceof Bloque) return colapsar(invocarBloque(S, e, item));
    return getMiembro(S, item, aTexto(e));
  }
  if (esPSO(item)) { var v = getProp(item, aTexto(spec)); return v === undefined ? null : v; }
  return getMiembro(S, item, aTexto(spec));
}
function nombreSpec(spec) {
  if (esHash(spec)) { var n = getProp(spec, 'name'); if (n === undefined) n = getProp(spec, 'n'); if (n === undefined) n = getProp(spec, 'label'); if (n === undefined) n = getProp(spec, 'l'); return n === undefined ? '' : aTexto(n); }
  return aTexto(spec);
}
function proyectar(S, item, specs) {
  var o = new PSO(T_CUSTOM);
  specs.forEach(function (sp) {
    if (!esHash(sp) && /[*?]/.test(aTexto(sp)) && esPSO(item)) {
      var nombres = claves(item).concat(item.x ? claves({ p: item.x }) : []);
      nombres.forEach(function (k) { if (comodinPS(aTexto(sp), k, false) && !o.p.has(k)) o.p.set(k, getProp(item, k)); });
      return;
    }
    var nm = esHash(sp) ? nombreSpec(sp) : (esPSO(item) ? (nombreProp(item, aTexto(sp)) || aTexto(sp)) : aTexto(sp));
    o.p.set(nm, valorProp(S, item, sp));
  });
  return o;
}
function listaSpecs(c, nombreParam, desde) {
  var v = c.n[nombreParam]; var l = v !== undefined ? aplanar(aArr(v)) : [];
  return l.concat(aplanar(c.pos.slice(desde || 0)));
}

defPS('Select-Object', {
  alias: ['select'], sw: ['unique'], val: ['property', 'first', 'last', 'skip', 'expandproperty', 'index', 'skiplast'], mod: 'Microsoft.PowerShell.Utility',
  sinopsis: 'Selects objects or object properties.', syn: 'Select-Object [[-Property] <Object[]>] [-First <int>] [-Last <int>] [-Skip <int>] [-ExpandProperty <string>] [-Unique]',
  fn: function (c) {
    var S = c.S, items = (c.entrada || []).slice(), n = c.n;
    if (n.skip !== undefined) items = items.slice(aNum(n.skip));
    if (n.skiplast !== undefined) items = items.slice(0, items.length - aNum(n.skiplast));
    if (n.first !== undefined) items = items.slice(0, aNum(n.first));
    if (n.last !== undefined) items = items.slice(-aNum(n.last) || items.length);
    if (n.index !== undefined) { var ix = aArr(n.index).map(aNum); items = items.filter(function (x, i) { return ix.indexOf(i) >= 0; }); }
    var specs = listaSpecs(c, 'property', 0);
    if (n.expandproperty !== undefined) {
      var ep = aTexto(n.expandproperty);
      var vistosE = [];
      items.forEach(function (it) { var v = valorProp(S, it, ep); aArr(v).forEach(function (x) { if (n.unique) { var k = aTexto(x); if (vistosE.indexOf(k) >= 0) return; vistosE.push(k); } c.emit(x); }); });
      return;
    }
    if (!specs.length) {
      if (n.unique) { var vistos = []; items = items.filter(function (it) { var k = aTexto(it); if (vistos.indexOf(k) >= 0) return false; vistos.push(k); return true; }); }
      items.forEach(function (it) { c.emit(it); }); return;
    }
    var res = items.map(function (it) { return proyectar(S, it, specs); });
    if (n.unique) { var vs = []; res = res.filter(function (r) { var k = JSON.stringify(plano(r)); if (vs.indexOf(k) >= 0) return false; vs.push(k); return true; }); }
    res.forEach(function (r) { c.emit(r); });
  }
});

defPS('Sort-Object', {
  alias: ['sort'], sw: ['descending', 'unique', 'casesensitive'], val: ['property'], mod: 'Microsoft.PowerShell.Utility',
  sinopsis: 'Sorts objects by property values.', syn: 'Sort-Object [[-Property] <Object[]>] [-Descending] [-Unique] [-CaseSensitive]',
  fn: function (c) {
    var S = c.S, items = (c.entrada || []).slice(), specs = listaSpecs(c, 'property', 0), desc = !!c.n.descending, cs = !!c.n.casesensitive;
    var claves_ = items.map(function (it, i) { return { it: it, i: i, k: specs.length ? specs.map(function (sp) { return valorProp(S, it, sp); }) : [it] }; });
    claves_.sort(function (a, b) {
      for (var j = 0; j < a.k.length; j++) {
        var na = a.k[j] === null || a.k[j] === undefined, nb = b.k[j] === null || b.k[j] === undefined;
        var d = na || nb ? (na && nb ? 0 : na ? 1 : -1) : psComp(a.k[j], b.k[j], cs);
        if (d) { var dj = esHash(specs[j]) && getProp(specs[j], 'descending') !== undefined ? aBool(getProp(specs[j], 'descending')) : desc; return (na || nb) ? d : (dj ? -d : d); }
      }
      return a.i - b.i;
    });
    var r = claves_;
    if (c.n.unique) { var o = []; r.forEach(function (x) { if (!o.length || o[o.length - 1].k.some(function (kk, j) { return psComp(kk, x.k[j], cs) !== 0; })) o.push(x); }); r = o; }
    r.forEach(function (x) { c.emit(x.it); });
  }
});

defPS('Where-Object', {
  alias: ['?', 'where'], sw: [], val: ['filterscript', 'property', 'eq', 'ne', 'gt', 'ge', 'lt', 'le', 'like', 'notlike', 'match', 'notmatch', 'contains', 'notcontains', 'in', 'notin', 'ceq', 'cne', 'cgt', 'clike', 'cmatch', 'is', 'isnot'], mod: 'Microsoft.PowerShell.Core',
  sinopsis: 'Selects objects from a collection based on their property values.', syn: 'Where-Object [-FilterScript] <scriptblock> | Where-Object [-Property] <string> [-eq|-ne|-gt|-lt|-like|-match|-contains <Object>]',
  fn: function (c) {
    var S = c.S, items = c.entrada || [], blk = c.n.filterscript !== undefined ? c.n.filterscript : c.pos[0];
    if (blk instanceof Bloque) {
      items.forEach(function (it) { if (aBool(colapsar(invocarBloque(S, blk, it)))) c.emit(it); });
      return;
    }
    var ops = ['eq', 'ne', 'gt', 'ge', 'lt', 'le', 'like', 'notlike', 'match', 'notmatch', 'contains', 'notcontains', 'in', 'notin', 'ceq', 'cne', 'cgt', 'clike', 'cmatch', 'is', 'isnot'];
    var op = ops.filter(function (o) { return c.n[o] !== undefined; })[0];
    var prop = c.n.property !== undefined ? aTexto(c.n.property) : (blk !== undefined ? aTexto(blk) : null);
    items.forEach(function (it) {
      var v = prop === null ? it : valorProp(S, it, prop), ok;
      if (!op) ok = aBool(v);
      else {
        var cs = ['ceq', 'cne', 'cgt', 'clike', 'cmatch'].indexOf(op) >= 0;
        var o2 = cs ? op.slice(1) : op, r = c.n[op];
        if (o2 === 'contains') ok = aArr(v).some(function (x) { return psIgual(x, r, cs); });
        else if (o2 === 'notcontains') ok = !aArr(v).some(function (x) { return psIgual(x, r, cs); });
        else if (o2 === 'in') ok = aArr(r).some(function (x) { return psIgual(x, v, cs); });
        else if (o2 === 'notin') ok = !aArr(r).some(function (x) { return psIgual(x, v, cs); });
        else if (o2 === 'is') ok = tipoCoincide(v, r.nombre || aTexto(r));
        else if (o2 === 'isnot') ok = !tipoCoincide(v, r.nombre || aTexto(r));
        else ok = compararUno(o2, v, r, cs);
      }
      if (ok) c.emit(it);
    });
  }
});

defPS('ForEach-Object', {
  alias: ['%', 'foreach'], sw: [], val: ['process', 'membername', 'begin', 'end'], mod: 'Microsoft.PowerShell.Core',
  sinopsis: 'Performs an operation against each item in a collection of input objects.', syn: 'ForEach-Object [-Process] <scriptblock[]> | ForEach-Object [-MemberName] <string>',
  fn: function (c) {
    var S = c.S, items = c.entrada || [], blk = c.n.process !== undefined ? c.n.process : c.pos[0], mn = c.n.membername;
    if (c.n.begin instanceof Bloque) invocarBloque(S, c.n.begin, null).forEach(function (v) { c.emit(v); });
    items.forEach(function (it) {
      if (blk instanceof Bloque) invocarBloque(S, blk, it).forEach(function (v) { c.emit(v); });
      else { var v = valorProp(S, it, mn !== undefined ? mn : blk); c.emit(v); }
    });
    if (c.n.end instanceof Bloque) invocarBloque(S, c.n.end, null).forEach(function (v) { c.emit(v); });
  }
});

defPS('Group-Object', {
  alias: ['group'], sw: ['noelement', 'ashashtable', 'casesensitive'], val: ['property'], mod: 'Microsoft.PowerShell.Utility',
  sinopsis: 'Groups objects that contain the same value for specified properties.', syn: 'Group-Object [[-Property] <Object[]>] [-NoElement] [-CaseSensitive]',
  fn: function (c) {
    var S = c.S, items = c.entrada || [], specs = listaSpecs(c, 'property', 0), grupos = [], idx = {};
    items.forEach(function (it) {
      var vals = specs.length ? specs.map(function (sp) { return valorProp(S, it, sp); }) : [it];
      var nombre = vals.map(aTexto).join(', '), k = c.n.casesensitive ? nombre : nombre.toLowerCase();
      if (idx[k] === undefined) { idx[k] = grupos.length; grupos.push({ nombre: nombre, vals: vals, items: [] }); }
      grupos[idx[k]].items.push(it);
    });
    grupos.sort(function (a, b) { return cmpCI(a.nombre, b.nombre) || (a.nombre < b.nombre ? -1 : 1); });
    grupos.forEach(function (g) {
      var o = new PSO('Microsoft.PowerShell.Commands.GroupInfo');
      o.p.set('Count', g.items.length); o.p.set('Name', g.nombre);
      if (!c.n.noelement) o.p.set('Group', g.items);
      o.x = new Map([['Values', g.vals]]);
      c.emit(o);
    });
  }
});

function numerico(c, v) {
  var n = aNum(v);
  if (isNaN(n)) { c.fail('Input object "' + aTexto(v) + '" is not numeric.'); return null; }
  return n;
}
defPS('Measure-Object', {
  alias: ['measure'], sw: ['sum', 'average', 'maximum', 'minimum', 'line', 'word', 'character', 'ignorewhitespace', 'standarddeviation'], val: ['property', 'inputobject'], mod: 'Microsoft.PowerShell.Utility',
  sinopsis: 'Calculates the numeric properties of objects, and the characters, words, and lines in string objects.', syn: 'Measure-Object [[-Property] <string[]>] [-Sum] [-Average] [-Maximum] [-Minimum] [-Line] [-Word] [-Character]',
  fn: function (c) {
    var S = c.S, items = c.entrada || [], n = c.n, prop = n.property !== undefined ? aTexto(aArr(n.property)[0]) : (c.pos.length ? aTexto(c.pos[0]) : null);
    if (n.line || n.word || n.character) {
      var o = new PSO('Microsoft.PowerShell.Commands.TextMeasureInfo'), L = 0, W = 0, C = 0;
      items.forEach(function (it) { var t = aTexto(prop ? valorProp(S, it, prop) : it); L++; W += (t.match(/\S+/g) || []).length; C += t.length; });
      o.p.set('Lines', n.line ? L : null); o.p.set('Words', n.word ? W : null); o.p.set('Characters', n.character ? C : null);
      o.p.set('Property', prop);
      c.emit(o); return;
    }
    var o2 = new PSO('Microsoft.PowerShell.Commands.GenericMeasureInfo');
    o2.vista = 'lista';
    var vals = items;
    if (prop) vals = items.map(function (it) { return valorProp(S, it, prop); });
    o2.p.set('Count', items.length);
    var necesitaNum = n.sum || n.average || n.maximum || n.minimum || n.standarddeviation;
    var nums = [];
    if (necesitaNum) { for (var i = 0; i < vals.length; i++) { if (vals[i] === null || vals[i] === undefined) continue; var x = numerico(c, vals[i]); if (x === null) return; nums.push(x); } }
    var suma = 0; nums.forEach(function (x) { suma += x; });
    o2.p.set('Average', n.average ? (nums.length ? suma / nums.length : 0) : null);
    o2.p.set('Sum', n.sum ? suma : null);
    o2.p.set('Maximum', n.maximum && nums.length ? Math.max.apply(null, nums) : null);
    o2.p.set('Minimum', n.minimum && nums.length ? Math.min.apply(null, nums) : null);
    var sd = null;
    if (n.standarddeviation && nums.length > 1) { var m = suma / nums.length; sd = Math.sqrt(nums.reduce(function (a, x) { return a + (x - m) * (x - m); }, 0) / (nums.length - 1)); }
    o2.p.set('StandardDeviation', sd);
    o2.p.set('Property', prop);
    c.emit(o2);
  }
});

function crearMatch(S, nodoArchivo, pathTxt, linea, nlinea, patron, ic, rx) {
  var o = new PSO('Microsoft.PowerShell.Commands.MatchInfo');
  var m = rx ? (function () { rx.lastIndex = 0; return rx.exec(linea); })() : null;
  var mo = new PSO('System.Text.RegularExpressions.Match'); if (m) { mo.p.set('Value', m[0]); mo.p.set('Index', m.index); mo.p.set('Length', m[0].length); }
  o.p.set('IgnoreCase', ic); o.p.set('LineNumber', nlinea); o.p.set('Line', linea);
  o.p.set('Filename', pathTxt === null ? 'InputStream' : pathTxt.split('\\').pop()); o.p.set('Path', pathTxt === null ? 'InputStream' : pathTxt);
  o.p.set('Pattern', patron); o.p.set('Context', null); o.p.set('Matches', m ? [mo] : []);
  var rel = pathTxt === null ? null : (function () { var r = pathTxt, base = rutaStr(S, S.cwd).replace(/\\$/, '') + '\\'; if (r.toLowerCase().indexOf(base.toLowerCase()) === 0) r = r.slice(base.length); return r; })();
  o.str = function () { return rel === null ? linea : rel + ':' + nlinea + ':' + linea; };
  o.vista = 'cadena';
  return o;
}
defPS('Select-String', {
  alias: ['sls'], sw: ['simplematch', 'notmatch', 'casesensitive', 'list', 'quiet', 'allmatches'], val: ['pattern', 'path', 'literalpath', 'inputobject', 'context', 'encoding'], mod: 'Microsoft.PowerShell.Utility',
  sinopsis: 'Finds text in strings and files.', syn: 'Select-String [-Pattern] <string[]> [-Path] <string[]> [-SimpleMatch] [-NotMatch] [-CaseSensitive] [-List] [-Quiet]',
  fn: function (c) {
    var S = c.S, n = c.n, pats = n.pattern !== undefined ? aArr(n.pattern) : (c.pos.length ? aArr(c.pos[0]) : null);
    if (!pats) { c.fail("Cannot bind argument to parameter 'Pattern' because it is null."); return; }
    var rest = n.pattern !== undefined ? c.pos : c.pos.slice(1);
    var rutas = n.path !== undefined ? n.path : (rest.length ? rest[0] : null);
    var cs = !!n.casesensitive;
    var rxs = pats.map(function (p) { var t = aTexto(p); return psRegex(n.simplematch ? t.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&') : t.replace(/^\(\?i\)/, ''), cs && !/^\(\?i\)/.test(t)); });
    var hubo = false;
    function procesar(lineas_, pathTxt, nodo) {
      var primero = true;
      lineas_.forEach(function (l, i) {
        var coincide = rxs.some(function (rx) { rx.lastIndex = 0; return rx.test(l); });
        if (coincide === !!n.notmatch) return;
        if (n.list && !primero) return;
        primero = false; hubo = true;
        if (!n.quiet) c.emit(crearMatch(S, nodo, pathTxt, l, i + 1, aTexto(pats[0]), !cs, n.notmatch ? null : rxs[0]));
      });
    }
    if (rutas !== null) {
      resolverRutas(c, rutas, { ocultos: true }).forEach(function (r) {
        if (r.nodo.t === 'd') { c.fail("The file '" + rutaStr(S, nombreReal(S, r.segs)) + "' cannot be read: Access to the path is denied."); return; }
        procesar(leerLineas(r.nodo.data || ''), rutaStr(S, nombreReal(S, r.segs)), r.nodo);
      });
    } else {
      (c.entrada || []).forEach(function (it, i) {
        if (esPSO(it) && it.vista === 'fs') { var seg = partir(S, getProp(it, 'FullName')), nd = buscar(S, seg); if (nd && nd.t === 'f') procesar(leerLineas(nd.data || ''), getProp(it, 'FullName'), nd); return; }
        procesar([aTexto(it)], null, null);
      });
    }
    if (n.quiet) c.emit(hubo);
  }
});

/* ---- formato ---- */
function objetosParaFormato(c) { return (c.entrada || []).filter(function (x) { return x !== null && x !== undefined; }); }
function propsFormato(c, objs, porDefecto) {
  var specs = listaSpecs(c, 'property', 0);
  if (!specs.length) return null;
  return specs;
}
function formatoGenerico(c, comoLista) {
  var S = c.S, objs = objetosParaFormato(c);
  if (!objs.length) return;
  if (!objs.every(esPSO)) { objs.forEach(function (o) { c.emit(o); }); return; }
  var specs = listaSpecs(c, 'property', 0);
  if (!specs.length) {
    var v0 = objs[0];
    if (comoLista) { c.emit(new FmtText(formatearLista(objs, v0.listaDef || (v0.vista === 'fs' ? null : null)).join('\n') + '\n')); return; }
    c.emit(new FmtText(formatearSalida(objs.map(function (o) { return o; }))));
    return;
  }
  var calc = objs.map(function (o) { return proyectar(S, o, specs); });
  if (comoLista) c.emit(new FmtText(formatearLista(calc).join('\n') + '\n'));
  else c.emit(new FmtText(formatearTabla(calc).join('\n') + '\n'));
}
defPS('Format-Table', { alias: ['ft'], sw: ['autosize', 'wrap', 'force', 'hidetableheaders'], val: ['property', 'groupby', 'view'], mod: 'Microsoft.PowerShell.Utility',
  sinopsis: 'Formats the output as a table.', syn: 'Format-Table [[-Property] <Object[]>] [-AutoSize] [-Wrap]', fn: function (c) { formatoGenerico(c, false); } });
defPS('Format-List', { alias: ['fl'], sw: ['force'], val: ['property', 'groupby', 'view'], mod: 'Microsoft.PowerShell.Utility',
  sinopsis: 'Formats the output as a list of properties in which each property appears on a new line.', syn: 'Format-List [[-Property] <Object[]>]', fn: function (c) { formatoGenerico(c, true); } });

var MIEMBROS = {
  'System.IO.FileInfo': [['AliasProperty', 'Target', 'Target = LinkTarget'], ['CodeProperty', 'LinkType', 'System.String LinkType{get=GetLinkType;}'], ['CodeProperty', 'Mode', 'System.String Mode{get=Mode;}'],
    ['Method', 'AppendText', 'System.IO.StreamWriter AppendText()'], ['Method', 'CopyTo', 'System.IO.FileInfo CopyTo(string destFileName), System.IO.FileInfo CopyTo(string destFileName, bool overwrite)'],
    ['Method', 'Create', 'System.IO.FileStream Create()'], ['Method', 'Delete', 'void Delete()'], ['Method', 'Equals', 'bool Equals(System.Object obj)'], ['Method', 'GetHashCode', 'int GetHashCode()'],
    ['Method', 'GetType', 'type GetType()'], ['Method', 'MoveTo', 'void MoveTo(string destFileName), void MoveTo(string destFileName, bool overwrite)'], ['Method', 'Open', 'System.IO.FileStream Open(System.IO.FileMode mode)'],
    ['Method', 'OpenRead', 'System.IO.FileStream OpenRead()'], ['Method', 'OpenText', 'System.IO.StreamReader OpenText()'], ['Method', 'Refresh', 'void Refresh()'], ['Method', 'ToString', 'string ToString()'],
    ['Property', 'Attributes', 'System.IO.FileAttributes Attributes {get;set;}'], ['Property', 'CreationTime', 'datetime CreationTime {get;set;}'], ['Property', 'Directory', 'System.IO.DirectoryInfo Directory {get;}'],
    ['Property', 'DirectoryName', 'string DirectoryName {get;}'], ['Property', 'Exists', 'bool Exists {get;}'], ['Property', 'Extension', 'string Extension {get;}'], ['Property', 'FullName', 'string FullName {get;}'],
    ['Property', 'IsReadOnly', 'bool IsReadOnly {get;set;}'], ['Property', 'LastAccessTime', 'datetime LastAccessTime {get;set;}'], ['Property', 'LastWriteTime', 'datetime LastWriteTime {get;set;}'],
    ['Property', 'Length', 'long Length {get;}'], ['Property', 'Name', 'string Name {get;}'], ['ScriptProperty', 'BaseName', 'System.Object BaseName {get=...;}'], ['ScriptProperty', 'VersionInfo', 'System.Object VersionInfo {get=...;}']],
  'System.IO.DirectoryInfo': [['AliasProperty', 'Target', 'Target = LinkTarget'], ['CodeProperty', 'LinkType', 'System.String LinkType{get=GetLinkType;}'], ['CodeProperty', 'Mode', 'System.String Mode{get=Mode;}'],
    ['Method', 'Create', 'void Create()'], ['Method', 'CreateSubdirectory', 'System.IO.DirectoryInfo CreateSubdirectory(string path)'], ['Method', 'Delete', 'void Delete(), void Delete(bool recursive)'],
    ['Method', 'EnumerateFiles', 'System.Collections.Generic.IEnumerable[System.IO.FileInfo] EnumerateFiles()'], ['Method', 'GetDirectories', 'System.IO.DirectoryInfo[] GetDirectories()'],
    ['Method', 'GetFiles', 'System.IO.FileInfo[] GetFiles()'], ['Method', 'MoveTo', 'void MoveTo(string destDirName)'], ['Method', 'ToString', 'string ToString()'],
    ['Property', 'Attributes', 'System.IO.FileAttributes Attributes {get;set;}'], ['Property', 'CreationTime', 'datetime CreationTime {get;set;}'], ['Property', 'Exists', 'bool Exists {get;}'],
    ['Property', 'Extension', 'string Extension {get;}'], ['Property', 'FullName', 'string FullName {get;}'], ['Property', 'LastWriteTime', 'datetime LastWriteTime {get;set;}'], ['Property', 'Name', 'string Name {get;}'],
    ['Property', 'Parent', 'System.IO.DirectoryInfo Parent {get;}'], ['ScriptProperty', 'BaseName', 'System.Object BaseName {get=...;}']],
  'System.String': [['Method', 'Clone', 'System.Object Clone(), System.Object ICloneable.Clone()'], ['Method', 'CompareTo', 'int CompareTo(System.Object value), int CompareTo(string strB)'], ['Method', 'Contains', 'bool Contains(string value)'], ['Method', 'EndsWith', 'bool EndsWith(string value)'], ['Method', 'IndexOf', 'int IndexOf(string value)'], ['Method', 'Replace', 'string Replace(string oldValue, string newValue)'],
    ['Method', 'Split', 'string[] Split(char separator)'], ['Method', 'StartsWith', 'bool StartsWith(string value)'], ['Method', 'Substring', 'string Substring(int startIndex)'], ['Method', 'ToLower', 'string ToLower()'],
    ['Method', 'ToString', 'string ToString()'], ['Method', 'ToUpper', 'string ToUpper()'], ['Method', 'Trim', 'string Trim()'], ['Property', 'Length', 'int Length {get;}']],
  'System.Int32': [['Method', 'CompareTo', 'int CompareTo(System.Object value)'], ['Method', 'Equals', 'bool Equals(System.Object obj)'], ['Method', 'GetType', 'type GetType()'], ['Method', 'ToString', 'string ToString()']],
  'System.Double': [['Method', 'CompareTo', 'int CompareTo(System.Object value)'], ['Method', 'Equals', 'bool Equals(System.Object obj)'], ['Method', 'GetType', 'type GetType()'], ['Method', 'ToString', 'string ToString()']],
  'System.DateTime': [['Method', 'AddDays', 'datetime AddDays(double value)'], ['Method', 'AddHours', 'datetime AddHours(double value)'], ['Method', 'ToString', 'string ToString(), string ToString(string format)'],
    ['Property', 'Day', 'int Day {get;}'], ['Property', 'DayOfWeek', 'System.DayOfWeek DayOfWeek {get;}'], ['Property', 'Hour', 'int Hour {get;}'], ['Property', 'Month', 'int Month {get;}'], ['Property', 'Year', 'int Year {get;}']]
};
function miembrosDe(v) {
  var t = tipoNombre(v);
  if (esPSO(v) && v.tipo !== T_CUSTOM && v.tipo !== T_HASH && MIEMBROS[v.tipo]) return { tipo: v.tipo, lista: MIEMBROS[v.tipo] };
  if (MIEMBROS[t]) return { tipo: t, lista: MIEMBROS[t] };
  if (esPSO(v)) {
    var base = [['Method', 'Equals', 'bool Equals(System.Object obj)'], ['Method', 'GetHashCode', 'int GetHashCode()'], ['Method', 'GetType', 'type GetType()'], ['Method', 'ToString', 'string ToString()']];
    var props = []; v.p.forEach(function (val, k) { props.push(['NoteProperty', k, (val === null ? 'object' : tipoCortoDef(val)) + ' ' + k + '=' + celda(val)]); });
    props.sort(function (a, b) { return cmpCI(a[1], b[1]); });
    return { tipo: v.tipo === T_HASH ? T_HASH : T_CUSTOM, lista: base.concat(props) };
  }
  return { tipo: t, lista: [['Method', 'Equals', 'bool Equals(System.Object obj)'], ['Method', 'GetType', 'type GetType()'], ['Method', 'ToString', 'string ToString()']] };
}
function tipoCortoDef(v) { return typeof v === 'string' ? 'string' : typeof v === 'number' ? (Number.isInteger(v) ? 'int' : 'double') : typeof v === 'boolean' ? 'bool' : esFecha(v) ? 'datetime' : Array.isArray(v) ? 'Object[]' : 'System.Object'; }
defPS('Get-Member', {
  alias: ['gm'], sw: ['static', 'force'], val: ['membertype', 'name'], mod: 'Microsoft.PowerShell.Utility',
  sinopsis: 'Gets the properties and methods of objects.', syn: 'Get-Member [[-Name] <string[]>] [-MemberType <PSMemberTypes>]',
  fn: function (c) {
    var vistos = {}, mt = c.n.membertype !== undefined ? aTexto(c.n.membertype).toLowerCase() : null;
    (c.entrada || []).forEach(function (v) {
      if (v === null || v === undefined) return;
      var m = miembrosDe(v); if (vistos[m.tipo]) return; vistos[m.tipo] = true;
      var lista = m.lista.slice().sort(function (a, b) { return cmpCI(a[0], b[0]) || cmpCI(a[1], b[1]); });
      lista.forEach(function (x) {
        if (mt && mt !== 'all' && x[0].toLowerCase() !== mt && !(mt === 'properties' && /property/i.test(x[0])) && !(mt === 'methods' && x[0] === 'Method')) return;
        if (c.n.name !== undefined && !comodinPS(aTexto(c.n.name), x[1], false)) return;
        var o = new PSO('Microsoft.PowerShell.Commands.MemberDefinition'); o.vista = 'miembro';
        o.p.set('Name', x[1]); o.p.set('MemberType', x[0]); o.p.set('Definition', x[2]); o.p.set('TypeName', m.tipo);
        c.emit(o);
      });
    });
  }
});

defPS('Get-Command', {
  alias: ['gcm'], sw: [], val: ['verb', 'noun', 'name', 'commandtype'], mod: 'Microsoft.PowerShell.Core',
  sinopsis: 'Gets all commands.', syn: 'Get-Command [[-Name] <string[]>] [-Verb <string[]>] [-Noun <string[]>] [-CommandType <CommandTypes>]',
  fn: function (c) {
    var nombres = c.n.name !== undefined ? aArr(c.n.name) : (c.pos.length ? aArr(c.pos[0]) : null), verb = c.n.verb !== undefined ? aTexto(c.n.verb) : null, noun = c.n.noun !== undefined ? aTexto(c.n.noun) : null;
    var filas = [];
    Object.keys(PS_CMDS).forEach(function (k) {
      var d = PS_CMDS[k], m = /^([A-Za-z]+)-(.+)$/.exec(d.n);
      if (verb && !(m && comodinPS(verb, m[1], false))) return;
      if (noun && !(m && comodinPS(noun, m[2], false))) return;
      if (nombres && !nombres.some(function (p) { return comodinPS(aTexto(p), d.n, false); })) return;
      filas.push({ n: d.n, tipo: d.nativo ? 'Application' : (m ? 'Cmdlet' : 'Function'), ver: d.nativo ? '10.0.19041.1' : '7.0.0.0', src: d.nativo ? d.n.toLowerCase() + '.exe' : d.mod });
    });
    if (!verb && !noun) Object.keys(PS_ALIAS).forEach(function (a) {
      if (nombres && nombres.some(function (p) { return comodinPS(aTexto(p), a, false); })) filas.push({ n: a + ' -> ' + PS_ALIAS[a], tipo: 'Alias', ver: '', src: '' });
    });
    if (nombres && !filas.length && nombres.every(function (p) { return !/[*?]/.test(aTexto(p)); })) { c.fail("The term '" + aTexto(nombres[0]) + "' is not recognized as a name of a cmdlet, function, script file, or executable program.\nCheck the spelling of the name, or if a path was included, verify that the path is correct and try again."); return; }
    filas.sort(function (a, b) { return cmpCI(a.n, b.n); });
    filas.forEach(function (f) { var o = new PSO('System.Management.Automation.CmdletInfo'); o.p.set('CommandType', f.tipo); o.p.set('Name', f.n); o.p.set('Version', f.ver); o.p.set('Source', f.src); c.emit(o); });
  }
});

function textoAyudaPS(def) {
  return '\nNAME\n    ' + def.n + '\n\nSYNOPSIS\n    ' + (def.sinopsis || '') + '\n\nSYNTAX\n    ' + (def.syn || def.n).split(' | ').join('\n\n    ') + '\n\nREMARKS\n    (Ayuda breve de la terminal simulada. En tu computador, «Get-Help ' + def.n + ' -Examples» muestra ejemplos y «-Full» la ayuda completa.)\n\n';
}
defPS('Get-Help', {
  alias: ['man', 'help'], sw: ['examples', 'full', 'detailed', 'online'], val: ['name'], mod: 'Microsoft.PowerShell.Core',
  sinopsis: 'Displays information about PowerShell commands and concepts.', syn: 'Get-Help [[-Name] <string>] [-Examples] [-Full]',
  fn: function (c) {
    var nm = c.n.name !== undefined ? aTexto(c.n.name) : (c.pos.length ? aTexto(c.pos[0]) : null);
    if (nm === null) { c.emit(new FmtText(textoAyudaPS(PS_CMDS['get-help']))); return; }
    var d = resolverComando(c.S, nm);
    if (!d) { c.fail("Get-Help could not find " + nm + " in a help file in this session. To download updatable help for this module, run: Update-Help."); return; }
    c.emit(new FmtText(textoAyudaPS(d)));
  }
});

/* ---- CSV y JSON ---- */
function parseCsv(texto, delim) {
  var filas = [], fila = [], campo = '', q = false, i = 0, n = texto.length, hayCampo = false;
  while (i < n) {
    var ch = texto[i];
    if (q) { if (ch === '"') { if (texto[i + 1] === '"') { campo += '"'; i += 2; continue; } q = false; i++; continue; } campo += ch; i++; continue; }
    if (ch === '"') { q = true; hayCampo = true; i++; continue; }
    if (ch === delim) { fila.push(campo); campo = ''; hayCampo = true; i++; continue; }
    if (ch === '\r') { i++; continue; }
    if (ch === '\n') { if (hayCampo || campo !== '' || fila.length) { fila.push(campo); filas.push(fila); } fila = []; campo = ''; hayCampo = false; i++; continue; }
    campo += ch; hayCampo = true; i++;
  }
  if (hayCampo || campo !== '' || fila.length) { fila.push(campo); filas.push(fila); }
  return filas;
}
defPS('Import-Csv', {
  alias: [], val: ['path', 'delimiter', 'header', 'encoding', 'literalpath'], mod: 'Microsoft.PowerShell.Utility',
  sinopsis: 'Creates table-like custom objects from the items in a CSV file.', syn: 'Import-Csv [[-Path] <string[]>] [-Delimiter <char>] [-Header <string[]>]',
  fn: function (c) {
    var delim = c.n.delimiter !== undefined ? aTexto(c.n.delimiter) : ',', filas;
    var rutas = c.n.path !== undefined ? c.n.path : (c.pos.length ? c.pos : null);
    function emitir(texto) {
      filas = parseCsv(texto, delim);
      var cab = c.n.header !== undefined ? aArr(c.n.header).map(aTexto) : (filas.shift() || []);
      filas.forEach(function (f) { var o = new PSO(T_CUSTOM); cab.forEach(function (h, i) { o.p.set(h, f[i] === undefined ? null : f[i]); }); c.emit(o); });
    }
    if (rutas === null) { emitir((c.entrada || []).map(aTexto).join('\n')); return; }
    resolverRutas(c, rutas, { ocultos: true }).forEach(function (r) {
      if (r.nodo.t === 'd') { c.fail("Access to the path '" + rutaStr(c.S, nombreReal(c.S, r.segs)) + "' is denied."); return; }
      emitir(r.nodo.data || '');
    });
  }
});
defPS('Export-Csv', {
  alias: [], sw: ['notypeinformation', 'append', 'force'], val: ['path', 'delimiter', 'encoding', 'literalpath'], mod: 'Microsoft.PowerShell.Utility',
  sinopsis: 'Converts objects into a series of character-separated value (CSV) strings and saves the strings to a file.', syn: 'Export-Csv [-Path] <string> [-Delimiter <char>] [-NoTypeInformation] [-Append]',
  fn: function (c) {
    var objs = (c.entrada || []).filter(esPSO), d = c.n.delimiter !== undefined ? aTexto(c.n.delimiter) : ',';
    if (!objs.length) return;
    var cab = claves(objs[0]), q = function (v) { return '"' + aTexto(v).replace(/"/g, '""') + '"'; };
    var texto = cab.map(q).join(d) + '\n' + objs.map(function (o) { return cab.map(function (k) { var v = getProp(o, k); return v === null || v === undefined ? '' : q(v); }).join(d); }).join('\n') + '\n';
    escribirPS(c, c.n.path !== undefined ? c.n.path : c.pos[0], texto, !!c.n.append, 'Export-Csv');
  }
});

function jsonCad(s) { return JSON.stringify(s).replace(/'/g, '\\u0027'); }
function aJson(v, prof, max, comp, sang) {
  var nl = comp ? '' : '\n', sp = comp ? '' : ' ', ind = comp ? '' : new Array((sang + 1) * 2 + 1).join(' '), indC = comp ? '' : new Array(sang * 2 + 1).join(' ');
  if (v === null || v === undefined) return 'null';
  if (typeof v === 'boolean') return v ? 'true' : 'false';
  if (typeof v === 'number') return isFinite(v) ? fmtNum(v) : 'null';
  if (typeof v === 'string') return jsonCad(v);
  if (esFecha(v)) return jsonCad(fmtNet(v.getTime(), "yyyy-MM-dd'T'HH:mm:ss.fffffffzzz"));
  if (prof > max) return jsonCad(aTexto(v));
  if (Array.isArray(v)) {
    if (!v.length) return '[]';
    return '[' + nl + v.map(function (x) { return ind + aJson(x, prof + 1, max, comp, sang + 1); }).join(',' + nl) + nl + indC + ']';
  }
  if (esPSO(v)) {
    var ks = claves(v);
    if (v.x && v.vista !== 'fs') ks = ks.concat(claves({ p: v.x }));
    if (v.vista === 'fs') ks = claves(v).concat(claves({ p: v.x }).filter(function (k) { return k !== 'VersionInfo' && k !== 'Parent'; }));
    if (!ks.length) return '{}';
    return '{' + nl + ks.map(function (k) { return ind + jsonCad(k) + ':' + sp + aJson(getProp(v, k), prof + 1, max, comp, sang + 1); }).join(',' + nl) + nl + indC + '}';
  }
  return jsonCad(String(v));
}
defPS('ConvertTo-Json', {
  sw: ['compress', 'asarray'], val: ['depth', 'inputobject'], mod: 'Microsoft.PowerShell.Utility',
  sinopsis: 'Converts an object to a JSON-formatted string.', syn: 'ConvertTo-Json [-InputObject] <Object> [-Depth <int>] [-Compress]',
  fn: function (c) {
    var ent = c.entrada && c.entrada.length ? c.entrada : aArr(c.n.inputobject !== undefined ? c.n.inputobject : c.pos[0]);
    var v = ent.length === 1 && !c.n.asarray ? ent[0] : ent, max = c.n.depth !== undefined ? aNum(c.n.depth) : 2;
    c.emit(aJson(v, 0, max, !!c.n.compress, 0));
  }
});
function deJson(v) {
  if (v === null || typeof v !== 'object') return v;
  if (Array.isArray(v)) return v.map(deJson);
  var o = new PSO(T_CUSTOM); Object.keys(v).forEach(function (k) { o.p.set(k, deJson(v[k])); });
  return o;
}
defPS('ConvertFrom-Json', {
  sw: ['ashashtable'], val: ['depth', 'inputobject'], mod: 'Microsoft.PowerShell.Utility',
  sinopsis: 'Converts a JSON-formatted string to a custom object or a hash table.', syn: 'ConvertFrom-Json [-InputObject] <string> [-AsHashtable]',
  fn: function (c) {
    var texto = (c.entrada && c.entrada.length ? c.entrada : aArr(c.n.inputobject !== undefined ? c.n.inputobject : c.pos[0])).map(aTexto).join('\n'), v;
    try { v = JSON.parse(texto); }
    catch (e) { c.fail('Conversion from JSON failed with error: ' + e.message); return; }
    var r = deJson(v);
    if (Array.isArray(r)) r.forEach(function (x) { c.emit(x); }); else c.emit(r);
  }
});

PS_ALIAS['?'] = 'Where-Object';


/* ====================================================================
   12. Sesión
   ==================================================================== */
function crearSesionInterna(opts) {
  opts = opts || {};
  var shell = opts.shell === 'powershell' ? 'powershell' : 'bash', ps = shell === 'powershell';
  var S = { shell: shell, ps: ps, status: 0, historial: [], oldpwd: null, cur: null, psOk: true, ocultosPunto: opts.ocultosPS === 'punto', opts: opts };
  function iniciar() {
    var m = construirMundo(shell);
    S.root = m.root; S.home = m.home; S.cwd = m.cwd.slice();
    S.oldpwd = null; S.status = 0; S.historial = []; S.psOk = true; S.lastExit = undefined;
    S.env = new Map(); S.vars = new Map(); S.envPS = new Map();
    if (!ps) {
      [['HOME', '/home/usuario'], ['USER', 'usuario'], ['LOGNAME', 'usuario'], ['SHELL', '/bin/bash'], ['HOSTNAME', 'oficina-pc'],
       ['PATH', '/home/usuario/.local/bin:/usr/local/bin:/usr/bin:/bin'], ['LANG', 'es_EC.UTF-8'], ['TERM', 'xterm-256color']].forEach(function (kv) { S.env.set(kv[0], kv[1]); });
    } else {
      [['userprofile', 'C:\\Users\\usuario'], ['username', 'usuario'], ['computername', 'oficina-pc'], ['os', 'Windows_NT'], ['homedrive', 'C:'], ['homepath', '\\Users\\usuario'],
       ['temp', 'C:\\Users\\usuario\\AppData\\Local\\Temp'], ['systemroot', 'C:\\Windows'], ['userdomain', 'oficina-pc'],
       ['path', 'C:\\Users\\usuario\\AppData\\Local\\Microsoft\\WindowsApps;C:\\Program Files\\PowerShell\\7;C:\\Windows\\System32;C:\\Windows']].forEach(function (kv) { S.envPS.set(kv[0], kv[1]); });
    }
    if (opts.cwd) { var segs = partir(S, String(opts.cwd)), n = buscar(S, segs); if (n && n.t === 'd') S.cwd = nombreReal(S, segs); }
    S.sincronizar();
  }
  S.ahora = function () { return AHORA; };
  S.sincronizar = function () {
    if (!ps) { S.env.set('PWD', rutaStr(S, S.cwd)); if (S.oldpwd) S.env.set('OLDPWD', rutaStr(S, S.oldpwd)); }
  };
  S.sustituir = function (src) {
    var padre = S.cur, r = ejecutarBash(S, src, { tty: false }), out = '';
    r.partes.forEach(function (p) { if (p.c === 'out') out += p.t; else if (padre) padre.partes.push(p); });
    return out.replace(/\n+$/, '');
  };
  S.versionTable = function () {
    var h = new PSO(T_HASH), v = new PSO('System.Management.Automation.SemanticVersion');
    v.p.set('Major', 7); v.p.set('Minor', 5); v.p.set('Patch', 1); v.str = function () { return '7.5.1'; };
    [['PSVersion', v], ['PSEdition', 'Core'], ['GitCommitId', '7.5.1'], ['OS', 'Microsoft Windows 10.0.22631'], ['Platform', 'Win32NT'],
     ['PSCompatibleVersions', ['1.0', '2.0', '3.0', '4.0', '5.0', '5.1', '6.0', '7.0']], ['PSRemotingProtocolVersion', '2.3'], ['SerializationVersion', '1.1.0.1'], ['WSManStackVersion', '3.0']].forEach(function (kv) { h.p.set(kv[0], kv[1]); });
    return h;
  };
  S.iniciar = iniciar;
  iniciar();
  return S;
}

function cwdVisible(S) {
  if (S.ps) return rutaStr(S, S.cwd);
  var h = rutaStr(S, S.home), c = rutaStr(S, S.cwd);
  if (c === h) return '~';
  if (c.indexOf(h + '/') === 0) return '~' + c.slice(h.length);
  return c;
}
function promptDe(S) { return S.ps ? 'PS ' + rutaStr(S, S.cwd) + '> ' : 'usuario@oficina-pc:' + cwdVisible(S) + '$ '; }

function arbolDe(S, raizSegs) {
  var base = buscar(S, raizSegs);
  if (!base) return null;
  function rec(n, segs) {
    var rel = segs.slice(raizSegs.length).join('/');
    var o = { nombre: n.n, ruta: rel, abs: rutaStr(S, segs), tipo: n.t === 'd' ? 'carpeta' : 'archivo', tam: n.t === 'd' ? 0 : n.size,
              fecha: new Date(n.mt).toISOString(), oculto: n.n[0] === '.', actual: segs.join('/') === S.cwd.join('/'), permisos: modoStr(n) };
    if (n.t === 'd') o.hijos = hijos(n).sort(function (a, b) { return (a.t === 'd' ? 0 : 1) - (b.t === 'd' ? 0 : 1) || cmpLocale(a.n, b.n); }).map(function (h) { return rec(h, segs.concat(h.n)); });
    return o;
  }
  return rec(base, raizSegs);
}

function completar(S, linea) {
  var m = /(^|[\s|;&(])([^\s|;&()]*)$/.exec(linea);
  var pref = m ? m[2] : '', antes = linea.slice(0, linea.length - pref.length);
  var esComando = !/\S/.test(antes.replace(/.*[|;&(]/, '')) ;
  var opciones_ = [];
  if (esComando && pref.indexOf('/') < 0 && pref.indexOf('\\') < 0) {
    var nombres = S.ps ? Object.keys(PS_CMDS).map(function (k) { return PS_CMDS[k].n; }).concat(Object.keys(PS_ALIAS).filter(function (a) { return /^[a-z]/i.test(a); })) : Object.keys(BASH_CMDS);
    opciones_ = nombres.filter(function (n) { return n.toLowerCase().indexOf(pref.toLowerCase()) === 0; });
    if (!S.ps) opciones_ = opciones_.filter(function (n) { return n !== 'true' && n !== 'false'; });
    opciones_ = opciones_.filter(function (n, i, a) { return a.indexOf(n) === i; }).sort(cmpLocale);
    if (!opciones_.length) return { linea: linea, opciones: [] };
    var comun = prefijoComun(opciones_, S.ps);
    if (opciones_.length === 1) return { linea: antes + opciones_[0] + ' ', opciones: opciones_ };
    return { linea: antes + (comun.length > pref.length ? comun : pref), opciones: opciones_ };
  }
  var q = '';
  if (pref[0] === '"' || pref[0] === "'") { q = pref[0]; pref = pref.slice(1); antes = antes + q; }
  var sepC = S.ps ? /[\\\/]/ : /\//, ix = Math.max(pref.lastIndexOf('/'), S.ps ? pref.lastIndexOf('\\') : -1);
  var dirTxt = ix >= 0 ? pref.slice(0, ix + 1) : '', parcial = ix >= 0 ? pref.slice(ix + 1) : pref;
  var sinEsc = parcial.replace(/\\ /g, ' ');
  var dn = nodoDe(S, dirTxt === '' ? '.' : dirTxt.replace(/\\ /g, ' '));
  if (!dn || dn.t !== 'd') return { linea: linea, opciones: [] };
  var cand = hijos(dn).filter(function (h) {
    if (h.n[0] === '.' && sinEsc[0] !== '.' && !(S.ps && !S.ocultosPunto)) return false;
    return S.ps ? h.n.toLowerCase().indexOf(sinEsc.toLowerCase()) === 0 : h.n.indexOf(sinEsc) === 0;
  }).sort(function (a, b) { return cmpLocale(a.n, b.n); });
  if (!cand.length) return { linea: linea, opciones: [] };
  function escapar(n, esD) {
    if (q) return n + (esD ? (S.ps ? '\\' : '/') : '') + (cand.length === 1 && !esD ? q : '');
    if (S.ps) return /[\s()&;,]/.test(n) ? n : n;
    return n.replace(/([ ()&;'"\\!$`])/g, '\\$1') + (esD ? '/' : '');
  }
  var nombres2 = cand.map(function (h) { return h.n; });
  if (cand.length === 1) {
    var h = cand[0], esD = h.t === 'd', t = dirTxt + escapar(h.n, esD);
    if (S.ps && !q && /[\s()&;,]/.test(h.n)) { t = "'" + dirTxt + h.n + (esD ? '\\' : "'"); antes = antes.slice(0, antes.length) ; }
    return { linea: antes + t + (esD || q || (S.ps && /[\s()&;,]/.test(h.n) && esD) ? '' : (S.ps && /[\s()&;,]/.test(h.n) ? '' : ' ')), opciones: nombres2 };
  }
  var cp = prefijoComun(nombres2, S.ps);
  return { linea: antes + dirTxt + (S.ps ? cp : cp.replace(/([ ()&;'"\\!$`])/g, '\\$1')), opciones: nombres2 };
}
function prefijoComun(a, ci) {
  var p = a[0];
  a.forEach(function (x) { while (p && (ci ? x.toLowerCase().indexOf(p.toLowerCase()) !== 0 : x.indexOf(p) !== 0)) p = p.slice(0, -1); });
  return p;
}

function crearSesion(opts) {
  var S = crearSesionInterna(opts);
  var sesion = {
    shell: S.shell, _S: S,
    ejecutar: function (linea, o) {
      linea = String(linea === undefined || linea === null ? '' : linea);
      var R;
      if (!/\S/.test(linea)) R = { partes: [], etapas: [], codigo: S.ps ? (S.psOk ? 0 : 1) : S.status };
      else {
        S.historial.push(linea);
        R = S.ps ? ejecutarPS(S, linea) : ejecutarBash(S, linea, { tty: !(o && o.tty === false) });
      }
      var salida = '', error = '';
      R.partes.forEach(function (p) { if (p.c === 'out') salida += p.t; else error += p.t; });
      return { salida: salida, error: error, codigo: R.codigo, etapas: R.etapas || [], cwd: rutaStr(S, S.cwd), partes: R.partes, limpiar: !!R.limpiar };
    },
    archivos: function (raiz) {
      var segs = raiz ? partir(S, String(raiz)) : S.home.concat('oficina');
      return arbolDe(S, segs) || arbolDe(S, S.home);
    },
    reiniciar: function () { S.iniciar(); },
    prompt: function () { return promptDe(S); },
    cwd: function () { return rutaStr(S, S.cwd); },
    completar: function (linea) { return completar(S, linea); },
    historial: function () { return S.historial.slice(); }
  };
  return sesion;
}

/* ====================================================================
   13. Análisis de palabras y comodines (para los laboratorios)
   ==================================================================== */
function analizar(linea, shell) {
  linea = String(linea || '');
  var res = [];
  if (shell === 'powershell') {
    var re = /\s*("(?:[^"`]|`.)*"?|'(?:[^']|'')*'?|\|\||\||;|\*>&1|2>&1|\*>>|\*>|2>>|2>|>>|>|[^\s|;"'>]+)/g, m, inicio = true;
    while ((m = re.exec(linea)) !== null) {
      var t = m[1];
      if (t === '|' || t === ';') { res.push({ tipo: 'operador', texto: t }); inicio = true; continue; }
      if (/^(\*>&1|2>&1|\*>>|\*>|2>>|2>|>>|>)$/.test(t)) { res.push({ tipo: 'redireccion', texto: t }); continue; }
      if (inicio) { res.push({ tipo: 'nombre', texto: t }); inicio = false; continue; }
      res.push({ tipo: /^-[A-Za-z?]/.test(t) ? 'opcion' : 'argumento', texto: t });
    }
    return res;
  }
  var toks;
  try { toks = lexBash(linea); }
  catch (e) { toks = null; }
  if (!toks) { return linea.split(/\s+/).filter(Boolean).map(function (t, i) { return { tipo: i === 0 ? 'nombre' : (t[0] === '-' ? 'opcion' : 'argumento'), texto: t }; }); }
  var inicio2 = true, tras = false;
  toks.forEach(function (t) {
    var texto = linea.slice(t.a, t.b);
    if (t.k === 'op') { res.push({ tipo: 'operador', texto: texto }); inicio2 = t.v !== '&'; return; }
    if (t.k === 'redir') { res.push({ tipo: 'redireccion', texto: texto }); tras = t.modo !== 'dup'; return; }
    if (tras) { res.push({ tipo: 'argumento', texto: texto }); tras = false; return; }
    var p0 = t.partes[0];
    if (inicio2 && p0 && p0.t === 'lit' && !p0.q && /^[A-Za-z_][A-Za-z0-9_]*=/.test(p0.s)) { res.push({ tipo: 'argumento', texto: texto }); return; }
    if (inicio2) { res.push({ tipo: 'nombre', texto: texto }); inicio2 = false; return; }
    res.push({ tipo: p0 && p0.t === 'lit' && !p0.q && p0.s[0] === '-' && p0.s.length > 1 ? 'opcion' : 'argumento', texto: texto });
  });
  return res;
}

function expandir(patron, sesion, opciones_) {
  opciones_ = opciones_ || {};
  var S = sesion._S, ps = !!(opciones_.powershell || opciones_.ci);
  var guardado = S.ps;
  S.ps = ps;
  try {
    patron = String(patron);
    var chars = charsDe(patron, true);
    if (!tieneComodin(chars)) { var n = hijo(buscar(S, S.cwd), patron, ps); return n ? [n.n] : []; }
    return globar(S, chars, { ci: ps, ocultos: !!opciones_.ocultos || (ps && !S.ocultosPunto), barra: ps });
  } finally { S.ps = guardado; }
}


/* ====================================================================
   14. Widget accesible
   ==================================================================== */
var CSS_T = [
  '.cliT-caja{box-sizing:border-box;width:100%;max-width:100%;background:#0e1422;color:#e5eaf6;border:1px solid var(--line,#2b3651);border-radius:10px;padding:.6rem .7rem;font-family:var(--f-mono,ui-monospace,Consolas,monospace);font-size:.86rem;line-height:1.45;cursor:text}',
  '.cliT-caja *{box-sizing:border-box}',
  '.cliT-barra{display:flex;justify-content:space-between;align-items:center;gap:.5rem;margin:-.1rem 0 .4rem;font-size:.72rem;color:#9ba6c3}',
  '.cliT-barra button{font:inherit;color:#9ba6c3;background:transparent;border:1px solid #2b3651;border-radius:6px;padding:.1rem .5rem;cursor:pointer}',
  '.cliT-barra button:hover,.cliT-barra button:focus-visible{color:#e5eaf6;border-color:#8aa4ff;outline:none}',
  '.cliT-salida{max-height:22rem;min-height:3.5rem;overflow:auto;white-space:pre;tab-size:8;overscroll-behavior:contain;margin:0 0 .25rem}',
  '.cliT-salida:focus-visible{outline:2px solid #8aa4ff;outline-offset:2px}',
  '.cliT-linea{display:block}',
  '.cliT-prompt{color:#9ba6c3;white-space:pre}',
  '.cliT-cmd{color:#8aa4ff}',
  '.cliT-out{color:#e5eaf6}',
  '.cliT-err{color:#ff8166}',
  '.cliT-nota{color:#9ba6c3}',
  '.cliT-fila{display:flex;align-items:center;min-width:0}',
  '.cliT-fila .cliT-prompt{flex:none}',
  '.cliT-entrada{flex:1 1 auto;min-width:0;width:100%;background:transparent;border:0;outline:0;color:#8aa4ff;font:inherit;padding:0;margin:0;caret-color:#8aa4ff}',
  '.cliT-caja:focus-within{border-color:#8aa4ff}'
].join('\n');

function montar(elemento, opciones_) {
  if (typeof document === 'undefined') throw new Error('cliTerminal.montar necesita un navegador');
  opciones_ = opciones_ || {};
  if (!document.getElementById('cliT-estilos')) {
    var st = document.createElement('style'); st.id = 'cliT-estilos'; st.textContent = CSS_T; document.head.appendChild(st);
  }
  var sesion = opciones_.sesion || crearSesion({ shell: opciones_.shell, cwd: opciones_.cwd, ocultosPS: opciones_.ocultosPS });
  var S = sesion._S;
  elemento.textContent = '';
  var caja = document.createElement('div'); caja.className = 'cliT-caja';
  var barra = document.createElement('div'); barra.className = 'cliT-barra';
  var rot = document.createElement('span'); rot.textContent = S.ps ? 'Terminal simulada · PowerShell' : 'Terminal simulada · Bash';
  var bReiniciar = document.createElement('button'); bReiniciar.type = 'button'; bReiniciar.textContent = 'Reiniciar carpeta';
  bReiniciar.setAttribute('aria-label', 'Reiniciar la terminal y la carpeta de práctica');
  barra.appendChild(rot); barra.appendChild(bReiniciar);
  var salida = document.createElement('div'); salida.className = 'cliT-salida'; salida.setAttribute('role', 'log'); salida.setAttribute('aria-live', 'polite');
  salida.setAttribute('aria-label', 'Salida de la terminal'); salida.tabIndex = 0;
  var fila = document.createElement('div'); fila.className = 'cliT-fila';
  var prompt = document.createElement('span'); prompt.className = 'cliT-prompt';
  var entrada = document.createElement('input'); entrada.type = 'text'; entrada.className = 'cliT-entrada';
  entrada.setAttribute('aria-label', 'Escribe un comando y pulsa Enter'); entrada.setAttribute('autocomplete', 'off');
  entrada.setAttribute('autocapitalize', 'off'); entrada.setAttribute('autocorrect', 'off'); entrada.setAttribute('spellcheck', 'false');
  fila.appendChild(prompt); fila.appendChild(entrada);
  caja.appendChild(barra); caja.appendChild(salida); caja.appendChild(fila);
  elemento.appendChild(caja);

  var hist = [], pos = 0, borrador = '';
  function actualizarPrompt() { prompt.textContent = sesion.prompt(); }
  function agregar(clase, texto) {
    var s = document.createElement('span'); s.className = clase; s.textContent = texto; salida.appendChild(s); return s;
  }
  function podar() { while (salida.childNodes.length > 800) salida.removeChild(salida.firstChild); }
  function bajar() { salida.scrollTop = salida.scrollHeight; }
  function nota(t) { agregar('cliT-nota', t + '\n'); bajar(); }
  function mostrarEntrada(linea, promptTxt) {
    var l = document.createElement('span'); l.className = 'cliT-linea';
    var p = document.createElement('span'); p.className = 'cliT-prompt'; p.textContent = promptTxt;
    var c = document.createElement('span'); c.className = 'cliT-cmd'; c.textContent = linea;
    l.appendChild(p); l.appendChild(c); l.appendChild(document.createTextNode('\n')); salida.appendChild(l);
  }
  function ejecutar(linea) {
    var p = sesion.prompt();
    mostrarEntrada(linea, p);
    var r;
    try { r = sesion.ejecutar(linea); }
    catch (e) { r = { partes: [{ c: 'err', t: 'Error interno de la terminal simulada: ' + (e && e.message) + '\n' }], codigo: 1, salida: '', error: '', etapas: [], cwd: sesion.cwd(), limpiar: false }; }
    if (r.limpiar) salida.textContent = '';
    r.partes.forEach(function (x) { if (x.t !== '') agregar(x.c === 'err' ? 'cliT-err' : 'cliT-out', x.t); });
    if (/\S/.test(linea)) { if (hist[hist.length - 1] !== linea) hist.push(linea); }
    pos = hist.length; borrador = '';
    podar(); actualizarPrompt(); bajar();
    if (typeof opciones_.alEjecutar === 'function') { try { opciones_.alEjecutar(linea, r); } catch (e2) { if (window.console) console.error(e2); } }
    return r;
  }
  entrada.addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter') { ev.preventDefault(); var l = entrada.value; entrada.value = ''; ejecutar(l); }
    else if (ev.key === 'ArrowUp') { ev.preventDefault(); if (pos > 0) { if (pos === hist.length) borrador = entrada.value; pos--; entrada.value = hist[pos]; } }
    else if (ev.key === 'ArrowDown') { ev.preventDefault(); if (pos < hist.length) { pos++; entrada.value = pos === hist.length ? borrador : hist[pos]; } }
    else if (ev.key === 'Tab' && !ev.shiftKey) {
      ev.preventDefault();
      var r = sesion.completar(entrada.value);
      if (r.linea !== entrada.value) entrada.value = r.linea;
      else if (r.opciones.length > 1) { mostrarEntrada(entrada.value, sesion.prompt()); agregar('cliT-out', r.opciones.join('  ') + '\n'); bajar(); }
    }
    else if (ev.key === 'l' && ev.ctrlKey) { ev.preventDefault(); salida.textContent = ''; }
    else if (ev.key === 'c' && ev.ctrlKey && !window.getSelection().toString()) { ev.preventDefault(); mostrarEntrada(entrada.value + '^C', sesion.prompt()); entrada.value = ''; bajar(); }
  });
  caja.addEventListener('click', function (ev) { if (!window.getSelection().toString() && ev.target.tagName !== 'BUTTON') entrada.focus(); });
  bReiniciar.addEventListener('click', function () {
    sesion.reiniciar(); salida.textContent = ''; hist = []; pos = 0; actualizarPrompt();
    if (opciones_.bienvenida) nota(opciones_.bienvenida);
    entrada.focus();
    if (typeof opciones_.alReiniciar === 'function') opciones_.alReiniciar();
  });
  actualizarPrompt();
  if (opciones_.bienvenida) nota(opciones_.bienvenida);
  return {
    sesion: sesion, elemento: caja, entrada: entrada,
    ejecutar: function (linea) { return ejecutar(String(linea)); },
    escribir: function (linea) { entrada.value = String(linea); entrada.focus(); },
    enfocar: function () { entrada.focus(); },
    limpiar: function () { salida.textContent = ''; },
    nota: nota
  };
}

var API = {
  version: '1.0',
  crear: crearSesion,
  analizar: analizar,
  expandir: expandir,
  montar: montar
};
var raiz = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this);
raiz.cliTerminal = API;
})();

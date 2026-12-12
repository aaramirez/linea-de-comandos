---
titulo: "Ver archivos y buscar dentro de ellos"
curso: "Línea de comandos y PowerShell"
posicion: "Capítulo 04 de 14"
url: https://aaramirez.github.io/linea-de-comandos/04-ver-y-buscar.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Ver archivos y buscar dentro de ellos

*Un archivo de 1.200 líneas no se lee: se interroga. Este capítulo te enseña a mirar solo el principio o el final de un archivo, a seguir un registro mientras crece, a encontrar archivos por su nombre, su fecha o su tamaño, y a encontrar texto dentro de ellos con `grep` y `Select-String`, incluso con patrones (las expresiones regulares). Todo sobre `servidor.log`, el registro de un sitio web de ejemplo que está en tu carpeta `oficina`. Un simulador te deja probar patrones en vivo, y otro, las opciones de `grep` una por una.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/linea-de-comandos/04-ver-y-buscar.html.

El material de Computación está en proceso de curado: puede tener errores.

## Leer un archivo: `cat`, `less`, `head`, `tail` y `Get-Content`

Los programas que atienden a muchas personas, como un sitio web, anotan cada cosa que hacen en un archivo de texto que se llama **registro** (*log*). Cada visita agrega una línea. En tu carpeta `oficina` hay uno: `servidor.log`, con 1.200 líneas de un solo día del sitio de ejemplo.

> **Imagínalo así.** Un registro es como el **cuaderno de visitas** de la recepción de un edificio. Nadie lo lee entero: lo normal es abrir la primera página para ver cómo se anota (**el principio**), abrir la última para ver quién llegó hace un momento (**el final**), o pasar las hojas de a poco (**hojear**). Y si buscas a una persona, no lees todo el cuaderno: buscas su nombre. Eso hacen los comandos de este capítulo.

```
# Windows
Get-Content LEEME.txt -Encoding UTF8
Get-Content servidor.log -TotalCount 3
Get-Content servidor.log -Tail 3
more servidor.log

# macOS y Linux
cat LEEME.txt
head -n 3 servidor.log
tail -n 3 servidor.log
less servidor.log
```

- **`cat`** (de *concatenate*, «encadenar») muestra un archivo entero. En PowerShell, `Get-Content` («obtener contenido») hace lo mismo, y `cat` también funciona porque es un **alias** (un nombre alternativo para el mismo comando). `cat` y `Get-Content` sirven para archivos **cortos**: con `servidor.log` verías pasar 1.200 líneas en un instante.
- **`-Encoding UTF8`** (en el primer comando de Windows) le dice a PowerShell cómo están guardadas las letras. UTF-8 (*Unicode Transformation Format*) es la forma más común de guardar texto con tildes. Windows PowerShell 5.1 (la versión que trae Windows 10) lee por omisión con la codificación local de Windows y deforma las tildes: sin la opción, `LEEME.txt` mostraría «prÃ¡ctica» en vez de «práctica». PowerShell 7, que presentó el primer capítulo, ya lee UTF-8 sin pedirlo, pero acepta la opción. Con `servidor.log` no hace falta: no tiene tildes.
- **`head`** («cabeza») muestra el **principio**. **`-n 3`** (*number*) pide tres líneas; sin él, son diez. En PowerShell se pide con `-TotalCount 3` («cantidad total»).
- **`tail`** («cola») muestra el **final**: `-n 3` son las tres últimas. En PowerShell, `-Tail 3`.
- **`less`** («menos») abre el archivo en una **vista que puedes recorrer**: espacio avanza una pantalla, `b` retrocede, las flechas mueven línea por línea, `/404` busca el texto «404» (y `n` salta a la siguiente coincidencia), `G` va al final, `g` al principio y **`q` sale**. Es la forma de leer archivos grandes con comodidad. Windows trae `more`, más simple: espacio avanza y `q` sale. Git Bash (un Bash para Windows que se instala junto con Git) y WSL (*Windows Subsystem for Linux*, la forma de tener Bash dentro de Windows) traen `less`.

*Diagrama: **Qué parte del archivo ves.** Cuatro comandos sobre el mismo archivo de 1.200 líneas: `cat` lo muestra todo; `head` solo el principio; `tail` solo el final; `less` una pantalla a la vez, en la parte que tú elijas. En cada fila, arriba el comando de Bash y abajo el de PowerShell.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/04-ver-y-buscar.html#04-diagrama-1))

Mira la primera línea del registro:

```
198.51.100.35 - - [30/Nov/2026:08:00:32 -0500] "GET /producto/SKU-00088 HTTP/1.1" 200 1464 "-" "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
```

Las peticiones viajan por HTTP (*Hypertext Transfer Protocol*, el idioma de la web). Cada línea sigue el mismo formato, llamado «combinado» (lo usan servidores web, los programas que atienden páginas, como Apache y nginx). Se lee de izquierda a derecha: la **dirección IP** (*Internet Protocol*, el número que identifica a un equipo en la red) de quien visita (`198.51.100.35`), dos guiones que casi nunca se usan, la **fecha y hora** entre corchetes, la **petición** entre comillas (el método `GET`, «dame», la página `/producto/SKU-00088`, donde SKU, *stock keeping unit*, es el código de un producto), el **código de respuesta** (`200`, que significa «todo bien»), los **bytes** que se enviaron (`1464`), de qué página venía (un guion, si no se sabe) y el **navegador**. Los códigos que más verás: `200` bien, `302` «te redirijo a otra página», `404` «esa página no existe» y `500` «el servidor falló». Los registros de otros programas se ven distintos, pero casi siempre es **una línea por suceso**.

## Seguir un registro mientras crece: `tail -f` y `Get-Content -Wait`

Un registro no es un archivo quieto: el servidor sigue agregándole líneas. A veces no quieres leer lo que pasó, sino **ver lo que está pasando**, por ejemplo mientras publicas una página y quieres saber si alguien recibe un error. Para eso `tail` y `Get-Content` tienen un modo «en vivo»:

```
# Windows
Get-Content servidor.log -Tail 5 -Wait

# macOS y Linux
tail -n 5 -f servidor.log
```

**`-f`** viene de *follow* («seguir») y **`-Wait`** significa «esperar»: el comando muestra las cinco últimas líneas y **no termina**: se queda esperando y copia en tu pantalla cada línea nueva apenas se escribe. Para salir se pulsa **Ctrl+C**.

*Diagrama: **Seguir un registro.** El servidor web agrega una línea al final de `servidor.log` por cada visita. `tail -f` (o `Get-Content -Wait`) se queda abierto sobre el archivo y copia a tu pantalla cada línea nueva. Se detiene con Ctrl+C.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/04-ver-y-buscar.html#04-diagrama-2))

> **Imagínalo así.** Es como la diferencia entre **leer el acta de una reunión** y **escuchar la reunión en vivo**: con `cat` o `less` lees lo que ya pasó; con `tail -f` te quedas en la sala y oyes lo que se dice ahora.

Los servidores reales rotan los registros: cada cierto tiempo guardan el archivo con otro nombre (`servidor.log.1`) y empiezan uno nuevo. `tail -F` (con F mayúscula) lo sigue a través de esa rotación; el `-f` común se queda mirando el archivo viejo. En sistemas con **systemd** (el sistema que arranca y vigila los servicios en casi todas las distribuciones de Linux) existe también `journalctl -f` para seguir el registro central del sistema. Cómo se usan los registros para vigilar un servicio completo está en [DevOps](https://aaramirez.github.io/devops/09-observabilidad.html).

Para verlo funcionar, esta práctica usa dos terminales a la vez:

### Práctica (en la terminal): Sigue un registro que crece, con dos terminales (opcional)

Esta práctica usa un archivo de juguete, `prueba.log`, en `oficina`, que tú creas y tú borras. Abre **dos** terminales en la carpeta `oficina`. En la primera, se crea el archivo y se queda esperando. En macOS y Linux, `>` manda lo que escribe `echo` a un archivo (lo crea, o lo reemplaza si ya existía); en PowerShell lo hace `Set-Content`. Es la **redirección**, tema del capítulo de [tuberías y redirección](https://aaramirez.github.io/linea-de-comandos/05-tuberias-y-redireccion.html):

```
# Windows
Set-Content prueba.log "inicio"
Get-Content prueba.log -Tail 3 -Wait

# macOS y Linux
echo "inicio" > prueba.log
tail -n 3 -f prueba.log
```

En la segunda, agrega líneas, una por una (`>>` en macOS y Linux y `Add-Content` en PowerShell agregan al final **sin borrar** lo anterior):

```
# Windows
Add-Content prueba.log "llego una visita"
Add-Content prueba.log "llego otra visita"

# macOS y Linux
echo "llego una visita" >> prueba.log
echo "llego otra visita" >> prueba.log
```

Cuando termines, pulsa **Ctrl+C** en la primera terminal y borra el archivo de juguete:

```
# Windows
Remove-Item prueba.log

# macOS y Linux
rm prueba.log
```

**Qué observar:** que cada línea que agregaste desde la segunda terminal aparece en la primera, sin que hagas nada, y que el comando no termina solo: sigue esperando hasta que lo detienes. Así se mira, en vivo, el registro de un servidor.

## Encontrar archivos por nombre, fecha y tamaño: `find` y `Get-ChildItem -Recurse`

Antes de buscar **dentro** de los archivos, a veces hay que encontrar **cuáles** son. La forma de preguntar es acotar: dónde buscar y qué criterios debe cumplir un archivo.

```
# Windows
Get-ChildItem -Recurse -Filter *.csv
Get-ChildItem -Recurse -File | Where-Object Name -like '*.txt'
Get-ChildItem -Recurse -File | Where-Object Length -gt 100KB
Get-ChildItem -Recurse -File | Where-Object LastWriteTime -gt (Get-Date).AddDays(-7)

# macOS y Linux
find . -name "*.csv"
find . -iname "*.txt"
find . -type f -size +100k
find . -type f -mtime -7
```

**Palabra por palabra, en PowerShell.** No hace falta dominarlo ahora; es para que la línea no sea un jeroglífico. Se retoma en los capítulos de [tuberías y redirección](https://aaramirez.github.io/linea-de-comandos/05-tuberias-y-redireccion.html) y de [PowerShell y los objetos](https://aaramirez.github.io/linea-de-comandos/06-powershell-y-los-objetos.html).

- **`|`** (la barra vertical; en inglés *pipe*, «tubería») toma lo que produjo el comando de su izquierda y se lo pasa al de su derecha. Aquí, `Get-ChildItem` lista los archivos y el comando siguiente filtra esa lista.
- **`Where-Object`** («dónde el objeto») se queda solo con los elementos que cumplen una condición. Cada archivo es un *objeto* con propiedades como `Name` (nombre), `Length` (tamaño en bytes) y `LastWriteTime` (fecha de la última modificación).
- **`-like`** («se parece a») compara un texto con un patrón con comodines: `Name -like '*.txt'` es «el nombre termina en `.txt`».
- **`-gt`** (*greater than*, «mayor que») compara cantidades: `Length -gt 100KB` es «tamaño mayor que 100 KB». Su pareja es `-lt` (*less than*, «menor que»).
- **`100KB`**: PowerShell entiende `KB`, `MB` y `GB` como cifras, con 1 KB = 1.024 bytes; `100KB` vale 102.400.
- **`(Get-Date).AddDays(-7)`**: `Get-Date` da la fecha y hora de ahora; los paréntesis hacen que se calcule primero, y `.AddDays(-7)` le resta siete días. Es «hace una semana».
- **`.Count`** («cuenta») da cuántos elementos tiene un resultado: `(…).Count` lo usarás más abajo para contar coincidencias.

Todos parten desde la carpeta donde estás. En `find`, el primer argumento es **dónde buscar** (`.` es «aquí», y `find` entra en todas las subcarpetas), y lo que sigue son **criterios** que el archivo debe cumplir a la vez:

| Criterio | `find` | PowerShell |
|---|---|---|
| Por nombre | `-name "*.csv"` (distingue mayúsculas); `-iname` (no las distingue) | `-Filter *.csv`, o `Where-Object Name -like '*.csv'` |
| Solo archivos o solo carpetas | `-type f` o `-type d` | `-File` o `-Directory` |
| Por tamaño | `-size +100k` (más de 100 KB); `-size -1024k` (menos de 1024 KB, o sea, menos de 1 MB) | `Where-Object Length -gt 100KB` |
| Por fecha de modificación | `-mtime -7` (hace menos de 7 días); `-mtime +30` (hace más de 30) | `Where-Object LastWriteTime -gt (Get-Date).AddDays(-7)` |
| Por minutos | `-mmin -60` (en la última hora) | `(Get-Date).AddMinutes(-60)` |

Cuatro detalles que evitan confusión:

- **Las comillas en `-name "*.csv"` son obligatorias.** Si escribes `-name *.csv` sin ellas, el shell **expande el comodín antes** de que `find` lo vea (lo que viste en el capítulo anterior): si hay un `.csv` en la carpeta, `find` recibe su nombre en lugar del patrón y busca otra cosa. Las comillas hacen que el asterisco llegue intacto a `find`.
- **`find` redondea los tamaños hacia arriba**, a unidades enteras. Por eso `-size -1M` **no** significa «menos de 1 MB»: significa «menos de una unidad de megabyte después de redondear hacia arriba», es decir, 0 unidades, y solo encuentra archivos **vacíos** (en `oficina` no devuelve nada). Para «menos de 1 MB» se pide `-size -1024k`: 1.024 KB son 1 MB, contados en una unidad más fina.
- **`-mtime -7` cuenta en días completos de 24 horas.** `-mtime -7` es «modificado hace menos de 7 días»; `-mtime +7`, «hace más de 7 días»; `-mtime 7`, «hace exactamente 7 días». Los criterios se suman: `find . -name "*.csv" -mtime -7` es «archivos CSV (*comma-separated values*, «valores separados por comas»: tablas escritas como texto) de la última semana».
- **En PowerShell, `-Filter` es más rápido que `Where-Object`** porque el sistema de archivos hace el filtro; pero solo entiende comodines simples. `Where-Object` filtra por cualquier propiedad (tamaño, fecha, nombre) porque cada archivo es un **objeto** con propiedades; eso es el tema del capítulo de [PowerShell y los objetos](https://aaramirez.github.io/linea-de-comandos/06-powershell-y-los-objetos.html).

Con tu carpeta `oficina` (después de mover los CSV en el capítulo anterior), `find . -name "*.csv"` responde con cuatro archivos, en cualquier orden:

```
./ventas/ventas-2026-09.csv
./ventas/ventas-2026-10.csv
./ventas/ventas-2026-11.csv
./respaldo/ventas-2026-08.csv
```

Y `find . -type f -size +100k` responde con uno: `./servidor.log` (pesa unos 160 KB). La figura muestra la lógica completa: de los 18 archivos de `oficina` y sus subcarpetas, cada criterio deja pasar un grupo, y varios criterios juntos dejan solo los que cumplen todos.

*Diagrama: **Acotar dónde buscar.** Los 18 archivos de `oficina/` pasan por tres filtros: por nombre (`*.csv`) quedan 4; por tamaño (más de 100 KB) queda 1; por fecha (últimos 7 días, contados desde el 01-12-2026) quedan 4. Con varios criterios a la vez, quedan solo los que cumplen todos: `*.csv` y de la última semana deja únicamente `ventas-2026-11.csv`.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/04-ver-y-buscar.html#04-diagrama-3))

Una precaución: `find` también puede **actuar** sobre lo que encuentra: `find . -name "*.tmp" -delete` borra cada archivo hallado. Como en la terminal no hay papelera, **ensaya siempre sin `-delete`** y lee la lista antes de agregarlo: es la regla del capítulo anterior aplicada a la búsqueda.

### Práctica (en la terminal): Encuentra los archivos de `oficina/` modificados en los últimos 7 días

Los archivos de `oficina` traen fechas de noviembre de 2026, así que, si hoy es otro día, ninguno es «reciente». Para que la búsqueda tenga algo que encontrar, primero creas un archivo desechable, `reciente.txt`, que nace con la fecha de ahora, y al final lo borras. Trabajas dentro de `oficina`.

```
# Windows
New-Item -ItemType File reciente.txt
Get-ChildItem -Recurse -File | Where-Object LastWriteTime -gt (Get-Date).AddDays(-7)
Remove-Item reciente.txt

# macOS y Linux
touch reciente.txt
find . -type f -mtime -7
rm reciente.txt
```

**Qué observar:** que la misma pregunta se escribe distinto en cada sistema, pero la respuesta es la misma: aparece `reciente.txt` (y cualquier archivo que hayas creado tú en los últimos días, como los de las prácticas del capítulo anterior). Los demás conservan sus fechas de noviembre. Sin el primer comando, la búsqueda habría respondido con una lista vacía, y esa respuesta también es válida: «no hay ninguno» es una respuesta, no un error. En la terminal simulada, donde «hoy» es el 01-12-2026, aparecen cuatro archivos desde el principio.

## Encontrar texto: `grep`, `Select-String` y `findstr`

Ya sabes cuál es el archivo. Ahora, ¿qué dice? Imagina que el equipo del sitio te pregunta: «¿cuántas visitas terminaron en el error 404, página no encontrada?». No vas a leer 1.200 líneas. Le pides al computador que **filtre** las que contienen «404».

```
# Windows
Select-String ' 404 ' servidor.log
(Select-String ' 404 ' servidor.log).Count

# macOS y Linux
grep ' 404 ' servidor.log
grep -c ' 404 ' servidor.log
```

- **`grep`** busca texto dentro de archivos y muestra las **líneas** que lo contienen. Su nombre viene de un comando de un editor antiguo (`g/re/p`: *global / regular expression / print*, «buscar globalmente la expresión regular e imprimir»). Se escribe así: `grep` + el **patrón** (*pattern*, lo que buscas) entre comillas simples + el archivo. Las comillas simples evitan que el shell reinterprete caracteres especiales; úsalas siempre.
- **`Select-String`** («seleccionar cadena») es el equivalente de PowerShell. Devuelve objetos con la línea, el número de línea y el archivo, y por eso `(…).Count` cuenta cuántas coincidencias hubo.
- **`findstr`** es el primo antiguo de `cmd`: lo verás en guías viejas de Windows. Tiene una trampa: `findstr " 404 "` (con espacios, entre comillas) **busca las palabras sueltas** como alternativas y por eso da 63 líneas, no 54. Para buscar un texto con espacios hay que escribir `findstr /C:" 404 " servidor.log`.

¿Por qué ` 404 ` lleva un espacio antes y otro después? Porque el número 404 puede aparecer en otros sitios de la línea (en una cantidad de bytes, por ejemplo). Los espacios lo aíslan: es el campo del código de respuesta. Sin los espacios hay 63 coincidencias; con ellos, las 54 correctas. Elegir un patrón ni demasiado ancho ni demasiado estrecho es la mitad del oficio.

*Diagrama: **Una línea del registro y cómo la filtra `grep`.** Arriba, los campos de una línea: la dirección, la fecha, la petición, el código (`404`), los bytes y el navegador. Abajo, `grep ' 404 '` lee las 1.200 líneas de `servidor.log` una por una y deja pasar solo las 54 que contienen ese texto. Las otras 1.146 se descartan y el archivo no cambia.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/04-ver-y-buscar.html#04-diagrama-4))

Las **opciones** más útiles de `grep`, con su equivalente en PowerShell y en `findstr`:

| Qué quieres | `grep` | `Select-String` | `findstr` |  |
|---|---|---|---|---|
| Ignorar mayúsculas | `-i` | ya lo hace por omisión (`-CaseSensitive` las distingue) | `/I` |  |
| Las líneas que **no** coinciden | `-v` | `-NotMatch` | `/V` |  |
| Contar las líneas | `-c` | `(…).Count` | `… \ | find /c /v ""` |
| Mostrar el número de línea | `-n` | ya sale en la salida (`archivo:25:texto`) | `/N` |  |
| Buscar en subcarpetas | `-r` | `Get-ChildItem -Recurse \ | Select-String …` | `/S` |
| Solo los nombres de archivo | `-l` | `-List` (una línea por archivo; ver abajo) | `/M` |  |
| Palabra completa | `-w` | `\b404\b` (expresión regular) | `/R` y `\<404\>` |  |
| Texto literal, sin patrones | `-F` | `-SimpleMatch` | `/C:` |  |
| Líneas de contexto | `-C 2` (o `-A`, `-B`) | `-Context 2,2` | no tiene |  |

Hay una diferencia que sorprende y que conviene recordar: **`grep` distingue mayúsculas y `Select-String` no.** `grep 'iphone' servidor.log` da 0 líneas, porque el registro dice `iPhone`; `grep -i 'iphone' servidor.log` da 305. En PowerShell, `Select-String 'iphone' servidor.log` ya da 305.

Otro detalle que verás en el capítulo siguiente: `grep` termina con un **código de salida** (*exit status*: el número que todo comando deja al terminar, y que otros programas pueden leer): 0 si encontró algo, 1 si no encontró nada y 2 si hubo un error (por ejemplo, un archivo que no existe). Por eso `grep` sirve para tomar decisiones en un **script** (un archivo con una lista de comandos que se ejecutan de corrido).

Para buscar en **todos** los archivos de una carpeta, como en «¿en qué documentos se menciona `/promo-navidad`?»:

```
# Windows
Get-ChildItem -Recurse -File | Select-String 'promo-navidad' -List | ForEach-Object Path

# macOS y Linux
grep -rl 'promo-navidad' .
```

`-r` es recursivo (entra en las subcarpetas) y `-l` muestra solo los nombres de los archivos que coinciden. En PowerShell, `-List` pide **una sola coincidencia por archivo** y muestra esa línea (con el nombre del archivo delante), no solo el nombre; por eso se agrega `| ForEach-Object Path` (la tubería otra vez: `ForEach-Object` repite algo con cada resultado y `Path` es la propiedad con la ruta del archivo), que deja solo las rutas. La respuesta son dos: `acta reunion 10-nov.TXT` y `servidor.log`. El laboratorio de más abajo te deja probar cada opción sobre el mismo archivo y ver su efecto.

> **Laboratorio interactivo: Las opciones de `grep` (`-i`, `-v`, `-c`, `-n`, `-r`) aplicadas al mismo archivo, una por una**
>
> Marca opciones de `grep` y escribe un patrón: la terminal simulada ejecuta la orden sobre `servidor.log` y te muestra qué líneas devuelve, cuántas son y dónde caen dentro del archivo. Prueba los ejemplos para ver el efecto de cada opción: `iphone` con y sin `-i`, `404` con y sin `-w`, `-v` para quedarte con lo que no coincide y `-r` para buscar en toda la carpeta.
>
> Todo es simulado sobre el `servidor.log` de `oficina`. Los espacios del patrón cuentan (` 404 ` lleva uno a cada lado). Cuidado con `-w`: pide que la coincidencia sea una palabra completa, y un patrón que empieza o termina en espacio no siempre la cumple. Para buscar en toda la carpeta hace falta `-r`: sin él, `grep` responde que es un directorio.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/04-ver-y-buscar.html#04-lab-2

### Práctica (en la terminal): Busca en el registro las peticiones que terminaron en error 404

Solo lees: `servidor.log` no cambia. Trabajas dentro de `oficina`.

```
# Windows
(Select-String ' 404 ' servidor.log).Count
Select-String ' 404 ' servidor.log
(Select-String 404 servidor.log).Count

# macOS y Linux
grep -c ' 404 ' servidor.log
grep ' 404 ' servidor.log
grep -c 404 servidor.log
```

**Qué observar:** el primer comando responde `54`: esas son las peticiones de páginas que no existen. El segundo las lista; mira la parte entre comillas de cada línea, `"GET …"`: pedían siempre unas pocas páginas, entre ellas `/promo-navidad` (16 veces), `/favicon.ico` (14) y `/wp-login.php` (6). El tercero, sin los espacios, responde `63`: un patrón más ancho coincide con más cosas de las que querías. Contar cuántas veces aparece cada ruta es un trabajo de tuberías, que verás en los capítulos de [tuberías y redirección](https://aaramirez.github.io/linea-de-comandos/05-tuberias-y-redireccion.html) y de [procesar texto](https://aaramirez.github.io/linea-de-comandos/07-procesar-texto.html).

## Expresiones regulares para el trabajo diario: clases, repeticiones, anclas y grupos

A veces lo que buscas no es un texto fijo sino una **forma**: «una dirección que empiece con 198.51.100.1 y una cifra más», «una página de producto con su código de cinco cifras», «un 404 o un 500». Para describir formas existe un pequeño lenguaje: las **expresiones regulares** (*regular expressions*, abreviado *regex*). Es el mismo `grep` de antes, pero con un patrón que usa símbolos con significado especial.

> **Imagínalo así.** Piensa en un **formulario con casillas**: «tres letras, un guion, cinco cifras». No dice qué letras ni qué cifras, solo la forma. Un comodín de carpeta (`*.csv`) ya era una forma sencilla; una expresión regular es un formulario con muchas más reglas, y se aplica al **contenido** de las líneas en vez de a los nombres de archivo.

Las piezas se agrupan en cuatro familias:

- **Un carácter.** El texto normal se busca tal cual (`SKU` encuentra el texto SKU). `.` (el punto) es **cualquier** carácter. Entre corchetes se lista lo que vale en esa posición: `[abc]` es una `a`, una `b` o una `c`; `[0-9]` es una cifra; `[^0-9]` es cualquier cosa **menos** una cifra. Para buscar un punto de verdad, se escapa con barra invertida: `\.`.
- **Cuántas veces.** Después de una pieza van los **cuantificadores** (*quantifiers*): `*` cero o más, `+` una o más, `?` cero o una, `{5}` exactamente cinco, `{2,4}` de dos a cuatro. `[0-9]{5}` son cinco cifras seguidas.
- **Dónde.** Las **anclas** (*anchors*): `^` es el principio de la línea y `$` el final. `^198` encuentra las líneas que **empiezan** con 198.
- **Agrupar.** Los paréntesis forman un **grupo** (*group*) y la barra `|` es «o»: `(404|500)` es «404 o 500»; `(GET|POST)` es «una de las dos palabras».

*Diagrama: **Una expresión regular, pieza por pieza.** El ejemplo `^198\.51\.100\.1[0-9] ` se lee: principio de línea, el texto 198, un punto de verdad, 51, un punto, 100, un punto, un 1 y una cifra cualquiera, y un espacio. Abajo, las cuatro familias de piezas con sus símbolos.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/04-ver-y-buscar.html#04-diagrama-5))

Cuatro ejemplos sobre `servidor.log`, con lo que responde cada uno:

```
# Windows
(Select-String -Pattern ' (404|500) ' -Path servidor.log).Count
(Select-String -Pattern '^198\.51\.100\.1\d ' -Path servidor.log).Count
(Select-String -Pattern '"GET /producto/SKU-\d{5} ' -Path servidor.log).Count
(Select-String -Pattern '"(GET|POST) /pagar' -Path servidor.log).Count

# macOS y Linux
grep -cE ' (404|500) ' servidor.log
grep -cE '^198\.51\.100\.1[0-9] ' servidor.log
grep -cE '"GET /producto/SKU-[0-9]{5} ' servidor.log
grep -cE '"(GET|POST) /pagar' servidor.log
```

Responden 64 (errores 404 y 500: 54 más 10), 297 (visitas de las direcciones `.10` a `.19`), 634 (consultas de productos) y 55 (peticiones a `/pagar`). Fíjate en las diferencias entre los dos sistemas:

- **`grep -E`** activa las expresiones regulares «extendidas» (*extended*, la `E`); sin `-E`, las piezas `+ ? | ( ) { }` hay que escribirlas con barra invertida (`\|`), lo cual es una fuente de errores. Con `-E` se escriben como se ven.
- En **PowerShell**, `Select-String` usa expresiones regulares de .NET (la plataforma de programación de Microsoft sobre la que está construido PowerShell): las entiende siempre, y trae atajos: `\d` es una cifra, `\s` un espacio, `\w` una letra, una cifra o un guion bajo, `\b` el borde de una palabra. `grep -E` **no tiene `\d`** (usa `[0-9]`, o la clase `[[:digit:]]`); y macOS y Linux no siempre coinciden en los atajos.
- **Un asterisco aquí no es el de los comodines.** En `*.csv`, `*` significa «cualquier cosa». En una expresión regular, `*` significa «repite la pieza de antes»: `.*` es «cualquier cosa, cualquier cantidad de veces», y la versión de `*.csv` sería `.*\.csv$`. Es la confusión más común al empezar.

Un cuidado más: los cuantificadores son **voraces** (*greedy*): `.*` se queda con todo lo que puede. En la primera línea del registro, `"GET .*"` no se detiene en la comilla que cierra la petición: llega hasta la **última comilla de la línea** y devuelve `"GET /producto/SKU-00088 HTTP/1.1" 200 1464 "-" "Mozilla/5.0 (…)"`. Si algo sale más largo de lo esperado, suele ser eso. Se arregla diciendo qué caracteres valen: `"GET [^"]*"` es «`GET`, y luego todo lo que no sea una comilla», y se detiene en la primera.

La teoría de por qué estas expresiones son tan potentes y cuáles son sus límites (qué lenguajes describen y cuáles no) está en [Teoría de la computación](https://aaramirez.github.io/teoria-de-la-computacion/04-expresiones-regulares.html). Aquí solo hace falta la práctica.

> **Laboratorio interactivo: Probador de expresiones regulares: escribe un patrón y mira qué líneas del registro coinciden y qué parte de cada una**
>
> Escribe un patrón (o toca un ejemplo) y mira, de las 1.200 líneas de `servidor.log`, cuántas coinciden, cuáles y qué fragmento de cada una. A la derecha ves tu patrón partido en piezas, cada una con su significado. Cambia entre «grep -E» y «PowerShell» para ver qué sintaxis acepta cada uno.
>
> Los espacios cuentan: el patrón de arriba empieza y termina con un espacio (se ven como ␣ en las piezas). Este probador usa el motor de JavaScript, que para estos patrones se comporta como el de PowerShell (.NET). En modo «grep -E» rechaza lo que grep no entiende (`\d`, `(?:…)`) y traduce las clases `[[:digit:]]`. Una diferencia fina que no se ve aquí: ante una alternancia, grep elige la coincidencia más larga y JavaScript y .NET, la primera que cuadra.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/04-ver-y-buscar.html#04-lab-1

## Cuánto ocupa cada cosa: `du`, `df` y `Measure-Object`

La última pregunta del capítulo es de espacio: «¿por qué se llenó el disco?», «¿cuánto pesa esta carpeta?». Hay dos preguntas distintas: cuánto ocupan **las carpetas** y cuánto queda libre **en el disco**.

```
# Windows
(Get-ChildItem -Recurse -File | Measure-Object Length -Sum).Sum
Get-ChildItem -File | Sort-Object Length -Descending | Select-Object -First 3 Name, Length
Get-PSDrive C

# macOS y Linux
du -sh .
du -sh *
df -h .
```

- **`du`** viene de *disk usage* («uso de disco»). **`-s`** (*summarize*) da un solo total por argumento, y **`-h`** (*human-readable*) escribe los tamaños como `164K` o `3.2M` en lugar de números largos. `du -sh .` es el total de la carpeta actual; `du -sh *` da un total **por cada elemento** de la carpeta, y con eso se ve quién ocupa más. En `oficina`, `servidor.log` aparece con `164K`; los demás, con unos pocos KB (en Linux y macOS cada archivo pequeño ocupa un bloque de 4K, y las carpetas, más).
- **`df`** viene de *disk free* («disco libre») y muestra, por cada disco, cuánto tiene, cuánto está usado y cuánto queda libre. `df -h .` lo hace solo para el disco donde estás.
- **`Measure-Object`** («medir objeto») suma, cuenta y promedia propiedades. En `… | Measure-Object Length -Sum`, `Length` es el tamaño en bytes de cada archivo y `.Sum` es su total: en `oficina`, 178.308 bytes en 18 archivos, unos 174 KB. `Get-PSDrive C` muestra el uso del disco `C:` (las columnas `Used` y `Free`). La segunda línea del bloque ordena con una tubería: `Sort-Object Length -Descending` pone los archivos del más grande al más chico y `Select-Object -First 3 Name, Length` se queda con los tres primeros y con dos columnas.

Una sutileza: `du` mide cuánto **espacio de disco** ocupa cada cosa, y el disco reparte el espacio en bloques (de 4 KB, por ejemplo). Un archivo de 60 bytes ocupa un bloque entero; por eso `du` da un poco más que la suma de los tamaños que ves en `ls -l`, y los números varían de un sistema a otro. Para encontrar qué ocupa más, la diferencia no importa: el archivo grande sigue siendo el grande.

> **En la práctica.** En `oficina/`, el acta del 10 de noviembre dice que el enlace `/promo-navidad` «aún no existe». El registro del 30 de noviembre lo confirma: `grep -c 'promo-navidad' servidor.log` da 16 peticiones, todas con código 404. Con `grep -rl 'promo-navidad' .` se encuentran **los dos** archivos que lo mencionan: el acta, que explica por qué, y el registro, que mide cuánta gente lo pidió. Esa es la forma habitual de investigar con la terminal: una pista en un documento, una búsqueda que la cruza con los datos y un número que se puede comparar mañana.

## Lo que te llevas

**Para encontrar algo, primero se acota dónde (por nombre, fecha o tamaño) y después qué (por contenido).** Con `head`, `tail` y `less` miras solo la parte que necesitas; con `tail -f` sigues un registro que crece; con `find` (o `Get-ChildItem -Recurse`) encuentras archivos por nombre, fecha o tamaño; con `grep` (o `Select-String`) encuentras líneas por su contenido, con un texto fijo o con una expresión regular; y con `du`, `df` y `Measure-Object` mides cuánto ocupa todo. `grep` distingue mayúsculas, `Select-String` no, y un patrón puede ser demasiado ancho o demasiado estrecho: se comprueba contando.

Hasta aquí has visto comandos sueltos. El siguiente capítulo, [tuberías y redirección](https://aaramirez.github.io/linea-de-comandos/05-tuberias-y-redireccion.html), los conecta: la salida de uno se vuelve la entrada del siguiente, y así `grep` y `find` se combinan con todo lo demás.

## Pruébate

### Pruébate

- **¿Qué comando muestra solo las últimas cinco líneas de `servidor.log`?**
  Respuesta: `tail -n 5 servidor.log` en macOS y Linux; `Get-Content servidor.log -Tail 5` en PowerShell.
- **¿Para qué sirve `tail -f` y cómo se detiene?**
  Respuesta: Muestra el final de un archivo y se queda esperando: copia cada línea nueva a la pantalla apenas se escribe, ideal para vigilar un registro en vivo. Se detiene con Ctrl+C.
- **¿Por qué `find . -name "*.csv"` lleva comillas?**
  Respuesta: Para que el shell no expanda el asterisco antes de que `find` lo vea; con comillas, el patrón llega intacto y es `find` quien lo interpreta.
- **¿Por qué `grep -c ' 404 '` da 54 y `grep -c 404` da 63?**
  Respuesta: Porque sin los espacios el patrón también coincide con otros números que contienen 404 (en los bytes o en otras partes de la línea). Los espacios aíslan el campo del código de respuesta.
- **¿Qué diferencia hay entre `grep 'iphone'` y `Select-String 'iphone'` con el mismo archivo?**
  Respuesta: `grep` distingue mayúsculas y no encuentra «iPhone» (0 líneas); `Select-String` no las distingue por omisión y sí lo encuentra (305).
- **¿Qué significa `^198\.51\.100\.1[0-9] `?**
  Respuesta: Una línea que empieza (`^`) con 198, un punto de verdad (`\.`), 51, un punto, 100, un punto, un 1 y una cifra cualquiera (`[0-9]`), y luego un espacio.

## Para investigar

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Cómo se configura `logrotate` para que un registro rote cada semana y guarde cuatro copias comprimidas?
   Pista: busca «logrotate weekly rotate 4 compress».
2. ¿Por qué `[a-z]` puede coincidir con letras mayúsculas en algunos sistemas según el idioma configurado (*locale*), y qué clases de POSIX (*Portable Operating System Interface*, el estándar de Unix) como `[[:lower:]]` evitan el problema?
   Pista: busca «grep [a-z] locale collation».
3. ¿Qué es el «retroceso catastrófico» (*catastrophic backtracking*) de algunas expresiones regulares y por qué puede colgar un servidor?
   Pista: busca «ReDoS regular expression denial of service».
4. ¿Qué diferencia hay entre `grep`, `egrep`, `fgrep` y `ripgrep` (`rg`)?
   Pista: busca «ripgrep vs grep».
5. ¿Qué significan los códigos de respuesta 301, 403 y 503, y cómo buscarlos en un registro?
   Pista: busca «http status codes mozilla».

## Para saber más

### Para saber más

- [The Linux Command Line, de William Shotts](https://linuxcommand.org/tlcl.php) · los capítulos «Searching for Files» y «Regular Expressions» son la mejor introducción gratuita, en inglés
- [Página grep del manual de Linux](https://man7.org/linux/man-pages/man1/grep.1.html) · todas las opciones y la sintaxis de las expresiones regulares básicas y extendidas, en inglés
- [Página find del manual de Linux](https://man7.org/linux/man-pages/man1/find.1.html) · los criterios de find con su sintaxis exacta, en inglés
- [Select-String, en Microsoft Learn](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/select-string) · la búsqueda de texto de PowerShell, en inglés
- [Guía rápida de expresiones regulares de .NET, en Microsoft Learn](https://learn.microsoft.com/en-us/dotnet/standard/base-types/regular-expression-language-quick-reference) · la sintaxis que usa PowerShell, en inglés
- [Códigos de respuesta HTTP, en la documentación de Mozilla](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status) · qué significa cada número de la línea del registro, en inglés

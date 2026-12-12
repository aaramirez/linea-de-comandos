---
titulo: "Moverse por las carpetas: rutas absolutas y relativas"
curso: "Línea de comandos y PowerShell"
posicion: "Capítulo 02 de 14"
url: https://aaramirez.github.io/linea-de-comandos/02-moverse-por-las-carpetas.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Moverse por las carpetas: rutas absolutas y relativas

*En la terminal no hay ventana de carpetas que se abra con doble clic: todo ocurre en un lugar, la carpeta donde estás parado, y tú te mueves con palabras. Este capítulo enseña a leer el sistema de archivos como un árbol, a saber siempre dónde estás (`pwd`, `Get-Location`), a mirar alrededor (`ls`, `dir`, `Get-ChildItem`, con los archivos ocultos y los detalles), a moverte (`cd`, `.`, `..`, `~`), a escribir una ruta completa o corta, a no teclear de más con el tabulador y el historial, y a entrecomillar los nombres con espacios. Todo con la carpeta `oficina` que descargaste en el capítulo anterior.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/linea-de-comandos/02-moverse-por-las-carpetas.html.

El material de Computación está en proceso de curado: puede tener errores.

Este capítulo trabaja dentro de la carpeta `oficina` del capítulo anterior. Si todavía no la tienes, vuelve a la práctica de descarga de [Qué es la terminal](https://aaramirez.github.io/linea-de-comandos/01-que-es-la-terminal.html) y regresa aquí. Cada comando se prueba en tu carpeta, y la terminal simulada de los laboratorios usa una copia igual, de modo que nada puede romperse.

## El sistema de archivos como un árbol: la raíz, `C:\` y las unidades

Tu computador guarda millones de archivos, y para que no sean un montón revuelto los organiza en **carpetas** (*folders*, que en informática se llaman también **directorios**, *directories*). Una carpeta puede contener archivos y otras carpetas, y esas otras, más carpetas, y así hasta donde haga falta.

> **Imagínalo así.** Piensa en la dirección de una casa: **país, ciudad, barrio, calle, número**. Cada parte está contenida en la anterior, y la dirección completa dice, sin ambigüedad, cómo llegar. Una ruta de archivos es lo mismo: `documentos / plantillas / carta.txt` es «dentro de `documentos`, dentro de `plantillas`, el archivo `carta.txt`». Y como en las direcciones, dos casas pueden llamarse igual si están en calles distintas: dos archivos `notas.txt` no chocan si viven en carpetas distintas.

Dibujada, esa organización parece un **árbol invertido**: la **raíz** (*root*) arriba, las carpetas como ramas y los archivos como hojas. Todo archivo del sistema está en algún lugar de ese árbol, y no hay otro lugar.

Aquí hay una diferencia importante entre familias de sistemas:

- En **macOS y Linux** hay **un solo árbol** y una sola raíz, que se escribe `/`. Todo cuelga de ahí: tu carpeta personal en `/home/usuario` (Linux) o `/Users/usuario` (macOS), los programas en `/usr` y `/bin`, la configuración en `/etc`. Un disco externo o una memoria **USB** (*Universal Serial Bus*, la memoria que se conecta al puerto del computador) no tiene letra: se **monta** (*mount*) en alguna carpeta del mismo árbol, por ejemplo `/Volumes/MiDisco` en macOS.
- En **Windows** hay **un árbol por cada unidad**, y cada una tiene su letra: `C:\` (casi siempre el disco del sistema), `D:\` (otro disco, una memoria USB, una unidad de red). Tu carpeta personal está en `C:\Users\usuario`.

*Diagrama: **Una raíz frente a una raíz por unidad.** A la izquierda, el árbol de Linux y macOS: una sola raíz `/` de la que cuelgan `home` (con `usuario` y `oficina` adentro), `etc`, `usr` y `mnt`, y un disco extra (`usb`) montado dentro de `mnt`, en el mismo árbol (en macOS los discos se montan en `/Volumes`; en Linux, en `/mnt` o `/media`). A la derecha, Windows: una raíz por unidad, `C:\` (con `Users`, `usuario`, `Windows`) y `D:\` aparte. Debajo, el separador de cada mundo: `/` en el primero y `\` en el segundo.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/02-moverse-por-las-carpetas.html#02-diagrama-1))

Dos consecuencias prácticas. La primera: en Windows, para cambiar a otra unidad, la letra con dos puntos es parte de la ruta (`D:\`). La segunda: si usas WSL (el Linux dentro de Windows del capítulo anterior), tus unidades de Windows aparecen dentro del árbol de Linux como `/mnt/c` y `/mnt/d`. Cómo organiza un sistema operativo los archivos por dentro (inodos, enlaces, tipos de sistema de archivos) es tema de [Sistemas operativos](https://aaramirez.github.io/sistemas-operativos/11-sistemas-de-archivos.html); aquí solo hace falta el mapa.

Para que el curso tenga siempre el mismo mapa, la carpeta de práctica `oficina` cuelga de tu carpeta personal (`~`). Tiene esta forma:

*Diagrama: **El árbol de `oficina`.** La carpeta `oficina` contiene dos subcarpetas, `documentos` (con `plantillas` y `politicas` adentro, cada una con un archivo de texto) y `respaldo` (con un reporte de agosto), y archivos sueltos: las notas, las actas, los presupuestos, la cotización, las imágenes, el registro del servidor y los tres reportes de ventas. Un archivo, `.preferencias`, está dibujado con línea punteada: es un archivo oculto. Las carpetas tienen borde azul y los archivos fondo claro. Este es el árbol de todo el curso.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/02-moverse-por-las-carpetas.html#02-diagrama-2))

## Dónde estoy: `pwd` y `Get-Location`

Cuando abres una carpeta con el ratón, la ventana te muestra su nombre arriba. En la terminal ocurre lo mismo, pero no se ve a menos que lo preguntes: el shell siempre está **parado en una carpeta**, que se llama **directorio de trabajo actual** (*current working directory*). Todo lo que escribas se interpreta desde ahí.

> **Imagínalo así.** Piensa en el pin azul de «estás aquí» de un mapa de centro comercial. Cualquier indicación («la segunda puerta a la derecha») solo tiene sentido si sabes **dónde estás parado**. Antes de dar un paso, la primera pregunta de la terminal es siempre la misma: ¿dónde estoy?

```
# Windows
Get-Location

# macOS y Linux
pwd
```

`pwd` quiere decir *print working directory* («imprimir el directorio de trabajo») y `Get-Location` («obtener la ubicación»), lo mismo en el estilo de PowerShell. En PowerShell, `pwd` también funciona porque es un alias de `Get-Location`; en cmd se logra escribiendo `cd` sin nada más. La respuesta en el mundo simulado del curso es:

```
/home/usuario/oficina
```

en Linux y

```
Path
----
C:\Users\usuario\oficina
```

en PowerShell. (PowerShell responde con una pequeña tabla porque su resultado es un **objeto** con una propiedad `Path`; en el capítulo de [PowerShell y los objetos](https://aaramirez.github.io/linea-de-comandos/06-powershell-y-los-objetos.html) verás qué significa.) Además, **el prompt ya te lo dice**: `usuario@oficina-pc:~/oficina$` muestra `~/oficina` (en tu carpeta personal, la subcarpeta `oficina`), y `PS C:\Users\usuario\oficina>` muestra la ruta completa. Mirar el prompt antes de cada comando es la mejor costumbre para no borrar o mover cosas en el lugar equivocado.

## Mirar alrededor: `ls`, `dir` y `Get-ChildItem`, con archivos ocultos y detalles

Ya sabes dónde estás. ¿Qué hay aquí? Se pide con el comando de **listar**:

```
# Windows
Get-ChildItem

# macOS y Linux
ls
```

En PowerShell, `ls` y `dir` también funcionan: son alias de `Get-ChildItem`. En cmd, `dir` es el comando de siempre. En Bash la respuesta es una lista de nombres. Con el `ls` de GNU (el de Linux, y el de Git Bash en Windows), los que llevan espacios aparecen entre comillas, como abajo; el `ls` de macOS los imprime sin comillas:

```
'acta reunion 10-nov.TXT'   pedidos.json
'Acta reunión 3-nov.txt'   'Presupuesto 2027 FINAL (2).txt'
 cotizacion.pdf            'presupuesto 2027 final final.txt'
 documentos                 respaldo
'foto vitrina.jpg'          servidor.log
 LEEME.txt                  ventas-2026-09.csv
 logo.png                   ventas-2026-10.csv
 notas.txt                  ventas-2026-11.csv
```

### Con detalles: `ls -l` y la tabla de PowerShell

`ls` solo trae nombres. Con la opción `-l` (*long*, formato largo) trae una línea por archivo con permisos, dueño, **tamaño en bytes** (el *byte* es la unidad con que se mide el tamaño de los datos: un archivo de texto guarda más o menos un byte por letra), fecha de modificación y nombre. PowerShell trae por omisión una tabla parecida:

```
# Windows
Get-ChildItem

# macOS y Linux
ls -l
```

La salida de PowerShell tiene cuatro columnas:

```
Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
d----          11/20/2026 10:00 AM                documentos
-a---          11/27/2026  4:20 PM            174 notas.txt
```

`Mode` es una abreviatura de atributos: `d` si es una carpeta (*directory*) y `a` si es un archivo normal (*archive*); más a la derecha pueden aparecer `r` (solo lectura), `h` (oculto) y `s` (del sistema). `LastWriteTime` es la última vez que se cambió, y `Length`, el tamaño en bytes (las carpetas no lo tienen). El formato de la fecha sigue la configuración regional de tu equipo. Esa tabla es la de PowerShell 7: en Windows PowerShell 5.1, `Mode` tiene **seis** caracteres (`d-----` y `-a----`, con una posición más para los enlaces) y las carpetas muestran la fecha en que **descomprimiste** `oficina`, no una fecha del archivo zip. Los permisos de `ls -l` (esas nueve letras `rw-r--r--`) son tema del capítulo de [usuarios y permisos](https://aaramirez.github.io/linea-de-comandos/08-usuarios-y-permisos.html).

Dos opciones más de `ls` que se usan mucho: `-h` (*human*) escribe los tamaños como `161K` y no como `164446` (el tamaño de `servidor.log`), y `-t` ordena por fecha, lo más nuevo primero. Se pueden juntar: `ls -lht`.

### Archivos ocultos

Algunos archivos no aparecen en la lista simple: se llaman **archivos ocultos** (*hidden files*), y suelen ser configuraciones que no quieres tocar por accidente. Cómo se ocultan **depende del sistema**:

- En **macOS y Linux**, un archivo es oculto si **su nombre empieza con un punto**. Por eso se llama `.preferencias`, `.bashrc` o `.zshrc`. Se ven con la opción `-a` (*all*, todos): `ls -a`. Con `ls -la` se ven con detalles. Esa lista incluye siempre dos entradas especiales, `.` y `..`, que son «esta carpeta» y «la carpeta de arriba»: las usarás en la sección siguiente.
- En **Windows**, el punto no oculta nada. Un archivo es oculto si tiene el **atributo «oculto»** (*Hidden*), una marca que el sistema guarda aparte, y se ve con `Get-ChildItem -Force` (*Force*, forzar). Por eso `.preferencias`, aunque empieza con punto, **aparece en PowerShell sin `-Force`**, y por eso en tu carpeta personal de Windows hay carpetas como `AppData` que no ves hasta que agregas `-Force`.

*Diagrama: **Dos maneras de esconder un archivo.** A la izquierda, macOS y Linux: el nombre `.preferencias` empieza con punto, así que `ls` no lo muestra y `ls -a` sí. A la derecha, Windows: el mismo nombre se ve siempre, y lo que oculta un archivo es su atributo oculto: `Get-ChildItem` no lo muestra y `Get-ChildItem -Force` sí. En medio, una advertencia: «oculto» no es «protegido»; es solo no mostrarlo.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/02-moverse-por-las-carpetas.html#02-diagrama-3))

Ocultar no es proteger: cualquiera que pida «todos» los ve. Es una cortesía para que la lista no se llene de configuración.

### Práctica (en la terminal): Lista con detalles y con ocultos, y esconde un archivo a la manera de Windows

Trabajas en tu carpeta `oficina`. En Windows, además, vas a **ocultar y volver a mostrar** `notas.txt` con el comando `attrib`: no cambia su contenido y lo dejas como estaba.

```
# Windows
cd ~/oficina
Get-ChildItem
Get-ChildItem -Force
attrib +h notas.txt
Get-ChildItem
Get-ChildItem -Force
attrib -h notas.txt
Get-ChildItem

# macOS y Linux
cd ~/oficina
ls
ls -a
ls -la
```

1. Compara la primera lista con la segunda. En macOS y Linux, busca qué apareció con `-a`. En Windows, busca `.preferencias` en las dos.
2. Solo en Windows: después de `attrib +h notas.txt`, mira que `notas.txt` desaparece de `Get-ChildItem` pero vuelve con `-Force`, y mira su columna `Mode` (aparece una `h`). `attrib -h` lo devuelve.
3. En macOS y Linux, mira la primera columna de `ls -la`: las líneas de `.` y `..` empiezan con `d`.

**Qué observar:** en macOS y Linux, `.preferencias`, `.` y `..` solo aparecen con `-a` porque **su nombre empieza con punto**. En Windows, `.preferencias` aparece siempre, porque el punto no oculta, y `notas.txt` solo se esconde cuando le pones el atributo oculto: ahí `-Force` lo muestra. Es la misma idea con mecanismos distintos.

## Moverse: `cd`, `.`, `..` y `~`

Para cambiar de carpeta se usa `cd` (*change directory*, «cambiar de directorio»). En PowerShell es un alias de `Set-Location`, que también se puede escribir completo. La forma es siempre la misma: el nombre y, como **argumento**, la carpeta a la que quieres ir.

```
cd documentos
pwd
cd plantillas
```

(En PowerShell, `pwd` y `cd` funcionan igual porque son alias.) Después de cada `cd` el prompt cambia: ahora termina en `documentos` o en `plantillas`. Si te equivocas, el shell lo dice y no pasa nada:

```
bash: cd: nope: No such file or directory
```

Hay cuatro nombres especiales de carpetas que no necesitan que sepas el nombre real:

| Símbolo | Significa | Ejemplo |
|---|---|---|
| `.` | **esta** carpeta, donde estás ahora | `ls .` lista lo mismo que `ls` |
| `..` | la carpeta **de arriba** (la que contiene a esta) | `cd ..` sube un nivel |
| `~` | tu **carpeta personal** | `cd ~` vuelve a casa desde cualquier lugar |
| `-` | la carpeta **donde estabas antes** | `cd -` salta de ida y vuelta (no existe en Windows PowerShell 5.1) |

> **Imagínalo así.** Es como moverse en un edificio de oficinas. `..` es «**sube un piso**»; `.` es «**este mismo piso**»; `~` es «**mi escritorio**», al que puedes volver desde cualquier lado con un solo gesto. Y `cd -` es la tecla «volver» de un navegador: te lleva al sitio donde estabas hace un momento.

*Diagrama: **Los atajos, vistos desde `plantillas`.** Un árbol parcial con `usuario` (que es `~`) arriba, `oficina` debajo, y `documentos` con `plantillas` y `politicas`. Estando en `plantillas`: `.` es la propia `plantillas`, `..` es `documentos`, `../..` es `oficina`, `../../..` es `usuario` (`~`), y `../politicas` es la carpeta hermana. Cada flecha sale de `plantillas` y está rotulada con el atajo que lleva a su destino.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/02-moverse-por-las-carpetas.html#02-diagrama-4))

Se pueden encadenar con barras: `cd ../..` sube dos pisos; `cd ../politicas` sube uno y baja a la carpeta hermana. Y se puede ir al otro extremo: `cd ~` solo, o `cd` **sin argumento**. En Bash y zsh, `cd` sin nada te lleva a tu carpeta personal. En PowerShell 7 también; en **Windows PowerShell 5.1** no hace nada (se queda donde está) y en **cmd** imprime dónde estás. En PowerShell, además, cambiar a otra unidad es solo `Set-Location D:\` (en cmd haría falta `cd /d D:\`).

En todos los sistemas existen también `pushd` y `popd`, que apilan carpetas: `pushd carpeta` entra y recuerda de dónde venías, y `popd` vuelve. Sirven para ir y volver sin perder el hilo.

## Rutas absolutas y relativas, y la barra `/` frente a la barra invertida `\`

Hasta ahora escribiste `cd documentos` y funcionó porque estabas en `oficina`. Esa es una **ruta relativa** (*relative path*): se cuenta **desde donde estás**. Si estuvieras en otra carpeta, el mismo `cd documentos` fallaría.

La otra forma es la **ruta absoluta** (*absolute path*): empieza por la **raíz** y no depende de dónde estés. Es la dirección completa con país y ciudad:

|  | Linux | macOS | Windows |
|---|---|---|---|
| Absoluta | `/home/usuario/oficina/documentos` | `/Users/usuario/oficina/documentos` | `C:\Users\usuario\oficina\documentos` |
| Relativa (desde `oficina`) | `documentos` | `documentos` | `documentos` |
| Desde tu carpeta personal | `~/oficina/documentos` | `~/oficina/documentos` | `~\oficina\documentos` |

**Cómo distinguirlas:** una ruta absoluta **empieza por `/`** (macOS y Linux) o **por una letra de unidad y `:\`** (Windows). También empieza por `~`, que se convierte en la carpeta personal antes de buscar. Cualquier otra cosa es relativa.

*Diagrama: **Dos caminos al mismo lugar.** Parado en `plantillas`, quieres llegar a `respaldo`. Primer camino, el absoluto: baja desde la raíz por `/home/usuario/oficina/respaldo` y funciona desde cualquier carpeta. Segundo camino, el relativo: sube dos niveles con `../..`, que te deja en `oficina`, y baja a `respaldo`: `../../respaldo`. Si te mueves a otra carpeta, la ruta absoluta sigue valiendo y la relativa deja de llegar al mismo sitio.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/02-moverse-por-las-carpetas.html#02-diagrama-5))

¿Cuál usar? Una regla práctica: la **absoluta** para algo que se va a guardar y reutilizar (porque no depende de dónde se ejecute), y la **relativa** para el trabajo del momento (es más corta, y si mueves toda la carpeta `oficina` a otro lado, las rutas relativas **de adentro** siguen valiendo). Esto último será crucial cuando escribas **scripts** (archivos de texto con una lista de comandos que se ejecuta de una vez): un script con rutas absolutas solo funciona en el computador del autor.

> **Laboratorio interactivo: El árbol interactivo: haz clic en una carpeta y mira su ruta absoluta y la ruta relativa desde donde estás**
>
> Elige con los botones si vas a marcar dónde estás o adónde quieres ir, y haz clic en cualquier carpeta o archivo del árbol. Abajo ves la ruta absoluta del destino en el sistema que elijas, la ruta relativa desde donde estás y el comando `cd` que te llevaría hasta ahí.
>
> Es un dibujo de la carpeta personal `~` y de lo que cuelga de ella, no de tu disco. En macOS y Linux, un archivo con línea punteada y gris está oculto (`.preferencias`); en Windows el punto no oculta nada y se dibuja como cualquier otro archivo. Cambia de sistema arriba y mira cómo cambian el inicio de la ruta absoluta y las barras: lo que no cambia es cuántos niveles subes y por cuáles carpetas bajas. Los nombres con espacios salen entre comillas en el comando.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/02-moverse-por-las-carpetas.html#02-lab-1

### La barra `/` frente a la barra invertida `\`

Una diferencia vieja entre los dos mundos: **Unix usa `/` para separar carpetas y Windows usa `\`**. En PowerShell las **dos sirven** (`cd documentos/plantillas` y `cd documentos\plantillas` hacen lo mismo), y la barra normal es la que funciona en todos los sistemas, así que puedes usarla siempre. En **cmd**, la barra `/` se confunde con las opciones de los comandos: `dir documentos/plantillas` da error («El formato del parámetro no es correcto»), y ahí hay que usar `\`. En **Bash**, en cambio, la barra invertida es un carácter especial (sirve para «escapar» lo que sigue), por lo que `cd documentos\plantillas` falla: Bash lo entiende como `documentosplantillas`.

Otras tres diferencias que sorprenden al cambiar de sistema:

- **Mayúsculas.** En **Linux** los nombres distinguen mayúsculas: `Notas.txt` y `notas.txt` son dos archivos distintos. En **Windows** no distinguen (los guardan como los escribiste, pero `NOTAS.TXT` abre el mismo archivo). En **macOS** depende del disco, y el predeterminado tampoco distingue. Por eso conviene escribir los nombres **exactamente como son**.
- **Unidades.** Solo Windows tiene letras. En PowerShell puedes ver las unidades con `Get-PSDrive`.
- **Carpeta personal.** `~` funciona en Bash y zsh, y también en PowerShell (`cd ~`). Dentro de **cmd** no existe; ahí es `%USERPROFILE%`.

### Práctica (en la terminal): Recorre `oficina` solo con `cd` y `ls`, dibuja su árbol en papel y compáralo con el del sistema

Primero te mueves por la carpeta sin ver todo a la vez, como lo hace el shell; después le pides al sistema el árbol completo y lo comparas con tu dibujo.

```
# Windows
cd ~/oficina
Get-ChildItem
Set-Location documentos
Get-ChildItem
Set-Location plantillas
Get-ChildItem
Set-Location ../politicas
Get-ChildItem
Set-Location ../../respaldo
Get-ChildItem
cd ~
tree oficina /f

# macOS y Linux
cd ~/oficina
ls
cd documentos
ls
cd plantillas
ls
cd ../politicas
ls
cd ../../respaldo
ls
cd ~
find oficina
find oficina -type d
```

1. Antes del último paso, dibuja en papel el árbol: `oficina` arriba, con dos subcarpetas, `documentos` y `respaldo`, y dentro de `documentos` otras dos, `plantillas` y `politicas` (cuatro carpetas en total). Anota qué archivos viste en cada una.
2. Mira el prompt después de cada `cd`: ¿termina en el nombre de la carpeta donde crees estar?
3. Compara tu dibujo con el último comando. En Windows, `tree oficina /f` dibuja el árbol con archivos; sin `/f` solo carpetas. En macOS y Linux, `find oficina` lista todo y `find oficina -type d` solo carpetas, en un orden que no está definido. Ojo: en macOS y Linux `find oficina` mostrará también `.preferencias`, el archivo oculto que ningún `ls` sin `-a` del recorrido te enseñó; en Windows, `tree oficina /f` también la lista (ya la viste en `Get-ChildItem`, porque allí el punto no oculta).

**Qué observar:** si tu dibujo coincide con lo que imprime el sistema, ya leíste un árbol por dentro. Si falta una carpeta, probablemente te saltaste un `ls`. Fíjate en `../../respaldo`: desde `politicas` sube a `documentos`, luego a `oficina`, y baja a `respaldo`. Contar los `..` es justo lo que entrena el segundo laboratorio.

> **Laboratorio interactivo: Adivina la ruta: te dan un punto de partida y un destino, escribe la ruta relativa y la terminal simulada te dice si llegas**
>
> Elige Bash o PowerShell. Cada reto te deja en una carpeta y te pide llegar a otra con `cd` y una **ruta relativa** (sin empezar por `/`, `C:\` ni `~`). La terminal simulada dice si llegaste. Hay pista y solución, pero primero intenta.
>
> Escribe un `cd` con una **ruta relativa**: sin empezar por `/`, `~` ni `C:\`. Si tu ruta es válida, el prompt cambia; si no, el shell avisa y te quedas donde estabas. Pulsa Tab para completar nombres. Todo es simulado.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/02-moverse-por-las-carpetas.html#02-lab-2

## Escribir menos: el tabulador, el historial y los alias

Los nombres de `oficina` son largos a propósito: `Presupuesto 2027 FINAL (2).txt`. Nadie los teclea completos. Los shells traen tres ayudas.

**El tabulador (Tab).** Escribe las primeras letras de un nombre y pulsa **Tab**: el shell lo completa. Si hay varias opciones con esas letras, en Bash y zsh un segundo Tab las lista; en PowerShell, cada Tab muestra la siguiente opción (y **Mayús + Tab** la anterior). Por ejemplo, con `cd doc` y Tab queda `cd documentos/`. Y si el nombre tiene **espacios o paréntesis**, el tabulador agrega solo las comillas o las barras que hagan falta, que es otra razón para usarlo. En Bash el completado suele distinguir mayúsculas, y en PowerShell no.

**El historial.** El shell recuerda lo que escribiste. La **flecha hacia arriba** trae la línea anterior, y otra vez, la anterior a esa; la flecha hacia abajo vuelve. Para encontrar una línea de hace rato, **Ctrl + R** (*reverse search*, búsqueda hacia atrás) deja escribir un trozo y muestra la última línea que lo contiene; Enter la ejecuta y Ctrl + C cancela. Para ver el historial: `history` (en Bash, zsh y PowerShell, donde es un alias de `Get-History`). En zsh muestra solo las últimas 16 líneas; `history 0` las muestra todas.

**Los alias.** Un **alias** (*alias*) es un nombre corto para un comando. Ya viste algunos hechos por PowerShell, como `ls` para `Get-ChildItem`. También puedes crear los tuyos, que duran **mientras la ventana siga abierta**:

```
# Windows
Get-Alias ls
Set-Alias ll Get-ChildItem

# macOS y Linux
alias
alias ll='ls -l'
```

`Get-Alias ls` y `alias` (sin nada más) solo **leen** y son seguros. `Set-Alias` y `alias ll=…` crean un atajo que se pierde al cerrar la ventana; para que sobreviva se guardan en el perfil del shell (`~/.bashrc`, `~/.zshrc` o `$PROFILE`), cosa que se explica en el capítulo de [entorno y programas](https://aaramirez.github.io/linea-de-comandos/10-entorno-y-programas.html). Una limitación de PowerShell: `Set-Alias` solo acepta un nombre de comando, sin opciones, así que un atajo como `ls -l` allá se escribe como una **función**, tema de [scripts de PowerShell](https://aaramirez.github.io/linea-de-comandos/12-scripts-de-powershell.html).

## Nombres con espacios y mayúsculas: cuándo hacen falta comillas

El shell parte cada línea en **palabras separadas por espacios**. ¿Qué pasa con un archivo que se llama `Presupuesto 2027 FINAL (2).txt`? Si lo escribes sin cuidado, el shell ve **varias palabras** y no un nombre:

```
# macOS y Linux
cat Presupuesto 2027 FINAL (2).txt
```

Bash responde con un error de sintaxis (los paréntesis tienen significado especial), y si no los hubiera, intentaría abrir varios archivos que no existen: `Presupuesto`, `2027`, `FINAL`… La solución son las **comillas** (*quotes*): todo lo que va entre ellas es **una sola palabra**.

```
# Windows
Get-Content 'Presupuesto 2027 FINAL (2).txt'

# macOS y Linux
cat "Presupuesto 2027 FINAL (2).txt"
```

*Diagrama: **Cómo parte el shell una línea.** Arriba, `cat Presupuesto 2027 FINAL (2).txt` sin comillas: el shell la corta en cinco palabras (el nombre y cuatro argumentos, o un error de sintaxis por los paréntesis) y `cat` no encuentra nada. Abajo, la misma línea con comillas: el shell la corta en dos palabras, el nombre `cat` y un solo argumento, el nombre completo del archivo. Los espacios dentro de las comillas dejan de separar.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/02-moverse-por-las-carpetas.html#02-diagrama-6))

Reglas que te alcanzan:

- **Comillas dobles** `"..."` y **simples** `'...'` agrupan. En Bash, dentro de las dobles todavía se reemplazan las **variables** (nombres que guardan un valor, como `$HOME`, que guarda la ruta de tu carpeta personal) y dentro de las simples no se reemplaza nada: por ahora usa las dobles. En PowerShell pasa lo mismo, y las simples son más seguras.
- Otra forma en Bash: **escapar** cada carácter raro con una barra invertida, `Acta\ reunión\ 3-nov.txt`. Es lo que escribe el tabulador por ti. En PowerShell el carácter de escape es la comilla inversa (`` ` ``), pero rara vez se usa: las comillas son más claras.
- La tilde **no** se expande (no se reemplaza por la ruta de tu carpeta personal) dentro de comillas en Bash: `cd "~/oficina"` falla porque Bash busca una carpeta que se llama literalmente `~`. Escribe `cd ~/oficina` sin comillas, o `cd "$HOME/oficina"`. En PowerShell sí funciona dentro de comillas.
- Un nombre **sin espacios ni símbolos raros** no necesita comillas, pero tampoco le hacen daño. En caso de duda, ponlas.
- En PowerShell, si el nombre tiene **corchetes** (`[ ]`), conviene `-LiteralPath` en lugar de la ruta posicional (la que escribes sin nombre de parámetro, como en `Get-Content nombre.txt`), porque PowerShell los toma por comodines (el capítulo siguiente los presenta).
- Si te acostumbras a **nombrar tus propios archivos sin espacios** (`presupuesto-2027.txt` o `presupuesto_2027.txt`), todo esto se evita: por eso los nombres de `oficina` están desordenados a propósito, para que lo sufras una vez.

> **En la práctica.** Un equipo recibe cada mes archivos con nombres como `Reporte final (2) - copia.xlsx`, escritos por distintas personas, y un script que los procesa se detiene en cuanto un nombre tiene un espacio. Casi siempre la causa es la misma: **faltan comillas** alrededor de una variable o de un argumento, y el shell partió el nombre en dos. Es el error de scripts más común del mundo, y el capítulo de [scripts de Bash](https://aaramirez.github.io/linea-de-comandos/13-scripts-de-bash.html) le dedica un laboratorio entero. Si hoy aprendes a entrecomillar, mañana tus scripts no se rompen con el primer nombre «raro».

## Lo que te llevas

Toda ruta es un **camino en un árbol**: **absoluta** si arranca desde la raíz (`/` o `C:\`) y **relativa** si se cuenta desde donde estás, con `.` (aquí), `..` (un piso arriba) y `~` (casa). `pwd` o `Get-Location` dicen dónde estás; `ls`, `dir` o `Get-ChildItem` dicen qué hay; `cd` mueve. Entrecomilla los nombres con espacios, y deja que Tab, las flechas y Ctrl + R escriban por ti.

## Pruébate

### Pruébate

- **Estás en `oficina/documentos/plantillas`. ¿Qué escribes para ir a `oficina/respaldo` con una ruta relativa?**
  Respuesta: `cd ../../respaldo`. El primer `..` sube a `documentos`, el segundo a `oficina`, y desde ahí se baja a `respaldo`.
- **¿Cómo distingues una ruta absoluta de una relativa?**
  Respuesta: La absoluta empieza por la raíz: `/` en macOS y Linux, una letra de unidad con `:\` en Windows (o `~`, que se convierte en tu carpeta personal). Cualquier otra cosa es relativa y se cuenta desde la carpeta actual.
- **¿Por qué `.preferencias` no aparece con `ls` en Linux y sí aparece con `Get-ChildItem` en Windows?**
  Respuesta: En Linux y macOS, un nombre que empieza con punto se oculta; en Windows, el punto no oculta nada y solo lo esconde el atributo «oculto», que `.preferencias` no tiene.
- **¿Qué hace `cd ..` si ya estás en la raíz del sistema?**
  Respuesta: Se queda donde está: la raíz no tiene una carpeta «de arriba». No es un error.
- **¿Por qué `cat Acta reunión 3-nov.txt` falla y `cat "Acta reunión 3-nov.txt"` funciona?**
  Respuesta: Sin comillas, el shell separa por espacios y pasa tres argumentos distintos; con comillas pasa uno solo, el nombre completo.
- **¿Qué diferencia hay entre `dir documentos/plantillas` en cmd y en PowerShell?**
  Respuesta: En cmd, la `/` se toma como el inicio de una opción y da error de formato; en PowerShell las dos barras sirven.

## Para investigar

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué carpetas contiene la raíz de un Linux (`/bin`, `/etc`, `/var`, `/tmp`…) y para qué sirve cada una?
   Pista: busca «Filesystem Hierarchy Standard».
2. ¿Qué es la variable `OLDPWD` y cómo hace `cd -` para saber adónde volver?
   Pista: busca «bash OLDPWD cd -».
3. ¿En qué se diferencian los atributos de un archivo de Windows de sus permisos NTFS (*New Technology File System*, el sistema de archivos de Windows)?
   Pista: busca «NTFS permissions vs file attributes icacls».
4. ¿Qué diferencia hay entre una ruta UNC (`\\servidor\carpeta`) y una ruta con letra de unidad?
   Pista: busca «UNC path Windows».

## Para saber más

### Para saber más

- [The Linux Command Line, de William Shotts: «Navigation»](https://linuxcommand.org/tlcl.php) · el recorrido de pwd, ls y cd con rutas absolutas y relativas; el capítulo 2 del libro, en inglés
- [Filesystem Hierarchy Standard, de la Linux Foundation](https://refspecs.linuxfoundation.org/fhs.shtml) · el estándar de cómo se organiza la raíz de Linux, en inglés
- [Get-ChildItem, en Microsoft Learn](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-childitem) · todos los parámetros, incluido -Force, en inglés
- [Set-Location, en Microsoft Learn](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/set-location) · cómo cambia de carpeta y de unidad PowerShell, en inglés
- [Rutas de archivo en Windows, en Microsoft Learn](https://learn.microsoft.com/en-us/dotnet/standard/io/file-path-formats) · letras de unidad, rutas relativas y rutas UNC, en inglés

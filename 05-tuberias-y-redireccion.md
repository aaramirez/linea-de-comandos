---
titulo: "Tuberías y redirección: comandos que se pasan el trabajo"
curso: "Línea de comandos y PowerShell"
posicion: "Capítulo 05 de 14"
url: https://aaramirez.github.io/linea-de-comandos/05-tuberias-y-redireccion.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Tuberías y redirección: comandos que se pasan el trabajo

*Hasta aquí cada comando trabajó solo y mostró su resultado en la pantalla. Este capítulo enseña a encadenarlos: la salida de uno se vuelve la entrada del siguiente, o se guarda en un archivo, o se descarta, y el código de salida de cada uno decide si el siguiente corre. Con `servidor.log`, el registro de 1.200 líneas de la carpeta `oficina/`, vas a responder en una sola línea preguntas que ningún comando responde solo, y a entender la idea de diseño que hace posible todo eso.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/linea-de-comandos/05-tuberias-y-redireccion.html.

El material de Computación está en proceso de curado: puede tener errores.

## Tres canales: entrada, salida y error estándar

> **Imagínalo así.** Imagina a una persona que trabaja en una ventanilla de la oficina. Tiene una **bandeja de entrada** de donde toma los papeles que debe atender, una **bandeja de salida** donde deja el trabajo terminado y un **timbre** que suena cuando hay un problema, para que no se mezcle un aviso con los resultados. Cada comando de la terminal es esa persona, y sus tres canales son esas tres cosas.

Todo programa que corre en una terminal nace con tres canales abiertos. La **entrada estándar** (*standard input*, `stdin`, canal 0) es de donde lee; por omisión viene del teclado. La **salida estándar** (*standard output*, `stdout`, canal 1) es donde escribe su resultado; por omisión va a la pantalla. El **error estándar** (*standard error*, `stderr`, canal 2) es donde escribe sus avisos de problema; por omisión también va a la pantalla. Los números 0, 1 y 2 son los que el sistema usa por dentro para nombrarlos y los que verás en los operadores del capítulo.

*Diagrama: **Los tres canales de un programa.** La entrada llega por el canal 0 (teclado, archivo o la salida de otro comando), el resultado sale por el 1 y los avisos de error salen por el 2. Abajo, tres comandos de ejemplo, cada uno con su canal. Por omisión el 1 y el 2 van a la misma pantalla, y por eso parecen una sola cosa.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/05-tuberias-y-redireccion.html#05-diagrama-1))

¿Para qué dos canales de salida, si los dos terminan en la pantalla? Para poder separarlos después. Lo ves con un comando que hace las dos cosas a la vez. En tu carpeta `oficina`, pídele a la terminal que muestre un archivo que existe y otro que no (en PowerShell y en `ls`, lo que se muestra es el nombre del archivo, no su contenido):

```
# Windows
Get-Item LEEME.txt, no-existe

# macOS y Linux
ls LEEME.txt no-existe
```

Sale una cosa buena (el nombre del archivo que sí existe, por el canal 1) y un aviso (el que no existe, por el canal 2). En la pantalla se ven mezclados, pero son dos corrientes distintas, y todo el resto del capítulo consiste en mandar cada una adonde convenga. Un programa que mezclara resultados y avisos en un solo canal obligaría a quien lo usa a leer línea por línea para separarlos.

Un comando que **lee** del canal 0 se llama a veces **filtro** (*filter*): `wc` (cuenta líneas, palabras y caracteres o bytes), `sort` o `grep` leen lo que les llegue, sea de un archivo, de otro comando o del teclado. Si escribes `wc -l` sin nada más, se queda esperando que teclees; con Ctrl+D (fin de entrada) en macOS y Linux termina, y con Ctrl+C lo interrumpes. No es un cuelgue: espera su entrada estándar.

PowerShell usa la misma idea, pero con otro nombre: sus **flujos** (*streams*) son seis, numerados: 1 éxito (el resultado, equivalente a `stdout`), 2 error (equivalente a `stderr`), 3 advertencia, 4 detallado, 5 depuración y 6 información. Tiene una diferencia importante: la entrada estándar **no está conectada** a la tubería de PowerShell, según la documentación de Microsoft; los datos entran por parámetros o por la tubería de objetos, no por un canal 0. PowerShell tampoco acepta el operador `<` de redirección de entrada (más adelante).

## Redirigir a un archivo: `>`, `>>`, `2>` y `2>&1`

**Redirigir** (*redirect*) es cambiar el destino de un canal sin tocar el programa: el programa sigue escribiendo «por el canal 1» y es el **shell** (*shell*, el programa de la terminal que lee lo que escribes y lanza los comandos) quien decide adónde va. Los operadores son casi los mismos en Bash, zsh, PowerShell y hasta en cmd:

- **`>`** manda el canal 1 a un archivo. Si el archivo existe, **lo reemplaza entero** (como no hay papelera, lo viejo se pierde); si no existe, lo crea.
- **`>>`** manda el canal 1 al **final** de un archivo, sin borrar lo que ya tenía. Es el que se usa para ir acumulando un registro.
- **`2>`** manda el canal 2 (los errores) a un archivo.
- **`2>&1`** hace que el canal 2 vaya **adonde está yendo el canal 1**: se lee «el 2 al mismo lugar que el 1». Sirve para juntar resultados y avisos en un solo flujo.
- **`<`** hace lo contrario de `>`: la entrada del programa sale de un archivo en vez del teclado. Existe en Bash y zsh; **PowerShell lo tiene reservado y no lo acepta**: allí se escribe `Get-Content archivo | comando`.

*Diagrama: **Qué hace cada redirección.** A la izquierda el operador, en el centro lo que significa y a la derecha un mini esquema con el canal afectado (accent para el 1, rojo para el 2). Abajo, el orden importa: `> salida.txt 2>&1` manda las dos corrientes al archivo, y `2>&1 > salida.txt` deja el error en la pantalla.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/05-tuberias-y-redireccion.html#05-diagrama-2))

Con tu carpeta puedes probar los operadores sin riesgo (los archivos nuevos van dentro de `oficina`). Cuenta cuántas líneas tiene el registro y guarda solo el número:

```
# Windows
(Get-Content servidor.log).Count > total.txt

# macOS y Linux
wc -l < servidor.log > total.txt
```

La pantalla queda en silencio: el número fue al archivo. Ese `wc -l < servidor.log` es una redirección de entrada (`<`) y otra de salida (`>`) en la misma línea. Hay una diferencia con `wc -l servidor.log`: el segundo imprime `1200 servidor.log`, porque `wc` recibió el **nombre** del archivo y lo abrió él mismo; con `<`, el shell abrió el archivo y se lo puso como entrada, y `wc` ve solo el contenido, sin nombre, de modo que imprime `1200` a secas (en macOS, `wc` rellena con espacios por delante, ` 1200`, con las dos formas). Para agregar una segunda línea sin borrar la primera, `>>` (el segundo comando de cada pestaña):

```
# Windows
(Get-Content ventas/ventas-2026-11.csv).Count >> total.txt

# macOS y Linux
wc -l < ventas/ventas-2026-11.csv >> total.txt
```

Si el archivo ya trae `1200`, ahora tiene dos líneas (`1200` y `61`: las 60 ventas más el encabezado). Con un solo `>` habría quedado solo el `61`. Ese `total.txt` lo vuelves a crear, y lo borras, en la práctica de más abajo.

### Separar los errores

`2>` se usa cuando quieres el resultado limpio y los avisos aparte. En un comando que mezcla las dos cosas:

```
# Windows
Get-Item LEEME.txt, no-existe > salida.txt 2> error.txt

# macOS y Linux
ls LEEME.txt no-existe > salida.txt 2> error.txt
```

En `salida.txt` queda lo que salió bien, en `error.txt` el aviso, y la pantalla, vacía. El archivo `/dev/null` de macOS y Linux (en PowerShell, `$null`) es un **pozo**: todo lo que se le manda desaparece. `ls no-existe 2> /dev/null` descarta los errores y deja ver solo lo que funcionó. Es muy útil, y peligroso por lo mismo: un error que no ves no se arregla.

### El orden importa

Dos líneas casi iguales dan resultados distintos:

```
# Windows
Get-Item LEEME.txt, no-existe 2>&1 > salida.txt

# macOS y Linux
ls LEEME.txt no-existe > salida.txt 2>&1
ls LEEME.txt no-existe 2>&1 > salida.txt
```

En Bash el shell lee las redirecciones **de izquierda a derecha**, y `2>&1` significa «que el canal 2 apunte adonde apunta el 1 **ahora**». En la primera línea, `> salida.txt` ya movió el canal 1 al archivo, así que el 2 lo sigue allá: los dos terminan en el archivo. En la segunda, `2>&1` se ejecuta primero, cuando el canal 1 todavía apunta a la pantalla; el 2 se queda en la pantalla y solo después el 1 se va al archivo. Resultado: el aviso de error sale por la pantalla. (La figura de esta sección lo dibuja.) En PowerShell esto no ocurre, porque sus flujos no son números de canal sino categorías, y `2>&1` siempre significa «el error al flujo de éxito»; Microsoft pone `2>&1 >` en sus ejemplos y el orden no cambia el resultado.

> **Laboratorio interactivo: Salida y error separados: redirige cada canal a un lugar distinto y mira dónde termina cada mensaje**
>
> Elige adónde va la salida estándar (pantalla, archivo, la nada) y adónde el error. La terminal simulada ejecuta la línea de verdad y la figura muestra en qué destino llegó cada mensaje. Prueba `2>&1` antes y después del `>`.
>
> El comando de partida escribe dos cosas a la vez: un resultado por el canal 1 y un aviso de error por el canal 2. Cambia el destino de cada canal y mira dónde termina cada mensaje; también puedes editar la línea a mano. Cada ejecución parte de la carpeta recién descomprimida.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/05-tuberias-y-redireccion.html#05-lab-1

Tres cuidados con `>`. Primero, **borra sin avisar** lo que había: `ls > notas.txt` destruiría tus notas de `oficina`. Bash tiene una red de seguridad opcional (`set -o noclobber` hace que `>` rehúse reemplazar un archivo existente), y PowerShell, `-NoClobber` en `Out-File`. Segundo, la **codificación** de lo que se escribe: en PowerShell 7, `>` escribe en UTF-8 (la codificación que representa bien tildes y eñes) sin **BOM** (*byte order mark*, una marca invisible al inicio del archivo); en Windows PowerShell 5.1 escribe en **UTF-16** (otra codificación, de dos bytes por carácter) con BOM, como se comprueba con `'hola ñ' > p.txt` en las dos versiones, y otras herramientas pueden no leer bien ese archivo. Tercero, **no leas y escribas el mismo archivo** en una línea (`sort notas.txt > notas.txt`): el shell vacía el archivo antes de que `sort` lo lea.

Para **ver y guardar a la vez** existe `tee` (como la T de una tubería de agua): `comando | tee salida.txt` muestra el resultado y también lo escribe. En PowerShell es `Tee-Object -FilePath salida.txt`. Y Bash tiene `&> archivo` como atajo de «el 1 y el 2 al archivo».

### Práctica (en la terminal): Separa la salida del error de un mismo comando y limpia los archivos de práctica

Estás en la carpeta `oficina`. Vas a crear dos archivos de texto, mirar lo que contienen y borrar solo esos dos al final: los demás archivos de `oficina` no se tocan.

```
# Windows
Get-Item LEEME.txt, no-existe > salida.txt 2> error.txt
Get-Content salida.txt
Get-Content error.txt
Get-Item no-existe 2> $null
Remove-Item salida.txt, error.txt

# macOS y Linux
ls LEEME.txt no-existe > salida.txt 2> error.txt
cat salida.txt
cat error.txt
ls no-existe 2> /dev/null
rm salida.txt error.txt
```

1. La primera línea no escribe nada en la pantalla: los dos canales fueron a sus archivos.
2. Mira el contenido de cada archivo, uno por línea.
3. En la cuarta línea el error se descarta: no ves nada, pero el comando falló igual.
4. La última línea borra los dos archivos que creaste (en la terminal no hay papelera: bórralos por su nombre, sin comodines).

**Qué observar:** `salida.txt` tiene solo el archivo que existe (`LEEME.txt`; en PowerShell, la tabla con su fila) y `error.txt` tiene solo el aviso del archivo que no existe. Un mismo comando escribió por dos canales y cada uno terminó en un archivo distinto. El texto del aviso sale en el idioma de tu sistema.

## La tubería `|`: la salida de uno es la entrada del siguiente

> **Imagínalo así.** Piensa en una línea de ensamblaje: una persona lava la fruta, la siguiente la corta, la siguiente la empaca. Nadie hace todo, y nadie espera a que la anterior termine **todo** el lote: en cuanto sale la primera pieza, la siguiente ya empieza. Y la persona que empaca ni sabe ni le importa quién lavó: recibe fruta cortada, la empaca y la pasa.

La **tubería** (*pipe*, «tubo») es el símbolo `|` (la barra vertical; según tu teclado está junto al 1 o con Alt Gr). Conecta el canal 1 de un comando con el canal 0 del siguiente: **lo que uno escribe, el otro lo lee**, sin pasar por ningún archivo. Para que veas cuánto cabe en una línea, esta tubería responde «¿qué páginas fallan y cuántas veces?» sobre el registro del servidor:

```
# Windows (en PowerShell)
Select-String ' 404 ' servidor.log | ForEach-Object { ($_.Line -split ' ')[6] } | Group-Object | Sort-Object Count -Descending | Select-Object Count, Name

# macOS y Linux (y Git Bash o WSL en Windows)
grep ' 404 ' servidor.log | cut -d' ' -f7 | sort | uniq -c | sort -nr
```

Las dos dan lo mismo: `/promo-navidad` 16 veces, `/favicon.ico` 14, `/producto/SKU-99999` 10, `/carrito/viejo` 8 y `/wp-login.php` 6. Esas cinco rutas explican las 54 peticiones con error 404 del día. Fíjate en la versión de Bash, de izquierda a derecha:

1. **`grep ' 404 ' servidor.log`** se queda con las líneas que contienen ` 404 ` (de las 1.200, quedan 54).
2. **`cut -d' ' -f7`** corta cada línea por espacios y deja solo el **campo 7**, que es la ruta pedida.
3. **`sort`** ordena esas 54 rutas, de modo que las iguales queden juntas.
4. **`uniq -c`** colapsa las repetidas contadas (*count*): ahora son 5 líneas.
5. **`sort -nr`** las ordena por ese número, de mayor a menor (*numeric reverse*).

Cada pieza hace una sola cosa. `cut`, `sort` y `uniq` tienen su propio capítulo ([procesar texto](https://aaramirez.github.io/linea-de-comandos/07-procesar-texto.html)); aquí interesa cómo se conectan. La versión de PowerShell hace lo mismo con otra idea: lo que pasa por la tubería no son líneas de texto sino **objetos** (el capítulo [PowerShell y los objetos](https://aaramirez.github.io/linea-de-comandos/06-powershell-y-los-objetos.html)).

*Diagrama: **El texto que pasa por cada tubo.** Las cinco etapas de la tubería de Bash, de arriba abajo, con una muestra de lo que entrega cada una. 1.200 líneas entran a `grep`; salen 54. `cut` deja el campo de la ruta; `sort` las agrupa; `uniq -c` las reduce a 5 con su cuenta; `sort -nr` las ordena. Los mensajes de error no entran por los tubos.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/05-tuberias-y-redireccion.html#05-diagrama-3))

> **Laboratorio interactivo: Visualizador de tuberías: arma una cadena de comandos y mira el texto que pasa por cada tubo**
>
> Elige un ejemplo o escribe tu propia línea con `|`, en Bash o en PowerShell. Cada caja es un comando; entre cajas ves cuántas líneas (u objetos) pasan por el tubo. Haz clic en una caja para ver lo que entregó. Quita un comando y mira cómo cambia lo que llega al siguiente.
>
> Cada caja es un comando y entre cajas va el tubo con lo que pasa. Haz clic en una caja para ver todo lo que entregó. Edita la línea y vuelve a ejecutar: prueba a quitar un comando o a mover el `2>&1`. Los mensajes de error (en rojo) nunca entran al tubo.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/05-tuberias-y-redireccion.html#05-lab-2

Tres cosas que conviene saber de cómo funciona una tubería:

- **Los comandos corren a la vez**, no uno después del otro. `grep` empieza a entregar líneas mientras `cut` ya está recibiendo las primeras. El tubo es un pequeño **búfer** (*buffer*, memoria de paso) que gestiona el sistema operativo: en Linux, 64 KiB desde la versión 2.6.11 del **núcleo** (*kernel*, la parte central del sistema operativo), según el manual `pipe(7)`. Si el tubo se llena, quien escribe espera; si se vacía, quien lee espera. Por eso una tubería puede procesar un archivo de varios gigabytes sin cargarlo entero en memoria.
- **Solo pasa el canal 1.** Si un comando de la tubería falla, su aviso (canal 2) va a la pantalla y **no entra al tubo**: en `ls no-existe | wc -l` sale el aviso de `ls` y `wc` dice `0`. Con `2>&1` se le puede pedir que entre, como en `ls no-existe 2>&1 | wc -l`, que cuenta `1`. Pruébalo en el laboratorio de arriba.
- **`|` conecta programas; `>` conecta un programa con un archivo.** Se confunden al principio. `comando | otro` pasa texto a otro programa; `comando > archivo` lo guarda; `comando | tee archivo` hace las dos.

Qué pasa si el comando de la derecha deja de leer: el sistema le avisa al de la izquierda con una **señal** (*signal*, un aviso corto que el sistema operativo manda a un programa) llamada `SIGPIPE`, y el de la izquierda se detiene. Por eso `yes | head -1` termina solo: `yes` escribe «y» sin parar, `head` toma la primera línea y cierra su entrada, y `yes` recibe `SIGPIPE`. (Las señales se explican en el capítulo de [procesos y servicios](https://aaramirez.github.io/linea-de-comandos/09-procesos-y-servicios.html).) La tubería también existe en cmd (`dir | findstr csv`), con las mismas barras y texto.

### Práctica (en la terminal): Cuenta las peticiones del registro de `oficina/` y guarda el número en un archivo

Estás en la carpeta `oficina`. Vas a crear un archivo nuevo, `total.txt`, y lo borrarás en la última línea de la práctica.

```
# Windows
(Get-Content servidor.log).Count > total.txt
Get-Content total.txt
Get-Content servidor.log | Measure-Object -Line
Remove-Item total.txt

# macOS y Linux
wc -l < servidor.log > total.txt
cat total.txt
wc -l servidor.log
rm total.txt
```

1. La primera línea cuenta y guarda: no debe escribir nada en la pantalla.
2. La segunda muestra lo que quedó en el archivo.
3. La tercera cuenta el mismo registro por otro camino (otro comando, otra salida).
4. La última borra `total.txt`, el único archivo que creaste (por su nombre, sin comodines).

**Qué observar:** que la pantalla queda vacía después de la primera línea, porque la salida fue al archivo, y que `total.txt` contiene `1200`. En macOS y Linux, `wc -l servidor.log` imprime el número **y el nombre** (`1200 servidor.log`), mientras que con `<` salió solo el número: con `<` el programa no sabe cómo se llama su entrada. En macOS, `wc` rellena con espacios por delante en las dos formas (` 1200`).

## La filosofía de Unix: programas pequeños que hacen una cosa bien (McIlroy, 1978)

La tubería no es un detalle técnico: es la razón por la que las herramientas de la terminal son como son. La idea tiene fecha. El 11 de octubre de 1964, Douglas McIlroy, que entonces trabajaba en los Laboratorios Bell, escribió una nota donde pedía «alguna manera de conectar programas como una manguera de jardín: se enrosca otro tramo cuando hace falta masajear los datos de otra manera» (*«We should have some ways of connecting programs like garden hose»*). Ocho años después, según cuenta Dennis Ritchie en su historia del sistema, las tuberías aparecieron en Unix en 1972, por sugerencia (o insistencia) de McIlroy, que tiempo atrás ya proponía tratar los comandos como operadores que se encadenan (`input sort paginate offprint`, que hoy se escribe `sort input | pr | opr`).

Seis años más tarde, McIlroy, E. N. Pinson y B. A. Tague escribieron el prólogo del número especial sobre UNIX (el sistema operativo de los Laboratorios Bell) de la revista *The Bell System Technical Journal* (julio-agosto de 1978, pp. 1899–1904) y pusieron por escrito las «máximas que se han vuelto corrientes entre los constructores y usuarios del sistema UNIX para explicar y promover su estilo característico». Las dos primeras son las que importan aquí. El original, tal como aparece en el prólogo:

> «Make each program do one thing well. To do a new job, build afresh rather than complicate old programs by adding new "features."» «Expect the output of every program to become the input to another, as yet unknown, program. Don't clutter output with extraneous information. Avoid stringently columnar or binary input formats. Don't insist on interactive input.»

Una traducción propia: **haz que cada programa haga bien una sola cosa**; para un trabajo nuevo, construye algo nuevo en lugar de complicar los viejos con funciones añadidas. Y **espera que la salida de cada programa sea la entrada de otro programa todavía desconocido**: no ensucies la salida con información sobrante, evita los formatos de entrada rígidamente en columnas o binarios, y no exijas una entrada interactiva. Las otras dos máximas del prólogo hablan de construir software para probarlo pronto y de preferir herramientas a ayuda sin cualificar para aligerar un trabajo de programación.

Mira cómo se cumplen en tu tubería de los 404. `grep` no sabe contar ni ordenar; `sort` no sabe buscar; `uniq` no sabe leer archivos del disco (solo líneas). Ninguno es impresionante solo. Pero **como todos hablan el mismo idioma (líneas de texto) y ninguno estorba con adornos**, se acoplan como piezas de una construcción: si mañana pides «los 404 de una sola dirección», es decir, de un solo número IP (*Internet Protocol*, el que identifica a cada equipo en la red), cambias una pieza (`grep`) y dejas las demás. Esa es la segunda máxima en acción: cada programa **espera ser la entrada de otro**, de modo que `grep` imprime solo líneas, sin títulos ni «Se encontraron 54 resultados» que ensuciarían lo que lee `cut`.

La filosofía tiene un precio, y conviene verlo. El texto es un formato ambiguo: `cut` corta por posiciones, no por significados, y cualquier cambio en el formato (una coma de más, un nombre con espacios, un final de línea de Windows) rompe la cadena sin avisar. El capítulo [procesar texto](https://aaramirez.github.io/linea-de-comandos/07-procesar-texto.html) lo muestra con el archivo CSV (*comma-separated values*, valores separados por comas) de `oficina`. PowerShell responde con la misma idea de piezas pequeñas y acoplables, pero cambia lo que viaja por el tubo: en vez de texto, objetos con propiedades con nombre, y de ahí su capítulo.

> **En la práctica.** Un lunes, el equipo de ventas a empresas de Tienda Ejemplo recibe quejas: clientes dicen que «la página no abre». Alguien de sistemas guarda el registro del servidor y lo abre en una hoja de cálculo, donde se pierde entre 1.200 filas. Otra persona corre la tubería de este capítulo: en dos segundos ve que `/promo-navidad` falla 16 veces (un enlace a una promoción que todavía no existe) y `/producto/SKU-99999`, 10 (un producto retirado que alguien sigue enlazando). La pregunta siguiente («¿cuántos de esos 404 vienen de una sola dirección?») se contesta cambiando una pieza. El método no depende de la herramienta: es descomponer una pregunta en pasos que cada comando pequeño sabe hacer.

## Códigos de salida, `&&` y `||`: seguir solo si salió bien

Todo programa, al terminar, le deja al shell un número: su **código de salida** (*exit status*, *exit code*), de 0 a 255. Por convención, **0 significa que salió bien** y **cualquier otro número, que algo falló**. Los números distintos de cero suelen decir qué: el manual de cada programa los lista. Bash guarda el del último comando en la variable `$?`:

```
# Windows
Get-Item no-existe
$?
Get-Item LEEME.txt
$?
cmd /c "exit 3"
$?
$LASTEXITCODE

# macOS y Linux
ls no-existe
echo $?
ls LEEME.txt
echo $?
grep ZZZZ servidor.log
echo $?
```

(Cada `echo $?` borra el código anterior: el propio `echo` terminó bien y deja un 0. Por eso se lee justo después del comando.) En Linux, con las herramientas GNU (*GNU's Not Unix*, el proyecto de software libre que acompaña al núcleo de Linux), `ls` con un archivo inexistente devuelve **2** («problema grave: no se puede acceder a un argumento de la línea de comandos», dice su manual); el `ls` de macOS (que viene de **BSD**, *Berkeley Software Distribution*) devuelve **un valor mayor que cero** (su manual no dice cuál; lo habitual es 1, y es lo que verás). Que el número exacto cambie entre sistemas es una razón para **preguntar solo «¿es cero o no?»** en un script, salvo que conozcas el programa.

El código no siempre es un error. `grep` devuelve **0** si encontró líneas, **1** si **no** encontró ninguna y **2** si hubo un error de verdad (por ejemplo, un archivo que no existe): «no hay coincidencias» es una respuesta válida, no un fallo, y el código lo distingue. Otros números tienen significado fijo en Bash: **127** es «comando no encontrado», **126** es «lo encontré pero no se puede ejecutar» y **128 más N** es «terminó por la señal N» (130 con Ctrl+C: 128 + 2).

Con el código ya se puede **encadenar según el resultado**. Hay tres conectores:

- **`;`** (punto y coma) corre el siguiente **siempre**, sin mirar el código.
- **`&&`** («y») corre el siguiente **solo si el anterior salió con 0**.
- **`||`** («o») corre el siguiente **solo si el anterior falló** (código distinto de cero).

*Diagrama: **El código de salida decide qué sigue.** Un comando termina con un número. Con `&&`, el segundo corre solo si fue 0; con `||`, solo si no lo fue; con `;`, siempre. A la derecha, los códigos más habituales; abajo, cómo se ven `$?` y `$LASTEXITCODE` en PowerShell.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/05-tuberias-y-redireccion.html#05-diagrama-4))

Dos casos de uso típicos: `mkdir informes && cd informes` entra a la carpeta solo si pudo crearla (sin el `&&` te quedarías en la carpeta de antes, con la sensación de estar en la nueva y creando cosas donde no toca), y `grep -q 'SKU-12345' servidor.log || echo 'no está'` avisa solo cuando `grep` no encuentra nada (la `-q`, *quiet*, hace que `grep` no imprima, solo responda con su código). Un cuidado con `cmd1 && cmd2 || cmd3`: no es un «si... entonces... si no». El `cmd3` también corre cuando `cmd1` sale bien pero `cmd2` falla. Para un verdadero «si no», el capítulo de [scripts de Bash](https://aaramirez.github.io/linea-de-comandos/13-scripts-de-bash.html) usa `if`.

En **PowerShell** hay dos cosas distintas (un **cmdlet**, *cmdlet*, es un comando propio de PowerShell; el siguiente capítulo los explica). **`$?`** es verdadero o falso y dice si el último comando tuvo éxito; sirve para cmdlets y para programas externos. **`$LASTEXITCODE`** guarda el **número** del último **programa externo** (`cmd`, `git`, `ping`...); los cmdlets no lo cambian, de modo que `Get-Item no-existe` deja `$LASTEXITCODE` como estaba (vacío si todavía no corriste ningún programa externo en esa sesión). Y el orden de lectura importa: `$?` se refiere al **último comando**, y escribir `$LASTEXITCODE` ya es otro comando que tuvo éxito, de modo que si quieres los dos, lee primero `$?`. Los operadores `&&` y `||` existen en **PowerShell 7**, no en Windows PowerShell 5.1: allí se escribe `Get-Item x; if ($?) { ... }`. Los usan igual: `Get-Item LEEME.txt && Write-Output 'existe'`.

### Práctica (en la terminal): Ejecuta comandos que salen bien y mal, y mira el código de salida de cada uno

Todo es de solo lectura. Estás en la carpeta `oficina`. Corre las líneas de una en una, en el orden en que aparecen.

```
# Windows
Get-Item no-existe
$?
Get-Item LEEME.txt
$?
cmd /c "exit 3"
$?
$LASTEXITCODE

# macOS y Linux
ls no-existe
echo $?
ls LEEME.txt
echo $?
grep ZZZZ servidor.log
echo $?
grep ZZZZ no-hay-este-archivo
echo $?
```

1. Lee cada resultado justo después del comando que lo produjo.
2. En PowerShell, `cmd /c "exit 3"` es un programa externo que termina con el código 3; en la última línea mira dónde queda ese 3.
3. En Bash, la tercera y la cuarta prueba son de `grep`: una sin coincidencias, otra con un archivo que no existe.

**Qué observar:** en Bash, `ls no-existe` deja `2` en GNU/Linux y, en macOS, `1` (lo habitual: su manual solo dice «mayor que cero»), y `ls LEEME.txt` deja `0`; `grep` deja `1` cuando no encuentra nada (no es un error) y `2` cuando no puede abrir el archivo. En PowerShell, `$?` da `False`, `True`, `False`, y `$LASTEXITCODE` da `3`, el número del programa externo. Un comando le dice al shell si salió bien con un número, y los operadores `&&` y `||` lo leen.

## Por dentro: cada comando es un proceso, y el shell los conecta con `fork`, `exec` y `pipe`

Detrás de cada línea con `|` y `>` ocurre un pequeño baile del sistema operativo. Aquí va el resumen; la teoría completa está en [Procesos, en Sistemas operativos](https://aaramirez.github.io/sistemas-operativos/03-procesos.html).

Cada comando que escribes se ejecuta como un **proceso** (*process*): un programa en marcha, con su número, su memoria y sus tres canales. Para ejecutar `grep ' 404 ' servidor.log | wc -l`, el shell (que ya es un proceso) hace esto, en orden:

1. Crea el tubo con la llamada `pipe()`: un par de extremos, uno por donde se escribe y otro por donde se lee.
2. Crea un proceso hijo por cada comando con `fork()`: una **copia** de sí mismo.
3. En cada hijo, antes de ejecutar nada, **conecta los canales**: el canal 1 del primero al extremo de escritura del tubo, el canal 0 del segundo al extremo de lectura (la llamada `dup2()`). Una redirección `>` hace lo mismo con un archivo que el shell abre. **El programa nunca se entera**: sigue escribiendo «por el canal 1».
4. Cada hijo se transforma en su programa con `exec()`: deja de ser una copia del shell y pasa a ser `grep` o `wc`.
5. El shell, que es el padre, espera con `wait()` a que terminen, recoge el código del último y muestra el prompt.

*Diagrama: **Lo que hace el shell con una tubería.** El proceso padre crea el tubo, lanza dos hijos con `fork()`, conecta el canal de salida del primero al de entrada del segundo, y cada hijo se convierte en su programa con `exec()`. Los dos corren a la vez; el tubo es un búfer del sistema operativo.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/05-tuberias-y-redireccion.html#05-diagrama-5))

Esto explica cosas que viste antes. El **orden** de `2>&1 > archivo` importa porque el shell hace los `dup2()` en el orden en que lees las redirecciones. Que **los comandos corran a la vez** viene de que son procesos distintos. Que el **código de la tubería** sea el del último comando (salvo que actives `set -o pipefail`, que verás en el capítulo de [scripts robustos](https://aaramirez.github.io/linea-de-comandos/14-scripts-robustos.html)) viene de que el shell espera a todos los hijos y se queda con el código del último. Y por qué se puede **ver y detener** cada comando como un proceso lo mostrará el capítulo de [procesos y servicios](https://aaramirez.github.io/linea-de-comandos/09-procesos-y-servicios.html).

PowerShell funciona distinto por dentro: entre cmdlets no hay procesos ni tubos del sistema. Los cmdlets son código de **.NET** (la plataforma de programación de Microsoft sobre la que está construido PowerShell) que corre **dentro del mismo proceso** y se pasan los objetos en memoria, uno a uno. Solo cuando un comando es un programa externo (`git`, `ping`) se vuelve a usar un tubo del sistema, y entonces PowerShell convierte el texto que sale en líneas (cadenas) y viceversa.

## Lo que te llevas

Comandos pequeños unidos por tuberías resuelven problemas que ningún comando resuelve solo. Cada programa tiene tres canales: entrada (0), salida (1) y error (2). `>`, `>>`, `2>` y `2>&1` los redirigen a archivos o los juntan, y el orden de lectura es de izquierda a derecha. La tubería `|` conecta la salida de uno con la entrada del siguiente, solo con el canal 1, y los comandos corren a la vez. La filosofía de Unix, escrita por McIlroy y sus colegas en 1978, es hacer programas que hagan una cosa bien y cuya salida sirva de entrada a otro. Y cada comando termina con un código: 0 es éxito, `&&` y `||` deciden con él. El siguiente capítulo hace lo mismo en [PowerShell](https://aaramirez.github.io/linea-de-comandos/06-powershell-y-los-objetos.html), donde por el tubo no viajan líneas sino objetos.

## Pruébate

### Pruébate

- **¿Qué diferencia hay entre `>` y `>>`?**
  Respuesta: `>` reemplaza todo el contenido del archivo (y lo crea si no existe); `>>` agrega al final sin borrar lo que había.
- **En `ls no-existe | wc -l` se ve un aviso de error y `wc` dice `0`. ¿Por qué el aviso no llegó a `wc`?**
  Respuesta: Porque por la tubería solo pasa el canal 1 (la salida estándar). El aviso va por el canal 2, directo a la pantalla. Con `2>&1` antes de la barra, `wc` contaría 1.
- **¿Qué hace distinto `> salida.txt 2>&1` de `2>&1 > salida.txt` en Bash?**
  Respuesta: En la primera, el canal 1 ya apunta al archivo cuando el 2 lo copia, así que los dos van al archivo. En la segunda, el 2 copia la pantalla antes de que el 1 se mueva: el error sale en la pantalla y solo la salida va al archivo.
- **¿Cuándo se ejecuta `cmd3` en `cmd1 && cmd2 || cmd3`?**
  Respuesta: Cuando `cmd1` falla, o cuando `cmd1` sale bien pero `cmd2` falla. No es un «si... entonces... si no».
- **`grep ZZZZ servidor.log` termina con código 1. ¿Es un error?**
  Respuesta: No: 1 significa «no encontré coincidencias», una respuesta válida. Un error de verdad (por ejemplo, un archivo que no existe) da 2.

## Para investigar

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es un descriptor de archivo (*file descriptor*) y qué relación tienen con los números 0, 1 y 2?
   Pista: busca «file descriptor stdin stdout stderr».
2. ¿Qué hacen `xargs` y la sustitución de comandos `$(...)` cuando la salida de un comando debe convertirse en los argumentos de otro?
   Pista: busca «xargs vs command substitution».
3. ¿Cuándo conviene activar `set -o pipefail` y qué pasa con `set -e` cuando falla un comando en medio de una tubería?
   Pista: busca «bash pipefail set -e pipeline».
4. ¿Qué es una tubería con nombre (*named pipe* o FIFO) y qué hace `mkfifo`?
   Pista: busca «mkfifo named pipe».
5. ¿Qué es un *here document* (`<<`) y una *here string* (`<<<`), y cómo dan entrada a un comando sin crear un archivo?
   Pista: busca «bash here document here string».

## Para saber más

### Para saber más

- [UNIX Time-Sharing System: Foreword (McIlroy, Pinson y Tague, 1978)](https://archive.org/details/bstj57-6-1899) · el prólogo del Bell System Technical Journal con las máximas de estilo de Unix, en inglés
- [The Evolution of the Unix Time-sharing System (Dennis Ritchie)](https://www.nokia.com/bell-labs/about/dennis-m-ritchie/hist.html) · cómo y cuándo llegaron las tuberías a Unix, en inglés
- [La nota de McIlroy de 1964: la manguera de jardín](https://www.nokia.com/bell-labs/about/dennis-m-ritchie/mdmpipe.html) · el origen de la idea, con el escaneo del original, en inglés
- [pipe(7), manual de Linux](https://man7.org/linux/man-pages/man7/pipe.7.html) · cómo funciona el tubo por dentro: capacidad, bloqueo y lectura, en inglés
- [about_Redirection (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_redirection) · los seis flujos de PowerShell y sus operadores, en inglés
- [about_Pipeline_Chain_Operators (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_pipeline_chain_operators) · && y || en PowerShell 7, en inglés
- [The Linux Command Line (William Shotts)](https://linuxcommand.org/tlcl.php) · el libro gratuito; el capítulo sobre redirección es un buen complemento, en inglés

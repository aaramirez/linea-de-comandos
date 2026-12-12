---
titulo: "Procesar texto con las herramientas de Unix"
curso: "Línea de comandos y PowerShell"
posicion: "Capítulo 07 de 14"
url: https://aaramirez.github.io/linea-de-comandos/07-procesar-texto.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Procesar texto con las herramientas de Unix

*Un registro de 1.200 líneas no se lee: se resume. Este capítulo reúne las herramientas que convierten un archivo de texto en un reporte, `sort`, `uniq`, `cut`, `tr`, `sed`, `awk` y `jq`, y las encadena con la tubería del capítulo anterior hasta que una sola línea contesta preguntas como «¿cuáles son las diez páginas más pedidas?» o «¿cuánto vendió cada vendedor?». También cuenta dónde se rompen: una coma dentro de comillas, una tilde o los finales de línea de Windows. Dos laboratorios te dejan armar la tubería paso a paso y editar un `sed` y un `awk` en vivo.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/linea-de-comandos/07-procesar-texto.html.

El material de Computación está en proceso de curado: puede tener errores.

## Ordenar y contar: `sort`, `uniq -c` y `wc`

Imagina que te dan 1.200 fichas, cada una con el nombre de una página que alguien pidió a la tienda, y te preguntan cuál se pidió más. Nadie las cuenta de a una mientras las lee. Lo natural es hacer dos cosas: **ordenar** las fichas para que las iguales queden juntas y después **contar** cada montón. Eso es, casi literalmente, lo que hacen `sort` y `uniq -c`, y con ellos se contestan la mitad de las preguntas que se le hacen a un registro.

`sort` (*sort*, ordenar) lee líneas y las escribe ordenadas. Por omisión compara como texto, letra por letra. Sus opciones más usadas:

| Opción | Qué hace |
|---|---|
| `-n` | compara como **número** (sin ella, `10` va antes que `9`, porque «1» va antes que «9») |
| `-r` | invierte el orden (de mayor a menor) |
| `-k N` | ordena por el campo `N` en lugar de por la línea entera |
| `-t X` | dice qué carácter separa los campos (por ejemplo `-t,` para un **CSV**, *comma-separated values*: valores separados por comas) |
| `-u` | deja una sola línea de cada grupo de iguales |

`uniq` (*unique*) colapsa líneas **repetidas y vecinas**: si dos iguales no están pegadas, no las junta. Por eso casi siempre va después de `sort`. Con `-c` (*count*) antepone a cada línea cuántas veces se repitió. `wc` (*word count*) cuenta: `-l` las líneas, `-w` las palabras y `-c` los bytes (`-m`, los caracteres). Con el registro de la tienda: `wc -l servidor.log` da 1200 líneas, y `wc servidor.log` da `1200 21320 164446`: líneas, palabras y bytes.

La receta de «lo más frecuente» es siempre la misma, y tiene tres tiempos: **extraer** lo que quieres contar, **ordenar** para juntar iguales, **contar** con `uniq -c` y **reordenar** por la cuenta con `sort -nr`. Cada paso hace una sola cosa, y eso es lo que permite combinarlos.

*Diagrama: **La receta del ranking, paso por paso.** Cada fila es un comando y, a la derecha, el texto que entrega a la tubería (con las primeras líneas reales del registro de la tienda). `cut` extrae una ruta por línea; `sort` junta las iguales; `uniq -c` las colapsa y las cuenta; `sort -nr` pone la cuenta mayor arriba; `head` se queda con diez.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/07-procesar-texto.html#07-diagrama-1))

Una advertencia que explica errores frecuentes: **`uniq` sin `sort` cuenta casi nada**. En el registro, la ruta `/producto/SKU-00088` aparece 172 veces, pero casi nunca dos veces seguidas; sin ordenar, `uniq -c` imprime 1.121 líneas y 1.048 de ellas dicen `1`. Y otra: el orden de `sort` depende de la **configuración regional** (*locale*) del equipo: en uno con idioma español ignora mayúsculas y signos al comparar, y en otro con `LC_ALL=C` compara byte por byte. Para que dos equipos produzcan lo mismo, los **scripts** (*scripts*, archivos de texto con una lista de comandos que se ejecutan de corrido) fijan `LC_ALL=C` antes de `sort`, como hace el reporte del mes del capítulo de [scripts robustos](https://aaramirez.github.io/linea-de-comandos/14-scripts-robustos.html).

En Windows hay dos caminos. **En PowerShell** no se ordena texto: se agrupa y se ordena por una propiedad (`Group-Object` y `Sort-Object`, como en el capítulo de [PowerShell y los objetos](https://aaramirez.github.io/linea-de-comandos/06-powershell-y-los-objetos.html)). **En Git Bash o en WSL** (*Windows Subsystem for Linux*, el subsistema de Linux de Windows), que ya conoces del [primer capítulo](https://aaramirez.github.io/linea-de-comandos/01-que-es-la-terminal.html), las herramientas de este capítulo existen tal cual. Las dos formas llegan al mismo resultado; ver las dos lado a lado enseña más que elegir una.

| Con texto (Bash) | Con objetos (PowerShell) |
|---|---|
| `sort -nr` | `Sort-Object -Descending` |
| `sort` y `uniq -c` | `Group-Object` |
| `wc -l` | `Measure-Object -Line` o `.Count` |
| `cut -d' ' -f7` | `($_ -split ' ')[6]` |
| `tr`, `sed 's/a/b/'` | `-replace 'a','b'` |
| `awk` | `Group-Object`, `Measure-Object` y propiedades calculadas |
| `jq` | `ConvertFrom-Json` |

## Cortar columnas: `cut` y los separadores

Casi todo archivo de datos es una tabla escondida: cada línea es una fila y un carácter repetido separa las columnas. En el CSV de ventas es la coma; en el registro del servidor, el espacio. `cut` (*cut*, cortar) saca solo las columnas que pides. Su idea es mínima: `-d` dice **cuál es el separador** (*delimiter*) y `-f` **qué campos** (*fields*) quieres, contados desde 1.

```
cut -d, -f2,3 ventas/ventas-2026-11.csv
```

Eso muestra el vendedor y el monto de cada venta. `-f2,3` son dos campos; `-f2-` es «del segundo en adelante»; `-f-3`, «hasta el tercero». Con `-c1-10` se cortan **caracteres** por posición: los diez primeros de cada línea, que en el CSV son la fecha.

Mira por qué la receta del ranking usa `-f7`. Esta es una línea del registro, partida por espacios:

*Diagrama: **Una línea, numerada por campos.** El registro del servidor separa con espacios: el campo 1 es la dirección IP (*Internet Protocol*) del cliente, el 7 la ruta pedida y el 9 el código de respuesta. Abajo, una fila del CSV de ventas separada por comas: el campo 2 es el vendedor y el 3 el monto. `cut -d' ' -f7` y `cut -d, -f3` apuntan a esos campos.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/07-procesar-texto.html#07-diagrama-2))

Con esa numeración, cada pregunta de la tienda se vuelve una tubería corta:

```
cut -d' ' -f9 servidor.log | sort | uniq -c
cut -d' ' -f1 servidor.log | sort | uniq -c | sort -nr | head -3
```

La primera cuenta los códigos de respuesta (en el registro: 1.109 con `200`, 27 con `302`, 54 con `404` y 10 con `500`). La segunda saca las tres direcciones que más piden: `198.51.100.19` con 41 peticiones, y después `.25` con 39 y `.34` con 38.

`cut` tiene tres límites que conviene conocer desde ya. Solo acepta **un** carácter como separador. No entiende «varios espacios seguidos» como uno solo (para eso está `awk`, más abajo). Y no sabe de comillas: si una coma está dentro de un texto entre comillas, `cut` la cuenta igual (la sección de los límites del texto lo muestra con datos reales).

> **Laboratorio interactivo: Constructor de reportes: agrega `cut`, `sort`, `uniq -c` y `sort -nr` uno a uno y mira el texto que sale de cada paso**
>
> Elige una pregunta (las rutas más pedidas, los códigos de respuesta, las direcciones, los vendedores o los clientes de noviembre) y agrega pasos a la tubería con los botones. Debajo de cada comando verás cuántas líneas entrega y sus primeras líneas. Prueba quitar `sort` antes de `uniq -c`, o armar la pregunta de los clientes y mira qué pasa con «Hotel Mirador».
>
> Es una terminal simulada, con la carpeta `oficina` de este curso (los CSV ya están en `ventas/`, como después del capítulo 3). Cada tubo muestra el texto que el comando entrega al siguiente; ␍ marca un retorno de carro de Windows, invisible en una terminal real.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/07-procesar-texto.html#07-lab-1

### Práctica (en la terminal): Saca las diez páginas más pedidas del registro de `oficina/` y las tres direcciones que más piden

Es de solo lectura: lees `servidor.log` y no escribes nada. En Windows, la versión de PowerShell no necesita instalar nada; la de Git Bash o WSL es la misma que en macOS y Linux. Estás en la carpeta `oficina`.

```
# Windows
# En PowerShell, agrupando por una propiedad:
Get-Content servidor.log | ForEach-Object { ($_ -split ' ')[6] } | Group-Object | Sort-Object Count -Descending | Select-Object -First 10 Count, Name
Get-Content servidor.log | ForEach-Object { ($_ -split ' ')[0] } | Group-Object | Sort-Object Count -Descending | Select-Object -First 3 Count, Name
# En Git Bash o WSL, con texto (igual que en macOS y Linux):
cut -d' ' -f7 servidor.log | sort | uniq -c | sort -nr | head
cut -d' ' -f1 servidor.log | sort | uniq -c | sort -nr | head -3

# macOS y Linux
cut -d' ' -f7 servidor.log | sort | uniq -c | sort -nr | head
cut -d' ' -f1 servidor.log | sort | uniq -c | sort -nr | head -3
```

1. Corre la primera línea de tu sistema y compara lo que sale con la tabla de las diez páginas.
2. Corre la segunda: las tres direcciones que más piden.
3. Si quieres ver qué hace cada tubo, quita la última etapa de la primera línea (`| head`) y después también `| sort -nr`: cada vez, la salida es la entrada de la etapa que quitaste.

**Qué observar:** que la página más pedida es `/producto/SKU-00088`, con 172 peticiones, seguida de `/producto/SKU-00017` con 127 y de `/static/app.css` con 111. Y que cada paso de la tubería tiene **una sola tarea**: `cut` extrae, `sort` agrupa, `uniq -c` cuenta, `sort -nr` ordena por la cuenta, `head` recorta. En PowerShell son otras palabras, pero las mismas tareas. `head` da diez líneas por omisión; las cinco primeras son las que el capítulo de [scripts robustos](https://aaramirez.github.io/linea-de-comandos/14-scripts-robustos.html) usa en el reporte del mes.

## Cambiar texto: `tr` y `sed` con sustituciones

A veces no quieres contar sino **limpiar**: cambiar un carácter, borrar otro, reescribir una fecha. Hay dos herramientas, una de átomos y otra de frases.

`tr` (*translate*, traducir) cambia o borra **caracteres sueltos**. Lee solo la entrada estándar (no recibe nombres de archivo, por eso se usa con `<` o con una tubería) y recibe dos listas: lo que busca y por qué lo cambia. `tr 'a-z' 'A-Z'` pasa a mayúsculas, `tr ' ' '_'` cambia espacios por guiones bajos, `tr -s ' '` aprieta una racha de espacios en uno y `tr -d '\r'` **borra** un carácter, que es la forma de quitar los finales de línea de Windows, como verás.

`sed` (*stream editor*, editor de flujo) es un editor que no tiene pantalla: lee línea por línea, le aplica la orden que le diste y escribe el resultado. Su orden estrella es la **sustitución** (*substitution*): `s/lo que busca/por lo que lo cambia/`. Se pueden agregar letras al final:

```
sed 's/SKU-/ART-/' ventas/ventas-2026-11.csv
sed 's/,/;/g' ventas/ventas-2026-11.csv
sed 's/,/;/2' ventas/ventas-2026-11.csv
```

La primera cambia, en cada línea, la **primera** aparición de `SKU-`. La segunda, con la letra `g` (de *global*), cambia **todas** las comas por punto y coma. La tercera, con un número, cambia solo la segunda coma de cada línea. Lo que buscas es una **expresión regular** (*regular expression*), la misma idea que viste en [ver y buscar](https://aaramirez.github.io/linea-de-comandos/04-ver-y-buscar.html): puedes escribir `[0-9]` o `^` y `$` para el principio y el final. En la parte de reemplazo, `&` significa «lo que coincidió», y los **grupos** entre paréntesis se recuperan con `\1`, `\2`. Así se reordena una fecha:

```
sed -E 's/^([0-9]{4})-([0-9]{2})-([0-9]{2})/\3\/\2\/\1/' ventas/ventas-2026-11.csv
```

La cabecera pasa sin cambios (no empieza con una fecha) y la primera fila de datos queda como `02/11/2026,Mateo Ortega,…` en vez de `2026-11-02,…`. La opción `-E` activa las expresiones regulares **extendidas**, donde `( )`, `{ }`, `+` y `|` significan lo que parecen. Sin `-E`, `sed` usa las **básicas**, donde esos símbolos se escriben con barra invertida (`\( \)`), lo que hace las líneas ilegibles. Con `-E` se escribe igual en el `sed` de **GNU** (*GNU's Not Unix*, el proyecto de software libre cuyas herramientas trae Linux y también Git Bash) y en el de macOS.

Además de `s`, `sed` tiene **direcciones**, que dicen a qué líneas aplicar la orden: un número (`3`), un rango (`2,5`), el final (`$`) o un patrón (`/Hotel/`). Con `-n` no imprime nada salvo lo que le ordenes con `p` (*print*), y con `d` (*delete*) borra líneas:

```
sed -n '2,5p' ventas/ventas-2026-11.csv
sed -n '/Hotel/p' ventas/ventas-2026-11.csv
sed '1d' ventas/ventas-2026-11.csv
```

Son «las líneas 2 a 5», «las que contienen Hotel» y «todo menos la primera línea» (la cabecera).

Una diferencia que rompe scripts: `sed -i` edita el archivo **en el sitio**, pero en GNU se escribe `sed -i 's/a/b/' archivo` y en macOS (el `sed` de BSD (*Berkeley Software Distribution*), la familia de sistemas de la que viene macOS) `sed -i '' 's/a/b/' archivo`, con unas comillas vacías que son parte de la opción. Este curso no usa `-i`: escribe el resultado a un archivo nuevo con `>` y deja el original intacto. En PowerShell, lo mismo se hace con `-replace`: `(Get-Content notas.txt -Encoding UTF8) -replace 'lunes','viernes'`.

## `awk`: un pequeño lenguaje para datos en columnas

`cut` corta y `sed` reescribe, pero ninguno **calcula**. Para sumar una columna o agrupar hace falta `awk`, que no es un comando sino un lenguaje completo, diminuto y hecho para filas y columnas. Su nombre son las iniciales de sus autores: Aho, Weinberger y Kernighan (Bell Labs, 1977).

Se entiende con una sola idea. `awk` lee el archivo **línea por línea**, parte cada línea en campos, y por cada línea revisa una lista de reglas de la forma **patrón `{` acción `}`**: si el patrón se cumple, ejecuta la acción. Sin patrón, la acción corre en todas las líneas; sin acción, imprime la línea.

| Lo que ves | Qué es |
|---|---|
| `$0` | la línea entera |
| `$1`, `$2`, … | el campo 1, el campo 2, … (`$NF` es el último) |
| `NF` | cuántos campos tiene la línea |
| `NR` | el número de la línea que va leyendo (*number of records*) |
| `-F,` | el separador de campos es la coma (por omisión, espacios y tabuladores) |
| `BEGIN { … }` | una acción que corre **una vez antes** de leer nada |
| `END { … }` | una acción que corre **una vez después** de la última línea |

Con eso se escriben consultas que en una hoja de cálculo toman varios clics:

```
awk -F, 'NR>1 && $3 > 900' ventas/ventas-2026-11.csv
awk -F, 'NR>1 && $3 > 900 {print $1, $2, $3}' ventas/ventas-2026-11.csv
awk '$9 == 404 {n++} END {print n}' servidor.log
```

La primera imprime las filas cuyo monto pasa de 900: sin acción, imprime la línea entera. El `NR>1 &&` salta la cabecera, porque «monto», comparado como texto, también «es mayor» que 900 y saldría en el resultado. La segunda imprime solo la fecha, el vendedor y el monto (da una sola venta: la de Gabriela Núñez del 2026-11-17, de 958,80 USD). La tercera cuenta las peticiones con código 404 y da 54, igual que `grep ' 404 ' servidor.log | wc -l`. La variable `n` no se declara: nace valiendo cero.

Lo que hace a `awk` poderoso son los **arreglos asociativos** (*associative arrays*): variables con nombre cuyas posiciones no son números sino textos. `t[$2]` es una cajita para cada vendedor, creada la primera vez que aparece, y `t[$2] += $3` le suma el monto. La suma por vendedor de noviembre es una línea:

```
awk -F, 'NR>1 {t[$2]+=$3} END {for (v in t) print v, t[v]}' ventas/ventas-2026-11.csv
```

Léela de izquierda a derecha: «separa por comas; **para las líneas desde la 2** (la 1 es la cabecera), suma el monto en la cajita de su vendedor; **al final**, recorre las cajitas e imprime el nombre y el total». Sale lo mismo que la suma que hiciste en PowerShell en el capítulo anterior: Ximena Prado 4133.2, Gabriela Núñez 3587.2, Mateo Ortega 2319.4 y Camilo Leiva 2172.5.

*Diagrama: **Cómo lee `awk` el archivo.** Antes de la primera línea corre `BEGIN` (si existe). Por cada línea: la parte en campos, sube `NR` y revisa cada regla patrón-acción; aquí, `NR>1` deja pasar todo salvo la cabecera y la acción suma el monto en la cajita del vendedor. Después de la última línea corre `END`, que recorre las cajitas.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/07-procesar-texto.html#07-diagrama-3))

Tres detalles que sorprenden la primera vez. El orden de `for (v in t)` **no está definido**: cada versión de `awk` puede recorrer las cajitas en otro orden, de modo que para un reporte estable se manda la salida a `sort`. Segundo, `awk` imprime `4133.2` y no `4133.20`: los números son decimales, no textos con formato; para dar formato existe `printf`, como en C: `printf "%9.2f %s\n", t[v], v` escribe el monto en nueve posiciones con dos decimales, y es la línea que usa el reporte del mes. Tercero, hay varios `awk`: en Linux suele ser `gawk` o `mawk` (en Debian y Ubuntu, `mawk`), en macOS el de BSD, y lo que enseña este capítulo funciona en todos; las extensiones de `gawk` (como `FPAT`, *field pattern*, que verás enseguida) no.

El orden por monto, con el número primero para que `sort` lo encuentre fácil, queda así:

```
awk -F, 'NR>1 {t[$2]+=$3} END {for (v in t) printf "%9.2f  %s\n", t[v], v}' ventas/ventas-2026-11.csv | sort -nr
```

> **Laboratorio interactivo: Laboratorio de `sed` y `awk`: edita la expresión y mira el texto transformado en vivo**
>
> Elige un archivo de la carpeta `oficina` (un CSV de ventas, el registro del servidor o `pedidos.json`), la herramienta y escribe el programa; al teclear, la salida se actualiza. Hay ejemplos listos para empezar y, al final, un `sort` o un `head` opcionales. Prueba cambiar `$3 > 900` por otro monto, o la suma por vendedor por la suma por cliente, y mira qué pasa con el septiembre de finales de línea de Windows.
>
> Es un intérprete mínimo, escrito para este curso, de lo que enseña el capítulo: en `sed`, `s`, `d`, `p`, `q`, `=` e `y` con direcciones; en `awk`, `-F`, `NR`, `NF`, `$N`, `print`, `printf`, patrones, arreglos, `BEGIN`/`END`, `if`/`for` y las funciones comunes. Se comprobó contra `awk` y `sed` de GNU con los mismos archivos. Lo que escribes nunca se ejecuta como código de la página. ␍ marca un retorno de carro de Windows.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/07-procesar-texto.html#07-lab-2

### Práctica (en la terminal): Suma las ventas por vendedor con `awk`, compárala con la de PowerShell y mira qué hace una coma escondida

Solo lectura. Estás en la carpeta `oficina`, y los CSV ya están en `ventas/` (los moviste en el capítulo de [crear, copiar, mover y borrar](https://aaramirez.github.io/linea-de-comandos/03-archivos-y-carpetas.html)).

```
# Windows
# En PowerShell (el del capítulo 6), con coma decimal si tu Windows está en español:
Import-Csv ventas/ventas-2026-11.csv | Group-Object vendedor | ForEach-Object { [pscustomobject]@{ Vendedor = $_.Name; Total = ($_.Group | Measure-Object monto -Sum).Sum } } | Sort-Object Total -Descending
# En Git Bash o WSL:
awk -F, 'NR>1 {t[$2]+=$3} END {for (v in t) print v, t[v]}' ventas/ventas-2026-11.csv | sort -nr -k3
cut -d, -f4 ventas/ventas-2026-11.csv | sort | uniq -c | sort -nr

# macOS y Linux
awk -F, 'NR>1 {t[$2]+=$3} END {for (v in t) print v, t[v]}' ventas/ventas-2026-11.csv | sort -nr -k3
cut -d, -f4 ventas/ventas-2026-11.csv | sort | uniq -c | sort -nr
```

1. Corre la suma en PowerShell, o en Bash si tu terminal lo trae. En Windows puedes correr las dos y compararlas.
2. `sort -nr -k3` ordena por el tercer campo, que es el total (los nombres tienen dos palabras, así que el número es el campo 3).
3. Corre la última línea: cuenta cuántas ventas tiene cada cliente cortando la **cuarta** columna por comas.

**Qué observar:** que las dos herramientas dan los mismos cuatro totales: Ximena Prado 4133.2, Gabriela Núñez 3587.2, Mateo Ortega 2319.4 y Camilo Leiva 2172.5. En PowerShell, `Import-Csv` ya sabía que había una columna llamada `monto`; en `awk` tú le dijiste «la tercera». Y en la última línea mira el cliente `"Hotel Mirador` con comillas pegadas, 13 veces, y que no aparece `S.A."` por ningún lado. Una coma **dentro de un nombre** (`"Hotel Mirador, S.A."`) partió el campo en dos. La suma de la tercera columna salió bien por pura suerte: el monto va **antes** del cliente. Si el monto estuviera después, el total saldría mal sin ningún aviso.

## Los límites del texto: comas dentro de comillas, acentos y finales de línea de Windows

Estas herramientas tratan cada línea como una cadena de caracteres cortados por un separador, y es poderoso porque es simple. Pero hay datos que parecen texto simple y no lo son. Tres casos aparecen en cuanto trabajas con archivos reales, y los tres están escondidos en la carpeta `oficina`.

*Diagrama: **Tres límites del texto, con los datos de la carpeta.** A la izquierda, una coma dentro de comillas: `cut` ve siete pedazos donde el CSV tiene seis columnas. En el centro, el final de línea de Windows: dos bytes (`\r` y `\n`) donde Unix usa uno. A la derecha, los acentos: «Núñez» tiene cinco letras y siete bytes, y por eso contar «caracteres» depende de quién cuente.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/07-procesar-texto.html#07-diagrama-4))

**La coma dentro de comillas.** Según el estándar de los CSV (RFC (*Request for Comments*) 4180, uno de los documentos que fijan los estándares de internet), un campo que contiene una coma se escribe entre comillas dobles: `"Hotel Mirador, S.A."`. `cut` y `awk -F,` no lo saben: parten en **todas** las comas. Esa fila queda con siete campos en vez de seis, y de esa coma en adelante **todas las columnas se corren una posición**: el campo 5, que debería ser el código del producto, trae `S.A."`. Las soluciones están en usar una herramienta que entienda CSV: `Import-Csv` de PowerShell (que ya viste), el módulo `csv` de Python, o programas como **Miller** (`mlr`, un programa de línea de comandos que trata CSV y JSON por nombre de columna) o **csvkit** (un conjunto de comandos como `csvcut` y `csvstat` que entienden comillas). `gawk` también puede definir un campo por su **contenido** con la variable `FPAT` (*field pattern*), pero es una extensión que `awk` de macOS no tiene. La regla práctica: si el dato puede traer comas o saltos de línea dentro de un campo, no lo cortes por posición.

**Los finales de línea de Windows.** Una línea de texto termina en un carácter invisible. Unix usa uno solo, el salto de línea (`\n`, `LF`). Windows hereda de las máquinas de escribir y los teletipos dos: el retorno de carro (`\r`, `CR`, la palanca que lleva el carro al principio) y el salto de línea, `\r\n`. El archivo `ventas-2026-09.csv` viene de un sistema Windows, y cada una de sus líneas termina en `\r\n`. Eso significa que la última columna, `cantidad`, arrastra un `\r` que no se ve en pantalla, pero está: una cantidad `12` es en realidad `12` seguido de `\r`, distinta de un `12` sin él.

```
cat ventas/ventas-2026-09.csv ventas/ventas-2026-10.csv | cut -d, -f6 | sort | uniq -c
```

Esa línea junta septiembre y octubre y cuenta las cantidades. En la salida hay también dos líneas `cantidad` (las cabeceras) y diez líneas `SKU-…`: son las filas de «Hotel Mirador, S.A.», donde la coma escondida corre las columnas, y puedes ignorarlas. Lo que interesa: salen, por ejemplo, **dos** grupos para el 12: uno con 4 ventas y otro, de aspecto idéntico, con 3. El segundo grupo es el `12` de septiembre con su `\r`. Es un error que nadie ve y que se arregla borrando el `\r` antes de procesar:

```
tr -d '\r' < ventas/ventas-2026-09.csv
sed 's/\r$//' ventas/ventas-2026-09.csv
```

La primera funciona en todas partes. La segunda funciona con el `sed` de GNU, pero el de macOS **no entiende `\r`**: hay que usar `tr`. En PowerShell, `Import-Csv` y `Get-Content` ya manejan ambos finales de línea y el problema no aparece. Una trampa más: en **Git Bash**, `awk`, `grep` y `sed` descuentan el `\r` por su cuenta (es un favor de la versión para Windows de esas herramientas), y `cut`, `sort` y `uniq` no; en Linux y macOS, ninguna de las seis lo hace. Con un archivo de Windows, el mismo comando puede portarse bien en tu máquina y mal en la de tu compañero.

**Los acentos.** Una letra con tilde se guarda en **UTF-8** (la codificación de texto que casi todo el mundo usa hoy) con **dos** bytes: «ú» son los bytes `C3 BA` y «ñ» son `C3 B1`. «Núñez» tiene cinco letras y siete bytes; «Gabriela Núñez», catorce caracteres (trece letras y un espacio) y dieciséis bytes. Las herramientas de Unix nacieron contando bytes, y hoy dependen de la configuración regional: con `LANG` en un idioma con UTF-8 muchas cuentan letras; en otra configuración (en Git Bash, por ejemplo), `cut -c1-3` sobre «Núñez» devuelve `Nú`, que son tres bytes y solo dos letras, y `wc -m` cuenta bytes. `tr` es más restrictivo: trabaja byte por byte, y `tr 'a-z' 'A-Z'` sobre «Núñez» da `NúñEZ`, porque no sabe que ú y ñ son letras. Para mayúsculas con acentos se usan `awk` (`toupper`, según la configuración regional) o PowerShell (`.ToUpper()`). Por la misma razón, el orden de `sort` con tildes cambia según el idioma, y `printf '%-16s'` rellena por bytes (por eso el reporte del mes pone el monto antes del nombre).

Lo bueno de conocer estos tres límites es que ninguno es un error del programa: son consecuencias de tratar texto como columnas. Cuando el dato es sencillo (un registro de servidor, números y letras sin comas escondidas), las herramientas de este capítulo son perfectas. Cuando no, hay que cambiar de herramienta, no de tubería.

## JSON en la terminal: `jq`

No todos los datos vienen en filas. Un archivo **JSON** (*JavaScript Object Notation*) guarda objetos que contienen objetos y listas: es el formato en que casi cualquier servicio web entrega datos. En la carpeta `oficina`, `pedidos.json` guarda tres pedidos de la tienda; cada uno trae su cliente y una lista de líneas con producto, cantidad y precio. Intentar cortar eso con `cut` es inútil: la información está **anidada**, y las llaves y los saltos de línea no significan lo mismo en cada nivel.

La herramienta para eso es `jq`, un procesador de JSON de línea de comandos. Funciona como las tuberías de este capítulo, pero **dentro** de un solo comando: tú escribes un **filtro** (*filter*), una cadena de pasos separados por `|` (la misma barra, con el mismo significado), y cada paso transforma lo que le pasó el anterior.

```
jq '.[] | select(.estado == "pagado") | .id' pedidos.json
```

Esa línea imprime `59530` y `60234`. Léela como una tubería: `.[]` toma el documento (una lista) y entrega **cada pedido por separado**; `select(.estado == "pagado")` deja pasar solo los que cumplen; `.id` extrae la propiedad `id` de cada uno. En PowerShell, la misma pregunta se escribe `(Get-Content pedidos.json -Raw -Encoding UTF8 | ConvertFrom-Json) | Where-Object estado -eq pagado | ForEach-Object id`, que es la tubería de objetos del capítulo seis.

*Diagrama: **Un filtro de `jq` es una tubería.** El documento entra a la izquierda; `.[]` lo abre en tres pedidos; `select(...)` descarta el que no está pagado; `.id` toma de cada uno solo el número. Lo que no pasa un paso, no llega al siguiente.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/07-procesar-texto.html#07-diagrama-5))

Unos pocos filtros bastan para casi todo lo cotidiano. Con `pedidos.json`:

- `.[0].cliente` da la propiedad `cliente` del primer pedido: `"Renata Ortiz"`.
- `length` da cuántos elementos tiene la lista: `3`.
- `map(.total) | add` arma una lista con los totales y los suma: `313.4`.
- `.[].lineas[].sku` da todos los productos de todas las líneas: cinco códigos.
- `.[] | "\(.id) \(.cliente)"` arma un texto por pedido, como `59521 Renata Ortiz` (con `-r`, sin comillas).

Tres opciones lo hacen amigo de las otras herramientas. `-r` (*raw*) imprime los textos sin comillas, listos para pasarlos a `sort` o `uniq -c`. `-c` imprime cada resultado compacto, en una línea. Y los formatos `@csv` y `@tsv` convierten una lista en una fila de CSV o de tabuladores, que es el puente de vuelta al mundo de `cut` y `awk`:

```
jq -r '.[].lineas[].sku' pedidos.json | sort | uniq -c | sort -nr
jq -r '.[] | [.id, .cliente, .total] | @csv' pedidos.json
```

Un aviso sobre los números: JSON y `jq` los manejan en coma flotante, y a veces un cálculo muestra una cola de decimales (la suma de las dos líneas del primer pedido, 13,9 + 2 × 79,9, da `173.70000000000002`). No es un error de `jq`, es cómo los computadores guardan los decimales; para dinero conviene redondear o trabajar con centavos.

Dónde está `jq`: en macOS viene incluido desde la versión 15 (Sequoia); en versiones anteriores se instala con Homebrew. En Linux se instala con el gestor de paquetes (`apt install jq`) y en Windows con `winget install jqlang.jq`, como viste en el capítulo de [entorno y programas](https://aaramirez.github.io/linea-de-comandos/10-entorno-y-programas.html). Todos son la misma herramienta; el manual oficial, en el sitio de `jq`, es corto y está lleno de ejemplos.

### Práctica (en la terminal): Pregunta a `pedidos.json` cuáles pedidos están pagados y cuánto suman (opcional si no tienes `jq`)

Solo lectura. En Windows no necesitas instalar nada: PowerShell ya sabe leer JSON. En macOS 15 o posterior y en Linux, `jq` puede estar ya instalado: comprueba con `jq --version`; si no lo está, usa PowerShell (`pwsh`) o sigue de largo, porque el capítulo no depende de esta práctica.

```
# Windows
# Con PowerShell (no instala nada):
(Get-Content pedidos.json -Raw -Encoding UTF8 | ConvertFrom-Json) | Where-Object estado -eq pagado | ForEach-Object id
((Get-Content pedidos.json -Raw -Encoding UTF8 | ConvertFrom-Json) | Measure-Object total -Sum).Sum
# Con jq, solo si ya lo tienes (en Git Bash o WSL):
jq '.[] | select(.estado == "pagado") | .id' pedidos.json
jq 'map(.total) | add' pedidos.json

# macOS y Linux
jq --version
jq '.[] | select(.estado == "pagado") | .id' pedidos.json
jq 'map(.total) | add' pedidos.json
```

**Qué observar:** que la primera pregunta da `59530` y `60234` (el pedido `59521` está entregado, no pagado) y que la suma de los tres totales es `313.4` (en PowerShell con coma decimal si tu Windows está en español: `313,4`). Fíjate en que nunca dijiste «corta la tercera columna»: pediste las cosas por **nombre** (`estado`, `id`, `total`), como en PowerShell. Eso es lo que `jq` y los objetos tienen en común y lo que `cut` y `awk` no pueden hacer.

## Cuándo pasar a un lenguaje de programación

Una tubería de `cut`, `sort` y `uniq` es insuperable para contestar una pregunta puntual sobre un archivo. Pero tiene un techo, y vale la pena reconocerlo antes de chocar con él. Estas son las señales de que llegó la hora de escribir un **script** o de pasar a un lenguaje general como Python:

- **La línea ya no cabe en una pantalla**, o necesitas leerla dos veces para entenderla. Si el próximo que la lea eres tú el mes que viene, ya es demasiado.
- **El dato no es una tabla simple**: comillas, saltos de línea dentro de un campo, JSON con varios niveles, fechas con zonas horarias.
- **Necesitas decidir y repetir con cuidado**: si pasa esto, haz aquello, y si falla, avisa. Eso son scripts, como los de [PowerShell](https://aaramirez.github.io/linea-de-comandos/12-scripts-de-powershell.html) y [Bash](https://aaramirez.github.io/linea-de-comandos/13-scripts-de-bash.html).
- **Necesitas pruebas, o va a correr sin que nadie mire**: un trabajo programado que falla en silencio es peor que uno que no existe (el tema de [scripts robustos](https://aaramirez.github.io/linea-de-comandos/14-scripts-robustos.html)).
- **El resultado va a otra persona** y tiene que ser exacto: cifras con formato, totales que cuadran, números con redondeo y no con una cola de decimales.

*Diagrama: **Cuándo quedarse en la tubería y cuándo cambiar.** Cinco preguntas en orden. Mientras la respuesta sea «no», la tubería de una línea alcanza. Cada «sí» apunta a la herramienta que corresponde: una que entienda el formato, un script con decisiones y errores, o un lenguaje de programación para lo que va a vivir mucho tiempo.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/07-procesar-texto.html#07-diagrama-6))

No es un fracaso pasar de una tubería a un script: es la misma lógica, con más espacio. De hecho, el reporte del mes que armas al final del curso usa **las mismas herramientas** de este capítulo dentro de un script (`cut`, `sort`, `uniq -c` y `awk` en Bash; `Import-Csv` y `Group-Object` en PowerShell), con la limpieza del `\r` y el formato exacto que la tubería suelta no tiene. Y cuando el trabajo crece más, Python (cuyo curso, [Programación con Python](https://aaramirez.github.io/programacion-python/temario.html), está en el temario de la biblioteca) lee CSV y JSON con bibliotecas que entienden comillas y estructura. La regla práctica de quienes trabajan a diario con esto: la tubería para explorar, el script para repetir, el lenguaje para lo que va a durar.

> **En la práctica.** En una tienda en línea, el registro del servidor es la primera pista cuando algo anda mal. Un equipo de ventas a empresas sabe que la semana pasada se avisó de una promoción de Navidad en la página `/promo-navidad` y quiere comprobar si funciona. Una sola línea contesta:
>
> `grep ' 404 ' servidor.log | cut -d' ' -f7 | sort | uniq -c | sort -nr`
>
> La respuesta: 16 peticiones a `/promo-navidad` terminaron en error 404, la mayor cantidad entre las cinco rutas que fallaron (siguen `/favicon.ico` con 14 y `/producto/SKU-99999` con 10). Es decir, los clientes **buscan** la promoción y la página no existe. Nadie abrió una hoja de cálculo: se filtró, se cortó, se ordenó y se contó, y el resultado es un dato accionable para el equipo web.

## Lo que te llevas

Ordenar, contar y cortar son tres verbos que convierten un registro en un reporte: `cut` extrae una columna, `sort` junta las iguales, `uniq -c` las cuenta y `sort -nr` pone arriba la mayor. `tr` cambia caracteres y `sed 's/a/b/'` cambia frases; `awk` agrega lo que a los otros les falta: calcular, con patrones, `NR`, `NF`, arreglos asociativos y `END`. `jq` hace con JSON lo que `cut` y `awk` hacen con columnas. Y todo texto tiene límites: una coma entre comillas, el `\r` de Windows y los acentos que ocupan más de un byte; cuando el dato los tiene, se cambia de herramienta (`Import-Csv`, `jq`, un script o Python), no de tubería. El siguiente capítulo, [usuarios y permisos](https://aaramirez.github.io/linea-de-comandos/08-usuarios-y-permisos.html), vuelve al sistema: quién eres para el equipo y quién puede leer cada archivo. El reporte del mes que usa todo esto está en [scripts robustos](https://aaramirez.github.io/linea-de-comandos/14-scripts-robustos.html).

## Pruébate

### Pruébate

- **¿Por qué `uniq -c` casi siempre va después de `sort`?**
  Respuesta: Porque `uniq` solo junta líneas repetidas que están una pegada a la otra. Sin ordenar, las iguales quedan dispersas y cada aparición se cuenta como un grupo de una línea.
- **¿Qué da `cut -d' ' -f7 servidor.log | sort | uniq -c | sort -nr | head`?**
  Respuesta: Las diez rutas más pedidas con su cuenta, de mayor a menor. La primera es `/producto/SKU-00088` con 172 peticiones, y el 7 es el campo de la ruta cuando el registro se separa por espacios.
- **¿Qué diferencia hay entre `sed 's/,/;/'` y `sed 's/,/;/g'`?**
  Respuesta: Sin `g` cambia solo la primera coma de cada línea; con `g` (*global*) cambia todas.
- **En `awk -F, 'NR>1 {t[$2]+=$3} END {for (v in t) print v, t[v]}'`, ¿para qué sirven `NR>1` y `END`?**
  Respuesta: `NR>1` salta la cabecera del CSV (la línea 1) y `END` hace que el `for` corra una sola vez, después de leer todas las líneas, cuando los totales ya están completos.
- **¿Por qué `cut -d, -f4` falla con `"Hotel Mirador, S.A."`?**
  Respuesta: Porque `cut` parte por todas las comas y no sabe de comillas: ese nombre se reparte en dos campos y las columnas siguientes se corren una posición.
- **¿Cómo quitas los finales de línea de Windows de un archivo, de forma que funcione en macOS y en Linux?**
  Respuesta: Con `tr -d '\r' < archivo`. `sed 's/\r$//'` solo funciona con el `sed` de GNU: el de macOS no entiende `\r`.

## Para investigar

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué hace la opción `-k` de `sort` con dos números, como `-k2,2`, y en qué se diferencia de `-k2`?
   Pista: busca «sort -k start,end coreutils».
2. ¿Qué hace la opción `--csv` de `gawk` (desde la versión 5.3) y en qué se diferencia de `FPAT`?
   Pista: busca «gawk 5.3 --csv».
3. ¿Cómo se escribe en Miller la suma del monto por vendedor del CSV de ventas, sin contar columnas?
   Pista: busca «Miller mlr stats1 group-by».
4. ¿Qué hacen `csvcut`, `csvgrep` y `csvstat` de csvkit y por qué no se confunden con una coma dentro de comillas?
   Pista: busca «csvkit csvcut csvstat tutorial».
5. ¿Qué hace `jq` con los números muy grandes o muy pequeños, y por qué?
   Pista: busca «jq numbers double precision floating point».

## Para saber más

### Para saber más

- [Manual de jq](https://jqlang.github.io/jq/manual/) · todos los filtros, con ejemplos, en inglés
- [Manual de GNU awk (gawk)](https://www.gnu.org/software/gawk/manual/gawk.html) · el lenguaje completo y sus extensiones, en inglés
- [Manual de GNU sed](https://www.gnu.org/software/sed/manual/sed.html) · direcciones, sustituciones y expresiones regulares, en inglés
- [Página de manual de sort (Linux)](https://man7.org/linux/man-pages/man1/sort.1.html) · todas las opciones de -k, -n y -t, en inglés
- [RFC 4180: el formato de los CSV](https://www.rfc-editor.org/rfc/rfc4180) · qué dice el estándar sobre las comillas, en inglés
- [Data Wrangling, The Missing Semester of Your CS Education (MIT)](https://missing.csail.mit.edu/2020/data-wrangling/) · tuberías de texto con sed, awk y sort, en inglés

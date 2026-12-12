---
titulo: "PowerShell piensa en objetos"
curso: "Línea de comandos y PowerShell"
posicion: "Capítulo 06 de 14"
url: https://aaramirez.github.io/linea-de-comandos/06-powershell-y-los-objetos.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# PowerShell piensa en objetos

*En el capítulo anterior, por la tubería viajaba texto y cada comando tenía que adivinar dónde terminaba una columna y empezaba otra. PowerShell hace otra apuesta: entre un comando y el siguiente pasan objetos, cosas con propiedades que tienen nombre. Eso cambia la forma de escribir: en vez de cortar por posiciones, pides el dato por su nombre. Con el CSV de ventas de noviembre de `oficina/` vas a filtrar, ordenar, agrupar y sumar sin contar una sola columna, y a ver por qué `Format-Table` va siempre al final.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/linea-de-comandos/06-powershell-y-los-objetos.html.

El material de Computación está en proceso de curado: puede tener errores.

## Verbo-sustantivo: cómo adivinar el nombre de un cmdlet con `Get-Command`

> **Imagínalo así.** Piensa en una biblioteca donde todos los libros se titulan «Verbo + cosa»: *Obtener Archivo*, *Borrar Archivo*, *Obtener Proceso*, *Detener Proceso*. Si sabes qué quieres hacer y sobre qué, el título casi se adivina; no hace falta memorizar un catálogo de nombres sueltos como `ls`, `rm` o `ps`. PowerShell nombra así a todas sus herramientas.

Un **cmdlet** (*cmdlet*, pronunciado «comandlet», de *command* y el sufijo *-let*, «pequeño») es el comando propio de PowerShell. Su nombre tiene siempre la forma **Verbo-Sustantivo**, con un guion en medio y el sustantivo **en singular**: `Get-ChildItem` (obtener los hijos de una carpeta), `Set-Location` (cambiar de lugar), `Remove-Item` (borrar un elemento), `Import-Csv` (traer un archivo **CSV**, *comma-separated values*, valores separados por comas). Microsoft mantiene una lista corta de **verbos aprobados** (*approved verbs*; en PowerShell 7 son unos cien; `Get-Verb` los muestra) para que `Get`, `Set`, `New`, `Remove`, `Start` o `Stop` signifiquen lo mismo en todos los módulos. Eso es lo que hace adivinable el nombre.

*Diagrama: **Un nombre que se adivina.** Arriba, la anatomía de `Get-ChildItem`: el verbo dice qué haces y el sustantivo sobre qué. Abajo, una cuadrícula de verbos por sustantivos con los cmdlets que existen: el mismo verbo se repite con distintos sustantivos, y el mismo sustantivo con distintos verbos. Los casilleros vacíos no existen.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/06-powershell-y-los-objetos.html#06-diagrama-1))

Si quieres «ver los procesos», el verbo es `Get` y el sustantivo `Process`: `Get-Process`. Si quieres «detener» uno, `Stop-Process`. Cuando no sabes el nombre, **`Get-Command`** lo busca por el nombre, por el verbo o por el sustantivo y admite el comodín `*`:

```
Get-Command *-Csv
Get-Command -Noun Process
Get-Command -Verb Stop
```

La primera pregunta, «¿qué cmdlets terminan en `-Csv`?», responde `ConvertFrom-Csv`, `ConvertTo-Csv`, `Export-Csv` e `Import-Csv`: la familia completa de leer y escribir CSV, con solo un sustantivo. La segunda lista los cmdlets que tocan procesos (`Debug-Process`, `Get-Process`, `Start-Process`, `Stop-Process` y `Wait-Process`). `Get-Command` también encuentra **programas externos**: `Get-Command git` muestra un `Application` en vez de un `Cmdlet`.

Para entender cómo se usa uno, **`Get-Help`** muestra su manual: `Get-Help Get-ChildItem -Examples` imprime solo los ejemplos. Dos hábitos ayudan mucho: pulsar **Tab** después de escribir un nombre parcial (`Get-Chi` y Tab completa `Get-ChildItem`) y pulsar Tab después de un guion para ver los parámetros que acepta.

Escribir `Get-ChildItem` entero cansa, así que PowerShell trae **alias** (*aliases*, apodos): `ls`, `dir` y `gci` son `Get-ChildItem`; `cat` es `Get-Content`; `cd` es `Set-Location`; `rm` es `Remove-Item`; `?` es `Where-Object` y `%` es `ForEach-Object`; `sort`, `select`, `group` y `measure` son `Sort-Object`, `Select-Object`, `Group-Object` y `Measure-Object`. Son cómodos para escribir en la terminal; en un script conviene el nombre completo, que se lee solo. Un detalle según el sistema: en Windows, `ls` y `cat` son alias; **en macOS y Linux, PowerShell quita varios alias** (`ls`, `cp`, `mv`, `rm`, `cat`, `man`, `mount`, `ps`, `sort`, `tee`, `diff`, `sleep`, `rmdir`, `kill` y `clear`, entre otros) para que corra el programa nativo del sistema. Allí `ls` es el `ls` de siempre, que entrega texto, no objetos, y `sort` es el `sort` de Unix, no `Sort-Object`. Por eso, en este capítulo, escribimos los nombres completos de los cmdlets.

## Por la tubería pasan objetos, no texto: `Get-Member` para ver qué traen

> **Imagínalo así.** Compara dos formas de pasarle a un colega los datos de un empleado. Una es **fotografiar una hoja impresa** y mandarla: el colega tiene que mirar la foto y leer «el cuarto renglón es el sueldo»; si la hoja cambia de formato, se equivoca. La otra es entregarle **la ficha del empleado**: una carpeta con etiquetas (*Nombre*, *Sueldo*, *Fecha de ingreso*) donde cada dato se pide por su etiqueta. El texto de Bash es la fotografía; el objeto de PowerShell es la ficha.

Un **objeto** (*object*) es un dato con **propiedades** (*properties*), que son cosas que **tiene** (un archivo tiene `Name`, `Length` y `LastWriteTime`) y **métodos** (*methods*), que son cosas que **sabe hacer** (copiarse, borrarse, convertirse a mayúsculas). Casi todo lo que PowerShell devuelve es un objeto de .NET, la plataforma de programación de Microsoft sobre la que está construido. Cada objeto tiene un **tipo**, un nombre que dice qué clase de cosa es: un archivo es `System.IO.FileInfo`.

*Diagrama: **Texto frente a objetos.** A la izquierda (Bash), `ls -l` entrega una línea de texto y `sort -k5 -n` tiene que contar columnas para hallar el tamaño, que está en el campo 5. A la derecha (PowerShell), `Get-ChildItem` entrega un objeto y `Sort-Object Length` pide la propiedad por su nombre. Si cambia el formato, la cuenta de columnas se rompe; el nombre no.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/06-powershell-y-los-objetos.html#06-diagrama-2))

**`Get-Member`** (alias `gm`) responde a la pregunta «¿qué trae este objeto?». Se le pasa el objeto por la tubería:

```
Get-Item notas.txt | Get-Member
Get-Item notas.txt | Get-Member -MemberType Property
```

El primer comando imprime el tipo (`TypeName: System.IO.FileInfo`) y una tabla con todos los **miembros** (*members*, el nombre general de propiedades y métodos): unos diecisiete de tipo propiedad (`Attributes`, `CreationTime`, `Extension`, `FullName`, `IsReadOnly`, `LastWriteTime`, `Length`, `Name`...) y varios métodos (`CopyTo`, `Delete`, `MoveTo`, `OpenText`...). La columna `Definition` dice el tipo de cada propiedad y si se puede **leer y escribir** (`{get;set;}`, como `IsReadOnly`) o solo **leer** (`{get;}`, como `Length`: el tamaño no se cambia por decreto, cambia cuando cambias el contenido). Lo que enseña la tabla de `Get-Item` cuando lo escribes solo (`Mode`, `LastWriteTime`, `Length` y `Name`) es **una selección**: PowerShell muestra cuatro columnas, pero el objeto trae muchas más. El laboratorio de esta sección te deja abrir un objeto y mirarlo entero.

> **Laboratorio interactivo: Inspector de objetos: pasa un archivo por la tubería y despliega sus propiedades y métodos**
>
> Elige un archivo de `oficina/`, mira cuántas propiedades y métodos tiene, marca las que quieras y fíjate en el comando que las pide y en su resultado real, calculado por la terminal simulada.
>
> Un archivo es un objeto con muchas propiedades; la tabla de `Get-ChildItem` solo enseña unas pocas. Marca las que quieras y mira el comando que las pide y su resultado real en la terminal simulada. Las propiedades con **{get;set;}** se pueden cambiar; las que solo tienen **{get;}** solo se leen.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/06-powershell-y-los-objetos.html#06-lab-1

Para **leer una propiedad** se usa el punto: `(Get-Item notas.txt).Length` da `174`. Para **llamar a un método** se usa el punto y paréntesis, aunque no lleve argumentos: `'servidor.log'.ToUpper()` da `SERVIDOR.LOG` (un texto también es un objeto, de tipo `System.String`, con sus métodos), y `(Get-Item notas.txt).LastWriteTime.AddDays(7)` da la fecha de modificación más siete días (la fecha, a su vez, es otro objeto: `System.DateTime`). Cuidado con los métodos que **cambian cosas**: `(Get-Item notas.txt).Delete()` borra el archivo, sin papelera. Para ese tipo de acción se prefiere el cmdlet (`Remove-Item`), que tiene `-WhatIf`.

Dentro de una tubería, la variable **`$_`** (también `$PSItem`) es **el objeto que está pasando en ese momento**; la usarás enseguida. Y los programas externos siguen devolviendo texto: `ipconfig` o `git log` entregan líneas, y PowerShell las trata como cadenas (*strings*). Por eso conviene preferir los cmdlets: cuando existe uno, entrega objetos; cuando no, se vuelve a cortar texto como en el capítulo anterior.

## Filtrar, elegir, ordenar y agrupar: `Where-Object`, `Select-Object`, `Sort-Object` y `Group-Object`

Cuatro cmdlets resuelven la mayoría de las preguntas sobre una lista de objetos, y los cuatro reciben objetos y entregan objetos. Para ver las columnas con sentido, esta sección usa el CSV de ventas de noviembre; en tu carpeta está en `ventas/` desde el capítulo de [crear, copiar, mover y borrar](https://aaramirez.github.io/linea-de-comandos/03-archivos-y-carpetas.html). **`Import-Csv`** lo convierte en objetos: **una fila es un objeto**, y **cada columna del encabezado es una propiedad** (`fecha`, `vendedor`, `monto`, `cliente`, `sku`, `cantidad`).

```
Import-Csv ventas/ventas-2026-11.csv | Get-Member -MemberType NoteProperty
```

Dos avisos de partida. El primero: **todo llega como texto**, también `monto` (la tabla de `Get-Member` dice `NoteProperty string monto=7.90`). Hay que convertirlo para comparar o ordenar como número, y el cambio de tipo se escribe con el tipo entre corchetes: `[decimal]$_.monto`. El segundo: los nombres de propiedad no distinguen mayúsculas, y los de las columnas son los del encabezado del archivo, tal cual.

**`Where-Object`** (alias `?`) **filtra**: se queda con los objetos que cumplen una condición. Tiene dos formas. La corta sirve para una comparación sencilla: `Where-Object vendedor -eq 'Ximena Prado'`. La larga, con llaves y `$_`, admite lo que sea, como convertir el monto a número o combinar condiciones con `-and`:

```
Import-Csv ventas/ventas-2026-11.csv | Where-Object vendedor -eq 'Ximena Prado'
Import-Csv ventas/ventas-2026-11.csv | Where-Object { [decimal]$_.monto -gt 400 -and [int]$_.cantidad -ge 5 }
```

Los operadores de comparación son palabras con guion (`-eq`, `-ne`, `-gt`, `-lt`, `-ge`, `-le`, `-like`, `-match`...), porque `>` y `=` ya significan redirección y asignación; el capítulo de [scripts de PowerShell](https://aaramirez.github.io/linea-de-comandos/12-scripts-de-powershell.html) los repasa. Hay 11 ventas de noviembre de más de 400 dólares.

**`Select-Object`** (alias `select`) **elige**: se queda con unas propiedades, o con los primeros o los últimos objetos. `-First 3` y `-Last 3` recortan; `-Property fecha, vendedor, monto` (o, simplemente, `fecha, vendedor, monto`) deja solo esas columnas; `-Unique` elimina repetidos; y **`-ExpandProperty cliente`** hace algo distinto y muy útil: en lugar de objetos con una propiedad, devuelve **el valor mismo**, una lista de textos. Con ella, `Import-Csv ... | Select-Object -ExpandProperty cliente` entrega los nombres de los clientes como una lista simple, que se puede pasar a otro comando o contar.

**`Sort-Object`** (alias `sort`) **ordena** por una o varias propiedades; `-Descending` invierte. Aquí aparece la trampa del primer aviso. Ordenar por `monto` sin convertirlo ordena **como texto**, carácter por carácter: `958.80` sale primero y enseguida `94.80` (dos veces), porque, como caracteres, `9` es mayor que `8` y el orden es descendente (el `8` de `814.80`). La corrección es ordenar por una **expresión**: `Sort-Object { [decimal]$_.monto } -Descending`, que convierte antes de comparar.

```
Import-Csv ventas/ventas-2026-11.csv | Sort-Object monto -Descending | Select-Object -First 3 vendedor, monto
Import-Csv ventas/ventas-2026-11.csv | Sort-Object { [decimal]$_.monto } -Descending | Select-Object -First 3 vendedor, monto
```

La primera línea, ordenando como texto, da `958.80`, `94.80`, `94.80`: dos ventas de 94,80 por delante de una de 814,80. La segunda da `958.80`, `814.80`, `799.00`, las tres ventas más grandes del mes. Es un error silencioso, y por eso conviene comprobar con un ojo humano el primer resultado de cualquier orden.

**`Group-Object`** (alias `group`) **agrupa**: reúne los objetos que comparten el valor de una propiedad y devuelve **un objeto por grupo**, con tres propiedades: `Count` (cuántos), `Name` (el valor común) y `Group` (los objetos del grupo). Con `-NoElement` omite `Group` y deja solo la cuenta:

```
Import-Csv ventas/ventas-2026-11.csv | Group-Object vendedor
Import-Csv ventas/ventas-2026-11.csv | Group-Object cliente -NoElement | Sort-Object Count -Descending
```

La primera reparte las 60 ventas: Camilo Leiva 13, Gabriela Núñez 15, Mateo Ortega 14 y Ximena Prado 18 (suman 60). La segunda cuenta las ventas por cliente: «Hotel Mirador, S.A.» y Oficinas San Rafael con 13 cada una, Colegio Los Cedros con 10, Librería Centro y Restaurante El Puerto con 9 y Constructora Bellavista con 6. Es el `sort | uniq -c | sort -nr` del capítulo anterior, pero sin cortar ninguna columna, y sin que la coma de «Hotel Mirador, S.A.» le haga daño.

> **Laboratorio interactivo: La misma pregunta en Bash y en PowerShell, lado a lado: qué hay que cortar con texto y qué se pide por nombre con objetos**
>
> Elige una pregunta sobre el CSV de ventas. A la izquierda, la respuesta en Bash con texto; a la derecha, en PowerShell con objetos; las dos se ejecutan en la terminal simulada. En la última pregunta eliges una columna y ves en cuántas filas Bash se equivoca.
>
> Los dos lados trabajan sobre el mismo archivo, `ventas/ventas-2026-11.csv` (60 ventas), dentro de la terminal simulada. Elige una pregunta y compara qué hay que decirle a cada shell: a Bash, dónde cortar; a PowerShell, cómo se llama el dato. En la última pregunta, elige una columna y mira dónde Bash se equivoca.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/06-powershell-y-los-objetos.html#06-lab-2

Por último, **`ForEach-Object`** (alias `%`) ejecuta un bloque **una vez por objeto**, con `$_` como el objeto actual. Es la pieza que permite hacer lo que ningún cmdlet hace solo, como el cálculo de la siguiente sección.

## Calcular: `Measure-Object` y las propiedades calculadas

**`Measure-Object`** (alias `measure`) **calcula** sobre una propiedad numérica: `-Sum` (suma), `-Average` (promedio), `-Minimum`, `-Maximum`, y sin propiedad cuenta objetos. Con el CSV de noviembre:

```
Import-Csv ventas/ventas-2026-11.csv | Measure-Object monto -Sum -Average -Maximum -Minimum
```

El resultado es un objeto con `Count : 60`, `Sum : 12212.3` (dólares: el total del mes), `Average` cerca de `203.54`, `Maximum : 958.8` y `Minimum : 7.9`. Aunque `monto` sea texto, `Measure-Object` lo convierte a número por ti. Ojo con la **configuración regional** (*locale* o *culture*, las preferencias de idioma y de formato de números y fechas de tu sistema): en un sistema en español, PowerShell muestra el resultado con coma decimal (`12212,3`), y el valor es el mismo. Para contar líneas o palabras de un texto, `Measure-Object -Line -Word -Character` hace de `wc`.

Falta **sumar por vendedor**, que combina tres piezas: agrupar, sumar dentro de cada grupo y presentar el resultado. Cada grupo tiene en su propiedad `Group` los objetos de ese vendedor, y se le puede preguntar a ese subconjunto con otro `Measure-Object`:

```
Import-Csv ventas/ventas-2026-11.csv |
    Group-Object vendedor |
    ForEach-Object {
        [pscustomobject]@{
            Vendedor = $_.Name
            Ventas   = $_.Count
            Total    = ($_.Group | Measure-Object monto -Sum).Sum
        }
    } |
    Sort-Object Total -Descending
```

(Una barra vertical al final de una línea permite seguir en la siguiente; en la terminal se puede pegar tal cual o escribir todo en una línea.) Se lee: «toma las ventas; agrúpalas por vendedor; **para cada grupo**, crea un objeto nuevo con tres propiedades (el nombre del grupo, cuántas ventas y la suma del monto de sus objetos); ordénalos de mayor a menor total». El resultado es la tabla del mes:

```
Vendedor       Ventas    Total
--------       ------    -----
Ximena Prado       18 4133.200
Gabriela Núñez     15 3587.200
Mateo Ortega       14 2319.400
Camilo Leiva       13 2172.500
```

Los ceros de más son de la presentación en tabla, que alinea los decimales (según tu configuración regional puede verse `4133,20` o `4133.200`): el valor es 4.133,20 dólares. **`[pscustomobject]@{ ... }`** crea un objeto nuevo a partir de una **tabla hash** (*hashtable*, la lista de pares `nombre = valor`), y esas propiedades pasan a ser las columnas de la tabla. Es la receta para fabricar un objeto con las propiedades que quieras.

*Diagrama: **Los objetos que pasan por cada tubo.** `Import-Csv` entrega 60 objetos (uno por venta); `Group-Object vendedor` los reparte en 4 grupos; `ForEach-Object` fabrica un objeto nuevo por grupo con el total; `Sort-Object Total -Descending` los ordena. Ni una sola vez se dijo en qué columna estaba cada dato: solo su nombre.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/06-powershell-y-los-objetos.html#06-diagrama-3))

Cuando lo que se necesita es **mostrar una propiedad nueva** sin fabricar un objeto aparte, `Select-Object` acepta una **propiedad calculada** (*calculated property*): una tabla hash con un `Name` (cómo se llamará la columna) y una `Expression` (un bloque que la calcula, con `$_` como el objeto actual):

```
Get-ChildItem ventas | Select-Object Name, @{ Name = 'KB'; Expression = { [math]::Round($_.Length / 1KB, 1) } }
```

La columna `KB` aparece junto a `Name` con el tamaño en kilobytes, redondeado a un decimal: 3,1 y 3,4 y 3,8 para los tres CSV. (`1KB` es una constante de PowerShell que vale 1024; `[math]::Round` es un método estático de .NET.) Las abreviaturas `n` y `e` valen por `Name` y `Expression`.

## Datos que entran y salen: `Import-Csv`, `Export-Csv`, `ConvertTo-Json` y `ConvertFrom-Json`

Dos formatos de texto son los más comunes para intercambiar datos, y PowerShell sabe leer y escribir los dos.

El **CSV** tiene una fila por registro y una columna por dato; ya lo usaste con `Import-Csv`. Su par es **`Export-Csv`**, que escribe los objetos que le lleguen como filas, con el nombre de las propiedades como encabezado:

```
Get-ChildItem ventas | Select-Object Name, Length | Export-Csv -Path lista.csv
Get-Content lista.csv
```

La primera línea crea `lista.csv` (un archivo nuevo en `oficina`: bórralo al terminar). El contenido real, en PowerShell 7, empieza con `"Name","Length"` y sigue con una fila por archivo; **todos los campos van entre comillas** por omisión, y con `-UseQuotes AsNeeded` solo los que lo necesitan. En Windows PowerShell 5.1 hay dos diferencias: añade al principio una línea `#TYPE System.Management.Automation.PSCustomObject` (se evita con `-NoTypeInformation`) y escribe en **ASCII** (*American Standard Code for Information Interchange*, un juego de 128 caracteres sin tildes ni eñes) por omisión: «Núñez» queda como `N??ez`. Con `-Encoding UTF8` (**UTF-8**, la codificación que representa bien tildes y eñes) se arregla. En un CSV de Excel en español, el separador suele ser el punto y coma y no la coma: `Import-Csv -Delimiter ';'` lo lee, o `-UseCulture`, que usa el separador de tu configuración regional.

El **JSON** (*JavaScript Object Notation*) guarda datos **anidados**: objetos dentro de objetos y listas. Es el formato de los pedidos de la tienda, `pedidos.json`, donde cada pedido trae una lista de líneas. **`ConvertFrom-Json`** convierte el texto en objetos; las listas anidadas quedan como propiedades que contienen más objetos:

```
(Get-Content pedidos.json -Raw -Encoding UTF8 | ConvertFrom-Json) | Select-Object id, cliente, estado, total
(Get-Content pedidos.json -Raw -Encoding UTF8 | ConvertFrom-Json) | Where-Object estado -eq 'pagado' | Select-Object -ExpandProperty id
((Get-Content pedidos.json -Raw -Encoding UTF8 | ConvertFrom-Json) | Measure-Object total -Sum).Sum
```

La primera tabla lista los tres pedidos: 59521 (entregado, 173,7), 59530 (pagado, 48,9) y 60234 (pagado, 90,8). La segunda deja los dos **pagados**, `59530` y `60234`; y la tercera suma los totales: `313.4`. El `-Raw` hace que `Get-Content` entregue el archivo como **un solo texto** y no como una lista de líneas, que es lo que `ConvertFrom-Json` espera. Hay dos detalles que sirven para las dos versiones de PowerShell (la sección de más abajo los explica): `-Encoding UTF8`, para que las tildes («Martina García») se lean bien, y los **paréntesis** alrededor de la lectura, para que la lista llegue pedido por pedido a lo que sigue. La operación inversa, **`ConvertTo-Json`**, convierte objetos en texto JSON, por ejemplo para mandarlos a otro programa. Su límite es la **profundidad** (`-Depth`): por omisión baja dos niveles, y si hay más anidamiento corta y avisa con una advertencia; se sube con `-Depth 5`.

*Diagrama: **Datos que entran y salen.** El CSV y el JSON entran por `Import-Csv` y `ConvertFrom-Json` y se vuelven objetos; salen por `Export-Csv` y `ConvertTo-Json`. En el centro, los objetos se filtran, ordenan y agrupan sin saber de qué formato vinieron. Abajo, tres cuidados.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/06-powershell-y-los-objetos.html#06-diagrama-4))

Hay una regla de nombres que ayuda a recordar cuál es cuál: **`Import` y `Export`** leen y escriben **archivos**; **`ConvertTo` y `ConvertFrom`** convierten **texto en memoria** (de ahí `ConvertFrom-Csv`, que recibe un texto con coma y entrega objetos).

## Mostrar no es guardar: por qué `Format-Table` va siempre al final

PowerShell tiene tres cmdlets para **dar formato** a lo que se ve en la pantalla: `Format-Table` (en tabla, alias `ft`), `Format-List` (una propiedad por línea, alias `fl`) y `Format-Wide`. Sirven para elegir qué columnas mostrar o para ver todas las propiedades de un objeto (`Get-Item notas.txt | Format-List *`). Pero tienen una trampa que sorprende: **lo que devuelven no son tus datos**. Son «instrucciones de formato», objetos de otro tipo (de la familia `Microsoft.PowerShell.Commands.Internal.Format`) que solo saben dibujarse en la pantalla. Cuando un `Format-Table` queda en medio de la tubería, lo que viene después recibe esas instrucciones y no los archivos.

```
Get-ChildItem ventas | Format-Table Name, Length | Where-Object Length -gt 3600
Get-ChildItem ventas | Where-Object Length -gt 3600 | Format-Table Name, Length
```

La primera línea **no muestra nada**: `Where-Object` busca una propiedad `Length` en objetos que ya no son archivos y no la encuentra. La segunda, con el orden correcto (filtrar primero, dar formato **al final**), muestra el archivo de noviembre, que pesa 3.901 bytes. Con `Export-Csv` o `ConvertTo-Json` pasa lo mismo, y peor, porque no avisa: se guarda un archivo con las columnas del formato, no con las tuyas. La documentación de `Export-Csv` lo dice sin rodeos: no des formato a los objetos antes de mandarlos a `Export-Csv`.

*Diagrama: **Mostrar no es guardar.** Arriba, el orden correcto: filtrar, ordenar y, al final, `Format-Table`, que dibuja. Abajo, el orden equivocado: `Format-Table` convierte los archivos en instrucciones de formato y el `Where-Object` que sigue no encuentra `Length`. Para guardar se usa `Export-Csv` o `ConvertTo-Json`, nunca `Format-Table`.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/06-powershell-y-los-objetos.html#06-diagrama-5))

La regla es corta: **`Format-*` es lo último que escribes en la línea**, porque lo que sale de él ya no es un dato. Si necesitas el texto con el aspecto de la tabla (para guardarlo en un archivo de texto o mandarlo por correo), el cmdlet es `Out-String` (o `Out-File`, que escribe el texto de la pantalla en un archivo, también al final). Y los cmdlets que **muestran** y los que **guardan** se reparten el trabajo: `Format-*` y `Out-Host` para mirar; `Export-*`, `ConvertTo-*` y `Set-Content` para conservar.

### Práctica (en la terminal): Comprueba que dar formato en medio de la tubería rompe lo que sigue

Son dos comandos de solo lectura sobre los CSV de `ventas/`. Estás en la carpeta `oficina`. En macOS y Linux, entra primero a PowerShell con `pwsh`.

```
# Windows
Get-ChildItem ventas | Format-Table Name, Length | Where-Object Length -gt 3600
Get-ChildItem ventas | Where-Object Length -gt 3600 | Format-Table Name, Length

# macOS y Linux
pwsh
Get-ChildItem ventas | Format-Table Name, Length | Where-Object Length -gt 3600
Get-ChildItem ventas | Where-Object Length -gt 3600 | Format-Table Name, Length
exit
```

1. Corre la primera línea y fíjate en que no escribe nada.
2. Corre la segunda con el orden correcto.
3. En macOS y Linux, `exit` te saca de PowerShell y te devuelve a tu shell.

**Qué observar:** la primera línea no muestra ninguna fila y no da error; la segunda muestra `ventas-2026-11.csv` con su tamaño. Los dos comandos tienen las mismas piezas: solo cambia el orden. `Format-Table` convierte los objetos en texto de formato, y por eso lo que viene después ya no sabe qué es `Length`.

## PowerShell 7 en Windows, macOS y Linux

Hay **dos PowerShell** y conviene distinguirlos. **Windows PowerShell 5.1** (`powershell.exe`) viene instalado con Windows (es un componente del sistema y sigue su ciclo de soporte), está construido sobre .NET Framework 4.5 y solo corre en Windows; las novedades del lenguaje llegan a PowerShell 7. **PowerShell 7** (el programa se llama **`pwsh`**) es el actual: de código abierto, construido sobre .NET moderno, y corre en **Windows, macOS y Linux**. Se instalan lado a lado, no se pisan, y en este curso, cuando decimos «PowerShell», nos referimos al 7. Se ve cuál es el tuyo con `$PSVersionTable.PSVersion`: un número 5.1 es el de Windows; 7 o más, el nuevo.

Si tienes Windows no hace falta instalar nada: los cmdlets de este capítulo funcionan en 5.1 y en 7, con dos diferencias que ya viste en los comandos de JSON. Primera: al leer JSON, Windows PowerShell 5.1 entrega la lista completa como **un solo objeto**, y PowerShell 7 la desenrolla en un objeto por pedido; por eso se escribe `(Get-Content … | ConvertFrom-Json) | Where-Object …`, con paréntesis, que desenrollan la lista en las dos versiones (sin ellos, en 5.1 `Where-Object` no devuelve nada y `Measure-Object total -Sum` falla). Segunda: sin `-Encoding`, `Get-Content` lee en 5.1 con la codificación **ANSI** (*American National Standards Institute*; aquí, el nombre popular de la codificación antigua de Windows, de un byte por carácter), y un archivo UTF-8 como `pedidos.json` muestra «Martina GarcÃ­a»; en 7 el valor por omisión es UTF-8. Con `-Encoding UTF8` las dos versiones dan lo mismo. Pero en macOS y Linux sí se necesita PowerShell 7, y se instala así, según Microsoft (se muestran, no se piden en las prácticas, porque instalar cambia tu sistema):

- **Windows:** `winget install --id Microsoft.PowerShell --source winget` (instala la versión 7 al lado de la 5.1).
- **macOS:** con Homebrew, `brew install powershell`, o con el instalador `.pkg` que ofrece Microsoft.
- **Linux:** con el paquete de Microsoft para tu distribución (por ejemplo `sudo apt-get install -y powershell` en Debian y Ubuntu, después de registrar el repositorio de Microsoft), o `sudo snap install powershell --classic`.

Si prefieres no instalar, puedes seguir el capítulo con la terminal simulada de los laboratorios, y el [capítulo siguiente](https://aaramirez.github.io/linea-de-comandos/07-procesar-texto.html) da la misma suma con las herramientas de Bash. Entre las dos versiones hay pocas diferencias de lenguaje y varias de comportamiento. En 7: los operadores `&&` y `||` del capítulo anterior, el operador ternario (`condición ? si : no`), `ForEach-Object -Parallel`, y `>` y `Out-File` escriben **UTF-8 sin BOM** (*byte order mark*, una marca invisible al inicio del archivo) por omisión; en 5.1 escribían en UTF-16 (dos bytes por carácter). En macOS y Linux faltan los cmdlets que dependen de Windows (servicios, registro, WMI (*Windows Management Instrumentation*)), las rutas distinguen mayúsculas (`Notas.txt` y `notas.txt` son archivos distintos) y se usa `/` como separador. Los scripts se pueden declarar con `#Requires -Version 7` para que fallen claro si alguien los corre con 5.1.

> **En la práctica.** Cada primero de mes, alguien del equipo de ventas a empresas de Tienda Ejemplo pregunta «¿cuánto vendió cada uno?». Con una hoja de cálculo son diez minutos de fórmulas y filtros; con PowerShell, la línea de esta práctica tarda un segundo y se repite con otro mes cambiando solo el nombre del archivo. Más adelante en el curso esa línea se vuelve el corazón de un script que corre solo. Y como pide los datos por nombre (`vendedor`, `monto`), no se descompone si mañana el sistema exporta el CSV con las columnas en otro orden.

### Práctica (en la terminal): Suma las ventas de noviembre por vendedor, sin decir en qué columna está cada dato

Es de solo lectura. Estás en la carpeta `oficina`, y los CSV ya están en `ventas/` (los moviste en el capítulo de [crear, copiar, mover y borrar](https://aaramirez.github.io/linea-de-comandos/03-archivos-y-carpetas.html)). En macOS y Linux necesitas PowerShell 7 (`pwsh`); si no lo tienes, haz esta suma con Bash en el [capítulo siguiente](https://aaramirez.github.io/linea-de-comandos/07-procesar-texto.html).

```
# Windows
Import-Csv ventas/ventas-2026-11.csv | Group-Object vendedor | ForEach-Object { [pscustomobject]@{ Vendedor = $_.Name; Total = ($_.Group | Measure-Object monto -Sum).Sum } }
Import-Csv ventas/ventas-2026-11.csv | Group-Object vendedor | ForEach-Object { [pscustomobject]@{ Vendedor = $_.Name; Total = ($_.Group | Measure-Object monto -Sum).Sum } } | Sort-Object Total -Descending

# macOS y Linux
pwsh
Import-Csv ventas/ventas-2026-11.csv | Group-Object vendedor | ForEach-Object { [pscustomobject]@{ Vendedor = $_.Name; Total = ($_.Group | Measure-Object monto -Sum).Sum } }
Import-Csv ventas/ventas-2026-11.csv | Group-Object vendedor | ForEach-Object { [pscustomobject]@{ Vendedor = $_.Name; Total = ($_.Group | Measure-Object monto -Sum).Sum } } | Sort-Object Total -Descending
exit
```

1. Corre la primera línea de tu sistema: suma por vendedor, en el orden en que PowerShell agrupa.
2. Corre la segunda: lo mismo, ordenado de mayor a menor total.
3. Cambia `monto` por `cantidad` en la primera línea y mira qué pasa.

**Qué observar:** los cuatro totales del mes: Ximena Prado 4133,2, Gabriela Núñez 3587,2, Mateo Ortega 2319,4 y Camilo Leiva 2172,5 (con coma o con punto, y con ceros de más, según tu configuración regional), que suman los 12.212,30 del mes. Y que **nunca dijiste en qué columna estaba cada dato, solo su nombre**: `vendedor`, `monto`. Con `cantidad` el mismo molde suma unidades en lugar de dólares: no se cambió la tubería, solo un nombre.

### Práctica (en la terminal): Lista los cinco procesos que más memoria usan

Solo lectura: mira lo que corre en tu equipo y no cambia nada. Los nombres y las cifras que veas dependen de tu equipo. En macOS y Linux, entra primero a PowerShell con `pwsh`.

```
# Windows
Get-Process | Sort-Object WorkingSet -Descending | Select-Object -First 5 Name, WorkingSet
Get-Process | Sort-Object WorkingSet -Descending | Select-Object -First 5 Name, @{ Name = 'MB'; Expression = { [math]::Round($_.WorkingSet / 1MB) } }

# macOS y Linux
pwsh
Get-Process | Sort-Object WorkingSet -Descending | Select-Object -First 5 Name, WorkingSet
Get-Process | Sort-Object WorkingSet -Descending | Select-Object -First 5 Name, @{ Name = 'MB'; Expression = { [math]::Round($_.WorkingSet / 1MB) } }
exit
```

1. Corre la primera línea: los cinco procesos con más memoria, en bytes.
2. Corre la segunda: lo mismo, con una columna calculada en megabytes.

**Qué observar:** que ordenaste por una propiedad (`WorkingSet`, la memoria física que usa el proceso) **sin saber cómo se imprime** la tabla ni en qué columna está. En la segunda línea, además, fabricaste una columna nueva con una propiedad calculada. Lo mismo, con texto, habría pedido `ps aux | sort -k6 -nr | head -5` y contar columnas.

## Lo que te llevas

Cuando los datos viajan como objetos, se piden por nombre y no se cortan por posición. Un cmdlet se llama Verbo-Sustantivo y `Get-Command` lo encuentra. Por la tubería de PowerShell pasan objetos con propiedades y métodos, y `Get-Member` dice cuáles. `Where-Object` filtra, `Select-Object` elige, `Sort-Object` ordena, `Group-Object` agrupa, `Measure-Object` calcula y `ForEach-Object` hace algo con cada uno; recuerda que los datos de un CSV llegan como texto. `Import-Csv`, `Export-Csv`, `ConvertFrom-Json` y `ConvertTo-Json` traen y llevan datos de la tubería. Y `Format-Table` va siempre al final, porque mostrar no es guardar. El siguiente capítulo hace lo mismo con las herramientas de texto de Unix en [procesar texto](https://aaramirez.github.io/linea-de-comandos/07-procesar-texto.html).

## Pruébate

### Pruébate

- **¿Cómo se adivina el nombre de un cmdlet que borra un elemento y cómo se busca si no lo recuerdas?**
  Respuesta: Por su forma Verbo-Sustantivo: `Remove-Item` (verbo `Remove`, sustantivo `Item`). Se busca con `Get-Command *-Item` o `Get-Command -Verb Remove`.
- **¿Qué muestra `Get-Item notas.txt | Get-Member` y por qué la tabla que imprime `Get-Item` tiene menos columnas?**
  Respuesta: Muestra todos los miembros (propiedades y métodos) del objeto de tipo `System.IO.FileInfo`. La tabla normal enseña solo una selección (cuatro columnas); el objeto trae muchas más propiedades.
- **Ordenas `Import-Csv ventas.csv | Sort-Object monto -Descending` y `94.80` sale antes que `814.80`. ¿Por qué y cómo se arregla?**
  Respuesta: Porque `Import-Csv` trae todo como texto y se ordenó carácter por carácter. Se arregla convirtiendo: `Sort-Object { [decimal]$_.monto } -Descending`.
- **¿Qué devuelve `Group-Object vendedor` y qué tres propiedades tiene cada resultado?**
  Respuesta: Un objeto por vendedor, con `Count` (cuántos), `Name` (el vendedor) y `Group` (los objetos de ese grupo).
- **¿Por qué `Get-ChildItem | Format-Table | Where-Object Length -gt 3600` no muestra nada?**
  Respuesta: Porque `Format-Table` convierte los archivos en instrucciones de formato que ya no tienen la propiedad `Length`. El formato va siempre al final.

## Para investigar

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Cómo se comparan dos listas de objetos con `Compare-Object` y qué significan los indicadores `<=` y `=>`?
   Pista: busca «Compare-Object SideIndicator».
2. ¿Qué es un módulo de PowerShell y cómo se instala uno de la PowerShell Gallery con `Install-Module`?
   Pista: busca «Install-Module PowerShell Gallery».
3. ¿Qué hace `ForEach-Object` con los bloques `-Begin`, `-Process` y `-End`?
   Pista: busca «ForEach-Object Begin Process End».
4. ¿Por qué `[pscustomobject]@{…}` conserva el orden de las propiedades y una tabla hash común no, y qué ventaja da al mostrar o exportar los resultados?
   Pista: busca «PSCustomObject vs hashtable ordered».
5. ¿Cómo se leen los parámetros de un cmdlet que aceptan objetos por la tubería (`ValueFromPipeline`)?
   Pista: busca «about_Pipelines ValueFromPipelineByPropertyName».

## Para saber más

### Para saber más

- [about_Pipelines (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_pipelines) · cómo pasan los objetos de un cmdlet a otro, en inglés
- [Get-Member (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-member) · ver las propiedades y los métodos de un objeto, en inglés
- [about_Calculated_Properties (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_calculated_properties) · Name y Expression en Select-Object, en inglés
- [Approved Verbs for PowerShell Commands (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/scripting/developer/cmdlet/approved-verbs-for-windows-powershell-commands) · la lista de verbos aprobados, en inglés
- [Differences between Windows PowerShell 5.1 and PowerShell 7.x (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/scripting/whats-new/differences-from-windows-powershell) · qué cambió entre las dos versiones, en inglés
- [Installing PowerShell (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/scripting/install/installing-powershell) · instalarlo en Windows, macOS y Linux, en inglés
- [PowerShell 101 (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/00-introduction) · el curso introductorio de Microsoft sobre cmdlets, la tubería y los objetos, en inglés

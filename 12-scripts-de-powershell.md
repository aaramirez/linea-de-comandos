---
titulo: "Scripts de PowerShell"
curso: "Línea de comandos y PowerShell"
posicion: "Capítulo 12 de 14"
url: https://aaramirez.github.io/linea-de-comandos/12-scripts-de-powershell.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Scripts de PowerShell

*Hasta aquí escribiste los comandos uno por uno. En este capítulo los guardas en un archivo para que corran idénticos cada vez, con parámetros que los hacen servir en otras carpetas, errores que se atrapan en vez de ignorarse y un ensayo que muestra lo que harían sin hacerlo. El resultado es `Ordenar-Oficina.ps1`, el script que acomoda la carpeta `oficina/` del equipo de ventas a empresas de Tienda Ejemplo según la extensión de cada archivo.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/linea-de-comandos/12-scripts-de-powershell.html.

El material de Computación está en proceso de curado: puede tener errores.

## Del comando al script: un archivo `.ps1` y la política de ejecución

> **Imagínalo así.** Un comando suelto es una orden dada de viva voz; un **script** (*script*, «guion») es la misma orden escrita en una nota que cualquiera puede leer, repetir y corregir. La receta que antes dictabas cada lunes, ahora está pegada en la puerta de la cocina.

Un **script de PowerShell** (*PowerShell script*) es un archivo de texto con extensión `.ps1` que contiene comandos, uno por línea o varios con estructura, y que PowerShell ejecuta de arriba hacia abajo. No hay nada que compilar: lo que escribirías en la terminal lo escribes en el archivo, y después le pides a PowerShell que lo lea. Si nunca programaste, los capítulos [bucles](https://aaramirez.github.io/fundamentos-programacion/05-bucles.html), [funciones](https://aaramirez.github.io/fundamentos-programacion/07-funciones.html) y [errores](https://aaramirez.github.io/fundamentos-programacion/12-errores.html) de Fundamentos de programación explican las ideas de fondo; aquí se ven aplicadas a la terminal.

Para correr un script desde la carpeta donde está se escribe su ruta, empezando por `.\` en Windows y `./` en macOS y Linux. El `.\` significa «en esta carpeta». PowerShell no busca scripts en la carpeta actual por su nombre solo, para que un archivo con el mismo nombre que un comando de verdad no se ejecute por error (es el mismo riesgo del `PATH` que viste en el capítulo de [entorno y programas](https://aaramirez.github.io/linea-de-comandos/10-entorno-y-programas.html)).

*Diagrama: **De un archivo `.ps1` a un script que corre.** Lo escribes, lo invocas con `.\`, PowerShell comprueba la política de ejecución y, si lo permite, analiza el archivo entero antes de ejecutar la primera línea. Abajo, el orden de los cinco ámbitos de la política: el primero que no está «Undefined» manda.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/12-scripts-de-powershell.html#12-diagrama-1))

En Windows hay un paso más. La **política de ejecución** (*execution policy*) es una regla de PowerShell que decide si los scripts pueden correr. Se ve con `Get-ExecutionPolicy -List`, que enseña cinco filas, una por **ámbito** (*scope*): `MachinePolicy` y `UserPolicy` (fijados por una directiva de la empresa), `Process` (solo esa ventana), `CurrentUser` (tú) y `LocalMachine` (todo el equipo). Manda el primero que no esté sin definir. Si todos lo están, el valor efectivo es `Restricted` en un Windows de escritorio: permite comandos sueltos y **bloquea todos los scripts**. Con `RemoteSigned`, los scripts que escribiste tú corren y a los descargados de Internet se les exige una firma digital. Con `Unrestricted` corre todo. En macOS y Linux la política no se aplica: PowerShell muestra `Unrestricted` y se comporta como si no existiera, según la documentación de Microsoft.

```
Get-ExecutionPolicy -List
```

Si tu política es `Restricted`, el intento de correr un script falla con un mensaje que dice que la ejecución de scripts está deshabilitada en el sistema. Lo habitual es dejar `RemoteSigned` solo para tu usuario con `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, que no necesita administrador. **En este curso no cambias nada**: se muestra, no se usa. Si tu equipo es de la empresa, esa política puede venir fijada por una directiva y no se puede cambiar; consulta antes con quien lo administra. Tampoco es una barrera de seguridad: es un seguro contra ejecutar un script por accidente, y cualquiera puede saltarla pegando el texto en la terminal. Por eso la documentación la describe como una ayuda, no como un límite.

Un archivo descargado de Internet con un navegador lleva una marca (*Mark of the Web*, «marca de la web») guardada en un flujo de datos alternativo (*alternate data stream*) del archivo, que no se ve, y con `RemoteSigned` PowerShell se niega a correrlo sin firma. `Unblock-File` quita esa marca. Descargar con `curl.exe`, como hiciste con `oficina.zip`, no deja la marca, según la misma documentación.

PowerShell **lee el archivo completo antes de ejecutar nada**: si hay un error de sintaxis, un paréntesis sin cerrar o una llave de menos, el script falla sin haber hecho nada. Es una ventaja: un script no queda a medias por una errata. Los errores de ejecución, en cambio (un archivo que no existe, un permiso que falta), solo aparecen cuando la línea se alcanza; de eso trata la sección de errores.

Una última cosa, el **código de salida** (*exit code*). Todo programa termina con un número: **0 significa que salió bien** y cualquier otro, que falló. Un script lo fija con `exit 1` (o el número que quieras), y quien lo llamó (otro script, el Programador de tareas) lo lee. En PowerShell es `$LASTEXITCODE` después de un programa externo y `$?` (verdadero o falso) después de un comando de PowerShell. El capítulo [scripts robustos](https://aaramirez.github.io/linea-de-comandos/14-scripts-robustos.html) los usa a fondo.

## Variables, tipos, arreglos y tablas hash

Una **variable** (*variable*) es una etiqueta puesta a un valor. En PowerShell empieza con `$` y se asigna con `=`: `$mes = '2026-11'`. No se declara antes: aparece al asignarla. PowerShell **deduce el tipo** (*type inference*, el tipo de dato) del valor, y si quieres fijarlo lo escribes entre corchetes antes del nombre: `[int]$filas = 60`, `[string]$mes`, `[decimal]$total = 12212.30`. Con el tipo fijado, una asignación que no encaja falla en el acto en vez de colarse: `[int]$filas = 'sesenta'` da un error.

Las comillas importan, igual que en Bash. Las **comillas simples** (`'...'`) guardan el texto tal cual; las **comillas dobles** (`"..."`) reemplazan las variables dentro: `"Mes: $mes"` da `Mes: 2026-11`. Para meter una expresión, como una propiedad, se usa `$( )`: `"Filas: $($filas.Count)"`. Un error frecuente es escribir `"$archivo.Name"`, que sustituye `$archivo` y deja `.Name` como texto; lo correcto es `"$($archivo.Name)"`.

Casi todo lo que PowerShell maneja es un **objeto** (*object*), como viste en el capítulo de [PowerShell y los objetos](https://aaramirez.github.io/linea-de-comandos/06-powershell-y-los-objetos.html): un valor con propiedades y métodos. `Get-ChildItem`, un **cmdlet** (*cmdlet*, pronunciado «comand-let»: un comando de PowerShell con nombre `Verbo-Sustantivo`), devuelve objetos de archivo, y de cada uno puedes leer `$archivo.Name`, `$archivo.Extension` o `$archivo.Length`. Para organizar varios valores hay dos estructuras.

*Diagrama: **Cuatro formas de guardar datos.** Un valor suelto, un arreglo (lista ordenada), una tabla hash (pares clave y valor) y un objeto (lo que devuelven los cmdlets). Abajo, cuál usa `Ordenar-Oficina.ps1` para cada trabajo.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/12-scripts-de-powershell.html#12-diagrama-2))

Un **arreglo** (*array*) es una lista ordenada. Se escribe con comas: `$sinTocar = 'LEEME.txt', 'servidor.log', 'pedidos.json'`. Se numera desde **cero**: `$sinTocar[0]` es `LEEME.txt`, y `$sinTocar.Count` dice cuántos hay. Con `-in` se pregunta si un valor está: `'LEEME.txt' -in $sinTocar` da `True`. Los arreglos de PowerShell tienen tamaño fijo, de modo que `$lista += 'otro'` en realidad crea un arreglo nuevo y copia todo; para miles de elementos se usa una lista que crece (`[System.Collections.Generic.List[string]]`), como hace el script del reporte en el capítulo de [scripts robustos](https://aaramirez.github.io/linea-de-comandos/14-scripts-robustos.html).

Una **tabla hash** (*hashtable*) guarda pares de clave y valor y los busca por la clave, sin recorrer nada. Se escribe `@{ clave = valor }`:

```
$destinos = @{
    '.csv' = 'ventas'
    '.txt' = 'documentos'
    '.pdf' = 'documentos'
    '.png' = 'imagenes'
    '.jpg' = 'imagenes'
}
$destinos['.csv']     # ventas
$destinos['.TXT']     # documentos: las claves de texto no distinguen mayúsculas
$destinos['.zip']     # nada ($null): la clave no existe
```

Esa tabla es la regla de ordenar en una sola estructura: «esta extensión va a esta carpeta». Sin ella habría un `if` por cada extensión. Y que las claves ignoren mayúsculas resuelve de gratis `acta reunion 10-nov.TXT`, el archivo de `oficina` con la extensión en mayúsculas. Una tabla hash normal no garantiza el orden de las claves; si lo necesitas, `[ordered]@{ ... }` lo conserva.

> **Laboratorio interactivo: Paso a paso: ejecuta un script línea por línea y mira cómo cambian sus variables**
>
> Pulsa «Paso» para ejecutar una línea de `Ordenar-Oficina.ps1` sobre seis archivos de `oficina/` y mira cómo cambian `$archivo` y `$carpeta`, qué escribe el script y cómo se mueven los archivos. Cambia al modo ensayo (`-WhatIf`) o deja vacía la lista `$sinTocar` y mira qué pasa con `LEEME.txt`.
>
> Simulación: el script de arriba es una versión reducida del script del capítulo (tres extensiones y un `Move-Item` sin `-LiteralPath`), con seis archivos de la carpeta oficina. Pulsa «Paso» y mira cómo cambian las variables. Después prueba el modo ensayo y la lista vacía.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/12-scripts-de-powershell.html#12-lab-1

## Decidir y repetir: `if`, `switch`, `foreach` y `ForEach-Object`

Un script hace dos cosas además de ejecutar comandos: **decide** y **repite**. Para decidir, `if` evalúa una condición entre paréntesis y ejecuta el bloque entre llaves si es verdadera:

```
if ($archivo.Name -in $sinTocar) {
    continue
}
elseif ($archivo.Length -eq 0) {
    Write-Output "Vacío: $($archivo.Name)"
}
else {
    Write-Output "Listo para mover"
}
```

Las comparaciones no usan `>` ni `==`, porque esos símbolos ya significan redirección y asignación. PowerShell usa **operadores con nombre**: `-eq` (igual), `-ne` (distinto), `-gt` (mayor), `-lt` (menor), `-ge` y `-le` (mayor o menor o igual), `-like` (con comodines `*` y `?`), `-match` (con expresión regular, que viste en el capítulo de [procesar texto](https://aaramirez.github.io/linea-de-comandos/07-procesar-texto.html)), `-in` y `-contains` (pertenecer a una lista), y `-and`, `-or`, `-not` para combinar. Por omisión **no distinguen mayúsculas**; con una `c` delante sí lo hacen (`-ceq`, `-clike`). Una condición con varias ramas se puede escribir con `switch`, que compara un valor contra varios casos:

```
switch ($archivo.Extension) {
    '.csv'           { $carpeta = 'ventas' }
    { $_ -in '.txt', '.pdf' } { $carpeta = 'documentos' }
    default          { $carpeta = $null }
}
```

`switch` también acepta `-Wildcard` y `-Regex` para comparar con patrones, y no distingue mayúsculas salvo que añadas `-CaseSensitive`. Para esta tarea la tabla hash es más corta, pero para reglas con condiciones distintas por rama `switch` es lo adecuado.

Para repetir, la forma más usada es `foreach`, que recorre una colección y ejecuta el bloque con cada elemento:

```
foreach ($archivo in Get-ChildItem -File) {
    Write-Output $archivo.Name
}
```

`continue` salta al siguiente elemento y `break` sale del ciclo. Hay otra forma con el mismo nombre que genera confusión: `ForEach-Object` (con el **alias** `%`, un nombre corto que PowerShell acepta en lugar del nombre completo), que **no es una instrucción sino un cmdlet** y recibe los objetos por una **tubería** (*pipeline*, la `|` del capítulo de [tuberías](https://aaramirez.github.io/linea-de-comandos/05-tuberias-y-redireccion.html)), uno a uno, como los entrega el comando anterior:

```
Get-ChildItem -File | ForEach-Object { $_.Name }
```

Dentro de ese bloque, `$_` es el objeto actual (también se escribe `$PSItem`). La diferencia práctica: la instrucción `foreach` primero junta toda la colección y después la recorre, de modo que es más rápida y permite `break` y `continue`; `ForEach-Object` procesa cada objeto en cuanto llega, sin esperar al final, lo que importa cuando la tubería es larga o los datos no caben en memoria. En PowerShell 7 `ForEach-Object -Parallel` reparte el trabajo entre varios hilos. Regla del curso: `foreach` dentro de los scripts, y `ForEach-Object` para las tuberías de una línea.

`Get-ChildItem -File` devuelve solo archivos, sin carpetas, y no incluye los **ocultos**, pero lo que cuenta como oculto cambia de sistema. En Windows, oculto es un atributo del archivo, y un nombre que empieza con punto, como `.preferencias`, **no** es oculto: `Get-ChildItem -File` lo lista. En macOS y Linux, un nombre con punto sí es oculto y hace falta `-Force` para verlo. Da igual para este script: `.preferencias` no tiene una extensión de la tabla, de modo que el script lo deja quieto en los tres sistemas.

## Funciones con parámetros: el bloque `param`, valores por omisión y validación

Un script que solo ordena la carpeta de un usuario con una ruta escrita a mano en el código sirve una vez. Un script con **parámetros** (*parameters*) es una pequeña herramienta: recibe qué carpeta ordenar, y el mismo archivo sirve en cualquier parte. Los parámetros se declaran en un bloque `param(...)` que debe ser lo primero del script (o de la función):

```
param(
    [string]$Ruta = (Get-Location).Path
)
```

Aquí `$Ruta` es un texto que, si quien llama no lo da, vale la carpeta actual (`Get-Location`). Se invoca como `.\Ordenar-Oficina.ps1 -Ruta .\oficina`, o por posición, `.\Ordenar-Oficina.ps1 .\oficina`. PowerShell completa el nombre del parámetro con Tab y acepta abreviarlo mientras no sea ambiguo.

Lo potente es que PowerShell **valida el valor antes de ejecutar la primera línea**. Con atributos entre corchetes sobre el parámetro:

```
param(
    [Parameter(Mandatory)]
    [string]$Cliente,

    [ValidateSet('ventas', 'documentos', 'imagenes')]
    [string]$Destino = 'documentos',

    [ValidateRange(1, 12)]
    [int]$Mes = (Get-Date).Month,

    [switch]$Simular
)
```

`Mandatory` obliga a darlo (si falta, PowerShell lo pregunta). `ValidateSet` limita a una lista y además da completado con Tab. `ValidateRange` fija mínimo y máximo, y `ValidatePattern` exige una expresión regular, que es lo que usa el reporte del capítulo 14 para el mes. Un `[switch]` es un interruptor que vale verdadero solo si se escribe. Si el valor no cumple, el error dice qué regla incumplió y el script no hace nada a medias.

*Diagrama: **El bloque `param`, validado antes de empezar.** Cada atributo pone una condición al valor: obligatorio, lista cerrada, rango, valor por omisión o interruptor. Si falla, el error nombra la regla y el cuerpo del script no corre.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/12-scripts-de-powershell.html#12-diagrama-3))

Para `Ordenar-Oficina.ps1` basta con validar que la carpeta exista: `[ValidateScript({ Test-Path -LiteralPath $_ -PathType Container })]` corre una prueba propia y rechaza el valor si da falso. `-LiteralPath` en lugar de `-Path` es un hábito sano: `-Path` interpreta `[` y `*` como comodines, y un nombre de archivo con corchetes, como el de un archivo descargado, se rompería. Los nombres con espacios, como `Acta reunión 3-nov.txt`, no dan problema en PowerShell: cada elemento de `Get-ChildItem` es un objeto entero, no un texto que se pueda partir en palabras, y esa es la gran diferencia con Bash.

Cuando el código se repite o se quiere dar un nombre a un paso, se escribe una **función** (*function*): un bloque con nombre que recibe parámetros igual que un script. El nombre debe ser `Verbo-Sustantivo` con un verbo aprobado (`Get-Verb` los lista) para que se lea como el resto de los cmdlets:

```
function Get-DestinoDeArchivo {
    param(
        [Parameter(Mandatory)]
        [string]$Extension
    )
    $destinos = @{ '.csv' = 'ventas'; '.txt' = 'documentos' }
    return $destinos[$Extension.ToLowerInvariant()]
}
Get-DestinoDeArchivo -Extension '.CSV'   # ventas
```

Dentro de una función, `return` devuelve un valor, pero ojo: **todo lo que la función escribe a la salida se devuelve**, no solo lo que sigue a `return`. Un `Write-Output` olvidado dentro de una función contamina su resultado. Para mensajes se usan `Write-Verbose` (solo con `-Verbose`) o `Write-Information`.

## Errores: `try`, `catch`, `finally` y `-ErrorAction`

> **Imagínalo así.** Un error en un script es como un aviso en la cocina: puede ser «se acabó la sal», que anotas y sigues cocinando, o «se incendió la sartén», que te obliga a parar todo. PowerShell distingue los dos y, por omisión, trata casi todo como lo primero.

PowerShell reconoce dos clases de error. Un error **no terminante** (*non-terminating error*) se escribe en rojo y **el script continúa con la línea siguiente**; es lo que pasa por omisión cuando un cmdlet falla en uno de varios elementos. Un error **terminante** (*terminating error*) interrumpe el flujo: salta fuera del bloque donde ocurrió y, si nadie lo atrapa, detiene el script. `try`, `catch` y `finally` solo atrapan los terminantes. Esta es la causa de la mayor sorpresa para quien viene de otros lenguajes.

*Diagrama: **Un comando falla: ¿el script sigue o se detiene?** Por omisión el error es no terminante y el script sigue. Con `-ErrorAction Stop` (o `$ErrorActionPreference = 'Stop'`) se vuelve terminante y salta al `catch`; el `finally` corre siempre.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/12-scripts-de-powershell.html#12-diagrama-4))

Se comprueba con tres líneas, en una carpeta donde no exista `falta.txt`:

```
Get-Content .\falta.txt
try { Get-Content .\falta.txt; 'sigue dentro de try' } catch { 'catch: ' + $_.Exception.Message }
try { Get-Content .\falta.txt -ErrorAction Stop } catch { 'catch: ' + $_.Exception.Message }
```

La primera escribe el error y sigue. La segunda también: el `catch` **no se ejecuta** y se imprime «sigue dentro de try». Solo la tercera, con `-ErrorAction Stop`, cae al `catch`. El **parámetro común** `-ErrorAction` existe en todos los cmdlets y acepta `Continue` (el valor por omisión), `Stop` (convierte el error en terminante), `SilentlyContinue` (lo calla pero lo guarda en `$Error`), `Ignore` e `Inquire`. Si quieres que todos los errores de un script sean terminantes, se pone al principio `$ErrorActionPreference = 'Stop'`.

La estructura completa es:

```
try {
    $filas = Get-Content .\ventas-2026-12.csv -ErrorAction Stop
    Write-Output "Filas: $($filas.Count)"
}
catch [System.Management.Automation.ItemNotFoundException] {
    Write-Output "No existe el archivo: $($_.Exception.Message)"
    exit 1
}
catch {
    Write-Output "Otro error: $($_.Exception.Message)"
    exit 1
}
finally {
    Write-Output 'Cerrado.'
}
```

Se pueden poner varios `catch`, cada uno para un tipo de error; el primero que coincide gana, y el último, sin tipo, atrapa lo que quede. Dentro del `catch`, `$_` es un objeto de error (*ErrorRecord*): `$_.Exception.Message` es el texto, `$_.FullyQualifiedErrorId` un identificador corto del error (aquí empieza con `PathNotFound`) y `$_.InvocationInfo.ScriptLineNumber`, la línea. `throw 'mensaje'` lanza un error propio, terminante. El bloque `finally` corre **siempre**, haya habido error o no, y es el lugar de cerrar archivos o borrar temporales.

> **Laboratorio interactivo: El mismo script con y sin `try`/`catch` ante un archivo que falta**
>
> Elige entre cinco versiones del mismo script y haz que el archivo exista o falte. Mira qué imprime, si el script sigue después del error y con qué código de salida termina. Fíjate en la versión B: un `try` sin `-ErrorAction Stop` no atrapa nada.
>
> Simulación guionada con los mensajes de PowerShell 7 en español. El error es el de siempre: un archivo que todavía no existe. Cambia la versión y el archivo y compara qué imprime, si el script sigue y con qué código termina.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/12-scripts-de-powershell.html#12-lab-2

La versión sin `try` ni `-ErrorAction Stop` es la peligrosa: un archivo que falta produce «Filas: 0» en vez de un fallo, y el script termina con código 0, como si hubiera ido bien. Un script que sigue como si nada después de un error es peor que uno que se detiene.

> **En la práctica.** Cuando un script corre sin nadie mirando (el día 1 de cada mes, a las 08:00), el único testigo de un error es el código de salida y el registro. Un `catch` que escribe qué falló, con la fecha, y sale con `exit 1` convierte un reporte que simplemente no aparece en un aviso que alguien puede leer. Es la idea con la que se cierra el curso.

## Scripts que se ensayan: `SupportsShouldProcess` y `-WhatIf` en tus propias funciones

Un script que mueve y borra archivos necesita un **ensayo** (*dry run*, «prueba en seco»): correrlo mostrando lo que haría, sin hacerlo. Los cmdlets de PowerShell que cambian cosas, como `Move-Item` o `Remove-Item`, ya traen `-WhatIf`, y tu propio script lo hereda si lo declaras con `SupportsShouldProcess`:

```
[CmdletBinding(SupportsShouldProcess)]
param( ... )
```

`[CmdletBinding()]` convierte tu script en un cmdlet «de verdad»: añade los parámetros comunes (`-Verbose`, `-ErrorAction`, `-WhatIf`...) y la validación estricta de parámetros. `SupportsShouldProcess` agrega `-WhatIf` y `-Confirm`. Falta una línea más: antes de cada acción que cambie algo, el código le pregunta a PowerShell si debe hacerla.

```
if ($PSCmdlet.ShouldProcess($archivo.Name, "Mover a $carpeta")) {
    Move-Item -LiteralPath $archivo.FullName -Destination $destino
}
```

`$PSCmdlet.ShouldProcess(objetivo, acción)` devuelve **verdadero** en la ejecución normal, y se hace el cambio. Con `-WhatIf` devuelve **falso** y de paso imprime un aviso con el texto «What if: Performing the operation "Mover a documentos" on target "notas.txt"» (en un sistema en español sale traducido). Con `-Confirm` pregunta antes de cada cambio, y devuelve lo que responda la persona. La ventaja es enorme: **el ensayo y la corrida real son el mismo código**, de modo que lo que ves en el ensayo es lo que hará el script.

*Diagrama: **`-WhatIf`, el ensayo que escribe la propia función.** La función declara `SupportsShouldProcess` y consulta `ShouldProcess` antes de cada cambio; según el modo, la respuesta es sí, no o «pregunta».* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/12-scripts-de-powershell.html#12-diagrama-5))

Los cmdlets que llamas dentro heredan `-WhatIf` por sí solos, y por eso el script no se «escapa» de un ensayo. Pero la `if` explícita tiene dos usos: lleva un mensaje con **tus** palabras («Mover a documentos»), y deja agrupar varios pasos bajo una misma confirmación. Un detalle: si tu función puede ser destructiva (borrar, sobrescribir), `[CmdletBinding(SupportsShouldProcess, ConfirmImpact = 'High')]` hace que pregunte aun sin `-Confirm`.

Con todo lo anterior ya se puede escribir el script completo. Es el que usarás en la práctica:

```
<#
.SYNOPSIS
Ordena los archivos sueltos de una carpeta según su extensión.

.DESCRIPTION
Mueve los archivos que están directamente en la carpeta (no los de las subcarpetas):
los csv a ventas, los txt y los pdf a documentos, los png y los jpg a imagenes. Crea
la carpeta de destino si falta. No toca LEEME.txt, servidor.log ni pedidos.json.
Admite -WhatIf.

.PARAMETER Ruta
Carpeta que se ordena. Si no se da, la carpeta actual.

.EXAMPLE
.\Ordenar-Oficina.ps1 -Ruta .\oficina -WhatIf

.EXAMPLE
.\Ordenar-Oficina.ps1 -Ruta .\oficina
#>
[CmdletBinding(SupportsShouldProcess)]
param(
    [ValidateScript({ Test-Path -LiteralPath $_ -PathType Container })]
    [string]$Ruta = (Get-Location).Path
)

$destinos = @{
    '.csv' = 'ventas'
    '.txt' = 'documentos'
    '.pdf' = 'documentos'
    '.png' = 'imagenes'
    '.jpg' = 'imagenes'
}
$sinTocar = @('LEEME.txt', 'servidor.log', 'pedidos.json')

foreach ($archivo in Get-ChildItem -LiteralPath $Ruta -File) {
    if ($archivo.Name -in $sinTocar) { continue }

    $carpeta = $destinos[$archivo.Extension.ToLowerInvariant()]
    if (-not $carpeta) { continue }

    $destino = Join-Path $Ruta $carpeta
    if ($PSCmdlet.ShouldProcess($archivo.Name, "Mover a $carpeta")) {
        if (-not (Test-Path -LiteralPath $destino)) {
            New-Item -ItemType Directory -Path $destino | Out-Null
        }
        Move-Item -LiteralPath $archivo.FullName -Destination $destino
    }
}
```

Dos decisiones merecen explicación. La primera: `New-Item` y `Move-Item` van **dentro** del `if` de `ShouldProcess` para que los dos pasos queden bajo el mismo aviso («Mover a documentos»). No hace falta para proteger el ensayo: los dos cmdlets heredan `-WhatIf` y, con él, tampoco crearían la carpeta ni moverían nada aunque estuvieran fuera del `if`. Lo que sí se escaparía de un ensayo es una llamada directa a .NET, como `[IO.Directory]::CreateDirectory($destino)`, que no sabe nada de `-WhatIf`: esa solo es segura dentro del `if`. La segunda, que las extensiones se comparan en minúsculas con `ToLowerInvariant()` («invariante» significa que no depende del idioma del sistema; en turco, por ejemplo, la `I` mayúscula no se vuelve la `i` de siempre al pasar a minúscula con las reglas locales). Con la tabla hash ya no hacía falta, pero así la intención es explícita.

### Práctica (en la terminal): Escribe `Ordenar-Oficina.ps1`, que mueve los archivos de `oficina/` a la carpeta que toca según su extensión, y córrelo primero con `-WhatIf`

Trabajas en tu carpeta personal, con `oficina/` al lado. Necesitas PowerShell (en Windows ya lo tienes; en macOS y Linux, el programa `pwsh`). Esta práctica **mueve archivos dentro de `oficina/`**, pero si algo sale mal basta con borrar la carpeta y descomprimir `oficina.zip` otra vez. Si ya hiciste el capítulo 3, los **CSV** (*comma-separated values*, «valores separados por comas», los archivos de ventas) ya están en `ventas/`; no importa, el script los deja ahí.

```
# Windows
notepad Ordenar-Oficina.ps1
Get-ChildItem oficina -File -Name
.\Ordenar-Oficina.ps1 -Ruta .\oficina -WhatIf
.\Ordenar-Oficina.ps1 -Ruta .\oficina
Get-ChildItem oficina -Force -Name
Get-Help .\Ordenar-Oficina.ps1 -Examples

# macOS
nano Ordenar-Oficina.ps1
pwsh -NoProfile -Command "Get-ChildItem oficina -File -Name"
pwsh -NoProfile -File ./Ordenar-Oficina.ps1 -Ruta ./oficina -WhatIf
pwsh -NoProfile -File ./Ordenar-Oficina.ps1 -Ruta ./oficina
pwsh -NoProfile -Command "Get-ChildItem oficina -Force -Name"
pwsh -NoProfile -Command "Get-Help ./Ordenar-Oficina.ps1 -Examples"

# Linux
nano Ordenar-Oficina.ps1
pwsh -NoProfile -Command "Get-ChildItem oficina -File -Name"
pwsh -NoProfile -File ./Ordenar-Oficina.ps1 -Ruta ./oficina -WhatIf
pwsh -NoProfile -File ./Ordenar-Oficina.ps1 -Ruta ./oficina
pwsh -NoProfile -Command "Get-ChildItem oficina -Force -Name"
pwsh -NoProfile -Command "Get-Help ./Ordenar-Oficina.ps1 -Examples"
```

1. En el editor, escribe el script completo de arriba (puedes copiarlo) y guárdalo como `Ordenar-Oficina.ps1`, junto a la carpeta `oficina`. Si usas Bloc de notas, guárdalo como **UTF-8** (la codificación de texto que guarda bien las tildes y la `ñ`).
2. Lista los archivos sueltos de `oficina` antes de empezar.
3. Corre el ensayo con `-WhatIf` y anota, en orden, los archivos que menciona.
4. Corre el script de verdad y lista otra vez, ahora con los ocultos (`-Force`).

**Qué observar:** el ensayo escribe una línea por archivo (ocho en la carpeta de partida del capítulo 3; once si no hiciste ese capítulo, porque se suman los tres CSV) y **no cambia nada**; la corrida real mueve exactamente esos. Quedan sueltos `LEEME.txt`, `servidor.log`, `pedidos.json` y `.preferencias`, y aparece `imagenes/` (y `ventas/`, si no existía; `documentos/` ya venía en el zip). El ensayo nombra `acta reunion 10-nov.TXT` aunque su extensión esté en mayúsculas: la tabla hash no distingue mayúsculas. El texto del ensayo sale en el idioma de tu sistema.

### Práctica (en la terminal): Comprueba qué errores atrapa un `try` y cuáles no

Son tres comandos sueltos que no tocan ningún archivo: buscan uno que no existe. Corre cada uno en una sesión de PowerShell (en macOS y Linux, entra con `pwsh`).

```
Get-Content ./falta.txt
try { Get-Content ./falta.txt; 'sigue dentro de try' } catch { 'catch: ' + $_.Exception.Message }
try { Get-Content ./falta.txt -ErrorAction Stop } catch { 'catch: ' + $_.Exception.Message }
```

**Qué observar:** el primero escribe el error en rojo y la terminal sigue sin problema. El segundo escribe el mismo error en rojo **y después** «sigue dentro de try»: el `catch` nunca se ejecutó, porque el error era no terminante. Solo el tercero, con `-ErrorAction Stop`, imprime «catch:» con el mensaje. Esa es la diferencia que hace que muchos scripts «con try» fallen en silencio.

## Ayuda basada en comentarios y módulos para reutilizar

Un script que otra persona (o tú, dentro de seis meses) debe usar necesita instrucciones. PowerShell tiene su manera de escribirlas: la **ayuda basada en comentarios** (*comment-based help*), un bloque `<# ... #>` con palabras clave que empiezan con punto: `.SYNOPSIS` (una línea), `.DESCRIPTION`, `.PARAMETER Nombre` (uno por parámetro), `.EXAMPLE` (con el comando y, si quieres, su explicación) y `.NOTES`. Es el bloque que ya viste al principio del script. Después se consulta como la de cualquier cmdlet: `Get-Help .\Ordenar-Oficina.ps1 -Examples`, o `-Full` para todo.

Una trampa para quien la escribe: **una línea que empieza con punto dentro del bloque se toma por una palabra clave**. Si en `.DESCRIPTION` escribes una línea que comience con «.csv a ventas», PowerShell ve una palabra clave desconocida y la ayuda deja de funcionar sin avisar (el equivalente de un error silencioso; la versión del script de arriba reescribe esa frase por eso). El bloque debe estar al principio del archivo o justo antes de `param`.

Cuando el mismo código lo usan varios scripts, se guarda en un **módulo** (*module*): un archivo `.psm1` con funciones, que se carga con `Import-Module`. Es la unidad de reutilización de PowerShell.

```
# Oficina.psm1
function Get-DestinoDeArchivo {
    param([Parameter(Mandatory)][string]$Extension)
    $destinos = @{ '.csv' = 'ventas'; '.txt' = 'documentos' }
    $destinos[$Extension.ToLowerInvariant()]
}
Export-ModuleMember -Function Get-DestinoDeArchivo
```

```
Import-Module .\Oficina.psm1
Get-DestinoDeArchivo -Extension '.CSV'
```

`Export-ModuleMember` dice cuáles funciones quedan a la vista; las demás son internas. PowerShell busca los módulos en las carpetas de la variable `$env:PSModulePath`, y un módulo colocado ahí se carga solo al usar uno de sus comandos. Los módulos públicos se descargan de la **PowerShell Gallery** con `Install-Module`: así llegan Pester y PSScriptAnalyzer, que verás en el [capítulo 14](https://aaramirez.github.io/linea-de-comandos/14-scripts-robustos.html). Un script suelto también puede **cargar** funciones de otro con el punto: `. .\funciones.ps1` (el «punto, espacio, ruta» ejecuta el archivo en el ámbito actual), y su propia ubicación está en `$PSScriptRoot`, de modo que `Join-Path $PSScriptRoot 'funciones.ps1'` funciona sin importar desde dónde se invoque.

Un último consejo: la edición de un script se hace en un editor, no en la terminal. Visual Studio Code con la extensión de PowerShell colorea la sintaxis, marca errores mientras escribes y ejecuta el script con depurador, línea por línea, como el laboratorio del principio.

## Lo que te llevas

Un buen script tiene parámetros, maneja sus errores y se puede ensayar sin tocar nada. Un `.ps1` es la terminal escrita en un archivo que PowerShell lee completo antes de correr; las variables guardan valores, objetos y colecciones (arreglos y tablas hash); `if`, `switch` y `foreach` deciden y repiten; el bloque `param` con validación rechaza lo que no sirve antes de empezar; `try`/`catch` solo atrapa los errores terminantes, y por eso hay que pedir `-ErrorAction Stop`; y `SupportsShouldProcess` te da `-WhatIf` en tu propio código. El siguiente capítulo hace lo mismo en [Bash](https://aaramirez.github.io/linea-de-comandos/13-scripts-de-bash.html), donde las comillas y el orden de las expansiones son el centro de todo.

## Pruébate

### Pruébate

- **¿Por qué `Ordenar-Oficina.ps1` mueve `acta reunion 10-nov.TXT` aunque la tabla hash solo tenga claves en minúsculas?**
  Respuesta: Porque las claves de texto de una tabla hash de PowerShell no distinguen mayúsculas, y además el script pasa la extensión por `ToLowerInvariant()`.
- **Un `try { Get-Content falta.txt } catch { ... }` no entra al `catch`. ¿Por qué y cómo se arregla?**
  Respuesta: El error de `Get-Content` es no terminante, y `try` solo atrapa los terminantes. Se arregla con `-ErrorAction Stop` en el cmdlet, o con `$ErrorActionPreference = 'Stop'` al principio del script.
- **¿Qué devuelve `$PSCmdlet.ShouldProcess(...)` con `-WhatIf`, y qué pasa con el bloque que protege?**
  Respuesta: Devuelve falso, imprime lo que haría y el bloque no se ejecuta. Por eso un ensayo y una corrida real corren el mismo código.
- **¿Para qué sirve `[ValidateSet('ventas', 'documentos', 'imagenes')]` sobre un parámetro?**
  Respuesta: Para rechazar, antes de ejecutar la primera línea, cualquier valor fuera de la lista, y para dar completado con Tab.
- **¿Por qué los nombres con espacios no dan problema en un script de PowerShell, y sí en Bash?**
  Respuesta: Porque en PowerShell cada archivo es un objeto entero y no un texto que se parta en palabras; en Bash la variable sin comillas se divide en cada espacio.

## Para investigar

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es un *splatting* (`@parametros`) y cuándo conviene en vez de escribir los parámetros uno por uno?
   Pista: busca «about_Splatting».
2. ¿Cómo funcionan los parámetros que reciben objetos por la tubería (`ValueFromPipeline`) y los bloques `begin`, `process` y `end`?
   Pista: busca «Advanced functions pipeline input PowerShell».
3. ¿Qué es la firma digital de un script y cómo se hace con `Set-AuthenticodeSignature`?
   Pista: busca «about_Signing».
4. ¿Qué cambia entre Windows PowerShell 5.1 y PowerShell 7, y cómo declara un script la versión mínima de PowerShell que necesita?
   Pista: busca «differences between Windows PowerShell 5.1 and PowerShell 7» y «about_Requires».
5. ¿Qué diferencia hay entre `ValueFromPipeline` y `ValueFromPipelineByPropertyName` en un parámetro, y cuándo conviene cada uno?
   Pista: busca «about_Functions_Advanced_Parameters».

## Para saber más

### Para saber más

- [about_Execution_Policies](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies) · los cinco ámbitos, los valores y qué pasa en macOS y Linux, en inglés
- [about_Try_Catch_Finally](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_try_catch_finally) · errores terminantes, catch por tipo y finally, en inglés
- [Everything you wanted to know about ShouldProcess](https://learn.microsoft.com/en-us/powershell/scripting/learn/deep-dives/everything-about-shouldprocess) · -WhatIf y -Confirm en tus propias funciones, en inglés
- [about_Comment_Based_Help](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_comment_based_help) · las palabras clave de la ayuda de un script, en inglés
- [about_Modules](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_modules) · cómo se escriben, se cargan y se buscan los módulos, en inglés
- [about_Hash_Tables](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_hash_tables) · tablas hash, [ordered] y búsqueda por clave, en inglés

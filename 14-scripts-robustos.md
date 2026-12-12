---
titulo: "Scripts robustos, probados y programados"
curso: "Línea de comandos y PowerShell"
posicion: "Capítulo 14 de 14"
url: https://aaramirez.github.io/linea-de-comandos/14-scripts-robustos.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Scripts robustos, probados y programados

*Un script que funciona hoy en tu carpeta no es lo mismo que uno que se puede dejar corriendo solo el día 1 de cada mes. Este capítulo convierte los scripts de los dos anteriores en herramientas confiables: que se detengan al primer error, que un analizador revise antes de ejecutar, que tengan pruebas, que se puedan correr dos veces sin daño, que dejen registro y que alguien más (cron, launchd, el Programador de tareas) los lance. Al final está el proyecto del curso: el reporte del mes, en PowerShell y en Bash, con el mismo resultado byte por byte.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/linea-de-comandos/14-scripts-robustos.html.

El material de Computación está en proceso de curado: puede tener errores.

## Fallar pronto: `set -euo pipefail`, `trap` y `Set-StrictMode`

> **Imagínalo así.** Un cajero que se da cuenta de que se equivocó en la primera factura y sigue cobrando las otras cien produce un desorden mayor que uno que se detiene y avisa. Un script robusto es el cajero que se detiene.

Por omisión, Bash **sigue** después de un error y PowerShell sigue después de uno no terminante, como viste en los dos capítulos anteriores. Para un script que corre solo, es lo contrario de lo que quieres: el segundo comando trabaja con el resultado de un primero que falló. La idea de «**fallar pronto**» (*fail fast*) es que el script se detenga en el primer problema, con un mensaje y un **código de salida** (*exit code*) distinto de cero.

*Diagrama: **El ciclo de un script robusto.** Comprueba sus entradas, trabaja sobre un archivo temporal, mueve el resultado a su sitio solo si todo salió bien, y registra cada paso. Si algo falla, limpia, registra el error y sale con un código distinto de cero.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/14-scripts-robustos.html#14-diagrama-1))

En Bash, la línea inicial es esta:

```
set -euo pipefail
```

Son tres opciones. `-e` (*errexit*): el script termina si un comando falla (con algunas excepciones: dentro de un `if`, de un `while` o de un `&&`). `-u` (*nounset*): usar una variable que no existe es un error, en vez de convertirse en un texto vacío, lo que evita el `rm -rf "$carpeta"/*` con la variable vacía que viste en el capítulo de [Bash](https://aaramirez.github.io/linea-de-comandos/13-scripts-de-bash.html). `-o pipefail`: una tubería falla si **cualquiera** de sus comandos falla, no solo el último.

*Diagrama: **`set -euo pipefail` y sus trampas.** Cada opción cierra un error y deja un hueco que conviene conocer: `((x++))` termina el script cuando `x` valía 0; `local v=$(falla)` oculta el fallo; una tubería con `head` puede devolver 141 (`SIGPIPE`, la señal «tubería rota», que el sistema envía a quien sigue escribiendo en una tubería ya cerrada) aunque todo esté bien.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/14-scripts-robustos.html#14-diagrama-2))

Ninguna es perfecta, y vale la pena saber dónde fallan. Con `-e`, `((x++))` termina el script cuando `x` vale 0, porque la expresión da 0 (que es «falso» para el shell). Con `pipefail`, `yes | head -n 1` termina en 141 (128 más la señal 13, `SIGPIPE`) porque `head` cierra la tubería antes de que `yes` acabe; por eso el reporte del mes usa `awk 'NR <= 5'` y no `head -n 5` en su tubería. Y `local v=$(comando)` oculta el código de salida de `comando`, como se vio en el capítulo de [Bash](https://aaramirez.github.io/linea-de-comandos/13-scripts-de-bash.html). `set -e` no es un sustituto de comprobar los errores que esperas, solo una red de seguridad.

Para limpiar al salir se usa **`trap`** (*trap*, «trampa»): registra un comando que corre cuando ocurre un evento. Con `EXIT` corre siempre al terminar, aun cuando `set -e` lo haya detenido:

```
temporal=$(mktemp)
trap 'rm -f "$temporal"' EXIT
```

`mktemp` crea un archivo temporal con un nombre único, y el `trap` garantiza que se borre pase lo que pase. También existe `trap '...' INT TERM` para reaccionar a `Ctrl+C` y a un aviso de terminación.

PowerShell tiene su pareja. `$ErrorActionPreference = 'Stop'` convierte todos los errores en terminantes, y `Set-StrictMode -Version Latest` hace que usar una variable que no existe, o una propiedad que no existe, sea un error, como `-u`. El `finally` de PowerShell, que viste en el [capítulo 12](https://aaramirez.github.io/linea-de-comandos/12-scripts-de-powershell.html), es su `trap EXIT`.

```
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
```

Un tercer escudo, el más barato, es comprobar las entradas **antes de trabajar**: que existan los archivos, que el mes tenga la forma `AAAA-MM`, que la carpeta se pueda leer. Ambos scripts del proyecto final lo hacen y salen con un código distinto para cada causa: 3 si falta un archivo de entrada y 1 para el resto. El de Bash usa además 2 para un uso incorrecto (un mes mal escrito); el de PowerShell no llega a ese caso, porque la validación del parámetro rechaza el mes antes de correr y, invocado con `-File`, `pwsh` sale con 1 (más adelante, en «Dejar rastro»).

## Analizadores: ShellCheck y PSScriptAnalyzer

Un **analizador estático** (*linter*) lee tu script **sin ejecutarlo** y avisa de lo que parece un error. Para Bash es **ShellCheck**, que conoce las trampas de comillas, de `ls`, de `cd`, y es la herramienta que más errores evita por minuto invertido. Para PowerShell es **PSScriptAnalyzer**, que revisa buenas prácticas: verbos aprobados, alias en scripts, `Write-Host`, variables sin uso.

Este es un script sucio, con los errores típicos de quien aprende, y la salida real de ShellCheck 0.12.0 (14 avisos, cada uno con un código `SC` seguido de su número):

```
#!/bin/bash
cd $1
hoy=`date +%F`
for f in $(ls *.csv); do
    mv $f ventas/
done
total=$(wc -l < ventas/ventas-2026-11.csv)
while read linea; do
    echo $linea
done < notas.txt
sobrante=1
rm -rf $carpeta/*
```

```
sucio.sh:2:1: warning: Use 'cd ... || exit' or 'cd ... || return' in case cd fails. [SC2164]
sucio.sh:2:4: note: Double quote to prevent globbing and word splitting. [SC2086]
sucio.sh:3:1: warning: hoy appears unused. Verify use (or export if used externally). [SC2034]
sucio.sh:3:5: note: Use $(...) notation instead of legacy backticks `...`. [SC2006]
sucio.sh:4:10: error: Iterating over ls output is fragile. Use globs. [SC2045]
sucio.sh:4:15: note: Use ./*glob* or -- *glob* so names with dashes won't become options. [SC2035]
sucio.sh:5:8: note: Double quote to prevent globbing and word splitting. [SC2086]
sucio.sh:7:1: warning: total appears unused. Verify use (or export if used externally). [SC2034]
sucio.sh:8:7: note: read without -r will mangle backslashes. [SC2162]
sucio.sh:9:10: note: Double quote to prevent globbing and word splitting. [SC2086]
sucio.sh:11:1: warning: sobrante appears unused. Verify use (or export if used externally). [SC2034]
sucio.sh:12:8: warning: Use "${var:?}" to ensure this never expands to /* . [SC2115]
sucio.sh:12:8: warning: carpeta is referenced but not assigned. [SC2154]
sucio.sh:12:8: note: Double quote to prevent globbing and word splitting. [SC2086]
```

Cada aviso lleva un código, `SC2086` por ejemplo, y en la wiki del proyecto (`shellcheck.net/wiki/SC2086`) hay una página con el error, el arreglo y cuándo se puede ignorar. Conviene fijarse en los tres niveles: `error` (casi seguro un fallo), `warning` (probable fallo) y `note` (estilo o riesgo). El laboratorio siguiente reproduce un subconjunto de 15 reglas reales de ShellCheck en esta página; no es el programa completo, pero te deja ensayar con tus propios scripts y probar los arreglos.

> **Laboratorio interactivo: ShellCheck en la página: pega un script de Bash, lee los avisos y aplica los arreglos**
>
> Pega un script o carga el ejemplo sucio. El analizador marca las líneas con los códigos de ShellCheck (`SC2086`, `SC2164`, `SC2045` y otros), explica cada uno y puede aplicar el arreglo. Es un subconjunto: para el análisis completo usa el programa o [shellcheck.net](https://www.shellcheck.net).
>
> Es un subconjunto de 15 reglas reales de ShellCheck (SC2148, SC2164, SC2086, SC2006, SC2045, SC2035, SC2046, SC2013, SC2034, SC2154, SC2155, SC2162, SC2115, SC2181 y SC2068), reconocidas con patrones sencillos: sirve para entender cada aviso, no reemplaza al programa. Para el análisis completo usa `shellcheck` en tu terminal o [shellcheck.net](https://www.shellcheck.net).
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/14-scripts-robustos.html#14-lab-1

*Diagrama: **Tres capas de comprobación.** Antes de ejecutar, el analizador (ShellCheck, PSScriptAnalyzer); mientras ejecuta, las defensas del propio script (`set -euo pipefail`, `StrictMode`); y después, las pruebas (bats, Pester). Cada capa atrapa errores que las otras no ven.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/14-scripts-robustos.html#14-diagrama-3))

PSScriptAnalyzer se instala sin administrador con `Install-Module PSScriptAnalyzer -Scope CurrentUser` y se usa con `Invoke-ScriptAnalyzer -Path .\script.ps1`. Sobre un script de seis líneas con los vicios típicos (`gci`, `where`, `rm`, `Write-Host`, una variable sin uso), la versión 1.25.0 avisa de `PSAvoidUsingCmdletAliases` tres veces, `PSAvoidUsingWriteHost`, `PSUseApprovedVerbs` (porque `Borrar-Viejos` no tiene un verbo aprobado), `PSUseSingularNouns` y `PSUseDeclaredVarsMoreThanAssignments`. Los scripts del capítulo pasan sin avisos propios, con una excepción que conviene saber: PSScriptAnalyzer pide que un archivo `.ps1` con acentos se guarde **con BOM** (*byte order mark*, «marca de orden de bytes»: unos pocos bytes al inicio del archivo que anuncian que es **UTF-8**, la codificación de texto que guarda bien las tildes; `PSUseBOMForUnicodeEncodedFile`) porque Windows PowerShell 5.1 lee un UTF-8 sin ella como texto **ANSI** (la codificación antigua de Windows, de un byte por carácter) y rompe los acentos. En PowerShell 7 no pasa; es un caso en que una advertencia depende de dónde se ejecute.

### Práctica (en la terminal): Pasa los dos scripts de ordenar por un analizador y cuenta los avisos

Necesitas `ordenar-oficina.sh` (capítulo 13) y `Ordenar-Oficina.ps1` (capítulo 12). El analizador solo lee los archivos; no cambia nada. Para instalar ShellCheck, usa el administrador de paquetes de tu sistema o el binario de [su página de versiones](https://github.com/koalaman/shellcheck/releases) (sin permisos de administrador basta con descomprimirlo en una carpeta tuya). PSScriptAnalyzer se instala en tu usuario.

```
# Windows
Install-Module PSScriptAnalyzer -Scope CurrentUser
Invoke-ScriptAnalyzer -Path .\Ordenar-Oficina.ps1
shellcheck ordenar-oficina.sh
sed '/^        printf/s/"\$archivo"/$archivo/' ordenar-oficina.sh > sin-comillas.sh
shellcheck sin-comillas.sh

# macOS y Linux
pwsh -NoProfile -Command "Install-Module PSScriptAnalyzer -Scope CurrentUser"
pwsh -NoProfile -Command "Invoke-ScriptAnalyzer -Path ./Ordenar-Oficina.ps1"
shellcheck ordenar-oficina.sh
sed '/^        printf/s/"\$archivo"/$archivo/' ordenar-oficina.sh > sin-comillas.sh
shellcheck sin-comillas.sh
```

1. Instala el módulo (PowerShell te puede preguntar si confías en el repositorio; es la PowerShell Gallery).
2. Corre el analizador sobre el script de PowerShell, y ShellCheck sobre el de Bash (en Windows, desde Git Bash o con el `.exe`).
3. Prueba ahora con una versión «sucia». El `sed` es el mismo del capítulo 13: copia el script a `sin-comillas.sh` quitando las comillas de `$archivo` en la línea del `printf`, sin tocar tu `ordenar-oficina.sh`. Corre ShellCheck sobre la copia (en Windows, esas dos líneas van en Git Bash). Cuando termines, borra `sin-comillas.sh`.

**Qué observar:** los dos scripts de los capítulos pasan limpios (salvo el aviso del BOM, si tu `.ps1` tiene acentos), porque se escribieron pensando en estas reglas. En la copia sin comillas aparece `SC2086`. Cuenta cuántos de los avisos de un script sucio, como el de arriba, son errores que **todavía no te han pasado**: cada uno es un archivo con espacios, un directorio vacío o una variable mal escrita esperando su día.

## Pruebas: bats y Pester

Un analizador revisa cómo está escrito el script; una **prueba** (*test*) comprueba que **hace lo que debe**. Se escribe un caso con una situación conocida y el resultado esperado, y se corre cada vez que se toca el script. **bats** (*Bash Automated Testing System*, bats-core) es el marco de pruebas para scripts de Bash; **Pester** (versión 5) es el de PowerShell, y es el estándar del ecosistema. Ambos parecen un texto de lo que se espera.

Este es un caso de bats para el script de ordenar, con una carpeta temporal por prueba (`setup` corre antes de cada `@test`):

```
#!/usr/bin/env bats

setup() {
    SCRIPT="$BATS_TEST_DIRNAME/ordenar-oficina.sh"
    CARPETA="$BATS_TEST_TMPDIR/oficina"
    mkdir -p "$CARPETA"
    for nombre in "ventas-2026-11.csv" "Acta reunión 3-nov.txt" "acta reunion 10-nov.TXT" \
                  "cotizacion.pdf" "logo.png" "LEEME.txt" "servidor.log"; do
        echo x > "$CARPETA/$nombre"
    done
}

@test "mueve cada extensión a su carpeta, también con espacios y mayúsculas" {
    run "$SCRIPT" "$CARPETA"
    [ "$status" -eq 0 ]
    [ -f "$CARPETA/ventas/ventas-2026-11.csv" ]
    [ -f "$CARPETA/documentos/Acta reunión 3-nov.txt" ]
    [ -f "$CARPETA/documentos/acta reunion 10-nov.TXT" ]
    [ -f "$CARPETA/imagenes/logo.png" ]
}

@test "con -n no mueve nada" {
    run "$SCRIPT" -n "$CARPETA"
    [ "$status" -eq 0 ]
    [ -f "$CARPETA/cotizacion.pdf" ]
    [ ! -d "$CARPETA/documentos" ]
}

@test "una carpeta que no existe da código de salida 1" {
    run "$SCRIPT" "$CARPETA/no-existe"
    [ "$status" -eq 1 ]
}
```

`run` ejecuta el comando guardando su código en `$status` y su salida en `$output`, y cada prueba es un grupo de comprobaciones con `[ ]`: si alguna falla, la prueba falla. La línea `bats ordenar-oficina.bats` las corre; con el script del capítulo 13 pasan las tres (bats-core 1.11 o posterior).

Y esta es la misma idea en Pester 5, contra la versión idempotente de `Ordenar-Oficina.ps1` que se muestra en la sección siguiente:

```
BeforeAll {
    $script:Script = Join-Path $PSScriptRoot 'Ordenar-Oficina.ps1'
}

Describe 'Ordenar-Oficina es idempotente' {
    BeforeEach {
        $script:Carpeta = Join-Path $TestDrive ([guid]::NewGuid().ToString('N'))
        New-Item -ItemType Directory -Path $script:Carpeta | Out-Null
        Set-Content -LiteralPath (Join-Path $script:Carpeta 'ventas-2026-11.csv') -Value 'nuevo'
        Set-Content -LiteralPath (Join-Path $script:Carpeta 'acta reunion 10-nov.TXT') -Value 'nuevo'
    }

    It 'correrlo dos veces deja lo mismo' {
        & $script:Script -Ruta $script:Carpeta 6>$null
        $antes = (Get-ChildItem $script:Carpeta -Recurse).FullName | Sort-Object
        & $script:Script -Ruta $script:Carpeta 6>$null
        $despues = (Get-ChildItem $script:Carpeta -Recurse).FullName | Sort-Object
        $despues | Should -Be $antes
    }

    It 'no pisa un archivo que ya está en el destino' {
        New-Item -ItemType Directory -Path (Join-Path $script:Carpeta 'ventas') | Out-Null
        Set-Content -LiteralPath (Join-Path $script:Carpeta 'ventas/ventas-2026-11.csv') -Value 'viejo'
        & $script:Script -Ruta $script:Carpeta 6>$null
        Get-Content (Join-Path $script:Carpeta 'ventas/ventas-2026-11.csv') | Should -Be 'viejo'
        Join-Path $script:Carpeta 'ventas-2026-11.csv' | Should -Exist
    }
}
```

`Describe` agrupa, `It` es una prueba, `BeforeAll` y `BeforeEach` preparan el terreno y `Should` compara (`-Be`, `-Exist`, `-Throw`...). `$TestDrive` es una carpeta temporal que Pester borra al terminar. Se corre con `Invoke-Pester`. Un detalle de versión: Windows PowerShell 5.1 trae Pester 3.4, cuya sintaxis es otra (`Should Be`, sin guion). El curso usa **Pester 5 o posterior**: `Install-Module Pester -MinimumVersion 5.0 -Scope CurrentUser -SkipPublisherCheck` instala hoy la 6.x, y las dos pruebas de arriba pasan igual con la 5.9.2 y con la 6.3.0. Si quieres exactamente la 5, cambia `-MinimumVersion 5.0` por `-RequiredVersion 5.9.2`. Las pruebas, además, documentan el script: leer qué casos cubre dice qué se espera de él.

## Idempotencia

Una operación es **idempotente** (*idempotent*) si correrla dos veces deja el mismo estado que correrla una. `mkdir -p ventas` lo es; `mkdir ventas` no (falla la segunda vez). Importa porque los scripts se interrumpen, se relanzan y los lanza un programador: un script que no resiste una segunda corrida es un riesgo. Es la misma idea que verás en [DevOps](https://aaramirez.github.io/devops/03-integracion-continua.html) (donde ShellCheck y las pruebas corren en cada cambio) cuando una herramienta de automatización «converge» a un estado en vez de repetir órdenes.

*Diagrama: **Ingenuo contra idempotente.** El script ingenuo dice «crea y mueve»: la segunda corrida falla o pisa lo que ya estaba. El idempotente dice «asegura que esté así»: mira antes de actuar y no toca lo que ya está hecho.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/14-scripts-robustos.html#14-diagrama-4))

El script de ordenar de los capítulos anteriores ya es casi idempotente por una razón: cuando todos los archivos ya fueron movidos, no queda nada suelto que mover. Pero tiene un hueco, y se ve con una carpeta de partida distinta: si llega un archivo nuevo **con el mismo nombre** que uno que ya está en el destino, `mv` lo **pisa en silencio**. Y si al empezar con el estado del capítulo 3, donde `ventas/` ya existe, usas `mkdir ventas documentos imagenes` en vez de `mkdir -p`, falla en la primera corrida. En PowerShell el hueco es otro: `Move-Item` no pisa un archivo que ya está en el destino, pero lo avisa como error no terminante, el script sigue con el siguiente archivo, termina con código 0 y no deja registro de lo que omitió. Esta es la versión idempotente de Bash, con las defensas del capítulo y un registro; la de PowerShell viene justo después:

```
#!/usr/bin/env bash
# ordenar-oficina.sh, versión idempotente.
# Uso: ./ordenar-oficina.sh [-n] [carpeta]
# Códigos de salida: 0 todo bien, 1 error, 2 uso incorrecto.
set -euo pipefail

registrar() {
    printf '%s %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$*" >&2
}

ensayo=0
while getopts "n" opcion; do
    case "$opcion" in
        n) ensayo=1 ;;
        *) echo "Uso: $0 [-n] [carpeta]" >&2; exit 2 ;;
    esac
done
shift $((OPTIND - 1))

carpeta="${1:-.}"
cd "$carpeta" || { registrar "ERROR: no existe la carpeta $carpeta"; exit 1; }

movidos=0
omitidos=0
for archivo in *; do
    [ -f "$archivo" ] || continue
    case "$archivo" in
        LEEME.txt|servidor.log|pedidos.json) continue ;;
        *.*) ;;
        *) continue ;;
    esac

    extension=$(printf '%s' "${archivo##*.}" | tr '[:upper:]' '[:lower:]')
    case "$extension" in
        csv)     destino=ventas ;;
        txt|pdf) destino=documentos ;;
        png|jpg) destino=imagenes ;;
        *)       continue ;;
    esac

    if [ -e "$destino/$archivo" ]; then
        registrar "omitido: $destino/$archivo ya existe"
        omitidos=$((omitidos + 1))
        continue
    fi

    if [ "$ensayo" -eq 1 ]; then
        registrar "ensayo: mv \"$archivo\" $destino/"
    else
        mkdir -p "$destino"
        mv -- "$archivo" "$destino/"
        registrar "movido: $archivo -> $destino/"
        movidos=$((movidos + 1))
    fi
done

registrar "listo: $movidos movidos, $omitidos omitidos"
```

Esta es la misma versión en PowerShell. Fíjate en que hace lo mismo y en el mismo orden: mira antes de actuar, omite y registra, mueve solo si `ShouldProcess` lo permite y termina con un resumen. En un ensayo (`-WhatIf`) no se mueve nada, así que el resumen dice «0 movidos»:

```
<#
.SYNOPSIS
Ordena los archivos sueltos de una carpeta según su extensión, y se puede correr dos veces.

.DESCRIPTION
Versión idempotente de Ordenar-Oficina.ps1. Mueve los archivos que están directamente
en la carpeta: los csv a ventas, los txt y los pdf a documentos, los png y los jpg a
imagenes. Si el destino ya tiene un archivo con ese nombre, no lo pisa: lo omite y lo
registra. Escribe una línea con fecha por cada decisión y un resumen al final.
Admite -WhatIf. Códigos de salida: 0 todo bien, 1 error.

.PARAMETER Ruta
Carpeta que se ordena. Si no se da, la carpeta actual.

.EXAMPLE
.\Ordenar-Oficina.ps1 -Ruta .\oficina -WhatIf
#>
[CmdletBinding(SupportsShouldProcess)]
param(
    [ValidateScript({ Test-Path -LiteralPath $_ -PathType Container })]
    [string]$Ruta = (Get-Location).Path
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

function Registrar([string]$Mensaje) {
    $linea = '{0} {1}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $Mensaje
    Write-Information $linea -InformationAction Continue
}

$destinos = @{
    '.csv' = 'ventas'
    '.txt' = 'documentos'
    '.pdf' = 'documentos'
    '.png' = 'imagenes'
    '.jpg' = 'imagenes'
}
$sinTocar = @('LEEME.txt', 'servidor.log', 'pedidos.json')

$movidos = 0
$omitidos = 0
foreach ($archivo in Get-ChildItem -LiteralPath $Ruta -File) {
    if ($archivo.Name -in $sinTocar) { continue }

    $carpeta = $destinos[$archivo.Extension.ToLowerInvariant()]
    if (-not $carpeta) { continue }

    $destino = Join-Path $Ruta $carpeta
    if (Test-Path -LiteralPath (Join-Path $destino $archivo.Name)) {
        Registrar "omitido: $carpeta/$($archivo.Name) ya existe"
        $omitidos++
        continue
    }

    if ($PSCmdlet.ShouldProcess($archivo.Name, "Mover a $carpeta")) {
        New-Item -ItemType Directory -Path $destino -Force | Out-Null
        Move-Item -LiteralPath $archivo.FullName -Destination $destino
        Registrar "movido: $($archivo.Name) -> $carpeta/"
        $movidos++
    }
}

Registrar "listo: $movidos movidos, $omitidos omitidos"
```

Las herramientas de la idempotencia son pocas: `mkdir -p` (no falla si existe), `[ -e "$destino/$archivo" ]` (mirar antes de actuar), `mv -n` (no sobrescribir), `rm -f` (no falla si no existe) y `ln -sf`. En PowerShell, la versión de arriba usa `Test-Path -LiteralPath (Join-Path $destino $archivo.Name)` antes del `Move-Item`, y `New-Item -ItemType Directory -Force` en lugar de comprobar si la carpeta existe. En ambos casos, correrlo dos veces dice «0 movidos» la segunda vez, y las pruebas de la sección anterior lo comprueban: con una carpeta de partida en el estado del capítulo 3, el árbol de carpetas queda idéntico tras la primera y tras la segunda corrida.

Una advertencia sobre `mv -n`: no se comporta igual en todas partes. En **GNU** coreutils (*GNU core utilities*, el paquete de herramientas básicas de Linux), de la 9.2 a la 9.4 salía con un código distinto de cero cuando saltaba un archivo (con `set -e`, eso detiene el script), y desde la 9.5 volvió a salir con 0 sin avisar; las propias notas de coreutils recomiendan evitarlo por las diferencias entre plataformas. Por eso los scripts de este capítulo comprueban con `[ -e ... ]` y deciden ellos qué hacer, y registran lo que omiten.

> **Laboratorio interactivo: Idempotencia: corre un script ingenuo y uno idempotente una, dos y tres veces**
>
> Elige entre tres versiones del script, parte de una carpeta (la del capítulo 3 o una recién descomprimida), pulsa «Correr el script» varias veces y pulsa «Llegan archivos nuevos» entre una y otra. La tabla de abajo anota qué pasó cada vez. Mira cuál se rompe, cuál pisa un archivo y cuál termina siempre igual.
>
> Simulación de los dos scripts del capítulo sobre la carpeta oficina. Corre el script dos veces seguidas, con cada versión y cada estado de partida, y compara la columna «¿Igual que antes?». Después pulsa «Llegan archivos nuevos» y corre otra vez: ahí se ve quién pisa un archivo y quién lo respeta. En verde, lo recién movido; en rojo, lo que se pisó.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/14-scripts-robustos.html#14-lab-2

## Dejar rastro: registros con fecha y códigos de salida

Un script que corre solo, de madrugada, no tiene a nadie mirando. Cuando algo falla, el único testigo es lo que escribió. Un **registro** (*log*) es una línea por hecho, con **fecha y hora**, escrita siempre en el mismo formato, de modo que se pueda buscar con `grep` y ordenar con `sort`. Los scripts del capítulo escriben líneas como `2026-12-01 08:00:03 listo: ./reportes/reporte-2026-11.txt`: la fecha en formato **ISO** (*International Organization for Standardization*, la norma `AAAA-MM-DD HH:MM:SS`), el mensaje y nada más.

En Bash, `printf '%s %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$*"` produce la línea, y `tee -a archivo` la escribe a la vez en pantalla y al final de un archivo (`-a` es *append*, añadir). En PowerShell, `Add-Content -LiteralPath $bitacora -Value $linea` agrega, y `Write-Information` la muestra. Vale la pena registrar lo que importa y no más: el inicio con sus parámetros, cada decisión relevante (qué se omitió y por qué), los errores con su mensaje, y el final con un resumen y la salida.

El otro rastro es el **código de salida**, que lee quien llamó al script. Los scripts del proyecto usan una convención pequeña: 0 todo bien, 1 error general, 2 uso incorrecto (el mes escrito de forma errónea, solo en Bash), 3 falta un archivo de entrada. En un script de Bash se lee con `$?`; en PowerShell, con `$LASTEXITCODE` tras llamar a un programa externo. Cuando el script corre programado (con cron o con el Programador de tareas), ese número es lo único que distingue un día bueno de uno malo. Dos detalles: un `catch` sin `exit 1` en PowerShell **devuelve 0**, por lo que el error se pierde; y la validación de parámetros de PowerShell cuando se invoca con `-File` sale con 1, no con 2.

## Que corra solo: `cron`, `launchd` y el Programador de tareas

Cada sistema tiene su programador. Es la última pieza: cuando el script es confiable, se le pide al sistema que lo lance a una hora.

**`cron`** (Linux y, aún, macOS) lee una tabla por usuario, la **crontab**, que se edita con `crontab -e` y se muestra con `crontab -l`. Cada línea tiene cinco campos de hora y luego el comando:

```
# minuto hora día-del-mes mes día-de-la-semana  comando
0 8 1 * * cd /home/usuario/oficina && ./reporte-del-mes.sh >> cron.log 2>&1
```

`0 8 1 * *` es «a las 08:00 del día 1 de cada mes». Un asterisco es «cualquiera»; `1,15` una lista; `1-5` un rango (lunes a viernes en el campo de la semana); `*/15` un paso (cada 15). El día de la semana va de 0 a 7, donde 0 y 7 son el domingo. Hay una **regla que sorprende**: si el día del mes **y** el día de la semana están ambos limitados, cron corre cuando coincide **cualquiera** de los dos, no los dos. `0 9 13 * 5` corre el 13 de cada mes **y** todos los viernes. Los atajos `@daily`, `@weekly` y `@monthly` (que equivale a `0 0 1 * *`) cubren los casos comunes. Los datos están en el manual de la sección 5 de `crontab` (`man 5 crontab`).

*Diagrama: **Una expresión de `cron` y sus equivalentes.** Los cinco campos de `0 8 1 * *`, y debajo cómo se pide lo mismo en `launchd` (macOS, un archivo `plist`, de *property list*, «lista de propiedades», con `StartCalendarInterval`) y en el Programador de tareas de Windows (`schtasks /SC MONTHLY`).* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/14-scripts-robustos.html#14-diagrama-5))

Dos advertencias de cron. La primera: el entorno es mínimo. Hay un `PATH` corto, ninguna de tus variables y, sobre todo, otra **carpeta de trabajo**: la personal, no `oficina/`. Los scripts del capítulo usan la carpeta actual si no se les da otra, y sin el `cd` buscarían `./ventas/ventas-2026-11.csv` en el lugar equivocado: saldrían con código 3 y no escribirían nada. Por eso el comando empieza con `cd` a una ruta **absoluta** y sigue con `&&`, de modo que, si el `cd` falla, el script ni se lanza (en el ejemplo, la copia programada vive dentro de `oficina/`). La salida se redirige a un archivo, como arriba (`>> cron.log 2>&1`, ya dentro de `oficina/`); si no, se envía por correo local, donde nadie la lee. La segunda: cron no sabe si tu máquina estaba apagada a las 08:00, y no recupera lo perdido. El editor del laboratorio muestra una expresión en un calendario.

> **Laboratorio interactivo: Editor de expresiones de `cron`: escribe los cinco campos y mira en un calendario cuándo correría**
>
> Cambia los cinco campos o elige un ejemplo (`0 8 * * 1` es «todos los lunes a las 08:00»). El calendario marca los días que corre, y la lista, las próximas diez veces desde hoy. Prueba la trampa «el 13 o los viernes».
>
> Cron mira las líneas cada minuto. Acepta `*` (cualquiera), listas `1,15`, rangos `1-5`, pasos `*/15` y `8-18/2`, nombres de mes y de día (`jan`, `mon`) y los atajos `@daily`, `@weekly`, `@monthly`, `@hourly`, `@yearly` (en el campo del minuto). Prueba el ejemplo «el 13 o los viernes»: si el día del mes y el día de la semana están los dos limitados, cron corre cuando coincide cualquiera de los dos.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/14-scripts-robustos.html#14-lab-3

**`launchd`** es el programador de macOS (cron existe, pero Apple recomienda `launchd`). Los trabajos son archivos `.plist` en `~/Library/LaunchAgents`, con una clave `StartCalendarInterval` para la hora:

```
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>local.reporte-del-mes</string>
    <key>ProgramArguments</key>
    <array>
        <string>/Users/usuario/oficina/reporte-del-mes.sh</string>
    </array>
    <key>WorkingDirectory</key>
    <string>/Users/usuario/oficina</string>
    <key>StandardOutPath</key>
    <string>/Users/usuario/oficina/launchd.log</string>
    <key>StandardErrorPath</key>
    <string>/Users/usuario/oficina/launchd.log</string>
    <key>StartCalendarInterval</key>
    <dict>
        <key>Day</key><integer>1</integer>
        <key>Hour</key><integer>8</integer>
        <key>Minute</key><integer>0</integer>
    </dict>
</dict>
</plist>
```

Sin `WorkingDirectory`, `launchd` lanza el trabajo desde la carpeta raíz (`/`) y el script no encontraría `ventas/`; `StandardOutPath` y `StandardErrorPath` guardan lo que el script imprime. Se carga con `launchctl` y, a diferencia de cron, si el Mac estaba dormido a la hora, `launchd` lanza el trabajo al despertar. En Linux, con `systemd` (el sistema que arranca y vigila los servicios, como viste en el capítulo de [procesos y servicios](https://aaramirez.github.io/linea-de-comandos/09-procesos-y-servicios.html)), la pieza equivalente es un **temporizador** (*timer*) con `OnCalendar=*-*-01 08:00:00`. El curso no carga estos archivos: se dejan como referencia a la documentación de Apple.

En Windows, el **Programador de tareas** (*Task Scheduler*) tiene su interfaz gráfica (`taskschd.msc`) y dos formas de línea de comandos. Con PowerShell: `New-ScheduledTaskAction`, `New-ScheduledTaskTrigger` (diario, semanal, una vez) y `Register-ScheduledTask`; pero el disparador **mensual** no existe como parámetro, y para «el día 1 de cada mes» se usa la herramienta clásica:

```
schtasks /Create /TN "ReporteDelMes" /SC MONTHLY /D 1 /ST 08:00 /TR "pwsh -NoProfile -File C:\Users\usuario\oficina\reporte-del-mes.ps1 -Carpeta C:\Users\usuario\oficina"
```

Con `/SC MONTHLY /D 1 /ST 08:00` se pide el día 1 a las 08:00. Aquí también la carpeta de trabajo no es `oficina\`, y por eso el comando le pasa `-Carpeta` con la ruta completa. El Programador de tareas no guarda lo que el script imprime: el rastro es la bitácora `reportes\reporte-del-mes.log` y el código de salida, que la aplicación gráfica muestra como «resultado de la última ejecución». `schtasks /Query` lista tareas y `schtasks /Delete /TN "ReporteDelMes"` la quita. En esta práctica no se crea nada: solo se mira lo que ya hay.

### Práctica (en la terminal): Mira las tareas programadas que ya corren en tu equipo, sin cambiar nada

Solo se leen: no se crea, edita ni borra ninguna tarea. Es normal ver pocas o ninguna cosa en `crontab`: el mensaje «no crontab for …» es una respuesta válida.

```
# Windows
Get-ScheduledTask | Where-Object State -eq Ready | Select-Object -First 10 TaskName

# macOS
crontab -l
launchctl list | head -n 10

# Linux
crontab -l
systemctl list-timers --no-pager | head -n 10
```

**Qué observar:** cuántas tareas hay ya funcionando sin que nadie las lance: actualizaciones de programas, copias, limpiezas, comprobaciones de licencias. En una máquina de escritorio de Windows suele haber decenas. Cada una es un script o un programa con una hora, un lugar donde escribe y un código de salida; ahora sabes lo que tendría que cumplir para fiarse de él.

## Proyecto final: el reporte del mes en PowerShell y en Bash

El proyecto junta todo: un script que lee las ventas de un mes y el registro del servidor web y escribe un resumen. Se hace **dos veces**, en PowerShell y en Bash, y los dos deben producir **exactamente el mismo archivo, byte por byte**. Es una buena prueba de que se entendió lo que cada lenguaje hace por su cuenta: la configuración regional de los números, el orden de ordenar, la codificación y los finales de línea.

*Diagrama: **El proyecto final.** Dos entradas (`ventas/ventas-AAAA-MM.csv` y `servidor.log`), un script en cada lenguaje con las mismas defensas, un archivo temporal que se mueve a su sitio al final, y el mismo `reportes/reporte-AAAA-MM.txt` como resultado, más un registro con fecha.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/14-scripts-robustos.html#14-diagrama-6))

El resultado para `2026-11` con los archivos de `oficina/` es este:

```
Reporte de ventas de noviembre de 2026
Equipo de ventas a empresas, Tienda Ejemplo
Ventas: 60, total 12212.30 USD
Por vendedor:
    4133.20  Ximena Prado
    3587.20  Gabriela Núñez
    2319.40  Mateo Ortega
    2172.50  Camilo Leiva
Web del 30-11-2026: 1200 peticiones, 54 con error 404, 10 con error 500
Páginas más pedidas:
  172 /producto/SKU-00088
  127 /producto/SKU-00017
  111 /static/app.css
  107 /
   91 /static/app.js
```

Esta es la versión de Bash (`reporte-del-mes.sh`):

```
#!/usr/bin/env bash
# reporte-del-mes.sh: resume las ventas de un mes y la actividad del servidor web.
# Uso: ./reporte-del-mes.sh [AAAA-MM] [carpeta]
#   AAAA-MM  el mes; si falta, el mes anterior al de hoy
#   carpeta  la carpeta oficina; si falta, la actual
# Lee ventas/ventas-AAAA-MM.csv y servidor.log, y escribe reportes/reporte-AAAA-MM.txt.
# Códigos de salida: 0 todo bien, 1 error, 2 uso incorrecto, 3 falta un archivo de entrada.
set -euo pipefail
export LC_ALL=C          # punto decimal y orden de bytes iguales en cualquier equipo

meses=(enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre)

if [ $# -ge 1 ]; then
    mes_pedido="$1"
else
    anio=$(date +%Y)
    numero=$((10#$(date +%m) - 1))
    if [ "$numero" -eq 0 ]; then numero=12; anio=$((anio - 1)); fi
    mes_pedido=$(printf '%04d-%02d' "$anio" "$numero")
fi
carpeta="${2:-.}"

if [[ ! "$mes_pedido" =~ ^[0-9]{4}-(0[1-9]|1[0-2])$ ]]; then
    echo "Uso: $0 [AAAA-MM] [carpeta]" >&2
    exit 2
fi
anio="${mes_pedido%-*}"
numero=$((10#${mes_pedido#*-}))
nombre_mes="${meses[numero - 1]}"

csv="$carpeta/ventas/ventas-$mes_pedido.csv"
registro="$carpeta/servidor.log"
salida="$carpeta/reportes/reporte-$mes_pedido.txt"
bitacora="$carpeta/reportes/reporte-del-mes.log"

# La bitácora solo se escribe si reportes/ ya existe: se crea después de validar las entradas.
registrar() {
    local linea
    linea="$(date '+%Y-%m-%d %H:%M:%S') $*"
    echo "$linea" >&2
    if [ -d "$carpeta/reportes" ]; then echo "$linea" >> "$bitacora"; fi
}

for entrada in "$csv" "$registro"; do
    if [ ! -f "$entrada" ]; then
        registrar "ERROR: falta $entrada"
        exit 3
    fi
done

mkdir -p "$carpeta/reportes"
temporal=$(mktemp "$carpeta/reportes/.reporte.XXXXXX")
trap 'rm -f "$temporal"' EXIT

registrar "inicio: reporte de $mes_pedido"

# Ventas: filas, total y suma por vendedor (la columna 3 es el monto, la 2 el vendedor).
resumen=$(awk -F, 'NR > 1 { sub(/\r$/, ""); filas++; total += $3; suma[$2] += $3 }
    END { printf "%d %.2f\n", filas, total
          for (v in suma) printf "%.2f\t%s\n", suma[v], v }' "$csv")
read -r filas total <<< "$(head -n 1 <<< "$resumen")"

# Fecha y conteos del registro web (formato combinado: campo 4 fecha, campo 9 código).
fecha=$(awk 'NR == 1 {
    split("Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec", m, " ")
    for (i = 1; i <= 12; i++) num[m[i]] = i
    split($4, p, /[\[\/:]/)
    printf "%02d-%02d-%s", p[2], num[p[3]], p[4]; exit }' "$registro")
read -r peticiones e404 e500 <<< "$(awk '{ n++ } $9 == 404 { a++ } $9 == 500 { b++ }
    END { printf "%d %d %d", n, a, b }' "$registro")"

{
    echo "Reporte de ventas de $nombre_mes de $anio"
    echo "Equipo de ventas a empresas, Tienda Ejemplo"
    echo "Ventas: $filas, total $total USD"
    echo "Por vendedor:"
    tail -n +2 <<< "$resumen" | sort -t $'\t' -k1,1nr | while IFS=$'\t' read -r monto vendedor; do
        printf '  %9.2f  %s\n' "$monto" "$vendedor"
    done
    echo "Web del $fecha: $peticiones peticiones, $e404 con error 404, $e500 con error 500"
    echo "Páginas más pedidas:"
    cut -d' ' -f7 "$registro" | sort | uniq -c | sort -k1,1nr -k2 | awk 'NR <= 5' | while read -r cuantas ruta; do
        printf '%5d %s\n' "$cuantas" "$ruta"
    done
} > "$temporal"

chmod 644 "$temporal"
mv "$temporal" "$salida"
registrar "listo: $salida"
```

Varias decisiones están ahí por una razón concreta. `LC_ALL=C` fija el punto decimal y el orden por bytes, para que dos equipos con idioma distinto produzcan lo mismo. `10#` fuerza base 10 (sin él, `08` se tomaría por un octal inválido). El resultado se escribe en un archivo temporal (`mktemp`) y solo se **mueve** a su sitio al final: quien lee el reporte nunca ve uno a medias. `chmod 644` es porque `mktemp` crea el archivo con permisos `600`. Y `printf '%9.2f'` rellena por **bytes** y no por caracteres: «Gabriela Núñez» tiene 14 caracteres y 16 bytes en UTF-8, de modo que si el relleno fuera después del nombre, quedaría desalineado. Aquí el relleno va antes del número, así que no hace falta.

Y esta es la versión de PowerShell (`reporte-del-mes.ps1`):

```
<#
.SYNOPSIS
Resume las ventas de un mes y la actividad del servidor web.

.DESCRIPTION
Lee ventas/ventas-AAAA-MM.csv y servidor.log de la carpeta oficina y escribe
reportes/reporte-AAAA-MM.txt. Códigos de salida: 0 todo bien, 1 error (un mes mal
escrito también sale con 1), 3 falta un archivo de entrada. Requiere PowerShell 7.

.PARAMETER Mes
El mes, como AAAA-MM. Si falta, el mes anterior al de hoy.

.PARAMETER Carpeta
La carpeta oficina. Si falta, la actual.
#>
#Requires -Version 7
[CmdletBinding()]
param(
    [ValidatePattern('^\d{4}-(0[1-9]|1[0-2])$')]
    [string]$Mes = (Get-Date).AddMonths(-1).ToString('yyyy-MM', [cultureinfo]::InvariantCulture),

    [string]$Carpeta = (Get-Location).Path
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
$inv = [cultureinfo]::InvariantCulture

$meses = 'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto',
         'septiembre', 'octubre', 'noviembre', 'diciembre'
$anio, $numero = $Mes -split '-'
$nombreMes = $meses[[int]$numero - 1]

$csv = Join-Path $Carpeta "ventas/ventas-$Mes.csv"
$registro = Join-Path $Carpeta 'servidor.log'
$reportes = Join-Path $Carpeta 'reportes'
$salida = Join-Path $reportes "reporte-$Mes.txt"
$bitacora = Join-Path $reportes 'reporte-del-mes.log'

# La bitácora solo se escribe si reportes/ ya existe: se crea después de validar las entradas.
function Registrar([string]$Mensaje) {
    $linea = '{0} {1}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $Mensaje
    if (Test-Path -LiteralPath $reportes -PathType Container) {
        Add-Content -LiteralPath $bitacora -Value $linea
    }
    Write-Information $linea -InformationAction Continue
}

foreach ($entrada in $csv, $registro) {
    if (-not (Test-Path -LiteralPath $entrada -PathType Leaf)) {
        Registrar "ERROR: falta $entrada"
        exit 3
    }
}

New-Item -ItemType Directory -Path $reportes -Force | Out-Null
$temporal = Join-Path $reportes ".reporte.$([guid]::NewGuid().ToString('N'))"
try {
    Registrar "inicio: reporte de $Mes"

    # Ventas: filas, total y suma por vendedor.
    $ventas = Import-Csv -LiteralPath $csv -Encoding utf8 | ForEach-Object {
        [pscustomobject]@{ Vendedor = $_.vendedor; Monto = [decimal]::Parse($_.monto, $inv) }
    }
    $total = ($ventas | Measure-Object -Property Monto -Sum).Sum
    $porVendedor = $ventas | Group-Object Vendedor | ForEach-Object {
        [pscustomobject]@{
            Vendedor = $_.Name
            Total    = ($_.Group | Measure-Object -Property Monto -Sum).Sum
        }
    } | Sort-Object Total -Descending

    # Registro web: campo 4 la fecha, campo 7 la ruta, campo 9 el código.
    $lineas = [IO.File]::ReadAllLines($registro)
    $campos = $lineas[0] -split ' '
    $dia, $mesLog, $anioLog = ($campos[3].TrimStart('[') -split ':')[0] -split '/'
    $numMes = [array]::IndexOf(('Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'), $mesLog) + 1
    $fecha = '{0}-{1:00}-{2}' -f $dia, $numMes, $anioLog
    $e404 = 0
    $e500 = 0
    $rutas = foreach ($linea in $lineas) {
        $c = $linea -split ' '
        if ($c[8] -eq '404') { $e404++ }
        if ($c[8] -eq '500') { $e500++ }
        $c[6]
    }
    $masPedidas = $rutas | Group-Object | Sort-Object @{ Expression = 'Count'; Descending = $true }, Name |
        Select-Object -First 5

    $texto = [System.Collections.Generic.List[string]]::new()
    $texto.Add("Reporte de ventas de $nombreMes de $anio")
    $texto.Add('Equipo de ventas a empresas, Tienda Ejemplo')
    $texto.Add("Ventas: $($ventas.Count), total $($total.ToString('F2', $inv)) USD")
    $texto.Add('Por vendedor:')
    foreach ($v in $porVendedor) {
        $texto.Add(('  {0,9}  {1}' -f $v.Total.ToString('F2', $inv), $v.Vendedor))
    }
    $texto.Add("Web del ${fecha}: $($lineas.Count) peticiones, $e404 con error 404, $e500 con error 500")
    $texto.Add('Páginas más pedidas:')
    foreach ($p in $masPedidas) {
        $texto.Add(('{0,5} {1}' -f $p.Count, $p.Name))
    }

    # UTF-8 sin BOM y saltos de línea LF, también en Windows.
    Set-Content -LiteralPath $temporal -Value (($texto -join "`n") + "`n") -Encoding utf8NoBOM -NoNewline
    Move-Item -LiteralPath $temporal -Destination $salida -Force
    Registrar "listo: $salida"
}
catch {
    Registrar "ERROR: $($_.Exception.Message)"
    exit 1
}
finally {
    if (Test-Path -LiteralPath $temporal) { Remove-Item -LiteralPath $temporal }
}
```

Tres cosas del lado de PowerShell son las que de otro modo harían diferir los dos archivos. Los números pasan por la **cultura invariante** (*invariant culture*, una configuración regional neutra que siempre usa el punto decimal), con `[cultureinfo]::InvariantCulture`, para que `12212.30` no salga como `12212,30` en un equipo con configuración regional en español. El archivo se escribe con `-Encoding utf8NoBOM` y `-NoNewline`, con saltos de línea `LF` explícitos: en Windows PowerShell 5.1 el valor por omisión sería **ANSI** (la codificación antigua de Windows, de un byte por carácter, que no guarda bien todas las tildes) y `Set-Content` terminaría cada línea con **CRLF** (*carriage return* y *line feed*, el fin de línea de Windows; `LF` es el de macOS y Linux). Y los empates en «páginas más pedidas» (dos rutas con la misma cantidad) no ocurren con estos datos: las cinco primeras cuentas son distintas. Si ocurrieran, los dos scripts podrían desempatar distinto: `Group-Object` no distingue mayúsculas (`-CaseSensitive` lo corrige) y `Sort-Object` ordena según la cultura, mientras que `sort` con `LC_ALL=C` ordena por bytes; para garantizarlo en el caso general habría que comparar con `[string]::CompareOrdinal`. Por eso el script exige PowerShell 7 con `#Requires -Version 7`.

Se invocan sobre una copia de `oficina/` (con los **CSV**, *valores separados por comas*, ya en `ventas/`) así: `pwsh -NoProfile -File reporte-del-mes.ps1 -Mes 2026-11 -Carpeta ./oficina` y `bash reporte-del-mes.sh 2026-11 oficina`. Ambos terminan con código 0 y escriben un archivo idéntico, byte por byte, al bloque de arriba; la práctica siguiente lo comprueba. Si no das el mes, usan el mes anterior al de hoy, que es lo que quieres cuando los lanza un programador el día 1. Los dos crean `reportes/` solo después de comprobar que existen sus entradas: si falta una, salen con código 3 y no dejan carpetas vacías.

### Práctica (en la terminal): Corre el reporte del mes sobre `oficina/`, compáralo con el resultado esperado y córrelo otra vez

Guarda el script de tu sistema junto a la carpeta `oficina/` (`reporte-del-mes.ps1` en Windows, `reporte-del-mes.sh` en macOS y Linux) y guarda el bloque «El resultado para 2026-11» como `esperado.txt`. Necesitas los CSV en `ventas/`, como los dejó el capítulo 3; si ordenaste `oficina/` en el capítulo 12 o 13, ya están ahí. El script solo escribe dentro de `oficina/reportes/`, y puedes borrar esa carpeta cuando termines.

```
# Windows
pwsh -NoProfile -File .\reporte-del-mes.ps1 -Mes 2026-11 -Carpeta .\oficina
((Get-Content esperado.txt -Encoding utf8) -join "`n") -ceq ((Get-Content oficina\reportes\reporte-2026-11.txt -Encoding utf8) -join "`n")
pwsh -NoProfile -File .\reporte-del-mes.ps1 -Mes 2026-11 -Carpeta .\oficina
pwsh -NoProfile -File .\reporte-del-mes.ps1 -Mes 2026-12 -Carpeta .\oficina
$LASTEXITCODE
Get-Content oficina\reportes\reporte-del-mes.log
Get-ChildItem oficina\reportes -Force -Name

# macOS y Linux
chmod +x reporte-del-mes.sh
./reporte-del-mes.sh 2026-11 oficina
diff esperado.txt oficina/reportes/reporte-2026-11.txt && echo "igual"
./reporte-del-mes.sh 2026-11 oficina
./reporte-del-mes.sh 2026-12 oficina; echo "código: $?"
cat oficina/reportes/reporte-del-mes.log
ls -a oficina/reportes
```

1. Corre el reporte de noviembre y compáralo con `esperado.txt`. En Windows la comparación imprime `True`; en macOS y Linux, `diff` no imprime nada y aparece «igual».
2. Corre el mismo reporte otra vez.
3. Pide un mes que no tiene archivo (`2026-12`) y mira el código de salida.
4. Lee la bitácora y la lista de `reportes/`.

**Qué observar:** el archivo coincide con el esperado, línea por línea y tilde por tilde («Gabriela Núñez»). La segunda corrida deja el mismo reporte (el script lo reescribe con el mismo contenido) y suma dos líneas a la bitácora. El mes sin datos termina con código 3, escribe `ERROR: falta …/ventas-2026-12.csv` (en pantalla y en la bitácora) y no toca el reporte que ya estaba. En `reportes/` solo hay el reporte y la bitácora: el archivo temporal se borra siempre.

> **En la práctica.** El reporte del mes, tal como está aquí, es la forma que toman muchos trabajos reales de un operador: un script pequeño que lee lo que el sistema ya genera (un export de ventas, un registro de servidor), calcula lo que alguien necesita y lo deja en un archivo a una hora fija. Lo que lo distingue de un script improvisado es lo que ya se vio: entradas comprobadas, un resultado que nunca queda a medias, un registro con fecha, un código de salida y pruebas. Cuando falla un día 1 a las 08:00, alguien lo sabe a las 08:01.

## Lo que te llevas

Un script es confiable cuando falla en voz alta, se puede correr dos veces y deja registro de lo que hizo. Para fallar en voz alta, `set -euo pipefail`, `trap` y `Set-StrictMode`; antes de correrlo, ShellCheck y PSScriptAnalyzer lo leen; con bats y Pester se comprueba que hace lo que dice; la idempotencia lo hace seguro de relanzar; las líneas con fecha y los códigos de salida dejan rastro; y `cron`, `launchd` o el Programador de tareas lo lanzan sin ti. Con esto terminas el curso: ya sabes mover, buscar, filtrar, automatizar y programar desde la terminal, y puedes seguir con [Fundamentos de programación](https://aaramirez.github.io/fundamentos-programacion/) para los lenguajes en los que escribirás los programas más grandes, o con [DevOps](https://aaramirez.github.io/devops/) para llevar estos scripts a pipelines de despliegue.

## Pruébate

### Pruébate

- **¿Qué hacen `-e`, `-u` y `-o pipefail` de `set -euo pipefail`?**
  Respuesta: `-e` termina el script al fallar un comando; `-u` trata una variable inexistente como un error; `pipefail` hace que una tubería falle si falla cualquiera de sus comandos, no solo el último.
- **¿Por qué `((x++))` puede terminar un script con `set -e` cuando `x` vale 0?**
  Respuesta: Porque la expresión devuelve el valor anterior, 0, y para el shell un resultado de 0 en `(( ))` es «falso», o sea código de salida 1.
- **¿Qué diferencia hay entre un analizador como ShellCheck y una prueba de bats?**
  Respuesta: El analizador lee el script sin ejecutarlo y avisa de patrones peligrosos; la prueba lo ejecuta en una situación conocida y comprueba el resultado. Atrapan errores distintos.
- **¿Por qué `mkdir -p ventas` es idempotente y `mkdir ventas` no?**
  Respuesta: Porque `-p` no falla si la carpeta ya existe: correrlo dos veces deja el mismo estado. Sin `-p`, la segunda vez da error.
- **En cron, ¿cuándo corre `0 9 13 * 5`?**
  Respuesta: A las 09:00 del día 13 de cada mes **y** a las 09:00 de todos los viernes: cuando el día del mes y el de la semana están los dos limitados, basta con que coincida uno.
- **¿Por qué la línea de cron del reporte empieza con `cd /home/usuario/oficina &&`?**
  Respuesta: Porque cron arranca en la carpeta personal, no en `oficina/`, y los scripts usan la carpeta actual por omisión: sin el `cd` buscarían `./ventas/…` en el lugar equivocado y saldrían con código 3. El `&&` evita lanzar el script si el `cd` falla.
- **¿Por qué los dos scripts del reporte escriben primero a un archivo temporal y luego lo mueven?**
  Respuesta: Para que quien lea `reporte-AAAA-MM.txt` nunca vea un archivo a medias: si el script falla, el temporal se borra y el reporte anterior queda intacto.

## Para investigar

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es un *lock file* y cómo evita que dos copias del mismo script corran a la vez?
   Pista: busca «bash flock script single instance».
2. ¿Qué hace `set -x` y cómo ayuda a depurar un script de Bash?
   Pista: busca «bash set -x debug».
3. ¿Qué es `Set-PSDebug -Trace 1` y qué se puede depurar paso a paso en Visual Studio Code?
   Pista: busca «PowerShell debugging VS Code breakpoints».
4. ¿Qué diferencia hay entre un *timer* de `systemd` y una línea de `cron`?
   Pista: busca «systemd timer vs cron».
5. ¿Qué es la integración continua y cómo corre ShellCheck y Pester en cada cambio de un repositorio?
   Pista: busca «GitHub Actions shellcheck Pester».

## Para saber más

### Para saber más

- [ShellCheck, la wiki](https://www.shellcheck.net/wiki/SC2086) · una página por cada aviso, con el error y su arreglo, en inglés
- [bats-core, documentación](https://bats-core.readthedocs.io/en/stable/) · cómo se escriben y corren las pruebas de Bash, en inglés
- [Pester, inicio rápido](https://pester.dev/docs/quick-start) · pruebas en PowerShell, en inglés
- [PSScriptAnalyzer](https://learn.microsoft.com/en-us/powershell/utility-modules/psscriptanalyzer/overview) · reglas y uso, en inglés
- [crontab(5), el manual](https://man7.org/linux/man-pages/man5/crontab.5.html) · los cinco campos y la regla del día del mes y de la semana, en inglés
- [crontab guru](https://crontab.guru/) · un editor en línea de expresiones de cron, en inglés
- [schtasks create, Microsoft Learn](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/schtasks-create) · tareas programadas desde la línea de comandos, en inglés
- [Creating Launch Daemons and Agents, Apple](https://developer.apple.com/library/archive/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/CreatingLaunchdJobs.html) · los trabajos de launchd y StartCalendarInterval, en inglés

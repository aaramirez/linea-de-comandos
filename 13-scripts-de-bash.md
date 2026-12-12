---
titulo: "Scripts de Bash"
curso: "Línea de comandos y PowerShell"
posicion: "Capítulo 13 de 14"
url: https://aaramirez.github.io/linea-de-comandos/13-scripts-de-bash.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Scripts de Bash

*Bash hace lo mismo que PowerShell con otra filosofía: todo es texto, y el texto se parte en palabras en cuanto te descuidas. Este capítulo escribe `ordenar-oficina.sh`, el mismo trabajo del capítulo anterior, y se detiene en lo que más errores produce en el mundo de los scripts: las comillas y el orden en que Bash expande cada línea antes de ejecutarla. Al final sabrás qué funciona en `sh`, en Bash y en zsh.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/linea-de-comandos/13-scripts-de-bash.html.

El material de Computación está en proceso de curado: puede tener errores.

## Del comando al script: el *shebang*, `chmod +x` y `./`

Un **script de Bash** (*Bash script*) es un archivo de texto con comandos, igual que un `.ps1`. La diferencia está en cómo el sistema sabe quién debe leerlo. En macOS y Linux no importa la extensión: importan dos cosas. La primera línea puede ser un **shebang** (*shebang*, también `#!`, «almohadilla y admiración»): `#!/usr/bin/env bash`. Le dice al sistema qué programa debe interpretar el archivo. La segunda es el **permiso de ejecución** (*execute permission*), que se da con `chmod +x`, como viste en el capítulo de [usuarios y permisos](https://aaramirez.github.io/linea-de-comandos/08-usuarios-y-permisos.html).

```
chmod +x ordenar-oficina.sh
./ordenar-oficina.sh -n oficina
```

El `./` es obligatorio por la misma razón que el `.\` de PowerShell: la carpeta actual no está en el `PATH`, y escribir solo `ordenar-oficina.sh` buscaría en otra parte («command not found»). Si llamas al intérprete tú mismo, `bash ordenar-oficina.sh`, no hace falta ni el permiso ni el shebang.

*Diagrama: **Qué pasa cuando escribes `./ordenar-oficina.sh`.** El shell crea un proceso hijo (`fork`), el núcleo del sistema lee el shebang y reemplaza ese proceso por el intérprete (`exec`), y el intérprete lee el archivo línea por línea. Al terminar, el código de salida vuelve al padre.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/13-scripts-de-bash.html#13-diagrama-1))

`#!/usr/bin/env bash` en lugar de `#!/bin/bash` busca Bash en el `PATH`: en macOS el Bash de `/bin` es la versión 3.2 de 2006 y quien instaló uno más nuevo con Homebrew lo tiene en otra ruta. Los fundamentos de procesos, `fork` y `exec` los cuenta el curso de [Sistemas operativos](https://aaramirez.github.io/sistemas-operativos/03-procesos.html); aquí basta con la idea.

En Windows, Git Bash (que ya instalaste en el capítulo de [entorno](https://aaramirez.github.io/linea-de-comandos/10-entorno-y-programas.html)) corre estos scripts igual; **WSL** (*Windows Subsystem for Linux*, «subsistema de Windows para Linux», que corre un Linux completo dentro de Windows) también. Un script copiado desde Windows puede traer finales de línea `CRLF` (*carriage return* y *line feed*, el par de caracteres con que Windows marca el fin de una línea; macOS y Linux usan solo `LF`), y Bash lo rechaza con un mensaje extraño (`$'\r': command not found`). `dos2unix` o guardar con finales `LF` lo resuelve.

Todo programa termina con un **código de salida** (*exit status*): 0 es éxito y cualquier otro valor, fallo. El shell lo guarda en `$?`. Valores con significado: 126 (el archivo no es ejecutable), 127 (no se encontró el comando) y 128 más *n* (muerto por la señal *n*; 130 es `Ctrl+C`). `exit 1` lo fija en tu script.

## Variables y comillas: simples, dobles y por qué `"$var"` casi siempre

Una variable se asigna **sin espacios** alrededor del `=` y se lee con `$`: `mes=2026-11` y `echo "$mes"`. No tiene tipo: todo es texto. Hay tres formas de escribir un texto y cada una hace algo distinto:

- **Comillas simples** (`'...'`): todo literal. `'$mes'` es el signo de pesos y la palabra.
- **Comillas dobles** (`"..."`): reemplazan `$variable`, `$(comando)` y `$((cuenta))`, pero **no parten el resultado en palabras**.
- **Sin comillas**: reemplaza, **parte en palabras por los espacios** y además interpreta los comodines (`*`, `?`).

Esa última línea es el origen de la mitad de los errores de Bash. Mira qué pasa con un archivo llamado `Acta reunión 3-nov.txt`, con espacios:

```
archivo="Acta reunión 3-nov.txt"
mv $archivo documentos/       # mv recibe TRES palabras de origen: Acta, reunión, 3-nov.txt
mv "$archivo" documentos/     # mv recibe UNA
```

Sin comillas, `mv` recibe `Acta`, `reunión`, `3-nov.txt` y `documentos/`, e intenta mover los tres primeros a la carpeta. Falla con «mv: cannot stat 'Acta': No such file or directory» (el texto sale traducido en un sistema en español) o, peor, mueve un archivo que no era. En PowerShell no pasa, porque ahí cada archivo es un objeto y no un texto que se pueda partir.

*Diagrama: **Qué recibe `mv` con y sin comillas.** El mismo archivo con espacios, la misma línea. A la izquierda la variable sin comillas se parte en tres palabras. A la derecha, con comillas, `mv` recibe un solo argumento.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/13-scripts-de-bash.html#13-diagrama-2))

Un detalle que engaña: `echo` **esconde el problema**, porque junta sus argumentos con un espacio y lo que ves parece un solo nombre. Para ver cuántas palabras llegan de verdad, usa `printf '<%s> '`, que encierra cada argumento entre `<` y `>`:

```
printf '<%s> ' $archivo; echo        # <Acta> <reunión> <3-nov.txt>
printf '<%s> ' "$archivo"; echo      # <Acta reunión 3-nov.txt>
```

La regla del capítulo es una sola: **pon comillas dobles alrededor de cada `$variable`**, salvo que quieras de verdad que se parta. Las excepciones se cuentan con una mano, y **ShellCheck** (un analizador gratuito de scripts de Bash, en [shellcheck.net](https://www.shellcheck.net), que los lee sin ejecutarlos y marca errores como este; el capítulo de [scripts robustos](https://aaramirez.github.io/linea-de-comandos/14-scripts-robustos.html) lo usa) te avisa del olvido. Dentro de `[[ ]]` y en una asignación simple (`a=$b`) las comillas no hacen falta, pero ponerlas tampoco daña.

> **Laboratorio interactivo: Comillas con archivos con espacios: `for` sobre `$(ls)`, `"$(ls)"` y `*`, y `$f` contra `"$f"`**
>
> Elige cómo se genera la lista de archivos y si la variable lleva comillas, y pulsa «Una vuelta» para ver, una a una, qué recibe `mv` en cada iteración con los archivos de `oficina/` que tienen espacios. La combinación segura es la que mira el comodín `*` y cita la variable.
>
> Simulación: los once archivos sueltos de la carpeta oficina, cinco con espacios en el nombre. «mv» mueve un argumento solo si existe un archivo con ese nombre exacto; si no, falla con «No such file or directory», como el verdadero. Cambia las dos listas y avanza vuelta por vuelta.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/13-scripts-de-bash.html#13-lab-1

Las llaves delimitan el nombre cuando va pegado a texto: `"${mes}_reporte"` (sin llaves, Bash buscaría una variable `mes_reporte`). Además, ofrecen **valores por omisión** y recortes: `${1:-.}` vale `$1` y, si está vacío, un punto; `${archivo##*.}` quita el prefijo más largo que termine en punto y deja la extensión; `${archivo%.*}` quita la extensión; `${#archivo}` da la longitud. Son los que usa `ordenar-oficina.sh`. `${var,,}` convierte a minúsculas, pero solo desde Bash 4 y no existe en el 3.2 de macOS; por eso el script usa `tr`.

## El orden de las expansiones: llaves, tilde, variables, sustitución de comandos, aritmética, división en palabras y comodines

Antes de ejecutar una línea, Bash la **expande**, y lo hace siempre en el mismo orden. Entender ese orden explica casi todo lo que sorprende. Según el manual de **GNU** Bash (*GNU's Not Unix*, el proyecto que dio a Linux casi todas sus herramientas; §3.5), las etapas son:

1. **Llaves** (*brace expansion*): `{a,b}` y `{1..3}` generan varias palabras: `doc.{txt,pdf}` da `doc.txt doc.pdf`.
2. **Tilde** (*tilde expansion*): `~` se vuelve la carpeta personal.
3. **Parámetros y variables**: `$mes` y `${mes}`.
4. **Sustitución de comandos**: `$(date +%Y)`.
5. **Aritmética**: `$((mes + 1))`.
6. **División en palabras** (*word splitting*): lo que salió de las etapas 3 a 5 **sin comillas** se parte por espacios, tabuladores y saltos de línea (los que dice la variable IFS (*internal field separator*, «separador interno de campos»)).
7. **Comodines** (*filename expansion*, *globbing*): `*`, `?` y `[abc]` se reemplazan por los nombres de archivo que coinciden.
8. **Eliminación de comillas** (*quote removal*): se quitan las comillas que estaban escritas.

Las etapas 2 a 5 ocurren en una sola pasada de izquierda a derecha. Solo tres etapas pueden **aumentar la cantidad de palabras**: las llaves, la división en palabras y los comodines. Hay una excepción que hace lo mismo desde otro lugar: `"$@"` y `"${arr[@]}"`, aun entre comillas, se expanden a una palabra por cada argumento o elemento (sin partir ninguno). Y de ahí viene todo: las comillas dobles impiden las etapas 6 y 7 sobre el resultado, y por eso `"$archivo"` es una palabra segura.

*Diagrama: **Las ocho expansiones de Bash, en orden.** Una línea entra por la izquierda; cada etapa la transforma y la pasa a la siguiente. Marcadas, las tres que pueden multiplicar palabras.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/13-scripts-de-bash.html#13-diagrama-3))

El orden tiene consecuencias que se pueden comprobar. Como las llaves van **antes** que las variables, `{1..$n}` no cuenta hasta `n`: la llave se expande cuando `$n` aún no se ha sustituido, y se queda sin cambios (para eso existe `seq` o el `for ((i=1; i<=n; i++))`). Como los comodines van **después** de las variables, un `$patron` sin comillas que contenga `*` se convierte en una lista de archivos. Y como la eliminación de comillas va al final, las comillas dentro de una variable no sirven de nada: están en el texto, pero ya no hay etapa que las interprete.

> **Laboratorio interactivo: Las expansiones en orden: escribe una línea de Bash y mira qué etapa cambia qué**
>
> Elige un ejemplo o escribe tu propia línea y pulsa «Paso». Verás las palabras que quedan después de cada una de las ocho etapas, y cuáles se multiplicaron. Prueba la misma línea con y sin comillas.
>
> Es una simulación de las expansiones, una por pasada, para que las veas por separado: Bash hace los pasos 2 a 5 en una sola pasada, de izquierda a derecha. Entiende llaves, tilde, `$var`, `${var}`, `$(date +%F)`, `$(whoami)`, `$(pwd)`, `$(echo …)`, `$((…))`, comodines y comillas; no ejecuta nada.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/13-scripts-de-bash.html#13-lab-2

## Decidir: `if`, `test`, `[[ ]]` y `case`

Un `if` de Bash no evalúa una condición: **ejecuta un comando y mira su código de salida**. Si es 0, entra al `then`:

```
if grep -q "ERROR" servidor.log; then
    echo "hay errores"
fi
```

Para comparar valores existe el comando `test`, que se escribe con corchetes: `[ "$a" = "$b" ]`. Los corchetes **son un comando** y por eso necesitan espacios a cada lado, y las comillas de las variables, porque si `$a` está vacío o tiene espacios la expresión se rompe. Los operadores más usados: `-f` (es un archivo), `-d` (es una carpeta), `-e` (existe), `-z` (texto vacío), `=` y `!=` para texto, y `-eq`, `-lt`, `-gt` para números (los símbolos `<` y `>` en `[ ]` serían redirecciones).

`[[ ... ]]` es la versión mejorada de Bash (y zsh): no parte las palabras de las variables, acepta patrones con `==` (`[[ $archivo == *.csv ]]`), expresiones regulares con `=~`, y combinadores `&&` y `||` dentro. No existe en el `sh` estricto. `(( ... ))` es para aritmética: `if (( filas > 100 )); then`.

*Diagrama: **Cuatro formas de decidir en Bash.** `[ ]` (el estándar, comando `test`), `[[ ]]` (Bash y zsh, con patrones y sin división de palabras), `(( ))` (aritmética) y `case` (comparar contra varios patrones).* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/13-scripts-de-bash.html#13-diagrama-4))

Para muchas ramas se usa `case`, que compara una palabra contra una lista de patrones; cada rama termina en `;;`:

```
case "$extension" in
    csv)     destino=ventas ;;
    txt|pdf) destino=documentos ;;
    png|jpg) destino=imagenes ;;
    *)       continue ;;
esac
```

La barra vertical es «o» y `*)` es la rama por omisión. Aquí `case` hace el papel de la tabla hash de PowerShell. Bash 4 tiene arreglos asociativos (`declare -A`), pero no el 3.2 de macOS, y por eso `case` es más portátil.

## Repetir: `for`, `while` y leer un archivo línea por línea

El `for` recorre una lista de palabras:

```
for archivo in *; do
    [ -f "$archivo" ] || continue
    echo "$archivo"
done
```

`for archivo in *` deja que **el propio shell** expanda el comodín (etapa 7), y cada nombre llega entero, con espacios y todo. En cambio `for archivo in $(ls)` es el error clásico: la salida de `ls` se parte en palabras (etapa 6) y `Acta reunión 3-nov.txt` se convierte en tres vueltas. Regla: **para recorrer archivos, un comodín; nunca `ls`**. El laboratorio anterior lo muestra vuelta por vuelta. `[ -f "$archivo" ] || continue` salta lo que no es un archivo regular, como una carpeta.

También hay un `for` aritmético, `for ((i = 1; i <= 3; i++))`, y `while`, que repite mientras un comando termine en 0. Su uso más frecuente es **leer un archivo línea por línea**:

```
while IFS= read -r linea; do
    echo "Línea: $linea"
done < ventas-2026-11.csv
```

La redirección `< archivo` al final del bloque alimenta a `read`. `IFS=` vacío evita que se recorten los espacios al principio y al final, y `-r` evita que las barras invertidas se interpreten. Sin ellos, el ciclo altera los datos sin avisar; ShellCheck pide `-r` (regla `SC2162`). Una trampa conocida: si escribes `cat archivo | while read ...`, el ciclo corre en un subproceso y las variables que cambie se pierden al terminar; la redirección `<` no lo tiene.

## Funciones, argumentos (`$1`, `$@`, `$#`) y `getopts`

Un script recibe sus argumentos en variables especiales: `$1`, `$2`... (los posicionales), `$#` (cuántos son), `$@` (todos, como palabras separadas) y `$0` (el nombre del script). Debe escribirse **`"$@"`**, con comillas, para que cada argumento llegue entero; `$*` o `$@` sin comillas los vuelve a partir. `shift` descarta el primero y corre los demás.

Una **función** (*function*) agrupa comandos bajo un nombre y recibe sus propios `$1`, `$2`:

```
registrar() {
    printf '%s %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$*"
}
registrar "se movieron 8 archivos"
```

Dentro de una función, las variables son globales salvo que se declaren con `local`. Una función devuelve un **código de salida** con `return`, no un valor; para «devolver» texto se imprime y se captura con `$( )`. Y una sutileza: `local v=$(comando)` **oculta** el código de salida del comando, porque `local` es el último comando y siempre sale bien; se declara en una línea y se asigna en otra (ShellCheck lo marca como `SC2155`).

Para las opciones (`-n`, `-v`) existe `getopts`, que las lee de una en una. `ordenar-oficina.sh` lo usa para el ensayo; este es el script completo:

```
#!/usr/bin/env bash
# Ordena los archivos sueltos de una carpeta según su extensión.
# Uso: ./ordenar-oficina.sh [-n] [carpeta]
#   -n   ensayo: muestra lo que haría, sin mover nada
# .csv -> ventas, .txt y .pdf -> documentos, .png y .jpg -> imagenes.
# No toca LEEME.txt, servidor.log ni pedidos.json.

ensayo=0
while getopts "n" opcion; do
    case "$opcion" in
        n) ensayo=1 ;;
        *) echo "Uso: $0 [-n] [carpeta]" >&2; exit 2 ;;
    esac
done
shift $((OPTIND - 1))

carpeta="${1:-.}"
cd "$carpeta" || exit 1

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

    if [ "$ensayo" -eq 1 ]; then
        printf 'Ensayo: mv <%s> <%s>\n' "$archivo" "$destino/"
    else
        mkdir -p "$destino"
        mv -- "$archivo" "$destino/"
    fi
done
```

`getopts "n" opcion` reconoce `-n`; `OPTIND` es la posición del siguiente argumento y `shift $((OPTIND - 1))` descarta las opciones para que `$1` sea la carpeta. `cd "$carpeta" || exit 1` es defensivo: si no puede entrar, el script **se detiene** en vez de seguir moviendo archivos en la carpeta equivocada (ShellCheck lo pide en `SC2164`). Las comillas están en cada `$archivo`; el `--` de `mv -- ...` marca el fin de las opciones, de modo que un archivo llamado `-v.txt` no se tome por una opción; y el ensayo imprime con `printf` en vez de `echo` para que se vean los límites de cada argumento. La rama `-n` es el ensayo: en vez de `mv`, escribe lo que haría.

Un último requisito de portabilidad: el script ordena por extensión en minúsculas con `tr`, de modo que `acta reunion 10-nov.TXT` va a `documentos/`. Con los archivos que deja el capítulo 3 (los **CSV**, *comma-separated values*, «valores separados por comas», ya en `ventas/`), el ensayo muestra ocho archivos.

### Práctica (en la terminal): Escribe `ordenar-oficina.sh`, córrelo primero con `-n` (el ensayo) y mira qué pasa con los archivos con espacios si olvidas las comillas

Trabajas en tu carpeta personal, con `oficina/` al lado. El ensayo no mueve nada; la corrida real mueve archivos dentro de `oficina/`, y si algo sale mal basta con descomprimir `oficina.zip` otra vez. **Parte de una carpeta sin ordenar:** si hiciste el capítulo 12, tu `oficina/` ya quedó ordenada y el ensayo de aquí no tendría nada que mostrar. Por eso los primeros comandos la apartan, descomprimen el zip de nuevo y devuelven los CSV a `ventas/`, como en el capítulo 3. En Windows usa Git Bash (en el menú Inicio); en macOS, la Terminal con Bash o zsh, y en Linux, la terminal.

```
# Windows (en Git Bash)
mv oficina oficina-ordenada
powershell.exe -NoProfile -Command "Expand-Archive oficina.zip -DestinationPath ."
mkdir oficina/ventas
mv oficina/ventas-2026-*.csv oficina/ventas/
nano ordenar-oficina.sh
chmod +x ordenar-oficina.sh
./ordenar-oficina.sh -n oficina
sed '/^        printf/s/"\$archivo"/$archivo/' ordenar-oficina.sh > sin-comillas.sh
bash sin-comillas.sh -n oficina
./ordenar-oficina.sh oficina
ls -1 oficina oficina/documentos

# macOS y Linux
mv oficina oficina-ordenada
unzip oficina.zip
mkdir oficina/ventas
mv oficina/ventas-2026-*.csv oficina/ventas/
nano ordenar-oficina.sh
chmod +x ordenar-oficina.sh
./ordenar-oficina.sh -n oficina
sed '/^        printf/s/"\$archivo"/$archivo/' ordenar-oficina.sh > sin-comillas.sh
bash sin-comillas.sh -n oficina
./ordenar-oficina.sh oficina
ls -1 oficina oficina/documentos
```

1. Aparta la `oficina/` ordenada (si no hiciste el capítulo 12, el cambio de nombre es inofensivo; hazlo una sola vez), descomprime `oficina.zip` otra vez y mueve los tres archivos CSV a `ventas/`. En Windows, Git Bash no trae un descompresor fiable, así que ese paso lo hace `powershell.exe`; en Linux, si falta `unzip`, sirve `python3 -m zipfile -e oficina.zip .`.
2. Escribe el script completo de arriba, guárdalo como `ordenar-oficina.sh` y dale permiso de ejecución.
3. Corre el ensayo: cada línea empieza con «Ensayo: mv» y muestra el nombre del archivo entre `<` y `>`.
4. `sed` crea una copia llamada `sin-comillas.sh` donde la línea del `printf` ya no cita `$archivo`. Córrela con `-n`.
5. Corre el original de verdad y mira cómo quedó `oficina`.

**Qué observar:** en el ensayo bueno, `Acta reunión 3-nov.txt` aparece como **un** argumento entre `<` y `>`. En la copia sin comillas el mismo archivo se parte en `<Acta>`, `<reunión>`, `<3-nov.txt>`, y aparecen pares de argumentos sin sentido, como `mv <Acta> <reunión>`: es lo que `mv` habría recibido de verdad. Un `echo` simple no te lo habría enseñado, porque junta las palabras con espacios y se ve normal.

## POSIX `sh`, Bash y zsh: qué funciona en todos

Tres nombres, tres cosas. **POSIX `sh`** es el estándar de lo que todo shell tipo Unix debe entender. **POSIX** (*Portable Operating System Interface*, «interfaz portable de sistemas operativos») lo publican el **IEEE** (*Institute of Electrical and Electronics Engineers*, «Instituto de Ingenieros Eléctricos y Electrónicos») y The Open Group. **Bash** (*Bourne-again shell*) lo incluye y le añade comodidades. **zsh** también, con las suyas, y es el shell por omisión de macOS desde Catalina (2019). En Debian y Ubuntu, `/bin/sh` apunta a `dash`, un shell mínimo y rápido que **no tiene** las extensiones de Bash.

*Diagrama: **Qué funciona dónde.** Una matriz de funciones frente a `sh`, Bash 3.2 (el de macOS), Bash 5 y zsh. `[ ]`, `case`, `$( )`, `getopts` y `"$@"` funcionan en todos; `[[ ]]` y `(( ))` no existen en `sh` estricto; los arreglos asociativos y `${var,,}` piden Bash 4 o más.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/13-scripts-de-bash.html#13-diagrama-5))

La estrategia práctica tiene tres reglas. Una: si tu script usa Bash, el shebang debe decir `bash`, no `sh`; si dice `sh`, limítate a lo portátil. Dos: elige un **mínimo común** y escribe a ese nivel si lo van a correr máquinas distintas, y para ello `[ ]`, `case`, `$( )`, `getopts` y `printf` son seguros en cualquier parte. Tres: pasa el script por ShellCheck, que sabe qué dialecto declara tu shebang y avisa de lo que no es portable. Una diferencia más: en zsh la variable sin comillas **no se parte en palabras** (a diferencia de Bash y `sh`), lo que parece una ventaja hasta que el mismo código corre en Bash. Citar siempre funciona en los tres.

> **En la práctica.** Un archivo con espacios o con un guion al principio es una prueba de fuego para cualquier script que mueva o borre. El caso más temido es `rm -rf $directorio/*` con la variable vacía: sin comillas y sin comprobar, el comando se convierte en `rm -rf /*`. Por eso los scripts de operaciones usan comillas siempre, comprueban que la variable no esté vacía (`${directorio:?}` detiene el script si lo está) y se ensayan con `echo` o con `-n` antes de la corrida de verdad.

## Lo que te llevas

En Bash, las comillas alrededor de cada variable evitan la mitad de los errores. Un script es un archivo con shebang y permiso de ejecución; las variables son texto y, sin comillas, se parten en palabras y se convierten en nombres de archivo; Bash expande cada línea en ocho etapas siempre en el mismo orden; `if` mira el código de salida de un comando, y `case` compara contra patrones; para recorrer archivos se usa un comodín, no `ls`; y si el script va a correr en más de un shell, se escribe en el mínimo común. El siguiente capítulo, [scripts robustos](https://aaramirez.github.io/linea-de-comandos/14-scripts-robustos.html), añade lo que falta para que un script falle en voz alta y se pueda dejar corriendo solo. El equivalente en PowerShell de este capítulo es el [anterior](https://aaramirez.github.io/linea-de-comandos/12-scripts-de-powershell.html).

## Pruébate

### Pruébate

- **¿Qué recibe `mv $archivo documentos/` si `archivo="Acta reunión 3-nov.txt"`?**
  Respuesta: Cuatro argumentos: `Acta`, `reunión`, `3-nov.txt` y `documentos/`. La variable sin comillas se parte por los espacios en la etapa de división en palabras.
- **¿Por qué `for f in $(ls)` es peor que `for f in *`?**
  Respuesta: Porque la salida de `ls` es texto y se parte en palabras (y en comodines), así que un nombre con espacios se vuelve varias vueltas. El comodín `*` lo expande el shell y cada nombre llega entero.
- **¿Por qué `{1..$n}` no cuenta hasta `n`?**
  Respuesta: Porque la expansión de llaves ocurre antes que la de variables: cuando Bash la hace, `$n` todavía no se ha sustituido.
- **¿Qué diferencia hay entre `[ ]` y `[[ ]]`?**
  Respuesta: `[ ]` es el comando `test`, del estándar: hay que citar las variables y no admite patrones. `[[ ]]` es de Bash y zsh: no parte las palabras, acepta `==` con patrones y `=~` con expresiones regulares, pero no existe en `sh` estricto.
- **¿Para qué sirve `cd "$carpeta" || exit 1`?**
  Respuesta: Para detener el script si no puede entrar a la carpeta, en vez de seguir y mover archivos en el lugar equivocado.
- **¿Por qué el script usa `tr` en vez de `${extension,,}`?**
  Respuesta: Porque `${var,,}` pide Bash 4 o más y el Bash que trae macOS es el 3.2; `tr` funciona en todos.

## Para investigar

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es `IFS` y cómo cambia la forma en que Bash parte las palabras?
   Pista: busca «bash IFS word splitting».
2. ¿Con qué carácter une los argumentos `"$*"` entre comillas, y cómo se cambia ese carácter?
   Pista: busca «bash "$*" IFS first character».
3. ¿Qué son los arreglos de Bash (`arr=(a b c)`, `"${arr[@]}"`) y por qué son la manera segura de guardar una lista de archivos?
   Pista: busca «bash arrays quoting».
4. ¿Qué hace `set -f` (o `noglob`) y cuándo conviene desactivar los comodines?
   Pista: busca «bash set -f noglob».
5. ¿Desde qué versión usa Debian a `dash` como `/bin/sh`, y qué ganó con el cambio?
   Pista: busca «Debian DashAsBinSh».

## Para saber más

### Para saber más

- [Shell Expansions, el manual de GNU Bash](https://www.gnu.org/software/bash/manual/html_node/Shell-Expansions.html) · el orden de las expansiones, en inglés
- [Quotes, Greg's Wiki](https://mywiki.wooledge.org/Quotes) · cuándo citar y por qué, en inglés
- [Word Splitting, BashFAQ/050](https://mywiki.wooledge.org/BashFAQ/050) · cómo guardar comandos y listas sin que se partan, en inglés
- [Shell Command Language, POSIX](https://pubs.opengroup.org/onlinepubs/9699919799/utilities/V3_chap02.html) · el estándar de lo que funciona en cualquier sh, en inglés
- [DashAsBinSh, Debian Wiki](https://wiki.debian.org/DashAsBinSh) · qué cambia cuando /bin/sh no es Bash, en inglés
- [Usar zsh como shell predeterminado en el Mac, Apple](https://support.apple.com/es-es/102360) · el cambio de Bash a zsh en macOS

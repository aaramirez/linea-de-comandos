---
titulo: "El entorno, el PATH e instalar programas"
curso: "Línea de comandos y PowerShell"
posicion: "Capítulo 10 de 14"
url: https://aaramirez.github.io/linea-de-comandos/10-entorno-y-programas.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# El entorno, el PATH e instalar programas

*Escribes `git` o `python` y el sistema responde, aunque nadie le dijo dónde viven esos programas. Este capítulo abre ese misterio: la lista de carpetas (el PATH) que el shell recorre en orden, las variables de entorno que cada programa recibe de quien lo lanzó, qué hereda un proceso hijo y qué no, los perfiles donde guardas lo que quieres en cada sesión y los gestores de paquetes con los que se instalan programas sin descargar nada a ciegas. En el laboratorio de la búsqueda ves al shell recorrer las carpetas una por una y descubres qué pasa cuando alguien pone un programa falso al principio de la lista; en el de la herencia ves por qué una variable llega al hijo o se queda en el padre.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/linea-de-comandos/10-entorno-y-programas.html.

El material de Computación está en proceso de curado: puede tener errores.

## Variables de entorno: `env`, `echo $HOME` y `$env:USERPROFILE`

Cuando abres una terminal y escribes un comando, el programa que arranca recibe, además de sus argumentos, una lista de datos sobre el lugar donde vive: quién eres, cuál es tu carpeta personal, en qué idioma hablarte, dónde buscar otros programas. Esa lista se llama **entorno** (*environment*), y cada dato es una **variable de entorno** (*environment variable*): un nombre y un valor, como `HOME=/home/usuario`.

> **Imagínalo así.** Piensa en el primer día en un trabajo nuevo. Tu jefe no te explica cada detalle de la oficina cada vez que le pides algo: te entrega una hoja con lo básico (tu escritorio, el idioma de los informes, en qué armarios están las herramientas) y tú la consultas cuando la necesitas. Esa hoja es el entorno. Y es una **copia**: si tú tachas algo en tu hoja, la hoja de tu jefe no cambia.

Las variables que más vas a ver, con su nombre en cada familia de sistemas (**zsh**, *Z shell*, es el intérprete que macOS trae por omisión; Bash es el habitual en Linux):

| Para qué sirve | Bash y zsh (macOS y Linux) | PowerShell (Windows) |
|---|---|---|
| Tu carpeta personal | `$HOME` | `$env:USERPROFILE` (y también `$HOME`) |
| Tu usuario | `$USER` | `$env:USERNAME` |
| Dónde buscar los programas | `$PATH` | `$env:Path` |
| El idioma y la configuración regional | `$LANG` | (la da Windows, no una variable) |
| La carpeta de archivos temporales | `$TMPDIR` o `/tmp` | `$env:TEMP` |
| El editor que usarán otros programas | `$EDITOR` | `$env:EDITOR` si la defines |

Para verlas todas y para leer una sola:

```
# Windows (PowerShell)
Get-ChildItem Env:
$env:USERPROFILE
$env:USERNAME

# macOS y Linux
env
echo $HOME
printenv USER
```

`Get-ChildItem Env:` trata el entorno como si fuera una carpeta, la unidad `Env:`, y por eso se recorre con los mismos comandos que una carpeta (y se filtra con `Where-Object`, como en el [capítulo 6](https://aaramirez.github.io/linea-de-comandos/06-powershell-y-los-objetos.html)). En macOS y Linux `env` imprime una línea `NOMBRE=valor` por variable; si son muchas, `env | sort` las ordena y `printenv HOME` imprime solo el valor de una. En el viejo `cmd` se escribe `set` para verlas y `echo %USERPROFILE%` para leer una.

Dos detalles que sorprenden. El primero: **quien reemplaza `$HOME` por `/home/usuario` es el shell, no `echo`**. El shell lee tu línea, cambia `$HOME` por su valor y solo entonces lanza `echo` con el texto ya resuelto; si pones comillas simples, `echo '$HOME'`, el shell no toca nada y se imprime la palabra `$HOME` tal cual. El [capítulo 13](https://aaramirez.github.io/linea-de-comandos/13-scripts-de-bash.html) detalla el orden completo de estas sustituciones. El segundo: en Linux y macOS los nombres distinguen mayúsculas (`$home` no es `$HOME`), y en Windows no (`$env:path` y `$env:Path` son lo mismo).

*Diagrama: **El entorno viaja con cada proceso.** A la izquierda, el shell con sus variables de entorno (`HOME`, `USER`, `PATH`, `LANG`). Al lanzar un programa, el sistema le entrega una **copia** de esa lista (flecha continua). El programa puede leerla y cambiarla, pero su copia es solo suya: lo que modifique no regresa al shell (flecha punteada tachada). Abajo, dos lectores de ejemplo: `echo $HOME` en Bash y `$env:USERPROFILE` en PowerShell.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/10-entorno-y-programas.html#10-diagrama-1))

## El PATH: cómo encuentra el shell el programa que escribiste (`which`, `type` y `Get-Command`)

Cuando escribes `ls` o `git`, escribes solo un nombre. El shell no adivina dónde está ese programa: **recorre una lista de carpetas, en orden, y se queda con el primero que encuentra** con ese nombre. Esa lista vive en la variable de entorno **PATH** (*path*, «ruta» en inglés), y cada carpeta se separa de la siguiente con dos puntos en macOS y Linux (`:`) y con punto y coma en Windows (`;`).

> **Imagínalo así.** Necesitas un destornillador y sabes que en la casa hay varios cobertizos. Tienes anotado el orden en que los revisas: primero el del patio, después el del garaje, por último el del sótano. Abres el primero; si el destornillador está allí, lo tomas y no miras más, aunque haya otro en el garaje. Si no está en ninguno, dices «no lo tengo». El PATH es esa nota con el orden de los cobertizos, y por eso el orden importa tanto como el contenido.

El PATH de un equipo Linux de práctica, el que usa el simulador de abajo, se ve así, y el de Windows se parece:

```
/home/usuario/.local/bin:/usr/local/bin:/usr/bin:/bin
C:\Users\usuario\AppData\Local\Microsoft\WindowsApps;C:\Program Files\PowerShell\7;C:\Windows\System32;C:\Windows
```

Pero antes de mirar el PATH, el shell hace otras comprobaciones, siempre en el mismo orden. En Bash: primero los **alias** (*alias*, un apodo que tú definiste, como `ll` para `ls -l`), después las funciones, después los comandos **incorporados** (*builtins*, que viven dentro del propio shell, como `cd` o `echo`), y solo si ninguno coincide, las carpetas del PATH. PowerShell sigue el mismo espíritu y lo documenta con este orden: alias, función, **cmdlet** (*command-let*, un comando nativo de PowerShell, como `Get-ChildItem`) y, al final, los programas externos del `PATH` (por eso `ls` en Windows es un alias de `Get-ChildItem` y nunca llega a buscar un archivo llamado `ls`). Un programa externo en Windows tiene además una extensión (`.exe`, `.cmd`, `.bat`), y la variable `PATHEXT` lista las que el sistema acepta cuando escribes el nombre sin extensión.

Para preguntarle al shell qué va a ejecutar cuando escribes un nombre, existe un comando distinto en cada familia, y los tres hacen lo mismo:

```
# Windows (PowerShell)
Get-Command ls
Get-Command -All ping
where.exe ping

# macOS y Linux
type -a ls
which ls
command -v ls
```

`Get-Command -All` muestra **todas** las coincidencias (alias, funciones, programas) en el orden en que ganan, y `Source` dice de qué carpeta sale cada una. En PowerShell, `where.exe` lleva la extensión porque `where` a secas es un alias de `Where-Object`. En Bash y zsh, `type -a` enumera todas las coincidencias; `which` y `command -v` dicen solo la primera. Si un nombre no existe en ninguna parte, Bash responde `command not found` y termina con código de salida 127; PowerShell dice que el término «no se reconoce como nombre de un cmdlet, función, archivo de script o programa ejecutable».

*Diagrama: **Cómo busca el shell lo que escribiste.** Escribes un nombre. Primero se pregunta si es un alias, una función o un comando incorporado; si lo es, se ejecuta sin mirar el PATH. Si no, se revisa cada carpeta del PATH en orden (con Bash recordando el resultado en una tabla, `hash`): en la primera donde hay un archivo ejecutable con ese nombre se detiene y lo lanza. Si recorre todas sin éxito, responde «no encontrado» con código 127. Si el nombre ya trae una barra (`./script`, `/usr/bin/ls`), no hay búsqueda: se va directo al archivo.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/10-entorno-y-programas.html#10-diagrama-2))

Dos consecuencias prácticas salen de aquí. Primera: el shell **no incluye la carpeta actual** en esa búsqueda (en PowerShell y en Bash), y por eso un script que está en la carpeta donde estás se ejecuta como `./script` o `.\script.ps1`, con la ruta explícita: así queda claro que quieres ese archivo y no uno de las carpetas del sistema. Segunda: Bash guarda en una tabla de memoria (`hash`) dónde encontró cada comando para no recorrer el PATH de nuevo. Si instalas una versión nueva de un programa y Bash sigue ejecutando la vieja, `hash -r` borra esa tabla y obliga a buscar otra vez.

> **Laboratorio interactivo: La búsqueda en el PATH: escribe un comando y mira cómo el shell recorre cada carpeta hasta encontrarlo, y qué pasa cuando alguien deja un programa falso con el mismo nombre**
>
> Elige el sistema (Linux o Windows) y escribe un comando (`ls`, `python3`, `ping`, `jq`, `cd`…). Con «Paso» el shell revisa un lugar cada vez: primero los alias, las funciones y los incorporados, después cada carpeta del PATH, de izquierda a derecha, y se detiene en la primera coincidencia. Con `ls` en Linux, la búsqueda recorre tres carpetas y lo encuentra en `/usr/bin`; con `jq`, que no está instalado en el equipo simulado, recorre las cuatro y responde «no encontrado». Pon un programa falso al principio de la lista y la misma pregunta, `ls`, termina en otro sitio y ejecuta otra cosa. Cambia el falso al final y mira que ya no gana. Prueba también `./ls`, con barra, y comprueba que el shell no busca.
>
> Simulación didáctica: el equipo, sus carpetas y sus programas son de ejemplo (en muchas distribuciones reales `/bin` es un enlace a `/usr/bin`). El PATH de Linux es `/home/usuario/.local/bin:/usr/local/bin:/usr/bin:/bin`; el de Windows, `C:\Users\usuario\AppData\Local\Microsoft\WindowsApps;C:\Program Files\PowerShell\7;C:\Windows\System32;C:\Windows`. Prueba `ls`, `python3`, `jq` (no instalado), `cd` (incorporado), `ll` (alias), `./ls`, `LS` y, en Windows, `ping` y `notepad`.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/10-entorno-y-programas.html#10-lab-1

Y aquí está el punto de seguridad que da razón de ser a todo el capítulo: **quien controla el PATH controla qué se ejecuta**. Si alguien logra poner una carpeta suya al principio de la lista, o dejar un archivo llamado `ls` o `ping` en una carpeta que va antes de la verdadera, tu escritura de `ls` ejecutará el programa de esa persona, con tus permisos, sin ningún aviso. Por eso conviene saber qué carpetas están en tu PATH y quién puede escribir en ellas, por eso en el simulador la carpeta de tu usuario (`.local/bin`) es la que gana y no la del sistema, y por eso un administrador mira con desconfianza una carpeta «de todos» al frente del PATH. El `cmd` clásico de Windows, por cierto, busca primero en la carpeta actual y por eso es más fácil de engañar que PowerShell y Bash. El ataque visto desde el lado de quien lo hace, con ejemplos reales, está en [Seguridad informática, capítulo 10](https://aaramirez.github.io/seguridad-informatica/10-privilegios-y-aislamiento.html).

### Práctica (en la terminal): Muestra tu PATH, una carpeta por línea, y pregunta de dónde sale cada programa

En esta práctica solo miras, no cambias nada. Con la lista en vertical se ve el orden de búsqueda de un golpe. Después pregunta de dónde saldría un comando que usas (`python3` en macOS y Linux, `pwsh` en Windows; si no lo tienes instalado, prueba con otro, por ejemplo `git`).

```
# Windows (PowerShell)
$env:Path -split ';'
Get-Command pwsh | Format-List Name, CommandType, Source
Get-Command -All ping
Get-Command ls

# macOS y Linux
echo $PATH | tr ':' '\n'
type -a python3
type -a ls
```

**Qué observar:** el orden de las carpetas: la primera que tenga un programa con ese nombre es la que gana. Fíjate si `python3` (o `git`) aparece en más de una carpeta, cuál va primero y cuántas carpetas distintas hay en tu equipo (un Mac con Homebrew suele tener `/opt/homebrew/bin` o `/usr/local/bin` por delante de `/usr/bin`). Fíjate también en qué responde `type -a ls` o `Get-Command ls`: en PowerShell sale primero un **alias** y en Bash puede salir un alias de tu configuración, y ninguno de los dos es una carpeta del PATH.

## Variables del shell frente a variables de entorno: qué heredan los procesos hijos

No toda variable que defines llega a los programas que lanzas. Hay dos tipos, y confundirlos explica la mayoría de los «yo la definí y el programa no la ve».

> **Imagínalo así.** Tus apuntes personales y la hoja que le entregas a un empleado nuevo son cosas distintas. En tus apuntes anotas lo que quieras y nadie más lo ve. En la hoja que entregas escribes solo lo que decides compartir. Cuando contratas a alguien (lanzas un programa), le das una **fotocopia** de la hoja de datos compartidos, nunca tus apuntes. Y lo que esa persona tache en su fotocopia no cambia tu hoja original.

Una **variable del shell** (*shell variable*) existe solo dentro de ese shell. Una **variable de entorno** (*environment variable*) además se **exporta**: se copia a cada proceso que el shell lanza. Un **proceso hijo** (*child process*) es cualquier programa que lanza tu shell, que es entonces su padre; el hijo nace con una copia del entorno del padre, y esa copia es suya. Cómo nace un proceso, con `fork` y `exec`, está en [Sistemas operativos](https://aaramirez.github.io/sistemas-operativos/03-procesos.html); aquí importa la consecuencia.

| Qué quieres | Bash y zsh | PowerShell |
|---|---|---|
| Variable solo del shell (el hijo no la ve) | `PROYECTO=ventas` | `$proyecto = 'ventas'` |
| Variable de entorno (el hijo la hereda) | `export CLIENTE="Hotel Mirador"` | `$env:CLIENTE = 'Hotel Mirador'` |
| Variable solo para **un** comando | `PROYECTO=otro comando` | (no existe una forma corta) |

Para comprobarlo, lanza un hijo que imprima las dos variables. `bash -c '…'` y `pwsh -Command '…'` arrancan un shell nuevo que ejecuta ese texto y termina:

```
# Windows (PowerShell)
$proyecto = 'ventas'
$env:CLIENTE = 'Hotel Mirador'
pwsh -NoProfile -Command 'Write-Output "proyecto=[$proyecto] cliente=[$env:CLIENTE]"'

# macOS y Linux
PROYECTO=ventas
export CLIENTE="Hotel Mirador"
bash -c 'echo "proyecto=[$PROYECTO] cliente=[$CLIENTE]"'
```

El hijo imprime `proyecto=[] cliente=[Hotel Mirador]`: la variable exportada llegó y la otra no (el texto va entre comillas simples para que el shell **padre** no sustituya nada y la sustitución la haga el **hijo**). Y lo que el hijo cambie, se pierde al terminar: si el hijo ejecuta `CLIENTE=otra` y termina, en el padre `echo $CLIENTE` sigue mostrando `Hotel Mirador`.

*Diagrama: **Quién ve qué: herencia entre un shell y sus hijos.** Tres filas de la misma situación: una variable sin `export` (queda en el shell padre; el hijo la ve vacía), una con `export` (el hijo recibe copia y la lee) y `VAR=valor comando` (solo ese hijo la recibe y el padre queda intacto). A la derecha, el caso inverso: lo que el hijo cambia muere con él.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/10-entorno-y-programas.html#10-diagrama-3))

Esa regla explica varias cosas de todos los días. **Un script no puede cambiar tu terminal:** si `./mi-script.sh` hace `cd /tmp` o `export PROYECTO=nuevo`, lo hace dentro de su propio proceso, y al terminar tu shell sigue donde estaba. Para que un archivo de comandos actúe sobre tu propio shell hay que **leerlo en el mismo proceso**, con `source mi-script.sh` (o `. mi-script.sh`) en Bash y zsh, y `. .\mi-script.ps1` en PowerShell (un punto, un espacio y la ruta). Por eso los perfiles de la siguiente sección se leen así.

Otra consecuencia, muy frecuente en Windows: cambiar una variable de entorno de forma **permanente** (desde el panel «Variables de entorno» o con `setx`) no actualiza las terminales que ya estaban abiertas, porque cada una heredó su copia cuando nació. Hay que cerrarla y abrir otra. La forma permanente se muestra aquí y **no se ejecuta** en el curso (cambia tu equipo): `setx CLIENTE "Hotel Mirador"` en Windows, o editar el perfil de la siguiente sección en macOS y Linux. En las prácticas todo cambio dura lo que dura tu terminal.

> **Laboratorio interactivo: Herencia de variables: define una variable con y sin `export` y mira cuál llega al proceso hijo**
>
> Elige el shell (Bash o PowerShell), el nombre y el valor de una variable y cómo la defines: solo del shell, exportada o solo para un comando. Pulsa «Definir» y después «Lanzar un hijo»: la figura muestra la copia del entorno que recibe el hijo y la lectura te dice si vio la variable o la vio vacía. Con «El hijo la cambia» el hijo modifica su copia y termina; vuelve a mirar el padre y comprueba que no cambió. Para ver el caso `VAR=valor comando`, elige «solo para este comando» y fíjate en qué proceso queda el valor.
>
> Simulación didáctica del entorno de un shell y de un hijo lanzado con `bash -c '…'` o `pwsh -NoProfile -Command '…'`. Prueba las tres formas de definir la variable y mira cuál llega al hijo; después deja que el hijo la cambie y comprueba que el padre no se entera. Variables de entorno de ejemplo: `HOME`, `USER` y `LANG` (en Windows, `USERPROFILE`, `USERNAME` y `Path`).
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/10-entorno-y-programas.html#10-lab-2

### Práctica (en la terminal): Pon un programa tuyo en el PATH solo durante esta sesión y comprueba que sus hijos también lo ven

Vas a crear una carpeta `bin` **dentro de `oficina/`** con un programa de una línea, a llamarlo con su ruta y luego por su nombre cuando `oficina/bin` esté en el PATH. El cambio dura lo que dura esta terminal; al cerrarla se pierde, y al final borras la carpeta. Trabaja dentro de tu carpeta `oficina`. En Windows el programa es un archivo `.cmd` (el formato de script de `cmd`; los scripts `.ps1` están en el [capítulo 12](https://aaramirez.github.io/linea-de-comandos/12-scripts-de-powershell.html)) y PowerShell lo encuentra porque `.CMD` está en `PATHEXT`.

```
# Windows (PowerShell)
New-Item -ItemType Directory bin | Out-Null
Set-Content bin\hola.cmd -Value '@echo off', 'echo Hola desde oficina\bin'
.\bin\hola.cmd
hola
$env:Path = "$PWD\bin;" + $env:Path
hola
pwsh -NoProfile -Command hola
Get-Command hola | Format-List Name, Source

# macOS y Linux
mkdir -p bin
printf '#!/bin/sh\necho "Hola desde oficina/bin"\n' > bin/hola
chmod +x bin/hola
./bin/hola
hola
export PATH="$PWD/bin:$PATH"
hola
bash -c hola
type hola
```

**Qué observar:** el primer `hola` (sin ruta) falla: en Bash dice `command not found` (código 127) y en PowerShell, que no reconoce el término. Después de poner `oficina/bin` **al principio** del PATH, funciona, y también funciona en un shell hijo (`bash -c hola`, `pwsh -Command hola`), porque `PATH` es una variable exportada que el hijo heredó. Cierra la terminal, ábrela de nuevo y escribe `hola`: ya no existe, porque el cambio era solo de esa sesión. Para terminar, en esa terminal nueva y dentro de `oficina`, borra la carpeta de prueba: `Remove-Item bin -Recurse` en Windows y `rm -r bin` en macOS y Linux. Solo borran la carpeta `bin` que acabas de crear.

## Perfiles: `.bashrc`, `.zshrc` y `$PROFILE`, y qué conviene poner ahí

Cada vez que abres una terminal, el shell nace con el entorno heredado de quien lo lanzó y **vacío de tus preferencias**: ni tus alias, ni tus funciones, ni los cambios al PATH que hiciste ayer. Para que te esperen, los shells leen un archivo de texto al arrancar, el **perfil** (*profile*): una lista de comandos que se ejecutan al empezar cada sesión, como la que preparas por la mañana antes de sentarte a trabajar.

> **Imagínalo así.** Es la lista de ajustes de tu escritorio de trabajo: acercar la silla, abrir la hoja de cálculo de ventas, dejar los lápices a la derecha. No son tareas, son preparativos. Cada mañana alguien los repite por ti. Y como los repite cada mañana, conviene que sean pocos y que no hagan ruido: un preparativo que tarda diez minutos o que deja un mensaje en voz alta molesta todo el día.

Qué archivo lee cada shell depende de **cómo** se abrió: como shell de **inicio de sesión** (*login shell*, el que se abre al entrar por `ssh` (*Secure Shell*, el programa para conectarse a otro equipo por la red) o, en macOS, al abrir la app Terminal) o como shell **interactivo** a secas (el de una ventana de terminal en un escritorio Linux, por ejemplo). Las reglas exactas están en el manual de Bash, del proyecto **GNU** (*GNU's Not Unix*, el proyecto de software libre que lo creó), y en la documentación de zsh; en resumen:

| Shell | Se lee al abrir una terminal normal | Qué se suele poner |
|---|---|---|
| Bash en Linux (terminal gráfica) | `~/.bashrc` | alias, funciones, PATH, el aviso (*prompt*) |
| Bash como shell de inicio de sesión (`ssh`, o macOS) | `~/.bash_profile` o `~/.profile`, que casi siempre cargan `~/.bashrc` | lo mismo, vía `.bashrc` |
| zsh (macOS desde Catalina, 2019) | `~/.zprofile` (inicio de sesión) y después `~/.zshrc` (cada shell interactivo) | alias, funciones, PATH |
| PowerShell 7 | `$PROFILE` | alias, funciones, importar módulos |
| Un script (`bash script.sh`) | ninguno | por eso un alias tuyo no funciona dentro de un script |

En PowerShell, `$PROFILE` contiene la ruta del perfil del usuario actual y del programa actual. Sale algo como `C:\Users\usuario\Documents\PowerShell\Microsoft.PowerShell_profile.ps1` en PowerShell 7 (Windows PowerShell 5.1 usa `Documents\WindowsPowerShell\`) y `~/.config/powershell/Microsoft.PowerShell_profile.ps1` en macOS y Linux. **El archivo normalmente no existe todavía**: `Test-Path $PROFILE` responde `False` hasta que alguien lo crea. Además hay cuatro perfiles distintos (para todos los usuarios o solo el tuyo, para todos los programas o solo el actual), que se ven con `$PROFILE | Select-Object *`.

*Diagrama: **Qué archivo lee cada shell según cómo se abrió.** Cuatro situaciones: una terminal gráfica en Linux (Bash lee `.bashrc`), una conexión `ssh` o la app Terminal de macOS (shell de inicio de sesión: Bash lee `.bash_profile` o `.profile`; zsh lee `.zprofile` y luego `.zshrc`), PowerShell (lee `$PROFILE`, a menos que arranque con `-NoProfile`) y un script (`bash script.sh`: no lee ningún perfil de usuario). Las flechas indican el orden de lectura.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/10-entorno-y-programas.html#10-diagrama-4))

¿Qué conviene poner en un perfil? Pocas cosas, todas **rápidas y silenciosas**:

- **Alias cortos** de lo que repites (`alias ll='ls -l'` en Bash y zsh; `Set-Alias ll Get-ChildItem` en PowerShell).
- **Funciones pequeñas** y el aviso (*prompt*) que prefieras.
- **Una carpeta en el PATH**: `export PATH="$HOME/.local/bin:$PATH"` en Bash y zsh.
- Variables de preferencia, como el editor (`export EDITOR=nano`).

Y qué **no**: **contraseñas ni claves de acceso** (cada programa que lances las heredará, y el perfil se copia a respaldos y repositorios), **comandos lentos** (se pagan en cada ventana nueva), **mensajes impresos** (rompen herramientas como `scp` (*secure copy*, copia de archivos por la red) y `rsync` (*remote sync*, sincronización de carpetas por la red), que esperan una conexión limpia) y **alias que cambian el sentido de un comando** (si `rm` se vuelve «borra sin preguntar», un día lo olvidarás). Dentro de scripts los alias no existen, y un script que funcionaba «en mi terminal» y falla en otra máquina muchas veces dependía de un alias del perfil.

Si quieres probarlo, hazlo con un cambio mínimo y reversible. Es opcional y no forma parte de las prácticas:

```
# Windows (PowerShell)
if (-not (Test-Path $PROFILE)) { New-Item -ItemType File -Path $PROFILE -Force | Out-Null }
Add-Content $PROFILE 'function hoy { Get-Date -Format "yyyy-MM-dd" }'

# macOS
echo "alias hoy='date +%F'" >> ~/.zshrc

# Linux
echo "alias hoy='date +%F'" >> ~/.bashrc
```

Esa línea define un comando nuevo, `hoy`, que imprime la fecha. Un perfil se lee al abrir la siguiente terminal, o en la actual con `source ~/.zshrc` (o `. $PROFILE` en PowerShell). Para deshacerlo, abre el archivo con tu editor y borra esa última línea; mientras tanto, `pwsh -NoProfile`, `bash --noprofile --norc` o `zsh -f` arrancan un shell **sin perfil**, que es la forma de saber si un problema viene de tus ajustes. En Windows PowerShell 5.1 (no en PowerShell 7) la política de ejecución puede impedir que el perfil se cargue; el [capítulo 12](https://aaramirez.github.io/linea-de-comandos/12-scripts-de-powershell.html) la explica.

## Gestores de paquetes: `winget`, Homebrew, `apt` y `dnf`

Hasta aquí, un programa se instalaba así: abrir una página, bajar un instalador, hacer clic en «Siguiente» varias veces y esperar que haya puesto el programa donde corresponde. Un **gestor de paquetes** (*package manager*) hace lo mismo desde la terminal y con mucho menos azar: busca el programa en un **repositorio** (*repository*), un catálogo mantenido por alguien, lo descarga, comprueba que no esté alterado, lo coloca en una carpeta que ya está en tu PATH y recuerda qué instaló para poder actualizarlo o quitarlo. Un **paquete** (*package*) es el programa empaquetado con su nombre, su versión y lo que necesita para funcionar (sus **dependencias**, *dependencies*).

> **Imagínalo así.** Es la diferencia entre ir a comprar cada ingrediente a un mercado distinto, sin saber de quién viene, y pedir a una central de abastecimiento que tiene un catálogo, fabricantes conocidos y una etiqueta con el contenido y la fecha. La central te entrega el pedido en tu despensa (una carpeta del PATH) y apunta qué te dio, para poder retirar o renovar un producto después.

Cada familia de sistemas tiene el suyo, y los cuatro más comunes se usan casi igual:

| Sistema | Gestor | Buscar | Instalar | Actualizar y quitar |
|---|---|---|---|---|
| Windows 10 (1809 o posterior) y 11 | `winget` (con el Instalador de aplicaciones) | `winget search jq` | `winget install jqlang.jq` | `winget upgrade`, `winget uninstall jqlang.jq` |
| macOS (y Linux) | Homebrew (`brew`) | `brew search jq` | `brew install jq` | `brew upgrade`, `brew uninstall jq` |
| Debian y Ubuntu | `apt` | `apt search jq` | `sudo apt install jq` | `sudo apt upgrade`, `sudo apt remove jq` |
| Fedora | `dnf` | `dnf search jq` | `sudo dnf install jq` | `sudo dnf upgrade`, `sudo dnf remove jq` |

`winget` se instala con la aplicación «Instalador de aplicaciones» de Microsoft y existe desde Windows 10 versión 1809. **Homebrew** es el gestor más usado en macOS y no viene con el sistema: se instala una vez, con el comando de su sitio oficial, y desde entonces deja sus programas en `/opt/homebrew/bin` (en Mac con chip Apple) o `/usr/local/bin` (Mac con Intel) y, a diferencia de `apt` y `dnf`, no pide `sudo`. `apt` es el gestor de Debian y Ubuntu y `dnf` el de Fedora y su familia. Leer el catálogo (`search`, `show`, `info`) no cambia nada en tu equipo; instalar, actualizar y quitar sí, y en `apt` y `dnf` piden `sudo` (visto en el [capítulo 8](https://aaramirez.github.io/linea-de-comandos/08-usuarios-y-permisos.html)). Por eso en este curso **solo buscamos**, y la instalación se muestra en el texto.

*Diagrama: **Del catálogo a tu PATH.** Pides `winget install jq` o `apt install jq`. El gestor consulta el repositorio, descarga el paquete y comprueba su huella (**SHA-256**, *Secure Hash Algorithm*, algoritmo de resumen seguro de 256 bits) o la firma del repositorio. Si coincide, lo instala en una carpeta que ya está en el PATH; si no coincide, se detiene y no instala nada. A la derecha, el camino sin gestor: descargar un instalador de una página cualquiera y ejecutarlo sin ninguna comprobación.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/10-entorno-y-programas.html#10-diagrama-5))

Instalar un programa, entonces, se reduce a dos cosas que ya conoces: **copiar un archivo ejecutable a una carpeta** y **que esa carpeta esté en el PATH**. Si después de instalar algo el shell responde «no encontrado», casi siempre es una de dos: la terminal se abrió antes y heredó el PATH anterior (cierra y abre otra), o la carpeta del programa no está en el PATH. Para saber cuál versión ofrece tu repositorio, y de dónde, cada gestor tiene su comando de detalle, también de solo lectura:

```
# Windows (PowerShell)
winget show jqlang.jq

# macOS
brew info jq

# Linux
apt policy jq
```

### Práctica (en la terminal): Busca un programa sin instalarlo y mira de qué repositorio viene

Las tres búsquedas solo leen el catálogo. Usa el que corresponda a tu sistema; en Fedora, `dnf search jq` y `dnf info jq` cumplen el mismo papel. Si `winget` pregunta la primera vez por los términos de la fuente de datos, acéptalos: es una pregunta sobre el catálogo, no instala nada.

```
# Windows (PowerShell)
winget search jq
winget show jqlang.jq

# macOS
brew search jq
brew info jq

# Linux
apt search jq
apt policy jq
```

**Qué observar:** la lista tiene varios resultados parecidos; ¿cuál es el que buscas? En `winget` fíjate en la columna **Origen** (de qué repositorio sale) y en el campo `Instalador SHA256` de `winget show`; en `brew info`, la dirección de donde sale la fórmula y su versión; en `apt policy`, el repositorio y la versión «candidata» que se instalaría. Compara con la versión que ves en la página del propio programa: a veces es anterior, sobre todo en `apt`, que prefiere versiones probadas a las más recientes.

## De dónde vienen los programas: repositorios, firmas y por qué no pegar comandos de desconocidos

Ejecutar un programa es darle permiso de hacer lo que tú puedes hacer: leer tus archivos, borrarlos, mandarlos a otra parte, usar tus claves del entorno. Por eso la pregunta de fondo no es «¿cómo se instala?» sino «¿de quién me fío?». Tres eslabones forman la cadena de confianza:

- **El repositorio:** quién lo mantiene y cómo decide qué entra. El de `apt` de una distribución, el de Homebrew y el catálogo comunitario de `winget` tienen revisión pública; una página cualquiera, no.
- **La integridad:** que el archivo que llegó sea exactamente el que el autor publicó. Se comprueba con una **suma de verificación** o **huella** (*checksum*, *hash*), una cadena corta calculada a partir del contenido (basta cambiar un solo byte para que salga otra), y con una **firma digital** (*digital signature*), que además prueba quién la hizo. `apt` verifica la firma de la lista de paquetes de cada repositorio con una clave pública que aceptaste al agregarlo; `winget` compara el SHA-256 del instalador con el que figura en el manifiesto publicado (el mismo que ves en `winget show`) y se detiene si no coinciden; las fórmulas de Homebrew declaran el SHA-256 de lo que descargan.
- **Tú:** que sepas qué estás ejecutando. Es el eslabón que ningún gestor puede reforzar por ti.

Cuando descargas un archivo a mano, la comprobación es manual y está al alcance de un comando. Si el proyecto publica el SHA-256 de su instalador (en su página oficial, por un camino distinto al del archivo), calculas el tuyo y los comparas:

```
# Windows (PowerShell)
Get-FileHash instalador.zip -Algorithm SHA256

# macOS
shasum -a 256 instalador.zip

# Linux
sha256sum instalador.zip
```

Si las dos cadenas son idénticas, el archivo no cambió en el camino. Si difieren en una sola letra, no lo ejecutes.

Ahora la costumbre más peligrosa de la línea de comandos: la instrucción de «pega esto en tu terminal» que termina en `| bash` en Linux y macOS, o en `| iex` (`irm https://…/instalar.ps1 | iex`) en PowerShell. Descarga un script y lo ejecuta **en el mismo instante**, sin que lo veas. Tiene tres problemas, y ninguno es teórico:

1. **No lo has leído.** Lo que pegaste puede hacer cualquier cosa con tus permisos. Quien te dio la línea puede ser honesto y el script, ya no (la página donde está alojado puede haber sido modificada).
2. **Puede cambiar entre dos peticiones.** El servidor sabe cuándo lo pide un navegador y cuándo `curl`, y es posible servir un script distinto a cada uno: lo que leíste en la página no tiene por qué ser lo que descargó tu terminal.
3. **Puede ejecutarse a medias.** Si la conexión se corta a mitad de camino, Bash ejecuta lo que llegó, que puede ser media orden.

> **Un caso real.** Entre el 31 de enero y el 1 de abril de 2021, un tercero alteró el script «Bash Uploader» de una herramienta pública de medición de pruebas de software (Codecov), que muchos equipos descargaban y ejecutaban en sus sistemas de integración continua con una línea de ese estilo, `curl -s https://…/bash | bash`. La línea añadida enviaba a un servidor ajeno el resultado de `env`: **todas las variables de entorno** del equipo que lo ejecutó, es decir, las claves y los **tokens** (*token*, una credencial en forma de texto que da acceso a un servicio) que ese entorno guardaba. Lo descubrió un cliente que comparó la huella (`shasum`) del script descargado con la publicada en el repositorio del proyecto. Es, en una sola historia, todo lo de este capítulo: un script ejecutado sin leerlo y un entorno lleno de secretos que un hijo heredó sin preguntar.

Lo seguro cuesta un par de líneas más, y cada paso agrega una pausa en la que puedes mirar. Con una dirección de ejemplo (`example.com` es un dominio reservado para ejemplos y esa ruta no existe). Es un ejemplo para leer, no una práctica; si lo ejecutas, hazlo dentro de `oficina` y borra el archivo al terminar, porque `-O` guarda lo descargado en la carpeta donde estás:

```
# Windows (PowerShell)
curl.exe -LO https://example.com/instalar.ps1
Get-Content instalar.ps1
Get-FileHash instalar.ps1 -Algorithm SHA256

# macOS
curl -LO https://example.com/instalar.sh
less instalar.sh
shasum -a 256 instalar.sh

# Linux
curl -LO https://example.com/instalar.sh
less instalar.sh
sha256sum instalar.sh
```

Descarga a un archivo, **léelo** (`less` en Bash; `Get-Content` en PowerShell), compara su huella con la publicada por el proyecto en otro canal y recién entonces ejecútalo, si decides hacerlo. Muchas herramientas respetables, Homebrew incluida, ofrecen su instalación con una línea de este tipo: no significa que sean peligrosas, sino que la decisión de confiar es tuya, y se toma **sabiendo de quién viene**. La cadena de suministro de paquetes (los programas de terceros que usan otros programas) es el tema de [Seguridad informática, capítulo 11](https://aaramirez.github.io/seguridad-informatica/11-cadena-de-suministro.html).

## Lo que te llevas

El shell busca los comandos en el PATH, en orden; quien controla el PATH controla qué se ejecuta. Cada programa recibe una copia del entorno de quien lo lanzó: lo exportado llega al hijo, lo que el hijo cambia no vuelve al padre. Los perfiles guardan tus preferencias y deben ser pocos, rápidos y silenciosos. Y los gestores de paquetes instalan con catálogo, huella y firma lo que, si lo pegas desde una página desconocida, instalas con los ojos cerrados.

## Pruébate

### Pruébate

- **Escribes `ls` y el shell ejecuta un programa de `/home/usuario/.local/bin` y no el de `/usr/bin`, aunque los dos existen. ¿Por qué?**
  Respuesta: Porque busca en las carpetas del PATH en orden y se detiene en la primera coincidencia; `/home/usuario/.local/bin` va antes que `/usr/bin`, así que el `ls` de ahí gana.
- **¿Qué diferencia hay entre `PROYECTO=ventas` y `export PROYECTO=ventas` cuando después ejecutas `bash -c 'echo $PROYECTO'`?**
  Respuesta: Sin `export` es una variable solo del shell y el hijo la ve vacía; con `export` pasa a ser una variable de entorno y el hijo recibe una copia con su valor.
- **Un script hace `cd /tmp` y al terminar sigues en la misma carpeta. ¿Es un fallo del script?**
  Respuesta: No. El script corre en un proceso hijo, y el `cd` cambia la carpeta de ese hijo, no la de tu shell. Para que actúe sobre tu shell hay que leerlo en el mismo proceso, con `source` o con un punto.
- **Cambiaste el PATH de forma permanente en Windows y tu terminal abierta no lo ve. ¿Qué haces y por qué?**
  Respuesta: Cierras la terminal y abres otra: cada terminal heredó una copia del entorno cuando nació y no se entera de cambios posteriores.
- **¿Por qué no es buena idea poner la clave de un servicio en `.bashrc` o `$PROFILE`?**
  Respuesta: Porque queda en el entorno de cada ventana y la heredan todos los programas que lances; además el perfil se copia a respaldos y repositorios de ajustes.
- **¿Qué tiene de peligroso `curl https://… | bash`, y cuál es la alternativa?**
  Respuesta: Ejecuta un script sin que lo hayas leído, que además puede ser distinto de lo que viste en el navegador o ejecutarse incompleto. La alternativa: descargar a un archivo, leerlo, comparar su huella con la publicada y recién entonces ejecutarlo.

## Para investigar

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. En muchas distribuciones de Linux, `/bin` no es una carpeta distinta de `/usr/bin` sino un enlace hacia ella. ¿Qué es un enlace simbólico y por qué se hizo esa fusión?
   Pista: busca «usrmerge» o «merged-usr».
2. ¿Qué es el cifrado de clave pública y cómo prueba una firma digital que un paquete lo publicó quien dice?
   Pista: busca «firma digital explicación» y «GnuPG».
3. ¿Qué es el control de cuentas de usuario (*User Account Control*, UAC) de Windows y por qué algunas instalaciones con `winget` piden permisos de administrador?
   Pista: busca «Windows UAC elevación» y «winget installer scope».
4. ¿Qué diferencia hay entre `apt` y `apt-get`, y por qué `apt` avisa que no tiene una interfaz estable para usarlo en scripts?
   Pista: lee el aviso que imprime `apt` y busca «apt vs apt-get».
5. ¿Qué es una compilación reproducible (*reproducible build*) y cómo ayuda a confiar en un programa que no compilaste tú?
   Pista: busca «reproducible-builds.org».

## Para saber más

### Para saber más

- [Manual de Bash: archivos de inicio (man7.org)](https://man7.org/linux/man-pages/man1/bash.1.html) · la sección INVOCATION explica qué lee Bash según cómo se abrió, en inglés
- [about_Profiles, Microsoft Learn](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_profiles) · los cuatro perfiles de PowerShell y sus rutas en Windows, macOS y Linux, en inglés
- [about_Environment_Variables, Microsoft Learn](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_environment_variables) · la unidad Env:, los ámbitos de usuario y de proceso y cómo se heredan, en inglés
- [about_Command_Precedence, Microsoft Learn](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_command_precedence) · el orden de resolución de un nombre en PowerShell: alias, función, cmdlet y programa, en inglés
- [Documentación de winget, Microsoft Learn](https://learn.microsoft.com/en-us/windows/package-manager/winget/) · instalación y uso del gestor de Windows, en inglés
- [Documentación de Homebrew](https://docs.brew.sh/) · instalación, preguntas frecuentes y uso del gestor de macOS y Linux, en inglés
- [SecureApt en la wiki de Debian](https://wiki.debian.org/SecureApt) · cómo apt firma y verifica los repositorios, en inglés
- [Aviso de seguridad de Codecov sobre el Bash Uploader](https://about.codecov.io/security-update/) · el caso del capítulo contado por la propia empresa, en inglés
- [The Linux Command Line, de William Shotts](https://linuxcommand.org/tlcl.php) · libro gratuito; sus capítulos sobre el entorno y la instalación de programas, en inglés

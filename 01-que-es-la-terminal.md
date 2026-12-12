---
titulo: "Qué es la terminal y por qué todavía se usa"
curso: "Línea de comandos y PowerShell"
posicion: "Capítulo 01 de 14"
url: https://aaramirez.github.io/linea-de-comandos/01-que-es-la-terminal.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Qué es la terminal y por qué todavía se usa

*Detrás de casi todo lo que haces con el ratón hay un comando que también se puede escribir, y escrito se puede repetir, compartir y automatizar. Este capítulo abre la «ventana negra» sin miedo: de dónde viene (el teletipo), qué son la terminal, la consola y el shell, qué trae cada sistema (cmd, PowerShell, Bash y zsh), cómo abrirla en Windows, macOS y Linux, cómo se escribe un comando (nombre, opciones y argumentos) y cómo pedir ayuda cuando no recuerdas cómo va. Al final descargas la carpeta de práctica `oficina`, con la que trabajarás todo el curso.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/linea-de-comandos/01-que-es-la-terminal.html.

El material de Computación está en proceso de curado: puede tener errores.

## Antes de las ventanas: el teletipo, la consola y la línea de comandos

Imagina que trabajas con un empleado muy eficiente y muy literal, que está en otro cuarto. No lo ves ni le hablas: le pasas por debajo de la puerta un papel con **una orden corta y precisa**, él la cumple, te devuelve la respuesta en otro papel y se queda esperando la siguiente. No adivina lo que quisiste decir, y si la orden está mal escrita te contesta que no la entiende. Esa es toda la idea de la **línea de comandos** (*command line*): le escribes una orden al computador, él responde y espera.

> **Imagínalo así.** Piensa en pedir por escrito en un mostrador antiguo: llenas una papeleta con lo que necesitas («tres cajas de papel, entrega mañana»), la entregas y esperas la respuesta. Una ventanilla así se puede atender muy rápido, no se confunde y deja **constancia** de cada pedido. Hacer clic en una pantalla es más cómodo para explorar, pero las papeletas se pueden **archivar, copiar y repetir cien veces sin cansarse**. La terminal es esa ventanilla.

La idea no nació con las pantallas. En los años sesenta, un computador era una máquina enorme compartida por muchas personas, y cada una trabajaba en un **teletipo** (*teletypewriter*): un teclado con una impresora, unido por cable a la máquina. Escribías una línea, el computador respondía imprimiendo en papel, y de ahí viene el nombre **tty** que todavía usan los sistemas **Unix** (una familia de sistemas operativos nacida en 1969, de la que descienden Linux y macOS) para sus terminales. El Teletype Modelo 33, de 1963, fue uno de los más comunes en esa época.

Después el papel se cambió por una pantalla. El **VT100**, de 1978, de la empresa DEC (*Digital Equipment Corporation*), mostraba 24 líneas de 80 caracteres, y por eso muchas ventanas de terminal todavía abren con ese tamaño. En los años ochenta llegaron las **interfaces gráficas** (*graphical user interfaces*, GUI) con ventanas y ratón, como las del Macintosh (1984) y Windows (1985). La línea de comandos no desapareció: se mudó a una ventana dentro de la interfaz gráfica, donde sigue hoy.

*Diagrama: **De la papeleta a la ventana.** Una línea de tiempo de cuatro etapas: el teletipo de los años sesenta (teclado e impresora, respuesta en papel), el terminal de pantalla de 1978 (24 líneas de 80 caracteres), las interfaces gráficas de los años ochenta (ventanas y ratón) y la ventana de terminal de hoy dentro de una interfaz gráfica. En todas el diálogo es el mismo: escribes una línea, el computador responde y espera la siguiente.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/01-que-es-la-terminal.html#01-diagrama-1))

¿Por qué sobrevive? Porque un comando escrito es **texto**, y el texto se puede copiar a un correo, guardar en un archivo, repetir mañana, ejecutar en un servidor lejano que no tiene pantalla y encadenar con otros comandos. Eso es lo que el resto del curso va a explotar.

## Terminal, consola y shell: tres palabras para tres cosas distintas

En el habla diaria se mezclan tres palabras. Conviene separarlas desde el principio, porque más adelante, cuando algo no funcione, saber **cuál de las tres** falla ahorra mucho tiempo.

- **Terminal** (*terminal* o *terminal emulator*): la **ventana** donde escribes y lees. Es el teclado y la pantalla. No entiende ningún comando: solo muestra letras y envía lo que tecleas. Ejemplos: Windows Terminal, Terminal de macOS, GNOME Terminal (GNOME, *GNU Network Object Model Environment*, es el escritorio gráfico de muchas versiones de Linux).
- **Consola** (*console*): al principio fue la terminal física pegada al computador, la del operador. Hoy se usa casi como sinónimo de terminal, y Windows la llama así: la «ventana de consola» de `cmd` o de PowerShell.
- **Shell** (*shell*, «concha»): el **programa** que corre dentro de la terminal, lee lo que escribes, lo interpreta y le pide al sistema operativo que lo ejecute. Se llama «concha» porque rodea al corazón del sistema (el **núcleo**, *kernel*) y es la capa con la que tú hablas.

> **Imagínalo así.** Piensa en un restaurante. La **terminal** es la mesa con la carta: ahí pides y ahí te sirven, pero la mesa no cocina nada. El **shell** es el mesero: entiende tu pedido, sabe qué decirle a la cocina y te trae el resultado. La **cocina** es el sistema operativo con sus programas. Si cambias de mesa (otra terminal), el mesero puede ser el mismo; si cambias de mesero (otro shell), la mesa sigue igual, pero el mesero habla otro dialecto.

*Diagrama: **Tres capas, tres papeles.** De arriba abajo: la terminal (la ventana donde tecleas y lees), el shell (el programa que interpreta la línea, por ejemplo Bash o PowerShell) y el sistema operativo con los programas que hacen el trabajo (`ls`, `copy`, el núcleo o *kernel*). Tu línea baja por las tres capas y la respuesta sube por las mismas. Cambiar de ventana no cambia de shell, y cambiar de shell no cambia el sistema.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/01-que-es-la-terminal.html#01-diagrama-2))

El shell repite siempre el mismo ciclo, que los informáticos llaman **leer, evaluar, imprimir** (*read, eval, print*, a veces con «repetir», *REPL*):

*Diagrama: **El ciclo del shell, una línea a la vez.** Aparece el *prompt* (la señal de que el shell espera); tú escribes una línea y pulsas Enter; el shell la parte en palabras; busca qué comando es la primera palabra; lo ejecuta con el resto como datos; muestra la salida (o el error) y vuelve a mostrar el *prompt*. Si la primera palabra no corresponde a ningún comando, el ciclo salta directo al mensaje de error y vuelve al prompt, sin romper nada.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/01-que-es-la-terminal.html#01-diagrama-3))

El *prompt* es el texto que el shell muestra antes de tu cursor y suele decir quién eres, en qué equipo estás y **dónde** (en qué carpeta). En el mundo de práctica del curso lo verás así:

```
Bash:        usuario@oficina-pc:~/oficina$
PowerShell:  PS C:\Users\usuario\oficina>
cmd:         C:\Users\usuario\oficina>
```

En las prácticas del curso el prompt **nunca se escribe**: se muestra solo para que reconozcas dónde empieza tu comando. Cómo le pide el shell el trabajo al sistema operativo (las llamadas al sistema) es tema de [Sistemas operativos](https://aaramirez.github.io/sistemas-operativos/02-llamadas-al-sistema.html); aquí basta con la imagen de las tres capas.

## Los shells de hoy: cmd, PowerShell, Bash y zsh, y cuál trae cada sistema

Un shell es un programa como cualquier otro, y hay varios. Los cuatro que importan:

- **cmd** (`cmd.exe`, el «Símbolo del sistema», *Command Prompt*): el shell clásico de Windows, heredero del `COMMAND.COM` de MS-DOS (*Microsoft Disk Operating System*, el sistema de Microsoft de los años ochenta, anterior a Windows). Sus comandos (`dir`, `copy`, `type`) vienen de los años ochenta. Sigue en Windows por compatibilidad: lo verás en instrucciones antiguas y en archivos `.bat`. En este curso **se reconoce, no se enseña**.
- **PowerShell**: el shell moderno de Microsoft, que apareció en 2006. Su idea distinta es que entre un comando y el siguiente no pasan líneas de texto sino **objetos** con propiedades (lo verás en el capítulo de [PowerShell y los objetos](https://aaramirez.github.io/linea-de-comandos/06-powershell-y-los-objetos.html)). Existen dos versiones que conviven: **Windows PowerShell 5.1** (`powershell.exe`), que ya viene en Windows 10 y 11 y no recibe funciones nuevas, y **PowerShell 7** (`pwsh.exe`), de código abierto, que funciona también en macOS y Linux y se instala aparte.
- **Bash** (*Bourne-Again Shell*, el juego de palabras con el shell de Bourne): de 1989, escrito para el proyecto **GNU** (*GNU's Not Unix*, un sistema libre tipo Unix). Es el shell de casi todas las distribuciones de **Linux** (Linux es un sistema operativo libre, y una **distribución** es una versión que lo empaqueta con sus programas: Ubuntu, Debian, Fedora…) y de los servidores del mundo.
- **zsh** (*Z shell*): de 1990, muy parecido a Bash para todo lo que verás en el curso. Es el shell que trae **macOS** desde Catalina (10.15, en 2019); antes traía Bash. macOS conserva un `/bin/bash`, pero es la versión 3.2, muy vieja: otra razón para que los **scripts** (archivos de texto con una lista de comandos que se ejecuta de una vez) de este curso eviten lo que esa versión no entiende.

Para el curso, la regla es simple:

| Sistema | Shell que trae | Lo que se usa en el curso |
|---|---|---|
| Windows 10 y 11 | cmd y Windows PowerShell 5.1 | **PowerShell** (el 5.1 que ya tienes; el 7 si lo instalas) |
| macOS | zsh (Bash 3.2 incluido) | zsh, que para este curso se comporta casi siempre como **Bash** (el curso avisa donde no, como con un comodín que no encuentra nada) |
| Linux | Bash en casi todas las distribuciones | **Bash** |

PowerShell 7 se instala aparte, con el gestor de paquetes de Windows (`winget`, que viene en Windows 10 y 11 recientes). Aquí **solo se muestra** el comando; no lo ejecutes ahora, porque instalar programas es tema del capítulo de [entorno y programas](https://aaramirez.github.io/linea-de-comandos/10-entorno-y-programas.html) y el instalador puede pedir permiso de administrador:

```
# Windows
winget install --id Microsoft.PowerShell --source winget
```

No hace falta para seguir el curso: **las prácticas funcionan también con el 5.1** que trae Windows, salvo donde el texto diga lo contrario.

*Diagrama: **Quién trae qué.** Una tabla con los cuatro shells en columnas y los tres sistemas en filas. En Windows: cmd y Windows PowerShell 5.1 vienen instalados, PowerShell 7 se instala aparte, y Bash llega con el subsistema de Windows para Linux (WSL) o con Git Bash. En macOS: zsh por omisión, Bash 3.2 incluido, PowerShell 7 opcional. En Linux: Bash por omisión, zsh y PowerShell 7 opcionales. Una franja debajo marca los dos «dialectos» que enseña el curso: PowerShell para Windows y Bash para macOS y Linux.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/01-que-es-la-terminal.html#01-diagrama-4))

En Windows, Bash llega por dos caminos: el **subsistema de Windows para Linux** (*Windows Subsystem for Linux*, **WSL**), que se presenta en la sección siguiente, o **Git Bash**. Una advertencia que ahorra confusiones: dentro de PowerShell muchos comandos de Unix **existen con el mismo nombre** (`ls`, `cat`, `pwd`, `cd`, `man`), pero son **alias**, atajos de los **cmdlets** (*command-lets*: los comandos propios de PowerShell, con nombre «Verbo-Sustantivo») de PowerShell (`Get-ChildItem`, `Get-Content`, `Get-Location`…). Parecen lo mismo y a menudo se comportan distinto: `ls -la` funciona en Bash y falla en PowerShell. El laboratorio de abajo pone un mismo pedido en los tres shells para que veas qué cambia y qué no.

> **Laboratorio interactivo: El mismo pedido en cmd, PowerShell y Bash, lado a lado**
>
> Elige un pedido (quién soy, dónde estoy, qué hay en la carpeta, leer un archivo, contar líneas, buscar texto…) y mira en tres columnas el comando de cada shell y lo que responde. Bash y PowerShell corren en la terminal simulada sobre tu copia de `oficina`; la columna de cmd es una tabla fija con salidas tomadas de un cmd real.
>
> Bash y PowerShell son simulados y trabajan sobre una copia de `oficina`; la columna de cmd son salidas de un cmd real en un Windows en español, con la ruta, las fechas y el número de serie cambiados a los de la carpeta de práctica. Con «Adivina primero», piensa qué responderá cada shell y pulsa «Mostrar» para comprobarlo.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/01-que-es-la-terminal.html#01-lab-2

Los tres shells piden lo mismo con palabras distintas, y por eso hay tres columnas. Si ya dominas uno, aprender otro es aprender sus nombres, no la idea.

Hay otros shells (`fish`, `nushell`, `dash`), pero los cuatro de arriba cubren casi todo lo que encontrarás. En Windows existe además **Git Bash**, que se instala con *Git for Windows* y da un Bash dentro de Windows: no es Linux, pero para lo que se enseña aquí sirve.

## Abrir la terminal en Windows, macOS y Linux, y el subsistema de Linux en Windows (WSL)

**Windows.** Abre el menú Inicio y escribe `terminal` (Windows 11) o `powershell` (Windows 10 y también 11). Con la tecla Windows + X aparece un menú con «Terminal» o «Windows PowerShell». En Windows 11, desde la versión 22H2, la ventana se llama **Windows Terminal** y es la aplicación por omisión: una ventana con pestañas donde cada pestaña puede ser PowerShell, cmd o Linux. Cuidado con una opción: el menú también ofrece «Ejecutar como administrador». **No la uses en este curso**: si la barra de título dice «Administrador», ciérrala y abre una normal (por qué, en el capítulo de [usuarios y permisos](https://aaramirez.github.io/linea-de-comandos/08-usuarios-y-permisos.html)).

**macOS.** Pulsa Comando + Espacio para abrir Spotlight, escribe `Terminal` y pulsa Enter. También está en Aplicaciones, dentro de Utilidades. La ventana abre con zsh.

**Linux.** En Ubuntu y otras distribuciones con escritorio GNOME, pulsa Ctrl + Alt + T. Si no funciona, busca «Terminal» en el menú de aplicaciones. Abre con Bash.

En las tres, la ventana empieza con un prompt y un cursor parpadeando. Eso es todo: no hay que «iniciar» nada más. Para **cerrar** el shell escribe `exit` y pulsa Enter, o cierra la ventana.

### WSL: Bash dentro de Windows

Si usas Windows y quieres un Bash de verdad, hay una opción oficial: el **Subsistema de Windows para Linux** (*Windows Subsystem for Linux*, **WSL**). Apareció en 2016 y hoy deja correr una distribución de Linux completa dentro de Windows, sin máquina virtual visible. Se instala con un comando, desde una terminal **de administrador** (por eso aquí solo se muestra: no lo ejecutes en la práctica):

```
# Windows
wsl --install
```

Ese comando necesita Windows 11 o Windows 10 versión 2004 o posterior, instala por omisión una distribución Ubuntu y pide reiniciar. Desde entonces, la lista de perfiles de Windows Terminal incluye «Ubuntu», y ahí todos los comandos de macOS y Linux del curso funcionan. **No hace falta WSL para seguir el curso**: cada práctica da la versión de PowerShell. Lo vas a necesitar solo en los capítulos que usan las herramientas de Unix a fondo ([procesar texto](https://aaramirez.github.io/linea-de-comandos/07-procesar-texto.html) y [scripts de Bash](https://aaramirez.github.io/linea-de-comandos/13-scripts-de-bash.html)), donde la pestaña de Windows dirá «en WSL o Git Bash» cuando no haya equivalente razonable.

### Práctica (en la terminal): Abre tu terminal y pregunta quién eres y qué shell usas

Abre una terminal normal (no de administrador) como se explicó arriba. No cambia nada en tu equipo.

```
# Windows
whoami
$PSVersionTable

# macOS y Linux
whoami
echo $SHELL
echo $0
```

1. Escribe cada comando y pulsa Enter. Anota el resultado de `whoami`.
2. En macOS y Linux, `echo $SHELL` imprime el shell que usa tu usuario por omisión, y `echo $0` imprime el nombre del programa que está corriendo ahora mismo (algo como `bash`, `-bash` o `-zsh`; el guion inicial indica un shell de sesión).
3. En PowerShell, busca en la tabla de `$PSVersionTable` la línea `PSVersion` y la línea `PSEdition`.

**Qué observar:** tu **usuario** (en Windows con el formato `equipo\usuario`), el **shell** que te tocó y su **versión**. Si `PSEdition` dice `Desktop`, estás en Windows PowerShell 5.1; si dice `Core`, en PowerShell 7 (o superior). En macOS probablemente verás `/bin/zsh`; en Linux, `/bin/bash`.

### Práctica (en la terminal): Descarga y descomprime la carpeta de práctica `oficina`

Con estos comandos descargas un archivo comprimido con la carpeta `oficina` y la descomprimes en tu carpeta personal. Contiene 18 archivos repartidos en la carpeta y cuatro subcarpetas más (`documentos`, `plantillas`, `politicas` y `respaldo`; hay actas, presupuestos, un registro de servidor, reportes de ventas y un par de imágenes); todo es de ejemplo.

```
# Windows
cd ~
curl.exe -LO https://aaramirez.github.io/linea-de-comandos/descargas/oficina.zip
Expand-Archive oficina.zip -DestinationPath .
cd oficina
Get-ChildItem

# macOS
cd ~
curl -LO https://aaramirez.github.io/linea-de-comandos/descargas/oficina.zip
unzip oficina.zip
cd oficina
ls

# Linux
cd ~
curl -LO https://aaramirez.github.io/linea-de-comandos/descargas/oficina.zip
unzip oficina.zip
cd oficina
ls
```

1. `cd ~` te lleva a tu carpeta personal (el `~` significa «mi carpeta personal»; el capítulo siguiente lo explica).
2. `curl` descarga el archivo: `-L` sigue las redirecciones y `-O` lo guarda con su nombre original. En Windows se escribe `curl.exe` y no `curl`, porque dentro de Windows PowerShell 5.1 `curl` es un alias de otro comando, `Invoke-WebRequest`, que tiene otras opciones.
3. `Expand-Archive` o `unzip` descomprimen. Si en Linux falta `unzip`, instálalo con el gestor de paquetes de tu distribución (en Ubuntu y Debian, `sudo apt install unzip`; `sudo` ejecuta un comando como administrador y es la **única excepción** de este curso, solo si tu distribución no trae `unzip`) o descomprime el archivo con el explorador de archivos (clic derecho y «Extraer aquí»).
4. `cd oficina` entra en la carpeta y el último comando la lista.

**Qué observar:** que aparecen carpetas (`documentos`, `respaldo`) y archivos con nombres desordenados a propósito: espacios, tildes, mayúsculas y paréntesis. **Todo lo que hagas en el curso ocurrirá dentro de esta carpeta**, así que nada puede dañar tus documentos. Si ya existe `oficina`, no repitas el descomprimir (Windows se quejaría de que ya existe y `unzip` abriría una pregunta); para empezar de cero, bórrala con el explorador de archivos y descomprime de nuevo.

## La anatomía de un comando: nombre, opciones y argumentos

Todos los shells leen una línea de la misma manera: la parten en **palabras separadas por espacios**. La primera es el **nombre** del comando; las demás son **opciones** o **argumentos**.

> **Imagínalo así.** Un comando es como una orden en una cafetería: «**prepara** un café **grande y sin azúcar** para **Ana**». El **verbo** (prepara) es el nombre del comando: qué hacer. Los **modificadores** (grande, sin azúcar) son las opciones: cómo hacerlo. El **complemento** (Ana) es el argumento: sobre qué o para quién. Cambia solo uno y cambia el resultado, sin tocar los otros.

- **Nombre** (*command name*): el programa o la orden que quieres ejecutar. Es siempre la primera palabra.
- **Opciones** (*options*, *flags* o *switches*): cambian **cómo** actúa el comando. En Bash y zsh empiezan con un guion (`-l`) o con dos si son largas (`--all`); en PowerShell se llaman **parámetros** (*parameters*) y empiezan con un guion y llevan el nombre completo (`-Force`); en cmd empiezan con una barra (`/a`).
- **Argumentos** (*arguments*): **sobre qué** actúa el comando: un archivo, una carpeta, un texto. Algunas opciones traen su propio valor (`head -n 3`: la opción `-n` recibe el `3`).

*Diagrama: **Una línea desarmada.** Arriba, `ls -l oficina` en Bash: `ls` es el nombre (lista el contenido), `-l` la opción (con detalles) y `oficina` el argumento (la carpeta). Abajo, el mismo pedido en PowerShell, `Get-ChildItem -Path oficina -Force`, con dos parámetros con nombre y un valor, y en cmd, `dir oficina /a`. Cada pieza va con un color y la línea punteada que la une a su papel: nombre, opción o argumento.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/01-que-es-la-terminal.html#01-diagrama-5))

Algunas reglas que conviene saber desde el primer día:

- **El espacio separa.** `ls oficina` son dos palabras; `lsoficina` es una palabra que no existe. Si un nombre de archivo lleva espacios, hay que **entrecomillarlo** (`"Acta reunión 3-nov.txt"`): lo verás en el capítulo siguiente.
- **Las opciones cortas se pueden juntar.** `ls -l -a` y `ls -la` significan lo mismo. Las largas (`--all`) no se juntan.
- **Mayúsculas.** Bash y zsh distinguen: `ls` existe, `LS` no. PowerShell y cmd no distinguen (`dir`, `DIR` y `Dir` son lo mismo). Los nombres de archivo en Linux sí distinguen mayúsculas; en Windows no (más en el capítulo 2).
- **Enter ejecuta.** Mientras no pulses Enter no pasa nada, y puedes corregir con las flechas y la tecla de retroceso. **Ctrl + C** cancela lo que esté corriendo o lo que estés escribiendo.
- **El error es información.** Si escribes un nombre que no existe, el shell lo dice. En Bash: `bash: lsx: command not found`; en zsh: `zsh: command not found: lsx`; en PowerShell: `lsx: The term 'lsx' is not recognized as a name of a cmdlet, function, script file, or executable program` (en PowerShell 7 en inglés; en Windows PowerShell 5.1 en español dice «El término 'lsx' no se reconoce como nombre de un cmdlet, función, archivo de script o programa ejecutable»); en cmd: `'lsx' is not recognized as an internal or external command, operable program or batch file`. El texto exacto varía según la versión y el idioma, pero en todos significa lo mismo: **no hay ningún programa con ese nombre**, casi siempre por una letra de más o de menos.

> **Laboratorio interactivo: Terminal simulada: escribe tus primeros comandos y mira cómo se separan en nombre, opciones y argumentos**
>
> Elige Bash o PowerShell y escribe comandos en la terminal simulada (empieza con `whoami`, `pwd` y `ls`). Debajo ves cada línea desarmada en nombre, opciones y argumentos, y una lista de seis misiones que se marcan solas.
>
> Todo es simulado y trabaja sobre una copia de `oficina`: no toca tu equipo. Pulsa la flecha hacia arriba para repetir una línea y Tab para completar nombres. Prueba también un error a propósito, por ejemplo `lsx`.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/01-que-es-la-terminal.html#01-lab-1

## Pedir ayuda: `man`, `--help`, `Get-Help` y `tldr`

Nadie se sabe todas las opciones de memoria; los expertos buscan en la ayuda **varias veces al día**. Cada sistema trae la suya.

**macOS y Linux: `man` y `--help`.**

```
# macOS y Linux
man ls
```

`man` (de *manual*) abre la **página de manual** del comando en un lector: las flechas y la barra espaciadora recorren el texto, `/` busca una palabra (`/recursive`, Enter, y `n` para la siguiente coincidencia) y **`q` sale**. Una página de manual siempre tiene las mismas partes: NAME (qué es), **SYNOPSIS** (cómo se escribe), DESCRIPTION y la lista de opciones. La sinopsis se lee con una convención: lo que va en **corchetes** `[ ]` es opcional y los **tres puntos** `...` significan «se puede repetir». Por ejemplo, la de `ls` en GNU:

```
ls [OPTION]... [FILE]...
```

se lee: «`ls`, seguido de cero o más opciones, seguido de cero o más archivos». La mayoría de los comandos de Linux (no todos) también aceptan `--help`, que imprime un resumen corto sin abrir un lector: `ls --help`. En **macOS** muchos comandos no entienden `--help` (usan versiones de **BSD**, *Berkeley Software Distribution*, una familia de Unix nacida en la Universidad de California en Berkeley): ahí se usa `man`. Para las órdenes que son parte del propio shell (como `cd`), la ayuda en Bash es `help cd`; en zsh (macOS), `man zshbuiltins`.

**Windows: `Get-Help`.**

```
# Windows
Get-Command Get-ChildItem -Syntax
Get-Help Get-ChildItem -Online
```

`Get-Command … -Syntax` imprime **todas las formas de escribir** el comando, con todos sus parámetros, y no depende de nada descargado. `Get-Help` muestra el nombre, la descripción y, con `-Examples`, ejemplos de uso; `-Online` abre la página de Microsoft Learn en el navegador. La sintaxis de PowerShell usa la misma convención de corchetes: `[-Force]` es un parámetro opcional y `<string[]>` indica el **tipo** de valor que espera. Una sorpresa de la primera vez: en un Windows recién instalado, `Get-Help` solo muestra una **ayuda parcial** (nombre, alias y notas, sin la lista completa de parámetros ni ejemplos) y avisa que hay que correr `Update-Help` para descargar los archivos completos. `Update-Help` baja la ayuda de internet; en PowerShell 7 se puede pedir solo para tu usuario con `Update-Help -Scope CurrentUser`, pero en Windows PowerShell 5.1 necesita permisos de administrador, y por eso en este curso solo se menciona. Dos datos más: dentro de PowerShell, `man` es un **alias** de `help`, así que `man ls` funciona (porque `ls` es un alias de `Get-ChildItem`); y para **descubrir** comandos sin saber el nombre, `Get-Command` lista los que existen (por ejemplo, `Get-Command *Item*`).

**cmd** pide ayuda con la barra y el signo de interrogación (`dir /?`) o con `help dir`.

**`tldr`: la versión corta y con ejemplos.** Las páginas de manual son completas pero largas. El proyecto comunitario **tldr** (*too long; didn't read*) escribe, para cada comando, cinco o seis ejemplos de los usos más comunes. Se instala con un gestor de paquetes (el capítulo de [entorno y programas](https://aaramirez.github.io/linea-de-comandos/10-entorno-y-programas.html) explica cómo) y se usa así: `tldr tar`. También funciona en el navegador, en `tldr.inbrowser.app`. Si el manual te abruma, empieza por ahí.

### Práctica (en la terminal): Pide ayuda sobre el comando que lista una carpeta

Vas a abrir la ayuda de un comando que ya conoces de nombre y a ubicar su sinopsis. No cambia nada en tu equipo.

```
# Windows
Get-Command Get-ChildItem -Syntax

# macOS
man ls

# Linux
man ls
ls --help
```

1. En macOS y Linux, busca la línea que empieza con `SYNOPSIS` y lee cuáles partes van entre corchetes. En Windows, la salida de `Get-Command` ya es la sintaxis: lee cuáles parámetros van entre corchetes.
2. En `man`, pulsa `/` y escribe `all`, Enter, para saltar a la opción que muestra todo. Sal con `q`.

**Qué observar:** que la sinopsis dice qué es **obligatorio** y qué es **opcional**, y que aparece la opción que enseñarás en el capítulo 2: `-a` en la lista de opciones de `ls` y `-Force` en la sintaxis de `Get-ChildItem` (con Windows PowerShell 5.1 y con PowerShell 7). Si pruebas `Get-Help Get-ChildItem` y avisa que muestra ayuda parcial, es lo normal en un equipo sin `Update-Help`.

## Cuándo conviene la terminal y cuándo el ratón

La terminal no es mejor que el ratón: es mejor **para otras cosas**.

| Conviene la terminal cuando… | Conviene el ratón cuando… |
|---|---|
| haces lo mismo muchas veces (renombrar 200 archivos, revisar 40 reportes) | haces algo una sola vez y no sabes bien dónde está |
| necesitas dejar **constancia** exacta de lo que hiciste, para repetirlo o compartirlo | quieres **ver** el contenido: fotos, documentos con formato, gráficos |
| trabajas en un servidor remoto, que no tiene pantalla ni ratón | exploras una carpeta desconocida con vista previa |
| quieres combinar varios pasos (buscar, filtrar, contar) | arrastras, recortas o ajustas visualmente |
| quieres que corra solo, de madrugada | tienes que leer con cuidado antes de decidir |

*Diagrama: **Una regla para decidir.** Un árbol de tres preguntas: «¿lo voy a repetir?» (si sí, terminal), «¿hay una pantalla donde trabajar?» (si no hay, como en un servidor, terminal) y «¿necesito ver el resultado con formato?» (si sí, ratón). Si las respuestas se mezclan, las dos herramientas conviven: se encuentra con el ratón, se repite con el comando.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/01-que-es-la-terminal.html#01-diagrama-6))

Un ejemplo cotidiano: el equipo de ventas a empresas de Tienda Ejemplo recibe cada mes un archivo de ventas y un registro del servidor web. Abrir el registro de 1.200 líneas en una hoja de cálculo para contar las que dicen `404` toma varios clics y no deja rastro; escribir un comando que cuente esas líneas toma una línea, se puede repetir el mes siguiente y es **idéntico** para cualquier persona del equipo. Ese es el hilo del curso, y el capítulo [Ver y buscar](https://aaramirez.github.io/linea-de-comandos/04-ver-y-buscar.html) lo hace realidad.

> **En la práctica.** Casi todos los servidores del mundo (los que alojan sitios web, las bases de datos de los bancos y las máquinas de las nubes públicas) no tienen pantalla, ni teclado, ni ratón ni escritorio: se administran **conectándose por la red a una terminal**, con SSH (*Secure Shell*, «shell seguro»: una conexión cifrada a la terminal de otra máquina, que verás en el capítulo de [red](https://aaramirez.github.io/linea-de-comandos/11-la-red-desde-la-terminal.html)). Por eso, quien sabe moverse en una terminal puede trabajar en cualquier máquina del mundo con solo un teclado, y por eso las instrucciones de instalación de casi todas las herramientas de programación se escriben como comandos y no como capturas de pantalla.

## Lo que te llevas

Un comando es un **verbo con opciones y argumentos**: el nombre dice qué hacer, las opciones cómo y los argumentos sobre qué. La **terminal** es la ventana, el **shell** es el programa que entiende tu línea, y hay un shell por cada familia de sistema: PowerShell en Windows y Bash o zsh en macOS y Linux. Y la ayuda siempre está a un `--help`, un `man` o un `Get-Help` de distancia.

## Pruébate

### Pruébate

- **¿Cuál es la diferencia entre terminal y shell?**
  Respuesta: La terminal es la ventana donde tecleas y lees; el shell es el programa que corre dentro de ella, interpreta tu línea y pide al sistema que la ejecute. Cambiar de ventana no cambia de shell.
- **En `ls -l oficina`, ¿cuál es el nombre, cuál la opción y cuál el argumento?**
  Respuesta: `ls` es el nombre del comando, `-l` la opción (lista con detalles) y `oficina` el argumento (la carpeta sobre la que actúa).
- **¿Qué shell trae un Mac moderno y cuál un Linux típico?**
  Respuesta: macOS trae zsh desde Catalina (2019), con un Bash 3.2 incluido; un Linux típico trae Bash.
- **Escribes `lsx` y el shell responde `command not found`. ¿Qué significa?**
  Respuesta: Que no existe ningún programa ni comando con ese nombre, casi siempre por un error de escritura. No se rompió nada: el shell solo te lo avisa.
- **¿Por qué en Windows se escribe `curl.exe` y no `curl` en Windows PowerShell 5.1?**
  Respuesta: Porque ahí `curl` es un alias del cmdlet `Invoke-WebRequest`, con opciones distintas; `curl.exe` llama al programa `curl` de verdad.
- **¿Para qué sirve `man` dentro de PowerShell?**
  Respuesta: Es un alias de `help`, que a su vez muestra la ayuda de `Get-Help`; no abre las páginas de manual de Unix.

## Para investigar

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es un pseudoterminal (*pty*) y cómo hace una ventana gráfica para hablar con un shell como si fuera un teletipo?
   Pista: busca «pseudoterminal pty explicado».
2. ¿Qué es POSIX y por qué `sh` se considera el «mínimo común» de los shells de Unix?
   Pista: busca «POSIX shell sh standard».
3. ¿Qué son las secuencias de escape ANSI y cómo hace una terminal para mostrar colores y mover el cursor?
   Pista: busca «ANSI escape codes».
4. ¿Qué archivos de configuración lee Bash al abrirse (`.bash_profile`, `.bashrc`) y por qué cambian según el shell sea de sesión o no?
   Pista: busca «bash startup files login non-login».
5. ¿Qué es el «Monad Manifesto» y qué problema quería resolver el diseño de PowerShell?
   Pista: busca «Jeffrey Snover Monad Manifesto».

## Para saber más

### Para saber más

- [The Linux Command Line, de William Shotts](https://linuxcommand.org/tlcl.php) · el mejor libro gratuito de la terminal; sus primeros capítulos cubren lo de estas páginas, en inglés
- [The Missing Semester of Your CS Education, del MIT](https://missing.csail.mit.edu/2020/course-shell/) · la primera clase explica el shell, en inglés
- [Introducción a PowerShell, en Microsoft Learn](https://learn.microsoft.com/en-us/powershell/scripting/overview) · qué es PowerShell y cómo se instala, en inglés
- [Instalar WSL, en Microsoft Learn](https://learn.microsoft.com/en-us/windows/wsl/install) · requisitos y el comando wsl --install, en inglés
- [Cambiar el shell de macOS a zsh, en Apple](https://support.apple.com/en-us/102360) · por qué macOS trae zsh y cómo cambiar de shell
- [tldr pages](https://tldr.sh) · ejemplos cortos y prácticos de cada comando, en inglés

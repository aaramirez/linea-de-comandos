# Línea de comandos y PowerShell

> La terminal en Windows, macOS y Linux, de los primeros comandos a los scripts que automatizan el trabajo: rutas, archivos, búsquedas, tuberías, los objetos de PowerShell, permisos, procesos, la red y scripts de PowerShell y de Bash.

Autor: Alexander A. Ramírez M.. Licencia: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es). Sitio: https://aaramirez.github.io/linea-de-comandos/

---

# Tabla de contenido

*Los 14 capítulos con sus secciones, sus laboratorios y sus prácticas.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/linea-de-comandos/temario.html.

El material de Computación está en proceso de curado: puede tener errores.

## Parte 1 · Primeros pasos

Abrir la terminal, saber dónde estás, moverte, crear y encontrar archivos sin el ratón.

### 01. Qué es la terminal y por qué todavía se usa

Terminal, consola y shell; cmd, PowerShell, Bash y zsh; la anatomía de un comando y cómo pedir ayuda.

- Antes de las ventanas: el teletipo, la consola y la línea de comandos
- Terminal, consola y shell: tres palabras para tres cosas distintas
- Los shells de hoy: cmd, PowerShell, Bash y zsh, y cuál trae cada sistema
- Abrir la terminal en Windows, macOS y Linux, y el subsistema de Linux en Windows (WSL)
- La anatomía de un comando: nombre, opciones y argumentos
- Pedir ayuda: `man`, `--help`, `Get-Help` y `tldr`
- Cuándo conviene la terminal y cuándo el ratón

**Laboratorios**

- Terminal simulada: escribe tus primeros comandos y mira cómo se separan en nombre, opciones y argumentos
- El mismo pedido en cmd, PowerShell y Bash, lado a lado

**Prácticas**

- Abre tu terminal y pregunta quién eres y qué shell usas: `whoami` y `echo $SHELL` en macOS y Linux, `whoami` y `$PSVersionTable` en PowerShell. Qué observar: tu usuario, el shell que te tocó y su versión
- Descarga y descomprime la carpeta de práctica `oficina/` en tu carpeta personal. Qué observar: que todo lo que hagas en el curso ocurrirá dentro de ella

**Lo que te llevas:** Un comando es un verbo con opciones y argumentos; la ayuda siempre está a un `--help` de distancia.

### 02. Moverse por las carpetas: rutas absolutas y relativas

El árbol de archivos, dónde estás, cómo moverte y cómo escribir menos con el tabulador y el historial.

- El sistema de archivos como un árbol: la raíz, `C:\` y las unidades
- Dónde estoy: `pwd` y `Get-Location`
- Mirar alrededor: `ls`, `dir` y `Get-ChildItem`, con archivos ocultos y detalles
- Moverse: `cd`, `.`, `..` y `~`
- Rutas absolutas y relativas, y la barra `/` frente a la barra invertida `\`
- Escribir menos: el tabulador, el historial y los alias
- Nombres con espacios y mayúsculas: cuándo hacen falta comillas

**Laboratorios**

- El árbol interactivo: haz clic en una carpeta y mira su ruta absoluta y la ruta relativa desde donde estás
- Adivina la ruta: te dan un punto de partida y un destino, escribe la ruta relativa y la terminal simulada te dice si llegas

**Prácticas**

- Recorre `oficina/` solo con `cd` y `ls` (o `Set-Location` y `Get-ChildItem`) y dibuja su árbol en papel. Compáralo con `tree` en Windows o `find oficina -type d` en macOS y Linux. Qué observar: si tu dibujo coincide con el árbol que imprime el sistema
- Lista con detalles y con ocultos: `ls -la` en macOS y Linux, `Get-ChildItem -Force` en PowerShell. Qué observar: qué archivos no aparecían en la lista simple y por qué empiezan con punto

**Lo que te llevas:** Toda ruta es un camino en un árbol: absoluta desde la raíz o relativa desde donde estás.

### 03. Crear, copiar, mover y borrar

Las operaciones con archivos, los comodines y por qué en la terminal no hay papelera.

- Crear carpetas y archivos: `mkdir`, `touch` y `New-Item`
- Copiar, mover y renombrar: `cp`, `mv`, `Copy-Item` y `Move-Item`
- Comodines: `*`, `?` y `[ ]`, y quién los expande en cada shell
- Borrar sin papelera: `rm`, `Remove-Item` y la regla de mirar antes de borrar
- Ensayar antes de actuar: `-WhatIf`, `-Confirm` y `ls` con el mismo patrón
- Extensiones, tipos de archivo y por qué el nombre no decide el contenido

**Laboratorios**

- Comodines en vivo: escribe un patrón y mira qué archivos de `oficina/` quedan marcados antes de ejecutar
- Borrar con red: el mismo `rm` simulado con y sin `-WhatIf`, y lo que queda en la carpeta

**Prácticas**

- Dentro de `oficina/`, crea la carpeta `ventas` y mueve allí todos los CSV con un comodín: `mv *.csv ventas/` en macOS y Linux, `Move-Item *.csv ventas` en PowerShell. Antes, prueba el patrón con `ls *.csv` o con `-WhatIf`. Qué observar: que el patrón que listaste es exactamente el que moviste

**Lo que te llevas:** Antes de borrar o mover en lote, lista con el mismo patrón o ensaya con `-WhatIf`.

### 04. Ver archivos y buscar dentro de ellos

Leer archivos grandes, encontrar archivos por nombre y encontrar texto dentro de ellos con expresiones regulares.

- Leer un archivo: `cat`, `less`, `head`, `tail` y `Get-Content`
- Seguir un registro mientras crece: `tail -f` y `Get-Content -Wait`
- Encontrar archivos por nombre, fecha y tamaño: `find` y `Get-ChildItem -Recurse`
- Encontrar texto: `grep`, `Select-String` y `findstr`
- Expresiones regulares para el trabajo diario: clases, repeticiones, anclas y grupos (la teoría está en Teoría de la computación)
- Cuánto ocupa cada cosa: `du`, `df` y `Measure-Object`

**Laboratorios**

- Probador de expresiones regulares: escribe un patrón y mira qué líneas del registro del servidor coinciden y qué parte de cada una
- Las opciones de `grep` (`-i`, `-v`, `-c`, `-n`, `-r`) aplicadas al mismo archivo, una por una

**Prácticas**

- Busca en el registro de `oficina/` las peticiones que terminaron en error 404: `grep ' 404 ' servidor.log` en macOS y Linux, `Select-String ' 404 ' servidor.log` en PowerShell. Qué observar: cuántas son y qué páginas pedían
- Encuentra los archivos de `oficina/` modificados en los últimos 7 días: `find oficina -mtime -7` o `Get-ChildItem oficina -Recurse | Where-Object LastWriteTime -gt (Get-Date).AddDays(-7)`. Qué observar: que la misma pregunta se escribe distinto, pero la respuesta es la misma

**Lo que te llevas:** Para encontrar algo, primero se acota dónde (por nombre o fecha) y después qué (por contenido).

## Parte 2 · Combinar comandos

Comandos pequeños que se encadenan: texto que fluye en Bash y objetos que fluyen en PowerShell.

### 05. Tuberías y redirección: comandos que se pasan el trabajo

Entrada, salida y error estándar, la tubería, la filosofía de Unix y los códigos de salida.

- Tres canales: entrada, salida y error estándar
- Redirigir a un archivo: `>`, `>>`, `2>` y `2>&1`
- La tubería `|`: la salida de uno es la entrada del siguiente
- La filosofía de Unix: programas pequeños que hacen una cosa bien (McIlroy, 1978)
- Códigos de salida, `&&` y `||`: seguir solo si salió bien
- Por dentro: cada comando es un proceso, y el shell los conecta con `fork`, `exec` y `pipe` (la teoría está en Sistemas operativos)

**Laboratorios**

- Visualizador de tuberías: arma una cadena de comandos y mira el texto que pasa por cada tubo
- Salida y error separados: redirige cada canal a un lugar distinto y mira dónde termina cada mensaje

**Prácticas**

- Cuenta cuántas peticiones tiene el registro de `oficina/` y guárdalo en un archivo: `wc -l < servidor.log > total.txt` en macOS y Linux, `(Get-Content servidor.log).Count > total.txt` en PowerShell. Qué observar: que la pantalla queda vacía porque la salida fue al archivo
- Ejecuta un comando que falla y mira su código de salida: `ls no-existe; echo $?` en Bash, `Get-Item no-existe; $?` y `$LASTEXITCODE` en PowerShell. Qué observar: que un comando le dice al shell si salió bien con un número

**Lo que te llevas:** Comandos pequeños unidos por tuberías resuelven problemas que ningún comando resuelve solo.

### 06. PowerShell piensa en objetos

Cmdlets con verbo y sustantivo, objetos con propiedades y una tubería que filtra, ordena y agrupa sin cortar texto.

- Verbo-sustantivo: cómo adivinar el nombre de un cmdlet con `Get-Command`
- Por la tubería pasan objetos, no texto: `Get-Member` para ver qué traen
- Filtrar, elegir, ordenar y agrupar: `Where-Object`, `Select-Object`, `Sort-Object` y `Group-Object`
- Calcular: `Measure-Object` y las propiedades calculadas
- Datos que entran y salen: `Import-Csv`, `Export-Csv`, `ConvertTo-Json` y `ConvertFrom-Json`
- Mostrar no es guardar: por qué `Format-Table` va siempre al final
- PowerShell 7 en Windows, macOS y Linux

**Laboratorios**

- La misma pregunta en Bash y en PowerShell, lado a lado: qué hay que cortar con texto y qué se pide por nombre con objetos
- Inspector de objetos: pasa un archivo por la tubería y despliega sus propiedades y métodos

**Prácticas**

- Suma las ventas por vendedor del CSV de `oficina/`: `Import-Csv ventas.csv | Group-Object vendedor | ForEach-Object { [pscustomobject]@{ Vendedor = $_.Name; Total = ($_.Group | Measure-Object monto -Sum).Sum } }`. En macOS y Linux, instala PowerShell 7 o hazlo en el capítulo siguiente con Bash. Qué observar: que nunca dijiste en qué columna estaba cada dato, solo su nombre
- Lista los cinco procesos que más memoria usan: `Get-Process | Sort-Object WorkingSet -Descending | Select-Object -First 5 Name, WorkingSet`. Qué observar: que ordenaste por una propiedad sin saber cómo se imprime

**Lo que te llevas:** Cuando los datos viajan como objetos, se piden por nombre y no se cortan por posición.

### 07. Procesar texto con las herramientas de Unix

`sort`, `uniq`, `cut`, `tr`, `sed`, `awk` y `jq`: un reporte completo en una línea.

- Ordenar y contar: `sort`, `uniq -c` y `wc`
- Cortar columnas: `cut` y los separadores
- Cambiar texto: `tr` y `sed` con sustituciones
- `awk`: un pequeño lenguaje para datos en columnas
- Los límites del texto: comas dentro de comillas, acentos y finales de línea de Windows
- JSON en la terminal: `jq`
- Cuándo pasar a un lenguaje de programación

**Laboratorios**

- Constructor de reportes: agrega `cut`, `sort`, `uniq -c` y `sort -nr` uno a uno y mira cómo cambia el resultado en cada paso
- Laboratorio de `sed` y `awk`: edita la expresión y mira el texto transformado en vivo

**Prácticas**

- Saca las diez páginas más pedidas del registro de `oficina/`: `cut -d' ' -f7 servidor.log | sort | uniq -c | sort -nr | head` en macOS, Linux o WSL. Qué observar: que cada paso de la tubería tiene una sola tarea
- Suma las ventas por vendedor con `awk -F, 'NR>1 {t[$2]+=$3} END {for (v in t) print v, t[v]}' ventas.csv` y compara con el resultado de PowerShell del capítulo anterior. Qué observar: si coinciden y qué pasaría si un nombre llevara una coma

**Lo que te llevas:** Ordenar, contar y cortar: tres verbos que convierten un registro en un reporte.

## Parte 3 · El sistema desde la terminal

Usuarios, permisos, procesos, el entorno y la red: mirar el sistema por dentro sin romper nada.

### 08. Usuarios, permisos y privilegios

Quién eres para el sistema, quién puede leer y escribir cada archivo y por qué no se trabaja como administrador.

- Usuarios y grupos: `whoami`, `id` y `whoami /groups`
- Los permisos de Unix: lectura, escritura y ejecución para dueño, grupo y otros
- La notación octal: por qué `755` y `644`
- Cambiar permisos en tu carpeta: `chmod` y `chown`
- Las listas de control de acceso de Windows: `Get-Acl` e `icacls`
- `sudo` y «Ejecutar como administrador»: el principio de mínimo privilegio
- La teoría de la protección está en Sistemas operativos

**Laboratorios**

- Calculadora de permisos: marca casillas `rwx` y mira la notación octal y la de `ls -l`, y al revés
- Tres usuarios contra un archivo: cambia los permisos y mira quién puede leerlo, cambiarlo o ejecutarlo

**Prácticas**

- Quita el permiso de escritura a un archivo de `oficina/` e intenta cambiarlo: `chmod a-w notas.txt` en macOS y Linux, `Set-ItemProperty notas.txt IsReadOnly $true` en PowerShell. Devuélvelo al terminar. Qué observar: el mensaje de error y que el sistema protege el archivo incluso de ti
- Mira los permisos de un archivo del sistema que puedes leer pero no cambiar: `ls -l /etc/hosts` en macOS y Linux, `Get-Acl C:\Windows\System32\drivers\etc\hosts | Format-List` en PowerShell. Qué observar: quién es el dueño y qué puede hacer tu usuario

**Lo que te llevas:** Trabaja con el mínimo privilegio y eleva solo para el comando que lo necesita.

### 09. Procesos, servicios y recursos

Ver qué corre en el equipo, cuánto consume, cómo se detiene un programa y qué servicios arrancan solos.

- Qué corre ahora: `ps`, `top`, `htop` y `Get-Process`
- Memoria, CPU y disco desde la terminal
- Primer plano y segundo plano: `&`, `jobs`, `fg`, `bg` y los trabajos de PowerShell
- Señales: Ctrl+C, `kill` y `Stop-Process`
- Servicios que arrancan solos: `systemctl`, `launchctl` y `Get-Service`
- Procesos, hilos y planificación por dentro están en Sistemas operativos

**Laboratorios**

- Monitor simulado: lanza procesos que consumen CPU y memoria, ordénalos y detén el que se desboca
- Señales en acción: envía SIGINT, SIGTERM y SIGKILL a un proceso simulado y mira cuál le deja limpiar antes de salir

**Prácticas**

- Lanza `sleep 300 &` en Bash o `Start-Job { Start-Sleep 300 }` en PowerShell, encuéntralo en la lista de procesos o de trabajos y detenlo tú. Qué observar: el número de proceso y que solo detuviste lo que tú lanzaste
- Lista los servicios en ejecución: `systemctl list-units --type=service --state=running` en Linux, `launchctl list` en macOS, `Get-Service | Where-Object Status -eq Running` en PowerShell. Qué observar: cuántos servicios corren sin que los hayas abierto

**Lo que te llevas:** Todo programa en marcha es un proceso con número, dueño y consumo, y se le habla con señales.

### 10. El entorno, el PATH e instalar programas

Variables de entorno, cómo encuentra el shell un comando, los perfiles y los gestores de paquetes.

- Variables de entorno: `env`, `echo $HOME` y `$env:USERPROFILE`
- El PATH: cómo encuentra el shell el programa que escribiste (`which`, `type` y `Get-Command`)
- Variables del shell frente a variables de entorno: qué heredan los procesos hijos
- Perfiles: `.bashrc`, `.zshrc` y `$PROFILE`, y qué conviene poner ahí
- Gestores de paquetes: `winget`, Homebrew, `apt` y `dnf`
- De dónde vienen los programas: repositorios, firmas y por qué no pegar comandos de desconocidos

**Laboratorios**

- La búsqueda en el PATH: escribe un comando y mira cómo el shell recorre cada carpeta hasta encontrarlo
- Herencia de variables: define una variable con y sin `export` y mira cuál llega al proceso hijo

**Prácticas**

- Muestra tu PATH una carpeta por línea: `echo $PATH | tr ':' '\n'` en macOS y Linux, `$env:Path -split ';'` en PowerShell. Qué observar: en qué orden se busca y dónde está `python` o `git` si los tienes
- Busca un programa sin instalarlo: `winget search jq`, `brew search jq` o `apt search jq`. Qué observar: de qué repositorio viene y qué versión ofrece

**Lo que te llevas:** El shell busca los comandos en el PATH, en orden; quien controla el PATH controla qué se ejecuta.

### 11. La red desde la terminal

Tu dirección, si hay conexión, por dónde van los paquetes, qué dice el DNS y cómo pedir una página sin navegador.

- Mi dirección y mi puerta de enlace: `ip a`, `ifconfig`, `ipconfig` y `Get-NetIPAddress`
- ¿Hay conexión?: `ping` y `Test-NetConnection`
- Por dónde pasan los paquetes: `traceroute`, `tracert` y `pathping`
- Preguntar al DNS: `nslookup`, `dig` y `Resolve-DnsName`
- Pedir una página sin navegador: `curl` e `Invoke-WebRequest`
- Entrar a otra máquina: SSH, claves y `ssh-keygen`
- TCP/IP y DNS por dentro están en Redes de computadoras

**Laboratorios**

- Traza animada: mira cómo un paquete salta de enrutador en enrutador y qué mide cada línea de `traceroute`
- Una petición HTTP con `curl -v`, desarmada: qué es de DNS, qué de TCP, qué de TLS y qué de HTTP

**Prácticas**

- Pregunta al DNS por un sitio público y mide el camino: `dig example.com` y `traceroute example.com` en macOS y Linux, `Resolve-DnsName example.com` y `tracert example.com` en Windows. Qué observar: cuántos saltos hay y cuánto tarda cada uno
- Practica SSH en un reto público hecho para eso: el nivel 0 de Bandit de OverTheWire (`ssh bandit0@bandit.labs.overthewire.org -p 2220`). Qué observar: que estás en otra máquina y los comandos del curso funcionan igual

**Lo que te llevas:** Diagnosticar la red es preguntar en orden: ¿tengo dirección?, ¿llego?, ¿resuelve el nombre?, ¿responde el servicio?

## Parte 4 · Automatizar

Los comandos que repites se guardan en un script, el script se vuelve confiable y al final corre solo.

### 12. Scripts de PowerShell

Variables, decisiones, ciclos, funciones con parámetros, errores y el script que se ensaya antes de actuar.

- Del comando al script: un archivo `.ps1` y la política de ejecución
- Variables, tipos, arreglos y tablas hash
- Decidir y repetir: `if`, `switch`, `foreach` y `ForEach-Object`
- Funciones con parámetros: el bloque `param`, valores por omisión y validación
- Errores: `try`, `catch`, `finally` y `-ErrorAction`
- Scripts que se ensayan: `SupportsShouldProcess` y `-WhatIf` en tus propias funciones
- Ayuda basada en comentarios y módulos para reutilizar

**Laboratorios**

- Paso a paso: ejecuta un script línea por línea y mira cómo cambian sus variables
- El mismo script con y sin `try`/`catch` ante un archivo que falta

**Prácticas**

- Escribe `Ordenar-Oficina.ps1`, que mueve cada archivo de `oficina/` a una carpeta según su extensión, y córrelo primero con `-WhatIf`. Qué observar: que el ensayo lista exactamente lo que después hace el script

**Lo que te llevas:** Un buen script tiene parámetros, maneja sus errores y se puede ensayar sin tocar nada.

### 13. Scripts de Bash

El shebang, variables y comillas, condiciones, ciclos, funciones, argumentos y el orden en que Bash interpreta una línea.

- Del comando al script: el *shebang*, `chmod +x` y `./`
- Variables y comillas: simples, dobles y por qué `"$var"` casi siempre
- El orden de las expansiones: llaves, tilde, variables, sustitución de comandos, aritmética, división en palabras y comodines
- Decidir: `if`, `test`, `[[ ]]` y `case`
- Repetir: `for`, `while` y leer un archivo línea por línea
- Funciones, argumentos (`$1`, `$@`, `$#`) y `getopts`
- POSIX `sh`, Bash y zsh: qué funciona en todos

**Laboratorios**

- El intérprete por dentro: escribe una línea de Bash y mira cada expansión aplicada en orden hasta el comando final
- Comillas que salvan: el mismo `for` sobre archivos con espacios en el nombre, con y sin comillas

**Prácticas**

- Escribe `ordenar-oficina.sh`, el equivalente en Bash del script de PowerShell, y córrelo primero con `echo` delante de cada `mv`. Qué observar: qué pasa con los archivos de `oficina/` que tienen espacios en el nombre si olvidas las comillas

**Lo que te llevas:** En Bash, las comillas alrededor de cada variable evitan la mitad de los errores.

### 14. Scripts robustos, probados y programados

Modo estricto, analizadores, pruebas, registros, idempotencia y tareas que corren solas; el proyecto final.

- Fallar pronto: `set -euo pipefail`, `trap` y `Set-StrictMode`
- Analizadores que encuentran errores antes de correr: ShellCheck y PSScriptAnalyzer
- Pruebas de scripts: bats para Bash y Pester para PowerShell
- Idempotencia: correr dos veces y obtener lo mismo
- Dejar rastro: registros con fecha y códigos de salida que otros puedan leer
- Que corra solo: `cron`, `launchd` y el Programador de tareas
- Proyecto final: el reporte del mes de `oficina/` en PowerShell y en Bash

**Laboratorios**

- ShellCheck en la página: pega un script y mira cada advertencia explicada con la línea que la causa
- Idempotencia: corre el script de orden dos veces, en versión ingenua y en versión idempotente, y compara la carpeta
- Editor de expresiones de `cron`: escribe `0 8 * * 1` y mira en un calendario cuándo correría

**Prácticas**

- Pasa tus dos scripts por ShellCheck (`shellcheck ordenar-oficina.sh`) y por PSScriptAnalyzer (`Invoke-ScriptAnalyzer Ordenar-Oficina.ps1`) y corrige lo que señalen. Qué observar: cuántos avisos eran errores que todavía no te habían pasado
- Mira las tareas programadas de tu equipo sin cambiar nada: `crontab -l` en macOS y Linux, `Get-ScheduledTask | Where-Object State -eq Ready | Select-Object -First 10 TaskName` en PowerShell. Qué observar: cuántas tareas ya corren solas en tu equipo

**Lo que te llevas:** Un script es confiable cuando falla en voz alta, se puede correr dos veces y deja registro de lo que hizo.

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

---

# Crear, copiar, mover y borrar

*Hasta ahora solo miraste: ya sabes dónde estás y cómo moverte. Este capítulo te enseña a cambiar cosas: crear carpetas y archivos, copiarlos, moverlos, renombrarlos y borrarlos, y hacerlo con un solo comando para muchos archivos a la vez gracias a los comodines. También te cuenta lo que nadie te avisa: en la terminal no hay papelera, y por eso se aprende un hábito (mirar antes de actuar) y una herramienta (`-WhatIf`, que dice qué pasaría sin hacerlo). Al final verás que el nombre de un archivo no siempre dice lo que hay dentro.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/linea-de-comandos/03-archivos-y-carpetas.html.

El material de Computación está en proceso de curado: puede tener errores.

## Crear carpetas y archivos: `mkdir`, `touch` y `New-Item`

Con el ratón, crear una carpeta es clic derecho, «Nueva carpeta» y escribir el nombre. En la terminal es una línea. La ventaja aparece cuando hay que crear diez, o cuando la misma tarea se repite cada mes: una línea se repite, un clic no.

> **Imagínalo así.** Piensa en el archivador de una oficina. Las **carpetas** son los folders con su etiqueta; los **archivos** son las hojas que van dentro. Copiar es sacar una fotocopia y dejar el original en su sitio. Mover es llevar la hoja a otro folder. Renombrar es cambiarle la etiqueta. Y borrar, en la terminal, es pasar la hoja por la **trituradora**: no existe el bote de papelera donde rescatarla después. Todo el capítulo es aprender a usar el archivador con confianza y la trituradora con cuidado.

Todo lo de este capítulo ocurre dentro de tu carpeta de práctica `oficina`. Los bloques de esta sección usan archivos y carpetas **desechables** con nombres propios (`borrador`, `nota.txt`, `taller`…) y los borran al final del mismo bloque, así que puedes teclearlos enteros sin tocar tus archivos reales. Empieza por situarte en `oficina` (lo aprendiste en el capítulo de [moverse por las carpetas](https://aaramirez.github.io/linea-de-comandos/02-moverse-por-las-carpetas.html)). Después, para crear una carpeta y un archivo vacío, ver que están ahí y quitarlos:

```
# Windows
New-Item -ItemType Directory borrador
New-Item -ItemType File nota.txt
Get-ChildItem
Remove-Item borrador, nota.txt

# macOS y Linux
mkdir borrador
touch nota.txt
ls
rmdir borrador
rm nota.txt
```

Las dos últimas líneas borran lo que acabas de crear, para dejar `oficina` como estaba; `Remove-Item`, `rmdir` y `rm` se explican más abajo, en la sección de borrar. Palabra por palabra:

- **`mkdir`** viene de *make directory* («hacer directorio»; «directorio» es el nombre técnico de la **carpeta**, *directory* en inglés). `borrador` es el argumento: el nombre de la carpeta nueva.
- **`touch`** significa «tocar». Su trabajo real es **actualizar la fecha de modificación** de un archivo, como si lo rozaras. Si el archivo no existe, lo crea vacío. Por eso se usa para crear archivos rápidos.
- **`New-Item`** («nuevo elemento») es el cmdlet (así se llaman los comandos de PowerShell) que crea de todo. `-ItemType` («tipo de elemento») le dice qué: `Directory` para una carpeta, `File` para un archivo. PowerShell también acepta `mkdir borrador`, que es una forma corta que ya trae.

Dos detalles que ahorran errores. Primero, si el archivo **ya existe**, `touch` solo cambia su fecha y no lo toca de ningún otro modo, pero `New-Item -ItemType File` responde con un error («el archivo ya existe»), que es lo más prudente. Segundo, para crear varias carpetas anidadas de una vez, en macOS y Linux se agrega `-p` (*parents*, «padres»):

```
# Windows
New-Item -ItemType Directory borrador/2026/diciembre
Get-ChildItem -Recurse borrador
Remove-Item borrador -Recurse

# macOS y Linux
mkdir -p borrador/2026/diciembre
ls -R borrador
rm -r borrador
```

Otra vez, las dos últimas líneas limpian lo creado (`ls -R` y `Get-ChildItem -Recurse` listan también el contenido de las subcarpetas).

PowerShell crea los intermedios sin que se lo pidas; `mkdir` de macOS y Linux se queja si `borrador/2026` no existe, salvo que uses `-p`. Y un consejo de nombres: evita los espacios. «Acta reunión 3-nov.txt» obliga a poner comillas en cada comando; `acta-reunion-3-nov.txt` no. Los guiones (`-`) y los guiones bajos (`_`) hacen el trabajo del espacio.

## Copiar, mover y renombrar: `cp`, `mv`, `Copy-Item` y `Move-Item`

Tres operaciones, tres comandos. Todas tienen la misma forma: **de dónde** y **a dónde**. Para probarlas sin riesgo, el bloque crea una carpeta desechable, `taller`, trabaja solo dentro de ella y la borra al final: tus archivos de `oficina` no se tocan.

```
# Windows
New-Item -ItemType Directory taller
Set-Location taller
New-Item -ItemType File prueba.txt
New-Item -ItemType Directory copias
Copy-Item prueba.txt copias
Rename-Item prueba.txt prueba-vieja.txt
Move-Item prueba-vieja.txt copias
Copy-Item copias duplicado -Recurse
Get-ChildItem -Recurse
Set-Location ..
Remove-Item taller -Recurse

# macOS y Linux
mkdir taller
cd taller
touch prueba.txt
mkdir copias
cp prueba.txt copias/
mv prueba.txt prueba-vieja.txt
mv prueba-vieja.txt copias/
cp -r copias duplicado
ls -R
cd ..
rm -r taller
```

Qué pasa, en orden: se copia `prueba.txt` a `copias` (ahora hay dos); el original se **renombra** a `prueba-vieja.txt`; ese archivo se **mueve** a `copias`, donde queda junto a la copia; y se copia la carpeta `copias` entera con el nombre `duplicado`. El listado final muestra el resultado; las tres últimas líneas borran el taller.

*Diagrama: **Qué le pasa al archivo en cada operación.** Copiar deja el original y crea otro igual en el destino: hay dos. Mover cambia el archivo de carpeta: sigue habiendo uno, ahora en el destino. Renombrar es mover dentro de la misma carpeta: cambia el nombre y nada más. Abajo de cada columna, el comando de Bash y el de PowerShell.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/03-archivos-y-carpetas.html#03-diagrama-1))

Lo que hay que saber de cada una:

- **`cp`** (*copy*, copiar) y **`Copy-Item`** dejan el original donde estaba. Para copiar una **carpeta con todo lo que tiene dentro** hace falta decirlo, como en la penúltima copia del bloque: `cp -r copias duplicado` en macOS y Linux, `Copy-Item copias duplicado -Recurse` en PowerShell. **`-r`** y **`-Recurse`** significan **recursivo** (*recursive*): «entra en cada subcarpeta».
- **`mv`** (*move*, mover) y **`Move-Item`** cambian el archivo de lugar. No dejan copia.
- **Renombrar es lo mismo que mover.** `mv prueba.txt prueba-vieja.txt` mueve el archivo a un destino con otro nombre en la misma carpeta. Cómo decide `mv` si el destino es una carpeta o un nombre nuevo: si el destino **es una carpeta que ya existe**, el archivo va **dentro** de ella; si no, el destino es el nombre nuevo. PowerShell separa los dos casos: `Move-Item` mueve y `Rename-Item` cambia el nombre.

Y una advertencia que sorprende: **en la terminal, copiar o mover sobre un archivo que ya existe lo reemplaza sin avisar.** Si `copias/prueba.txt` ya existía, `cp prueba.txt copias/` lo pisa y la versión anterior se pierde. `Copy-Item` también reemplaza en silencio. `Move-Item` es más cauteloso: si el destino existe, responde con un error y no hace nada, salvo que agregues `-Force` («forzar»). Para protegerte en macOS y Linux existen dos opciones: `cp -i` y `mv -i` (*interactive*) preguntan antes de pisar algo, y `cp -n` y `mv -n` (*no clobber*, «no pisar») simplemente no pisan.

## Comodines: `*`, `?` y `[ ]`, y quién los expande en cada shell

Mover un archivo es cómodo. Mover los **tres** archivos de ventas (son CSV, *comma-separated values*, «valores separados por comas»: tablas escritas como texto), uno por uno, ya no tanto. Para eso están los **comodines** (*wildcards*): símbolos que reemplazan letras en un nombre y permiten referirse a muchos archivos con una sola palabra. Es como pedir en el archivador «todas las carpetas cuya etiqueta termine en `.csv`» en vez de leer los nombres uno a uno.

| Comodín | Qué reemplaza | Ejemplo en `oficina/` | Qué coincide |
|---|---|---|---|
| `*` | cualquier cantidad de caracteres, incluso ninguno | `ventas-*.csv` | los tres archivos CSV de ventas |
| `?` | exactamente un carácter | `ventas-2026-1?.csv` | octubre y noviembre (no septiembre) |
| `[abc]` | uno solo, de los que están en la lista | `[ap]*` | lo que empieza con `a` o con `p` |
| `[l-p]` | uno solo, dentro del rango (aquí, de la `l` a la `p`) | `[l-p]*` | lo que empieza con `l`, `m`, `n`, `o` o `p` |

El capítulo anterior te dejó la idea de que cada shell tiene sus reglas. Aquí aparece una de las diferencias más importantes del curso: **quién interpreta el comodín.**

*Diagrama: **Quién expande el comodín.** En Bash (izquierda), el shell lee la línea, reemplaza `*.csv` por los nombres que coinciden y **después** ejecuta el comando, que solo ve la lista de nombres. En PowerShell (derecha), el patrón llega **entero** al cmdlet y es el cmdlet quien busca los nombres. En la práctica: con Bash, unas comillas (`'*.csv'`) apagan el comodín; con PowerShell, el patrón siempre llega completo.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/03-archivos-y-carpetas.html#03-diagrama-2))

Esto se llama **expansión de nombres** (*globbing*, de *global*) y tiene consecuencias que conviene conocer:

- **Bash distingue mayúsculas** en los patrones. `ls *.txt` muestra `notas.txt` pero no `acta reunion 10-nov.TXT`. **PowerShell en Windows no las distingue:** el mismo `*.txt` incluye ambos. Es la causa de más de una sorpresa cuando un **script** (un archivo con una lista de comandos que se ejecutan de corrido) funciona en un sistema y en otro no. En macOS, el sistema de archivos suele ignorar las mayúsculas, pero el patrón de Bash sigue distinguiéndolas.
- **Si nada coincide**, Bash deja el patrón **tal cual**: `ls *.nada` termina intentando mostrar un archivo llamado literalmente `*.nada` y responde «No such file or directory». **zsh**, el shell que trae macOS, es más estricto: ni siquiera ejecuta el comando y responde `zsh: no matches found: *.nada`. En los dos casos hay un mensaje de error. PowerShell, en cambio, no muestra nada y no se queja.
- **`*` no incluye los archivos ocultos** de macOS y Linux (los que empiezan con punto, como `.preferencias`): para esos hay que pedirlos, con `.p*` por ejemplo.
- **`*` no entra a las subcarpetas.** `ls *.csv` en `oficina/` no ve `respaldo/ventas-2026-08.csv`. Es un seguro natural: un comodín simple actúa solo sobre la carpeta donde estás.
- **Un nombre con espacios es un solo nombre.** Cuando Bash expande `*.txt`, `Acta reunión 3-nov.txt` llega a `ls` como **un** argumento, no como tres. El problema de las comillas aparece solo cuando **tú** escribes el nombre a mano.

El laboratorio te deja probarlo: escribes un patrón, eliges el shell y ves, antes de ejecutar nada, qué archivos de `oficina/` quedan marcados y qué recibiría el comando.

> **Laboratorio interactivo: Comodines en vivo: escribe un patrón y mira qué archivos de `oficina/` quedan marcados antes de ejecutar**
>
> Escribe un patrón (o toca uno de los ejemplos), elige Bash o PowerShell y mira qué archivos de la carpeta quedan marcados y qué recibiría el comando. Prueba `*.txt` en los dos shells, `[ap]*`, `*.nada` y el mismo patrón entre comillas.
>
> Todo es simulado y solo mira los nombres: ningún comando se ejecuta. Los archivos y carpetas coinciden con la carpeta `oficina` que descargaste. Prueba `*.txt` en los dos shells y compara con `*.TXT`; prueba `.*` (los ocultos) y `*.nada` (nada coincide). Si encierras el patrón entre comillas, Bash deja de expandirlo; PowerShell no.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/03-archivos-y-carpetas.html#03-lab-1

Ahora una práctica con lo que acabas de aprender. Es también el cambio que los capítulos siguientes dan por hecho: a partir de aquí, los CSV de ventas viven en `oficina/ventas/`.

### Práctica (en la terminal): Dentro de `oficina/`, crea la carpeta `ventas` y mueve allí todos los CSV con un comodín

Trabajas dentro de tu carpeta `oficina`. Antes de mover, el comando mira (y ensaya) con el mismo patrón que usará para actuar.

```
# Windows
New-Item -ItemType Directory ventas
Get-ChildItem *.csv
Move-Item *.csv ventas -WhatIf
Move-Item *.csv ventas
Get-ChildItem ventas
Get-ChildItem respaldo

# macOS y Linux
mkdir ventas
ls *.csv
echo mv *.csv ventas/
mv *.csv ventas/
ls ventas
ls respaldo
```

Si repites `ls *.csv` (o `Get-ChildItem *.csv`) al final, verás que la raíz de `oficina` ya no tiene CSV.

**Qué observar:** que los tres archivos que listó el patrón (`ventas-2026-09.csv`, `ventas-2026-10.csv` y `ventas-2026-11.csv`) son exactamente los que se movieron, ni uno más ni uno menos. `respaldo/ventas-2026-08.csv` **no** se movió: el comodín no entra en subcarpetas. En macOS y Linux, el `echo mv …` mostró los nombres que el shell le entregaría a `mv`: la expansión hecha visible. Y el último `ls *.csv`, en Bash, responde con un error, porque ya no hay nada que coincida y Bash deja el patrón tal cual (en zsh, el error es `no matches found`).

## Borrar sin papelera: `rm`, `Remove-Item` y la regla de mirar antes de borrar

Cuando borras un archivo con el ratón, el sistema no lo borra: lo mueve a la **Papelera** (*Recycle Bin* en Windows, *Trash* en macOS y Linux), un lugar de espera desde donde puedes restaurarlo. La terminal no trabaja así.

*Diagrama: **Dos caminos para «borrar».** Con el ratón, Suprimir manda el archivo a la Papelera: se puede restaurar y solo se pierde al vaciarla. Con `rm` (macOS y Linux) o `Remove-Item` (PowerShell), el archivo se quita directamente, sin pasar por la Papelera, y no hay botón para volver atrás.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/03-archivos-y-carpetas.html#03-diagrama-3))

Para probarlo sin riesgo, el bloque crea sus propios archivos desechables y los quita con cada comando:

```
# Windows
New-Item -ItemType File prueba.txt
New-Item -ItemType Directory borrador
New-Item -ItemType File borrador\dentro.txt
New-Item -ItemType Directory vacia
Remove-Item prueba.txt
Remove-Item borrador -Recurse
Remove-Item vacia

# macOS y Linux
touch prueba.txt
mkdir borrador vacia
touch borrador/dentro.txt
rm prueba.txt
rm -r borrador
rmdir vacia
```

- **`rm`** viene de *remove* («quitar»). **`Remove-Item`** («quitar elemento») es su primo de PowerShell, y en Windows también responden `rm` y `del` (son alias, nombres alternativos del mismo cmdlet).
- Para borrar una **carpeta con contenido**, `rm` necesita `-r` (recursivo) y `Remove-Item` necesita `-Recurse`; sin eso, el primero se niega («Is a directory») y el segundo te pide confirmación. **`rmdir`** (*remove directory*) borra solo carpetas **vacías**, y por eso es más seguro: en el bloque anterior, `vacia` no tiene nada dentro.
- `rm -f` (*force*, forzar) además calla los errores y no pregunta. Se ve en tutoriales con `-rf`; es la combinación que más daño ha hecho. No la uses mientras aprendes.

¿Por qué no se puede deshacer? Porque borrar un archivo es **quitar su nombre de la lista de la carpeta** y marcar su espacio como libre; el sistema no mueve nada a ningún lado. Hay programas de recuperación que a veces rescatan algo, pero no es una garantía y no es un comando de la terminal. (Cómo se organizan nombres y contenido por dentro está en [Sistemas operativos](https://aaramirez.github.io/sistemas-operativos/11-sistemas-de-archivos.html).) Hay formas de mandar a la papelera desde la terminal, como `gio trash archivo` en muchos Linux, pero no son lo normal.

La regla que lo resuelve es de una sola línea: **mira antes de borrar.** Antes de un `rm`, ejecuta `ls` **con el mismo patrón** y lee la lista; si coincide con lo que querías, cambia `ls` por `rm`. Antes de un borrado grande, haz una copia en `respaldo/`.

Una trampa clásica merece nombre propio. Quieres borrar los archivos temporales con `rm *.tmp` y, por un espacio de más, escribes `rm * .tmp` (no lo ejecutes). Bash lee **dos** argumentos: `*`, que es «todo lo que haya en esta carpeta», y `.tmp`, que es un archivo que ni siquiera existe. Resultado: borra **todos los archivos de la carpeta** (las subcarpetas no, porque `rm` sin `-r` se niega a borrarlas) y después se queja de que no halló `.tmp`. Un solo espacio cambió el significado de la línea. Mirar antes con `ls` lo habría mostrado.

> **Imagínalo así.** Es la diferencia entre **medir dos veces y cortar una**. El comando `ls *.tmp` es la medida: no corta nada, solo te muestra cuánto vas a cortar. Si la medida no coincide con lo que tienes en la cabeza, no cortes.

## Ensayar antes de actuar: `-WhatIf`, `-Confirm` y `ls` con el mismo patrón

Un **ensayo** (*dry run*, «corrida en seco») es ejecutar una orden de mentira: se ve lo que pasaría, pero no cambia nada. PowerShell trae la regla de mirar antes de actuar como parte del lenguaje. Los cmdlets que cambian cosas (`Remove-Item`, `Move-Item`, `Copy-Item`, `New-Item`, `Rename-Item`…) aceptan dos opciones de seguridad:

- **`-WhatIf`** («¿qué pasaría si?»): **describe** lo que haría, una línea por cada archivo, y **no cambia nada**.
- **`-Confirm`** («confirmar»): **pregunta** antes de cada acción. Respondes `Y` (sí), `N` (no), `A` (sí a todos), `L` (no a todos) o `S` (suspender: abre un **subshell**, una sesión anidada, un shell dentro del shell, para que revises; con `exit` vuelves).

Para probarlos sin riesgo, el bloque crea una carpeta desechable, `ensayo`, con dos archivos tuyos, y la borra al final. **Cuando `-Confirm` pregunte, responde `N`** (o `A` para borrar los dos, que son desechables). Ojo con pulsar solo Enter: la respuesta por omisión es `Y`, o sea, borrar.

```
# Windows
New-Item -ItemType Directory ensayo
Set-Location ensayo
New-Item -ItemType File a.txt, b.txt
Remove-Item *.txt -WhatIf
Remove-Item *.txt -Confirm
Set-Location ..
Remove-Item ensayo -Recurse
```

```
What if: Performing the operation "Remove File" on target "C:\Users\usuario\oficina\ensayo\a.txt".
```

Verás un renglón así por cada archivo que el patrón alcance (en tu Windows aparecerá en tu idioma: «Realizando la operación…»). La lista que imprime `-WhatIf` es **exactamente** la que se borraría: te fijas, y si es correcta, repites el mismo comando sin `-WhatIf`.

Bash no tiene `-WhatIf`, pero tienes cuatro herramientas equivalentes:

- **`ls patrón`** lista lo que coincide (la medida).
- **`echo rm patrón`** imprime la línea que el shell armaría, con los nombres ya expandidos, **sin ejecutar `rm`**: es un ensayo casi perfecto.
- **`rm -i`** (*interactive*) pregunta uno por uno. Útil con pocos archivos y cansador con muchos.
- **`rm -v`** y **`mv -v`** (*verbose*, «hablador») cuentan lo que hacen: `removed 'prueba.txt'` (en Linux; en macOS imprimen solo el nombre, `prueba.txt`). No ensayan, pero dejan constancia.

*Diagrama: **El ciclo de cuatro pasos.** Mirar con `ls` y el mismo patrón; ensayar (`-WhatIf` en PowerShell, `echo` delante en Bash); actuar; comprobar volviendo a listar. Si en cualquiera de los dos primeros pasos la lista no es la esperada, se corrige el patrón y no se pasa al paso siguiente.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/03-archivos-y-carpetas.html#03-diagrama-4))

El laboratorio siguiente reúne todo: una terminal simulada, la lista de archivos de `oficina/` al lado y una «papelera» que se queda vacía. Tu misión es borrar las dos versiones del presupuesto sin tocar nada más.

> **Laboratorio interactivo: Borrar con red: el mismo `rm` simulado con y sin `-WhatIf`, y lo que queda en la carpeta**
>
> Elige Bash o PowerShell y escribe tus comandos (o toca uno de los ejemplos). A la derecha ves la carpeta `oficina/` en vivo: lo que borras aparece tachado, y la papelera siempre está vacía. Tu misión: borrar solo los dos archivos de presupuesto. Fíjate en lo que pasa con `presupuesto*` en cada shell.
>
> Todo es simulado: «Reiniciar carpeta» (arriba a la derecha de la terminal) devuelve todos los archivos, algo que en tu computador real no existe. Fíjate en que en Bash `presupuesto*` solo alcanza un archivo, porque uno empieza con «P» mayúscula, y que PowerShell los alcanza a los dos. Tocar un ejemplo lo ejecuta; también puedes escribir tus propios comandos.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/03-archivos-y-carpetas.html#03-lab-2

### Práctica (en la terminal): Crea una carpeta desechable, ensaya el borrado y límpiala

Trabajas en `oficina`, en una carpeta temporal que tú creas y tú borras al final: no tocas ningún otro archivo.

```
# Windows
New-Item -ItemType Directory ensayo
Set-Location ensayo
New-Item -ItemType File informe-1.txt, informe-2.txt, nota.txt
Get-ChildItem informe*
Remove-Item informe* -WhatIf
Remove-Item informe*
Get-ChildItem
Set-Location ..
Remove-Item ensayo -Recurse

# macOS y Linux
mkdir ensayo
cd ensayo
touch informe-1.txt informe-2.txt nota.txt
ls informe*
echo rm informe*
rm informe*
ls
cd ..
rm -r ensayo
```

**Qué observar:** que el comando de ensayo (`-WhatIf` en PowerShell, `echo rm informe*` en Bash) mostró **los mismos dos archivos** que después se borraron: `informe-1.txt` e `informe-2.txt`, y que `nota.txt` quedó intacto porque el patrón no lo alcanzaba. Fíjate también en que el borrado no mostró nada: en la terminal, lo que sale bien no hace ruido. Las dos últimas líneas dejan `oficina` como estaba.

## Extensiones, tipos de archivo y por qué el nombre no decide el contenido

Los nombres de archivo terminan en una **extensión** (*file extension*): `.txt`, `.csv`, `.pdf`. Es lo que va después del último punto, y sirve de pista: Windows y macOS la usan para elegir con qué programa abrir el archivo. Pero es **solo una etiqueta pegada al nombre.** El sistema no revisa que lo de adentro corresponda.

Eso explica dos cosas. La primera: un archivo se puede renombrar a cualquier extensión sin que cambie lo que contiene. En `oficina/` hay uno así: `foto vitrina.jpg` se llama como una fotografía JPEG (*Joint Photographic Experts Group*, el formato de las fotos más común), pero por dentro es un PNG. La segunda: Windows oculta por omisión las extensiones de los tipos que conoce, y esa es la base de un truco clásico de engaño: un archivo llamado `factura.pdf.exe` se ve como `factura.pdf` y en realidad es un programa. (Se activa «Extensiones de nombre de archivo» en el menú Vista del Explorador.)

¿Cómo se sabe qué hay dentro? Leyendo los **primeros bytes**. Casi todos los formatos empiezan con una marca fija, llamada **firma** o **número mágico** (*magic number*), que dice qué son.

*Diagrama: **El nombre es una etiqueta; el contenido, lo que hay adentro.** Los primeros ocho bytes de `foto vitrina.jpg` son `89 50 4E 47 0D 0A 1A 0A`: la firma de un archivo PNG (el segundo, el tercero y el cuarto byte son los códigos de las letras `P`, `N` y `G`). A la derecha, las firmas de otros formatos comunes.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/03-archivos-y-carpetas.html#03-diagrama-5))

```
# Windows
Format-Hex -Path 'foto vitrina.jpg' | Select-Object -First 1

# macOS y Linux
file 'foto vitrina.jpg'
```

- **`file`** lee los primeros bytes y dice qué es, sin fiarse del nombre. En `oficina/`, `file 'foto vitrina.jpg'` responde `PNG image data, 24 x 16, …`: «datos de imagen PNG». Windows no trae `file`; en su lugar usa `Format-Hex` (abajo). Sí lo traen Git Bash (un Bash para Windows que se instala junto con Git) y WSL (*Windows Subsystem for Linux*, la forma de tener Bash en Windows).
- **`Format-Hex`** («formatear en hexadecimal») muestra los bytes tal cual, en filas de 16, y `-Path` es la ruta del archivo. **`| Select-Object -First 1`** deja solo la primera fila (la barra `|`, la *tubería*, pasa el resultado de un comando al siguiente; es tema del capítulo de [tuberías](https://aaramirez.github.io/linea-de-comandos/05-tuberias-y-redireccion.html)). Funciona igual en Windows PowerShell 5.1 y en PowerShell 7. Los bytes aparecen como pares de dígitos (`89 50 4E 47…`): el sistema **hexadecimal** (base 16) es la manera corta de escribir un byte. Los ocho primeros son los que importan.

Un PNG (*Portable Network Graphics*, un formato de imagen) empieza siempre con esos ocho bytes. Un PDF (*Portable Document Format*) empieza con `%PDF-`. Un JPEG empieza con `FF D8 FF`. Un ZIP (*zip*, un archivo que junta y comprime varios archivos en uno), con `PK`, y de paso los `.docx` y `.xlsx` son ZIP por dentro. Un `.txt` o un `.csv`, en cambio, no tiene firma: son solo letras.

### Práctica (en la terminal): Descubre qué hay realmente dentro de `foto vitrina.jpg`

Solo lees los primeros bytes de tres archivos de `oficina/`. No se cambia nada.

```
# Windows
Format-Hex -Path 'foto vitrina.jpg' | Select-Object -First 1
Format-Hex -Path logo.png | Select-Object -First 1
Format-Hex -Path cotizacion.pdf | Select-Object -First 1

# macOS y Linux
file 'foto vitrina.jpg'
file logo.png
file cotizacion.pdf
```

**Qué observar:** en la primera fila de cada archivo, las columnas del medio son los bytes y la de la derecha, esos mismos bytes como letras. Que `foto vitrina.jpg` y `logo.png` empiezan con los mismos bytes (`89 50 4E 47`, y a la derecha se lee `PNG`; en `file`, «PNG image data»): el primero **no** es un JPEG aunque lo diga su nombre. Y que `cotizacion.pdf` empieza con `25 50 44 46 2D`, que en letras es `%PDF-` (en `file`, «PDF document»). El contenido manda; el nombre es una sugerencia.

> **En la práctica.** En una empresa de la región, un equipo comercial guarda los reportes mensuales en una carpeta compartida con decenas de archivos. Un escenario muy común: alguien quiere limpiar los borradores con `Remove-Item *borrador*` en Windows y, como PowerShell no distingue mayúsculas, el patrón también alcanza `Borrador final aprobado.xlsx`. Con `-WhatIf` el error se ve antes de ocurrir: aparece en la lista un nombre que nadie quería borrar. En la terminal no hay papelera; el ensayo es lo que la reemplaza.

## Lo que te llevas

**Antes de borrar o mover en lote, lista con el mismo patrón o ensaya con `-WhatIf`.** Crear, copiar y mover son seguros si miras antes: `mkdir` y `touch` (o `New-Item`) crean; `cp` y `mv` (o `Copy-Item` y `Move-Item`) copian y mueven, y pisan lo que haya en el destino; `rm` (o `Remove-Item`) borra sin papelera. Los comodines `*`, `?` y `[ ]` nombran muchos archivos de una vez: en Bash los expande el shell antes de ejecutar y distinguen mayúsculas; en PowerShell los resuelve el cmdlet. Y la extensión es una etiqueta, no una garantía.

El siguiente capítulo, [ver y buscar](https://aaramirez.github.io/linea-de-comandos/04-ver-y-buscar.html), usa lo que dejaste en `oficina/`: leerás archivos grandes y encontrarás texto dentro de ellos.

## Pruébate

### Pruébate

- **¿Qué diferencia hay entre `cp` y `mv`?**
  Respuesta: `cp` deja el original y crea una copia; `mv` cambia el archivo de lugar, sin dejar copia. Renombrar es un `mv` dentro de la misma carpeta.
- **¿Por qué `ls *.nada` da un error en Bash y no muestra nada en PowerShell?**
  Respuesta: Porque en Bash el shell deja el patrón tal cual cuando nada coincide, y `ls` busca un archivo llamado literalmente `*.nada` (en zsh, el de macOS, el shell cancela el comando con `no matches found`). En PowerShell, el cmdlet recibe el patrón, no encuentra nada y no tiene de qué quejarse.
- **En `oficina/` hay un archivo `acta reunion 10-nov.TXT`. ¿`ls *.txt` lo muestra?**
  Respuesta: En Bash no, porque el patrón distingue mayúsculas y `.TXT` no es `.txt`. En PowerShell en Windows sí, porque no las distingue.
- **¿Para qué sirve `-WhatIf` y qué hace `echo rm *.txt` en Bash?**
  Respuesta: `-WhatIf` describe lo que haría el comando sin cambiar nada. `echo rm *.txt` imprime la línea que el shell armaría, con los nombres ya expandidos, sin ejecutar `rm`: es un ensayo casero.
- **¿Cómo sabes si `foto vitrina.jpg` es de verdad un JPEG?**
  Respuesta: Mirando sus primeros bytes con `file` (macOS y Linux) o con `Format-Hex … | Select-Object -First 1` (PowerShell): un PNG empieza con `89 50 4E 47`; un JPEG, con `FF D8 FF`. La extensión no decide.

## Para investigar

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué opciones de Bash cambian la expansión de comodines, como `nullglob`, `dotglob` y `globstar`?
   Pista: busca «bash shopt nullglob dotglob globstar».
2. ¿Cómo se manda un archivo a la papelera desde la terminal en Windows y en macOS?
   Pista: busca «PowerShell send to recycle bin DeleteFile» y «macOS trash command line».
3. ¿Qué recupera (y qué no) un programa de recuperación de archivos borrados, y qué cambia en un SSD (*solid-state drive*, disco de estado sólido)?
   Pista: busca «ssd trim file recovery».
4. ¿Qué es un enlace simbólico (*symbolic link*) y qué pasa si se borra el archivo al que apunta?
   Pista: busca «symlink vs hard link».
5. ¿Qué diferencia hay entre `Remove-Item -Force` y `Remove-Item -Confirm:$false`?
   Pista: busca «PowerShell -Force vs -Confirm».

## Para saber más

### Para saber más

- [The Linux Command Line, de William Shotts](https://linuxcommand.org/tlcl.php) · el capítulo «Manipulating Files and Directories» explica cp, mv, rm y los comodines, en inglés
- [Remove-Item, en Microsoft Learn](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/remove-item) · todas las opciones de borrado de PowerShell, en inglés
- [about_Wildcards, en Microsoft Learn](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_wildcards) · los comodines de PowerShell y quién los interpreta, en inglés
- [about_CommonParameters, en Microsoft Learn](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_commonparameters) · -WhatIf y -Confirm explicados, en inglés
- [Lista de firmas de archivos, en Wikipedia](https://en.wikipedia.org/wiki/List_of_file_signatures) · los primeros bytes de cientos de formatos, en inglés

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

---

# Usuarios, permisos y privilegios

*Cuando un comando te responde «Permission denied» o «Acceso denegado», no está roto: el sistema te está diciendo quién eres para él y qué te toca hacer con ese archivo. Este capítulo enseña a leer esa respuesta. Verás quién eres (`whoami`, `id`), cómo se lee la línea `-rw-r--r--` de un archivo, por qué `755` y `644` son números tan repetidos, cómo cambian los permisos en Unix y en Windows, y por qué se trabaja con el mínimo privilegio y se eleva solo para el comando que lo necesita. Dos simuladores propios te dejan marcar casillas y ver al instante quién puede leer, cambiar o ejecutar.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/linea-de-comandos/08-usuarios-y-permisos.html.

El material de Computación está en proceso de curado: puede tener errores.

## Usuarios y grupos: `whoami`, `id` y `whoami /groups`

Un computador compartido necesita saber **quién** hace cada cosa. Si no, cualquiera podría leer el correo de otro o borrar el trabajo de todos. Por eso todo lo que ocurre en el sistema ocurre a nombre de alguien.

> **Imagínalo así.** Piensa en un edificio de oficinas. Cada persona entra con **su tarjeta**: la tarjeta dice quién eres y a qué pisos puedes subir. Algunas puertas se abren para toda tu área (por ejemplo, el equipo de ventas a empresas), otras solo para ti y otras para cualquiera que pase. Y hay una **llave maestra** que abre todo: está guardada con el administrador del edificio, y nadie la lleva colgada del cuello todo el día. En un computador, la tarjeta es tu **usuario**, el área es tu **grupo** y la llave maestra es la cuenta del administrador.

Un **usuario** (*user*) es una identidad: un nombre (`usuario`) y, por dentro, un número. Un **grupo** (*group*) es un conjunto de usuarios que comparten permisos: `ventas` reúne a todo el equipo. Unix y Linux guardan el número del usuario como **UID** (*user ID*) y el del grupo como **GID** (*group ID*). Windows usa un identificador más largo, el **SID** (*Security Identifier*, identificador de seguridad), que se ve así: `S-1-5-21-…-1001`.

Cada programa que ejecutas **hereda tu identidad**. Si tú no puedes leer un archivo, el programa que tú lanzas tampoco puede. Esa es la base de todo este capítulo, y la razón por la que un virus que corre con tu usuario solo hace el daño que tú puedes hacer.

En esta terminal simulada, y en los laboratorios, el mundo es este: el usuario se llama `usuario`, su grupo es `ventas` y el equipo es `oficina-pc`. En tu computador real los nombres serán los tuyos.

Para saber quién eres:

```
# Windows
whoami
whoami /groups

# macOS y Linux
whoami
id
```

`whoami` («¿quién soy?») imprime tu nombre de usuario. En Windows verás `NOMBRE-DEL-EQUIPO\usuario`: el equipo y la cuenta separados por una barra invertida. `id` (macOS y Linux) imprime los números y los nombres a la vez:

```
uid=1000(usuario) gid=1000(ventas) groups=1000(ventas)
```

Se lee así: «soy el usuario 1000, de nombre `usuario`; mi grupo principal es el 1000, `ventas`; y pertenezco a estos grupos: `ventas`». Algunos detalles que cambian por sistema:

- En **Linux**, tu usuario suele tener el número 1000 (el primero que crea la instalación) y puede pertenecer a varios grupos, como `sudo`, que permite elevar privilegios.
- En **macOS**, tu usuario suele tener el número 501 y el grupo principal es `staff` (número 20): en vez de `ventas` verás `staff`.
- El usuario con número **0** es `root`, el **superusuario** (*superuser*): el sistema no le niega casi nada. En macOS esa cuenta viene desactivada, y quienes administran el equipo usan `sudo`, que verás al final del capítulo.

En Windows, `whoami /groups` lista los grupos de tu sesión con su SID y sus atributos. Dos renglones merecen mirada. Uno es `BUILTIN\Administrators`: si tu cuenta es de administrador, aparece con el atributo «Group used for deny only» (*grupo usado solo para negar*), que significa que tu sesión normal **no lo usa** aunque pertenezcas a él. Otro es la **etiqueta obligatoria** (*Mandatory Label*): «Medium Mandatory Level» es una sesión normal y «High Mandatory Level», una sesión elevada. Los nombres salen en el idioma de tu Windows.

## Los permisos de Unix: lectura, escritura y ejecución para dueño, grupo y otros

Cada archivo de macOS y de Linux tiene **un dueño** (*owner*, un usuario), **un grupo** y **tres permisos** (*permissions*) para cada uno de tres públicos. Se ven con `ls -l` («lista larga»):

```
# Windows (PowerShell)
Get-ChildItem notas.txt | Format-List Name, Mode, Length

# macOS y Linux
ls -l notas.txt
```

En el mundo simulado, `ls -l notas.txt` responde:

```
-rw-r--r-- 1 usuario ventas 174 nov 27 16:20 notas.txt
```

En Windows, la columna `Mode` **no muestra permisos**, sino **atributos** del archivo (*attributes*): una letra por marca, como `a` (*archive*, archivo) o `r` (*read-only*, solo lectura). Un archivo normal sale como `-a---`. Quién puede leer o cambiar el archivo lo dicen las listas de control de acceso, que llegan en la quinta sección.

*Diagrama: **Cómo se lee la línea de `ls -l`.** El primer carácter dice el tipo (`-` archivo, `d` carpeta). Siguen nueve letras en tres tríos: lo que puede hacer el dueño, el grupo y cualquier otro. Después vienen el número de enlaces, el dueño, el grupo, el tamaño en bytes, la fecha de modificación y el nombre.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/08-usuarios-y-permisos.html#08-diagrama-1))

Los tres públicos son siempre los mismos y siempre van en este orden:

1. **Dueño** (*user*, `u`): la persona a la que pertenece el archivo. Normalmente quien lo creó.
2. **Grupo** (*group*, `g`): los miembros del grupo del archivo.
3. **Otros** (*others*, `o`): todos los demás usuarios del equipo.

Y los tres permisos son:

| Letra | Sobre un archivo | Sobre una carpeta |
|---|---|---|
| `r` (*read*, leer) | ver su contenido | ver los nombres de lo que contiene (`ls`) |
| `w` (*write*, escribir) | cambiar su contenido | crear, borrar y renombrar entradas dentro |
| `x` (*execute*, ejecutar) | correrlo como programa o script | entrar a ella (`cd`) y llegar a lo que hay dentro |

Un guion `-` en lugar de la letra significa «sin ese permiso». Así, `rw-` es «leer y escribir, pero no ejecutar» y `r--` es «solo leer». Entonces `-rw-r--r--` se lee: archivo normal; el dueño lee y escribe; el grupo solo lee; los otros solo leen. Justo lo que se espera de las notas del equipo: todos pueden leerlas, solo tú las cambias.

Dos cosas de la tabla sorprenden. La primera: **para borrar un archivo no importa el permiso del archivo, sino el de la carpeta que lo contiene**, porque borrar es quitar su nombre de la lista de la carpeta (`w` sobre la carpeta). La segunda: una carpeta sin `x` no se puede cruzar aunque tengas `r`: puedes ver los nombres, pero no abrir nada. Por qué es así, con inodos y enlaces, está en [Sistemas operativos](https://aaramirez.github.io/sistemas-operativos/11-sistemas-de-archivos.html).

### Quién decide: el sistema elige un solo público

Cuando intentas abrir un archivo, el sistema no suma tus permisos de todos los públicos a los que perteneces. Hace **una sola pregunta, en este orden**, y se queda con la primera respuesta que sirva:

*Diagrama: **Cómo decide el sistema si puedes.** Primero mira si eres el dueño: si lo eres, solo cuentan los permisos del dueño. Si no, mira si perteneces al grupo del archivo: si sí, solo cuentan los del grupo. Si no, valen los de otros. La consecuencia: un archivo con permisos `---rw-rw-` le niega todo a su dueño aunque el grupo y los otros puedan escribir. La excepción es `root`, que se salta la lectura y la escritura (y puede ejecutar si al menos un público tiene `x`).* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/08-usuarios-y-permisos.html#08-diagrama-2))

Es una regla que se olvida y que explica casos raros: el dueño puede quedarse **sin** acceso a su propio archivo, y no hay forma de «heredar» el permiso del grupo. El laboratorio de más abajo lo hace visible.

En el listado de macOS y de Linux puedes ver dos signos extra al final de las nueve letras: un `+` significa que el archivo tiene además una lista de control de acceso (la idea llega en la quinta sección) y un `@` en macOS, que tiene atributos extendidos. Y si en lugar de `x` ves una `s` (por ejemplo `-rwsr-xr-x`), es el permiso especial `setuid`, que hace que un programa corra con la identidad de su dueño: la teoría está en [Sistemas operativos](https://aaramirez.github.io/sistemas-operativos/14-seguridad-del-sistema.html) y el lado del atacante, en [Seguridad informática](https://aaramirez.github.io/seguridad-informatica/10-privilegios-y-aislamiento.html).

## La notación octal: por qué `755` y `644`

Escribir nueve letras para cada archivo es largo. Por eso se acostumbra una abreviatura de **tres cifras**, una por público (dueño, grupo y otros). Cada cifra suma los valores de sus permisos:

- `r` vale **4**
- `w` vale **2**
- `x` vale **1**

> **Imagínalo así.** Imagina que tienes tres monedas de 4, 2 y 1 centavos. Con ellas se forma cualquier cantidad del 0 al 7, y **cada cantidad se forma de una sola manera**: 6 es 4 + 2, así que `rw-`; 5 es 4 + 1, así que `r-x`. Como cada combinación de permisos da un número distinto, el número resume los tres permisos sin ambigüedad.

*Diagrama: **De letras a números.** Cada cifra octal (en base 8, porque la cifra más alta es 7) suma los pesos 4, 2 y 1 de `r`, `w` y `x`. `rw-r--r--` se convierte en 6, 4 y 4: `644`. `rwxr-xr-x` es 7, 5 y 5: `755`. A la derecha, los cinco valores que más verás.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/08-usuarios-y-permisos.html#08-diagrama-3))

Con eso, los números repetidos dejan de ser un misterio:

- **`644`** (`rw-r--r--`): el dueño lee y escribe, todos los demás solo leen. El valor normal de un documento.
- **`755`** (`rwxr-xr-x`): el dueño hace todo, los demás leen y ejecutan. El valor normal de un programa, de un script o de una carpeta (sin `x`, nadie entraría).
- **`600`** (`rw-------`): solo el dueño. El valor de lo privado: una clave de **SSH** (*Secure Shell*, la herramienta para entrar a otro equipo por la red), por ejemplo.
- **`700`** (`rwx------`): una carpeta privada.
- **`444`** (`r--r--r--`): solo lectura para todos.
- **`777`** (`rwxrwxrwx`): todos lo pueden todo. Casi nunca es la respuesta correcta; es la «solución» que se copia de un foro cuando algo da error de permisos, y por eso conviene reconocerla y desconfiar.

Los archivos nuevos no nacen con permisos al azar: una configuración del sistema llamada **máscara** (`umask`) decide cuáles quitar. Lo habitual es que un archivo nuevo nazca `644` y una carpeta nueva `755`.

> **Laboratorio interactivo: Calculadora de permisos: marca casillas `rwx` y mira la notación octal y la de `ls -l`, y al revés**
>
> Marca o desmarca las nueve casillas y mira cómo cambian el número y el texto de `ls -l`. También puedes escribir tres cifras (`640`), la línea de nueve letras o un comando de `chmod` en forma simbólica (`g+w`, `a-w`, `u=rwx,go=rx`) y aplicarlo sobre lo que está marcado.
>
> Todo es simulado: no cambia ningún archivo de tu equipo. Prueba `g+w`, `a-w`, `u=rwx,go=rx` o `+x` en el cuadro de `chmod`: sin letra de público, `+x` vale para todos. Una cifra mal escrita (por ejemplo un `8`) se marca en rojo y no cambia nada.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/08-usuarios-y-permisos.html#08-lab-1

## Cambiar permisos en tu carpeta: `chmod` y `chown`

El comando para cambiar permisos es `chmod` (*change mode*, cambiar el modo; el «modo» es el nombre técnico del conjunto de permisos). Acepta los dos idiomas que ya conoces:

```
# macOS y Linux
chmod 644 notas.txt
chmod u+x reporte.sh
chmod go-w notas.txt
chmod a-w notas.txt
```

`reporte.sh` es un **script imaginario**: no viene en tu carpeta `oficina`; está aquí solo para mostrar la forma del comando.

- **Octal:** `chmod 644 notas.txt` deja **exactamente** esos permisos.
- **Simbólico:** una letra de público (`u` dueño, `g` grupo, `o` otros, `a` todos), un operador (`+` agrega, `-` quita, `=` fija) y los permisos. `u+x` agrega ejecución al dueño sin tocar lo demás; `go-w` quita la escritura al grupo y a otros; `a-w` se la quita a todos. Lo simbólico es más seguro cuando solo quieres cambiar una cosa y no recuerdas el resto.

Dos precauciones. Con `-R` (recursivo) `chmod` cambia **toda una carpeta con todo lo que hay dentro**: ensáyalo primero sobre un archivo. Y que un script sea ejecutable es solo `chmod +x`; el capítulo de [scripts de Bash](https://aaramirez.github.io/linea-de-comandos/13-scripts-de-bash.html) lo usa.

Hay un segundo comando, `chown` (*change owner*, cambiar el dueño):

```
# macOS y Linux (se muestra; no lo ejecutes en la práctica)
sudo chown usuario:ventas notas.txt
sudo chgrp ventas notas.txt
```

Cambiar el **dueño** de un archivo exige ser `root`: si cualquiera pudiera regalarle sus archivos a otro, podría llenar la cuenta de un compañero con basura. Cambiar solo el **grupo** (`chgrp`) lo puede hacer el dueño, pero únicamente hacia un grupo al que él mismo pertenece. En este curso no cambiarás dueños: lo importante es reconocer los comandos.

En Windows no hay `chmod`: los permisos son otra cosa, que ves en la sección siguiente. Para lo más simple, el atributo de solo lectura, PowerShell tiene su propia propiedad:

```
# Windows
Set-ItemProperty notas.txt IsReadOnly $true
Set-ItemProperty notas.txt IsReadOnly $false
```

### Práctica (en la terminal): Quita el permiso de escritura a un archivo de `oficina/`, intenta cambiarlo y devuélvelo

Trabajas en tu carpeta `oficina`, con `notas.txt`: el archivo queda protegido un momento y vuelve a como estaba. No necesitas permisos especiales.

```
# Windows
Get-ChildItem notas.txt | Format-List Name, Mode
Set-ItemProperty notas.txt IsReadOnly $true
Get-ChildItem notas.txt | Format-List Name, Mode
Add-Content notas.txt "una linea de prueba"
Set-ItemProperty notas.txt IsReadOnly $false
Get-ChildItem notas.txt | Format-List Name, Mode

# macOS y Linux
ls -l notas.txt
chmod a-w notas.txt
echo "una linea de prueba" >> notas.txt
ls -l notas.txt
chmod 644 notas.txt
ls -l notas.txt
```

Como el intento de escribir falla, `notas.txt` no cambia: queda exactamente como estaba. En PowerShell el error se imprime y el siguiente comando corre igual. En macOS y Linux, si el primer `ls -l` mostró otros permisos que `-rw-r--r--`, vuelve a esos con `chmod` en lugar de `644`.

**Qué observar:** el primer intento de escribir falla con un mensaje (`Permission denied` en Bash, `Access to the path … is denied` en PowerShell) y al final el archivo vuelve a quedar como estaba (en Windows, `Mode` pasa de `-a---` a `-ar--`, con la `r` de solo lectura, y regresa a `-a---`; en macOS y Linux, el último `ls -l` vuelve a `-rw-r--r--`). El sistema protegió el archivo **incluso de su dueño**: quitar el permiso de escritura es una forma barata de evitar un accidente. Fíjate también en que no necesitaste ser administrador para ponerlo ni para quitarlo: el dueño manda sobre sus archivos.

> **Laboratorio interactivo: Tres usuarios contra un archivo: cambia los permisos y mira quién puede leerlo, cambiarlo o ejecutarlo**
>
> Tres actores (tú, que eres el dueño; alguien de tu grupo `ventas`, y cualquier otro) intentan leer, cambiar y ejecutar un archivo o una carpeta. Cambia los permisos y mira quién gana cada intento, con el público que el sistema aplica y por qué. Prueba el caso `066` y mira qué le pasa al dueño.
>
> Todo es simulado. Prueba el caso `066`: tú eres el dueño y además perteneces al grupo, pero el sistema solo mira el trío del dueño (`---`) y te niega todo, mientras el grupo y los demás pueden escribir. Con la carpeta, mira que borrar y crear dependen de la `w` de la carpeta y que sin `x` nadie puede entrar.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/08-usuarios-y-permisos.html#08-lab-2

## Las listas de control de acceso de Windows: `Get-Acl` e `icacls`

Windows no usa tres públicos fijos. Cada archivo tiene una **lista de control de acceso** (*ACL*, *Access Control List*): una lista de **entradas** (*ACE*, *Access Control Entry*), y cada una dice «a este usuario o grupo, **permitir** o **negar** estas acciones». Puede haber tantas entradas como haga falta: una para ti, una para Contabilidad, una para el sistema. Es más flexible que `rwx` para tres públicos, y también más difícil de leer.

*Diagrama: **Tres públicos fijos frente a una lista de entradas.** A la izquierda, los permisos de Unix: tres bloques de `rwx`. A la derecha, una ACL de Windows: una lista de entradas, cada una con un usuario o grupo, permitir o negar, y los derechos. Debajo, cómo se lee un renglón de `icacls`: el nombre, los indicadores de herencia entre paréntesis y la sigla de los derechos.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/08-usuarios-y-permisos.html#08-diagrama-4))

Dos formas de verla desde PowerShell, y una tercera clásica:

```
# Windows
Get-Acl notas.txt | Format-List
icacls notas.txt
```

`Get-Acl` devuelve el objeto de seguridad del archivo y `Format-List` lo despliega. Los renglones relevantes son `Owner` (el dueño) y `Access` (las entradas, una por línea). `icacls` es el programa clásico y muestra lo mismo más compacto:

```
notas.txt OFICINA-PC\usuario:(I)(F)
          BUILTIN\Administrators:(I)(F)
          NT AUTHORITY\SYSTEM:(I)(F)
```

Se lee así: «el usuario `usuario` tiene control total, el grupo de administradores también, y el sistema también». Lo que va entre paréntesis son claves:

| Clave | Significa |
|---|---|
| `F` | control total (*Full*) |
| `M` | modificar (*Modify*): leer, escribir y borrar |
| `RX` | leer y ejecutar |
| `R` | solo leer |
| `W` | solo escribir |
| `(I)` | heredado (*Inherited*) de la carpeta que contiene el archivo |
| `(OI)` `(CI)` | en una carpeta: la entrada pasa a los archivos (*Object Inherit*) y a las subcarpetas (*Container Inherit*) |

La **herencia** es lo que hace manejable la lista: no se pone una entrada por archivo, sino que se pone una en la carpeta y todo lo que se crea después la hereda, que es lo que indica `(I)`. Además, una entrada de **negar** gana a una de permitir. En Windows el atributo de solo lectura que cambiaste con `IsReadOnly` es **otra** cosa: una marca del archivo, no una entrada de la ACL. Por eso `icacls` no cambia cuando lo activas, y por eso el sistema te impide escribir de todos modos.

macOS y Linux también pueden tener ACL (el `+` que viste al final de `ls -l`), con `getfacl` y `setfacl` en Linux y con `chmod +a` en macOS; se usan menos. El modelo de `rwx` alcanza para casi todo el trabajo diario.

### Práctica (en la terminal): Mira los permisos de un archivo del sistema que puedes leer pero no cambiar

`hosts` es el archivo donde el sistema guarda nombres de equipos y sus direcciones. Todos pueden leerlo y solo el administrador puede cambiarlo. Solo lo miras.

```
# Windows
Get-Acl C:\Windows\System32\drivers\etc\hosts | Format-List
icacls C:\Windows\System32\drivers\etc\hosts

# macOS y Linux
ls -l /etc/hosts
id
```

**Qué observar:** quién es el dueño y qué puede hacer tu usuario. En macOS y Linux, el dueño es `root` y el archivo suele estar en `-rw-r--r--`: tú eres «otros» y solo lees. En Windows, el dueño es `NT AUTHORITY\SYSTEM`, `BUILTIN\Administrators` tiene control total y `BUILTIN\Users` tiene solo `RX`: tu cuenta normal cae en `Users`. Eso responde a la pregunta del capítulo: no necesitas ser administrador para **leer** el archivo, y no puedes cambiarlo sin elevar.

## `sudo` y «Ejecutar como administrador»: el principio de mínimo privilegio

Si el administrador puede todo, ¿por qué no trabajar siempre como administrador? Porque entonces **todo lo que corra** lo puede todo. Un error de tecleo al borrar (`rm -rf` en el lugar equivocado), un programa descargado con un virus o una página que aprovecha una falla del navegador: todos hacen el daño con la fuerza máxima en vez de con la tuya.

> **Imagínalo así.** La llave maestra del edificio no se lleva colgada todo el día: se guarda en una caja, se saca para abrir **una puerta** y se vuelve a guardar. Si la pierdes, pierdes una puerta; si te la roban de un cuello, pierdes el edificio. A esa idea se le llama **principio de mínimo privilegio** (*principle of least privilege*): cada persona y cada programa tiene los permisos necesarios para su tarea y ninguno más.

En la práctica funciona como un **ascensor de un solo comando**:

*Diagrama: **Elevar solo para un comando.** Trabajas como usuario normal. Cuando un comando necesita más permisos, `sudo` (macOS y Linux) o el aviso de control de cuentas (Windows) te pide confirmar: tu contraseña, o un clic en «Sí». Ese único comando corre con la identidad de administrador, termina, y tu sesión sigue siendo la normal. Por eso conviene anteponer `sudo` a un comando y no abrir una terminal de administrador para toda la tarde.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/08-usuarios-y-permisos.html#08-diagrama-5))

- **`sudo`** (*superuser do*, «hacer como superusuario») ejecuta **un** comando con permisos de `root`. Te pide **tu** contraseña, no la de `root`, y solo funciona si tu usuario figura en su lista de autorizados (el archivo `/etc/sudoers`, que se edita con `visudo`). Recuerda tu autorización por unos minutos y luego vuelve a pedirla. Se usa así: `sudo apt update` en Linux. Es el mecanismo de elevación que más verás en macOS y Linux (existen otros, como `su` y `doas`).
- **«Ejecutar como administrador»** (*Run as administrator*), en Windows: al abrir PowerShell con esa opción, o al aceptar un aviso de **Control de cuentas de usuario** (*UAC*, *User Account Control*, que Windows trae desde Windows Vista, en 2007), el programa corre con el **token** (*access token*, la credencial de la sesión: la lista de quién eres y qué privilegios llevas) completo de administrador y no con el reducido. Windows 11 versión 24H2 y posteriores agregan además un comando `sudo` opcional, que hay que activar en la configuración.

**En este curso no usarás `sudo` ni «Ejecutar como administrador»**: todas las prácticas se hacen con tu usuario normal, dentro de tu carpeta. Cuando veas un tutorial que empieza con `sudo` o pide una terminal de administrador, vale la pena preguntarse qué necesita el comando y si lo puedes hacer sin elevar. Casi siempre, instalar algo **para ti** (en tu carpeta, con `pip install --user` o con `-Scope CurrentUser` en PowerShell) no requiere privilegios, y es la mejor opción.

> **En la práctica.** Cuando alguien intenta conectarse con SSH (que verás en el capítulo de [red](https://aaramirez.github.io/linea-de-comandos/11-la-red-desde-la-terminal.html)) usando una clave privada con permisos demasiado abiertos (por ejemplo `644`), el programa se niega con un mensaje que empieza así: «Permissions 0644 for '…' are too open» (permisos 0644 demasiado abiertos). No es un capricho: una clave que otros usuarios del equipo pueden leer ya no es secreta. La corrección es la de este capítulo, `chmod 600` sobre la clave, y el caso muestra que los permisos no son un detalle administrativo: forman parte de la seguridad de la herramienta.

## La teoría de la protección está en Sistemas operativos

Este capítulo enseñó a **usar** los permisos desde la terminal. Por qué los sistemas operativos se diseñan así (dominios de protección, la matriz de acceso, listas frente a capacidades, `setuid` y el fallo clásico del «delegado confundido») es el tema del capítulo [Seguridad del sistema, en Sistemas operativos](https://aaramirez.github.io/sistemas-operativos/14-seguridad-del-sistema.html). Y cómo aprovecha un atacante un permiso mal puesto o un `sudo` demasiado generoso está en [Privilegios y aislamiento, en Seguridad informática](https://aaramirez.github.io/seguridad-informatica/10-privilegios-y-aislamiento.html). Aquí basta con la regla práctica.

El siguiente capítulo, [procesos y servicios](https://aaramirez.github.io/linea-de-comandos/09-procesos-y-servicios.html), usa lo que acabas de ver: cada proceso corre a nombre de un usuario, y por eso puedes detener los tuyos pero no los de otro.

## Lo que te llevas

Trabaja con el **mínimo privilegio** y eleva solo para el comando que lo necesita. Tu usuario y tus grupos deciden qué puedes hacer: en Unix lo resumen nueve letras (`rwxr-xr-x`, o tres cifras como `755`) y en Windows, una lista de entradas. `whoami` o `id` dicen quién eres, `ls -l` o `icacls` dicen qué puedes, y `chmod` cambia lo tuyo.

## Pruébate

### Pruébate

- **¿Cómo se lee `-rw-r--r--`?**
  Respuesta: Es un archivo normal (`-`); el dueño puede leer y escribir (`rw-`); el grupo solo leer (`r--`); y los otros solo leer (`r--`). En octal, `644`.
- **¿Cuál es el número octal de `rwxr-x---`?**
  Respuesta: 750: el dueño suma 4 + 2 + 1 = 7, el grupo 4 + 1 = 5 y los otros 0.
- **Un archivo está en `---rw-rw-`. Eres su dueño y también perteneces a su grupo. ¿Puedes escribirlo?**
  Respuesta: No. El sistema se queda con el primer público que te corresponde (el dueño), y el dueño no tiene ningún permiso; no pasa al grupo aunque ahí sí podrías.
- **En macOS y Linux, ¿por qué se puede borrar un archivo que está en solo lectura?**
  Respuesta: Porque borrar es quitar su nombre de la carpeta, y eso depende del permiso de escritura de la **carpeta**, no del archivo. (En Windows, el atributo de solo lectura sí frena `Remove-Item` si no se agrega `-Force`.)
- **¿Por qué no conviene trabajar siempre como administrador, aunque sea cómodo?**
  Respuesta: Porque cada programa y cada error heredan esa fuerza: un comando mal escrito o un programa malicioso puede cambiar o borrar todo el sistema. Con el mínimo privilegio, el daño posible se limita a lo que tu usuario puede tocar.

## Para investigar

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. Con la máscara `022`, ¿qué cuenta hace el sistema para que un archivo nuevo salga `644` y una carpeta nueva `755`? ¿Por qué ningún archivo nuevo nace con `x`?
   Pista: busca «umask 022 explicado».
2. ¿Para qué sirve el bit pegajoso (*sticky bit*, la `t` de `drwxrwxrwt`) en una carpeta como `/tmp`?
   Pista: busca «sticky bit /tmp».
3. Una sola persona de otra área necesita leer una carpeta tuya y no quieres cambiar su grupo ni abrirla a todos. ¿Por qué una ACL resuelve eso y `chmod` no?
   Pista: busca «setfacl usuario específico ejemplo».
4. En Windows, ¿qué es un nivel de integridad (*integrity level*) y por qué una sesión elevada tiene «High»?
   Pista: busca «Windows mandatory integrity control».
5. ¿Qué diferencia hay entre `su` y `sudo`?
   Pista: busca «su vs sudo».

## Para saber más

### Para saber más

- [The Linux Command Line, de William Shotts: capítulo «Permissions»](https://linuxcommand.org/tlcl.php) · el mejor libro gratuito de la terminal; el capítulo 9 trata permisos, en inglés
- [Página chmod del manual de Linux](https://man7.org/linux/man-pages/man1/chmod.1.html) · todas las formas de escribir un modo, en inglés
- [icacls, en Microsoft Learn](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/icacls) · cada clave de permiso y de herencia, en inglés
- [Get-Acl, en Microsoft Learn](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.security/get-acl) · la lista de acceso como objeto de PowerShell, en inglés
- [Sudo para Windows, en Microsoft Learn](https://learn.microsoft.com/en-us/windows/advanced-settings/sudo/) · el sudo de Windows 11 24H2 y sus modos, en inglés

---

# Procesos, servicios y recursos

*Cuando el computador se pone lento o un programa deja de responder, el clic derecho sobre la barra de tareas no siempre alcanza. La terminal te deja ver todo lo que corre, quién lo lanzó, cuánta CPU y memoria usa, y detener lo que se desbocó, con un orden de cortesía que importa: primero se pide, después se ordena. Este capítulo enseña a mirar procesos (`ps`, `top`, `Get-Process`), a mandar trabajos al segundo plano, a hablarles con señales (`kill`, `Stop-Process`) y a reconocer los servicios que arrancan solos (`systemctl`, `launchctl`, `Get-Service`). Dos simuladores propios te dejan desbocar un programa y detenerlo sin riesgo.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/linea-de-comandos/09-procesos-y-servicios.html.

El material de Computación está en proceso de curado: puede tener errores.

## Qué corre ahora: `ps`, `top`, `htop` y `Get-Process`

> **Imagínalo así.** Imagina la cocina de un restaurante. Cada **comanda** colgada en la ventanilla es un pedido en marcha: tiene un **número**, dice **quién la pidió**, y ocupa una parte de la mesa de trabajo y del tiempo del cocinero. Un cocinero puede atender muchas comandas a la vez, alternando entre ellas tan rápido que parece que todas avanzan juntas. Si una comanda se atasca y ocupa toda la mesa, el restaurante entero va más lento hasta que alguien la retira. En el computador, cada comanda es un **proceso**.

Un **programa** (*program*) es un archivo en el disco, quieto: el navegador, `python3`, `sleep`. Un **proceso** (*process*) es ese programa **en marcha**: con un número, un dueño, un espacio de memoria y un estado. Puedes tener tres procesos del mismo programa (tres ventanas del navegador, por ejemplo), cada uno con su número.

Cada proceso lleva estos datos, que son los que verás en todas las herramientas del capítulo:

- **PID** (*process ID*, número de proceso): el identificador que el sistema le da al nacer. En este curso, los de los ejemplos empiezan en 1000.
- **PPID** (*parent PID*, número del padre): el proceso que lo creó. La terminal es el **padre** (*parent*) de cada comando que escribes, y ese comando es su **hijo** (*child*).
- **Dueño** (*owner*): el usuario a cuyo nombre corre. Es el usuario del capítulo anterior: por eso tus procesos pueden leer lo que tú lees y nada más. Todo proceso hereda tus permisos, y ahora verás la consecuencia: solo puedes detener los tuyos.
- **Consumo**: cuánta **CPU** (*central processing unit*, el procesador) y cuánta memoria usa.
- **Estado** (*state*): corriendo, durmiendo (esperando algo), detenido o terminado.

*Diagrama: **De programa a proceso, y quién es padre de quién.** A la izquierda, el programa `sleep` en el disco. Cada vez que lo ejecutas, el sistema crea un proceso nuevo con su PID, su dueño y su memoria. A la derecha, el árbol de este ejemplo: la terminal (`bash`, PID 1000) es el padre de `sleep` (1100) y de `ps` (1101). Los números son de ejemplo.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/09-procesos-y-servicios.html#09-diagrama-1))

Cómo el sistema crea el proceso hijo (con `fork` y `exec`) y por qué la terminal es su padre está en [Procesos, en Sistemas operativos](https://aaramirez.github.io/sistemas-operativos/03-procesos.html). Aquí basta con saber que **cada comando es un proceso**, y por eso se puede mirar y detener.

Para ver los procesos:

```
# Windows
Get-Process
Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 Id, ProcessName, CPU, WS

# macOS y Linux
ps
ps aux
top
```

- **`ps`** (*process status*), a secas, muestra solo los procesos **de esta terminal**. Con `aux` muestra todos: `a` los de todos los usuarios, `u` en formato de «usuario» (con dueño y consumo) y `x` también los que no tienen terminal. Una salida de ejemplo:

```
USER       PID  %CPU %MEM     VSZ    RSS TTY   STAT START   TIME COMMAND
usuario   1000   0.0  0.1   10224   5120 pts/0 Ss   08:55   0:00 bash
usuario   1042   0.3  4.8 1812340 392000 ?     Sl   08:57   0:21 navegador
usuario   1100   0.0  0.0    5412    760 pts/0 S    09:00   0:00 sleep 300
usuario   1101   0.0  0.0   10100   3300 pts/0 R+   09:00   0:00 ps aux
```

Se lee: el dueño, el PID, el porcentaje de CPU y de memoria, la memoria que ve el proceso (`VSZ`, virtual) y la que de verdad ocupa en **RAM** (*random access memory*, la memoria de trabajo; `RSS`, en kilobytes), la terminal (`TTY`, de *teletype*, el nombre histórico de la terminal), el estado (`S` durmiendo, `R` corriendo, `T` detenido), la hora de inicio, el tiempo de CPU acumulado y el comando. El signo `?` en `TTY` significa «sin terminal»: un programa gráfico o un servicio. En macOS salen las mismas columnas, con pequeñas diferencias de formato. - **`top`** muestra la misma lista **en vivo**, ordenada por CPU, y se actualiza cada pocos segundos. Se sale con `q`. En la parte de arriba resume el equipo entero, y la figura siguiente lo lee línea por línea. - **`htop`** es un `top` más cómodo, con colores y barras; no viene instalado (en el capítulo [entorno y programas](https://aaramirez.github.io/linea-de-comandos/10-entorno-y-programas.html) verás cómo se instala un programa). Si no lo tienes, `top` basta. - **`Get-Process`** es el equivalente de PowerShell: devuelve **objetos** (¿recuerdas el capítulo [6](https://aaramirez.github.io/linea-de-comandos/06-powershell-y-los-objetos.html)?), con propiedades `Id`, `ProcessName`, `CPU` y `WS`. Por eso se ordena y se recorta por propiedad, sin cortar columnas de texto.

Un detalle que confunde: la `CPU` de `Get-Process` son los **segundos de procesador acumulados** desde que el proceso nació (un navegador abierto toda la mañana tendrá un número grande aunque ahora esté quieto), mientras que `%CPU` en `top` y en `ps` es el uso **de este momento** (en `ps aux`, el promedio desde que arrancó). Y `WS` (*working set*, conjunto de trabajo) es la memoria RAM que el proceso tiene en uso, en bytes.

*Diagrama: **Cómo se lee `top`.** Arriba, cinco líneas de resumen: la hora y la carga promedio (¿cuántos procesos esperaban turno en el último minuto, cinco y quince?), cuántos procesos hay y en qué estado, cómo se reparte el tiempo de la CPU (`us` de usuario, `sy` del sistema, `id` ociosa), y la memoria y la memoria de intercambio. Debajo, una fila por proceso con las columnas que ya conoces de `ps`. Los números son de ejemplo, de la versión de Linux; macOS muestra un resumen distinto con la misma idea.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/09-procesos-y-servicios.html#09-diagrama-2))

## Memoria, CPU y disco desde la terminal

`top` y `Get-Process` responden «¿qué proceso?». Falta la pregunta del equipo entero: **¿cuánto queda?** Hay tres recursos que se agotan, cada uno de forma distinta:

- **CPU**: se agota **en el tiempo**. Si todos los núcleos están ocupados, los procesos esperan turno y todo se siente lento.
- **Memoria** (RAM): se agota **en el espacio**. Cuando se llena, el sistema empieza a usar el disco como memoria de emergencia (la **memoria de intercambio**, *swap*), que es mucho más lenta, o a cerrar procesos a la fuerza.
- **Disco**: se agota **en el espacio**, pero despacio. Cuando se llena, los programas fallan al guardar.

```
# Windows
[Environment]::ProcessorCount
Get-CimInstance Win32_OperatingSystem | Select-Object TotalVisibleMemorySize, FreePhysicalMemory
Get-PSDrive -PSProvider FileSystem

# macOS
sysctl -n hw.ncpu
uptime
vm_stat
df -h

# Linux
nproc
uptime
free -h
df -h
```

- **Núcleos de CPU**: `[Environment]::ProcessorCount` (PowerShell, en cualquier sistema), `nproc` (Linux) o `sysctl -n hw.ncpu` (macOS). Es el número con el que se compara la carga.
- **`uptime`** (macOS y Linux) imprime cuánto lleva encendido el equipo y la **carga promedio** (*load average*): tres números, el promedio de procesos que corrían o esperaban turno durante el último minuto, los últimos cinco y los últimos quince. Regla práctica: con cuatro núcleos, una carga de 4 es «ocupado pero al día» y una de 12 es «todos esperando». Windows no tiene este número.
- **Memoria**: en Linux, `free -h` (`-h` es *human*: con unidades legibles) separa la memoria libre de la **disponible**; la disponible es la que cuenta, porque Linux usa la libre como caché de archivos y la devuelve al instante cuando un programa la pide, así que una «libre» baja no es mala señal. En macOS, `vm_stat` cuenta **páginas** de memoria (de 16 KB en los Mac con Apple Silicon y de 4 KB en los de Intel) y en la primera línea dice el tamaño. En Windows, el comando de la lista devuelve el total y el libre **en kilobytes**.
- **Disco**: `df -h` (*disk free*) lista cada unidad con su tamaño, lo usado y lo libre; `Get-PSDrive` hace lo mismo en PowerShell (en bytes). Para saber **qué carpeta** ocupa el espacio, vuelve a `du` y a `Measure-Object` del capítulo [4](https://aaramirez.github.io/linea-de-comandos/04-ver-y-buscar.html).

Esas cifras se leen siempre en contexto: la memoria al 90 % en un equipo recién abierto, con muchos programas, es normal; la misma cifra creciendo cada minuto sin que abras nada es una **fuga de memoria** (*memory leak*): un programa que pide memoria y nunca la devuelve. El simulador de abajo lo hace visible.

> **Laboratorio interactivo: Monitor simulado: lanza procesos que consumen CPU y memoria, ordénalos y detén el que se desboca**
>
> Un equipo con cuatro núcleos y 8 GB de memoria, con un puñado de procesos tuyos y dos del sistema. Lanza programas de ejemplo (uno que termina solo, uno que se queda en un ciclo y otro con una fuga de memoria), ordena por CPU, por memoria o por PID, y avanza el tiempo con «Paso». Elige uno y detenlo con una señal. Intenta detener uno de `root`: el sistema te lo niega, como en el capítulo anterior.
>
> Todo es simulado: cada «Paso» son 10 segundos del equipo de ejemplo. Lanza `python3 fuga.py` y avanza: su memoria crece sin parar hasta que el sistema se queda sin ella y mata al proceso (en Linux lo hace el *OOM killer*, *Out Of Memory killer*: el mecanismo que mata procesos cuando se acaba la memoria; manda `SIGKILL`). Lanza `bucle.py` y mira la CPU. Elige uno de `root` (`init` o `servicio-red`) y prueba a detenerlo.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/09-procesos-y-servicios.html#09-lab-1

## Primer plano y segundo plano: `&`, `jobs`, `fg`, `bg` y los trabajos de PowerShell

Si lanzas `sleep 300` (esperar cinco minutos), la terminal se queda **ocupada**: no recupera el prompt hasta que el comando termine. Eso es correr en **primer plano** (*foreground*): el comando tiene la atención de la terminal. Hay una segunda opción: dejarlo trabajando **detrás** y seguir escribiendo. Es el **segundo plano** (*background*).

> **Imagínalo así.** Es la sopa en la cocina. Puedes quedarte parado frente a la olla, mirando, hasta que hierva (primer plano), o dejarla a fuego bajo y ponerte a cortar verduras (segundo plano). La sopa avanza igual; lo que cambia es si tú puedes hacer otra cosa mientras tanto.

En Bash y **zsh** (*Z shell*, el intérprete que macOS trae por omisión) se hace con unas pocas teclas y comandos:

```
# macOS y Linux
sleep 300 &
jobs
fg %1
bg %1
```

- **`&`** al final de la línea lanza el comando en segundo plano. El shell responde con el número del **trabajo** (*job*, entre corchetes: `[1]`) y el PID: `[1] 1100`. El número de trabajo es de **esta terminal**; el PID es de todo el sistema.
- **`jobs`** lista los trabajos de esta terminal y su estado: `Running` (corriendo), `Stopped` (detenido).
- **Ctrl+Z** detiene (no mata) el comando que está en primer plano: lo deja congelado y devuelve el prompt. Por detrás envía una señal, `SIGTSTP`.
- **`bg %1`** lo reanuda **en segundo plano**; **`fg %1`** lo trae de vuelta **a primer plano**. `%1` es el trabajo 1.
- **Ctrl+C** interrumpe el de primer plano (ahora verás cómo).

*Diagrama: **Los estados de un trabajo en Bash.** Un comando nace en primer plano (o en segundo plano, si terminas con `&`). Ctrl+Z lo detiene; `bg` lo reanuda en segundo plano; `fg` lo trae de vuelta; Ctrl+C o `kill` lo terminan. Un trabajo en segundo plano que intenta leer del teclado se detiene solo, porque el teclado es del de primer plano. Los trabajos desaparecen con la terminal: si la cierras, el shell les manda `SIGHUP` («colgaron la llamada») y lo habitual es que terminen. Para evitarlo existen `nohup` y `disown`.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/09-procesos-y-servicios.html#09-diagrama-3))

En PowerShell los trabajos son más explícitos, y son **objetos**:

```
# Windows
$trabajo = Start-Job { Start-Sleep 300 }
Get-Job
Receive-Job $trabajo
Stop-Job $trabajo
Remove-Job $trabajo
```

`Start-Job` ejecuta el bloque entre llaves en **otro proceso** (un `pwsh` hijo) y devuelve de inmediato el objeto del trabajo. `Get-Job` lista los trabajos con su estado (`Running`, `Completed`, `Stopped`), `Receive-Job` recoge lo que el trabajo imprimió, `Stop-Job` lo detiene y `Remove-Job` lo borra de la lista. Los trabajos viven solo dentro de la sesión de PowerShell que los creó. En PowerShell 7 también existe la forma corta, `Start-Sleep 300 &`, igual que en Bash; no está en Windows PowerShell 5.1.

Y si lo que quieres es lanzar **un programa independiente** (que siga vivo aunque cierres la terminal), en PowerShell se usa `Start-Process`, que no crea un trabajo sino un proceso independiente; con `-PassThru` devuelve el proceso, con su PID.

## Señales: Ctrl+C, `kill` y `Stop-Process`

Para pedirle algo a un proceso que ya corre no se le habla por la terminal: se le manda una **señal** (*signal*), un aviso corto que el sistema entrega a un proceso en cualquier momento. Cada señal tiene un nombre y un número, y el proceso puede reaccionar con un **manejador** (*handler*): un trozo de su código que atiende ese aviso, por ejemplo cerrar un archivo y salir ordenadamente.

> **Imagínalo así.** Tres formas de despedir a alguien de una oficina. **Tocar la puerta** y decirle «cuando termines lo que haces, guarda y sal»: es la más educada, y la persona decide cómo cerrar. **Decirlo en voz alta**, desde la sala de espera: el mismo aviso, con la misma cortesía. Y **cortar la luz del piso**: nadie guarda nada, y no hay discusión posible. Las señales de terminación son esas tres, en ese orden de cortesía.

| Señal | Número | Cómo se envía | Qué significa |
|---|---|---|---|
| `SIGINT` | 2 | Ctrl+C, o `kill -INT PID` | «interrumpe»: de quien está en primer plano |
| `SIGTERM` | 15 | `kill PID` (es la señal por omisión) | «termina, por favor»: el proceso puede limpiar |
| `SIGKILL` | 9 | `kill -9 PID` | termina **ya**: el sistema lo mata, sin avisarle |
| `SIGHUP` | 1 | al cerrar la terminal | «colgaron»; muchos servicios la usan para releer su configuración |

Hay dos propiedades que importan. **`SIGINT` y `SIGTERM` se pueden atrapar**: el proceso las recibe, decide qué hacer (cerrar archivos, borrar temporales, guardar el estado) y sale por su cuenta. Pero poder atrapar no significa que el programa lo haga: **sin manejador**, la acción por omisión de ambas es terminar al instante, sin limpiar nada, y un programa colgado puede incluso ignorarlas. El segundo simulador de abajo muestra los tres casos. **`SIGKILL` no se puede atrapar ni ignorar**: el sistema retira el proceso sin darle ni un instante, y por eso deja basura: archivos temporales a medio escribir, candados sin soltar, datos sin guardar. (Igual de intocable es `SIGSTOP`, que lo congela; Ctrl+Z manda su hermana atrapable, `SIGTSTP`.)

De ahí sale una regla de oficio: **se empieza por `SIGTERM`, se espera unos segundos y solo si el proceso no responde se usa `SIGKILL`**.

```
# macOS y Linux (cambia 1100 por el PID de tu proceso)
kill 1100
kill -TERM 1100
kill -9 1100
kill -l
pkill sleep
```

- **`kill PID`** envía `SIGTERM`; con `-9` o `-KILL`, `SIGKILL`; con `-l` lista todas las señales. El nombre es engañoso: `kill` manda **cualquier** señal, y matar es solo lo más habitual.
- **`pkill NOMBRE`** envía la señal a todos los procesos de **ese nombre** (de los tuyos). Es cómodo y peligroso: si el nombre es genérico, puede alcanzar más de lo que querías. Mira antes con `pgrep NOMBRE`, que solo lista.
- Solo puedes enviar señales a procesos **tuyos**: `kill 1`, sobre un proceso del sistema, responde «Operation not permitted». Es el capítulo anterior en acción: un proceso tiene dueño, y el sistema no te deja tocar lo ajeno sin elevar.

Cuando un proceso muere por una señal, el shell lo anota con un **código de salida** (*exit code*; capítulo [5](https://aaramirez.github.io/linea-de-comandos/05-tuberias-y-redireccion.html)): **128 más el número de la señal**. Por eso `Ctrl+C` deja un 130 (128 + 2), `kill` un 143 (128 + 15) y `kill -9` un 137 (128 + 9). Lo puedes ver con `echo $?` justo después, o con `wait`, como en la práctica.

*Diagrama: **Las tres formas de detener un proceso.** `SIGINT` (Ctrl+C, número 2, código de salida 130), `SIGTERM` (`kill`, 15, código 143) y `SIGKILL` (`kill -9`, 9, código 137), comparadas: si el proceso las puede atrapar, si puede limpiar antes de salir y cuándo se usa cada una. A la derecha, el orden recomendado: `SIGTERM` primero, esperar, `SIGKILL` solo al final.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/09-procesos-y-servicios.html#09-diagrama-4))

En **Windows** el modelo es otro: no hay señales de Unix. El equivalente más cercano de `SIGKILL` es `Stop-Process`, que termina el proceso **de inmediato**, sin avisarle:

```
# Windows (cambia 1100 por el PID de tu proceso)
Get-Process -Name pwsh
Stop-Process -Id 1100
taskkill /PID 1100
```

`Stop-Process` recibe el `-Id` o el `-Name`. Su equivalente clásico, `taskkill /PID`, pide al programa que se cierre (como pulsar la «X» de su ventana) y con `/F` lo fuerza. Para el Ctrl+C de la terminal, Windows tiene un evento propio, no una señal de Unix, pero el efecto es el mismo en lo práctico: «interrumpe lo que estás haciendo».

### Práctica (en la terminal): Lanza un proceso largo, encuéntralo en la lista, detenlo tú y mira cómo terminó

Vas a lanzar una espera de cinco minutos, buscarla entre los procesos o trabajos, detenerla y comprobar que solo detuviste lo que lanzaste. No toca archivos.

```
# Windows
$trabajo = Start-Job { Start-Sleep 300 }
Get-Job
Get-Process -Name pwsh, powershell -ErrorAction SilentlyContinue | Select-Object Id, ProcessName, StartTime
Stop-Job $trabajo
Get-Job
Remove-Job $trabajo

# macOS y Linux
sleep 300 &
echo $!
jobs
ps
kill $!
wait $!
echo $?
```

En Windows, si usas Windows PowerShell 5.1 y no PowerShell 7, el proceso hijo se llama `powershell` y no `pwsh`: el comando de la tercera línea cubre los dos.

**Qué observar:** en macOS y Linux, `echo $!` imprime el número de proceso (PID) de tu `sleep`; ese mismo número aparece en `ps` y en `jobs` junto al número de trabajo (`[1]`). El último `echo $?` imprime `143`: 128 + 15, la marca de que el proceso murió por `SIGTERM`. En Windows, `Get-Job` mostró `Running` y después `Stopped`, y en la lista de procesos había un `pwsh` más mientras duró el trabajo. En los dos sistemas detuviste **solo lo que lanzaste**: los demás procesos de la lista no los tocaste, y no habrías podido si fueran de otro usuario.

> **Laboratorio interactivo: Señales en acción: envía SIGINT, SIGTERM y SIGKILL a un proceso simulado y mira cuál le deja limpiar antes de salir**
>
> Un proceso de ejemplo, `reporte.py`, trabaja con un archivo temporal que borra al terminar. Elige cómo está escrito (sin manejadores, con manejador de `SIGTERM` o colgado que ignora las señales), envíale una señal y mira el estado del proceso, el archivo temporal que queda, el código de salida y lo que escribe el proceso al despedirse.
>
> Todo es simulado. `reporte.py` corre en **primer plano**: Ctrl+C se lo manda la terminal donde corre, y las demás señales (`kill`) se envían desde otra terminal. El proceso va procesando 48 filas, de 6 en 6 por «Paso», con un archivo temporal abierto; si llega al final solo, escribe `reporte.csv`, borra el temporal y sale con código 0. Cambia cómo está escrito y mira, para la misma señal, quién deja el archivo temporal huérfano. Prueba también `SIGSTOP` seguido de `SIGTERM`: la señal queda pendiente hasta que lo reanudes.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/09-procesos-y-servicios.html#09-lab-2

> **En la práctica.** El administrador de servicios de Linux, `systemd`, aplica este mismo orden de cortesía al detener un servicio: primero envía `SIGTERM` y espera hasta 90 segundos (el valor por omisión del tiempo de parada); si el servicio no salió, le manda `SIGKILL`. Es la razón por la que a veces un apagado se queda «esperando a que un servicio termine»: un programa que no atiende `SIGTERM` obliga al sistema a esperar el plazo completo antes de forzarlo. Un servicio bien escrito atiende la señal, cierra lo que tiene abierto y sale en un segundo.

## Servicios que arrancan solos: `systemctl`, `launchctl` y `Get-Service`

Cuando enciendes el computador, no abres tú el programa que administra el Wi-Fi, ni el que sincroniza la hora, ni el que imprime. Ya están corriendo. Son **servicios** (*services*): procesos de segundo plano que **arrancan con el sistema** y esperan pedidos. En el mundo de Unix se les llama también **demonios** (*daemons*; el nombre viene de los espíritus que trabajan sin que nadie los vea, no tiene que ver con el diablo).

> **Imagínalo así.** Son los **servicios del edificio**: el ascensor, el aire acondicionado, la portería. Nadie los enciende cada mañana; están encendidos cuando llegas, y cuando fallan todos lo notan. Y los maneja alguien que no es ningún inquilino: el **administrador del edificio**. En un computador, ese administrador es un programa especial que arranca primero y lanza todos los demás.

Cada sistema tiene el suyo, con otro nombre y otros comandos:

|  | Linux | macOS | Windows |
|---|---|---|---|
| El administrador de servicios | `systemd` | `launchd` | el Administrador de control de servicios (*Service Control Manager*) |
| Su comando | `systemctl` | `launchctl` | `Get-Service` y `Start-Service`, `Stop-Service` |
| Dónde se define cada servicio | archivos `.service` en `/etc/systemd/system` y `/usr/lib/systemd/system` | archivos `.plist` en `/Library/LaunchDaemons` y en las carpetas `LaunchAgents` | el registro, bajo `HKLM\SYSTEM\CurrentControlSet\Services` |

*Diagrama: **Quién arranca los servicios en cada sistema.** En Linux, `systemd` es el primer proceso (PID 1) y lanza los servicios descritos en archivos `.service`. En macOS, `launchd` es el PID 1 y lee archivos `.plist`: los *daemons* son del sistema y los *agents*, de cada usuario. En Windows, el Administrador de control de servicios lanza los servicios definidos en el registro, y cada uno tiene un tipo de inicio: automático, manual o deshabilitado. Debajo, el comando para listar y para ver uno solo.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/09-procesos-y-servicios.html#09-diagrama-5))

Para **mirar** (sin cambiar nada):

```
# Windows
Get-Service | Where-Object Status -eq Running
Get-Service | Group-Object Status

# macOS (cambia la etiqueta por una de la lista)
launchctl list
launchctl print system/com.ejemplo.servicio

# Linux
systemctl list-units --type=service --state=running
systemctl status systemd-journald
```

- **Linux:** `systemctl list-units --type=service --state=running` lista los servicios que corren ahora, uno por línea. `systemctl status NOMBRE` muestra el estado de uno: si está activo, desde cuándo, su PID y las últimas líneas de su registro.
- **macOS:** `launchctl list` imprime tres columnas: el PID (un guion si el servicio está cargado pero ahora no corre), el último código de salida y la etiqueta del servicio. Para ver **uno solo** con todo su detalle, `launchctl print system/ETIQUETA` (para un servicio del sistema).
- **Windows:** `Get-Service` devuelve objetos con `Status` (`Running`, `Stopped`), `Name` y `DisplayName`, y también `StartType`: `Automatic` (arranca con el sistema), `Manual` (lo arranca otro) o `Disabled`. Como son objetos, ya sabes filtrarlos y agruparlos.

Para **cambiar** (en este curso solo se muestra: requiere privilegios de administrador, y detener un servicio equivocado puede dejar el equipo sin red o sin sesión):

```
# Windows, en una ventana de administrador (se muestra; no lo ejecutes en la práctica)
Restart-Service Spooler
Set-Service Spooler -StartupType Disabled

# macOS (se muestra; no lo ejecutes en la práctica)
sudo launchctl kickstart -k system/com.ejemplo.servicio

# Linux (se muestra; no lo ejecutes en la práctica)
sudo systemctl restart ssh
sudo systemctl enable ssh
```

Dos verbos de `systemctl` conviene distinguirlos, porque parecen sinónimos: `start` y `stop` actúan **ahora**; `enable` y `disable` deciden si **arranca con el sistema**. Un servicio puede estar corriendo pero no habilitado (se acabará al reiniciar), o habilitado pero detenido.

### Práctica (en la terminal): Lista los servicios en ejecución de tu equipo y cuéntalos

Solo lectura: no detienes ni cambias nada. Los servicios que veas dependen de tu sistema.

```
# Windows
Get-Service | Where-Object Status -eq Running
(Get-Service | Where-Object Status -eq Running).Count

# macOS
launchctl list
launchctl list | wc -l

# Linux
systemctl list-units --type=service --state=running
systemctl list-units --type=service --state=running --no-legend --no-pager | wc -l
```

**Qué observar:** cuántos servicios corren sin que los hayas abierto: en un Windows de uso normal suelen ser del orden de cien o más, y en un Linux o macOS de escritorio, de varias decenas. Fíjate también en los nombres: audio, red, hora, impresión, actualizaciones, servicios de programas que instalaste. En macOS, la primera columna con un guion es un servicio cargado que ahora no corre; los que tienen número ya tienen su PID. Son los procesos de `TTY ?` que viste con `ps aux`: cada uno tiene su PID, su dueño y su consumo, y se ven en `top` o `Get-Process` como cualquier otro.

## Procesos, hilos y planificación por dentro están en Sistemas operativos

Este capítulo trató a los procesos **desde afuera**: qué se ve, qué se manda, qué se detiene. Cómo los crea el sistema (`fork` y `exec`), cómo cada uno tiene varios **hilos** (*threads*), cómo decide el **planificador** (*scheduler*) a quién le toca la CPU en cada instante y por qué un proceso puede quedarse esperando están en [Procesos](https://aaramirez.github.io/sistemas-operativos/03-procesos.html) y [Planificación](https://aaramirez.github.io/sistemas-operativos/05-planificacion.html), en Sistemas operativos; las señales son un tipo de llamada al sistema, y se explican en [Llamadas al sistema](https://aaramirez.github.io/sistemas-operativos/02-llamadas-al-sistema.html). Aquí basta con el modelo práctico: cada programa en marcha es un proceso con número, dueño y consumo, y se le habla con señales.

El siguiente capítulo, [entorno y programas](https://aaramirez.github.io/linea-de-comandos/10-entorno-y-programas.html), sigue con el sistema por dentro: las variables que heredan los procesos hijos y la forma en que el shell encuentra cada programa.

## Lo que te llevas

Todo programa en marcha es un **proceso** con número, dueño y consumo, y se le habla con **señales**: primero `SIGTERM` (pedir), solo al final `SIGKILL` (ordenar). `ps`, `top` y `Get-Process` dicen qué corre; `&`, `jobs` y `Start-Job` mandan trabajos al fondo; y los servicios son los procesos que el sistema lanza por ti al arrancar.

## Pruébate

### Pruébate

- **¿Qué diferencia hay entre un programa y un proceso?**
  Respuesta: El programa es el archivo en el disco; el proceso es ese programa en marcha, con su PID, su dueño, su memoria y su estado. De un mismo programa puede haber varios procesos.
- **Lanzaste `sleep 300 &` y la terminal respondió `[1] 1100`. ¿Qué es cada número?**
  Respuesta: `[1]` es el número de trabajo, válido solo en esa terminal (sirve con `fg %1`); `1100` es el PID, el número de proceso en todo el sistema (sirve con `kill 1100`).
- **¿Por qué se prueba `kill` (SIGTERM) antes que `kill -9` (SIGKILL)?**
  Respuesta: Porque SIGTERM se puede atrapar: un proceso con manejador cierra archivos, borra temporales y sale ordenado. SIGKILL lo retira el sistema sin avisarle y puede dejar basura o datos sin guardar, así que va solo al final.
- **Un proceso terminó con el código 137. ¿Cómo murió?**
  Respuesta: 137 es 128 + 9: lo mató SIGKILL (`kill -9`, o el sistema por falta de memoria).
- **¿Por qué `kill 1` te responde «Operation not permitted»?**
  Respuesta: Porque el proceso 1 pertenece al sistema (a `root`) y solo puedes enviar señales a tus propios procesos, salvo que eleves privilegios.

## Para investigar

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es un proceso zombi (*zombie*) y por qué no se puede matar con `kill -9`?
   Pista: busca «zombie process wait parent».
2. ¿Qué es el valor `nice` de un proceso y para qué sirven `nice` y `renice`?
   Pista: busca «nice renice prioridad proceso».
3. ¿Qué hace el OOM (*Out Of Memory*, «sin memoria») *killer* de Linux y cómo elige a quién matar?
   Pista: busca «Linux OOM killer oom_score».
4. ¿Qué diferencia hay entre `nohup`, `disown` y `tmux` para que un trabajo sobreviva al cierre de la terminal?
   Pista: busca «nohup vs disown vs tmux».
5. ¿Qué es `/proc` en Linux y por qué `ps` y `top` lo leen?
   Pista: busca «Linux /proc filesystem ps».

## Para saber más

### Para saber más

- [The Linux Command Line, de William Shotts: capítulos sobre procesos y señales](https://linuxcommand.org/tlcl.php) · el libro gratuito de la terminal, en inglés
- [Página signal(7) del manual de Linux](https://man7.org/linux/man-pages/man7/signal.7.html) · la lista completa de señales y su significado, en inglés
- [Página top(1) del manual de Linux](https://man7.org/linux/man-pages/man1/top.1.html) · cada campo del resumen y cada tecla, en inglés
- [about_Jobs, en Microsoft Learn](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_jobs) · los trabajos de PowerShell a fondo, en inglés
- [systemctl(1), en la documentación de systemd](https://www.freedesktop.org/software/systemd/man/latest/systemctl.html) · todos los verbos del administrador de servicios de Linux, en inglés
- [Introducción a launchd, en la documentación de Apple](https://developer.apple.com/library/archive/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/Introduction.html) · cómo arranca macOS sus servicios, en inglés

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

---

# La red desde la terminal

*Cuando «no hay internet», casi nunca hay una sola causa: puede faltarte una dirección, puede cortarse el camino, puede fallar la traducción de un nombre o puede estar caído el servicio al otro lado. La terminal separa esas causas con cuatro preguntas hechas en orden y un comando para cada una. En este capítulo las haces tú contra `example.com`, ves en un simulador cómo un paquete salta de enrutador en enrutador y qué mide cada línea de `traceroute`, desarmas una petición `curl -v` en sus capas (nombre, conexión, cifrado y página) y entras a otra máquina por SSH, en un reto público hecho para practicar.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/linea-de-comandos/11-la-red-desde-la-terminal.html.

El material de Computación está en proceso de curado: puede tener errores.

## Mi dirección y mi puerta de enlace: `ip a`, `ifconfig`, `ipconfig` y `Get-NetIPAddress`

Un equipo que «no tiene internet» puede estar fallando en cuatro lugares distintos, y el error más común es saltarse el orden. Por eso todo el capítulo sigue una sola secuencia de preguntas, de lo más cercano a lo más lejano: **¿tengo dirección?, ¿llego?, ¿resuelve el nombre?, ¿responde el servicio?** Cada una tiene su comando y su sección.

*Diagrama: **El diagnóstico de red en cuatro preguntas.** Se pregunta en orden y se para en la primera que falla. 1) ¿Tengo dirección? (`ip a`, `ipconfig`, `Get-NetIPAddress`): si no, el problema es local, del Wi-Fi o del cable. 2) ¿Llego? (`ping` a la puerta de enlace y después a un destino, `traceroute`): si responde la puerta de enlace pero no el destino, el corte está en el camino. 3) ¿Resuelve el nombre? (`dig`, `nslookup`, `Resolve-DnsName`): si el `ping` a la dirección funciona pero al nombre no, falla el **DNS** (*Domain Name System*, el sistema que traduce nombres en direcciones). 4) ¿Responde el servicio? (`curl -v`, `Test-NetConnection -Port`): si todo lo anterior va bien, el fallo está en el programa del otro lado.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/11-la-red-desde-la-terminal.html#11-diagrama-1))

> **Imagínalo así.** Tu computador en una red es como una casa en una calle. Tiene una **dirección** (para que le puedan escribir), y una **puerta** por donde sale todo lo que no es para la propia casa: el correo que va a otra calle pasa siempre por esa puerta hacia la oficina de correos. Si no tienes dirección, nadie puede contestarte. Si la dirección está bien pero la puerta no abre, solo hablas con tus vecinos.

La **dirección IP** (*IP address*, *Internet Protocol*, protocolo de internet) es el número que identifica a tu equipo en una red, como `192.168.1.23` (una dirección **IPv4**, *Internet Protocol version 4*: cuatro números; la versión 6, **IPv6**, usa direcciones más largas escritas en hexadecimal, como `2001:db8::1`). Viene acompañada de un **prefijo** (*prefix length*), que dice cuántos bits de la dirección identifican a la red: `/24` significa que los tres primeros números (`192.168.1`) son la «calle» y el último (`.23`) es la «casa»; todos los equipos de la misma calle se hablan directamente. Para hablar con cualquier otra calle, el equipo manda todo a la **puerta de enlace predeterminada** (*default gateway*), que casi siempre es el router de tu casa u oficina, por ejemplo `192.168.1.1`. Y cada conexión (el Wi-Fi, el cable, la conexión interna del propio equipo) es una **interfaz de red** (*network interface*) con su propia dirección.

Los rangos `192.168.x.x`, `10.x.x.x` y `172.16.x.x` a `172.31.x.x` son **direcciones privadas**: sirven dentro de la casa u oficina y nunca viajan tal cual por internet. Tu router las traduce a una dirección que sí vale afuera, y en algunos operadores esa traducción ocurre dos veces (el rango `100.64.0.0/10` es el de ese segundo paso, llamado **CGNAT**, *carrier-grade NAT*, traducción de direcciones a escala de operador). Por eso la dirección que ves aquí **no es la que ve el sitio al que te conectas**. Cómo se reparten y se traducen las direcciones es el tema de [Redes de computadoras, capítulo 4](https://aaramirez.github.io/redes-de-computadoras/04-ip-y-direccionamiento.html).

Cada sistema tiene su comando, y cada uno imprime mucho más de lo que necesitas:

```
# Windows (PowerShell)
ipconfig
Get-NetIPAddress -AddressFamily IPv4
Get-NetRoute -DestinationPrefix 0.0.0.0/0

# macOS
ifconfig
ipconfig getifaddr en0
route -n get default

# Linux
ip address
ip -brief address
ip route
```

`ipconfig` (Windows) y `ifconfig` (macOS) son los clásicos y muestran todo en una pantalla. `Get-NetIPAddress` devuelve **objetos**, así que se filtra y se elige como en el [capítulo 6](https://aaramirez.github.io/linea-de-comandos/06-powershell-y-los-objetos.html). En Linux, `ip` (del paquete `iproute2`) reemplazó a `ifconfig`, que sigue existiendo en el paquete `net-tools` pero ya no viene instalado en muchas distribuciones; `ip a` es la forma corta de `ip address`. La puerta de enlace es la entrada `default` de la **tabla de rutas** (*routing table*): `Get-NetRoute` y `ip route` la muestran, y `route -n get default` en macOS. En un equipo de ejemplo, `ip -brief address` responde:

```
lo        UNKNOWN   127.0.0.1/8
wlan0     UP        192.168.1.23/24
```

y `ip route`:

```
default via 192.168.1.1 dev wlan0
192.168.1.0/24 dev wlan0 proto kernel scope link src 192.168.1.23
```

Dos interfaces: `lo`, la **interfaz de bucle local** (*loopback*, la dirección `127.0.0.1`, que siempre significa «yo mismo» y a la que también se llama `localhost`) y `wlan0`, el Wi-Fi, con `192.168.1.23/24`. La ruta `default via 192.168.1.1` dice que lo que no es de la red `192.168.1.0/24` sale por la puerta `192.168.1.1`. Los nombres de las interfaces cambian (en Linux `eth0`, `enp3s0` o `wlp2s0`; en macOS, `en0` suele ser el Wi-Fi de un portátil; en Windows, «Wi-Fi» o «Ethernet»), así que se leen, no se memorizan. Las direcciones de estos ejemplos, igual que las del resto del capítulo, son inventadas para enseñar.

Si esta primera pregunta falla (no hay interfaz activa, o la dirección empieza por `169.254`, que es lo que se asigna a sí mismo un equipo cuando no encontró quien le diera una), el problema es local: el Wi-Fi, el cable o el servicio que reparte direcciones. Ningún comando más lejano va a servir hasta que esto se arregle.

## ¿Hay conexión?: `ping` y `Test-NetConnection`

La forma más rápida de saber si algo responde al otro lado es **golpear la puerta y esperar**. Eso hace `ping`: envía a un destino un mensaje corto, **ICMP** (*Internet Control Message Protocol*, protocolo de mensajes de control de internet; el tipo «echo request», definido en el documento **RFC** (*Request for Comments*, la serie de normas de internet) 792) y espera el «echo reply» de vuelta. De ese ir y volver saca dos datos: si hubo respuesta y cuánto tardó, el **tiempo de ida y vuelta** (*round-trip time*, RTT).

```
# Windows (PowerShell)
ping -n 4 localhost
ping -n 4 example.com

# macOS y Linux
ping -c 4 localhost
ping -c 4 example.com
```

La diferencia entre sistemas es de las que más tropiezan: en Windows `ping` envía **cuatro** mensajes y se detiene (con `-t` sigue hasta Ctrl+C, y `-n 4` fija el número), y en macOS y Linux sigue **sin parar** hasta que lo interrumpes con Ctrl+C, y se limita con `-c 4`. Una respuesta de ejemplo (de un destino a 20 ms, con los datos de la red de juguete de este capítulo) se ve así:

```
64 bytes from 203.0.113.10: icmp_seq=1 ttl=57 time=20.1 ms
64 bytes from 203.0.113.10: icmp_seq=2 ttl=57 time=20.0 ms
4 packets transmitted, 4 received, 0% packet loss
```

Se leen tres cosas. El **tiempo** (`time=20.1 ms`): cuanto más lejos, más; es de las pocas medidas de la red que puedes comparar contigo mismo en dos momentos. La **pérdida** (`0% packet loss`): cualquier valor distinto de cero en una conexión sana es una pista. Y el **TTL** (*Time To Live*, tiempo de vida): un contador que cada enrutador del camino resta en uno; la respuesta sale con un valor inicial (64 en el ejemplo) y llega con el que le sobró (57), de modo que `64 - 57 = 7` enrutadores atravesó. La siguiente sección explica por qué ese contador es lo que hace posible `traceroute`.

Lo que **no** responde un `ping` también cuenta, pero hay que leerlo con cuidado. Un tiempo de espera agotado puede significar un destino caído o un camino cortado, y puede significar solo que un cortafuegos del destino (*firewall*) descarta los mensajes ICMP aunque el servicio funcione perfectamente: muchos servidores lo hacen a propósito. Que `ping` funcione, en cambio, prueba que hay camino y que alguien contesta, pero no prueba que el servicio que te interesa funcione.

Para eso existe la pregunta más precisa: **¿responde ese servicio en esa puerta?** En Windows, `Test-NetConnection example.com -Port 443` intenta una conexión **TCP** (*Transmission Control Protocol*, protocolo de control de transmisión) real al **puerto** (*port*, el número que indica qué servicio de la máquina atiende la conexión) 443, el de las páginas seguras, y responde `TcpTestSucceeded : True` o `False`. Existe solo en Windows; en macOS y Linux esa pregunta se contesta con `curl`, que verás en la sección de las páginas. Hay un orden útil para el diagnóstico: primero `ping localhost` (si falla, el problema es de tu propio equipo), después `ping` a tu puerta de enlace (si falla, el problema es la red de tu casa), después `ping` a un destino lejano y, solo entonces, sospechar del otro lado.

### Práctica (en la terminal): Mira tu dirección, tu puerta de enlace y comprueba si hay conexión

Solo lees datos de tu equipo y mandas cuatro mensajes `ping` a tu propio equipo y a `example.com`, un dominio que existe justamente para ejemplos y pruebas. Nada cambia en tu configuración.

```
# Windows (PowerShell)
Get-NetIPAddress -AddressFamily IPv4 | Select-Object InterfaceAlias, IPAddress, PrefixLength
Get-NetRoute -DestinationPrefix 0.0.0.0/0 | Select-Object InterfaceAlias, NextHop
ping -n 4 localhost
ping -n 4 example.com
Test-NetConnection example.com -Port 443

# macOS
ifconfig | grep "inet "
route -n get default | grep gateway
ping -c 4 localhost
ping -c 4 example.com

# Linux
ip -brief address
ip route show default
ping -c 4 localhost
ping -c 4 example.com
```

**Qué observar:** la dirección de tu equipo empieza casi seguro por `192.168`, `10` o `172.16`: es privada, y la puerta de enlace está en la **misma red** (comparte los primeros números). `localhost` responde en menos de un milisegundo porque nunca sale de tu equipo; `example.com` tarda decenas de milisegundos porque sí lo hace. Si hubo pérdida o no respondió, anota qué pregunta falló antes de seguir: `Test-NetConnection` (en Windows) debe decir `TcpTestSucceeded : True` aunque `ping` no responda, porque son dos pruebas distintas.

## Por dónde pasan los paquetes: `traceroute`, `tracert` y `pathping`

`ping` dice si llegas y cuánto tardas; **no dice por dónde pasa el camino**. Cuando algo es lento o se corta, interesa saber **en qué punto**. `traceroute` (macOS y Linux), `tracert` (Windows) y `pathping` (Windows, con estadísticas) lo averiguan con un truco ingenioso que usa el contador TTL de la sección anterior.

> **Imagínalo así.** Imagina que mandas una carta a otra ciudad con un sello que dice «caduca tras 1 oficina». La primera oficina de correos le resta uno, ve que llegó a cero y te la devuelve con una nota: «se venció aquí, soy la oficina de tal calle». Ahora mandas otra carta con «caduca tras 2». Llega a la segunda oficina, que la devuelve con su nota. Repites con 3, 4, 5…, y al final tienes la lista de todas las oficinas por las que pasa tu correspondencia, en orden, y cuánto tardó cada nota en volver.

Eso es exactamente `traceroute`. Envía sondas con TTL 1, después 2, después 3, y así hasta llegar al destino. Cada **enrutador** (*router*, el equipo que reenvía paquetes de una red a la siguiente) resta uno al TTL; cuando le llega una sonda con TTL en 1, la descarta y devuelve un mensaje ICMP «tiempo excedido» (*time exceeded*) con su propia dirección. Así cada respuesta delata a un enrutador del camino. Al destino la sonda llega con TTL de sobra y recibe su respuesta normal.

*Diagrama: **Cómo `traceroute` descubre el camino.** Tu equipo envía sondas con TTL creciente. Con TTL 1, el primer enrutador (`192.168.1.1`) descarta la sonda y responde «tiempo excedido». Con TTL 2 llega al segundo y lo mismo ocurre, y así sucesivamente. Cuando el TTL es suficiente, la sonda alcanza el destino, que responde y termina la traza. El tiempo de cada respuesta es lo que se imprime en cada línea.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/11-la-red-desde-la-terminal.html#11-diagrama-2))

Se invoca así. `-n` en `traceroute` y `-d` en `tracert` evitan resolver el nombre de cada enrutador, lo que acelera la traza:

```
# Windows (PowerShell)
tracert -d example.com
pathping -q 10 -p 100 example.com
Test-NetConnection example.com -TraceRoute

# macOS
traceroute -n example.com

# Linux
traceroute -n example.com
tracepath example.com
```

`traceroute` puede no venir instalado en una distribución mínima de Linux (en Debian y Ubuntu es el paquete `traceroute`); `tracepath`, que usa un truco parecido, suele estar. `pathping` combina una traza con un informe de pérdida y tiempo por salto; por omisión mide cada salto durante unos 25 segundos, así que tarda varios minutos (`-q 10 -p 100` lo acorta a costa de precisión): úsalo cuando `tracert` no basta. Ten en cuenta que `tracert` y `traceroute` no mandan lo mismo: en Windows `tracert` envía mensajes ICMP, y `traceroute` en Linux y macOS usa por omisión paquetes **UDP** (*User Datagram Protocol*, protocolo de datagramas de usuario); a los cortafuegos, por eso, no los trata igual.

Una traza de ejemplo, con las direcciones de la red de juguete de este capítulo (una casa, un operador **FTTH** (*fiber to the home*, fibra hasta el hogar) de la región, su troncal y un centro de datos a unos 1.000 km), se ve así. Los tiempos reales de `traceroute` traen más decimales:

```
traceroute to 203.0.113.10 (203.0.113.10), 30 hops max, 60 byte packets
 1  192.168.1.1    1.5 ms   1.4 ms   1.7 ms
 2  100.64.0.1     4.8 ms   4.7 ms   5.0 ms
 3  10.255.0.8     5.4 ms   5.3 ms   5.6 ms
 4  10.255.0.2     5.9 ms   5.8 ms   6.1 ms
 5  10.255.0.1     6.4 ms   6.3 ms   6.6 ms
 6  192.0.2.20     7.1 ms   7.0 ms   7.3 ms
 7  203.0.113.1   18.2 ms  18.1 ms  18.4 ms
 8  203.0.113.10  20.0 ms  19.9 ms  20.2 ms
```

Cada línea es un salto (*hop*): el número, la dirección del enrutador que respondió y **tres** tiempos, uno por cada sonda que se envió con ese TTL. Se leen así:

- **Los tiempos crecen** porque cada salto está más lejos. Lo que importa son los **saltos grandes entre dos líneas seguidas**: del 6 al 7, la traza sube de 7,1 a 18,2 ms, once milisegundos de diferencia. En fibra, la luz recorre unos 200.000 km por segundo, de modo que 1.000 km cuestan unos 5 ms de ida y 5 de vuelta: ese salto es el enlace largo hasta el centro de datos. Un salto grande es donde hay que mirar: aquí tiene explicación (la distancia); si no la tuviera, ahí estaría la pista.
- **`* * *`** significa que esa sonda no recibió respuesta. Muchos enrutadores no contestan este tipo de mensajes (o los atienden con baja prioridad), así que un `*` aislado **no** es una avería. La traza que se queda en `*` desde cierto salto hasta el final sí es una pista (o un cortafuegos).
- **Un tiempo alto en un salto intermedio que no se mantiene en los siguientes no es un problema:** el enrutador tarda en contestar a la traza, pero reenvía sin problema el tráfico real.
- **El camino de ida no es necesariamente el de vuelta**, y puede cambiar de una vez a otra; una traza es una fotografía, no un contrato.

> **Laboratorio interactivo: Traza animada: mira cómo un paquete salta de enrutador en enrutador y qué mide cada línea de `traceroute`**
>
> Pulsa «Paso» y mira cómo sale una sonda con TTL 1, llega al primer enrutador y regresa con «tiempo excedido»; cada paso aumenta el TTL en uno y añade una línea a la traza de la derecha. Mueve el control del TTL para lanzar una sonda a mano y ver en qué enrutador se acaba. La figura resalta el salto con mayor aumento de tiempo (de 7,1 a 18,2 ms, el enlace de 1.000 km hasta el centro de datos). Con «Un enrutador no responde» eliges uno que calle: su línea aparece con `* * *`, pero la traza sigue y llega al destino. Alterna «Mostrar nombres» para ver cómo cambia la salida cuando no usas `-n`.
>
> Es la red de juguete del capítulo (una casa, un operador FTTH de la región, su troncal y un centro de datos a unos 1.000 km); no hay red real ni se envía nada. Los tiempos del primer envío de cada salto son 1,5 · 4,8 · 5,4 · 5,9 · 6,4 · 7,1 · 18,2 · 20,0 ms; las otras dos sondas de cada línea varían unas décimas, como en una traza real. Los nombres de la opción «Mostrar nombres» también son de ejemplo (el dominio `.example` no existe en internet).
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/11-la-red-desde-la-terminal.html#11-lab-1

## Preguntar al DNS: `nslookup`, `dig` y `Resolve-DnsName`

Las personas usan nombres (`example.com`) y las redes usan direcciones (`203.0.113.10`). El **DNS** (*Domain Name System*, sistema de nombres de dominio) es la guía telefónica que los traduce, y su pregunta se hace antes que cualquier otra en una conexión: sin dirección no hay a quién mandar nada. Cómo funciona por dentro, con servidores raíz, autoritativos y cachés, es el tema de [Redes de computadoras, capítulo 11](https://aaramirez.github.io/redes-de-computadoras/11-dns-a-fondo.html); aquí solo importa cómo preguntarle y cómo leer lo que responde.

Tu equipo no habla con el DNS del mundo: le pregunta a un **resolvedor** (*resolver*), que suele ser el router de tu casa o un servidor de tu operador, y ese hace el trabajo y se queda con la respuesta un tiempo para la próxima (la **caché**). Cada respuesta es un **registro** (*record*) con un tipo y un tiempo de vida (otro TTL, ahora en segundos, que no tiene que ver con el del `ping`: dice cuánto tiempo puede guardarse la respuesta). Los tipos que más se ven: **A** (nombre → dirección IPv4), **AAAA** (nombre → dirección IPv6), **MX** (qué servidor recibe el correo de un dominio), **NS** (quién responde por un dominio), **TXT** (texto libre, usado para verificaciones) y **CNAME** (un nombre que es alias de otro).

```
# Windows (PowerShell)
Resolve-DnsName example.com
Resolve-DnsName example.com -Type MX
nslookup example.com

# macOS y Linux
dig example.com
dig +short example.com
dig example.com MX
nslookup example.com
```

`nslookup` existe en los tres sistemas, es el más antiguo y siempre estará a mano. `dig` (macOS lo trae; en Linux es el paquete `dnsutils` en Debian y Ubuntu y `bind-utils` en Fedora) imprime la respuesta completa, con una sección de **respuesta** y datos como el servidor que contestó y el tiempo. `Resolve-DnsName` es la versión de PowerShell en Windows y devuelve objetos. Con los nombres de este capítulo, que no existen en el DNS real (`.example` es un dominio reservado para eso), `dig chat.redes.example` daría algo así:

```
;; ANSWER SECTION:
chat.redes.example.   300   IN   A   203.0.113.10

;; Query time: 6 msec
;; SERVER: 198.51.100.53#53(198.51.100.53)
```

El nombre `chat.redes.example` tiene un registro **A** que apunta a `203.0.113.10`, la respuesta se puede guardar 300 segundos, y contestó el resolvedor `198.51.100.53` en 6 ms. Con `example.com` verás algo parecido, y podrás notar que hoy responde con **varias** direcciones (los grandes sitios reparten la carga entre varias) y que su registro MX es un solo punto, `.`: es la forma estándar de decir «este dominio no recibe correo» ([RFC 7505](https://www.rfc-editor.org/rfc/rfc7505)).

Tres fallos distintos, tres mensajes distintos: `NXDOMAIN` (*non-existent domain*) o «DNS name does not exist» es que el nombre no existe, casi siempre un error de escritura; `SERVFAIL` es que el servidor de nombres tuvo un problema al resolverlo; y un **tiempo de espera agotado** (*timeout*) sin respuesta suele ser que no llegas a tu resolvedor. Y una pista que aclara muchos misterios: `ping` y `curl` usan el **mismo traductor que usa el sistema** (que también lee el archivo `hosts`, visto en el [capítulo 8](https://aaramirez.github.io/linea-de-comandos/08-usuarios-y-permisos.html), y la caché local), pero `dig` y `nslookup` **preguntan al DNS directamente**. Si un nombre resuelve con `dig` y no con `ping`, sospecha de ese archivo.

*Diagrama: **Cómo se resuelve un nombre, en tres pasos.** Tu equipo le pregunta «¿cuál es la dirección de `chat.redes.example`?» a su resolvedor (`198.51.100.53`). Si el resolvedor no la tiene guardada, la pide a los servidores que son autoridad para ese dominio (`ns1.redes.example`, `203.0.113.53`) y responde con ella, que guarda 300 segundos. Tu equipo recibe `203.0.113.10` y recién entonces puede abrir la conexión.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/11-la-red-desde-la-terminal.html#11-diagrama-3))

## Pedir una página sin navegador: `curl` e `Invoke-WebRequest`

Un navegador hace por ti muchas cosas a la vez. `curl` hace **una sola**, la que le pides, y te deja ver cada detalle. Es la herramienta que usan quienes escriben scripts que bajan datos, prueban un servicio web o dicen «a mí sí me responde». La pregunta que contesta es la cuarta: **¿responde el servicio?**

El navegador, cuando pides una página, envía una **petición** HTTP (*Hypertext Transfer Protocol*, protocolo de transferencia de hipertexto) con un **método** (`GET` para pedir una página, el más común), una **ruta** (`/`, `/producto/SKU-00088`) y unas **cabeceras** (*headers*: líneas con datos como el sitio al que preguntas, el programa que lo pide o los tipos de contenido que aceptas). El servidor responde con un **código de estado** (*status code*), sus propias cabeceras y el cuerpo (el **HTML**, *HyperText Markup Language*, el lenguaje en que está escrita la página). Los códigos son los que contaste en el registro del servidor de `oficina/` en el [capítulo 4](https://aaramirez.github.io/linea-de-comandos/04-ver-y-buscar.html): **200** (todo bien), **302** (redirige a otra dirección), **404** (no existe esa ruta) y **500** (el servidor falló). Las reglas completas del protocolo están en el [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110).

```
# Windows (PowerShell)
curl.exe https://example.com
curl.exe -I https://example.com
(Invoke-WebRequest https://example.com).StatusCode

# macOS y Linux
curl https://example.com
curl -I https://example.com
curl -s -o /dev/null -w '%{http_code}\n' https://example.com
```

`curl https://example.com` imprime el cuerpo de la página. `-I` pide solo las cabeceras (el método `HEAD`): para saber si responde y qué código da, es lo más barato. `-s` (silencioso) quita la barra de progreso, `-o` manda el cuerpo a un archivo (`/dev/null` en Bash es «a ninguna parte», `NUL` en Windows) y `-w '%{http_code}\n'` imprime el código de estado al final. `-L` sigue las redirecciones (los 301 y 302) en lugar de detenerse en ellas. Dos precauciones: **en Windows PowerShell 5.1, `curl` es un alias de `Invoke-WebRequest`** y no el programa de este capítulo, por eso se escribe `curl.exe`; en PowerShell 7 ese alias ya no existe. Y `curl` de Windows 10 (versión 1803 o posterior) y de Windows 11 viene instalado en `C:\Windows\System32`.

`Invoke-WebRequest` es la forma «de objetos» de pedir una página: devuelve un objeto con `StatusCode`, `Headers` y `Content`, que se filtra y se elige como cualquier otro del [capítulo 6](https://aaramirez.github.io/linea-de-comandos/06-powershell-y-los-objetos.html). Su hermano `Invoke-RestMethod` es el que se usa con servicios que devuelven datos (**JSON**, *JavaScript Object Notation*, un formato de datos): convierte la respuesta directamente en objetos. En Windows PowerShell 5.1 conviene añadir `-UseBasicParsing`.

`curl -v` (*verbose*, detallado) es el que revela las capas, y es la mejor excusa para entender qué ocurre entre que escribes una dirección y que ves la página. Un extracto real, recortado, contra `example.com`:

```
* Host example.com:443 was resolved.
* IPv4: 172.66.147.243, 104.20.23.154
*   Trying 172.66.147.243:443...
* ALPN: curl offers http/1.1
* ALPN: server accepted http/1.1
* Established connection to example.com (172.66.147.243 port 443)
> GET / HTTP/1.1
> Host: example.com
> User-Agent: curl/8.18.0
> Accept: */*
>
< HTTP/1.1 200 OK
< Content-Type: text/html; charset=utf-8
< Server: cloudflare
```

`ALPN` (*Application-Layer Protocol Negotiation*, negociación del protocolo de aplicación) es el paso en que cliente y servidor acuerdan qué versión de HTTP usarán. Las líneas que empiezan con `*` son comentarios de `curl` sobre lo que está haciendo (resolver el nombre, conectar). Las que empiezan con `>` son lo que **envías**, la petición. Las que empiezan con `<` son lo que **recibes**, la respuesta. (Los detalles del cifrado cambian con la versión y la biblioteca de cada equipo: en Windows verás menos líneas de las que mostraría un Linux.) Cada fase tarda, y `curl` puede decirte cuánto: `-w` acepta variables como `%{time_namelookup}` (cuánto tardó el DNS), `%{time_connect}` (cuándo terminó la conexión TCP), `%{time_appconnect}` (cuándo terminó el cifrado **TLS**, *Transport Layer Security*, seguridad de la capa de transporte) y `%{time_total}`; son tiempos **acumulados** desde el inicio.

*Diagrama: **Una petición `curl -v` en cuatro capas.** Primero el DNS: se resuelve el nombre en una dirección. Después TCP: la conexión se abre con tres mensajes (*synchronize*, *synchronize-acknowledge* y *acknowledge*: SYN, SYN-ACK y ACK), un viaje de ida y vuelta. Después TLS (*Transport Layer Security*): el saludo de cifrado, que en TLS 1.3 cuesta otro viaje de ida y vuelta. Al final HTTP: la petición `GET /` y la respuesta `200 OK`, un último viaje. Cada capa se apoya en la anterior; si falla una, no existen las siguientes, y `curl` responde con un código de salida distinto en cada caso.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/11-la-red-desde-la-terminal.html#11-diagrama-4))

Esas cuatro capas son el mapa de lo que puede fallar al abrir una página. Si falla el nombre, `curl` termina con el código de salida 6 (*Could not resolve host*); si el nombre resuelve pero nadie atiende en el puerto, con 7 (*Failed to connect*); si el certificado no es válido, con 60; y si todo el transporte funcionó y el servidor responde `404` o `500`, **`curl` termina con 0**, porque el problema no es de la red: es de la aplicación. La conexión TCP está en [Redes de computadoras, capítulo 8](https://aaramirez.github.io/redes-de-computadoras/08-tcp.html); el protocolo HTTP actual y **QUIC** (un protocolo de transporte moderno, sobre UDP), en [el capítulo 10](https://aaramirez.github.io/redes-de-computadoras/10-quic-y-http-por-debajo.html).

> **Laboratorio interactivo: Una petición HTTP con `curl -v`, desarmada: qué es de DNS, qué de TCP, qué de TLS y qué de HTTP**
>
> Elige la dirección (`https://` o `http://`) y qué falla: nada, el nombre, el puerto, el certificado o la página. Con «Paso» avanza línea por línea por la salida de `curl -v`; cada línea se pinta del color de su capa (DNS, TCP, TLS, HTTP) y a la derecha se acumulan los tiempos que mediría `-w`. Cuando la falla que elegiste ocurre, la salida se detiene exactamente en esa capa y aparece el mensaje y el código de salida reales de `curl`. Con `http://` no hay capa TLS: compara cuánto menos tarda y por qué no deberías usarla para enviar datos.
>
> Simulación didáctica de `curl -v` con un servidor de juguete (`chat.redes.example`, `203.0.113.10`, resolvedor `198.51.100.53`, 20 ms de ida y vuelta). Los nombres y las direcciones no existen en internet. Las líneas son representativas: el texto exacto de los avisos de TLS cambia con la versión de `curl` y con la biblioteca de cifrado de tu equipo (en Windows verás menos líneas que en Linux). `*` son comentarios de `curl`, `>` lo que envías y `<` lo que recibes.
>
> Se usa en la página: https://aaramirez.github.io/linea-de-comandos/11-la-red-desde-la-terminal.html#11-lab-2

### Práctica (en la terminal): Contesta las preguntas 2, 3 y 4 sobre `example.com` y mide el camino

Es la parte final del diagnóstico: preguntas al DNS, miras el camino y pides la página. Solo lees, contra un dominio hecho para pruebas. Los números cambiarán según tu conexión, y la traza de `tracert` o `traceroute` puede llevar unos segundos.

```
# Windows (PowerShell)
Resolve-DnsName example.com
tracert -d example.com
curl.exe -I https://example.com
curl.exe -s -o NUL -w "dns %{time_namelookup} tcp %{time_connect} tls %{time_appconnect} total %{time_total}\n" https://example.com

# macOS y Linux
dig example.com
traceroute -n example.com
curl -I https://example.com
curl -s -o /dev/null -w 'dns %{time_namelookup} tcp %{time_connect} tls %{time_appconnect} total %{time_total}\n' https://example.com
```

**Qué observar:** el DNS devuelve **más de una dirección**. La traza tiene varios saltos, con tiempos que crecen, y probablemente alguna línea con `*` en la que no hubo respuesta pero la traza continuó. La respuesta de `curl -I` empieza por `HTTP/1.1 200 OK` o `HTTP/2 200`. En la última línea, los tiempos van **creciendo** (son acumulados): la diferencia entre `dns` y `tcp` es lo que tardó la conexión, y entre `tcp` y `tls`, el saludo de cifrado. En Linux, si `dig` o `traceroute` no existen, el mensaje será «command not found» (código 127, del [capítulo 10](https://aaramirez.github.io/linea-de-comandos/10-entorno-y-programas.html)): instálalos con `apt` (`dnsutils` y `traceroute`) o usa `nslookup` y `tracepath`.

## Entrar a otra máquina: SSH, claves y `ssh-keygen`

Hasta aquí, todos los comandos se ejecutaron en tu equipo. **SSH** (*Secure Shell*, intérprete de comandos seguro) te deja abrir una terminal **en otra máquina**, por la red, con todo el tráfico cifrado. Es la forma habitual de administrar servidores y es lo que casi todo el mundo usa para llegar a una máquina Linux remota. Lo que escribes en tu teclado viaja cifrado hasta allá y lo que la máquina remota imprime vuelve cifrado hasta tu pantalla; el resto del curso (`ls`, `cd`, `grep`, tuberías) funciona **igual** en esa terminal remota.

> **Imagínalo así.** Es una llave maestra de verdad. Una puerta de oficina con cerradura común se abre con una llave que puede copiarse y prestarse. En SSH, tú guardas una llave que **nunca sale de tu equipo**; en el servidor queda solo la cerradura, hecha a la medida de esa llave, que no sirve para abrir nada más. Cuando llegas, el servidor te hace una pregunta que solo puede contestar quien tenga la llave, y tú la contestas sin entregársela.

La forma más sencilla es `ssh usuario@servidor`, con el usuario que existe en la otra máquina y su nombre o dirección; `-p` fija un puerto distinto del 22 habitual:

```
ssh usuario@servidor
ssh -p 2220 usuario@servidor
```

(En Windows el cliente `ssh` viene incluido como una característica opcional que suele estar instalada en Windows 10 desde la versión 1809 y en Windows 11; si PowerShell no lo reconoce, se activa en «Configuración» → «Aplicaciones» → «Características opcionales», con permisos de administrador, algo que aquí se explica y no se hace.)

La primera vez que te conectas, SSH muestra algo así: «*The authenticity of host … can't be established. ED25519 key fingerprint is `SHA256:…`. Are you sure you want to continue connecting?*». Está preguntando si quieres confiar en esa máquina: te muestra la **huella** (*fingerprint*) de su **clave de servidor** (*host key*), el identificador con el que se presenta. Si respondes `yes`, la guarda en `~/.ssh/known_hosts`, y las siguientes veces la compara. Si un día esa huella **cambia**, SSH se detiene con un enorme `WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED` y no te deja continuar: puede ser que reinstalaron el servidor, o que alguien se haga pasar por él. Con un servidor propio, la huella se compara con la que da quien lo administra; no se ignora esa advertencia y no se apaga la verificación.

Para identificarte hay dos caminos. La **contraseña**, que viaja cifrada pero que alguien podría adivinar o robar, y la **clave** (el par de llaves), que es lo que se usa en serio. `ssh-keygen` crea el par: una **clave privada** (el secreto, que nunca sale de tu equipo y se protege con una frase de paso, *passphrase*) y una **clave pública** (se puede dar a cualquiera). Pones la pública en el servidor, en el archivo `~/.ssh/authorized_keys` de tu usuario, y a partir de ahí el servidor sabe a quién abrirle.

*Diagrama: **Cómo entra una clave SSH.** A la izquierda, tu equipo con la clave privada (`id_ed25519`, no sale nunca de ahí) y la pública (`id_ed25519.pub`). La pública se copia una sola vez a `~/.ssh/authorized_keys` del servidor (flecha punteada). Al conectar, el servidor manda un desafío; tu equipo lo firma con la clave privada y devuelve la firma; el servidor la comprueba con la pública y abre la sesión. La clave privada nunca viaja.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/11-la-red-desde-la-terminal.html#11-diagrama-5))

*Diagrama: **El camino de una conexión SSH con clave, paso a paso.** Lee de arriba abajo; las flechas continuas salen de tu equipo y las punteadas vuelven del servidor. Fase 1, solo la primera vez: ① te conectas, ② el servidor responde con su clave de servidor y tu equipo te muestra la huella; si aceptas con `yes`, la guarda en `known_hosts` y desde entonces la compara sola. Fase 2, en cada conexión: ③ dices con qué clave pública quieres entrar y el servidor la busca en `authorized_keys`; ④ te manda un desafío, datos al azar; tu equipo los firma con la clave privada; ⑤ devuelves solo la firma, y el servidor la comprueba con la clave pública; ⑥ si coincide, abre la sesión.* ([ver el diagrama](https://aaramirez.github.io/linea-de-comandos/11-la-red-desde-la-terminal.html#11-diagrama-6))

Los comandos para crear y usar un par de llaves, con el algoritmo moderno recomendado (`ed25519`):

```
# Windows (PowerShell)
ssh-keygen -t ed25519
Get-Content $env:USERPROFILE\.ssh\id_ed25519.pub

# macOS y Linux
ssh-keygen -t ed25519
ssh-copy-id usuario@servidor
cat ~/.ssh/id_ed25519.pub
```

`ssh-keygen` pregunta dónde guardar el par (la ruta por omisión es `~/.ssh/id_ed25519`) y qué frase de paso poner. Crea dos archivos: `id_ed25519` (la privada) e `id_ed25519.pub` (la pública, una línea que empieza con `ssh-ed25519`). En macOS y Linux, `ssh-copy-id` instala la pública en el servidor; Windows no trae ese programa y se hace a mano, añadiendo la línea al `authorized_keys`. En Unix, la privada debe quedar con permisos `600` (solo tu usuario puede leerla, como en el [capítulo 8](https://aaramirez.github.io/linea-de-comandos/08-usuarios-y-permisos.html)): SSH se niega a usarla si otros pueden leerla. Y para copiar archivos por el mismo canal existe `scp origen usuario@servidor:destino`.

La práctica es en un servidor hecho para eso. **OverTheWire** es una comunidad que mantiene juegos de aprendizaje de seguridad en línea, gratuitos y abiertos; su primer juego, **Bandit**, comienza justamente con «conéctate por SSH». Es el único servidor al que entras por SSH en este curso, y solo para el nivel 0. Respeta sus [reglas](https://overthewire.org/rules/): no publiques contraseñas de los niveles ni uses nombres de archivos fáciles de adivinar, y limpia lo que crees.

### Práctica (en la terminal): Conéctate por SSH al nivel 0 de Bandit, de OverTheWire, y trabaja allí con los comandos del curso

Los datos de acceso (servidor, puerto, usuario y contraseña) los publica la propia página del nivel: [Bandit, nivel 0](https://overthewire.org/wargames/bandit/bandit0.html). El comando es el mismo en los tres sistemas. La primera vez preguntará si confías en la huella del servidor: responde `yes`. Después te pide la contraseña, que sale en esa página (al teclearla no se ve nada, es normal). Dentro, prueba algunos comandos y sal con `exit`.

```
ssh bandit0@bandit.labs.overthewire.org -p 2220
```

Ya dentro de Bandit, estos comandos se escriben en la terminal remota (son de Linux, aunque tu equipo sea Windows o macOS):

```
whoami
pwd
ls
cat readme
exit
```

Opcional: practica con tus propias llaves sin tocar `~/.ssh`. Crea un par de práctica dentro de `oficina`, mira sus dos archivos y bórralos al terminar. Cuando pregunte la frase de paso, puedes dejarla vacía (solo para este par de práctica).

```
# Windows (PowerShell)
ssh-keygen -t ed25519 -f clave-practica
Get-Content clave-practica.pub
Remove-Item clave-practica, clave-practica.pub

# macOS y Linux
ssh-keygen -t ed25519 -f clave-practica
cat clave-practica.pub
ls -l clave-practica clave-practica.pub
rm clave-practica clave-practica.pub
```

**Qué observar:** el `ssh` te pregunta primero por la huella y después por la contraseña; ya adentro, el aviso de la terminal cambia (estás en **otra** máquina, que dice `bandit0@bandit` y no el nombre de la tuya), `whoami` responde `bandit0` y `ls` muestra un archivo `readme`: los comandos del curso funcionan igual en una máquina remota. El nivel 1 de Bandit se obtiene con lo que dice ese archivo; descubrirlo y seguir es la gracia del juego. En la práctica opcional, la clave privada y la pública tienen **contenidos distintos**: solo la pública empieza con `ssh-ed25519`, y en macOS y Linux la privada aparece con permisos `-rw-------`.

## TCP/IP y DNS por dentro están en Redes de computadoras

Este capítulo usó las herramientas; no explicó cómo funcionan por dentro. Cómo se reparten las direcciones y cómo se enrutan los paquetes está en [Redes de computadoras, capítulo 4](https://aaramirez.github.io/redes-de-computadoras/04-ip-y-direccionamiento.html); por qué una conexión TCP necesita tres mensajes y cómo se recupera de la pérdida, en el [capítulo 8](https://aaramirez.github.io/redes-de-computadoras/08-tcp.html); la jerarquía del DNS, en el [capítulo 11](https://aaramirez.github.io/redes-de-computadoras/11-dns-a-fondo.html); y cómo medir una red con rigor, `ping`, `traceroute` y **Wireshark** (un analizador de paquetes: captura y muestra uno a uno lo que viaja por la red) a fondo, en el [capítulo 14](https://aaramirez.github.io/redes-de-computadoras/14-medir-la-red.html).

## Lo que te llevas

Diagnosticar la red es preguntar en orden: ¿tengo dirección?, ¿llego?, ¿resuelve el nombre?, ¿responde el servicio? Cada pregunta tiene su comando (`ip a` o `ipconfig`, `ping` y `traceroute`, `dig` o `Resolve-DnsName`, `curl -v`) y cada respuesta descarta una capa de causas. SSH extiende todo lo que sabes a otra máquina, con una clave privada que nunca sale de la tuya.

## Pruébate

### Pruébate

- **¿Cuál es el orden de las cuatro preguntas del diagnóstico y por qué importa?**
  Respuesta: Dirección, camino, nombre y servicio. Importa porque cada capa depende de la anterior: sin dirección no hay camino, sin camino no hay respuesta del DNS ni del servicio, y probar al revés lleva a culpar a la capa equivocada.
- **¿Qué significa `* * *` en una línea de `traceroute` y cuándo sí es un problema?**
  Respuesta: Que ninguna de las tres sondas de ese salto recibió respuesta. Un `*` aislado no es una avería, porque muchos enrutadores no contestan a estas sondas; es una pista cuando la traza se queda en `*` desde un salto hasta el final.
- **`ping 203.0.113.10` responde, pero `ping chat.redes.example` dice que no puede resolver el nombre. ¿Qué capa falla?**
  Respuesta: El DNS. El camino a la dirección funciona, pero la traducción del nombre a esa dirección no.
- **`curl` devuelve la página con código `404` y termina con código de salida 0. ¿Hay un problema de red?**
  Respuesta: No. La red, el cifrado y el servidor funcionaron: el servidor respondió, y dijo que no hay nada en esa ruta. El problema es de la aplicación, no del transporte.
- **¿Por qué la clave privada de SSH nunca viaja a la otra máquina y aun así prueba quién eres?**
  Respuesta: Porque el servidor envía un desafío, tu equipo lo firma con la privada y devuelve solo la firma; el servidor la comprueba con la pública. Quien no tiene la privada no puede producir esa firma.
- **¿Qué haces si SSH, al conectar a un servidor que ya conocías, muestra que la huella cambió?**
  Respuesta: Te detienes. Puede ser una reinstalación legítima o alguien que se hace pasar por el servidor; se confirma con quien lo administra por otro canal, y no se desactiva la verificación para seguir.

## Para investigar

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es la MTU (*Maximum Transmission Unit*, el tamaño máximo de paquete de un enlace) y cómo se descubre con un `ping` que prohíbe fragmentar los paquetes?
   Pista: busca «path MTU discovery ping don't fragment».
2. ¿Cómo logra `traceroute` sobre TCP atravesar un cortafuegos que descarta las sondas UDP e ICMP?
   Pista: busca «traceroute -T tcp».
3. ¿Qué se intercambia en el saludo (*handshake*) de TLS 1.3 y qué es un certificado?
   Pista: busca «TLS 1.3 handshake explicación».
4. ¿En qué se diferencian HTTP/1.1, HTTP/2 y HTTP/3, y por qué `curl -v` a veces muestra `HTTP/2`?
   Pista: busca «HTTP/2 y HTTP/3 diferencias».
5. En IPv6, los equipos de una misma red local se encuentran entre sí con mensajes ICMPv6. ¿Cómo funciona ese descubrimiento de vecinos?
   Pista: busca «IPv6 neighbor discovery».

## Para saber más

### Para saber más

- [Manual de curl: línea de comandos](https://curl.se/docs/manpage.html) · todas las opciones, incluidas -I, -v y -w, en inglés
- [Everything curl](https://everything.curl.dev/) · el libro gratuito de Daniel Stenberg, autor de curl, que explica cada fase de una petición, en inglés
- [Códigos de error de libcurl](https://curl.se/libcurl/c/libcurl-errors.html) · qué significan el 6, el 7 y el 60, en inglés
- [Test-NetConnection, Microsoft Learn](https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection) · la prueba de puerto y la traza de PowerShell en Windows, en inglés
- [Resolve-DnsName, Microsoft Learn](https://learn.microsoft.com/en-us/powershell/module/dnsclient/resolve-dnsname) · las consultas DNS con objetos en Windows, en inglés
- [tracert, Microsoft Learn](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tracert) · la traza de Windows y sus opciones, en inglés
- [Página ssh-keygen (OpenBSD)](https://man.openbsd.org/ssh-keygen) · las opciones y los tipos de clave, en inglés
- [RFC 792: Internet Control Message Protocol](https://datatracker.ietf.org/doc/html/rfc792) · el protocolo de ping y traceroute, en inglés
- [OverTheWire: Bandit](https://overthewire.org/wargames/bandit/) · el juego de práctica de la línea de comandos y de SSH, en inglés
- [The Missing Semester of Your Computer Science Education (MIT)](https://missing.csail.mit.edu/) · curso abierto del MIT: su clase sobre herramientas de red y SSH complementa este capítulo, en inglés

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

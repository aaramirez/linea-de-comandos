---
titulo: "Tabla de contenido"
curso: "Línea de comandos y PowerShell"
url: https://aaramirez.github.io/linea-de-comandos/temario.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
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

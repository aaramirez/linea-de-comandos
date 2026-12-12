---
titulo: "Procesos, servicios y recursos"
curso: "Línea de comandos y PowerShell"
posicion: "Capítulo 09 de 14"
url: https://aaramirez.github.io/linea-de-comandos/09-procesos-y-servicios.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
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

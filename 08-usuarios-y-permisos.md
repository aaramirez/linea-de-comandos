---
titulo: "Usuarios, permisos y privilegios"
curso: "Línea de comandos y PowerShell"
posicion: "Capítulo 08 de 14"
url: https://aaramirez.github.io/linea-de-comandos/08-usuarios-y-permisos.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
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

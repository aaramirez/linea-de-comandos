---
titulo: "Crear, copiar, mover y borrar"
curso: "Línea de comandos y PowerShell"
posicion: "Capítulo 03 de 14"
url: https://aaramirez.github.io/linea-de-comandos/03-archivos-y-carpetas.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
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

---
titulo: "La red desde la terminal"
curso: "Línea de comandos y PowerShell"
posicion: "Capítulo 11 de 14"
url: https://aaramirez.github.io/linea-de-comandos/11-la-red-desde-la-terminal.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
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

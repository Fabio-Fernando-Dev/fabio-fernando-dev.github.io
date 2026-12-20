---
title: "Cantaí"
summary: "Karaoke para fiestas en casa: el PC se conecta a la TV y los invitados eligen canciones de YouTube y entran en la fila desde el móvil, con todo actualizándose en tiempo real."
cover: ../../../assets/projects/cantai/tv-espera.png
gallery:
  - src: ../../../assets/projects/cantai/tv-espera.png
    caption: "La TV en modo quiosco esperando la fiesta: el invitado apunta la cámara al código QR y entra directo al control."
  - src: ../../../assets/projects/cantai/quem-canta.png
    caption: "Elegida la canción, la persona marca quién va a cantar. Hasta 4 personas cantan juntas."
  - src: ../../../assets/projects/cantai/tv-contagem.png
    caption: "Antes de cada canción, la TV muestra quién canta y hace una cuenta regresiva."
  - src: ../../../assets/projects/cantai/tv-placar.png
    caption: "Al final, una puntuación animada (de mentira, y nadie saca nota baja)."
  - src: ../../../assets/projects/cantai/novo-perfil.png
    caption: "Perfiles sin login: nombre, color y avatar. También se puede crear el de quien no tiene móvil."
  - src: ../../../assets/projects/cantai/busca.png
    caption: "La búsqueda mira primero el catálogo local. Si la canción no está, un toque busca en YouTube."
  - src: ../../../assets/projects/cantai/acervo.png
    caption: "Panel del catálogo, solo en el PC: importa canales enteros y muestra cuánto de la cuota diaria de YouTube se ha gastado."
tags: [Laravel, Vue, TypeScript, Inertia, Tailwind, WebSocket, SQLite]
# links:
#   - { label: "Código", url: "https://github.com/TODO/cantai" }   # TODO: quando o repositório for público
---

## El proyecto

Cantaí convierte un PC conectado a la TV en una máquina de karaoke. Los invitados
entran por la misma Wi-Fi apuntando la cámara al código QR que aparece en la TV,
crean un perfil sin login (nombre, color y avatar), buscan canciones y entran en la fila.
La TV reproduce el video en pantalla completa y, al final de cada canción, muestra una puntuación animada.

- Dos pantallas: control en el móvil y la TV en modo quiosco
- Fila compartida: todos agregan, reordenan y quitan canciones; hasta 4 personas cantan la misma canción
- Catálogo local: la búsqueda mira primero el catálogo y solo va a YouTube cuando la canción no está. Las búsquedas en YouTube se guardan 30 días, y repetir una no gasta cuota
- Agregar pegando el enlace de YouTube; los videos verticales y los que no se pueden incrustar se descartan
- Cuenta regresiva en la TV antes de cada canción, puntuación animada al final y estética synthwave
- Importación masiva: trae canales de karaoke enteros al catálogo
- Un acceso directo levanta el servidor y el WebSocket y abre la TV en pantalla completa

## Desafíos técnicos

- **Tiempo real:** la fila y los perfiles se sincronizan al instante entre todos los móviles y la TV
  vía WebSocket (Laravel Reverb). Si el WebSocket se cae, las pantallas vuelven solas al polling.
- **Cuota de la API de YouTube:** la cuota diaria es pequeña, así que creé un medidor de cuota,
  búsqueda en el catálogo antes que en la API, caché de 30 días para búsquedas repetidas y comandos para importar canales enteros antes de la fiesta.
- **Entrar sin escribir una dirección:** el servidor descubre su propia IP en la red local
  (ignorando las interfaces de Docker) y genera el código QR que muestra la TV.
- **Autoplay en la TV:** un perfil de navegador propio para el quiosco permite
  autoplay y pantalla completa sin ningún clic.

## Stack

Laravel 13 · Inertia 3 · Vue 3 + TypeScript · Tailwind 4 · SQLite · Laravel Reverb · YouTube Data API v3,
con pruebas automatizadas (PHPUnit) que cubren la fila, el catálogo, el tiempo real y el cliente de YouTube.

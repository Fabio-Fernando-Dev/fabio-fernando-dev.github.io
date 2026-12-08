---
title: "Cantaí"
summary: "Karaoke para fiestas en casa: el PC se conecta a la TV y los invitados eligen canciones de YouTube y entran en la fila desde el móvil, con todo actualizándose en tiempo real."
cover: ../../../assets/projects/cantai.png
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
- Catálogo local: todo lo buscado queda guardado, y YouTube solo se consulta cuando la canción no está
- Importación masiva: trae canales de karaoke enteros al catálogo
- Un acceso directo levanta el servidor y el WebSocket y abre la TV en pantalla completa

## Desafíos técnicos

- **Tiempo real:** la fila y los perfiles se sincronizan al instante entre todos los móviles y la TV
  vía WebSocket (Laravel Reverb). Si el WebSocket se cae, las pantallas vuelven solas al polling.
- **Cuota de la API de YouTube:** la cuota diaria es pequeña, así que creé un medidor de cuota,
  búsqueda en el catálogo antes que en la API y comandos para importar canales enteros antes de la fiesta.
- **Entrar sin escribir una dirección:** el servidor descubre su propia IP en la red local
  (ignorando las interfaces de Docker) y genera el código QR que muestra la TV.
- **Autoplay en la TV:** un perfil de navegador propio para el quiosco permite
  autoplay y pantalla completa sin ningún clic.

## Stack

Laravel 13 · Inertia 3 · Vue 3 + TypeScript · Tailwind 4 · SQLite · Laravel Reverb · YouTube Data API v3,
con pruebas automatizadas (PHPUnit) que cubren la fila, el catálogo, el tiempo real y el cliente de YouTube.

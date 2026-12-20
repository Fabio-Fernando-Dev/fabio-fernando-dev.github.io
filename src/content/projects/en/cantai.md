---
title: "Cantaí"
summary: "Karaoke for house parties: the PC plugs into the TV and guests pick YouTube songs and join the queue from their phones, with everything updating in real time."
cover: ../../../assets/projects/cantai/tv-espera.png
gallery:
  - src: ../../../assets/projects/cantai/tv-espera.png
    caption: "The TV in kiosk mode waiting for the party: guests point their camera at the QR code and land straight on the controller."
  - src: ../../../assets/projects/cantai/quem-canta.png
    caption: "After picking a song, the guest marks who is singing. Up to 4 people can sing together."
  - src: ../../../assets/projects/cantai/tv-contagem.png
    caption: "Before each song, the TV shows who is singing and counts down."
  - src: ../../../assets/projects/cantai/tv-placar.png
    caption: "At the end, an animated score (fake, and nobody gets a low one)."
  - src: ../../../assets/projects/cantai/novo-perfil.png
    caption: "Profiles with no login: name, color and avatar. You can also create one for a guest without a phone."
  - src: ../../../assets/projects/cantai/busca.png
    caption: "Search checks the local library first. If the song isn't there, one tap searches YouTube."
  - src: ../../../assets/projects/cantai/acervo.png
    caption: "Library panel, PC only: imports entire channels and shows how much of YouTube's daily quota has been used."
tags: [Laravel, Vue, TypeScript, Inertia, Tailwind, WebSocket, SQLite]
# links:
#   - { label: "Code", url: "https://github.com/TODO/cantai" }   # TODO: quando o repositório for público
---

## The project

Cantaí turns a PC connected to the TV into a karaoke machine. Guests join on the
same Wi-Fi by pointing their camera at the QR code shown on the TV, create a
profile with no login (name, color and avatar), search for songs and join the queue.
The TV plays the video full screen and shows an animated score at the end of each song.

- Two screens: controller on the phone and the TV in kiosk mode
- Shared queue: everyone can add, reorder and remove songs; up to 4 people can sing the same song
- Local library: search checks the library first and only goes to YouTube when the song isn't there. YouTube searches are cached for 30 days, so repeating one costs no quota
- Add a song by pasting a YouTube link; vertical and non-embeddable videos are discarded
- Countdown on the TV before each song, an animated score at the end and a synthwave look
- Bulk import: pulls entire karaoke channels into the library
- One shortcut starts the server and the WebSocket and opens the TV full screen

## Technical challenges

- **Real time:** the queue and profiles sync instantly across every phone and the TV
  over WebSocket (Laravel Reverb). If the WebSocket drops, screens fall back to polling on their own.
- **YouTube API quota:** the daily quota is small, so I built a quota meter,
  library-first search, a 30-day cache for repeated searches and commands to import whole channels before the party.
- **Joining without typing an address:** the server finds its own local network IP
  (skipping Docker interfaces) and generates the QR code shown on the TV.
- **Autoplay on the TV:** a dedicated browser profile for the kiosk allows
  autoplay and full screen with no clicks.

## Stack

Laravel 13 · Inertia 3 · Vue 3 + TypeScript · Tailwind 4 · SQLite · Laravel Reverb · YouTube Data API v3,
with automated tests (PHPUnit) covering the queue, library, real-time updates and the YouTube client.

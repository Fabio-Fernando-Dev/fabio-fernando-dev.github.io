---
title: "Cantaí"
summary: "Karaoke for house parties: the PC plugs into the TV and guests pick YouTube songs and join the queue from their phones, with everything updating in real time."
cover: ../../../assets/projects/cantai.png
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
- Local library: every search is saved, and YouTube is only queried when the song isn't there yet
- Bulk import: pulls entire karaoke channels into the library
- One shortcut starts the server and the WebSocket and opens the TV full screen

## Technical challenges

- **Real time:** the queue and profiles sync instantly across every phone and the TV
  over WebSocket (Laravel Reverb). If the WebSocket drops, screens fall back to polling on their own.
- **YouTube API quota:** the daily quota is small, so I built a quota meter,
  library-first search and commands to import whole channels before the party.
- **Joining without typing an address:** the server finds its own local network IP
  (skipping Docker interfaces) and generates the QR code shown on the TV.
- **Autoplay on the TV:** a dedicated browser profile for the kiosk allows
  autoplay and full screen with no clicks.

## Stack

Laravel 13 · Inertia 3 · Vue 3 + TypeScript · Tailwind 4 · SQLite · Laravel Reverb · YouTube Data API v3,
with automated tests (PHPUnit) covering the queue, library, real-time updates and the YouTube client.

---
title: "Cantaí"
summary: "Karaokê para festas em casa: o PC liga na TV e os convidados escolhem músicas do YouTube e entram na fila pelo celular, com tudo atualizando em tempo real."
cover: ../../../assets/projects/cantai.png
tags: [Laravel, Vue, TypeScript, Inertia, Tailwind, WebSocket, SQLite]
# links:
#   - { label: "Código", url: "https://github.com/TODO/cantai" }   # TODO: quando o repositório for público
type: web
featured: large   # destaque na home: small | medium | large (apague a linha para não destacar)
order: 1
# rating: 9        # sua nota (0–10): ordena a página de projetos, só você vê no "npm run dev"
---

## O projeto

O Cantaí transforma um PC ligado na TV em uma máquina de karaokê. Os convidados
entram pela mesma Wi-Fi apontando a câmera para o QR code que aparece na TV,
criam um perfil sem login (nome, cor e avatar), buscam músicas e entram na fila.
A TV mostra o vídeo em tela cheia e, no fim de cada música, uma pontuação animada.

- Duas telas: controle no celular e TV em modo quiosque
- Fila compartilhada: todos adicionam, reordenam e removem; até 4 pessoas cantam a mesma música
- Acervo local: tudo que já foi buscado fica guardado, e o YouTube só é consultado quando a música não está lá
- Garimpo: importa canais de karaokê inteiros para o acervo
- Um atalho sobe o servidor, o WebSocket e abre a TV em tela cheia

## Desafios técnicos

- **Tempo real:** fila e perfis sincronizam na hora entre todos os celulares e a TV
  via WebSocket (Laravel Reverb). Se o WebSocket cair, as telas voltam sozinhas para polling.
- **Cota da API do YouTube:** a cota diária é pequena, então criei um medidor de cota,
  buscas no acervo antes da API e comandos para importar canais inteiros fora da festa.
- **Entrar sem digitar endereço:** o servidor descobre o próprio IP na rede local
  (ignorando interfaces do Docker) e gera o QR code que a TV exibe.
- **Autoplay na TV:** um perfil de navegador próprio para o quiosque libera
  autoplay e tela cheia sem nenhum clique.

## Stack

Laravel 13 · Inertia 3 · Vue 3 + TypeScript · Tailwind 4 · SQLite · Laravel Reverb · YouTube Data API v3,
com testes automatizados (PHPUnit) cobrindo fila, acervo, tempo real e cliente do YouTube.

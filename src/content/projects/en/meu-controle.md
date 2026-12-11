---
title: "Meu Controle"
summary: "Expense tracker for a two-person household: shared purchases and personal spending in one place, with receipts read from a photo, purchases logged by voice, and price and consumption analytics."
cover: ../../../assets/projects/meu-controle/dashboard.png
gallery:
  - src: ../../../assets/projects/meu-controle/dashboard.png
    caption: "The dashboard opens with the balance between the two people and a settle-up line: how much one has to send the other to even things out."
  - src: ../../../assets/projects/meu-controle/compra.png
    caption: "Each item in a purchase is Split (50/50) or belongs to one person. On a mixed purchase, the other person only sees the household items."
  - src: ../../../assets/projects/meu-controle/envio.png
    caption: "Receipt photo or audio: the system reads the NFC-e QR code, queries the tax authority's page and, if that fails, sends it to Claude to structure the purchase."
  - src: ../../../assets/projects/meu-controle/analises.png
    caption: "Analytics by month, category, store and person, separating household from personal spending."
  - src: ../../../assets/projects/meu-controle/lista.png
    caption: "Household shopping list with personal items, suggestions based on consumption pace, and a printable PDF."
  - src: ../../../assets/projects/meu-controle/assinaturas.png
    caption: "Monthly subscriptions create an entry on the billing day, confirmed with one tap."
  - src: ../../../assets/projects/meu-controle/celular.png
    caption: "Runs on a home PC and is reached over the local network, phones included."
tags: [Laravel, Vue, TypeScript, Inertia, Tailwind, MySQL, Claude API, Whisper]
links:
  - { label: "Code", url: "https://github.com/Fabio-Fernando-Dev/meu-controle" }
---

## The project

Meu Controle ("My Control") replaced two spreadsheets: one with household purchases split
between two people, and another with personal spending. Now everything lives in one place,
without either person seeing the other's personal expenses. It runs on a home computer and
is used over the local network, from a PC or a phone. The screenshots use made-up data.

- Purchases with items, discounts, installments and interest; each item is Split (50/50) or belongs to one person
- Balance between the two people with a settle-up line, transfers and refunds
- Per-item privacy: personal expenses are visible only to their owner
- Receipts from a photo and purchases by voice, reviewed before they are saved
- Products matched by the name printed on the receipt, learning alternative names
- Analytics: spending by month, category, store and person; price history and store comparison; consumption pace; upcoming installments
- Shopping list with suggestions based on consumption pace, automatic check-off when a purchase is logged, and an A4 PDF
- Monthly subscriptions, change history and automatic daily backups

## Technical challenges

- **Reading receipts without typing:** the NFC-e QR code (Brazilian electronic receipt) is
  read from the photo (zbar) and the tax authority's public page is fetched and parsed. If the
  QR code is unreadable, the receipt is from another state or a captcha shows up, the photo goes
  to the Claude API. Captchas are never bypassed.
- **Purchases by voice:** transcription runs locally with faster-whisper in a queue, and the
  text goes to Claude to be turned into items. The cost of every API call is recorded.
- **Splitting and privacy:** the balance accounts for split items, one person's items paid by
  the other, installments, prorated interest, transfers and refunds. Queries filter what each
  person can see item by item, analytics included.
- **Migrating the past:** a command imports the old spreadsheets, with a dry-run mode, and
  creates review items for whatever doesn't match (duplicates, incomplete rows, conflicting products).
- **Running at home:** one script starts MySQL, the server and the queue, makes a daily backup
  before starting (keeping the 30 most recent) and shows the `.local` address and IP for phones.

## Stack

Laravel 13 · Inertia · Vue 3 + TypeScript · Tailwind · MySQL 8 · Claude API · faster-whisper · zbar,
with automated tests (PHPUnit) that mock the tax authority, Claude, Whisper and zbar.

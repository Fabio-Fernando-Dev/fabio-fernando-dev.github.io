---
title: "Fluxo — Task Planner"
summary: "A board, list and card task planner for small teams, with drag and drop, per-board roles and permissions, invite-only access and three languages. Built with Laravel, Vue and SQLite."
cover: ../../../assets/projects/fluxo/quadro.png
tags: [Laravel, Vue.js, TypeScript, Inertia, SQLite, Pest]
links: []
gallery:
  - src: ../../../assets/projects/fluxo/quadro.png
    caption: "The board: lists and cards you can drag between columns. Overdue dates turn red, in the viewer's time zone."
  - src: ../../../assets/projects/fluxo/cartao.png
    caption: "Each card opens in a dialog with its own URL. The description supports Markdown, sanitized on the server, and every field saves on blur."
  - src: ../../../assets/projects/fluxo/membros.png
    caption: "Per-board members and roles: Manager, Supervisor, User and Reader. The same person can have different roles on different boards."
  - src: ../../../assets/projects/fluxo/tema-escuro.png
    caption: "Dark theme, following the system or the user's choice."
  - src: ../../../assets/projects/fluxo/administracao.png
    caption: "Administration: accounts created from an invite wait for approval, and the Administrator issues password links without any e-mail."
  - src: ../../../assets/projects/fluxo/inicio.png
    caption: "Home page with the user's boards, board creation and importing a board exported as JSON."
  - src: ../../../assets/projects/fluxo/ingles.png
    caption: "Interface in Portuguese, English and Spanish, chosen in the profile. Dates are formatted for the language."
---

## The project

Fluxo is a Kanban-style task planner built for a small team working remotely. Tasks live on **boards**, split into **lists**, with **cards** that can be dragged between them. Each card has a Markdown description, a due date that is highlighted when overdue, and its own URL for sharing.

The MVP is finished and runs locally. It includes:

- **Invite-only access:** the Administrator creates a link valid for 48 hours. The account created from it stays pending until approved. There is no public sign-up.
- **Per-board roles and permissions:** four default roles. Every permission is checked on the server, and non-members cannot even tell a board exists.
- **Security:** two-factor authentication (required for the Administrator), passkeys, login rate limiting and single-use password links.
- **Three languages and two themes:** Portuguese, English and Spanish, plus a light and a dark theme that follows the system.
- **Board export and import as JSON** and a daily database backup, kept for 14 days.

**My role:** solo development, from product decisions to implementation and tests.

**Context:** a personal project to practice web application architecture. Before writing code, I wrote a design document with more than 80 recorded decisions, each with its reason. Development went through 10 stages, and each one ended with something working and all tests passing.

## Technical challenges

- **Conflict-free ordering:** when a card is dropped, the front end sends only the *intent* ("move X to list L, right after A"). The server re-applies the move on the current order inside a transaction. That way, two people moving different cards at the same time never undo each other's move.
- **Domain events:** every change goes through an action class and records an event (author, before and after) in the same transaction. These events are the basis for history, real time and undo in the next phases.
- **Fully tested permissions:** the role × permission matrix is rewritten in the tests and compared with the database. Integrity rules, such as never leaving a board without a manager, apply even to the Administrator.
- **Per-user time zone and language:** everything is stored in UTC. "Overdue" is computed in the viewer's time zone, and translations use the Portuguese text as the key, with a script that finds missing or unused keys.

## Result

The MVP is complete and usable end to end in all three languages, with Pest tests covering permissions, invites, account deactivation and ordering. Static analysis with Larastan and TypeScript type checking run alongside them. The next phases are already planned: real time with Laravel Reverb, comments, labels, checklists, a trash bin and undo (Ctrl+Z).

## What I learned

1. Writing decisions down before the code, with the reason for each one, saves rework and makes it easier to come back to the project later.
2. Modeling moves as intents rather than states solves concurrency without complicated locking.
3. Inertia + Vue gives an SPA experience without an API layer or tokens.
4. Testing permissions as a table, rather than case by case, makes it clear what each role can do.

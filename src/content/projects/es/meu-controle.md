---
title: "Meu Controle"
summary: "Control de gastos de un hogar de dos personas: compras compartidas y gastos personales en un solo lugar, con la factura leída desde una foto, compras registradas por audio y análisis de precios y consumo."
cover: ../../../assets/projects/meu-controle/dashboard.png
gallery:
  - src: ../../../assets/projects/meu-controle/dashboard.png
    caption: "El panel abre con el saldo entre las dos personas y la frase de ajuste: cuánto tiene que pasarle una a la otra para quedar a mano."
  - src: ../../../assets/projects/meu-controle/compra.png
    caption: "Cada ítem de la compra es Repartido (50/50) o de una sola persona. En una compra mixta, la otra persona solo ve los ítems de la casa."
  - src: ../../../assets/projects/meu-controle/envio.png
    caption: "Foto de la factura o audio: el sistema lee el QR de la NFC-e, consulta la página de la autoridad fiscal y, si no funciona, se la envía a Claude para estructurar la compra."
  - src: ../../../assets/projects/meu-controle/analises.png
    caption: "Análisis por mes, categoría, tienda y persona, separando lo de la casa de lo personal."
  - src: ../../../assets/projects/meu-controle/lista.png
    caption: "Lista de compras de la casa con ítems personales, sugerencias según el ritmo de consumo y PDF para imprimir."
  - src: ../../../assets/projects/meu-controle/assinaturas.png
    caption: "Las suscripciones mensuales generan un registro el día del cobro, para confirmar con un toque."
  - src: ../../../assets/projects/meu-controle/celular.png
    caption: "Funciona en una PC de casa y se usa por la red local, también desde el celular."
tags: [Laravel, Vue, TypeScript, Inertia, Tailwind, MySQL, Claude API, Whisper]
links:
  - { label: "Código", url: "https://github.com/Fabio-Fernando-Dev/meu-controle" }
---

## El proyecto

Meu Controle ("Mi Control") reemplazó dos planillas: una con las compras de la casa,
divididas entre dos personas, y otra con gastos personales. Ahora todo está en un solo
lugar, sin que una persona vea los gastos personales de la otra. Funciona en una
computadora de casa y se usa por la red local, desde la PC o el celular. Las capturas
usan datos inventados.

- Compras con ítems, descuento, cuotas e intereses; cada ítem es Repartido (50/50) o de una persona
- Saldo entre las dos personas con la frase de ajuste, transferencias y reembolsos
- Privacidad por ítem: los gastos personales solo los ve su dueño
- Factura desde una foto y compras por audio, revisadas antes de guardarse
- Productos reconocidos por el nombre que figura en la factura, aprendiendo nombres alternativos
- Análisis: gasto por mes, categoría, tienda y persona; historial de precios y comparación entre supermercados; ritmo de consumo; cuotas futuras
- Lista de compras con sugerencias según el ritmo de consumo, baja automática al registrar la compra y PDF A4
- Suscripciones mensuales, historial de cambios y copia de seguridad diaria automática

## Desafíos técnicos

- **Leer la factura sin escribir:** el QR de la NFC-e (factura electrónica brasileña) se lee
  desde la foto (zbar) y se consulta e interpreta la página pública de la autoridad fiscal. Si
  el QR es ilegible, la factura es de otro estado o aparece un captcha, la foto va a la API de
  Claude. Los captchas nunca se eluden.
- **Compras por audio:** la transcripción corre localmente con faster-whisper, en una cola, y
  el texto va a Claude para convertirlo en ítems. El costo de cada llamada a la API queda registrado.
- **División y privacidad:** el saldo considera ítems repartidos, ítems de una persona pagados
  por la otra, cuotas, intereses prorrateados, transferencias y reembolsos. Las consultas filtran
  lo que cada persona puede ver ítem por ítem, también en los análisis.
- **Migrar el pasado:** un comando importa las planillas antiguas, con modo de simulación, y
  genera pendientes para revisar lo que no cierra (duplicados, filas incompletas, productos en conflicto).
- **Operación en casa:** un script levanta MySQL, el servidor y la cola, hace una copia diaria
  antes de arrancar (conservando las 30 más recientes) y muestra la dirección `.local` y la IP para el celular.

## Stack

Laravel 13 · Inertia · Vue 3 + TypeScript · Tailwind · MySQL 8 · API de Claude · faster-whisper · zbar,
con pruebas automatizadas (PHPUnit) que simulan la autoridad fiscal, Claude, Whisper y zbar.

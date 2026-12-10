---
title: "Fluxo — Planificador de Tareas"
summary: "Planificador de tareas en tableros, listas y tarjetas para equipos pequeños, con arrastrar y soltar, roles y permisos por tablero, acceso solo por invitación y tres idiomas. Hecho con Laravel, Vue y SQLite."
cover: ../../../assets/projects/fluxo/quadro.png
tags: [Laravel, Vue.js, TypeScript, Inertia, SQLite, Pest]
links: []
gallery:
  - src: ../../../assets/projects/fluxo/quadro.png
    caption: "El tablero: listas y tarjetas que se arrastran entre columnas. Las fechas vencidas se ven en rojo, en la zona horaria de quien mira."
  - src: ../../../assets/projects/fluxo/cartao.png
    caption: "Cada tarjeta se abre en una ventana con su propia dirección. La descripción acepta Markdown, saneado en el servidor, y todo se guarda al salir del campo."
  - src: ../../../assets/projects/fluxo/membros.png
    caption: "Miembros y roles por tablero: Gerente, Supervisor, Usuario y Lector. La misma persona puede tener roles distintos en cada tablero."
  - src: ../../../assets/projects/fluxo/tema-escuro.png
    caption: "Tema oscuro, que sigue al sistema o la elección de cada persona."
  - src: ../../../assets/projects/fluxo/administracao.png
    caption: "Administración: las cuentas creadas por invitación esperan aprobación, y el Administrador genera enlaces de contraseña sin necesidad de correo."
  - src: ../../../assets/projects/fluxo/inicio.png
    caption: "Inicio con los tableros de la persona, creación de tableros e importación de un tablero exportado en JSON."
  - src: ../../../assets/projects/fluxo/ingles.png
    caption: "Interfaz en portugués, inglés y español, elegida en el perfil. Las fechas se formatean según el idioma."
---

## El proyecto

Fluxo es un planificador de tareas estilo Kanban, pensado para un equipo pequeño que trabaja en remoto. Las tareas viven en **tableros**, divididos en **listas**, con **tarjetas** que se arrastran entre ellas. Cada tarjeta tiene una descripción en Markdown, una fecha de entrega que se destaca cuando vence y su propia dirección para compartir.

El MVP está terminado y funciona en local. Incluye:

- **Acceso solo por invitación:** el Administrador genera un enlace válido por 48 horas. La cuenta creada con él queda pendiente hasta ser aprobada. No hay registro público.
- **Roles y permisos por tablero:** cuatro roles predeterminados. Todos los permisos se comprueban en el servidor, y quien no es miembro ni siquiera sabe que el tablero existe.
- **Seguridad:** autenticación en dos factores (obligatoria para el Administrador), llaves de acceso (passkeys), límite de intentos de inicio de sesión y enlaces de contraseña de un solo uso.
- **Tres idiomas y dos temas:** portugués, inglés y español, además de tema claro y oscuro, que sigue al sistema.
- **Exportar e importar tableros en JSON** y copia de seguridad diaria de la base de datos, conservando 14 días.

**Mi rol:** desarrollo individual, de las decisiones de producto a la implementación y las pruebas.

**Contexto:** proyecto personal para practicar arquitectura de aplicaciones web. Antes del código, escribí un documento de diseño con más de 80 decisiones registradas, cada una con su motivo. El desarrollo siguió 10 etapas, y cada una terminaba con algo funcionando y con las pruebas pasando.

## Desafíos técnicos

- **Ordenación sin conflictos:** al soltar una tarjeta, el front envía solo la *intención* ("mover X a la lista L, justo después de A"). El servidor vuelve a aplicar el movimiento sobre el orden actual, dentro de una transacción. Así, dos personas moviendo tarjetas distintas al mismo tiempo nunca deshacen el movimiento de la otra.
- **Eventos de dominio:** cada cambio pasa por una clase de acción y guarda un evento (autor, antes y después) en la misma transacción. Estos eventos son la base del historial, el tiempo real y el deshacer en las próximas fases.
- **Permisos probados por completo:** la matriz rol × permiso se reescribe en las pruebas y se compara con la base de datos. Las reglas de integridad, como no dejar nunca un tablero sin gestor, valen incluso para el Administrador.
- **Zona horaria e idioma por persona:** todo se guarda en UTC. "Vencido" se calcula en la zona horaria de quien mira, y las traducciones usan el texto en portugués como clave, con un script que encuentra claves faltantes o sobrantes.

## Resultado

El MVP está completo y se puede recorrer de punta a punta en los tres idiomas, con pruebas en Pest que cubren permisos, invitaciones, desactivación de cuentas y ordenación. El análisis estático con Larastan y la comprobación de tipos con TypeScript se ejecutan junto a ellas. Las próximas fases ya están planificadas: tiempo real con Laravel Reverb, comentarios, etiquetas, checklists, papelera y deshacer (Ctrl+Z).

## Lo que aprendí

1. Escribir las decisiones antes del código, con el motivo de cada una, ahorra retrabajo y facilita volver al proyecto más tarde.
2. Modelar los movimientos como intenciones, y no como estados, resuelve la concurrencia sin bloqueos complicados.
3. Inertia + Vue da la experiencia de una SPA sin capa de API ni tokens.
4. Probar los permisos como una tabla, y no caso por caso, deja claro qué puede hacer cada rol.

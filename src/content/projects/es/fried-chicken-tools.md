---
title: "Fried Chicken - Game Dev Tools"
summary: "Paquetes pequeños y gratuitos para Unity; cada uno resuelve un problema común del desarrollo de videojuegos. Funcionan por separado y se combinan."
cover: ../../../assets/projects/fried-chicken-tools.webp
tags: [Unity, C#, UPM, OpenUPM, DocFX]
links:
  - { label: "Documentación", url: "https://fabio-fernando-dev.github.io/fried-chicken-unity/" }
  - { label: "Código", url: "https://github.com/Fabio-Fernando-Dev/fried-chicken-unity" }
---

## El proyecto

Una colección de paquetes para Unity, de código abierto (MIT) y con uso comercial libre.
Cada paquete tiene una sola responsabilidad y se instala desde el Package Manager, a través de OpenUPM.

- **Manager:** crea los managers globales antes de la primera escena, en el orden de las dependencias
- **Pause:** pausa apilable: un menú, un diálogo y una cinemática pueden pausar a la vez, y el juego solo continúa cuando todos terminan
- **Persistent ID:** le da a cada objeto un ID que no cambia entre sesiones y encuentra el objeto por él

En desarrollo: una nueva versión de **Save Load**.

## Desafíos técnicos

- **Orden de inicialización:** cada manager declara de qué depende; si una dependencia
  está desactivada, los que la necesitan no se crean y la Console explica el motivo.
- **IDs estables:** duplicar un objeto genera un ID nuevo, sin cambiar el original. Una
  verificación antes de cada build informa de los IDs repetidos o ausentes.
- **Código eliminado en la build:** Unity puede descartar clases que parecen no usarse;
  Manager genera por sí solo la configuración que conserva los managers.

## Stack

Unity 6 · C# · Unity Test Framework · OpenUPM · DocFX · GitHub Actions

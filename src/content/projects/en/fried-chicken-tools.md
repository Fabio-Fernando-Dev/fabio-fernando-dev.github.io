---
title: "Fried Chicken - Game Dev Tools"
summary: "Small, free Unity packages, each solving one common game development problem. They work on their own and fit together."
cover: ../../../assets/projects/fried-chicken-tools.webp
tags: [Unity, C#, UPM, OpenUPM, DocFX]
links:
  - { label: "Documentation", url: "https://fabio-fernando-dev.github.io/fried-chicken-unity/" }
  - { label: "Code", url: "https://github.com/Fabio-Fernando-Dev/fried-chicken-unity" }
---

## The project

A collection of open source (MIT) Unity packages, free to use in commercial games.
Each package has a single responsibility and is installed from the Package Manager, through OpenUPM.

- **Manager:** creates the global managers before the first scene, in dependency order
- **Pause:** stackable pause: a menu, a dialogue and a cutscene can pause at the same time, and the game only resumes when all of them are done
- **Persistent ID:** gives each object an ID that stays the same between sessions, and finds the object by it

In development: a new version of **Save Load**.

## Technical challenges

- **Initialization order:** each manager declares what it depends on; if a dependency is
  turned off, the managers that need it are not created and the Console explains why.
- **Stable IDs:** duplicating an object generates a new ID without changing the original.
  A check before each build reports repeated or missing IDs.
- **Code removed from builds:** Unity may discard classes that look unused; Manager
  generates the configuration that preserves the managers by itself.

## Stack

Unity 6 · C# · Unity Test Framework · OpenUPM · DocFX · GitHub Actions

---
title: "Fried Chicken - Game Dev Tools"
summary: "Pacotes pequenos e gratuitos para Unity, cada um resolvendo um problema comum de desenvolvimento de jogos. Funcionam sozinhos e se combinam."
cover: ../../../assets/projects/fried-chicken-tools.webp
tags: [Unity, C#, UPM, OpenUPM, DocFX]
links:
  - { label: "Documentação", url: "https://fabio-fernando-dev.github.io/fried-chicken-unity/" }
  - { label: "Código", url: "https://github.com/Fabio-Fernando-Dev/fried-chicken-unity" }
type: tool
featured: large
order: 1
---

## O projeto

Uma coleção de pacotes para Unity, de código aberto (MIT) e com uso comercial livre.
Cada pacote tem uma responsabilidade só e é instalado pelo Package Manager, via OpenUPM.

- **Manager:** cria os managers globais antes da primeira cena, na ordem das dependências
- **Pause:** pausa empilhável: menu, diálogo e cutscene podem pausar juntos, e o jogo só volta quando todos terminam
- **Persistent ID:** dá a cada objeto um ID que não muda entre sessões e encontra o objeto por ele

Em desenvolvimento: uma nova versão do **Save Load**.

## Desafios técnicos

- **Ordem de inicialização:** cada manager declara do que depende; se uma dependência
  está desligada, quem precisa dela não é criado e o Console explica o motivo.
- **IDs estáveis:** duplicar um objeto gera um ID novo, sem mudar o original. Uma
  verificação antes da build acusa IDs repetidos ou ausentes.
- **Código removido na build:** a Unity pode descartar classes que parecem sem uso; o
  Manager gera sozinho a configuração que preserva os managers.

## Stack

Unity 6 · C# · Unity Test Framework · OpenUPM · DocFX · GitHub Actions

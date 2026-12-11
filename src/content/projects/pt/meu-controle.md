---
title: "Meu Controle"
summary: "Controle de gastos de uma casa com duas pessoas: compras divididas e gastos pessoais no mesmo lugar, com nota fiscal lida pela foto, compra registrada por áudio e análises de preço e consumo."
cover: ../../../assets/projects/meu-controle/dashboard.png
gallery:
  - src: ../../../assets/projects/meu-controle/dashboard.png
    caption: "O painel abre com o saldo entre as duas pessoas e a frase de acerto: quanto um precisa passar para o outro para zerar a conta."
  - src: ../../../assets/projects/meu-controle/compra.png
    caption: "Cada item da compra é Repartido (50/50) ou de uma pessoa só. Numa compra mista, a outra pessoa vê só os itens da casa."
  - src: ../../../assets/projects/meu-controle/envio.png
    caption: "Foto da nota ou áudio: o sistema lê o QR code da NFC-e, consulta a SEFAZ e, se não der, manda para o Claude estruturar a compra."
  - src: ../../../assets/projects/meu-controle/analises.png
    caption: "Análises por mês, categoria, local e pessoa, separando o que é da casa do que é pessoal."
  - src: ../../../assets/projects/meu-controle/lista.png
    caption: "Lista de compras da casa com itens pessoais, sugestões pelo ritmo de consumo e PDF para imprimir."
  - src: ../../../assets/projects/meu-controle/assinaturas.png
    caption: "Assinaturas mensais geram um lançamento no dia da cobrança, para confirmar com um toque."
  - src: ../../../assets/projects/meu-controle/celular.png
    caption: "Roda num PC de casa e é acessado pela rede local, inclusive pelo celular."
tags: [Laravel, Vue, TypeScript, Inertia, Tailwind, MySQL, Claude API, Whisper]
# links:
#   - { label: "Código", url: "https://github.com/Fabio-Fernando-Dev/meu-controle" }   # TODO: descomente se o repositório for público
type: web
featured: small   # destaque na home: small | medium | large (apague a linha para não destacar)
order: 4
---

## O projeto

O Meu Controle substituiu duas planilhas: uma com as compras da casa, divididas entre
duas pessoas, e outra com gastos pessoais. Agora tudo fica num lugar só, sem que um
veja os gastos pessoais do outro. Roda num computador de casa e é acessado pela rede
local, pelo PC ou pelo celular. Os prints usam dados inventados.

- Compras com itens, desconto, parcelamento e juros; cada item é Repartido (50/50) ou de uma pessoa
- Saldo entre as duas pessoas com a frase de acerto, transferências e reembolsos
- Privacidade por item: gastos pessoais só o dono vê
- Nota fiscal pela foto e compra por áudio, revisadas antes de entrar
- Produtos reconhecidos pelo nome que vem na nota, com nomes alternativos aprendidos
- Análises: gasto por mês, categoria, local e pessoa; histórico de preço e comparação entre mercados; ritmo de consumo; parcelas futuras
- Lista de compras com sugestões pelo ritmo de consumo, baixa automática ao registrar a compra e PDF A4
- Assinaturas mensais, histórico de alterações e backup diário automático

## Desafios técnicos

- **Ler a nota sem digitar:** o QR code da NFC-e é lido da foto (zbar) e a página pública
  da SEFAZ-PR é consultada e interpretada. Se o QR estiver ilegível, a nota for de outro
  estado ou aparecer um captcha, a foto vai para a API do Claude. Captcha nunca é contornado.
- **Compra por áudio:** a transcrição roda localmente com faster-whisper, numa fila, e o
  texto vai para o Claude transformar em itens. O custo de cada chamada à API fica registrado.
- **Divisão e privacidade:** o saldo considera itens repartidos, itens de uma pessoa pagos
  pela outra, parcelas, juros rateados, transferências e reembolsos. As consultas filtram o
  que cada pessoa pode ver item a item, inclusive nas análises.
- **Migrar o passado:** um comando importa as planilhas antigas, com modo de simulação, e
  gera pendências para revisar o que não bate (duplicados, linhas incompletas, produtos conflitantes).
- **Operação em casa:** um script sobe MySQL, servidor e fila, faz backup diário antes de
  subir (mantendo os 30 mais recentes) e mostra o endereço `.local` e o IP para o celular.

## Stack

Laravel 13 · Inertia · Vue 3 + TypeScript · Tailwind · MySQL 8 · API do Claude · faster-whisper · zbar,
com testes automatizados (PHPUnit) que simulam SEFAZ, Claude, Whisper e zbar.

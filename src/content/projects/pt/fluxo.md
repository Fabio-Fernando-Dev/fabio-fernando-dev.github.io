---
title: "Fluxo — Planejador de Tarefas"
summary: "Planejador de tarefas em quadros, listas e cartões para equipes pequenas, com arrastar e soltar, papéis e permissões por quadro, acesso só por convite e três idiomas. Feito com Laravel, Vue e SQLite."
cover: ../../../assets/projects/fluxo/quadro.png
tags: [Laravel, Vue.js, TypeScript, Inertia, SQLite, Pest]
links: []
gallery:
  - src: ../../../assets/projects/fluxo/quadro.png
    caption: "O quadro: listas e cartões que se arrastam entre colunas. Datas vencidas ficam em vermelho, no fuso de quem vê."
  - src: ../../../assets/projects/fluxo/cartao.png
    caption: "Cada cartão abre numa janela com endereço próprio. A descrição aceita Markdown, sanitizado no servidor, e tudo salva ao sair do campo."
  - src: ../../../assets/projects/fluxo/membros.png
    caption: "Membros e papéis por quadro: Gerente, Supervisor, Usuário e Leitor. A mesma pessoa pode ter papéis diferentes em cada quadro."
  - src: ../../../assets/projects/fluxo/tema-escuro.png
    caption: "Tema escuro, que segue o sistema ou a escolha da pessoa."
  - src: ../../../assets/projects/fluxo/administracao.png
    caption: "Administração: contas criadas por convite esperam aprovação, e o Administrador gera links de senha sem precisar de e-mail."
  - src: ../../../assets/projects/fluxo/inicio.png
    caption: "Início com os quadros da pessoa, criação de quadros e importação de um quadro exportado em JSON."
  - src: ../../../assets/projects/fluxo/ingles.png
    caption: "Interface em português, inglês e espanhol, escolhida no perfil. Datas são formatadas pelo idioma."
type: web
featured: small
order: 3
---

## O projeto

O Fluxo é um planejador de tarefas no estilo Kanban, pensado para uma equipe pequena que trabalha remotamente. As tarefas ficam em **quadros**, divididos em **listas**, com **cartões** que se arrastam entre elas. Cada cartão tem descrição em Markdown, data de entrega com destaque de atraso e um endereço próprio para compartilhar.

O MVP está pronto e roda localmente. Ele inclui:

- **Acesso só por convite:** o Administrador gera um link que vale 48 horas. A conta criada por ele fica pendente até ser aprovada. Não há cadastro público.
- **Papéis e permissões por quadro:** quatro papéis padrão. Todas as permissões são checadas no servidor, e quem não é membro nem sabe que o quadro existe.
- **Segurança:** autenticação em dois fatores (obrigatória para o Administrador), chaves de acesso (passkeys), limite de tentativas de login e links de senha de uso único.
- **Três idiomas e dois temas:** português, inglês e espanhol, além de tema claro e escuro, que segue o sistema.
- **Exportar e importar quadros em JSON** e backup diário do banco, mantendo 14 dias.

**Meu papel:** desenvolvimento individual, das decisões de produto à implementação e aos testes.

**Contexto:** projeto pessoal para praticar arquitetura de aplicações web. Antes do código, escrevi um documento de design com mais de 80 decisões registradas, cada uma com o seu motivo. O desenvolvimento seguiu 10 etapas, e cada uma terminava com algo funcionando e com os testes passando.

## Desafios técnicos

- **Ordenação sem conflito:** ao soltar um cartão, o front envia só a *intenção* ("mover X para a lista L, logo depois de A"). O servidor reaplica o movimento sobre a ordem atual, dentro de uma transação. Assim, duas pessoas movendo cartões diferentes ao mesmo tempo nunca desfazem o movimento uma da outra.
- **Eventos de domínio:** toda alteração passa por uma classe de ação e grava um evento (autor, antes e depois) na mesma transação. Esses eventos são a base para histórico, tempo real e desfazer nas próximas fases.
- **Permissões testadas por completo:** a matriz papel × permissão é reescrita nos testes e comparada com o banco. Regras de integridade, como nunca deixar um quadro sem gestor, valem até para o Administrador.
- **Fuso horário e idioma por pessoa:** tudo é gravado em UTC. "Atrasado" é calculado no fuso de quem vê, e as traduções usam o texto em português como chave, com um script que encontra chaves faltando ou sobrando.

## Resultado

O MVP está completo e navegável de ponta a ponta nos três idiomas, com testes em Pest cobrindo permissões, convites, desativação de contas e ordenação. Análise estática com Larastan e checagem de tipos com TypeScript rodam junto. As próximas fases já estão planejadas: tempo real com Laravel Reverb, comentários, etiquetas, checklists, lixeira e desfazer (Ctrl+Z).

## O que aprendi

1. Escrever as decisões antes do código, com o motivo de cada uma, economiza retrabalho e facilita voltar ao projeto depois.
2. Modelar movimentos como intenções, e não como estados, resolve concorrência sem travas complicadas.
3. Inertia + Vue dá a experiência de uma SPA sem a camada de API e de tokens.
4. Testar permissões como uma tabela, e não caso a caso, deixa claro o que cada papel pode fazer.

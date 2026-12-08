# Site Portfólio

```bash
npm run dev      # http://localhost:4321 (mostra rascunhos)
npm run build    # gera dist/ (sem rascunhos)
```

## Onde editar

| O quê | Arquivo |
|---|---|
| Nome, foto, links de contato, habilidades | `src/site.config.ts` |
| Frase, "sobre" e textos da interface (pt/en/es) | `src/i18n/ui.ts` |
| Projetos | `src/content/projects/<pt\|en\|es>/<slug>.md` (o mesmo slug nos 3 idiomas) |
| Imagens dos projetos | `src/assets/projects/` |
| Cores e visual | `src/styles/global.css` (variáveis no topo) |
| Imagem de prévia (WhatsApp/LinkedIn) | rode `python3 scripts/og.py` depois de trocar o nome |

Procure por `TODO` para achar tudo que falta preencher.

**Novo projeto:** copie `meu-jogo.md` nas 3 pastas de idioma, troque o texto e a capa. `draft: true` esconde do site publicado; `featured: true` deixa em destaque.

**Publicar** (quando tiver 3 projetos): trocar `site` em `astro.config.mjs` e subir no GitHub Pages.

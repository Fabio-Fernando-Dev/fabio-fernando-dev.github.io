import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Um arquivo por projeto por idioma: src/content/projects/<idioma>/<slug>.md
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      cover: image(),
      tags: z.array(z.string()).default([]),
      links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
      youtube: z.string().optional(), // só o ID do vídeo (o que vem depois de "v=")
      // Carrossel: só o caminho da imagem, ou { src, caption } para ter legenda
      gallery: z
        .array(z.union([image(), z.object({ src: image(), caption: z.string().optional() })]))
        .default([])
        .transform((list) => list.map((item) => ('width' in item ? { src: item, caption: undefined } : item))),
      // Campos abaixo valem para todos os idiomas: são lidos SÓ do arquivo em pt/.
      type: z.enum(['web', 'game', 'mobile', 'tool', 'other']).default('other'), // nomes em src/i18n/ui.ts
      // Destaque na página inicial e tamanho do card: small | medium | large (true = medium)
      featured: z
        .union([z.boolean(), z.enum(['small', 'medium', 'large'])])
        .default(false)
        .transform((v) => (v === true ? 'medium' : v || null)),
      order: z.number().default(0), // ordem dos destaques na página inicial (menor primeiro)
      rating: z.number().min(0).max(10).optional(), // sua nota: ordena a página de projetos, só aparece no "npm run dev"
      draft: z.boolean().default(false), // rascunho: aparece no "npm run dev", some no site publicado
    }),
});

export const collections = { projects };

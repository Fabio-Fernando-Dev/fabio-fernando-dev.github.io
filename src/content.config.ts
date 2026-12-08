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
      gallery: z.array(image()).default([]),
      featured: z.boolean().default(false),
      order: z.number().default(0), // menor aparece primeiro
      draft: z.boolean().default(false), // rascunho: aparece no "npm run dev", some no site publicado
    }),
});

export const collections = { projects };

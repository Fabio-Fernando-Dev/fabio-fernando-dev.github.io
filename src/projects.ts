import { getCollection } from 'astro:content';
import type { Lang } from './i18n/ui';

export const projectTypes = ['web', 'game', 'mobile', 'tool', 'other'] as const;

// Projetos de um idioma. Tipo, destaque, ordem e nota vêm sempre do arquivo em pt/.
export async function getProjects(lang: Lang) {
  const visible = (p: { data: { draft: boolean } }) => !(import.meta.env.PROD && p.data.draft);
  const all = await getCollection('projects', visible);
  const pt = new Map(all.filter((p) => p.id.startsWith('pt/')).map((p) => [p.id.slice(3), p.data]));
  return all
    .filter((p) => p.id.startsWith(`${lang}/`))
    .map((p) => {
      const slug = p.id.slice(lang.length + 1);
      const { type, featured, order, rating } = pt.get(slug) ?? p.data;
      return { ...p, slug, data: { ...p.data, type, featured, order, rating } };
    });
}

export type Project = Awaited<ReturnType<typeof getProjects>>[number];

// Destaques da página inicial, na ordem escolhida (campo order). A nota não entra aqui.
export const featuredProjects = (list: Project[]) =>
  list.filter((p) => p.data.featured).sort((a, b) => a.data.order - b.data.order);

// Página de projetos: maior nota primeiro; sem nota vai para o fim.
export const byRating = (list: Project[]) =>
  [...list].sort((a, b) => (b.data.rating ?? -1) - (a.data.rating ?? -1) || a.data.title.localeCompare(b.data.title));

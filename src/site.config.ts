import type { Lang } from './i18n/ui';

// Seus dados.
// Textos que mudam por idioma (frase, "sobre"...) ficam em src/i18n/ui.ts.

export const site = {
  name: 'Fabio Fernando',
  photo: null as string | null, // ex.: '/foto.jpg' (coloque o arquivo em public/)

  contact: [
    { label: 'E-mail', url: 'mailto:fabioschipiura@gmail.com' },
    { label: 'GitHub', url: 'https://github.com/Fabio-Fernando-Dev' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/fabio-schipiura-ba9048455/' },
    { label: 'itch.io', url: 'https://fabio-fernando-dev.itch.io/' },
    { label: 'WhatsApp', url: 'https://wa.me/5541985356555' }, 
  ],

  // [nome, ícone]. Nome que muda por idioma: { pt, en, es }.
  // Ícones: slug de https://simpleicons.org (ex.: "react"), ou um SVG seu em public/icons/ (ex.: "/icons/x.svg"). Sem ícone: ''.
  skills: {
    languages: [['TypeScript', 'typescript'], ['JavaScript', 'javascript'], ['PHP', 'php'], ['C#', 'dotnet']],
    web: [['Laravel', 'laravel'], ['Vue', 'vuedotjs'], ['React', 'react'], ['Tailwind', 'tailwindcss']],
    gamedev: [['Unity', 'unity'], ['Blender', 'blender'], ['FMOD', 'fmod'], [{ pt: 'Pacote Adobe', en: 'Adobe Suite', es: 'Paquete Adobe' }, '/icons/adobe.svg']],
    tools: [['Git', 'git'], ['Docker', 'docker'], ['Linux', 'linux'], ['MySQL', 'mysql']],
  } as Record<string, [string | Record<Lang, string>, string][]>,
};

export const githubUrl = site.contact.find((c) => c.label === 'GitHub')!.url;


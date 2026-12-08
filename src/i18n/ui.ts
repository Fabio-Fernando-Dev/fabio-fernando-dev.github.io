export const languages = { pt: 'Português', en: 'English', es: 'Español' };
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];

// Você escreve o português; en/es são traduções para revisar.
const pt = {
  role: 'Desenvolvedor Full-stack (Laravel + Vue) & Game Dev (Unity)',
  tagline: 'TODO: uma frase sobre o que você constrói.',
  about: 'TODO: um parágrafo sobre você: o que faz, o que te move, o que está estudando agora.',
  description: 'Portfólio de desenvolvimento full-stack e jogos.',
  contactText: 'Quer conversar sobre uma vaga ou um projeto? Me chame por aqui:',
  nav: { about: 'Sobre', skills: 'Habilidades', projects: 'Projetos', contact: 'Contato' },
  skillGroups: { languages: 'Linguagens', web: 'Web', gamedev: 'Game Dev & Arte', tools: 'Ferramentas & Dados' } as Record<string, string>,
  ctaGithub: 'Ver GitHub',
  ctaContact: 'Fale comigo',
  featured: 'Destaque',
  details: 'Ver detalhes',
  back: '← Voltar aos projetos',
  playVideo: 'Assistir vídeo',
  gallery: 'Imagens',
  theme: 'Alternar tema claro/escuro',
  language: 'Idioma',
};

const en: typeof pt = {
  role: 'Full-stack Developer (Laravel + Vue) & Game Dev (Unity)',
  tagline: 'TODO: one sentence about what you build.',
  about: 'TODO: a paragraph about you: what you do, what drives you, what you are learning now.',
  description: 'Full-stack and game development portfolio.',
  contactText: 'Want to talk about a role or a project? Reach me here:',
  nav: { about: 'About', skills: 'Skills', projects: 'Projects', contact: 'Contact' },
  skillGroups: { languages: 'Languages', web: 'Web', gamedev: 'Game Dev & Art', tools: 'Tools & Data' },
  ctaGithub: 'View GitHub',
  ctaContact: 'Get in touch',
  featured: 'Featured',
  details: 'View details',
  back: '← Back to projects',
  playVideo: 'Watch video',
  gallery: 'Images',
  theme: 'Toggle light/dark theme',
  language: 'Language',
};

const es: typeof pt = {
  role: 'Desarrollador Full-stack (Laravel + Vue) y Game Dev (Unity)',
  tagline: 'TODO: una frase sobre lo que construyes.',
  about: 'TODO: un párrafo sobre ti: qué haces, qué te motiva, qué estás aprendiendo ahora.',
  description: 'Portafolio de desarrollo full-stack y videojuegos.',
  contactText: '¿Quieres hablar sobre un puesto o un proyecto? Escríbeme aquí:',
  nav: { about: 'Sobre mí', skills: 'Habilidades', projects: 'Proyectos', contact: 'Contacto' },
  skillGroups: { languages: 'Lenguajes', web: 'Web', gamedev: 'Game Dev y Arte', tools: 'Herramientas y Datos' },
  ctaGithub: 'Ver GitHub',
  ctaContact: 'Contáctame',
  featured: 'Destacado',
  details: 'Ver detalles',
  back: '← Volver a proyectos',
  playVideo: 'Ver video',
  gallery: 'Imágenes',
  theme: 'Cambiar tema claro/oscuro',
  language: 'Idioma',
};

export const ui = { pt, en, es };

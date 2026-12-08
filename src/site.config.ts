// Seus dados. Troque tudo que tem TODO.
// Textos que mudam por idioma (frase, "sobre"...) ficam em src/i18n/ui.ts.

export const site = {
  name: 'TODO Seu Nome',
  photo: null as string | null, // ex.: '/foto.jpg' (coloque o arquivo em public/)

  contact: [
    { label: 'E-mail', url: 'mailto:TODO@email.com' },
    { label: 'GitHub', url: 'https://github.com/TODO' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/TODO' },
    { label: 'itch.io', url: 'https://TODO.itch.io' },
    { label: 'WhatsApp', url: 'https://wa.me/5541985356555' }, 
  ],

  // Ícones: slug de https://simpleicons.org (ex.: "react", "godotengine"). Sem ícone: deixe ''.
  skills: {
    frontend: [['TypeScript', 'typescript'], ['React', 'react'], ['HTML/CSS', 'html5']],
    backend: [['Node.js', 'nodedotjs'], ['PostgreSQL', 'postgresql']],
    gamedev: [['Godot', 'godotengine'], ['Unity', 'unity'], ['C#', '']],
    tools: [['Git', 'git'], ['Docker', 'docker'], ['Linux', 'linux']],
  } as Record<string, [string, string][]>,
};

export const githubUrl = site.contact.find((c) => c.label === 'GitHub')!.url;


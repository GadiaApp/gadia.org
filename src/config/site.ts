/** Identité et liens du site. Le logo se change dans src/assets/logo.svg et public/favicon.svg. */
export const site = {
  nom: 'Gadia',
  editeur: 'Valbion',
  licence: 'AGPL-3.0',
  github: 'https://github.com/GadiaApp',
  navigation: [
    { texte: 'Fonctionnalités', href: '/fonctionnalites' },
    { texte: 'Hébergement', href: '/hebergement' },
    { texte: 'Avancement', href: '/avancement' },
  ],
  legal: [
    { texte: 'Mentions légales', href: '/mentions-legales' },
    { texte: 'Confidentialité', href: '/confidentialite' },
  ],
} as const;

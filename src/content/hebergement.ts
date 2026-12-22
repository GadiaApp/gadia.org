/** Source : docs/presentation-gadia.md, sections 6 à 8. */
export const comparaison = [
  {
    sujet: 'Où',
    vous: 'Sur un serveur de l’établissement ou de son prestataire',
    nous: 'Sur nos serveurs',
  },
  {
    sujet: 'Installation',
    vous: 'Une commande, gadia install',
    nous: 'Création depuis Gadia Manager, notre outil de gestion',
  },
  {
    sujet: 'Adresse',
    vous: 'Celle que vous choisirez',
    nous: 'En gadia.net, ou votre propre domaine en option',
  },
  {
    sujet: 'Mises à jour',
    vous: 'Une commande, gadia update, avec retour arrière automatique',
    nous: 'Prises en charge par nous',
  },
  {
    sujet: 'Sauvegardes',
    vous: 'Automatiques chaque nuit et chiffrées, sous votre responsabilité',
    nous: 'Prises en charge par nous',
  },
  { sujet: 'Logiciel', vous: 'Le même', nous: 'Le même' },
];

export const installation = [
  {
    titre: 'Préparer le serveur',
    texte: 'Un serveur Linux avec Docker. PostgreSQL sera le seul service obligatoire.',
  },
  {
    titre: 'Installer',
    texte: 'Une seule commande installera l’instance de l’établissement et sa base de données.',
    commande: 'gadia install',
  },
  {
    titre: 'Mettre à jour',
    texte: 'Si une mise à jour échoue, Gadia reviendra automatiquement à la version précédente.',
    commande: 'gadia update',
  },
];

export const responsabilites = [
  { sujet: 'Traitement des données', vous: 'L’établissement', nous: 'L’établissement' },
  { sujet: 'Exploitation du serveur', vous: 'L’établissement', nous: 'Nous' },
  { sujet: 'Mises à jour', vous: 'L’établissement', nous: 'Nous' },
  { sujet: 'Sauvegardes', vous: 'L’établissement', nous: 'Nous' },
];

export const confidentialite = [
  'Une base de données séparée pour chaque établissement.',
  'Le moins de données possible : elles concernent surtout des mineurs.',
  'Des droits précis, un journal des accès et des durées de conservation.',
  'L’export et l’effacement des données.',
  'Gadia Manager, qui gérera l’infrastructure, ne contiendra aucune donnée d’élève.',
];

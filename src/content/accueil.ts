/** Textes de la page d'accueil. Source des faits : docs/presentation-gadia.md. */
export const accueil = {
  titrePage: 'Gadia, la vie scolaire dans un logiciel libre',
  description:
    'Gadia réunira l’emploi du temps, l’appel, les notes et les devoirs des collèges et lycées dans un seul logiciel libre. Projet en développement.',
  entete: {
    titre: 'La vie scolaire, dans un logiciel libre.',
    etat: 'En développement',
    texte:
      'Emploi du temps, appel, notes et devoirs : Gadia réunira le quotidien des collèges et lycées dans une seule application, hébergée où vous le décidez.',
    action: 'Suivre le projet sur GitHub',
    legende:
      'Maquette d’emploi du temps, noms fictifs. Le cours de maths du jeudi 10 h passe au vendredi 14 h.',
  },
  journee: {
    titre: 'Une journée avec Gadia',
    intro: 'Ces fonctions sont prévues et ne sont pas encore utilisables.',
    appel: {
      heure: '8 h',
      titre: 'L’appel sera fait avant que la classe ne soit assise.',
      texte:
        'Le professeur notera les absents et les retards. Nous visons moins de trente secondes. Sans réseau, l’appel sera gardé sur l’appareil et envoyé dès le retour de la connexion.',
    },
    deplacement: {
      heure: '10 h',
      titre: 'Les cours déplacés apparaîtront dans l’emploi du temps.',
      texte:
        'La personne qui gère l’emploi du temps verra les places possibles et les conflits, choisira, puis publiera. Élèves et professeurs consulteront la grille à jour.',
    },
    parent: {
      heure: '18 h',
      titre: 'Les parents consulteront les absences depuis leur téléphone.',
      texte:
        'La date, le cours concerné et le motif seront affichés au même endroit. Un parent pourra suivre plusieurs enfants scolarisés dans l’établissement.',
    },
  },
  profils: {
    titre: 'À qui s’adresse Gadia',
    liste: [
      {
        nom: 'Élève',
        texte: 'Voir vite son emploi du temps, ses devoirs et ses notes, surtout sur téléphone.',
        couleur: 'ciel',
      },
      {
        nom: 'Parent',
        texte: 'Trouver une information précise et suivre plusieurs enfants.',
        couleur: 'rose',
      },
      {
        nom: 'Professeur',
        texte: 'Saisir très vite l’appel, sur ordinateur ou sur téléphone.',
        couleur: 'soleil',
      },
      {
        nom: 'Vie scolaire',
        texte:
          'Traiter les absences et les retards de la journée, et suivre chaque situation individuelle.',
        couleur: 'prune',
      },
      {
        nom: 'Direction',
        texte:
          'Piloter avec des tableaux et des exports, régler l’établissement et choisir les modules à activer.',
        couleur: 'framboise',
      },
    ],
    note: 'Une même personne pourra cumuler des rôles, par exemple professeur et parent.',
  },
  emploi: {
    titre: 'L’emploi du temps, au cœur du projet',
    intro:
      'Essayez de déplacer le cours de maths de la 4e B. La grille indique les places libres et la raison de chaque conflit.',
    legende: 'Maquette, noms fictifs. Cette démonstration n’est pas l’application.',
    premiere: {
      titre: 'Première version',
      points: [
        'Consultation par élève, classe, professeur ou salle',
        'Import d’un emploi du temps existant',
        'Construction à la souris, conflits affichés',
        'Semaines A et B, versions et remplacements',
      ],
    },
    ensuite: {
      titre: 'Ensuite',
      points: [
        'Placement automatique des cours, avec moins de trous et des journées équilibrées',
        'Verrouillage de certains cours et recalcul du reste',
        'Explication claire quand une grille est impossible',
      ],
    },
    principe: 'Une préparation automatique, toujours modifiable',
    principeTexte:
      'Gadia cherchera une grille équilibrée, que l’établissement pourra modifier à la main avant de la valider.',
  },
  donnees: {
    titre: 'Vos données resteront celles de votre établissement',
    texte:
      'Une instance et une base de données pour chaque établissement, jamais mélangées. Le même logiciel dans les deux cas, avec un passage de l’un à l’autre prévu.',
    modes: [
      {
        nom: 'Chez vous',
        texte:
          'Sur un serveur de l’établissement ou de son prestataire. Vous choisirez l’adresse et assurerez l’exploitation, sauvegardes comprises.',
      },
      {
        nom: 'Chez nous',
        texte:
          'Sur nos serveurs. Nous prendrons en charge les mises à jour et les sauvegardes. Cette offre n’est pas encore ouverte.',
      },
    ],
    lien: 'Comparer les deux hébergements',
  },
  libre: {
    titre: 'Un logiciel libre',
    texte:
      'L’application, le serveur, le design system et les outils de déploiement sont publiés sous licence AGPL-3.0. Chacun peut les lire, les modifier et les redistribuer, dans les conditions de cette licence.',
    exception:
      'Une exception : le futur moteur de calcul automatique des emplois du temps n’est pas open source. Sans lui, l’import et la construction à la main resteront disponibles.',
    lien: 'Lire le code sur GitHub',
  },
  avancement: {
    titre: 'Où en est le projet',
    texte:
      'Aucune fonction scolaire n’est encore utilisable. Nous construisons les fondations : l’installation, la mise à jour et la sauvegarde.',
    lien: 'Voir toutes les étapes',
  },
} as const;

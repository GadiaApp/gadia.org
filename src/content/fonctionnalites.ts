/**
 * Fonctions annoncées, avec leur statut. Source : docs/presentation-gadia.md, section 4.
 * Ne jamais ajouter un point « À confirmer ».
 */
export interface Groupe {
  id: string;
  titre: string;
  texte: string;
  premiere?: string[];
  ensuite?: string[];
  note?: string;
}

export const groupes: Groupe[] = [
  {
    id: 'emploi-du-temps',
    titre: 'Emploi du temps',
    texte:
      'L’une des fonctions majeures de Gadia. La préparation automatique viendra après la première version.',
    premiere: [
      'Consultation par élève, classe, professeur ou salle',
      'Import d’un emploi du temps existant',
      'Construction à la souris, avec les places possibles et les conflits',
      'Semaines A et B, versions, publication et remplacements',
    ],
    ensuite: [
      'Placement automatique : moins de trous, journées équilibrées, vœux des professeurs',
      'Cours verrouillés et recalcul du reste',
      'Comparaison de variantes, et explication quand une grille est impossible',
      'Répartition des professeurs, puis choix des salles',
      'Constitution des classes selon le niveau, les options, les élèves à séparer et l’équilibre',
    ],
    note: 'Tout résultat restera modifiable à la main.',
  },
  {
    id: 'appel',
    titre: 'Appel et absences',
    texte: 'La saisie en classe et le suivi des absences par la vie scolaire.',
    premiere: [
      'Appel rapide, y compris sans réseau, avec synchronisation ensuite',
      'Absences, retards, exclusions de cours et dispenses',
      'Motifs, justificatifs et alertes selon les règles de l’établissement',
      'Historique complet des modifications',
    ],
  },
  {
    id: 'notes',
    titre: 'Notes et bulletins',
    texte: 'Notes et compétences, seules ou ensemble, y compris pour une même évaluation.',
    ensuite: [
      'Barèmes variables, coefficients, moyennes et appréciations',
      'Compétences sur quatre niveaux et bilans de fin de cycle',
      'Conseils de classe et verrouillage des saisies',
      'Bulletins PDF accessibles et archivables',
    ],
  },
  {
    id: 'devoirs',
    titre: 'Devoirs et communication',
    texte: 'Le travail à faire et les échanges, au même endroit que l’emploi du temps.',
    ensuite: ['Cahier de textes et devoirs', 'Messagerie', 'Informations, sondages, notifications'],
  },
  {
    id: 'entre-eleves',
    titre: 'Entre élèves',
    texte: 'Des fonctions sociales limitées à l’emploi du temps.',
    ensuite: [
      'Liste d’amis, sur invitation',
      'Emploi du temps d’un ami, pour repérer les heures libres en commun',
    ],
    note: 'Un ami verra uniquement les cours. Les notes, les absences et les sanctions ne pourront pas être partagées.',
  },
  {
    id: 'quotidien',
    titre: 'Vie de l’établissement',
    texte: 'Des modules à activer selon vos besoins.',
    ensuite: [
      'Punitions et sanctions',
      'Demi-pension et réservation de repas',
      'Stages et conventions',
      'CDI',
      'Réservation de salles',
      'Infirmerie, après une étude juridique car elle touche à des données de santé',
    ],
  },
  {
    id: 'comptes',
    titre: 'Comptes, droits et structure',
    texte:
      'Chaque personne verra ce qui la concerne. Les droits tiendront compte de l’autorité parentale, qu’elle soit partagée, partielle ou retirée.',
    premiere: [
      'Connexion, double authentification et gestion des sessions',
      'Cumul de rôles, droits par classe, groupe ou élève, délégation',
      'Journal des accès et des modifications',
      'Sites, années, périodes, classes, groupes, professeurs, responsables et salles',
      'Import des données existantes',
    ],
    ensuite: ['Connexion par les ENT et les services d’identité académiques'],
  },
  {
    id: 'ouverture',
    titre: 'Ouverture vers d’autres outils',
    texte: 'L’import et l’export des données de l’établissement.',
    ensuite: [
      'Reprise des données de l’ancien logiciel',
      'Export complet pour un établissement qui quitte Gadia',
      'Export des emplois du temps vers un agenda (iCalendar)',
      'API publique documentée',
    ],
  },
];

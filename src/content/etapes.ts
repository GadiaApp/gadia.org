/** Étapes de construction. Pour mettre le site à jour, changer seulement `statut`. Jamais de date. */
export type Statut = 'terminé' | 'en cours' | 'à venir';

export interface Etape {
  titre: string;
  statut: Statut;
}

export const etapes: Etape[] = [
  { titre: 'Socle, installation et sauvegardes', statut: 'en cours' },
  { titre: 'Comptes et droits', statut: 'à venir' },
  { titre: 'Structure de l’établissement', statut: 'à venir' },
  { titre: 'Emploi du temps manuel', statut: 'à venir' },
  { titre: 'Appel et assiduité, puis premier essai en établissement', statut: 'à venir' },
  { titre: 'Calcul automatique de l’emploi du temps', statut: 'à venir' },
  { titre: 'Classes, groupes et services', statut: 'à venir' },
  { titre: 'Offre hébergée et Gadia Manager', statut: 'à venir' },
  { titre: 'Notes, compétences et bulletins', statut: 'à venir' },
  { titre: 'Devoirs, communication et fonctions sociales', statut: 'à venir' },
  { titre: 'Autres modules, échanges avec l’extérieur', statut: 'à venir' },
];

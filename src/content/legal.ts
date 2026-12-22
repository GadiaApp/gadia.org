/**
 * Informations légales. `null` signifie « à fournir par l'auteur » : ne jamais inventer une valeur.
 * Une compilation avec PUBLIC_EN_LIGNE=1 échoue tant qu'il en manque une.
 */
export const legal: Record<string, { libelle: string; valeur: string | null }> = {
  editeur: { libelle: 'Éditeur', valeur: 'Valbion' },
  statut: { libelle: 'Forme juridique', valeur: null },
  adresse: { libelle: 'Adresse', valeur: null },
  contact: { libelle: 'Contact', valeur: 'contact@valbion.com' },
  directeur: { libelle: 'Directeur de la publication', valeur: 'Lucas ESPIET, président' },
};

export const hebergeur = {
  nom: 'GitHub Pages, GitHub, Inc.',
  adresse: '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis',
};

const manquants = Object.values(legal).filter(({ valeur }) => valeur === null);
if (import.meta.env.PUBLIC_EN_LIGNE && manquants.length > 0) {
  throw new Error(
    `Mentions légales incomplètes : ${manquants.map(({ libelle }) => libelle).join(', ')}`,
  );
}

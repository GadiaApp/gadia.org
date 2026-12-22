# gadia.org

Site de présentation de [Gadia](https://github.com/GadiaApp), logiciel libre de gestion de la vie scolaire. L'application se trouve dans le dépôt `gadia`.

Site statique : Astro, TypeScript et Tailwind CSS.

```bash
bun install
bun run dev      # aperçu local
bun run build    # site dans dist/
bun run check    # types
bun run format   # mise en forme
bun run links    # liens internes, après build
```

## Modifier le site

| Pour changer               | Fichier                                       |
| -------------------------- | --------------------------------------------- |
| Nom, liens, navigation     | `src/config/site.ts`                          |
| Logo                       | `src/assets/logo.svg` et `public/favicon.svg` |
| Avancement du projet       | `src/content/etapes.ts`                       |
| Fonctionnalités et statuts | `src/content/fonctionnalites.ts`              |
| Mentions légales           | `src/content/legal.ts`                        |
| Couleurs et polices        | `src/styles/global.css`                       |

Ne rien annoncer qui n'existe pas : écrire au futur, sans date, et garder les statuts à jour.

## Avant la mise en ligne

Compiler avec `PUBLIC_EN_LIGNE=1 bun run build` : la commande échoue tant que les mentions légales sont incomplètes.

## Licence

AGPL-3.0

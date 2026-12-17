# Codebase Audit: portfolio · performance

Chaque carte recherche sa position avec indexOf alors que plain ignore cet index (`poster.tsx:38`).

- **Date**: 2026_12_17
- **Scope**: portfolio · e123ca4 · performance
- **Health**: good
- **Findings**: 0 critical, 0 major, 2 minor

## Findings

Priorité selon le risque pour ce dépôt. 🟡 à traiter prochainement, 🟢 entretien. S sous une heure, M sous une journée.

| Sev | Category | Location | Issue | Suggested fix | Effort |
| --- | --- | --- | --- | --- | --- |
| 🟢 | performance | `src/components/projects/catalog.tsx:182` | P1 — Chaque carte recherche sa position avec indexOf alors que plain ignore cet index (`poster.tsx:38`). | Rendre index facultatif en mode plain et omettre la recherche. Vérifier les couleurs de l’accueil. | S |
| 🟢 | performance | `src/components/seo/entry-share-image.tsx:51` | P2 — Les images des projets demandent le plan MDX alors que seule la veille utilise les minutes à la ligne 57. | Réserver getOutline à la veille et contrôler les deux types d’image. | S |

## Top actions

1. **P1** — Rendre index facultatif en mode plain et omettre la recherche. Vérifier les couleurs de l’accueil. (refactor)
2. **P2** — Réserver getOutline à la veille et contrôler les deux types d’image. (refactor)

## Coverage

- **Scanned**: performance
- **performance** — Parcours du catalogue, cache MDX, génération des images et ressources publiques. Les trois projets actuels limitent le gain attendu.

- **Skipped**: no profiler, static heuristics only. Aucune lenteur mesurée.

# Codebase Audit: portfolio · architecture

La documentation associe cover à l’affiche et les documents aux deux collections. La page projet rend seulement une synthèse (`src/app/projets/[slug]/page.tsx:41`).

- **Date**: 2026_12_17
- **Scope**: portfolio · e123ca4 · architecture
- **Health**: good
- **Findings**: 0 critical, 0 major, 2 minor

## Findings

Priorité selon le risque pour ce dépôt. 🟡 à traiter prochainement, 🟢 entretien. S sous une heure, M sous une journée.

| Sev | Category | Location | Issue | Suggested fix | Effort |
| --- | --- | --- | --- | --- | --- |
| 🟢 | architecture | `aidd_docs/memory/architecture.md:31` | A1 — La documentation associe cover à l’affiche et les documents aux deux collections. La page projet rend seulement une synthèse (`src/app/projets/[slug]/page.tsx:41`). | Documenter séparément les champs affichés par les projets, la veille et les images de partage. | S |
| 🟢 | architecture | `src/app/projets/[slug]/page.tsx:9` | A2 — Les projets importent les paramètres, métadonnées et le rendu d’attente depuis le fichier qui rend les articles de veille (`entry-page.tsx:149`). | Lors de la prochaine évolution, isoler les fonctions communes aux routes et laisser le rendu de veille dans son composant. | M |

## Top actions

1. **A1** — Documenter séparément les champs affichés par les projets, la veille et les images de partage. (documentation)
2. **A2** — Lors de la prochaine évolution, isoler les fonctions communes aux routes et laisser le rendu de veille dans son composant. (refactor)

## Coverage

- **Scanned**: architecture
- **architecture** — Comparaison des routes, imports, modèles et frontières client-serveur avec `aidd_docs/memory/architecture.md` et `codebase-map.md`. Les trois projets actuels sont en cours.

- **Skipped**: Aucun diagramme C4 ni ADR distinct identifié.

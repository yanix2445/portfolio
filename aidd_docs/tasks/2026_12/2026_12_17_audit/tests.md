# Codebase Audit: portfolio · tests

Le catalogue et les fiches imposent « En cours » même après publication d’un projet. Voir aussi `entry.spec.ts:31` et `site.spec.ts:64`.

- **Date**: 2026_12_17
- **Scope**: portfolio · e123ca4 · tests
- **Health**: good
- **Findings**: 0 critical, 1 major, 1 minor

## Findings

Priorité selon le risque pour ce dépôt. 🟡 à traiter prochainement, 🟢 entretien. S sous une heure, M sous une journée.

| Sev | Category | Location | Issue | Suggested fix | Effort |
| --- | --- | --- | --- | --- | --- |
| 🟡 | tests | `tests/e2e/projects.spec.ts:15` | T1 — Le catalogue et les fiches imposent « En cours » même après publication d’un projet. Voir aussi `entry.spec.ts:31` et `site.spec.ts:64`. | Tester les trois statuts sur des données fixes et comparer le badge de chaque fiche à celui du catalogue. | M |
| 🟢 | tests | `tests/e2e/home.spec.ts:180` | T2 — Plusieurs tests dépendent du nombre exact de conteneurs .pin-spacer créés par GSAP. | Garder un contrôle du nettoyage des animations et préférer les positions visibles pour les scénarios de lecture. | M |

## Top actions

1. **T1** — Tester les trois statuts sur des données fixes et comparer le badge de chaque fiche à celui du catalogue. (test)
2. **T2** — Garder un contrôle du nettoyage des animations et préférer les positions visibles pour les scénarios de lecture. (test)

## Coverage

- **Scanned**: tests
- **tests** — 82 tests Vitest réussis dans 11 fichiers. Inspection des scénarios Playwright, des tests visuels et des deux exclusions conditionnelles motivées du catalogue.

- **Skipped**: no coverage tool, static inspection only pour la couverture. Playwright et comparaisons visuelles non relancés. Les anciens échecs Portly ne prouvent pas une régression actuelle.

# Codebase Audit: portfolio · dependencies

Trois avis sur cross-spawn 7.0.6 via ESLint, dont [un critique sous Windows](https://github.com/advisories/GHSA-ghv9-86vm-4v8m). Exposition du site non établie.

- **Date**: 2026_12_17
- **Scope**: portfolio · e123ca4 · dependencies
- **Health**: good
- **Findings**: 0 critical, 2 major, 0 minor

## Findings

Priorité selon le risque pour ce dépôt. 🟡 à traiter prochainement, 🟢 entretien. S sous une heure, M sous une journée.

| Sev | Category | Location | Issue | Suggested fix | Effort |
| --- | --- | --- | --- | --- | --- |
| 🟡 | dependencies | `pnpm-lock.yaml:2565` | D1 — Trois avis sur cross-spawn 7.0.6 via ESLint, dont [un critique sous Windows](https://github.com/advisories/GHSA-ghv9-86vm-4v8m). Exposition du site non établie. | Actualiser vers une résolution compatible ≥ 7.1.1 puis relancer lint et audit. | S |
| 🟡 | dependencies | `pnpm-lock.yaml:3670` | D2 — Trois avis sur minimatch dans les outils shadcn et ESLint. Plusieurs versions coexistent, dont 11.0.9 à la ligne 3674. | Mettre à jour les dépendances parentes, vérifier chaque branche avec pnpm why et relancer pnpm audit. Éviter de forcer une version majeure globale. | M |

## Top actions

1. **D1** — Actualiser vers une résolution compatible ≥ 7.1.1 puis relancer lint et audit. (maintenance)
2. **D2** — Mettre à jour les dépendances parentes, vérifier chaque branche avec pnpm why et relancer pnpm audit. Éviter de forcer une version majeure globale. (maintenance)

## Coverage

- **Scanned**: dependencies
- **dependencies** — Manifeste, versions installées, empreintes et dépendances transitives. `pnpm audit` signale 1 alerte critique, 2 élevées, 2 modérées et 1 faible. `pnpm audit --prod` n’en signale aucune. Les priorités ci-dessus tiennent compte de l’usage local. `pnpm outdated` indique aussi des mises à jour disponibles. Aucun paquet direct manifestement inutile. `shadcn` fournit du CSS et les deux versions de TypeScript ont des rôles distincts.

- **Skipped**: Conformité juridique non évaluée, aucune liste de licences autorisées trouvée. Licences spécifiques chez GSAP et Cal.com.

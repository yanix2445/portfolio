# Codebase Audit: portfolio · code-quality

CONTEXT_ORDER, DOMAIN_ORDER et FEATURED_COUNT ne sont lus que dans leur module. Même constat pour Act et SheetRow dans profile.ts.

- **Date**: 2026_12_17
- **Scope**: portfolio · e123ca4 · code-quality
- **Health**: good
- **Findings**: 0 critical, 0 major, 2 minor

## Findings

Priorité selon le risque pour ce dépôt. 🟡 à traiter prochainement, 🟢 entretien. S sous une heure, M sous une journée.

| Sev | Category | Location | Issue | Suggested fix | Effort |
| --- | --- | --- | --- | --- | --- |
| 🟢 | code-quality | `src/lib/projects.ts:54` | C1 — CONTEXT_ORDER, DOMAIN_ORDER et FEATURED_COUNT ne sont lus que dans leur module. Même constat pour Act et SheetRow dans profile.ts. | Retirer uniquement les mots-clés export concernés et vérifier les types. | S |
| 🟢 | code-quality | `src/lib/projects.ts:115` | C2 — La copie de cover dans Project ne sert qu’au contrat testé dans `tests/unit/content.test.ts:131`. Les images et données structurées lisent metadata.cover. | Retirer la copie et adapter le test. Conserver la métadonnée et les images de partage. | S |

## Top actions

1. **C1** — Retirer uniquement les mots-clés export concernés et vérifier les types. (refactor)
2. **C2** — Retirer la copie et adapter le test. Conserver la métadonnée et les images de partage. (refactor)

## Coverage

- **Scanned**: code-quality
- **code-quality** — Références dans src, scripts et tests, duplication, exports, gestion des erreurs et marqueurs de dette. ESLint et tsc passent avec noUnusedLocals et noUnusedParameters. Les exports conventionnels Next et MDX sont exclus des suppressions.

- **Skipped**: Pas d’analyseur spécialisé des exports inutilisés installé. Vérification par recherche des usages.

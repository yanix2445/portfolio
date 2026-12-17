# Review: mobile-portfolio

## Round 1

- Diff: `84b7ed9...d49b40d`
- Uncommitted changes: yes
- Axes: code, functional, relevancy
- Verdict: approve, because the mobile layout meets the agreed criteria and all five checks passed.

### Criteria

- [x] Le premier écran montre le portrait, le nom sur une ligne, le métier et les trois actions en portrait et en paysage — `tests/e2e/home.spec.ts:451`, six formats testés.
- [x] Le parcours suit directement le premier écran et chaque étape se déplie au toucher — `tests/e2e/home.spec.ts:498`.
- [x] Les trois projets et le lien vers le catalogue restent accessibles — `src/components/home/bill-section.tsx:30` et suite Playwright, round 1.
- [x] Les huit domaines restent visibles et les termes clés sont en semi-gras crème — `tests/e2e/home.spec.ts:514`.
- [x] Les certifications restent regroupées par organisme — `tests/e2e/home.spec.ts:540`.
- [x] Les trois actions de la conclusion restent disponibles — `src/components/home/finale-section.tsx:49`.
- [x] La lecture reste possible sans JavaScript et les contrôles sur ordinateur passent — `tests/e2e/home.spec.ts:552`, round 1 de vérification, 82 tests unitaires et 93 tests Chromium réussis.

### Assumptions

- La référence locale précède main de deux commits sans différence de fichiers — vérifié par comparaison GitHub entre `d49b40d` et `84b7ed9`. La revue porte sur les 21 fichiers modifiés localement.
- La réservation conserve son lien de secours sans JavaScript — vérifié dans `src/components/contact/book-call-link.tsx:56`.
- Les animations de défilement restent limitées aux écrans adaptés et tiennent compte de la réduction de mouvement — vérifié dans `src/components/animations/gsap.ts:17`.

### Findings

- `aidd_docs/memory/design.md:36` : la documentation cite encore `NARROW`, supprimé dans `src/components/animations/gsap.ts:17` → actualiser les descriptions des animations, de la navigation et du synopsis mobiles — 🟢 minor

### Limits

- Vérifications de rendu sur Chromium en émulation — un contrôle sur iPhone physique permettrait de confirmer le comportement dans Safari.

## Round 2

- Diff: `84b7ed9...eebfaf8`
- Uncommitted changes: yes
- Axes: functional, relevancy
- Verdict: approve, because the mobile documentation matches the implementation and Yanis confirmed the layout on his iPhone.

### Criteria

- [x] Le point mineur du premier passage est résolu. La documentation distingue les animations de l’accueil et du catalogue, précise le comportement de la navigation et explique quand le synopsis est masqué — `aidd_docs/memory/design.md:36`, `aidd_docs/memory/design.md:50`, `aidd_docs/memory/design.md:70`.
- [x] Yanis a testé la refonte sur son iPhone et validé le rendu le 17 décembre 2026 — `aidd_docs/memory/testing.md:27`.

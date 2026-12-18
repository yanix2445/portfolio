# Review: projets-mobile

## Round 1

- Diff: `origin/main...abd902f`
- Uncommitted changes: yes
- Axes: code, functional, relevancy
- Verdict: approve, because the catalog uses only published projects, preserves the approved mobile interactions and passes all five project checks.

### Criteria

- [x] Le catalogue utilise les trois fiches MDX en développement et en production. La branche de démonstration et ses illustrations ont été supprimées. Le compteur affiche 3 — `src/app/projets/page.tsx:18`, `tests/e2e/projects.spec.ts:161`.
- [x] Active Directory reste à la une. Proxmox & Docker et AppKite occupent la rangée suivante — `src/components/projects/mobile-catalog.tsx:152` et contrôle local sur WebKit et Chromium.
- [x] Les trois affiches ouvrent le bon aperçu, puis la fiche correspondante. Le retour conserve la sélection. Les liens fonctionnent aussi sans JavaScript — `src/components/projects/mobile-catalog.tsx:35`, `tests/e2e/projects.spec.ts:128` et `tests/e2e/projects.spec.ts:194`.
- [x] La navigation mobile reste opaque, les filtres annoncent le nombre de résultats et la fermeture annule les choix en attente — `tests/e2e/projects.spec.ts:141`, `tests/e2e/projects.spec.ts:216` et `tests/e2e/projects.spec.ts:251`.
- [x] Le rendu du catalogue à 768 et 1 440 px est identique aux captures de référence. Les cinq largeurs mobiles vérifiées entre 320 et 767 px ne présentent aucun débordement horizontal — comparaison locale sur la version revue.
- [x] Le typage, le lint, les 82 tests unitaires, le build et les 99 tests de navigation ont réussi — `assert.md`, round 1.

### Assumptions

- La sélection de la une reste pilotée par les métadonnées des fiches. Le catalogue ne fixe aucune limite au nombre de projets — vérifié dans `src/lib/content.ts:104` et `src/components/projects/mobile-catalog.tsx:152`.
- L’hôte Wi-Fi est facultatif et limité au développement. Le fichier contenant la valeur locale est ignoré par Git — vérifié dans `next.config.ts:5`, `next.config.ts:47` et avec `git check-ignore`.

### Limits

- La dernière vérification mobile utilise WebKit et Chromium en émulation via le réseau local. Le retrait des exemples n’a pas été retesté sur un iPhone physique.

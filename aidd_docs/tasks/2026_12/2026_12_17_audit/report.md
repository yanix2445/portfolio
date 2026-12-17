# Codebase Audit: portfolio · report

**Bilan après nettoyage** — Les 11 points ci-dessous ont été traités. Le tableau et les limites de couverture décrivent la version initiale `e123ca4`. Les numéros de ligne se rapportent à cette version.

- **D1, D2** — Mise à jour de shadcn vers 4.24.1, cross-spawn vers 7.1.2 et minimatch vers 11.0.13 sur les branches concernées. Installation avec verrouillage et audits complet et production réussis. Les avertissements de compatibilité des plugins ESLint et de TypeScript natif subsistent.
- **U1** — Le formulaire confirme l’envoi sans garantir la réception du second e-mail. Le test simulant son refus reste passant.
- **T1, T2** — Les tests comparent les statuts des cartes et des fiches. Les scénarios de lecture de l’accueil attendent le synopsis au lieu de compter les conteneurs GSAP. Les contrôles de démontage restent en place.
- **C1, C2, P1, P2** — Exports internes et copie de couverture retirés, index inutile et lecture du plan des projets évités.
- **A1, A2** — Documentation alignée et logique commune des routes extraite dans `entry-route.tsx`.
- **Validation** — 82 tests unitaires et 84 tests Chromium réussis, build de production, TypeScript et ESLint validés. Huit captures identiques à 390 et 1440 px, animations réduites, sur l’accueil, le catalogue, AppKite et la veille.

Trois mesures à envisager si le contenu augmente, par ordre de priorité

1. Mesurer le poids des données envoyées au catalogue avant de réduire les champs transmis.
2. Chronométrer la génération des images de partage avant de mutualiser les lectures de polices et du portrait.
3. Profiler le filtrage sur un catalogue volumineux avant de mettre en cache les listes de domaines et de cadres.

- **Date**: 2026_12_17
- **Scope**: portfolio · e123ca4 · report
- **Health**: good
- **Findings**: 0 critical, 4 major, 7 minor

## Findings

Priorité selon le risque pour ce dépôt. 🟡 à traiter prochainement, 🟢 entretien. S sous une heure, M sous une journée.

| Sev | Category | Location | Issue | Suggested fix | Effort |
| --- | --- | --- | --- | --- | --- |
| 🟡 | dependencies | `pnpm-lock.yaml:2565` | D1 — Trois avis sur cross-spawn 7.0.6 via ESLint, dont [un critique sous Windows](https://github.com/advisories/GHSA-ghv9-86vm-4v8m). Exposition du site non établie. | Actualiser vers une résolution compatible ≥ 7.1.1 puis relancer lint et audit. | S |
| 🟡 | ui | `src/lib/contact.ts:48` | U1 — Le formulaire promet un e-mail même si Resend refuse la confirmation (`src/lib/resend.ts:74–79`). | Afficher « Message envoyé. Je vous répondrai sous 48 à 72 h. » et tester le refus du second envoi sans inviter à renvoyer le formulaire. | S |
| 🟡 | tests | `tests/e2e/projects.spec.ts:15` | T1 — Le catalogue et les fiches imposent « En cours » même après publication d’un projet. Voir aussi `entry.spec.ts:31` et `site.spec.ts:64`. | Tester les trois statuts sur des données fixes et comparer le badge de chaque fiche à celui du catalogue. | M |
| 🟡 | dependencies | `pnpm-lock.yaml:3670` | D2 — Trois avis sur minimatch dans les outils shadcn et ESLint. Plusieurs versions coexistent, dont 11.0.9 à la ligne 3674. | Mettre à jour les dépendances parentes, vérifier chaque branche avec pnpm why et relancer pnpm audit. Éviter de forcer une version majeure globale. | M |
| 🟢 | performance | `src/components/projects/catalog.tsx:182` | P1 — Chaque carte recherche sa position avec indexOf alors que plain ignore cet index (`poster.tsx:38`). | Rendre index facultatif en mode plain et omettre la recherche. Vérifier les couleurs de l’accueil. | S |
| 🟢 | performance | `src/components/seo/entry-share-image.tsx:51` | P2 — Les images des projets demandent le plan MDX alors que seule la veille utilise les minutes à la ligne 57. | Réserver getOutline à la veille et contrôler les deux types d’image. | S |
| 🟢 | code-quality | `src/lib/projects.ts:54` | C1 — CONTEXT_ORDER, DOMAIN_ORDER et FEATURED_COUNT ne sont lus que dans leur module. Même constat pour Act et SheetRow dans profile.ts. | Retirer uniquement les mots-clés export concernés et vérifier les types. | S |
| 🟢 | code-quality | `src/lib/projects.ts:115` | C2 — La copie de cover dans Project ne sert qu’au contrat testé dans `tests/unit/content.test.ts:131`. Les images et données structurées lisent metadata.cover. | Retirer la copie et adapter le test. Conserver la métadonnée et les images de partage. | S |
| 🟢 | architecture | `aidd_docs/memory/architecture.md:31` | A1 — La documentation associe cover à l’affiche et les documents aux deux collections. La page projet rend seulement une synthèse (`src/app/projets/[slug]/page.tsx:41`). | Documenter séparément les champs affichés par les projets, la veille et les images de partage. | S |
| 🟢 | architecture | `src/app/projets/[slug]/page.tsx:9` | A2 — Les projets importent les paramètres, métadonnées et le rendu d’attente depuis le fichier qui rend les articles de veille (`entry-page.tsx:149`). | Lors de la prochaine évolution, isoler les fonctions communes aux routes et laisser le rendu de veille dans son composant. | M |
| 🟢 | tests | `tests/e2e/home.spec.ts:180` | T2 — Plusieurs tests dépendent du nombre exact de conteneurs .pin-spacer créés par GSAP. | Garder un contrôle du nettoyage des animations et préférer les positions visibles pour les scénarios de lecture. | M |

## Top actions

1. **D1** — Actualiser vers une résolution compatible ≥ 7.1.1 puis relancer lint et audit. (maintenance)
2. **U1** — Afficher « Message envoyé. Je vous répondrai sous 48 à 72 h. » et tester le refus du second envoi sans inviter à renvoyer le formulaire. (interface)
3. **T1** — Tester les trois statuts sur des données fixes et comparer le badge de chaque fiche à celui du catalogue. (test)
4. **D2** — Mettre à jour les dépendances parentes, vérifier chaque branche avec pnpm why et relancer pnpm audit. Éviter de forcer une version majeure globale. (maintenance)
5. **P1** — Rendre index facultatif en mode plain et omettre la recherche. Vérifier les couleurs de l’accueil. (refactor)
6. **P2** — Réserver getOutline à la veille et contrôler les deux types d’image. (refactor)

## Coverage

- **Scanned**: dependencies, ui, tests, architecture, performance, code-quality, security
- **dependencies** — Manifeste, versions installées, empreintes et dépendances transitives. `pnpm audit` signale 1 alerte critique, 2 élevées, 2 modérées et 1 faible. `pnpm audit --prod` n’en signale aucune. Les priorités ci-dessus tiennent compte de l’usage local. `pnpm outdated` indique aussi des mises à jour disponibles. Aucun paquet direct manifestement inutile. `shadcn` fournit du CSS et les deux versions de TypeScript ont des rôles distincts.
- **ui** — États du formulaire, erreurs liées aux champs, navigation, filtres, compteur et grille responsive.
- **tests** — 82 tests Vitest réussis dans 11 fichiers. Inspection des scénarios Playwright, des tests visuels et des deux exclusions conditionnelles motivées du catalogue.
- **architecture** — Comparaison des routes, imports, modèles et frontières client-serveur avec `aidd_docs/memory/architecture.md` et `codebase-map.md`. Les trois projets actuels sont en cours.
- **performance** — Parcours du catalogue, cache MDX, génération des images et ressources publiques. Les trois projets actuels limitent le gain attendu.
- **code-quality** — Références dans src, scripts et tests, duplication, exports, gestion des erreurs et marqueurs de dette. ESLint et tsc passent avec noUnusedLocals et noUnusedParameters. Les exports conventionnels Next et MDX sont exclus des suppressions.
- **security** — Contrôles du formulaire côté serveur, Turnstile, signature du webhook Resend, échappement HTML et JSON-LD, validation des slugs et recherche de motifs de secrets. Aucun défaut confirmé dans les contrôles examinés.

- **Skipped**: Conformité juridique non évaluée, aucune liste de licences autorisées trouvée. Licences spécifiques chez GSAP et Cal.com. no url provided, runtime a11y pass skipped, static inspection only. Contrastes et rendu réel non mesurés. no coverage tool, static inspection only pour la couverture. Playwright et comparaisons visuelles non relancés. Les anciens échecs Portly ne prouvent pas une régression actuelle. Aucun diagramme C4 ni ADR distinct identifié. no profiler, static heuristics only. Aucune lenteur mesurée. Pas d’analyseur spécialisé des exports inutilisés installé. Vérification par recherche des usages. Pas de test intrusif, d’examen des secrets déployés ou de l’historique Git.

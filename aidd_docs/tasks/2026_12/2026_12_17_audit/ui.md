# Codebase Audit: portfolio · ui

Le formulaire promet un e-mail même si Resend refuse la confirmation (`src/lib/resend.ts:74–79`).

- **Date**: 2026_12_17
- **Scope**: portfolio · e123ca4 · ui
- **Health**: good
- **Findings**: 0 critical, 1 major, 0 minor

## Findings

Priorité selon le risque pour ce dépôt. 🟡 à traiter prochainement, 🟢 entretien. S sous une heure, M sous une journée.

| Sev | Category | Location | Issue | Suggested fix | Effort |
| --- | --- | --- | --- | --- | --- |
| 🟡 | ui | `src/lib/contact.ts:48` | U1 — Le formulaire promet un e-mail même si Resend refuse la confirmation (`src/lib/resend.ts:74–79`). | Afficher « Message envoyé. Je vous répondrai sous 48 à 72 h. » et tester le refus du second envoi sans inviter à renvoyer le formulaire. | S |

## Top actions

1. **U1** — Afficher « Message envoyé. Je vous répondrai sous 48 à 72 h. » et tester le refus du second envoi sans inviter à renvoyer le formulaire. (interface)

## Coverage

- **Scanned**: ui
- **ui** — États du formulaire, erreurs liées aux champs, navigation, filtres, compteur et grille responsive.

- **Skipped**: no url provided, runtime a11y pass skipped, static inspection only. Contrastes et rendu réel non mesurés.

# Simulation des agents métier

## Stack retenue

Simulation locale, versionnée et reproductible :

- skills exécutables sous forme de `SKILL.md` dans `founder_os/skills/` ;
- instructions dans `docs/agent-cards/` ;
- mémoire Markdown sélective dans `vault/` ;
- sorties de dry-run immuables dans `evidence/runs/` ;
- Git pour relire, comparer et annuler les changements.

Aucun agent ne possède d'accès direct à l'email, au CRM, à la banque, à la comptabilité ou au déploiement.

## Protocole d'exécution

1. Choisir une fiche agent selon la demande.
2. Charger le `SKILL.md` principal et les seules sources autorisées.
3. Remplacer les données personnelles par un scénario fictif pour les tests.
4. Exécuter les instructions de la fiche sans appeler d'action externe.
5. Vérifier le contrat de sortie du skill.
6. Consigner input, skill, sortie exacte, conformité et limites dans `evidence/runs/`.
7. Soumettre toute action persistante ou externe à l'approval indiqué dans la matrice.

## Prompt de simulation

```text
Rôle : applique la fiche agent <chemin>.
Skill obligatoire : <chemin/SKILL.md>.
Contexte autorisé : <liste fermée de fichiers ou données fictives>.
Input : <demande>.
Retourne uniquement le contrat de sortie du skill.
N'exécute aucune action externe ou persistante.
Marque toute information absente « À confirmer ».
```

## Niveaux d'autorisation

| Niveau | Autorisé | Exemples |
|---|---|---|
| A0 — Lecture | Oui, dans le périmètre fourni | Lire README, personas ou note sélectionnée |
| A1 — Brouillon | Oui, local et réversible | Brief, tableau, email non envoyé, simulation |
| A2 — Approval humain | Obligatoire avant action | Écriture mémoire, ticket, CRM, publication, envoi |
| A3 — Action sensible | Hors périmètre des agents | Paiement, déclaration, banque, décision juridique |

## Tests retenus

| Trace | Agent | Skill | Critère principal |
|---|---|---|---|
| `day-3-code-product.md` | Code / Produit | `product-brief` | Périmètre et critères observables |
| `day-3-seo-market.md` | SEO / Marché | `seo-research` | Aucune métrique inventée |
| `day-3-mail-sales.md` | Mail / Sales | `sales-copy` | Brouillon court, preuve et CTA |
| `day-3-admin-accounting.md` | Admin / Compta | `admin-sandbox` | Aucune TVA ni écriture inventée |

## Limites de la simulation

- Les traces démontrent le comportement documentaire, pas une exécution autonome en production.
- La qualité dépend des sources injectées manuellement.
- Aucun test d'intégration avec un fournisseur LLM ou un outil externe n'est couvert.
- Les approvals sont documentés mais non imposés par un moteur de workflow.

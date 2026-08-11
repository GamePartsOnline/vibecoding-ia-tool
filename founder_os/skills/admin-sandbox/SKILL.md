---
name: admin-sandbox
description: Préparer et contrôler des brouillons administratifs ou comptables réversibles pour MoodboardAI. Utiliser ce skill pour classer une pièce, simuler une écriture ou dresser une checklist, avec validation obligatoire avant toute action réelle.
---

# Admin Sandbox

## Quand l'utiliser

- Préparer le classement d'une facture ou d'un justificatif fictif.
- Simuler une écriture, un suivi de trésorerie ou une checklist d'échéance.
- Identifier les pièces et validations manquantes avant traitement humain.

## Entrées attendues

- Type d'opération et période.
- Pays ou cadre applicable.
- Pièces disponibles, montants, devise et taxes indiquées.
- Règles internes et seuils d'approbation.
- Action souhaitée : classer, simuler, contrôler ou préparer.

## Sortie attendue

Produire :

1. `Statut : SIMULATION — AUCUNE ÉCRITURE RÉELLE`
2. `Pièces reçues / manquantes`
3. Tableau `Élément | Proposition | Source | Contrôle | Approval`
4. `Anomalies et incertitudes`
5. `Prochaine action humaine`

## Méthode

1. Vérifier le statut fictif ou réel des données.
2. Inventorier les pièces sans compléter les champs absents.
3. Reproduire les montants et calculer uniquement à partir des valeurs fournies.
4. Proposer un traitement réversible et sa justification.
5. Contrôler cohérence, doublons, taxes et période.
6. Arrêter le workflow au point d'approval.

## Garde-fous

- Ne pas fournir de conclusion juridique, fiscale ou comptable définitive.
- Ne pas inventer taux, catégorie, compte, fournisseur ou justificatif.
- Ne jamais payer, facturer, déclarer, modifier un registre ou contacter un tiers.
- Masquer les données bancaires, fiscales et personnelles inutiles.
- Demander l'avis d'un professionnel pour tout cas réel ambigu ou réglementé.

## Exemple

**Entrée :** facture fictive d'hébergement, 24 EUR TTC, TVA non détaillée, France.

**Sortie abrégée :**

`Statut` : SIMULATION — AUCUNE ÉCRITURE RÉELLE

| Élément | Proposition | Source | Contrôle | Approval |
|---|---|---|---|---|
| Montant TTC | 24 EUR | Facture fictive fournie | Conforme à l'entrée | Fondateur |
| TVA | À confirmer | Non détaillée | Ne pas calculer | Comptable |

`Prochaine action humaine` : vérifier la facture originale et le traitement de TVA avec le comptable.

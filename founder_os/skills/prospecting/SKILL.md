---
name: prospecting
description: Qualifier et prioriser des prospects B2B pour MoodboardAI à partir de critères et preuves explicites. Utiliser ce skill pour préparer une liste de comptes, un plan de recherche ou une prochaine action sans contacter automatiquement les personnes.
---

# Prospecting

## Quand l'utiliser

- Construire ou nettoyer une liste de prospects.
- Évaluer l'adéquation d'un freelance, studio ou agence avec MoodboardAI.
- Préparer une recherche ou un passage de relais vers l'agent Mail / Sales.

## Entrées attendues

- ICP : secteur, taille, rôle, zone et signaux recherchés.
- Offre et problème résolu.
- Liste de comptes ou périmètre de recherche.
- Critères de score et seuil de qualification.
- Sources autorisées et date d'observation.

## Sortie attendue

Produire :

1. `ICP appliqué`
2. Tableau `Compte | Signal sourcé | Score | Statut | Risque | Prochaine action`
3. `Données manquantes`
4. `Prospects rejetés et motif`
5. `Approval avant contact`

## Méthode

1. Transformer l'ICP en critères observables.
2. Vérifier chaque signal dans une source autorisée.
3. Attribuer le score défini sans modifier les seuils.
4. Classer : `Qualifié`, `À vérifier` ou `Hors cible`.
5. Proposer une seule prochaine action réversible.
6. Transmettre uniquement les preuves utiles à la personnalisation.

## Garde-fous

- Ne pas inventer nom, poste, adresse, besoin ou signal d'achat.
- Ne pas déduire de caractéristiques sensibles.
- Respecter le RGPD, les CGU et les préférences de contact.
- Limiter les données conservées au strict nécessaire et consigner la source.
- Ne jamais envoyer de message, enrichir un CRM ou acheter une liste sans approval humain.

## Exemple

**Entrée :** « Studio Pixel, agence web fictive de 4 personnes ; portfolio public montrant 12 projets en un an. »

**Sortie abrégée :**

| Compte | Signal sourcé | Score | Statut | Risque | Prochaine action |
|---|---|---:|---|---|---|
| Studio Pixel | 12 projets listés dans le portfolio fictif fourni | 7/10 | À vérifier | Aucun besoin explicite | Faire valider une recherche sur son processus de handoff design/dev |

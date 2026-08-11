---
name: sales-copy
description: Rédiger des messages commerciaux concis et personnalisés pour MoodboardAI à partir de preuves fournies. Utiliser ce skill pour préparer un email, une relance ou une proposition de valeur, jamais pour envoyer automatiquement un message.
---

# Sales Copy

## Quand l'utiliser

- Rédiger un premier email, une relance ou un message LinkedIn.
- Adapter la proposition de valeur à un segment qualifié.
- Produire plusieurs variantes contrôlées d'un message commercial.

## Entrées attendues

- Canal et objectif du message.
- Destinataire ou segment qualifié.
- Signal de personnalisation sourcé.
- Offre, bénéfice démontrable et preuve disponible.
- Ton, longueur, langue et appel à l'action.

## Sortie attendue

Produire exactement :

1. `Objet` si email
2. `Message`
3. `CTA`
4. `Preuves utilisées`
5. `Hypothèses / éléments à vérifier`
6. `Statut : BROUILLON — NON ENVOYÉ`

## Méthode

1. Identifier un seul problème pertinent et prouvé.
2. Ouvrir avec le signal de personnalisation, sans flatterie générique.
3. Relier ce signal à un bénéfice précis de MoodboardAI.
4. Écrire en langage simple, avec un seul CTA faible friction.
5. Retirer toute affirmation non soutenue par l'entrée.
6. Vérifier ton, longueur et statut de brouillon.

## Garde-fous

- Ne pas fabriquer de personnalisation, résultat client, urgence ou rareté.
- Ne pas promettre de gain chiffré sans preuve.
- Ne pas utiliser de donnée sensible ou collectée illicitement.
- Respecter désinscription, fréquence et règles applicables au canal.
- Ne jamais envoyer, programmer ou enregistrer dans un CRM sans approval humain.

## Exemple

**Entrée :** développeur freelance fictif ; dit perdre du temps entre moodboard et CSS ; proposer un test de MoodboardAI.

**Sortie abrégée :**

`Objet` : Tester un passage plus direct du moodboard au CSS ?

`Message` : Vous mentionnez le temps perdu à retranscrire les choix visuels en CSS. MoodboardAI prépare une palette et un bloc de variables à relire avant intégration. Souhaitez-vous tester le prototype sur un brief fictif de votre choix ?

`CTA` : Un test de 15 minutes vous conviendrait-il ?

`Statut` : BROUILLON — NON ENVOYÉ

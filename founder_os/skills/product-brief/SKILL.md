---
name: product-brief
description: Transformer une idée, une demande utilisateur ou une hypothèse MoodboardAI en brief produit priorisé et testable. Utiliser ce skill avant une décision de périmètre, une user story, un prototype ou une tâche de développement.
---

# Product Brief

## Quand l'utiliser

- Cadrer une fonctionnalité ou une demande encore floue.
- Préparer un prototype, une spécification ou un arbitrage V1/V2.
- Aligner produit, design et développement sur un résultat mesurable.

## Entrées attendues

- Problème ou idée brute.
- Utilisateur cible et contexte d'usage.
- Contraintes connues : délai, stack, budget, accessibilité, données.
- Sources disponibles : README, personas, user stories, retours utilisateurs.

Si une entrée critique manque, la marquer `À confirmer` au lieu de l'inventer.

## Sortie attendue

Produire exactement ces rubriques :

1. `Contexte`
2. `Problème utilisateur`
3. `Cible et job-to-be-done`
4. `Proposition de valeur`
5. `Périmètre V1 / Hors périmètre`
6. `Critères d'acceptation`
7. `Faits / Hypothèses`
8. `Risques`
9. `Prochaine décision humaine`

## Méthode

1. Reformuler le besoin en une phrase vérifiable.
2. Relier le besoin à un persona ou signal fourni.
3. Séparer les faits sourcés des hypothèses.
4. Retenir le plus petit périmètre qui teste la valeur.
5. Écrire des critères d'acceptation observables.
6. Exposer les risques, dépendances et décisions restantes.

## Garde-fous

- Ne pas inventer de retours utilisateurs, coûts, délais ou capacités techniques.
- Ne pas élargir silencieusement le périmètre.
- Ne pas transformer une hypothèse en fait.
- Exiger une validation humaine avant création de ticket, modification du backlog ou développement.
- Signaler toute donnée personnelle ou confidentielle présente dans l'entrée.

## Exemple

**Entrée :** « MoodboardAI doit exporter une palette en CSS pour les freelances. V1 en JavaScript vanilla. »

**Sortie abrégée :**

- `Problème utilisateur` : recopier manuellement les couleurs ralentit le démarrage du front-end.
- `Périmètre V1` : générer et copier un bloc `:root` contenant les variables de couleur.
- `Hors périmètre` : synchronisation Figma et sauvegarde cloud.
- `Critère d'acceptation` : le bloc copié est un CSS valide et reprend toutes les couleurs affichées.
- `Hypothèse` : les freelances préfèrent un copier-coller à un téléchargement.
- `Prochaine décision humaine` : valider cette hypothèse avec trois utilisateurs cibles.

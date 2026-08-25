# Rapport de débogage

## Contexte

Le script calcule et affiche la moyenne de chaque élève. Une donnée volontairement
incomplète a été ajoutée pour reproduire un bug subtil.

## Reproduction du bug

Commande utilisée :

```bash
node debugging/bugged.js
```

Erreur observée :

```text
TypeError: Cannot read properties of undefined (reading 'reduce')
    at calculateAverage (debugging/bugged.js:8:24)
    at debugging/bugged.js:13:19
```

La trace indique une `TypeError` dans `calculateAverage`, à la ligne qui appelle
`reduce`. La méthode est donc appelée sur une valeur qui n'est pas un tableau.

## Recherche du problème

L'ajout temporaire de cette ligne avant l'appel à `calculateAverage` permet
d'inspecter chaque objet :

```js
console.log("Élève analysé :", student);
```

La sortie montre que `Linus` possède `scores: undefined`. Le problème vient donc
des données d'entrée, et non de `reduce`.

Question posée à l'IA :

> Pourquoi JavaScript affiche-t-il `Cannot read properties of undefined (reading
> 'reduce')`, et comment protéger une fonction de moyenne contre cette entrée ?

L'explication obtenue confirme que `undefined` ne possède aucune méthode. Il faut
valider l'argument avant le calcul et décider explicitement quoi faire lorsque les
notes sont absentes.

## Correction

`calculateAverage` vérifie maintenant que son argument est un tableau non vide.
Elle renvoie `null` lorsque les notes sont absentes. Le code d'affichage traite
explicitement ce cas avec le texte `aucune note` au lieu d'appeler `toFixed` sur
une valeur invalide.

Ce choix évite deux problèmes : l'appel de `reduce` sur `undefined` et une division
par zéro pour un tableau vide. Après correction, la commande affiche :

```text
Ada: 16.67/20
Linus: aucune note
Grace: 17.67/20
```

## Refactoring

Le comportement reste identique, mais le code a été simplifié :

- `students` devient `studentRecords` et `scores` devient `grades` pour mieux
  décrire les données ;
- les valeurs répétées sont placées dans `MAXIMUM_GRADE` et `NO_GRADES_LABEL` ;
- `formatAverage` gère uniquement la présentation du résultat ;
- `formatStudentResult` transforme un élève en une ligne de rapport ;
- `map` et `join` construisent le rapport avant son affichage, sans mélanger le
  calcul avec les effets de bord de `console.log`.

Ces fonctions courtes ont chacune une responsabilité claire. Elles pourront être
testées ou modifiées séparément.

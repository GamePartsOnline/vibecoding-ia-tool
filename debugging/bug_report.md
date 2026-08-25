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

## Linting avec ESLint

ESLint est installé localement comme dépendance de développement. ESLint 10 utilise
le format moderne `eslint.config.mjs` à la place de l'ancien `.eslintrc.json`.

Commandes utilisées :

```bash
cd debugging
npm install
npm run lint
```

Règles retenues :

- `no-undef` signale l'utilisation d'une variable qui n'existe pas ;
- `no-unused-vars` repère le code déclaré mais jamais utilisé ;
- `eqeqeq` impose les comparaisons strictes `===` et `!==` ;
- `no-var` évite les déclarations `var` dont la portée est ambiguë ;
- `prefer-const` indique les variables qui ne sont jamais réaffectées.

Le script passe le linter sans erreur après le refactoring.

## Résumé et apport de l'IA

Le bug était un appel de `reduce` sur `undefined`. La trace Node.js, la ligne 8 et
un `console.log` temporaire ont permis d'identifier l'enregistrement incomplet.
La validation de l'entrée a corrigé l'exception ; l'extraction des fonctions de
formatage et les noms plus explicites ont ensuite amélioré la maintenance.

L'IA a servi à générer le cas buggué, expliquer la `TypeError`, proposer une garde
pour les données absentes et suggérer des responsabilités plus nettes. Chaque
proposition a été vérifiée en exécutant le script puis ESLint.

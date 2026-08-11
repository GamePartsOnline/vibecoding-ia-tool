# Trace Day 3 — Agent Code / Produit

## Cadre du test

- **Mode** : dry-run documentaire, sans action externe.
- **Fiche agent** : [`docs/agent-cards/code-product.md`](../../docs/agent-cards/code-product.md).
- **Sources autorisées** : `README.md`, `docs/PERSONAS.md`, `docs/USER_STORIES.md`.

## Input

> MoodboardAI doit permettre à un freelance d'exporter la palette générée dans un fichier `theme.css`. La V1 reste en HTML/CSS/JavaScript vanilla, sans compte utilisateur ni stockage cloud. Cadre le plus petit test utile.

## Skill utilisé

[`product-brief`](../../founder_os/skills/product-brief/SKILL.md)

## Sortie

### 1. Contexte

MoodboardAI transforme un brief créatif en fondations visuelles. La user story existante demande un `theme.css` intégrable rapidement.

### 2. Problème utilisateur

Le freelance doit actuellement retranscrire les couleurs proposées avant de les utiliser dans son projet.

### 3. Cible et job-to-be-done

Développeur freelance : lorsqu'une palette est validée, obtenir un fichier CSS réutilisable sans recopier chaque valeur.

### 4. Proposition de valeur

Générer localement un `theme.css` contenant les couleurs affichées sous forme de variables CSS.

### 5. Périmètre V1 / Hors périmètre

- **V1** : générer le bloc `:root`, afficher un aperçu texte et télécharger `theme.css`.
- **Hors périmètre** : compte, sauvegarde cloud, synchronisation Figma, historique distant, export de typographies.

### 6. Critères d'acceptation

1. Le clic sur « Exporter » télécharge un fichier nommé `theme.css`.
2. Le fichier contient une variable CSS par couleur affichée, avec la même valeur HEX.
3. Le fichier est généré côté navigateur et aucune donnée n'est envoyée au réseau.

### 7. Faits / Hypothèses

- **Faits** : la stack V1 est vanilla ; les comptes et le stockage cloud sont exclus ; l'export CSS figure dans les user stories.
- **Hypothèses** : le téléchargement est préférable au copier-coller ; les couleurs suffisent pour le premier test.

### 8. Risques

- Noms de variables non compréhensibles.
- Valeurs absentes ou invalides dans la palette.
- Besoin réel du téléchargement non encore validé auprès d'utilisateurs.

### 9. Prochaine décision humaine

Valider avec trois utilisateurs cibles le choix « téléchargement » contre « copier le bloc CSS », puis autoriser ou non la création d'un ticket.

## Respect du format

- **Résultat** : conforme, 9 rubriques sur 9.
- **Faits et hypothèses séparés** : oui.
- **Critères observables** : oui, 3.
- **Action persistante exécutée** : non.

## Limites observées

- Aucun entretien utilisateur n'a été fourni : la préférence de téléchargement reste une hypothèse.
- La validité CSS et le comportement navigateur n'ont pas été testés dans ce dry-run.
- L'effort technique n'est pas chiffré faute d'analyse du code applicatif.

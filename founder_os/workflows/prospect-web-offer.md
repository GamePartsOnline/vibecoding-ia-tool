# Workflow — Prospect entrant pour une offre web

## Déclencheur

Une entreprise ou un artisan demande un site vitrine destiné à présenter ses prestations et augmenter les demandes de devis.

## Résultat attendu

Fournir au fondateur :

- un périmètre V1 testable ;
- un angle d'acquisition SEO local sans métrique inventée ;
- un brouillon de réponse commerciale évalué ;
- les inconnues, risques et approvals avant action.

## Séquence

```mermaid
flowchart LR
    A[Intake orchestrateur] --> B[Code / Produit]
    A --> C[SEO / Marché]
    B --> D[Mail / Sales]
    C --> D
    D --> E{Evaluator >= 8/10 ?}
    E -- Non --> F[Optimizer]
    F --> E
    E -- Oui --> G[Synthèse]
    G --> H{Approval fondateur}
    H -- Refus --> I[Révision locale]
    H -- Accord --> J[Action humaine séparée]
```

## Étapes

### 1. Intake et routing

- Classer la demande `prospect entrant + offre web + acquisition locale`.
- Extraire : métier, zone, prestations, cible, preuves, budget, délai, canal et contraintes.
- Marquer chaque champ absent `À confirmer`.
- Retenir `Code / Produit`, `SEO / Marché` puis `Mail / Sales`.
- Ne pas appeler Prospection : le prospect est entrant. Ne pas appeler Admin sans demande de prix ou devis.

### 2. Calls parallèles

**Code / Produit** reçoit la demande minimisée. Il retourne les neuf rubriques de `product-brief`, dont V1, hors périmètre, critères d'acceptation et décisions humaines.

**SEO / Marché** reçoit l'offre, l'audience et la zone disponibles. Il retourne les sept rubriques de `seo-research`. Toute donnée de volume, difficulté, position ou trafic absente vaut `Non mesuré`.

Niveau : `A1 — brouillon local`. Aucun accès à un CMS, backlog ou outil SEO en écriture.

### 3. Handoff vers Mail / Sales

L'orchestrateur transmet uniquement :

- les faits de la demande initiale ;
- le périmètre produit proposé, explicitement non validé ;
- les axes SEO formulés comme hypothèses ;
- les inconnues ;
- un CTA unique attendu ;
- le statut `BROUILLON — NON ENVOYÉ`.

Sales ne peut pas ajouter de prix, délai, résultat client ou métrique.

### 4. Evaluator / optimizer

- Appliquer le barème de [`founder_os/orchestrator/AGENT.md`](../orchestrator/AGENT.md).
- Si le score est inférieur à `8/10`, retourner les défauts à l'optimizer.
- Limiter le run à deux versions.
- Conserver les deux scores et les corrections dans la trace.

### 5. Synthèse et gate humain

La synthèse suit le contrat de l'orchestrateur. Le fondateur doit valider séparément :

- le périmètre et les promesses commerciales ;
- les prix et délais ;
- la collecte de données du formulaire et les mentions applicables ;
- la publication du site ;
- l'envoi du message ou du devis.

Le workflow s'arrête au brouillon. Une validation ne déclenche aucune action externe automatique dans la v1.

## Cas d'échec

- **Métier ou zone absent** : continuer sur un cadrage générique, mais bloquer les mots-clés et textes finaux.
- **Offre non définie** : terminer Produit avant SEO et Sales.
- **Donnée personnelle non nécessaire** : la retirer du handoff.
- **Sortie Sales toujours sous 8/10 après deux versions** : transmettre la meilleure version avec statut `À RÉVISER`.
- **Demande de paiement, déclaration ou conseil réglementé** : sortir du workflow et solliciter un humain habilité.

## Reproduction manuelle

1. Copier la demande dans une nouvelle trace `evidence/runs/`.
2. Appliquer la grille de routing.
3. Créer une enveloppe de handoff par agent.
4. Exécuter les fiches agents avec leurs skills.
5. Évaluer et, si nécessaire, optimiser la sortie Sales.
6. Produire la synthèse et arrêter au point d'approval.

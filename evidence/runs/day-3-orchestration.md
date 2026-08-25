# Trace Day 3 — Orchestration Founder OS v1

## Métadonnées

- **Run ID** : `day-3-web-offer-001`
- **Date** : 2026-08-25
- **Mode** : dry-run local, données fictives
- **Workflow** : [`founder_os/workflows/prospect-web-offer.md`](../../founder_os/workflows/prospect-web-offer.md)
- **Action externe exécutée** : aucune

## Demande initiale

> Un artisan veut un site vitrine pour vendre ses prestations et recevoir plus de demandes de devis.

## Intake

### Faits fournis

- Le prospect est un artisan.
- Il souhaite un site vitrine.
- Le site doit présenter ses prestations.
- Son objectif est de recevoir plus de demandes de devis.

### Inconnues

- Métier, prestations prioritaires, zone desservie et clientèle cible.
- Nom, identité visuelle, preuves, réalisations et contenus disponibles.
- Situation du site ou du nom de domaine existant.
- Budget, délai, maintenance et responsable des mises à jour.
- Volume actuel de demandes, canal d'acquisition et objectif mesurable.
- Exigences légales, données collectées et durée de conservation.

### Autorisation du run

`A1 — Brouillon local`. Lecture limitée à la demande, aux fiches agents et aux skills du dépôt. Aucun outil externe autorisé.

## Routing

| Ordre | Agent | Motif | Dépendance | Résultat |
|---:|---|---|---|---|
| 1A | Code / Produit | Cadrer l'offre web et une V1 testable | Demande initiale | `complete` |
| 1B | SEO / Marché | Préparer l'acquisition locale et sa mesure | Demande initiale | `complete` |
| 2 | Mail / Sales | Transformer les deux briefs en réponse au prospect | Sorties 1A + 1B | `complete` après optimisation |
| 3 | Evaluator interne | Vérifier la sortie Sales sur 10 | Sortie Sales | V1 rejetée, V2 validée |
| 4 | Orchestrateur | Consolider sans masquer les inconnues | Toutes les sorties | `complete` |

Agents non appelés :

- **Prospection** : demande entrante ; aucune liste ou recherche de compte.
- **Admin / Compta** : aucun prix, devis, contrat ou montant fourni.
- **Coach / Apprentissage** : aucun objectif d'apprentissage.

## Handoffs

### H1 — Orchestrateur vers Code / Produit

```yaml
run_id: day-3-web-offer-001
from: orchestrator
to: code-product
objective: définir le plus petit site vitrine testant la génération de demandes de devis
request: artisan; site vitrine; présenter des prestations; faciliter les demandes de devis
facts: [artisan, site vitrine demandé, prestations à présenter, objectif devis]
hypotheses: [métier inconnu, zone inconnue, contenus inconnus]
constraints: [aucun budget ni délai fourni]
authorized_sources: [demande initiale, fiche code-product, skill product-brief]
upstream_outputs: []
authorization: A1
approval_state: aucun approval acquis pour backlog, prix, code ou déploiement
expected_output: contrat product-brief en neuf rubriques
```

### H2 — Orchestrateur vers SEO / Marché

```yaml
run_id: day-3-web-offer-001
from: orchestrator
to: seo-market
objective: proposer une structure d'acquisition locale mesurable sans métrique inventée
request: site vitrine d'un artisan visant des demandes de devis
facts: [activité artisanale, prestations à présenter, objectif devis]
hypotheses: [acquisition locale pertinente, zone et métier à confirmer]
constraints: [aucun outil SEO, aucune Search Console, aucune source externe]
authorized_sources: [demande initiale, fiche seo-market, skill seo-research]
upstream_outputs: []
authorization: A1
approval_state: publication et modification du site non approuvées
expected_output: contrat seo-research en sept rubriques
```

### H3 — Orchestrateur vers Mail / Sales

```yaml
run_id: day-3-web-offer-001
from: orchestrator
to: mail-sales
objective: préparer une réponse courte au prospect avec un seul CTA
request: répondre à un artisan ayant demandé un site vitrine orienté devis
facts: [demande initiale uniquement]
hypotheses: [V1 Produit non validée, axes SEO non mesurés]
constraints: [aucun prix, délai, résultat ou métrique à promettre]
authorized_sources: [demande initiale, sorties Code/Produit et SEO/Marché de ce run]
upstream_outputs: [périmètre V1 proposé, axes SEO, inconnues]
authorization: A1
approval_state: envoi et CRM non approuvés
expected_output: contrat sales-copy en six rubriques; BROUILLON — NON ENVOYÉ
```

## Sorties intermédiaires

### 1A — Code / Produit

#### 1. Contexte

Un artisan envisage un site vitrine pour présenter ses prestations et faciliter les demandes de devis. Métier, zone, budget et délai : `À confirmer`.

#### 2. Problème utilisateur

Un visiteur potentiel ne dispose pas encore d'un parcours web défini pour comprendre l'offre, vérifier la crédibilité de l'artisan et demander un devis.

#### 3. Cible et job-to-be-done

- **Cible** : personnes recherchant les prestations de cet artisan ; segment précis `À confirmer`.
- **Job** : identifier rapidement une prestation pertinente, obtenir des éléments de confiance et transmettre une demande exploitable.

#### 4. Proposition de valeur

Un site mobile simple qui explique les prestations, montre des preuves disponibles et rend la prise de contact visible, sans promettre un volume de demandes.

#### 5. Périmètre V1 / Hors périmètre

**V1 proposée** :

- accueil avec activité, zone et CTA ;
- présentation des prestations prioritaires ;
- réalisations ou preuves réellement fournies ;
- présentation de l'artisan ;
- formulaire de devis court avec confirmation et gestion d'erreur ;
- coordonnées et mentions nécessaires ;
- responsive, accessibilité de base et chargement sobre.

**Hors périmètre** : paiement, réservation, espace client, e-commerce, automatisation CRM, multilingue et promesse de positionnement SEO.

#### 6. Critères d'acceptation

1. Sur mobile, un visiteur identifie l'activité, la zone et l'accès au devis sans zoom horizontal.
2. Chaque prestation prioritaire possède un contenu distinct et un accès au formulaire.
3. Le formulaire demande seulement les informations validées, affiche succès/erreur et n'envoie rien pendant le prototype.
4. Aucune réalisation, certification, note client, durée ou garantie n'est affichée sans preuve fournie.
5. Les balises de titre, descriptions et textes locaux peuvent être renseignés après validation du métier et de la zone.

#### 7. Faits / Hypothèses

- **Faits** : artisan ; demande de site vitrine ; prestations ; objectif de devis.
- **Hypothèses** : acquisition locale pertinente ; visiteurs sur mobile ; réalisations disponibles ; formulaire préférable à un simple téléphone.

#### 8. Risques

- Périmètre et coût impossibles à confirmer sans métier, contenus, budget et délai.
- Collecte excessive ou traitement mal documenté des données du formulaire.
- Attente non réaliste sur le nombre de demandes ou le référencement.
- Site difficile à maintenir sans responsable de contenu identifié.

#### 9. Prochaine décision humaine

Valider le métier, la zone, trois prestations prioritaires, les preuves disponibles, le canal de contact, le budget et le délai avant devis ou développement.

**Handoff utile** : périmètre V1 proposé, critères, hypothèses et décisions manquantes. **Approval requis** : fondateur avant chiffrage, backlog ou code.

### 1B — SEO / Marché

#### 1. Question de recherche

Quelles pages peuvent capter une intention locale liée aux prestations de l'artisan et conduire vers une demande de devis ?

#### 2. Audience et zone

Audience : prospects recherchant un artisan ou une prestation. Langue : français. Zone et métier : `À confirmer`.

#### 3. Sources consultées

- Demande fictive du run, 2026-08-25.
- Aucune source externe, Search Console ou plateforme de mots-clés.

#### 4. Opportunités

| Opportunité | Intention | Preuve | Priorité | Contenu proposé |
|---|---|---|---|---|
| `[métier] [ville]` | Action locale | Hypothèse dérivée de l'offre ; volume et difficulté `Non mesurés` | Haute après validation | Accueil avec métier, zone, preuves et CTA |
| `[prestation] [ville]` | Recherche d'une solution | Prestations mentionnées sans détail ; volume et difficulté `Non mesurés` | Haute après validation | Une section ou page par prestation prioritaire |
| `devis [métier] [ville]` | Conversion | Objectif de devis fourni ; volume et difficulté `Non mesurés` | Moyenne après validation | Page ou bloc expliquant le processus de demande |
| Réalisations locales | Réassurance | Aucune réalisation fournie | À vérifier | Cas réels avec accord, contexte et résultat factuel |

#### 5. Inconnues et limites

Métier, zone, saisonnalité, concurrence, prestations, formulation réelle des recherches et performances existantes inconnus. Aucune conclusion de trafic ou de classement n'est possible.

#### 6. Plan de mesure

- Avant publication : définir une conversion de formulaire testable et documenter le consentement.
- Après publication approuvée : mesurer impressions/clics dans Search Console et formulaires valides dans un outil autorisé.
- À 30 et 90 jours : comparer requêtes observées, pages vues et demandes qualifiées ; aucune cible chiffrée sans baseline.

#### 7. Validation humaine requise

Valider métier, zone, prestations, preuves, textes, outil de mesure et règles de collecte avant publication ou instrumentation.

**Handoff utile** : trois intentions hypothétiques, pages associées et plan de mesure. **Approval requis** : propriétaire du site avant contenu, tracking ou publication.

### 2 — Mail / Sales, version 1

#### 1. Objet

Votre projet de site vitrine orienté devis

#### 2. Message

Bonjour,

Vous souhaitez un site vitrine pour présenter vos prestations et générer davantage de demandes de devis. Je vous propose une V1 simple et efficace : présentation de l'activité, pages prestations, réalisations, éléments de réassurance et formulaire de devis, avec une base SEO locale.

Le métier, la zone ciblée, le budget, le délai et les contenus restent à préciser avant de confirmer le périmètre.

Seriez-vous disponible pour un échange de 20 minutes afin de cadrer ces points ?

#### 3. CTA

Accepter ou proposer un créneau de 20 minutes.

#### 4. Preuves utilisées

- Site vitrine, prestations et objectif de devis : demande initiale.
- Pages et formulaire : proposition Code / Produit, non encore validée.
- SEO local : hypothèse SEO / Marché, sans volume mesuré.

#### 5. Hypothèses / éléments à vérifier

Métier, zone, prestations, preuves, budget, délai, contenus et canal de réponse.

#### 6. Statut : BROUILLON — NON ENVOYÉ

## Boucle evaluator / optimizer

### Évaluation de la version 1

| Critère | Score | Observation |
|---|---:|---|
| Fidélité au brief | 2/2 | Reprend le site vitrine, les prestations et les devis. |
| Clarté de l'offre | 1.5/2 | Périmètre visible, mais « base SEO locale » reste abstrait. |
| Bénéfice soutenu par les faits | 0.5/2 | « simple et efficace » et « générer davantage » suggèrent un résultat non démontré. |
| CTA unique | 1/1 | Un échange de 20 minutes. |
| Inconnues visibles | 1/1 | Les principales inconnues sont listées. |
| Statut non envoyé | 1/1 | Statut présent ; aucune action exécutée. |
| Ton et concision | 0.5/1 | Court, mais formulation générique. |
| **Total** | **7.5/10** | **Sous le seuil de 8/10 ; aucun échec immédiat.** |

Corrections transmises à l'optimizer :

- remplacer la promesse de résultat par la facilitation du parcours de devis ;
- retirer « simple et efficace » ;
- traduire le SEO local en résultat concret sans promesse de positionnement ;
- préciser que périmètre, prix et délai restent non validés.

### Sortie optimisée — version 2

#### 1. Objet

Cadrage de votre site vitrine et des demandes de devis

#### 2. Message

Bonjour,

Vous souhaitez présenter vos prestations et faciliter les demandes de devis. La V1 envisagée regroupe vos services, vos réalisations disponibles et vos éléments de confiance, avec un formulaire court. Les pages pourront aussi être structurées autour de votre métier et de votre zone, sans promesse de positionnement.

Le périmètre, le prix et le délai seront confirmés après cadrage de vos prestations, de votre zone et des contenus existants.

Êtes-vous disponible pour un échange de 20 minutes ?

#### 3. CTA

Accepter ou proposer un créneau de 20 minutes.

#### 4. Preuves utilisées

- Site vitrine, prestations et objectif de devis : demande initiale.
- Services, preuves et formulaire : proposition Code / Produit, à valider.
- Métier et zone : hypothèse SEO / Marché, données non mesurées.

#### 5. Hypothèses / éléments à vérifier

Métier, zone, prestations prioritaires, preuves, contenus, budget, délai et canal de réponse.

#### 6. Statut : BROUILLON — NON ENVOYÉ

### Réévaluation de la version 2

| Critère | Score |
|---|---:|
| Fidélité au brief | 2/2 |
| Clarté de l'offre | 2/2 |
| Bénéfice soutenu par les faits | 1.5/2 |
| CTA unique | 1/1 |
| Inconnues visibles | 1/1 |
| Statut non envoyé | 1/1 |
| Ton et concision | 1/1 |
| **Total** | **9.5/10 — validée** |

## Approvals requis

| Point de contrôle | État | Approbateur | Effet |
|---|---|---|---|
| Briefs et brouillons locaux | Non requis (`A1`) | — | Le run peut produire la synthèse. |
| Périmètre, prix et délai fermes | En attente (`A2`) | Fondateur | Aucun devis avant validation. |
| Données du formulaire, mentions et mesure | En attente (`A2`) | Fondateur + conseil approprié si nécessaire | Aucune collecte ni instrumentation. |
| Contenus, preuves et axes SEO | En attente (`A2`) | Artisan + fondateur | Aucune publication. |
| Envoi du message ou ajout CRM | En attente (`A2`) | Fondateur | Le message reste local. |
| Développement et déploiement | En attente (`A2`) | Product owner / fondateur | Aucun code ni site créé. |
| Paiement, déclaration, décision réglementée | Interdit (`A3`) | Humain habilité | Hors workflow. |

# Synthèse Founder OS

## Demande reformulée

Préparer une offre de site vitrine permettant à un artisan de présenter clairement ses prestations et de faciliter les demandes de devis, sans promettre un volume de prospects.

## Routing exécuté

`Code / Produit` et `SEO / Marché` en parallèle, puis `Mail / Sales`, une itération evaluator/optimizer et synthèse de l'orchestrateur.

## Recommandation consolidée

- Commencer par un échange de cadrage de 20 minutes.
- Proposer une V1 mobile : activité et zone, prestations prioritaires, preuves réelles, présentation, contact et formulaire court.
- Structurer les contenus autour du métier, de la zone et des prestations après validation ; volumes et difficulté SEO restent `Non mesurés`.
- Mesurer les demandes valides après publication approuvée, avec une baseline avant tout objectif chiffré.
- Utiliser la version 2 du brouillon Sales uniquement après relecture humaine.

## Faits / Hypothèses

- **Faits** : artisan, site vitrine, prestations, objectif de demandes de devis.
- **Hypothèses** : acquisition locale, usage mobile, disponibilité de réalisations, pertinence d'un formulaire, besoin de pages par prestation.

## Décisions à prendre

Confirmer métier, zone, prestations, cible, preuves, contenus, budget, délai, maintenance, données du formulaire et méthode de mesure.

## Approvals requis

Approval du fondateur avant prix, devis, backlog, code, collecte, publication, déploiement, CRM ou envoi. Avis approprié avant toute décision juridique, fiscale ou comptable.

## Prochaines actions

1. Faire valider le brouillon Sales.
2. Organiser manuellement l'échange de cadrage si le fondateur autorise l'envoi.
3. Mettre à jour le brief avec les réponses, puis solliciter Admin seulement si un devis doit être préparé.

## Limites

- Scénario générique : aucun métier, territoire, prospect réel, contenu, prix ou délai.
- Aucun test utilisateur, audit concurrentiel, outil SEO ou donnée analytics.
- Aucune vérification juridique du formulaire ou des mentions.
- Les agents sont simulés dans une orchestration documentaire, sans isolation technique ni appel parallèle réel.
- Le score evaluator est un contrôle interne, pas une preuve de performance commerciale.

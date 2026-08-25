# Grille de routing — Founder OS v1

## Règle générale

Choisir le plus petit ensemble d'agents couvrant la demande. Un agent n'est appelé que si sa sortie change une décision ou alimente un agent suivant. Toute donnée absente reste `À confirmer`.

| Signal dans la demande | Agent | Objectif du call | Entrées minimales | Ne pas appeler si… |
|---|---|---|---|---|
| Offre, fonctionnalité, MVP, site, parcours ou faisabilité | **Code / Produit** | Définir cible, valeur, périmètre et critères observables | Besoin, utilisateur, contraintes connues | La demande porte uniquement sur un message déjà cadré |
| Visibilité, marché, mots-clés, contenu, référencement local | **SEO / Marché** | Définir intentions, pages et plan de mesure sans inventer de volume | Audience, langue, zone, offre, sources | L'acquisition organique est explicitement hors périmètre |
| Liste de comptes, ICP, qualification, scoring, recherche de contacts | **Prospection** | Qualifier avec des signaux sourcés | ICP, barème, périmètre, sources | Le prospect entrant est déjà identifié et aucune qualification n'est demandée |
| Email, relance, proposition, réponse à un prospect, argumentaire | **Mail / Sales** | Produire un brouillon avec un bénéfice démontrable et un CTA | Segment/prospect, signal, offre validée, canal | L'offre ou le signal de personnalisation n'est pas assez cadré |
| Devis, facture, TVA, contrat, échéance ou contrôle de pièce | **Admin / Compta** | Préparer une checklist ou simulation sans opération réelle | Pays, pièces, montants fournis, règles internes | Une conclusion réglementée est attendue sans professionnel humain |
| Blocage, montée en compétence, plan d'apprentissage, rétrospective | **Coach / Apprentissage** | Créer une session reliée à une tâche réelle | Objectif, niveau, temps, sources autorisées | Une exécution métier suffit et aucun apprentissage n'est demandé |

## Recettes multi-agents

| Type de demande | Routing | Dépendances | Approval critique |
|---|---|---|---|
| Prospect entrant pour une offre web | `Code / Produit` + `SEO / Marché` → `Mail / Sales` → evaluator/optimizer → synthèse | Sales reçoit les deux briefs validés comme brouillons | Fondateur avant prix ferme, devis, publication ou envoi |
| Campagne sortante | `Prospection` → approval qualification → `Mail / Sales` → evaluator/optimizer | Sales reçoit uniquement les signaux approuvés | Fondateur avant conservation, CRM et contact |
| Nouvelle page d'acquisition | `SEO / Marché` + `Code / Produit` → synthèse | Produit reçoit l'intention ; SEO reçoit les limites produit | Product owner avant backlog ; éditeur avant publication |
| Préparation d'un devis | `Code / Produit` → `Admin / Compta` → `Mail / Sales` | Admin reçoit le périmètre approuvé ; aucun montant inventé | Fondateur/comptable avant devis réel ; fondateur avant envoi |
| Blocage technique | `Code / Produit` → `Coach / Apprentissage` | Coach reçoit la tâche et la lacune confirmée | Apprenant avant écriture dans le vault |

`+` signifie que les agents peuvent travailler en parallèle. `→` signifie que le second call dépend de la sortie du premier.

## Arbitrages

- **Prospect entrant** : ne pas lancer Prospection par défaut ; le signal principal est sa demande explicite.
- **SEO + Produit** : exécuter en parallèle si l'offre et l'audience sont connues ; sinon Produit cadre d'abord.
- **Sales** : toujours après réception des faits utilisables. Son brouillon passe dans la boucle evaluator/optimizer.
- **Admin** : appeler seulement si le workflow traite réellement prix, devis, facture ou conformité administrative.
- **Doute** : produire un call `needs_input` au lieu d'élargir le routing.

## Matrice d'approval

| Action | Niveau | Approval / traitement |
|---|---:|---|
| Lire les sources autorisées | A0 | Aucun |
| Créer un brief ou brouillon local | A1 | Aucun ; statut explicite |
| Fixer prix, périmètre contractuel ou délai ferme | A2 | Fondateur |
| Écrire dans backlog, vault, CRM ou outil SEO | A2 | Propriétaire du système |
| Envoyer un message, publier ou déployer | A2 | Fondateur + relecteur approprié |
| Facturer, déclarer ou payer | A3 | Hors agent ; humain habilité |

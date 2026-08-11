# Matrice agents / skills / tools

Par défaut, tous les agents fonctionnent en **lecture + brouillon local**. Une action persistante ou externe exige l'approval indiqué.

| Agent | Skills | Tools / actions autorisés | Mémoire | Risques principaux | Approval obligatoire |
|---|---|---|---|---|---|
| [Code / Produit](agent-cards/code-product.md) | [`product-brief`](../founder_os/skills/product-brief/SKILL.md), `learning-coach` en support | Lire dépôt et docs ; rédiger brief, critères et ticket proposé | README, Ideas, docs, specs ; vault sélectionné | Dérive de scope, contrainte inventée, code non testé | Roadmap, écriture backlog, code, commit, déploiement |
| [SEO / Marché](agent-cards/seo-market.md) | [`seo-research`](../founder_os/skills/seo-research/SKILL.md), `product-brief` en support | Recherche autorisée en lecture ; brief de contenu ; plan de mesure | Personas, user stories, observations sourcées et datées | Métrique hallucinée, source obsolète, CGU, collecte excessive | Scraping étendu, publication, métadonnées, budget média |
| [Prospection](agent-cards/prospecting.md) | [`prospecting`](../founder_os/skills/prospecting/SKILL.md), relais vers `sales-copy` | Lire sources publiques/CSV/CRM ; produire score et prochaine action | ICP, barème, signaux datés ; données minimisées | Faux positif, profil inventé, RGPD, donnée obsolète | Enrichissement, conservation, CRM, export, contact |
| [Mail / Sales](agent-cards/mail-sales.md) | [`sales-copy`](../founder_os/skills/sales-copy/SKILL.md) | Lire fiche approuvée ; créer brouillon local | Ton, offre et preuves validées | Spam, fausse personnalisation, promesse non prouvée | Envoi, programmation, relance, mise à jour CRM |
| [Admin / Compta](agent-cards/admin-accounting.md) | [`admin-sandbox`](../founder_os/skills/admin-sandbox/SKILL.md) | Lire pièces masquées ; simuler contrôle ou écriture | Règles internes ; aucun secret bancaire dans le vault | Erreur de taxe/période, doublon, fuite de données, conseil erroné | Toute écriture réelle ; fondateur + professionnel si nécessaire ; banque/paiement interdits |
| [Coach / Apprentissage](agent-cards/learning-coach.md) | [`learning-coach`](../founder_os/skills/learning-coach/SKILL.md), `product-brief` en support | Lire notes choisies ; créer session, exercice et proposition de note | RAG manuel du vault ; écriture désactivée | Surcharge, niveau supposé, source absente, mémoire non consentie | Ajout, modification ou suppression d'une note |

## Chaîne de passage de relais

1. Code / Produit cadre une proposition.
2. SEO / Marché vérifie les signaux d'acquisition.
3. Prospection qualifie un compte sur preuves.
4. Mail / Sales prépare un brouillon après approval.
5. Admin / Compta reste isolé des actions commerciales et financières réelles.
6. Coach / Apprentissage utilise seulement les lacunes validées et les notes sélectionnées.

Chaque passage transmet la sortie structurée, ses sources, ses inconnues et le statut d'approval ; jamais une permission implicite d'agir.

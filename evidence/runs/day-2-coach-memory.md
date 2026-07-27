# Tracé d'Exécution - Agent Coach (Day 2)

## 1. Stack utilisée
- **Environnement** : VS Code connecté à un coffre (vault) Obsidian local
- **Modèle / Agent** : LLM Assistant avec RAG manuel

## 2. Question posée à l'agent
> "À partir de mes notes, que dois-je apprendre cette semaine pour mieux lancer mon offre ?"

## 3. Notes / Sources utilisées
- `vault/note-01.md`

## 4. Réponse obtenue
D'après vos notes (notamment `vault/note-01.md`), cette semaine vous devez vous concentrer sur :
1. La clarification de la promesse de votre offre pour les créateurs et indépendants.
2. La définition d'une grille tarifaire adaptée pour acquérir vos 10 premiers clients testeurs.

## 5. Analyse des limites
- La recherche manuelle nécessite de sélectionner les notes pertinentes à la main avant d'interroger l'agent.
- Un RAG automatisé avec recherche sémantique sera nécessaire si le vault dépasse une centaine de notes.

## 6. Données envoyées au cloud
- Contenu brut de la note `vault/note-01.md` transmis dans le contexte du prompt. Aucun secret d'API ni donnée sensible n'a été partagé.
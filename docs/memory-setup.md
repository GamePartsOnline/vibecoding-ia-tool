# Configuration de la Mémoire de l'Agent Coach - Day 2

## Stratégie de mémoire retenue
- **Type de RAG** : RAG Manuel avec injection contextuelle des notes sélectionnées.
- **Stockage** : Fichiers Markdown locaux dans le dossier `vault/` gérés sous VS Code et Obsidian.
- **Règle d'écriture** : Validation humaine obligatoire avant toute modification permanente des notes.

## Justification du choix
Le RAG manuel garantit une traçabilité parfaite des sources citées, élimine les risques d'hallucination et évite de surcharger l'agent avec des informations inutiles.
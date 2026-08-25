# Setup d'orchestration — Founder OS v1

## Outil utilisé

Orchestration manuelle documentée en Markdown :

- agent central : [`founder_os/orchestrator/AGENT.md`](../founder_os/orchestrator/AGENT.md) ;
- fiches spécialistes : `docs/agent-cards/` ;
- skills : `founder_os/skills/` ;
- routing : [`docs/routing-rules.md`](routing-rules.md) ;
- workflows : `founder_os/workflows/` ;
- traces : `evidence/runs/` ;
- Git : versionnement, revue et retour arrière.

Un LLM peut appliquer les prompts, mais la v1 n'appelle aucune API et ne dépend d'aucun fournisseur.

## Local / cloud / mixte

Mode **local** pour l'orchestration et les artefacts. Le dépôt distant GitHub sert uniquement au partage et à la revue. Aucun contexte prospect n'est envoyé automatiquement vers un service cloud.

## Ce qui est automatisé

Aucune étape n'est automatisée par un moteur logiciel dans cette v1. Lorsqu'un LLM applique le prompt de l'orchestrateur, les instructions enchaînent :

- classification d'une demande avec la grille de routing ;
- sélection du minimum d'agents utile ;
- enveloppe de contexte standardisée ;
- contrats de sortie par agent ;
- contrôle des niveaux `A0` à `A3` ;
- score evaluator et seconde version optimizer ;
- synthèse et trace communes.

Ces contrôles restent déclaratifs : leur exécution et leur vérification sont consignées manuellement dans la trace.

## Encore simulé

- agents réellement isolés et appels parallèles ;
- appel d'un fournisseur LLM ;
- état machine, reprise sur erreur et timeout ;
- approbation interactive bloquante ;
- lecture/écriture CRM, email, CMS, analytics ou outil SEO ;
- publication, envoi, devis, paiement et déploiement ;
- validation automatique d'un schéma de sortie.

Les sorties sont donc des preuves de dry-run, pas la preuve d'une automatisation de production.

## Lancer un run

1. Créer `evidence/runs/<id>.md` et y copier la demande.
2. Appliquer l'intake de l'orchestrateur.
3. Choisir le workflow avec `docs/routing-rules.md`.
4. Transmettre une enveloppe à chaque agent retenu.
5. Vérifier chaque sortie contre son skill et consigner le résultat.
6. Exécuter evaluator/optimizer sur Sales ou Produit.
7. Produire la synthèse et lister les approvals non acquis.
8. Arrêter avant toute action externe.

Run de référence : [`evidence/runs/day-3-orchestration.md`](../evidence/runs/day-3-orchestration.md).

## Prochaine amélioration

Implémenter le même graphe dans n8n :

1. webhook d'intake ;
2. router structuré ;
3. branches LLM parallèles avec sorties JSON validées ;
4. nœud evaluator/optimizer limité à deux passages ;
5. nœud d'approval humain bloquant ;
6. journal d'audit sans donnée sensible ;
7. connecteurs externes désactivés par défaut et testés en sandbox.

Critère de réussite : aucun nœud d'action externe ne peut s'exécuter sans un token d'approval explicite, lié au run et à l'action exacte.

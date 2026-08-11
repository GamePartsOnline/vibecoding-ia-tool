# MoodboardAI

MoodboardAI is a frontend design assistance tool built to turn creative briefs into actionable technical foundations. As a designer and developer, this tool helps automate the generation of style structures such as color palettes, typography suggestions, and CSS variables during the brainstorming phase.

## Background
This project is part of the "Discovering AI and Large Language Models" learning path at The Hacking Project. The goal is to build an effective bridge between visual intent and source code.

## Project Structure
The project is organized as follows:
- `/docs`: Contains design documentation, ideas, personas, and user stories.
- `README.md`: Project overview and usage instructions.

## Key Features
- Creative brief analysis to extract keywords.
- Color palette generation (hexadecimal format).
- Typography and visual style suggestions.
- Export to configuration files (CSS variables / JSON).

## How to Use This Project
1. Clone the repository:
   ```bash
   git clone https://github.com/ton-nom-utilisateur/vibecoding-ia-tool.git
   ```
2. Open the project in your code editor.
3. Review the `/docs` folder for design context and agent documentation.
4. Update or adapt the AI prompts and configuration for your own workflow.

## Notes
- This repository is intended as a prototype for design automation.
- The current implementation focuses on idea generation and structure rather than a finished product.
- Use the documentation in `/docs` to explore the project concept and agent design.

## Day 3 — Skills et agents métier

Le Founder OS de MoodboardAI dispose maintenant d'une équipe métier simulée et versionnée :

- 6 skills réutilisables dans [`founder_os/skills/`](founder_os/skills/) : Product Brief, SEO Research, Prospecting, Sales Copy, Admin Sandbox et Learning Coach ;
- 6 fiches agents dans [`docs/agent-cards/`](docs/agent-cards/) : Code / Produit, SEO / Marché, Prospection, Mail / Sales, Admin / Compta et Coach / Apprentissage ;
- un [protocole de simulation](docs/agent-simulation.md) avec instructions, niveaux d'autorisation et tests ;
- une [matrice agents / skills / tools](docs/agent-skill-tool-matrix.md) couvrant mémoire, risques et approvals ;
- 4 traces vérifiables dans [`evidence/runs/`](evidence/runs/) pour Code / Produit, SEO / Marché, Mail / Sales et Admin / Compta.

Toutes les intégrations externes sont simulées. Les sorties restent des brouillons locaux ; écriture persistante, publication, contact et opération financière nécessitent une validation humaine.

### Journal

- **2026-08-11 — THP-005** : création et validation documentaire de l'équipe métier Founder OS pour MoodboardAI.

### Repository

[GamePartsOnline/vibecoding-ia-tool](https://github.com/GamePartsOnline/vibecoding-ia-tool)

/* Section IA : uniquement des éléments déjà validés pour le CV. */
export const ia = [
  {
    code: 'IA-01',
    titre: { fr: 'IA agentique', en: 'Agentic AI' },
    texte: {
      fr: "Je confie des tâches complètes à des agents : recherches, automatisation de tâches répétitives, travail avec des sous-agents.",
      en: 'I hand complete tasks over to agents: research, automation of repetitive tasks, working with sub-agents.',
    },
    outils: ['Claude Code', 'T3 Code'],
    fond: 'bg-ink text-cream',
  },
  {
    code: 'IA-02',
    titre: { fr: "FinOps appliqué à l'IA", en: 'FinOps for AI' },
    texte: {
      fr: "Suivi et optimisation de la consommation de tokens et de crédits des outils d'IA que j'utilise.",
      en: 'Tracking and optimising the token and credit consumption of the AI tools I use.',
    },
    outils: [{ fr: 'Tokens', en: 'Tokens' }, { fr: 'Crédits', en: 'Credits' }],
    fond: 'bg-peach',
  },
  {
    code: 'IA-03',
    titre: { fr: 'IA au quotidien', en: 'AI every day' },
    texte: {
      fr: "IA générative au quotidien, génération d'images, modèles d'IA en local (LLM), et toujours une vérification des contenus produits par l'IA.",
      en: 'Generative AI every day, image generation, local AI models (LLMs), and always a check of AI-generated content.',
    },
    outils: ['Claude', 'Gemini', 'NotebookLM'],
    fond: 'bg-sage',
  },
]

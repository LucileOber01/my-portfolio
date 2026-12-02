/*
 * Succès de la couche de jeu.
 * - principal : l'exploration du board, c'est ce qui remplit la jauge (100 %).
 * - bonus : des actions utiles (CV, ticket…), en plus de la jauge.
 * - secret : des easter eggs, affichés « ??? » avec un indice tant qu'ils sont verrouillés.
 */
export const succes = [
  {
    id: 'arrivee',
    type: 'principal',
    xp: 10,
    titre: { fr: 'Premier commit', en: 'First commit' },
    description: { fr: 'Ouvrir le Product Board.', en: 'Open the Product Board.' },
  },
  {
    id: 'apropos',
    type: 'principal',
    xp: 10,
    titre: { fr: 'Brief lu', en: 'Brief read' },
    description: { fr: 'Consulter la section À propos.', en: 'Read the About section.' },
  },
  {
    id: 'competences',
    type: 'principal',
    xp: 10,
    titre: { fr: 'Backlog inspecté', en: 'Backlog inspected' },
    description: { fr: 'Parcourir le backlog de compétences.', en: 'Browse the skills backlog.' },
  },
  {
    id: 'ia',
    type: 'principal',
    xp: 10,
    titre: { fr: 'Mode agent', en: 'Agent mode' },
    description: { fr: 'Découvrir la section IA.', en: 'Discover the AI section.' },
  },
  {
    id: 'roadmap',
    type: 'principal',
    xp: 10,
    titre: { fr: 'Vision long terme', en: 'Long-term vision' },
    description: { fr: 'Consulter la roadmap.', en: 'Check the roadmap.' },
  },
  {
    id: 'releases',
    type: 'principal',
    xp: 20,
    titre: { fr: 'Release manager', en: 'Release manager' },
    description: { fr: 'Consulter toutes les releases de la page Projets.', en: 'View every release on the Projects page.' },
  },
  {
    id: 'contact',
    type: 'principal',
    xp: 10,
    titre: { fr: 'Point de contact', en: 'Point of contact' },
    description: { fr: 'Atteindre la section Contact.', en: 'Reach the Contact section.' },
  },
  {
    id: 'cv',
    type: 'bonus',
    xp: 15,
    titre: { fr: 'Dossier complet', en: 'Full file' },
    description: { fr: 'Télécharger le CV.', en: 'Download the résumé.' },
  },
  {
    id: 'ticket',
    type: 'bonus',
    xp: 25,
    titre: { fr: 'Ticket ouvert', en: 'Ticket opened' },
    description: { fr: 'Envoyer un message avec le formulaire.', en: 'Send a message through the form.' },
  },
  {
    id: 'code-source',
    type: 'bonus',
    xp: 10,
    titre: { fr: 'Lecture du code', en: 'Code review' },
    description: { fr: 'Ouvrir un code source sur GitHub.', en: 'Open source code on GitHub.' },
  },
  {
    id: 'bilingue',
    type: 'bonus',
    xp: 10,
    titre: { fr: 'Bilingue', en: 'Bilingual' },
    description: { fr: 'Changer de langue.', en: 'Switch language.' },
  },
  {
    id: 'nuit',
    type: 'bonus',
    xp: 10,
    titre: { fr: 'Changement de thème', en: 'Theme switch' },
    description: { fr: 'Passer en mode sombre ou clair.', en: 'Switch to dark or light mode.' },
  },
  {
    id: 'konami',
    type: 'secret',
    xp: 20,
    titre: { fr: 'Vieux réflexes', en: 'Old habits' },
    description: { fr: 'Entrer le code Konami : ↑ ↑ ↓ ↓ ← → ← → B A.', en: 'Enter the Konami code: ↑ ↑ ↓ ↓ ← → ← → B A.' },
    indice: { fr: 'Un code que les joueurs connaissent par cœur.', en: 'A code every gamer knows by heart.' },
  },
  {
    id: 'photo',
    type: 'secret',
    xp: 15,
    titre: { fr: 'Insistance', en: 'Persistence' },
    description: { fr: 'Cliquer 5 fois sur la photo.', en: 'Click the photo 5 times.' },
    indice: { fr: 'Certaines images aiment qu’on insiste.', en: 'Some pictures like a little persistence.' },
  },
  {
    id: 'console',
    type: 'secret',
    xp: 20,
    titre: { fr: 'sudo recruter', en: 'sudo hire' },
    description: { fr: 'Lancer la commande cachée dans la console.', en: 'Run the hidden command in the console.' },
    indice: { fr: 'Les développeurs savent où regarder.', en: 'Developers know where to look.' },
  },
]

export const idsPrincipaux = succes.filter((s) => s.type === 'principal').map((s) => s.id)

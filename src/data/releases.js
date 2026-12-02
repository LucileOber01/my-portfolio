import discord from '../assets/discord.svg'
import lapsus from '../assets/lapsus.webp'
import jobBoard from '../assets/rel-03-job-board.webp'
import portfolio from '../assets/rel-05-portfolio.webp'
import petitPousse from '../assets/rel-06-petit-pousse.webp'

export const releases = [
  {
    code: 'REL-01',
    titre: 'Job Board',
    badge: 'Epitech',
    statut: 'Livré',
    contexte: {
      fr: 'Projet Epitech T-WEB-501, prévu en binôme, réalisé seule',
      en: 'Epitech project T-WEB-501, planned for a pair, completed alone',
    },
    objectif: { fr: "Plateforme d'offres d'emploi", en: 'Job listing platform' },
    role: {
      fr: 'Développement complet : base de données, back-end et front-end',
      en: 'Full development: database, back end and front end',
    },
    resultat: { fr: 'Projet livré en solo dans les délais', en: 'Delivered solo, on time' },
    technos: { fr: 'MySQL, API REST, JavaScript', en: 'MySQL, REST API, JavaScript' },
    competences: ['SA-13 · MySQL', 'SA-10 · JavaScript'],
    visuel: 'bg-sage',
    image: jobBoard,
    alt: {
      fr: "Page d'accueil de NextStep : la liste des offres d'emploi",
      en: 'NextStep home page: the list of job offers',
    },
  },
  {
    code: 'REL-02',
    titre: 'Petit Pousse',
    badge: 'Simplon',
    statut: 'Livré',
    contexte: {
      fr: 'Formation Simplon : certification CMS (2022)',
      en: 'Simplon training: CMS certification (2022)',
    },
    objectif: {
      fr: 'Promouvoir la vente directe entre petits producteurs locaux et consommateurs',
      en: 'Promote direct sales between small local producers and consumers',
    },
    role: {
      fr: 'Projet solo : besoin, maquettes Figma, intégration et mise en ligne',
      en: 'Solo project: needs, Figma mock-ups, build and launch',
    },
    resultat: {
      fr: 'Site responsive livré · Lighthouse ordinateur : 90 accessibilité, 91 SEO',
      en: 'Responsive site shipped · Lighthouse desktop: 90 accessibility, 91 SEO',
    },
    technos: { fr: 'Figma, WordPress (thème Divi), MySQL', en: 'Figma, WordPress (Divi theme), MySQL' },
    competences: [
      { fr: 'SF-03 · Analyse du besoin', en: 'SF-03 · Needs analysis' },
      { fr: 'SF-07 · Maquettage sur Figma', en: 'SF-07 · Figma mock-ups' },
    ],
    visuel: 'bg-peach',
    image: petitPousse,
    alt: {
      fr: 'Maquettes ordinateur et mobile du site Petit Pousse',
      en: 'Desktop and mobile mock-ups of the Petit Pousse website',
    },
  },
  {
    code: 'REL-03',
    titre: 'Portfolio',
    badge: 'Epitech',
    statut: 'Livré',
    contexte: {
      fr: 'Projet Epitech : un portfolio professionnel',
      en: 'Epitech project: a professional portfolio',
    },
    objectif: {
      fr: 'Présenter mon profil de Product Owner pour décrocher une alternance',
      en: 'Present my Product Owner profile to land a work-study position',
    },
    role: {
      fr: 'Conception sur Figma, développement et déploiement en solo',
      en: 'Figma design, development and deployment, solo',
    },
    resultat: {
      fr: 'Site en ligne, bilingue, avec mode sombre et succès à débloquer, déployé automatiquement à chaque mise à jour',
      en: 'Live bilingual site, with dark mode and achievements to unlock, deployed automatically on every update',
    },
    technos: 'Figma, React, Tailwind CSS, GitHub Actions',
    competences: [{ fr: 'SF-07 · Maquettage sur Figma', en: 'SF-07 · Figma mock-ups' }, 'SA-14 · React'],
    visuel: 'bg-sage',
    image: portfolio,
    alt: {
      fr: "Maquette Figma de la page d'accueil du portfolio",
      en: 'Figma mock-up of the portfolio home page',
    },
    codeSource: 'https://github.com/LucileOber01/my-portfolio',
  },
  {
    code: 'REL-04',
    titre: 'NOX',
    badge: 'Pro',
    statut: 'Livré',
    contexte: {
      fr: 'Startup Lapsus, application mobile de réseau social',
      en: 'Lapsus startup, social network mobile app',
    },
    objectif: {
      fr: 'Créer un réseau social autour du réveil, avec des vidéos personnalisées',
      en: 'Build a social network around waking up, with personalised videos',
    },
    role: {
      fr: "Product Owner / Product Manager, jusqu'à Lead PM",
      en: 'Product Owner / Product Manager, up to Lead PM',
    },
    resultat: {
      fr: 'Produit conçu, priorisé et testé de bout en bout',
      en: 'Product designed, prioritised and tested end to end',
    },
    technos: 'Trello, Figma, GitHub',
    competences: [
      { fr: 'SF-01 · Backlog produit', en: 'SF-01 · Product backlog' },
      { fr: 'SF-02 · Priorisation', en: 'SF-02 · Prioritisation' },
    ],
    visuel: 'bg-peach',
    image: lapsus,
    alt: { fr: "Logo de l'application NOX", en: 'NOX app logo' },
  },
  {
    code: 'REL-05',
    titre: { fr: "Structuration d'une communauté Discord", en: 'Structuring a Discord community' },
    badge: 'Initiative',
    statut: 'Livré',
    contexte: {
      fr: "Communauté française d'un jeu mobile, plus de 500 membres",
      en: 'French community of a mobile game, more than 500 members',
    },
    objectif: {
      fr: 'Organiser et animer la communauté, coordonner la guilde',
      en: 'Organise and run the community, coordinate the guild',
    },
    role: {
      fr: 'Administratrice dans une équipe de 2 à 3 personnes : mise en place des bots, organisation des événements et des appels',
      en: 'Administrator in a team of 2 to 3: setting up bots, organising events and calls',
    },
    resultat: {
      fr: 'Top 5 mondial · 5 guildes dans le top 100',
      en: 'Top 5 worldwide · 5 guilds in the top 100',
    },
    technos: { fr: 'Discord, Carl-bot, GiveawayBot, bots personnalisés', en: 'Discord, Carl-bot, GiveawayBot, custom bots' },
    competences: [
      { fr: 'SF-04 · Animation', en: 'SF-04 · Running events' },
      { fr: 'SF-06 · Coordination', en: 'SF-06 · Coordination' },
    ],
    visuel: 'bg-sage',
    image: discord,
    alt: { fr: 'Logo Discord', en: 'Discord logo' },
    logo: true,
  },
  {
    code: 'REL-06',
    titre: { fr: 'Simulateur de combat', en: 'Battle simulator' },
    badge: 'Initiative',
    statut: 'En cours',
    contexte: {
      fr: 'Communauté gaming : un simulateur développé en interne',
      en: 'Gaming community: a simulator built in-house',
    },
    objectif: {
      fr: "Aider les joueurs à tester leurs compositions d'équipe contre les boss",
      en: 'Help players test their team compositions against bosses',
    },
    role: {
      fr: 'V1 : recette et tests · V2 : développement en solo',
      en: 'V1: acceptance testing · V2: solo development',
    },
    resultat: {
      fr: 'V1 recettée et mise à disposition de la communauté ; V2 en préparation',
      en: 'V1 tested and released to the community; V2 in preparation',
    },
    technos: 'Python, Node.js, React',
    competences: [
      { fr: 'SF-05 · Recettes et tests', en: 'SF-05 · Acceptance testing' },
      { fr: 'SA-08 · Veille technologique', en: 'SA-08 · Technology watch' },
    ],
    visuel: 'bg-peach',
    mention: { fr: 'Projet privé', en: 'Private project' },
  },
]

// ────────────────────────────────────────────────────────────
//  CONTENU PAR DÉFAUT DU SITE
//  - Sert de contenu de secours si l'API ne répond pas.
//  - Sert à remplir la base au premier lancement (npm run seed dans server/).
//  Ensuite, tout se modifie depuis le dashboard : /admin
// ────────────────────────────────────────────────────────────

export const profile = {
  name: 'Esli Daniel Sombo',
  handle: 'daniel',
  jobTitle: 'Étudiant en Master 2, Ingénierie Data & Cloud Computing et Génie Logiciel',
  tagline: 'MASTER 2 · INGÉNIERIE DATA & CLOUD COMPUTING · ESATIC · ABIDJAN',
  intro: 'Je m’appelle Daniel Sombo. Développeur full-stack, je conçois des applications web et outils de bout en bout, de l’analyse du besoin jusqu’à la mise en ligne. Aujourd’hui, j’élargis mon terrain vers la data et le cloud.',
  status: "Disponible · stage de fin d'études",
  city: "Abidjan, Côte d'Ivoire",
  year: 2026,
}

// Couleurs du site
// accent : 'orange' | 'cobalt' | 'emeraude' | 'lime' | 'violet' | 'custom'
// customAccent : utilisée quand accent = 'custom' (#RRGGBB)
// background / ink : fond et texte (vide = valeurs d'origine)
export const theme = {
  accent: 'custom',
  customAccent: '#1d4ed8',
  background: '#f3f5f9',
  ink: '#0f172a',
}

// Sections affichées sur le site (Contact est toujours affichée)
export const sections = {
  parcours: true,
  experience: true,
  projets: true,
  certifs: true,
  stack: true,
  moments: true,
}

// ─── Expérience professionnelle ───
// start / end au format 'AAAA-MM' ; current: true = poste actuel (end ignoré)
export const experiences = [
  {
    id: '6adfed4d9729aec957d99c2a',
    role: 'Développeur Full Stack Junior',
    company: 'Y3 AUDIT & CONSEILS',
    location: "Abidjan, Cocody Riviera 4, M'Badon",
    start: '2024-04',
    end: '2024-07',
    current: false,
    description: "Cabinet d'expertise comptable et d'audit, département Conseil opérationnel. Analyse et conception : modélisation du processus de recrutement (workflows As Is / To Be), cahier des charges et conception UML. Développement : application web avec Vue.js, Flask et MongoDB, dont un tri automatique des CV par un script Python.",
    stack: ['Vue.js 3', 'JavaScript', 'Flask', 'MongoDB', 'Python', 'Tailwind CSS', 'Postman', 'Draw.io'],
  },
  {
    id: '6ae31c532ab91cb47be82ba0',
    role: 'Développeur frontend',
    company: 'Y3 AUDIT & CONSEILS',
    location: "Abidjan, Cocody Riviera 4, M'Badon",
    start: '2024-08',
    end: '2024-11',
    current: false,
    description: 'Développement de l’interface d’un outil interne de génération automatique de documents pour le cabinet : lettres de mission, contrats, rapports d’audit et attestations. Réalisation des écrans en Vue.js et connexion à l’API du backend.',
    stack: ['Vue.js', 'JavaScript', 'Adobe XD', 'TailwindCSS', 'Git/Github'],
  },
]

// CV : dépose ton PDF dans public/ avec ce nom de fichier
export const cv = {
  file: '/cv-daniel.pdf',
  downloadName: 'CV_SOMBO_Esli_Daniel.pdf',
  label: 'daniel_sombo.pdf',
  meta: 'PDF',
}

export const links = {
  email: 'mailto:danielsombo55@gmail.com',
  emailLabel: 'danielsombo55@gmail.com',
  github: 'https://github.com/danielSombo/',
  linkedin: 'https://www.linkedin.com/in/daniel-sombo-75b94926b/',
}

// Les étapes du pipeline = les sections du site, dans l'ordre.
// La numérotation (01, 02…) se recalcule selon les sections activées.
export const stages = [
  { id: 'parcours', step: 'INGEST', label: 'Parcours', title: 'Ce qui entre' },
  { id: 'experience', step: 'RUN', label: 'Expérience', title: 'Ce qui tourne en prod' },
  { id: 'moments', step: 'SNAPSHOT', label: 'Moments', title: "Hors de l'écran" },
  { id: 'projets', step: 'TRANSFORM', label: 'Projets', title: "Ce que j'en fais" },
  { id: 'certifs', step: 'VALIDATE', label: 'Certifs', title: 'Ce qui est validé' },
  { id: 'stack', step: 'LOAD', label: 'Stack', title: 'Ce qui est chargé' },
  { id: 'contact', step: 'SERVE', label: 'Contact', title: 'Écrivons la suite' },
]

// ─── Certifications ───
// status : 'obtenue' (badge VALIDÉE + bouton Vérifier) ou 'prevue' (badge PRÉVUE animé)
export const certifications = [
  {
    id: '6adff3219729aec957d99c71',
    name: 'CCNA : Introduction aux réseaux',
    issuer: 'CISCO NETWORK ACADEMY',
    code: 'CCNA',
    status: 'obtenue',
    date: 'Août 2023',
    verifyUrl: 'https://www.credly.com/badges/f20b2d7f-6e2b-4b5a-b330-1222bc742dc4/linked_in_profile',
  },
  {
    id: '6adf8d11ee06a5aae55e9d12',
    name: 'GoMyCode — CERTIFICATE OF COMPLETION SOFTWARE DEVELOPER BOOTCAMP',
    issuer: 'GoMyCode',
    code: 'BOOTCAMP',
    status: 'obtenue',
    date: 'Septembre 2025 - Octobre 2025',
    verifyUrl: null,
  },
]

export const parcours = [
  {
    id: '6adfea219729aec957d99be7',
    source: 'SOURCE_01 · 2021',
    title: 'Baccalauréat série D',
    text: 'Bac scientifique obtenu au Lycée Municipal de Bonoua.',
    highlight: false,
    moments: '',
  },
  {
    id: '6adfea6c9729aec957d99bf4',
    source: 'SOURCE_02 · 2024',
    title: 'Licence professionnelle TWIN',
    text: 'Technologies du Web et Images Numériques à l’ESATIC, mémoire sur une plateforme de recrutement.',
    highlight: false,
    moments: '',
  },
  {
    id: '6adfea8d9729aec957d99c01',
    source: 'SOURCE_03 · 2026',
    title: 'Master 1 SIGL',
    text: 'Système d’Information et Génie Logiciel à l’ESATIC : conception, développement et gestion de projets logiciels.',
    highlight: false,
    moments: '',
  },
  {
    id: '6adfeab39729aec957d99c0e',
    source: 'SOURCE_04 · EN COURS',
    title: 'Master 2 SIGL · Data & Cloud Computing',
    text: 'Option Ingénierie Data & Cloud Computing à l’ESATIC : Big Data, Machine Learning et cloud.',
    highlight: false,
    moments: '',
  },
  {
    id: '6adfeaf09729aec957d99c1b',
    source: 'SOURCE_05 · RECHERCHÉ',
    title: 'Le stage pour projet de fin d’études',
    text: 'Je recherche un stage de fin d’études de 4 à 6 mois à partir de janvier 2027, en logiciel, data ou cloud.',
    highlight: true,
    moments: '',
  },
]

export const projects = [
  {
    id: '6ae477de0670a76d3562bb4b',
    name: 'RH-Form',
    kind: 'STAGE 2024',
    tagline: 'Plateforme de recrutement pour le cabinet Y3 AUDIT & CONSEILS : score des CV par critères, test en ligne, entretiens et suivi du candidat.',
    learned: 'Partir du besoin métier avant de coder : analyser le processus existant, repérer ses faiblesses, puis concevoir un outil qui laisse la décision aux recruteurs. Modéliser avec BPMN et UML, et organiser une base MongoDB autour du dossier de candidature.',
    stack: ['Vue.js', 'Tailwind CSS', 'Flask', 'MongoDB', 'BPMN', 'UML'],
    demo: null,
    repo: null,
    categories: ['processus', 'logiciel'],
    inProgress: false,
    imageId: '6ae478080670a76d3562bb59',
  },
  {
    id: '6ae0f088953e0d0b68fd1178',
    name: 'RENKA',
    kind: 'PROJET PHARE · PROCESSUS MÉTIER',
    tagline: 'Plateforme de gestion des missions d’un cabinet d’expertise comptable : le client dépose ses pièces depuis son téléphone, le cabinet suit chaque dossier jusqu’à la facture.',
    learned: 'Analyser un processus métier (SIPOC, BPMN As Is / To Be), en tirer un cahier des charges, puis le transformer en application : suivi des dossiers par étapes, relances automatiques, facture PDF et mise en ligne sur Vercel, Render et Neon.',
    stack: ['Vue 3', 'Tailwind CSS', 'Pinia', 'Node.js', 'Express', 'PostgreSQL', 'Prisma'],
    demo: 'https://renka-pi.vercel.app/connexion',
    repo: null,
    categories: ['processus', 'logiciel'],
    inProgress: false,
    imageId: '6ae0f4f7953e0d0b68fd1228',
  },
  {
    id: '6b3573812f24d65777be2c74',
    name: 'ParleÀTaBase',
    kind: 'IA · DONNÉES',
    tagline: "Un agent IA qui répond en français aux questions posées sur une base PostgreSQL ou MongoDB : il écrit la requête, l'exécute en lecture seule et affiche un tableau et un graphique.",
    learned: "La différence entre un chatbot et un agent qui utilise des outils, et la protection d'une base : vérification de chaque requête, exécution et compte en lecture seule.",
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'MongoDB', 'Groq'],
    demo: null,
    repo: null,
    categories: ['logiciel', 'data'],
    inProgress: true,
    imageId: '6b35743f2f24d65777be2c82',
  },
  {
    id: '6b357e4029780bbbd6f8ac2e',
    name: 'Kalan',
    kind: 'MOBILE · HORS LIGNE',
    tagline: "Une application mobile pour suivre ses cours et faire ses quiz sans connexion. Tout se synchronise au retour du réseau, et l'enseignant suit la classe sur un tableau de bord web.",
    learned: "Garder les données sur le téléphone, mettre les actions en file d'attente et les envoyer au retour du réseau sans créer de doublons.",
    stack: ['Expo', 'React Native', 'React', 'Node.js', 'Express', 'PostgreSQL', 'SQLite'],
    demo: null,
    repo: null,
    categories: ['logiciel'],
    inProgress: true,
    imageId: '6b357e5129780bbbd6f8ac3c',
  },
]

// ─── Moments ───
// Les photos de la vie professionnelle. context = étiquette de l'expérience liée
// (la même que le champ « moments » d'une étape du parcours).
// Les photos (id) sont servies par l'API et arrivent quand elle répond.
export const moments = [
  {
    id: '6adf8d13ee06a5aae55e9d31',
    title: "Compte rendu annuel des travaux avec l'équipe du cabinet",
    context: 'Y3 Audit & Conseils',
    place: 'Boulay Beach Resort, Île Boulay (BBR)',
    date: '2025',
    description: 'Team building du cabinet',
    photos: [
      {
        id: '6adff57b9729aec957d99cfd',
        caption: 'Cabinet Y3 Audit & Conseils',
      },
      {
        id: '6adff5ad9729aec957d99d1b',
        caption: 'Photo de famille Y3',
      },
      {
        id: '6adff5c69729aec957d99d39',
        caption: "L'after work",
      },
    ],
  },
  {
    id: '6adf8d13ee06a5aae55e9d32',
    title: "Tournoi inter-cabinets, dans l'équipe de Y3",
    context: 'Y3 Audit & Conseils',
    place: "Temple du Foot d'Akouedo à Abidjan",
    date: '2025',
    description: "Entreprise évènementiel qui se charge d'organiser des activités sportives et sociales inter-cabinets",
    photos: [
      {
        id: '6adff47d9729aec957d99cd2',
        caption: 'Team Y3 Audit & Conseils - TIC 2025',
      },
    ],
  },
  {
    id: '6adff7479729aec957d99d6d',
    title: 'Soutenance de la Licence',
    context: '',
    place: 'Ecole Supérieure Africaine des TICs (ESATIC)',
    date: '14 Septembre 2024',
    description: 'ESATIC pour la soutenance et les diplômes',
    photos: [
      {
        id: '6adff7579729aec957d99d7d',
        caption: 'Diplôme mémoire-1',
      },
      {
        id: '6adff7929729aec957d99d9b',
        caption: 'Soutenance membres du jury',
      },
      {
        id: '6adff7b99729aec957d99db9',
        caption: 'Soutenance, photo avec la famille',
      },
    ],
  },
]

export const marquee = {
  solid: ['Vue.js', 'React', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Git / GitHub', 'SQL', 'MariaDB', 'Supabase'],
  outline: ['Docker', 'FastAPI', 'TypeScript', 'Tailwind', 'Scala', 'Hadoop', 'Knime Analytics Platform', 'Oracle Analytics Serveur'],
}

export const stackGroups = [
  {
    id: '6adf8d12ee06a5aae55e9d28',
    label: 'FRONT',
    items: 'JavaScript, Python, Vue.js, React.Js, Tailwind CSS',
    learning: false,
  },
  {
    id: '6adf8d12ee06a5aae55e9d29',
    label: 'BACK',
    items: 'Node.js / Express, Flask, API REST, Python, FastAPI, Scala',
    learning: false,
  },
  {
    id: '6adf8d12ee06a5aae55e9d2a',
    label: 'DONNÉES & CLOUD',
    items: 'PostgreSQL, MongoDB, Docker, Hadoop, SQL, MariaDB, Supabase, KNIME Analytics Platform, Oracle Analytics Server',
    learning: false,
  },
]

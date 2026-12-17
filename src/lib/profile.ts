// Contenu du CV (public/cv/yanis-harrat-cv.pdf) affiché sur l'accueil.
// On modifie le profil ici, sans toucher aux composants de mise en page.

export type Certification = {
  issuer: string;
  title: string;
  /** Badge officiel fourni par Yanis, dans `public/images/certifs/`. Sans badge : texte seul. */
  badge?: string;
  /** Page publique qui permet de vérifier la certification. */
  verifyUrl?: string;
};

export const CERTIFICATIONS: readonly Certification[] = [
  { issuer: "Cisco", title: "Introduction to Cybersecurity", badge: "/images/certifs/cisco-intro-cybersecurity.png" },
  { issuer: "Google", title: "IT Support Professional Certificate", badge: "/images/certifs/google-it-support.png" },
  {
    issuer: "Google",
    title: "Cybersécurité Professional Certificate",
    badge: "/images/certifs/google-cybersecurity.png",
  },
  { issuer: "EBIOS", title: "Risk Manager, le MOOC", badge: "/images/certifs/ebios-risk-manager.png" },
  { issuer: "Anthropic", title: "AI Fluency: Framework & Foundations" },
  { issuer: "Anthropic", title: "Claude Code in Action" },
  { issuer: "Anthropic", title: "Claude 101" },
];

// ---------------------------------------------------------------------------
// Accueil « Générique »
// ---------------------------------------------------------------------------

const role = "Technicien systèmes & réseaux";
const city = "Paris";
const start = "septembre\u00a02027";
const rhythm = "3 j entreprise · 2 j école";

/** Premier écran. Année de BTS, date et lieu confirmés par Yanis le 2026-11-13. */
export const OPENING = {
  role,
  city,
  start,
  rhythm,
  /** Ce que cherche Yanis, lisible avant le défilement : le rôle, la durée, le lieu, la date. */
  statement:
    // Espaces insécables : « je », « à » et l'année ne restent pas seuls en fin de ligne.
    `${role}, je\u00a0cherche une alternance de deux ans à\u00a0${city}, à\u00a0partir de ${start}.`,
  synopsis:
    "Active Directory, Microsoft 365 et Intune en production. Windows Server et Proxmox dans mes labs. Python et n8n pour automatiser le reste.",
  synopsisAccent: "Prêt à rejoindre votre équipe.",
  slate: [
    { label: "Formation", value: "BTS SIO SISR · AURLOM" },
    { label: "Rythme", value: rhythm },
    { label: "Expérience", value: "Helpdesk N1/N2 · Secours Catholique" },
  ],
} as const;

type Act = {
  /** Début, `YYYY` ou `YYYY-MM` : sert uniquement à vérifier l'ordre. */
  start: string;
  /** Période affichée après « Acte N ». */
  period: string;
  /** Ville ou durée, en légende secondaire. */
  note: string;
  place: string;
  role: string;
  text: string;
  keywords: readonly string[];
  /** L'acte en cours : son numéro est plein au lieu d'être en contour. */
  current?: boolean;
};

/** Un acte par expérience, dans l'ordre chronologique, la formation en cours en dernier. */
export const ACTS: readonly Act[] = [
  {
    start: "2023-09",
    period: "sept. 2023 → janv. 2025",
    note: "16 mois",
    place: "Coco Rocco",
    role: "Chef de rang",
    text: "Un restaurant à forte activité. J'accueille et je conseille les clients, je gère plusieurs demandes à la fois, je coordonne la salle et la cuisine, j'encadre les commis.",
    keywords: ["Relation client", "Priorisation", "Encadrement"],
  },
  {
    start: "2024-09",
    period: "2024",
    note: "Paris",
    place: "École 42",
    role: "Piscine · cursus Concepteur Développeur d'Applications",
    text: "Là où j'apprends à coder, et surtout à chercher la solution par moi-même.",
    keywords: ["Programmation", "Autonomie"],
  },
  {
    start: "2025-01",
    period: "janv. → juin 2025",
    note: "Meaux",
    place: "IUT Meaux",
    role: "Consultant IT junior & développeur",
    text: "Je refonds un système d'information : analyse des besoins, bases SQL, automatisations en Python et JavaScript, workflows n8n. Je livre la solution et je forme les utilisateurs.",
    keywords: ["Airtable", "n8n", "Python", "SQL", "Git"],
  },
  {
    start: "2026-06",
    period: "juin → sept. 2026",
    note: "4 mois",
    place: "Secours Catholique",
    role: "Technicien helpdesk N1/N2",
    text: "En production. Tickets sous SLA sur Zendesk, incidents Windows, administration Microsoft 365 et Entra ID, postes déployés avec Autopilot et gérés avec Intune et Defender, comptes Active Directory, diagnostics réseau, escalade N3 et procédures.",
    keywords: ["AD DS", "Microsoft 365", "Entra ID · Intune", "TCP/IP · DNS · VPN", "SLA"],
  },
  {
    start: "2027-09",
    period: "sept. 2027 → 2029",
    note: "Paris",
    place: "BTS SIO SISR",
    role: "AURLOM · en alternance",
    text: "Après une 1re année de BTS SIO à Fénelon Sup, j'entre à l'AURLOM en septembre 2027. Je cherche l'entreprise où jouer la suite : 2 ans d'alternance, 3 jours en entreprise, 2 jours à l'école.",
    keywords: ["Systèmes", "Réseaux", "Alternance 3 j / 2 j"],
    current: true,
  },
];

export const PRIOR_STUDIES = {
  bts: "1re année de BTS SIO, Fénelon Sup (2025-2026)",
  bac: "Bac Pro SN ARED, Lycée Newton (2022)",
} as const;

export const FIELD_WORK = {
  context: "En production · Secours Catholique",
  text: "J’ai utilisé Autopilot pour déployer des postes Windows et Intune pour les gérer.",
};

export type SheetRow = {
  label: string;
  items: string;
  /** Exemples de pratique ajoutés à la grille sur téléphone. */
  mobileDetails?: string;
  /** Liste principale si la grille regroupe les compétences différemment. */
  mobileItems?: string;
  /** Précision secondaire, affichée en retrait. */
  aside?: string;
  desktopAside?: string;
};

const packetTracer = "Cisco Packet Tracer";
const microsoftTools = "GPO, Entra ID, Intune, Defender, Autopilot, Microsoft 365";

/** Fiche technique : compétences du CV, par familles. */
export const SHEET = [
  {
    label: "Systèmes",
    items: "Windows Server 2019 · 2022 · 2025, Linux Debian, Ubuntu Server, Windows, macOS",
    mobileDetails: "SSH, analyse de logs, serveurs de fichiers, sauvegardes, maintenance PC",
  },
  {
    label: "Microsoft",
    items: `AD DS, ${microsoftTools}`,
    mobileItems: `Active Directory (AD\u00a0DS), ${microsoftTools}`,
    mobileDetails: "comptes, groupes, OU, droits NTFS, jonction au domaine",
    aside: "modèle AGDLP",
  },
  {
    label: "Réseaux",
    items: "TCP/IP, VLAN, routage, NAT, HSRP, VPN, DNS, DHCP, DFS-N, DFS-R",
    mobileDetails: `LAN, modèle OSI, routeurs, modems, schémas réseau, ${packetTracer}`,
  },
  {
    label: "Sécurité",
    items: "OPNsense, pfSense",
    mobileDetails: "WireGuard, segmentation VLAN, Traefik, protection des postes et des secrets",
    aside: "gestion des accès",
  },
  {
    label: "Virtualisation",
    items: "Proxmox, VMware, Docker",
    mobileDetails: "VM Windows, snapshots, Docker Compose, pare-feu virtuels, hébergement de services",
  },
  {
    label: "Support",
    items: "N1/N2, ticketing Zendesk, diagnostic matériel et réseau, équipements FTTH",
    desktopAside: packetTracer,
    mobileItems:
      "N1/N2 sur Zendesk, diagnostic matériel et réseau, FTTH, qualification des tickets, SLA, dépannage logiciel, gestion du parc, escalade N3",
  },
  {
    label: "Code",
    items: "Python, JavaScript, SQL, n8n, Git",
    mobileItems: "Python, PowerShell, Bash, JavaScript, TypeScript, Next.js, Swift, SwiftUI, SQL, YAML, n8n, Git, GitHub",
  },
  {
    label: "Méthodes",
    items: "Rédaction de procédures, formation des utilisateurs, méthode agile",
    mobileDetails: "analyse des besoins, tests fonctionnels, modélisation des données, revue de code, veille technique",
  },
  {
    label: "Formation",
    items: `BTS SIO SISR, AURLOM (dès septembre 2027) · ${PRIOR_STUDIES.bts} · Piscine, École 42 (2024)`,
    aside: PRIOR_STUDIES.bac,
  },
] as const satisfies readonly SheetRow[];

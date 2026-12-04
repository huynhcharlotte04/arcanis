import type { ClientCompany } from "@/lib/types";

// QSEAL13 — exercice final (6 étapes du cycle BPM). Chaque cabinet traite une
// entreprise indépendante (voir mission.ts, mandate.company) : ce
// placeholder n'est utilisé qu'avant la résolution d'un mandat (ex. écran de
// pilotage formateur, avant sélection) et ne représente aucune entreprise
// réelle de l'exercice.
export const company: ClientCompany = {
  name: "5 entreprises indépendantes",
  monogram: "Q13",
  presentation:
    "Chaque cabinet reçoit une entreprise cliente différente, dans un secteur différent, avec un processus cible jamais piloté à ce jour. Voir le détail par cabinet dans le tableau d'attribution.",
  location: "Variable selon l'entreprise attribuée à chaque cabinet",
  headquartersVisual: "Variable selon l'entreprise attribuée à chaque cabinet",
  sector: "Secteurs variés (santé, assurance, e-commerce, industrie, secteur public)",
  products: ["Variable selon l'entreprise attribuée à chaque cabinet"],
  organization: ["Variable selon l'entreprise attribuée à chaque cabinet"],
  certifications: ["Variable selon l'entreprise attribuée à chaque cabinet"],
  strategicObjectives: [
    "Instaurer un management par les processus (approche BPM) sur le processus confié à chaque cabinet",
    "Donner à chaque cabinet un cas distinct, pour une restitution croisée utile"
  ],
  mainContact: {
    name: "Variable selon l'entreprise attribuée à chaque cabinet",
    role: "Variable selon l'entreprise attribuée à chaque cabinet",
    email: ""
  },
  mandateIssues: ["Variable selon l'entreprise attribuée à chaque cabinet"],
  currentSituation: ["Variable selon l'entreprise attribuée à chaque cabinet"],
  constraints: ["Variable selon l'entreprise attribuée à chaque cabinet"],
  risks: ["Variable selon l'entreprise attribuée à chaque cabinet"],
  revenue: "Variable selon l'entreprise attribuée à chaque cabinet",
  headcount: "Variable selon l'entreprise attribuée à chaque cabinet",
  clients: ["Variable selon l'entreprise attribuée à chaque cabinet"]
};

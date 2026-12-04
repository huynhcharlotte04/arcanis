// Générateur des documents PDF du module « Management des processus QSE —
// Approche BPM » (QSEAL13, exercice final).
//
// Chaque cabinet traite une entreprise cliente indépendante, avec UN
// processus cible jamais mesuré ni piloté : Luméa Santé (clinique privée),
// Assurnova (assurance auto), CirculR (e-commerce), Dynotek (industrie),
// Civitéo (collectivité territoriale). Chaque entreprise a son propre jeu de
// documents (organigramme, 5 témoignages, données chiffrées du processus
// actuel, tableau de bord, note de mandat), rendu avec l'en-tête commun de la
// plateforme mais le nom et le monogramme de SON entreprise (voir
// ./lib/letterhead.mjs). Les étudiants doivent construire eux-mêmes le
// SIPOC, le logigramme, la valeur ajoutée, le Pareto et l'Ishikawa à partir
// de ces documents bruts — aucun diagnostic n'est donné en l'état.
//
// Prérequis : pdfkit doit être résolvable (lien symbolique ou installation).
// Puis : `node scripts/generate-qseal13-pdfs.mjs`.

import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildDocument } from "./lib/letterhead.mjs";

const ROOT = path.resolve(fileURLToPath(import.meta.url), "../..");
const OUT = path.join(ROOT, "public/documents/qseal13-bpm");
const BANNER = "Management des processus QSE — Approche BPM";

function build(ref, rel, docTitle, blocks, companyName, monogram) {
  return buildDocument({
    outPath: path.join(OUT, rel),
    ref,
    headerSubtitle: BANNER,
    docTitle,
    blocks,
    companyName,
    monogram
  });
}

// -- Fabriques de documents récurrents, par entreprise ---------------------

function ficheOrganigramme(ref, rel, { company, monogram, dg, equipe, effectif, siteDetail }) {
  return build(
    ref,
    rel,
    "Organigramme",
    [
      { meta: [["Référence", ref], ["Entreprise", company], ["Diffusion", "Encadrement, sur demande auditeurs/clients"]] },
      { h: "Direction" },
      { table: { head: ["Fonction", "Nom", "Rattachement"], widths: [2.2, 1.6, 1.6], rows: [[dg.role, dg.nom, "—"], ...equipe.map((p) => [p.role, p.nom, dg.nom])] } },
      { h: "Effectif" },
      { p: effectif },
      { h: "Implantation" },
      { p: siteDetail }
    ],
    company.toUpperCase(),
    monogram
  );
}

function ficheTemoignage(ref, rel, { company, monogram, auteur, role, paragraphs }) {
  return build(
    ref,
    rel,
    `Témoignage — ${auteur}, ${role}`,
    [
      { meta: [["Entreprise", company], ["Rédigé par", auteur], ["Fonction", role], ["Nature", "Témoignage libre, aucun diagnostic fourni"]] },
      ...paragraphs.map((p) => ({ p }))
    ],
    company.toUpperCase(),
    monogram
  );
}

function ficheDonneesProcessus(ref, rel, { company, monogram, processus, intro, steps, incidents }) {
  return build(
    ref,
    rel,
    `Données du processus actuel — ${processus}`,
    [
      { p: intro },
      { meta: [["Entreprise", company], ["Processus observé", processus], ["Nature", "Données brutes, aucune analyse fournie"]] },
      { h: "Étapes observées et durées moyennes" },
      { table: { head: ["Étape", "Durée moyenne"], widths: [3.2, 1.3], rows: steps.map((s) => [s.label, s.duree]) } },
      { h: "Échantillon de dossiers avec retard ou incident" },
      { table: {
        head: ["N°", "Dossier", "Retard / incident constaté"],
        widths: [0.5, 1.4, 2.6],
        rows: incidents.map((inc, i) => [String(i + 1), inc.dossier, inc.constat])
      } },
      { h: "À faire" },
      { p: "Classez ces étapes en valeur ajoutée / non valeur ajoutée, puis regroupez les causes de retard pour construire votre propre Pareto et votre Ishikawa — aucune catégorie n'est pré-établie ici." }
    ],
    company.toUpperCase(),
    monogram
  );
}

function ficheTableauBord(ref, rel, { company, monogram, intro, indicateurs }) {
  return build(
    ref,
    rel,
    "Tableau de bord actuel",
    [
      { p: intro },
      { meta: [["Entreprise", company], ["Périodicité", "Suivi mensuel, non consolidé par processus"], ["Nature", "Indicateurs existants, non reliés entre eux"]] },
      { h: "Indicateurs disponibles aujourd'hui" },
      { table: { head: ["Indicateur", "Valeur actuelle"], widths: [3, 1.5], rows: indicateurs.map((i) => [i.label, i.valeur]) } },
      { h: "À faire" },
      { p: "Ces indicateurs existent mais ne sont pas reliés à une décision. Construisez le tableau de bord qui manque : des indicateurs de résultat, de pilotage et de risque, reliés au processus cible que vous proposerez." }
    ],
    company.toUpperCase(),
    monogram
  );
}

function noteMandat(ref, rel, { company, monogram, cabinet, processus, contexte, perimetre, attendus, vigilance }) {
  return build(
    ref,
    rel,
    `Note de mandat — ${company}`,
    [
      { meta: [["Équipe missionnée", cabinet], ["Entreprise", company], ["Processus confié", processus], ["Émetteur", "Direction générale"], ["Statut", "Validé"]] },
      { h: "Contexte" },
      { p: contexte },
      { h: "Périmètre confié" },
      { p: perimetre },
      { h: "Attendus du COMEX" },
      { list: attendus },
      { h: "Points de vigilance" },
      { list: vigilance }
    ],
    company.toUpperCase(),
    monogram
  );
}

// -- Document commun (toutes les entreprises) -------------------------------

await build(
  "REGLES-002",
  "direction/REGLES-002_Regles_Exercice.pdf",
  "Règles de l'exercice final",
  [
    { p: "Document commun aux 5 cabinets de cette session, quelle que soit l'entreprise confiée." },
    { meta: [["Émetteur", "Direction de la simulation"], ["Version", "1.0"], ["Statut", "Validé"]] },
    { h: "Principe" },
    { p: "Chaque cabinet reçoit une entreprise cliente différente, dans un secteur différent, avec UN processus cible jamais mesuré ni piloté à ce jour. Votre travail est d'appliquer les six étapes du cycle BPM à ce processus et de construire une trajectoire complète." },
    { h: "Les six étapes du cycle BPM" },
    { list: [
      "1. Modélisation — comment le processus fonctionne-t-il vraiment ? (SIPOC, logigramme à couloirs, BPMN)",
      "2. Analyse — où perd-on de la valeur ? (valeur ajoutée, Ishikawa, Pareto)",
      "3. Design — comment devrait-il fonctionner ? (processus cible et gains)",
      "4. Mesure — comment sait-on que ça marche ? (tableau de bord)",
      "5. Technologie et transformation — comment passe-t-on à l'action ? (feuille de route)",
      "6. Organisation — qui pilote dans la durée ? (gouvernance et maturité)"
    ] },
    { h: "Ce qui est fourni pour votre entreprise" },
    { list: [
      "Une fiche entreprise (dossier client de la plateforme)",
      "Un organigramme",
      "Cinq témoignages narratifs (le dirigeant puis les 4 responsables), décrivant en prose ce que chacun fait réellement",
      "Des données chiffrées sur le processus actuel (étapes, durées, échantillon d'incidents)",
      "Un tableau de bord actuel (indicateurs existants, non reliés entre eux)",
      "Une note de mandat précisant les attendus"
    ] },
    { h: "Comment le COMEX évalue votre restitution" },
    { table: { head: ["Critère", "Ce que le COMEX regarde", "Poids"], widths: [1.3, 2.9, 0.6], rows: [
      ["Diagnostic", "Les causes racines sont identifiées, pas seulement les symptômes.", "20 %"],
      ["Processus cible", "Choix argumentés, gains chiffrés, scénario justifié.", "20 %"],
      ["Mesure", "Indicateurs pertinents, reliés à des décisions.", "15 %"],
      ["Gouvernance", "Pilote, manager QSE et sponsor clairement positionnés.", "15 %"],
      ["Conduite du changement", "Feuille de route réaliste, risques humains traités.", "20 %"],
      ["Restitution", "Clarté, temps tenu, réponses aux questions.", "10 %"]
    ] } },
    { h: "Restitution croisée" },
    { p: "Chaque cabinet restitue devant la classe. Comme les 5 entreprises sont différentes, chaque restitution apporte un cas réellement nouveau aux autres équipes." }
  ]
);

// -- Luméa Santé (Cabinet Horizon, santé / clinique privée) -----------------

ficheOrganigramme("ORG-LS", "lumea/ORG-LS_Organigramme.pdf", {
  company: "Luméa Santé",
  monogram: "LS",
  dg: { role: "Directrice d'établissement", nom: "Hélène Vasseur" },
  equipe: [
    { role: "Cadre de santé, Hospitalisation", nom: "Thomas Lindqvist" },
    { role: "Médecin coordonnateur", nom: "Dr. Amara Diallo" },
    { role: "Responsable admissions et facturation", nom: "Nadia Belkacem" },
    { role: "Responsable qualité et gestion des risques", nom: "Julien Fabre" }
  ],
  effectif: "310 collaborateurs, entre les services de soins, le plateau administratif et les fonctions support.",
  siteDetail: "Établissement unique à Montpellier : hospitalisation, bloc opératoire, maternité et services administratifs."
});

ficheTemoignage("TEM-LS-DG", "lumea/TEM-LS-1_Temoignage_Helene_Vasseur.pdf", {
  company: "Luméa Santé",
  monogram: "LS",
  auteur: "Hélène Vasseur",
  role: "Directrice d'établissement",
  paragraphs: [
    "Chaque mois, je réunis le comité de direction pour faire le point sur l'activité et les indicateurs de l'établissement. La visite de certification approche, et je sais que notre parcours de sortie des patients n'a jamais été vraiment regardé.",
    "Je reçois régulièrement des remontées de familles mécontentes de l'attente avant la sortie, mais je n'ai aucune donnée qui me dise où, précisément, le temps se perd."
  ]
});

ficheTemoignage("TEM-LS-2", "lumea/TEM-LS-2_Temoignage_Thomas_Lindqvist.pdf", {
  company: "Luméa Santé",
  monogram: "LS",
  auteur: "Thomas Lindqvist",
  role: "Cadre de santé, Hospitalisation",
  paragraphs: [
    "Une fois que le médecin a prescrit la sortie, mon équipe informe le patient, prépare le lit pour le suivant et s'assure que tout est prêt pour le départ. Mais entre la prescription et la sortie réelle, il se passe souvent plusieurs heures.",
    "Le plus frustrant, c'est qu'on ne sait jamais à l'avance combien de temps ça va prendre : parfois le compte-rendu traîne, parfois c'est le ménage, parfois autre chose."
  ]
});

ficheTemoignage("TEM-LS-3", "lumea/TEM-LS-3_Temoignage_Amara_Diallo.pdf", {
  company: "Luméa Santé",
  monogram: "LS",
  auteur: "Dr. Amara Diallo",
  role: "Médecin coordonnateur",
  paragraphs: [
    "Je prescris la sortie dès que l'état du patient le permet, et je rédige ou valide le compte-rendu d'hospitalisation qui doit l'accompagner. Le problème, c'est que je suis souvent en consultation ou au bloc au moment où ce compte-rendu attend ma signature.",
    "Je sais que ça retarde la sortie, mais entre les urgences du quotidien et la paperasse, la priorité va rarement à la signature la plus rapide possible."
  ]
});

ficheTemoignage("TEM-LS-4", "lumea/TEM-LS-4_Temoignage_Nadia_Belkacem.pdf", {
  company: "Luméa Santé",
  monogram: "LS",
  auteur: "Nadia Belkacem",
  role: "Responsable admissions et facturation",
  paragraphs: [
    "Une fois le dossier de sortie transmis, je vérifie les pièces nécessaires à la facturation (mutuelle, prise en charge) et je clôture administrativement le séjour. Il m'arrive régulièrement de recevoir un dossier incomplet.",
    "Quand une pièce manque, je dois recontacter le service ou la famille, ce qui rallonge encore la clôture du dossier, parfois de plusieurs jours après la sortie physique du patient."
  ]
});

ficheTemoignage("TEM-LS-5", "lumea/TEM-LS-5_Temoignage_Julien_Fabre.pdf", {
  company: "Luméa Santé",
  monogram: "LS",
  auteur: "Julien Fabre",
  role: "Responsable qualité et gestion des risques",
  paragraphs: [
    "Je collecte les réclamations de patients et de familles, et celles qui concernent la sortie reviennent souvent : attente trop longue, dossier remis incomplet. Je prépare aussi les dossiers attendus par les auditeurs avant chaque visite de certification.",
    "Pour cette prochaine visite, je sais qu'on va nous interroger sur la maîtrise de ce parcours, et je n'ai aujourd'hui aucune donnée consolidée à leur présenter."
  ]
});

ficheDonneesProcessus("DON-LS", "lumea/DON-LS_Donnees_Processus.pdf", {
  company: "Luméa Santé",
  monogram: "LS",
  processus: "Parcours de sortie du patient",
  intro: "Relevé réalisé sur un échantillon de séjours du dernier trimestre, de la prescription médicale de sortie à la clôture du dossier.",
  steps: [
    { label: "Prescription médicale de sortie (déclencheur)", duree: "—" },
    { label: "Transmission de l'information à l'équipe soignante", duree: "45 min" },
    { label: "Préparation du dossier de sortie (ordonnances, compte-rendu)", duree: "90 min" },
    { label: "Attente de la signature médicale du compte-rendu", duree: "120 min" },
    { label: "Remise du dossier et explication au patient", duree: "20 min" },
    { label: "Libération et remise en état du lit", duree: "60 min" },
    { label: "Transmission administrative (mutuelle / facturation)", duree: "40 min" },
    { label: "Clôture du dossier", duree: "15 min" }
  ],
  incidents: [
    { dossier: "Chambre 204", constat: "Sortie prescrite à 8h50, sortie réelle à 13h20 — médecin injoignable, en visite dans un autre service." },
    { dossier: "Chambre 112", constat: "Attente de 3h10 — compte-rendu resté à signer dans la pile du médecin coordonnateur." },
    { dossier: "Chambre 318", constat: "Attente de 1h — ménage non passé, lit suivant en attente." },
    { dossier: "Chambre 207", constat: "Attente de 2h40 — médecin en bloc opératoire, signature différée." },
    { dossier: "Chambre 145", constat: "Attente de 45 min — ordonnance de sortie manquante, famille a dû attendre." },
    { dossier: "Chambre 221", constat: "Attente de 2h — médecin non disponible pour signer le compte-rendu." },
    { dossier: "Chambre 309", constat: "Attente de 1h30 — bionettoyage de la chambre en retard (équipe ménage en sous-effectif)." },
    { dossier: "Chambre 118", constat: "Attente de 3h — compte-rendu en attente de validation médicale." },
    { dossier: "Chambre 256", constat: "Attente de 50 min — pièce justificative mutuelle manquante au dossier." },
    { dossier: "Chambre 402", constat: "Attente de 2h15 — médecin absent (congrès), personne n'a relayé la signature." },
    { dossier: "Chambre 133", constat: "Attente de 1h10 — lit non libéré, service ménage débordé." },
    { dossier: "Chambre 219", constat: "Attente de 1h50 — signature du compte-rendu en attente." },
    { dossier: "Chambre 301", constat: "Attente de 30 min — famille en retard pour récupérer le patient." }
  ]
});

ficheTableauBord("TBD-LS", "lumea/TBD-LS_Tableau_de_Bord.pdf", {
  company: "Luméa Santé",
  monogram: "LS",
  intro: "Indicateurs actuellement suivis par les différents services, sans consolidation sur le parcours de sortie.",
  indicateurs: [
    { label: "Temps moyen de libération du lit après autorisation de sortie", valeur: "6h30" },
    { label: "Taux de dossiers de sortie incomplets", valeur: "18 %" },
    { label: "Réclamations patients / familles liées à la sortie (par mois)", valeur: "11" },
    { label: "Lits-jour perdus estimés (cumul hebdomadaire)", valeur: "≈ 2,5" }
  ]
});

noteMandat("NM-LS", "lumea/NM-LS_Note_Mandat.pdf", {
  company: "Luméa Santé",
  monogram: "LS",
  cabinet: "Cabinet Horizon",
  processus: "Parcours de sortie du patient",
  contexte: "Le parcours de sortie du patient n'a jamais été mesuré ni piloté chez Luméa Santé. Les réclamations de familles augmentent, et une visite de certification approche.",
  perimetre: "Appliquer les six étapes du cycle BPM au parcours de sortie du patient, de l'autorisation médicale à la clôture du dossier.",
  attendus: ["Un diagnostic chiffré des causes du retard de sortie", "Un processus cible réduisant le temps de lit non libéré, avec des gains chiffrés", "Une gouvernance et une feuille de route tenant devant la visite de certification"],
  vigilance: ["Ne pas sous-estimer la disponibilité réelle des médecins", "Distinguer les causes internes des causes externes (famille, transport)"]
});

// -- Assurnova (Cabinet Polaris, assurance) ----------------------------------

ficheOrganigramme("ORG-AS", "assurnova/ORG-AS_Organigramme.pdf", {
  company: "Assurnova",
  monogram: "AS",
  dg: { role: "Directeur général", nom: "Marc-Antoine Say" },
  equipe: [
    { role: "Responsable indemnisation", nom: "Claire Osei" },
    { role: "Responsable réseau d'experts", nom: "Yannick Perrot" },
    { role: "Responsable relation clients", nom: "Sarah Benamor" },
    { role: "Responsable qualité et conformité", nom: "Hugo Terrasson" }
  ],
  effectif: "480 collaborateurs, entre le siège, le plateau de gestion des sinistres et le réseau d'agences.",
  siteDetail: "Siège à Lyon, plateau de gestion des sinistres et réseau d'agences régionales."
});

ficheTemoignage("TEM-AS-DG", "assurnova/TEM-AS-1_Temoignage_Marc_Antoine_Say.pdf", {
  company: "Assurnova",
  monogram: "AS",
  auteur: "Marc-Antoine Say",
  role: "Directeur général",
  paragraphs: [
    "Chaque trimestre, je passe en revue les résultats du plateau d'indemnisation avec mon comité de direction. Ce qui m'inquiète, c'est que le délai d'indemnisation moyen dérive depuis plusieurs trimestres, sans qu'on sache exactement pourquoi.",
    "Les résiliations après sinistre augmentent, et je n'ai pour l'instant qu'une explication floue : le dossier serait 'plus long à traiter qu'avant'."
  ]
});

ficheTemoignage("TEM-AS-2", "assurnova/TEM-AS-2_Temoignage_Claire_Osei.pdf", {
  company: "Assurnova",
  monogram: "AS",
  auteur: "Claire Osei",
  role: "Responsable indemnisation",
  paragraphs: [
    "Quand un sinistre est déclaré, mon équipe enregistre le dossier, vérifie les garanties, puis mandate un expert si nécessaire. Une fois le rapport d'expertise reçu, on calcule et on valide l'indemnisation.",
    "Le plus souvent, c'est l'attente de pièces complémentaires auprès de l'assuré qui bloque tout : un constat mal rempli, une pièce d'identité manquante, un devis de réparateur qui n'arrive pas."
  ]
});

ficheTemoignage("TEM-AS-3", "assurnova/TEM-AS-3_Temoignage_Yannick_Perrot.pdf", {
  company: "Assurnova",
  monogram: "AS",
  auteur: "Yannick Perrot",
  role: "Responsable réseau d'experts",
  paragraphs: [
    "Je coordonne le réseau d'experts automobiles partenaires qui interviennent sur les véhicules sinistrés. Leur agenda est parfois chargé, surtout en période de forte sinistralité (intempéries), ce qui retarde la prise de rendez-vous.",
    "Une fois le rapport d'expertise terminé, je le transmets à l'indemnisation, mais je n'ai pas de visibilité sur ce qui se passe après chez eux."
  ]
});

ficheTemoignage("TEM-AS-4", "assurnova/TEM-AS-4_Temoignage_Sarah_Benamor.pdf", {
  company: "Assurnova",
  monogram: "AS",
  auteur: "Sarah Benamor",
  role: "Responsable relation clients",
  paragraphs: [
    "Je traite les réclamations des assurés sur leurs sinistres, qui portent presque toujours sur le délai : 'pourquoi ça prend autant de temps', 'personne ne me tient informé'. Je gère aussi les résiliations liées à un sinistre mal vécu.",
    "Je n'ai aucune vue sur où le dossier d'un assuré en particulier ralentit : je ne peux que transmettre sa réclamation à l'indemnisation et attendre."
  ]
});

ficheTemoignage("TEM-AS-5", "assurnova/TEM-AS-5_Temoignage_Hugo_Terrasson.pdf", {
  company: "Assurnova",
  monogram: "AS",
  auteur: "Hugo Terrasson",
  role: "Responsable qualité et conformité",
  paragraphs: [
    "Je suis le respect des délais réglementaires de traitement des sinistres, et j'anime les audits de conformité. Les tableaux que je reçois sont agrégés par service, jamais de bout en bout sur le parcours de l'assuré.",
    "Je sais que le délai global se dégrade, mais je ne pourrais pas dire aujourd'hui quelle étape précise en est la cause principale."
  ]
});

ficheDonneesProcessus("DON-AS", "assurnova/DON-AS_Donnees_Processus.pdf", {
  company: "Assurnova",
  monogram: "AS",
  processus: "Traitement des sinistres auto",
  intro: "Relevé réalisé sur un échantillon de dossiers clôturés le mois dernier, de la déclaration du sinistre au paiement de l'indemnisation.",
  steps: [
    { label: "Déclaration du sinistre par l'assuré (déclencheur)", duree: "—" },
    { label: "Enregistrement du dossier", duree: "20 min" },
    { label: "Attente d'affectation à un gestionnaire", duree: "2 jours" },
    { label: "Analyse du dossier et des garanties", duree: "45 min" },
    { label: "Attente du mandatement et du rendez-vous d'expertise", duree: "1 jour" },
    { label: "Expertise terrain du véhicule", duree: "3 jours" },
    { label: "Réception et analyse du rapport d'expertise", duree: "30 min" },
    { label: "Attente de pièces complémentaires de l'assuré", duree: "4 jours" },
    { label: "Calcul et validation de l'indemnisation", duree: "40 min" },
    { label: "Paiement à l'assuré", duree: "2 jours" }
  ],
  incidents: [
    { dossier: "N° 4521", constat: "Indemnisé en 18 jours — pièce manquante (carte grise), relances multiples." },
    { dossier: "N° 4502", constat: "9 jours — expert surbooké, rendez-vous reporté deux fois." },
    { dossier: "N° 4538", constat: "14 jours — assuré n'a pas renvoyé le constat complété." },
    { dossier: "N° 4490", constat: "11 jours — dossier affecté au mauvais gestionnaire au départ." },
    { dossier: "N° 4555", constat: "16 jours — photos du véhicule insuffisantes, redemandées." },
    { dossier: "N° 4511", constat: "8 jours — expert indisponible (congé), pas de remplaçant prévu." },
    { dossier: "N° 4567", constat: "13 jours — attestation d'assurance du tiers manquante." },
    { dossier: "N° 4499", constat: "10 jours — garanties mal identifiées en entrée, revues après coup." },
    { dossier: "N° 4580", constat: "15 jours — pièce d'identité manquante au dossier." },
    { dossier: "N° 4520", constat: "9 jours — agenda expert chargé, délai de prise de rendez-vous." },
    { dossier: "N° 4533", constat: "12 jours — devis réparateur manquant." },
    { dossier: "N° 4548", constat: "17 jours — relances multiples pour obtenir le second constat." },
    { dossier: "N° 4561", constat: "7 jours — réaffectation du dossier après erreur de circuit." }
  ]
});

ficheTableauBord("TBD-AS", "assurnova/TBD-AS_Tableau_de_Bord.pdf", {
  company: "Assurnova",
  monogram: "AS",
  intro: "Indicateurs actuellement suivis par les différents services, sans consolidation sur le parcours sinistre.",
  indicateurs: [
    { label: "Délai moyen d'indemnisation (cible groupe : 8 jours)", valeur: "12 jours" },
    { label: "Taux de dossiers avec pièces manquantes à la déclaration", valeur: "45 %" },
    { label: "NPS sinistres", valeur: "21" },
    { label: "Réclamations sinistres par mois", valeur: "34" }
  ]
});

noteMandat("NM-AS", "assurnova/NM-AS_Note_Mandat.pdf", {
  company: "Assurnova",
  monogram: "AS",
  cabinet: "Cabinet Polaris",
  processus: "Traitement des sinistres auto",
  contexte: "Le traitement des sinistres auto n'a jamais été mesuré de bout en bout chez Assurnova. Les réclamations augmentent et le NPS sinistres reste faible.",
  perimetre: "Appliquer les six étapes du cycle BPM au traitement des sinistres auto, de la déclaration au paiement de l'indemnisation.",
  attendus: ["Un diagnostic chiffré des causes du délai d'indemnisation", "Un processus cible réduisant ce délai, avec des gains chiffrés", "Une gouvernance et une feuille de route réalistes pour le plateau de gestion"],
  vigilance: ["Ne pas ignorer la dépendance aux experts externes", "Distinguer les causes internes des causes imputables à l'assuré"]
});

// -- CirculR (Cabinet Meridian, e-commerce) ----------------------------------

ficheOrganigramme("ORG-CR", "circulr/ORG-CR_Organigramme.pdf", {
  company: "CirculR",
  monogram: "CR",
  dg: { role: "Directrice générale", nom: "Léa Fontenay" },
  equipe: [
    { role: "Responsable logistique et retours", nom: "Karim Soussi" },
    { role: "Responsable service client", nom: "Manon Drevet" },
    { role: "Responsable qualité produit et contrôle", nom: "Victor Nguyen" },
    { role: "Responsable e-commerce et marketing", nom: "Inès Castellani" }
  ],
  effectif: "260 collaborateurs, entre le siège, l'entrepôt logistique et le service client.",
  siteDetail: "Siège à Lille et plateforme logistique dédiée au traitement des retours."
});

ficheTemoignage("TEM-CR-DG", "circulr/TEM-CR-1_Temoignage_Lea_Fontenay.pdf", {
  company: "CirculR",
  monogram: "CR",
  auteur: "Léa Fontenay",
  role: "Directrice générale",
  paragraphs: [
    "Chaque mois, je suis les résultats commerciaux et les avis clients en ligne. Depuis quelques mois, une part croissante des avis négatifs mentionne un retour trop long à être remboursé, ce qui abîme notre note globale.",
    "Je sais que le taux de retours augmente, mais je n'ai aucune vue précise sur ce qui se passe entre la demande de retour et le remboursement effectif."
  ]
});

ficheTemoignage("TEM-CR-2", "circulr/TEM-CR-2_Temoignage_Karim_Soussi.pdf", {
  company: "CirculR",
  monogram: "CR",
  auteur: "Karim Soussi",
  role: "Responsable logistique et retours",
  paragraphs: [
    "Quand un client renvoie un colis, il arrive à l'entrepôt, puis attend dans la file avant d'être contrôlé par l'équipe qualité. Une fois contrôlé, on décide du remboursement, de la réexpédition ou du rejet.",
    "Le problème, c'est que notre équipe de contrôle est en effectif fixe, alors que les retours arrivent par vagues, surtout après les soldes. La file d'attente peut alors exploser."
  ]
});

ficheTemoignage("TEM-CR-3", "circulr/TEM-CR-3_Temoignage_Manon_Drevet.pdf", {
  company: "CirculR",
  monogram: "CR",
  auteur: "Manon Drevet",
  role: "Responsable service client",
  paragraphs: [
    "Je réponds aux clients qui s'inquiètent de ne pas voir leur remboursement arriver. Je ne peux souvent que leur dire que le colis est 'en cours de traitement', sans visibilité précise sur l'entrepôt.",
    "Beaucoup de nos avis négatifs en ligne viennent de ces clients-là : ils ont bien renvoyé le produit, mais l'attente les agace plus que le motif du retour lui-même."
  ]
});

ficheTemoignage("TEM-CR-4", "circulr/TEM-CR-4_Temoignage_Victor_Nguyen.pdf", {
  company: "CirculR",
  monogram: "CR",
  auteur: "Victor Nguyen",
  role: "Responsable qualité produit et contrôle",
  paragraphs: [
    "Mon équipe contrôle l'état des produits retournés pour décider s'ils peuvent être remis en stock, et traite les litiges quand l'état du produit est contesté (usure, dommage).",
    "Certains produits repassent deux fois en contrôle avant qu'on tranche, ce qui rallonge encore le délai pour le client, sans que ce soit toujours justifié."
  ]
});

ficheTemoignage("TEM-CR-5", "circulr/TEM-CR-5_Temoignage_Ines_Castellani.pdf", {
  company: "CirculR",
  monogram: "CR",
  auteur: "Inès Castellani",
  role: "Responsable e-commerce et marketing",
  paragraphs: [
    "Je suis la note moyenne du site et les avis clients, qui pèsent directement sur notre taux de conversion. Le motif 'retour trop long' revient de plus en plus souvent dans les avis une à trois étoiles.",
    "J'aimerais pouvoir annoncer un délai de remboursement fiable sur le site, mais aujourd'hui personne ne peut me garantir un chiffre qui tienne vraiment."
  ]
});

ficheDonneesProcessus("DON-CR", "circulr/DON-CR_Donnees_Processus.pdf", {
  company: "CirculR",
  monogram: "CR",
  processus: "Traitement des retours produits",
  intro: "Relevé réalisé sur un échantillon de retours clôturés le mois dernier, de la demande de retour au remboursement effectif.",
  steps: [
    { label: "Demande de retour par le client (déclencheur)", duree: "—" },
    { label: "Validation automatique de l'éligibilité", duree: "2 min" },
    { label: "Attente d'expédition du colis par le client", duree: "3 jours" },
    { label: "Transport retour jusqu'à l'entrepôt", duree: "2 jours" },
    { label: "Réception à l'entrepôt", duree: "15 min" },
    { label: "Attente en file de contrôle qualité", duree: "1 jour" },
    { label: "Contrôle qualité du produit retourné", duree: "10 min" },
    { label: "Décision (remboursement / réexpédition / rejet)", duree: "5 min" },
    { label: "Attente de traitement comptable", duree: "1 jour" },
    { label: "Remboursement effectif", duree: "—" }
  ],
  incidents: [
    { dossier: "Retour R-2291", constat: "Remboursé en 9 jours — colis resté 4 jours dans la file de contrôle qualité." },
    { dossier: "Retour R-2305", constat: "11 jours — transporteur a mis 5 jours pour le retour (hors zone prioritaire)." },
    { dossier: "Retour R-2318", constat: "7 jours — produit recontrôlé deux fois, litige sur l'état." },
    { dossier: "Retour R-2277", constat: "10 jours — file de contrôle qualité saturée (pic de retours post-soldes)." },
    { dossier: "Retour R-2340", constat: "6 jours — dans la moyenne basse, rien de particulier relevé." },
    { dossier: "Retour R-2299", constat: "12 jours — produit arrivé endommagé pendant le transport retour, litige transporteur." },
    { dossier: "Retour R-2322", constat: "9 jours — contrôle qualité en retard, équipe sous-staffée ce jour-là." },
    { dossier: "Retour R-2350", constat: "8 jours — colis égaré puis retrouvé chez le transporteur." },
    { dossier: "Retour R-2288", constat: "11 jours — file d'attente contrôle qualité, période de forte activité." },
    { dossier: "Retour R-2312", constat: "14 jours — désaccord sur l'état du produit, renvoyé en second contrôle." },
    { dossier: "Retour R-2330", constat: "10 jours — file de contrôle qualité, même cause que les autres." },
    { dossier: "Retour R-2265", constat: "9 jours — transporteur a mal scanné le colis, traçabilité perdue 3 jours." },
    { dossier: "Retour R-2344", constat: "8 jours — contrôle qualité en retard." }
  ]
});

ficheTableauBord("TBD-CR", "circulr/TBD-CR_Tableau_de_Bord.pdf", {
  company: "CirculR",
  monogram: "CR",
  intro: "Indicateurs actuellement suivis par les différents services, sans consolidation sur le parcours retour.",
  indicateurs: [
    { label: "Délai moyen de remboursement", valeur: "9 jours" },
    { label: "Taux de retours sur ventes", valeur: "14 %" },
    { label: "Taux de litige après contrôle qualité", valeur: "9 %" },
    { label: "Avis <3★ mentionnant un retour trop long", valeur: "22 % des avis négatifs" }
  ]
});

noteMandat("NM-CR", "circulr/NM-CR_Note_Mandat.pdf", {
  company: "CirculR",
  monogram: "CR",
  cabinet: "Cabinet Meridian",
  processus: "Traitement des retours produits",
  contexte: "Le traitement des retours produits n'a jamais été mesuré de bout en bout chez CirculR. Les avis clients se dégradent et le coût logistique associé inquiète la direction financière.",
  perimetre: "Appliquer les six étapes du cycle BPM au traitement des retours, de la demande en ligne au remboursement effectif.",
  attendus: ["Un diagnostic chiffré du cycle de retour et de ses causes de délai", "Un processus cible réduisant le délai de remboursement, avec des gains chiffrés", "Une gouvernance et une feuille de route tenant compte des pics d'activité"],
  vigilance: ["Ne pas confondre le délai de transport (externe) avec la performance interne", "Prévoir la gestion des pics saisonniers (soldes)"]
});

// -- Dynotek (Cabinet Nova, industrie) ---------------------------------------

ficheOrganigramme("ORG-DT", "dynotek/ORG-DT_Organigramme.pdf", {
  company: "Dynotek",
  monogram: "DT",
  dg: { role: "Directeur général", nom: "Bastien Rocher" },
  equipe: [
    { role: "Responsable maintenance", nom: "Sophie Kaddour" },
    { role: "Responsable production", nom: "Didier Almeida" },
    { role: "Responsable méthodes et fiabilité", nom: "Clémence Oyelaran" },
    { role: "Responsable QSE", nom: "Antoine Vidal" }
  ],
  effectif: "340 collaborateurs, répartis sur deux sites de production en flux continu.",
  siteDetail: "Deux sites de production à Clermont-Ferrand : lignes de fabrication, ateliers de maintenance et magasin de pièces."
});

ficheTemoignage("TEM-DT-DG", "dynotek/TEM-DT-1_Temoignage_Bastien_Rocher.pdf", {
  company: "Dynotek",
  monogram: "DT",
  auteur: "Bastien Rocher",
  role: "Directeur général",
  paragraphs: [
    "Chaque mois, je passe en revue les résultats de production des deux sites. Le temps d'arrêt machine pèse lourd sur nos objectifs, et j'entends souvent parler des 'mêmes pannes' qui reviennent, sans qu'on sache vraiment pourquoi.",
    "Je n'ai jamais eu un diagnostic consolidé qui distingue les nouvelles pannes des pannes récurrentes non traitées."
  ]
});

ficheTemoignage("TEM-DT-2", "dynotek/TEM-DT-2_Temoignage_Sophie_Kaddour.pdf", {
  company: "Dynotek",
  monogram: "DT",
  auteur: "Sophie Kaddour",
  role: "Responsable maintenance",
  paragraphs: [
    "Quand une ligne tombe en panne, un technicien est envoyé pour diagnostiquer, puis réparer. Si la pièce nécessaire n'est pas en stock, il faut attendre une commande fournisseur, ce qui peut prendre plusieurs heures.",
    "Mon équipe répare dans l'urgence, toujours. On n'a jamais vraiment le temps d'analyser pourquoi une panne revient sur la même machine : on la répare, et on passe à la suivante."
  ]
});

ficheTemoignage("TEM-DT-3", "dynotek/TEM-DT-3_Temoignage_Didier_Almeida.pdf", {
  company: "Dynotek",
  monogram: "DT",
  auteur: "Didier Almeida",
  role: "Responsable production",
  paragraphs: [
    "Chaque arrêt de ligne se répercute directement sur mes objectifs de production. Je signale la panne à la maintenance, puis j'attends que l'intervention se fasse — parfois vite, parfois beaucoup plus lentement.",
    "Entre les deux sites, je trouve que la priorisation des interventions n'est pas toujours claire : je ne sais jamais si ma ligne sera traitée avant ou après celle de l'autre site."
  ]
});

ficheTemoignage("TEM-DT-4", "dynotek/TEM-DT-4_Temoignage_Clemence_Oyelaran.pdf", {
  company: "Dynotek",
  monogram: "DT",
  auteur: "Clémence Oyelaran",
  role: "Responsable méthodes et fiabilité",
  paragraphs: [
    "Je suis censée analyser les causes des pannes récurrentes pour proposer des actions préventives, mais je reçois rarement l'information à temps : les fiches d'intervention sont souvent incomplètes ou rédigées trop vite.",
    "Sans données fiables sur la récurrence des pannes, il m'est difficile de prioriser où investir en fiabilisation."
  ]
});

ficheTemoignage("TEM-DT-5", "dynotek/TEM-DT-5_Temoignage_Antoine_Vidal.pdf", {
  company: "Dynotek",
  monogram: "DT",
  auteur: "Antoine Vidal",
  role: "Responsable QSE",
  paragraphs: [
    "Je suis les indicateurs de performance industrielle, dont le temps d'arrêt machine, mais ces chiffres sont agrégés par site, sans lien avec les causes de panne ni avec la disponibilité des pièces en stock.",
    "Je sais que le coût de l'arrêt machine est significatif, mais je ne peux pas aujourd'hui dire précisément où agir en priorité."
  ]
});

ficheDonneesProcessus("DON-DT", "dynotek/DON-DT_Donnees_Processus.pdf", {
  company: "Dynotek",
  monogram: "DT",
  processus: "Gestion des interventions de maintenance",
  intro: "Relevé réalisé sur un échantillon d'interventions du dernier mois, du signalement de la panne à la remise en service.",
  steps: [
    { label: "Signalement de la panne par la production (déclencheur)", duree: "—" },
    { label: "Enregistrement de la demande d'intervention", duree: "10 min" },
    { label: "Attente de prise en charge par un technicien", duree: "90 min" },
    { label: "Diagnostic de la panne", duree: "40 min" },
    { label: "Attente de la pièce de rechange (stock / commande)", duree: "5 h" },
    { label: "Réparation", duree: "60 min" },
    { label: "Contrôle et remise en service", duree: "20 min" },
    { label: "Clôture et enregistrement de l'intervention", duree: "15 min" }
  ],
  incidents: [
    { dossier: "OF n°882 — ligne 2", constat: "Arrêt de 7h — pièce (roulement) non en stock, commande fournisseur." },
    { dossier: "OF n°875 — ligne 1", constat: "Arrêt de 4h — même panne que le mois dernier sur la même machine." },
    { dossier: "OF n°890 — ligne 3", constat: "Arrêt de 3h — technicien mobilisé sur une autre urgence." },
    { dossier: "OF n°869 — ligne 1", constat: "Arrêt de 6h — pièce de rechange absente du magasin." },
    { dossier: "OF n°901 — ligne 2", constat: "Arrêt de 2h — diagnostic rapide, pièce disponible." },
    { dossier: "OF n°878 — ligne 4", constat: "Arrêt de 8h — capteur en rupture de stock, commande express." },
    { dossier: "OF n°895 — ligne 1", constat: "Arrêt de 5h — 3e occurrence de la même panne en 2 mois." },
    { dossier: "OF n°883 — ligne 3", constat: "Arrêt de 3h30 — un seul technicien disponible pour 2 lignes en panne." },
    { dossier: "OF n°910 — ligne 2", constat: "Arrêt de 6h30 — pièce spécifique non stockée, délai fournisseur." },
    { dossier: "OF n°872 — ligne 4", constat: "Arrêt de 4h — panne récurrente, cause jamais analysée en profondeur." },
    { dossier: "OF n°888 — ligne 1", constat: "Arrêt de 5h30 — pièce manquante au magasin." },
    { dossier: "OF n°903 — ligne 3", constat: "Arrêt de 2h30 — technicien en formation, remplaçant moins rapide." },
    { dossier: "OF n°866 — ligne 2", constat: "Arrêt de 7h30 — stock de pièces critiques non réapprovisionné." }
  ]
});

ficheTableauBord("TBD-DT", "dynotek/TBD-DT_Tableau_de_Bord.pdf", {
  company: "Dynotek",
  monogram: "DT",
  intro: "Indicateurs actuellement suivis par les différents services, sans consolidation par cause de panne.",
  indicateurs: [
    { label: "Temps d'arrêt machine cumulé (par mois)", valeur: "68 h" },
    { label: "Taux de pannes récurrentes (même cause, moins de 3 mois)", valeur: "23 %" },
    { label: "Taux de disponibilité des pièces critiques en stock", valeur: "61 %" },
    { label: "Coût estimé de l'arrêt machine", valeur: "450 € / heure" }
  ]
});

noteMandat("NM-DT", "dynotek/NM-DT_Note_Mandat.pdf", {
  company: "Dynotek",
  monogram: "DT",
  cabinet: "Cabinet Nova",
  processus: "Gestion des interventions de maintenance",
  contexte: "La gestion des interventions de maintenance n'a jamais été mesurée de bout en bout chez Dynotek. Le temps d'arrêt machine pèse sur la production et des pannes se répètent sans analyse de cause.",
  perimetre: "Appliquer les six étapes du cycle BPM à la gestion des interventions de maintenance, du signalement de la panne à la remise en service.",
  attendus: ["Un diagnostic chiffré du temps d'arrêt machine et de ses causes", "Un processus cible réduisant ce temps d'arrêt, avec des gains chiffrés", "Une gouvernance et une feuille de route réalistes pour deux sites de production"],
  vigilance: ["Ne pas confondre urgence de réparation et performance du processus", "Ne pas ignorer les pannes récurrentes dans le diagnostic"]
});

// -- Civitéo (Cabinet Zenith, secteur public) --------------------------------

ficheOrganigramme("ORG-CV", "civiteo/ORG-CV_Organigramme.pdf", {
  company: "Civitéo",
  monogram: "CV",
  dg: { role: "Directrice générale des services", nom: "Élise Monpied" },
  equipe: [
    { role: "Responsable du service urbanisme", nom: "Romain Picard" },
    { role: "Instructeur référent", nom: "Camille Oswald" },
    { role: "Responsable qualité et modernisation", nom: "Farida Ziani" },
    { role: "Élu délégué à l'urbanisme", nom: "Jean-Baptiste Lherbier" }
  ],
  effectif: "85 agents au service urbanisme et instruction, au sein d'une collectivité de taille moyenne.",
  siteDetail: "Hôtel de collectivité à Tours : service urbanisme, instruction et accueil des administrés."
});

ficheTemoignage("TEM-CV-DG", "civiteo/TEM-CV-1_Temoignage_Elise_Monpied.pdf", {
  company: "Civitéo",
  monogram: "CV",
  auteur: "Élise Monpied",
  role: "Directrice générale des services",
  paragraphs: [
    "Chaque trimestre, je présente aux élus le bilan de l'instruction des demandes d'urbanisme. Le délai moyen dépasse régulièrement le délai légal, et les recours gracieux d'administrés augmentent.",
    "Je sais que ça inquiète les élus, en particulier le risque de contentieux, mais je n'ai jamais eu de diagnostic qui dise précisément à quelle étape les dossiers s'enlisent."
  ]
});

ficheTemoignage("TEM-CV-2", "civiteo/TEM-CV-2_Temoignage_Romain_Picard.pdf", {
  company: "Civitéo",
  monogram: "CV",
  auteur: "Romain Picard",
  role: "Responsable du service urbanisme",
  paragraphs: [
    "Quand un dossier est déposé, nous vérifions sa complétude, puis nous l'instruisons en consultant les services concernés (voirie, assainissement, parfois l'Architecte des Bâtiments de France) avant de préparer la décision.",
    "Le plus long, c'est souvent d'attendre le retour de ces services consultés : certains répondent vite, d'autres mettent plusieurs semaines, sans que nous ayons de levier direct sur leur délai."
  ]
});

ficheTemoignage("TEM-CV-3", "civiteo/TEM-CV-3_Temoignage_Camille_Oswald.pdf", {
  company: "Civitéo",
  monogram: "CV",
  auteur: "Camille Oswald",
  role: "Instructeur référent",
  paragraphs: [
    "Je contrôle la complétude des dossiers déposés, et je dois régulièrement redemander une pièce manquante (plan de masse, plan de façade), ce qui remet le délai légal à zéro.",
    "Une fois le dossier complet et instruit, je rédige le projet de décision, qui doit encore être signé : il arrive que des dossiers attendent plusieurs jours une signature, pris dans d'autres priorités."
  ]
});

ficheTemoignage("TEM-CV-4", "civiteo/TEM-CV-4_Temoignage_Farida_Ziani.pdf", {
  company: "Civitéo",
  monogram: "CV",
  auteur: "Farida Ziani",
  role: "Responsable qualité et modernisation",
  paragraphs: [
    "Je suis les indicateurs de délai d'instruction et je prépare les éléments pour les recours gracieux déposés par des administrés mécontents de la durée ou du refus.",
    "Je constate que ces recours augmentent chaque trimestre, mais je ne peux pas aujourd'hui démontrer aux élus quelle cause précise explique le plus de retards."
  ]
});

ficheTemoignage("TEM-CV-5", "civiteo/TEM-CV-5_Temoignage_Jean_Baptiste_Lherbier.pdf", {
  company: "Civitéo",
  monogram: "CV",
  auteur: "Jean-Baptiste Lherbier",
  role: "Élu délégué à l'urbanisme",
  paragraphs: [
    "Je signe les décisions d'urbanisme qui me sont soumises, en général en fin de semaine lors de mes permanences. Avec mes autres délégations, il m'arrive de ne pas traiter un dossier aussi vite que le service l'espérerait.",
    "Les administrés se plaignent des délais directement à moi, lors des réunions publiques, et je dois pouvoir leur répondre avec des faits, pas seulement des excuses."
  ]
});

ficheDonneesProcessus("DON-CV", "civiteo/DON-CV_Donnees_Processus.pdf", {
  company: "Civitéo",
  monogram: "CV",
  processus: "Instruction des demandes d'urbanisme",
  intro: "Relevé réalisé sur un échantillon de dossiers instruits le dernier trimestre, du dépôt à la notification de la décision.",
  steps: [
    { label: "Dépôt du dossier par l'administré (déclencheur)", duree: "—" },
    { label: "Enregistrement et accusé de réception", duree: "20 min" },
    { label: "Attente de contrôle de complétude (file du service)", duree: "5 jours" },
    { label: "Contrôle de complétude du dossier", duree: "30 min" },
    { label: "Attente de pièces complémentaires si dossier incomplet", duree: "10 jours" },
    { label: "Instruction technique (conformité, consultation des services)", duree: "2 jours" },
    { label: "Attente de retour des services consultés", duree: "15 jours" },
    { label: "Rédaction de la décision", duree: "1 jour" },
    { label: "Signature et notification à l'administré", duree: "3 jours" }
  ],
  incidents: [
    { dossier: "U-0231", constat: "58 jours — avis de la voirie reçu après 3 relances." },
    { dossier: "U-0245", constat: "41 jours — pièce manquante (plan de masse), redemandée après 2 semaines." },
    { dossier: "U-0198", constat: "52 jours — attente de l'avis de l'Architecte des Bâtiments de France." },
    { dossier: "U-0260", constat: "39 jours — dossier bloqué en attente de signature (élu absent)." },
    { dossier: "U-0212", constat: "60 jours — avis voirie puis avis ABF, deux attentes successives." },
    { dossier: "U-0273", constat: "36 jours — délai standard, rien de particulier relevé." },
    { dossier: "U-0220", constat: "47 jours — pièce complémentaire demandée tardivement." },
    { dossier: "U-0255", constat: "55 jours — service consulté (assainissement) long à répondre." },
    { dossier: "U-0238", constat: "44 jours — circuit de signature : dossier égaré entre deux bureaux." },
    { dossier: "U-0266", constat: "50 jours — avis de l'Architecte des Bâtiments de France en attente depuis plus de 3 semaines." },
    { dossier: "U-0203", constat: "40 jours — dossier incomplet, plan de façade manquant." },
    { dossier: "U-0249", constat: "46 jours — avis voirie en retard." },
    { dossier: "U-0225", constat: "38 jours — signature en attente, plusieurs dossiers empilés." }
  ]
});

ficheTableauBord("TBD-CV", "civiteo/TBD-CV_Tableau_de_Bord.pdf", {
  company: "Civitéo",
  monogram: "CV",
  intro: "Indicateurs actuellement suivis par le service urbanisme, sans consolidation par cause de retard.",
  indicateurs: [
    { label: "Délai moyen d'instruction (délai légal de référence : 30 jours)", valeur: "45 jours" },
    { label: "Taux de dossiers incomplets au dépôt", valeur: "28 %" },
    { label: "Taux de dépassement du délai légal", valeur: "52 %" },
    { label: "Recours gracieux d'administrés (par trimestre)", valeur: "9" }
  ]
});

noteMandat("NM-CV", "civiteo/NM-CV_Note_Mandat.pdf", {
  company: "Civitéo",
  monogram: "CV",
  cabinet: "Cabinet Zenith",
  processus: "Instruction des demandes d'urbanisme",
  contexte: "L'instruction des demandes d'urbanisme n'a jamais été mesurée de bout en bout chez Civitéo. Les délais légaux sont régulièrement dépassés et les recours d'administrés augmentent.",
  perimetre: "Appliquer les six étapes du cycle BPM à l'instruction des demandes d'urbanisme, du dépôt à la notification de la décision.",
  attendus: ["Un diagnostic chiffré du délai d'instruction et de ses causes", "Un processus cible ramenant le délai sous le délai légal, avec des gains chiffrés", "Une gouvernance et une feuille de route réalistes pour une collectivité"],
  vigilance: ["Ne pas ignorer la dépendance aux services externes consultés", "Tenir compte des contraintes propres à une collectivité (moyens, circuit de signature)"]
});

console.log("46 documents qseal13-bpm générés.");

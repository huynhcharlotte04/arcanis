import type { DeliverableType, Mandate } from "@/lib/types";

// Cadrage d'affichage selon le type de livrable du module.
// La branche "restitution-comex" reproduit à l'identique les textes existants
// du module "Autres référentiels" (aucune regression). "trajectoire-bpm"
// fournit le cadrage "COMEX" de QSEAL13 (exercice final : 6 étapes du cycle
// BPM, 5 entreprises indépendantes, grille d'évaluation du cours). "plan-action"
// fournit le cadrage "comité de conformité" du module Veille réglementaire.
// "cartographie-parties-prenantes" fournit le cadrage "comité de direction"
// du module QSEAL11.

export type LetterFraming = {
  audienceSuffix: string;
  context: string;
  scope: string;
  mandateLine: string;
  expectationsLabel: string;
  presentationLabel: string;
};

export type DossierFraming = {
  strategicObjective: string;
  targetsLabel: string;
  missionContext: string;
  stakeLabel: string;
  stakeValue: string;
  frameworkLabel: string;
};

export type RestitutionFraming = {
  navLabel: string;
  pageTitle: string;
  pageSubtitle: string;
  expectationsTitle: string;
  panelEyebrow: string;
  panelTitle: string;
  panelBody: string;
  panelNote: string;
};

// Instance devant laquelle le cabinet intervient, et phrase d'intro associée
// (utilisées avant même la sélection d'un mandat, ex. écran "Rejoindre").
export function getAudienceSuffix(type: DeliverableType): string {
  if (type === "trajectoire-bpm") {
    return "COMEX";
  }

  if (type === "plan-action") {
    return "Comité de conformité";
  }

  if (type === "cartographie-parties-prenantes") {
    return "Comité de direction";
  }

  return "COMEX";
}

export function getAudienceIntro(type: DeliverableType): string {
  if (type === "trajectoire-bpm") {
    return "Vous intervenez pour le COMEX.";
  }

  if (type === "plan-action") {
    return "Vous intervenez pour le comité de conformité.";
  }

  if (type === "cartographie-parties-prenantes") {
    return "Vous intervenez pour le comité de direction.";
  }

  return "Vous intervenez pour le COMEX.";
}

export function getLetterFraming(
  type: DeliverableType,
  mandate: Mandate
): LetterFraming {
  if (type === "trajectoire-bpm") {
    const companyName = mandate.company?.name ?? "Votre entreprise cliente";
    return {
      audienceSuffix: getAudienceSuffix(type),
      context: `${companyName} évolue dans le secteur ${mandate.sector}. La direction a mandaté votre cabinet pour instaurer une démarche de management par les processus (BPM) sur le processus confié ci-dessous, jamais mesuré à ce jour, et attend une trajectoire complète, du diagnostic à la gouvernance.`,
      scope: `Le périmètre de votre mission est le processus confié à votre équipe. Il s'agit d'y appliquer les six étapes du cycle BPM : modélisation, analyse, design, mesure, technologie et transformation, organisation orientée processus.`,
      mandateLine: mandate.title,
      expectationsLabel: "Attentes du COMEX",
      presentationLabel: "Restitution devant le COMEX"
    };
  }

  if (type === "plan-action") {
    return {
      audienceSuffix: getAudienceSuffix(type),
      context: `À la suite d'un audit ayant révélé une détection trop tardive des évolutions applicables, Montrel Industries structure sa veille réglementaire et normative. Votre équipe prend en charge la veille du domaine ${mandate.sector} : identifier les exigences applicables, évaluer l'impact des évolutions récentes et proposer un plan de mise en conformité. Cette mission est aussi une mise à l'épreuve : la qualité de votre restitution déterminera si Montrel Industries reconduit votre cabinet sur ce dossier.`,
      scope: `Le domaine ${mandate.sector} constitue le périmètre de veille confié à votre équipe. Il s'agit d'en couvrir les sources, les exigences applicables et les évolutions récentes.`,
      mandateLine: mandate.title,
      expectationsLabel: "Attentes du comité de conformité",
      presentationLabel: "Restitution au comité de conformité"
    };
  }

  if (type === "cartographie-parties-prenantes") {
    const companyName = mandate.company?.name ?? "Votre client";
    return {
      audienceSuffix: getAudienceSuffix(type),
      context: `${companyName} évolue dans le secteur ${mandate.sector}. Aucune cartographie de ses processus n'a jamais été formalisée : les documents mis à votre disposition décrivent l'activité, pas une carte. Cette mission est aussi une mise à l'épreuve : votre pitch devant le comité de direction déterminera si ${companyName} vous confie la suite du chantier.`,
      scope: `Le périmètre de votre analyse est l'ensemble des processus de ${companyName}. Il s'agit de construire, à partir des documents fournis, une cartographie qui reflète vraiment son activité et ses parties prenantes, à chaque niveau (carte macro, fiches de processus, indicateurs).`,
      mandateLine: mandate.title,
      expectationsLabel: "Attentes du comité de direction",
      presentationLabel: "Pitch devant le comité de direction"
    };
  }

  return {
    audienceSuffix: getAudienceSuffix(type),
    context: `Le COMEX souhaite explorer l'entrée sur le marché ${mandate.sector}. Votre cabinet est mandaté pour évaluer la faisabilité de cette trajectoire, identifier les écarts avec le système ISO 9001 actuel et proposer un plan de transition réaliste.`,
    scope: `Le référentiel ${mandate.referential} est associé au mandat confié par le COMEX. Il constitue une contrainte de départ, pas une variable d'arbitrage.`,
    mandateLine: `${mandate.title} - ${mandate.referential}`,
    expectationsLabel: "Attentes du COMEX",
    presentationLabel: "Présentation devant le COMEX"
  };
}

export function getDossierFraming(type: DeliverableType): DossierFraming {
  if (type === "trajectoire-bpm") {
    return {
      strategicObjective: "Instaurer un management par les processus (BPM) sur le processus confié",
      targetsLabel: "Secteurs des 5 entreprises de la mission (une par cabinet)",
      missionContext: "Restitution attendue devant le COMEX aujourd'hui à 16h30",
      stakeLabel: "Enjeu direction",
      stakeValue: "Transformer un processus jamais mesuré en processus piloté, mesuré et porté par une gouvernance claire",
      frameworkLabel: "Cadre"
    };
  }

  if (type === "plan-action") {
    return {
      strategicObjective: "Structurer la veille réglementaire et normative",
      targetsLabel: "Domaines de veille",
      missionContext: "Restitution attendue au comité de conformité aujourd'hui à 16h30",
      stakeLabel: "Enjeu conformité",
      stakeValue: "Détecter à temps les évolutions applicables et rester en conformité",
      frameworkLabel: "Cadre"
    };
  }

  if (type === "cartographie-parties-prenantes") {
    return {
      strategicObjective: "Cartographier les processus en intégrant les parties prenantes",
      targetsLabel: "Secteurs des 4 entreprises de la mission (une par cabinet)",
      missionContext: "Pitch attendu devant le comité de direction aujourd'hui à 16h30",
      stakeLabel: "Enjeu direction",
      stakeValue: "Faire de la cartographie un outil de pilotage avant le prochain audit ou la prochaine échéance client",
      frameworkLabel: "Cadre"
    };
  }

  return {
    strategicObjective: "Diversification vers de nouveaux marchés",
    targetsLabel: "Marchés cibles",
    missionContext: "Restitution attendue devant le COMEX aujourd'hui à 16h30",
    stakeLabel: "Enjeu COMEX",
    stakeValue: "Arbitrer une trajectoire crédible sans surestimer la maturité interne",
    frameworkLabel: "Référentiel"
  };
}

// Texte d'intro du centre documentaire : "restitution-comex" et "plan-action"
// répartissent des documents transversaux entre domaines/référentiels (les
// autres cabinets restent une référence utile) ; "trajectoire-bpm" et
// "cartographie-parties-prenantes" scopent entièrement les documents par
// entreprise cliente, sans aucun document transversal hors le tronc commun.
export function getDocumentCenterIntro(type: DeliverableType, mandate: Mandate): string {
  if (type === "trajectoire-bpm") {
    const companyName = mandate.company?.name ?? "votre entreprise cliente";
    return `Documents ouverts pour le mandat ${companyName} (${mandate.sector}) : propres à cette entreprise, hors le tronc commun partagé par les 5 cabinets.`;
  }

  if (type === "cartographie-parties-prenantes") {
    const companyName = mandate.company?.name ?? "votre client";
    return `Documents ouverts pour le mandat ${companyName} (${mandate.sector}) : propres à cette entreprise, hors le tronc commun partagé par les cabinets.`;
  }

  if (type === "plan-action") {
    return `Documents ouverts pour le mandat ${mandate.sector} : certains sont propres à votre domaine, d'autres sont transversaux et couvrent les autres domaines de veille à titre de contexte.`;
  }

  return `Documents ouverts pour le mandat ${mandate.sector} : certains sont propres à votre domaine, d'autres sont transversaux et couvrent les autres référentiels à titre de contexte.`;
}

export function getRestitutionFraming(type: DeliverableType): RestitutionFraming {
  if (type === "trajectoire-bpm") {
    return {
      navLabel: "COMEX",
      pageTitle: "Face au COMEX",
      pageSubtitle:
        "Votre équipe prépare maintenant sa trajectoire BPM complète : diagnostic, processus cible, mesure, gouvernance et conduite du changement.",
      expectationsTitle: "Le COMEX attend",
      panelEyebrow: "Restitution devant le COMEX",
      panelTitle: "Préparation hors plateforme",
      panelBody:
        "Votre équipe construit sa trajectoire BPM à partir des six étapes du cycle (modélisation, analyse, design, mesure, technologie et transformation, organisation) et prépare sa restitution en autonomie. ARCANIS fournit le contexte professionnel et les données, pas le livrable.",
      panelNote:
        "Une trajectoire techniquement juste pourra être challengée si le diagnostic reste descriptif, si le processus cible n'est pas chiffré, ou si la gouvernance et la conduite du changement sont négligées."
    };
  }

  if (type === "plan-action") {
    return {
      navLabel: "Conformité",
      pageTitle: "Face au comité de conformité",
      pageSubtitle:
        "Votre équipe prépare maintenant son tableau de veille annoté et son plan de mise en conformité.",
      expectationsTitle: "Le comité de conformité attend",
      panelEyebrow: "Restitution au comité de conformité",
      panelTitle: "Préparation hors plateforme",
      panelBody:
        "Votre équipe prépare son tableau de veille, son analyse d'impact et son plan de mise en conformité en autonomie. ARCANIS fournit le contexte professionnel, pas le livrable.",
      panelNote:
        "Un tableau de veille exhaustif pourra être challenge s'il n'evalue pas l'impact réel des évolutions ni les priorités de mise en conformité."
    };
  }

  if (type === "cartographie-parties-prenantes") {
    return {
      navLabel: "Pitch",
      pageTitle: "Face au comité de direction",
      pageSubtitle:
        "Votre équipe prépare maintenant sa cartographie complète et son pitch de sélection des processus clés.",
      expectationsTitle: "Le comité de direction attend",
      panelEyebrow: "Pitch devant le comité de direction",
      panelTitle: "Préparation hors plateforme",
      panelBody:
        "Votre équipe construit sa cartographie à partir des documents fournis, prépare sa sélection de processus clés et son pitch en autonomie. ARCANIS fournit le contexte professionnel, pas le livrable.",
      panelNote:
        "Une cartographie techniquement juste pourra être challengée si elle oublie une partie prenante, un pilote désigné, ou si le pitch ne débouche sur aucune décision."
    };
  }

  return {
    navLabel: "COMEX",
    pageTitle: "Face au COMEX",
    pageSubtitle:
      "Votre cabinet prépare maintenant son évaluation de faisabilité et son support hors plateforme.",
    expectationsTitle: "Le COMEX attend",
    panelEyebrow: "Restitution orale",
    panelTitle: "Préparation hors plateforme",
    panelBody:
      "Votre cabinet prépare son support, ses arbitrages et sa défense en autonomie. ARCANIS fournit le contexte professionnel, pas le livrable.",
    panelNote:
      "Une proposition techniquement pertinente pourra être challengée si elle est jugée trop coûteuse, trop longue ou insuffisamment réaliste."
  };
}

import type { Mandate, SimulationData } from "@/lib/types";

// QSEAL13 — exercice final du cours (cf. support de cours, diapos 128-130) :
// 5 cabinets, 5 entreprises indépendantes, chacune avec UN processus cible
// jamais mesuré ni piloté. Chaque cabinet applique les six étapes du cycle
// BPM (modélisation, analyse, design, mesure, technologie et transformation,
// organisation) à son entreprise, puis restitue une trajectoire BPM devant
// le COMEX. La grille d'évaluation (simulation.comexExpectations ci-dessous)
// reprend mot pour mot celle du support de cours.
//   sector      = secteur de l'entreprise confiée
// referential = cadre de travail (management par les processus / BPM)
export const mandates: Mandate[] = [
  {
    id: "bpm-lumea",
    cabinetName: "Cabinet Horizon",
    title: "Trajectoire BPM — Luméa Santé (clinique privée)",
    sector: "Santé / clinique privée",
    referential: "Management par les processus (BPM)",
    objective:
      "Appliquer les six étapes du cycle BPM au parcours de sortie du patient de Luméa Santé, pour réduire les retards de sortie et sécuriser la trajectoire avant l'audit de certification.",
    problematique:
      "Votre cabinet saura-t-il transformer, étape par étape, le parcours de sortie de Luméa Santé en un processus piloté — diagnostic chiffré, processus cible, indicateurs, gouvernance et conduite du changement — avec une restitution qui convainc le COMEX de vous confier la suite ?",
    issues: [
      "Le parcours de sortie n'a jamais été mesuré : la direction sait qu'il y a des retards, sans savoir où ils se forment ni pourquoi.",
      "Les témoignages recueillis décrivent des étapes très différentes (signature médicale, ménage, dossier administratif) sans qu'aucune donnée ne permette de les prioriser.",
      "Un audit de certification approche, et les réclamations de familles sur les sorties se multiplient."
    ],
    comexExpectations: [
      "Un diagnostic chiffré du temps perdu entre l'autorisation de sortie et la libération du lit, avec ses causes racines.",
      "Un processus cible qui réduit ce délai, avec un scénario argumenté et des gains chiffrés.",
      "Une gouvernance claire du processus (pilote, manager QSE, sponsor) et une feuille de route de mise en œuvre."
    ],
    specificMessages: [
      {
        id: "lumea-hospitalisation",
        sender: "Thomas Lindqvist",
        role: "Cadre de santé, Hospitalisation",
        subject: "On ne sait pas où partent les heures",
        preview:
          "Les lits restent bloqués des heures après l'autorisation de sortie, sans qu'on sache précisément pourquoi.",
        receivedAt: "10:33",
        body: [
          "Bonjour,",
          "Entre le moment où le médecin autorise la sortie et le moment où le lit est vraiment libéré, il se passe parfois plus de six heures. On sent que ça bloque quelque part, mais personne n'a jamais mesuré où.",
          "J'ai besoin d'un diagnostic qui dise vraiment ce qui se passe, pas juste une impression de plus."
        ]
      },
      {
        id: "lumea-qualite",
        sender: "Julien Fabre",
        role: "Responsable qualité et gestion des risques",
        subject: "L'audit de certification approche",
        preview:
          "Les réclamations de familles sur les sorties augmentent, et la visite de certification arrive dans quelques mois.",
        receivedAt: "11:48",
        body: [
          "Bonjour,",
          "Nous recevons de plus en plus de réclamations de patients et de familles sur la sortie : dossiers incomplets, attentes interminables.",
          "La visite de certification approche, sur un processus que nous n'avons jamais vraiment piloté. J'ai besoin d'une trajectoire concrète, pas seulement d'un constat."
        ]
      }
    ],
    company: {
      name: "Luméa Santé",
      monogram: "LS",
      presentation:
        "Clinique privée pluridisciplinaire (chirurgie, médecine, maternité), reconnue pour la qualité de sa prise en charge médicale. Le parcours de sortie des patients n'a jamais été formalisé ni mesuré, alors qu'un audit de certification approche.",
      location: "Montpellier, Occitanie, France",
      headquartersVisual: "Établissement de soins de 120 lits, plusieurs services de spécialité",
      sector: "Santé / clinique privée",
      products: ["Chirurgie ambulatoire et conventionnelle", "Médecine polyvalente", "Maternité"],
      organization: [
        "Direction d'établissement et médecin coordonnateur",
        "Services de soins organisés par pôles (hospitalisation, bloc, maternité)",
        "Fonction qualité et gestion des risques rattachée à la direction",
        "Aucun pilotage formalisé du parcours de sortie"
      ],
      certifications: [
        "Certification HAS en cours de renouvellement (visite dans quelques mois)",
        "Démarche de gestion des risques associés aux soins",
        "Engagement qualité auprès de l'ARS régionale"
      ],
      strategicObjectives: [
        "Réduire le temps de lit non libéré après autorisation de sortie",
        "Diminuer les réclamations de patients et de familles liées à la sortie",
        "Sécuriser la trajectoire avant la visite de certification",
        "Donner à la direction un pilotage mesurable du parcours de sortie"
      ],
      mainContact: {
        name: "Julien Fabre",
        role: "Responsable qualité et gestion des risques",
        email: "julien.fabre@lumea-sante.example"
      },
      mandateIssues: [
        "Transformer un parcours jamais mesuré en processus piloté, avec les six étapes du cycle BPM",
        "Relier le diagnostic aux retards de sortie et aux réclamations des familles",
        "Préparer une trajectoire qui tienne devant la visite de certification"
      ],
      currentSituation: [
        "Le temps moyen de libération du lit après autorisation de sortie atteint 6h30, sans cible formalisée.",
        "18 % des dossiers de sortie transmis sont incomplets (ordonnances, compte-rendu).",
        "11 réclamations de patients ou de familles par mois sont liées à la sortie.",
        "La visite de certification HAS approche, sur un processus jamais audité."
      ],
      constraints: [
        "Personnel soignant engagé dans le soin, peu disponible pour une démarche processus",
        "Interfaces entre médecins, soignants et administratif difficiles à faire bouger",
        "Contraintes réglementaires de traçabilité du dossier patient",
        "Délai court avant la visite de certification"
      ],
      risks: [
        "Confondre la charge de travail soignant avec la performance du processus",
        "Proposer une trajectoire qui ignore la disponibilité réelle des médecins",
        "Oublier la gouvernance et ne livrer qu'un diagnostic",
        "Sous-estimer la résistance au changement des équipes médicales"
      ],
      revenue: "38 M EUR",
      headcount: "310 collaborateurs",
      clients: [
        "Patients hospitalisés (chirurgie, médecine, maternité)",
        "Médecins libéraux adressant des patients",
        "Mutuelles et organismes payeurs"
      ]
    }
  },
  {
    id: "bpm-assurnova",
    cabinetName: "Cabinet Polaris",
    title: "Trajectoire BPM — Assurnova (assurance auto)",
    sector: "Assurance",
    referential: "Management par les processus (BPM)",
    objective:
      "Appliquer les six étapes du cycle BPM au traitement des sinistres auto d'Assurnova, pour réduire le délai d'indemnisation et restaurer la confiance des assurés.",
    problematique:
      "Votre cabinet saura-t-il transformer le traitement des sinistres d'Assurnova en un processus piloté — diagnostic chiffré, processus cible, indicateurs, gouvernance et conduite du changement — avec une restitution qui convainc le COMEX de vous confier la suite ?",
    issues: [
      "Le délai d'indemnisation moyen dépasse largement l'objectif du groupe, sans qu'on sache précisément où le dossier ralentit.",
      "Les témoignages recueillis évoquent plusieurs causes possibles (pièces manquantes, agenda des experts, erreurs d'affectation) sans hiérarchie établie.",
      "Les réclamations sinistres augmentent, et le NPS sur ce parcours reste faible."
    ],
    comexExpectations: [
      "Un diagnostic chiffré des causes du délai d'indemnisation, hiérarchisées.",
      "Un processus cible qui réduit le délai, avec un scénario argumenté et des gains chiffrés.",
      "Une gouvernance claire (pilote, manager QSE, sponsor) et une feuille de route de mise en œuvre."
    ],
    specificMessages: [
      {
        id: "assurnova-indemnisation",
        sender: "Claire Osei",
        role: "Responsable indemnisation",
        subject: "Nos gestionnaires courent après les pièces",
        preview:
          "Une grande partie du temps part en relances pour obtenir les pièces manquantes du dossier.",
        receivedAt: "10:36",
        body: [
          "Bonjour,",
          "Nos gestionnaires passent un temps fou à relancer les assurés pour des pièces manquantes, ou à attendre un créneau d'expertise.",
          "On n'a jamais mesuré précisément ce qui ralentit le dossier. J'ai besoin d'un diagnostic qui le dise clairement, pas d'une impression de plus."
        ]
      },
      {
        id: "assurnova-relation-clients",
        sender: "Sarah Benamor",
        role: "Responsable relation clients",
        subject: "Les réclamations sinistres explosent",
        preview:
          "Les réclamations augmentent et notre NPS sinistres reste très faible.",
        receivedAt: "11:52",
        body: [
          "Bonjour,",
          "Les réclamations sur le délai d'indemnisation augmentent, et notre NPS sinistres reste très en dessous de ce qu'on vise.",
          "J'ai besoin d'une trajectoire concrète, pas seulement d'un nouveau constat sur ce qu'on sait déjà."
        ]
      }
    ],
    company: {
      name: "Assurnova",
      monogram: "AS",
      presentation:
        "Compagnie d'assurance auto de taille intermédiaire, distribuée en agences et en ligne. Le traitement des sinistres auto n'a jamais été mesuré de bout en bout, alors que les réclamations et les résiliations augmentent.",
      location: "Lyon, Auvergne-Rhône-Alpes, France",
      headquartersVisual: "Siège et plateau de gestion des sinistres, réseau d'agences",
      sector: "Assurance",
      products: ["Assurance auto particuliers", "Assurance auto professionnels", "Garanties complémentaires (bris de glace, assistance)"],
      organization: [
        "Direction générale et direction indemnisation",
        "Plateau de gestionnaires sinistres organisé par portefeuille",
        "Réseau d'experts automobiles partenaires",
        "Aucun pilotage de bout en bout du parcours sinistre"
      ],
      certifications: [
        "Certification ISO 9001 depuis 2019",
        "Engagements de service publiés aux assurés",
        "Suivi réglementaire des délais de traitement (ACPR)"
      ],
      strategicObjectives: [
        "Réduire le délai moyen d'indemnisation",
        "Diminuer les réclamations et sécuriser le NPS sinistres",
        "Fiabiliser la collecte des pièces dès la déclaration",
        "Donner à la direction un pilotage mesurable du parcours sinistre"
      ],
      mainContact: {
        name: "Hugo Terrasson",
        role: "Responsable qualité et conformité",
        email: "hugo.terrasson@assurnova.example"
      },
      mandateIssues: [
        "Transformer un parcours jamais mesuré en processus piloté, avec les six étapes du cycle BPM",
        "Relier le diagnostic aux réclamations et au NPS sinistres",
        "Proposer une trajectoire réaliste pour un plateau de gestion sous tension"
      ],
      currentSituation: [
        "Le délai moyen d'indemnisation atteint 12 jours, contre 8 jours visés par le groupe.",
        "45 % des dossiers ont des pièces manquantes à la déclaration.",
        "Le NPS sinistres est faible (21), et les réclamations atteignent 34 par mois.",
        "Les résiliations après sinistre augmentent sans qu'elles soient reliées au parcours."
      ],
      constraints: [
        "Experts automobiles externes, peu de levier direct sur leur agenda",
        "Gestionnaires sous forte charge de portefeuille",
        "Exigences réglementaires de délai et de traçabilité (ACPR)",
        "Système d'information sinistres ancien, peu d'automatisation"
      ],
      risks: [
        "Confondre la charge du plateau avec la performance du processus",
        "Proposer un processus cible qui ignore la dépendance aux experts externes",
        "Oublier la gouvernance et ne livrer qu'un diagnostic",
        "Sous-estimer la résistance des gestionnaires à un nouveau mode de suivi"
      ],
      revenue: "210 M EUR de primes",
      headcount: "480 collaborateurs",
      clients: [
        "Assurés particuliers",
        "Assurés professionnels (flottes)",
        "Réseau d'agents et courtiers partenaires"
      ]
    }
  },
  {
    id: "bpm-circulr",
    cabinetName: "Cabinet Meridian",
    title: "Trajectoire BPM — CirculR (e-commerce)",
    sector: "E-commerce",
    referential: "Management par les processus (BPM)",
    objective:
      "Appliquer les six étapes du cycle BPM au traitement des retours produits de CirculR, pour réduire le délai de remboursement et le coût logistique des retours.",
    problematique:
      "Votre cabinet saura-t-il transformer le traitement des retours de CirculR en un processus piloté — diagnostic chiffré, processus cible, indicateurs, gouvernance et conduite du changement — avec une restitution qui convainc le COMEX de vous confier la suite ?",
    issues: [
      "Le délai de remboursement dépasse largement ce qu'annonce le site, et génère des avis clients négatifs.",
      "Les témoignages recueillis pointent la file d'attente du contrôle qualité en entrepôt, sans qu'elle soit mesurée ni priorisée face aux autres causes.",
      "Le taux de retours augmente, et le coût logistique associé inquiète la direction financière."
    ],
    comexExpectations: [
      "Un diagnostic chiffré du cycle de retour, avec la part réelle de valeur ajoutée et les causes de délai hiérarchisées.",
      "Un processus cible qui réduit le délai de remboursement, avec un scénario argumenté et des gains chiffrés.",
      "Une gouvernance claire et une feuille de route de mise en œuvre, en tenant compte des pics d'activité."
    ],
    specificMessages: [
      {
        id: "circulr-logistique",
        sender: "Karim Soussi",
        role: "Responsable logistique et retours",
        subject: "La file d'attente qualité déborde à chaque pic",
        preview:
          "À chaque période de forte activité, les colis retournés s'entassent avant même d'être contrôlés.",
        receivedAt: "10:29",
        body: [
          "Bonjour,",
          "À chaque période de forte activité, les colis retournés s'entassent avant même d'être contrôlés. On sait que ça ralentit tout, mais on n'a jamais mesuré à quel point.",
          "J'ai besoin d'un diagnostic chiffré, pas juste d'une impression partagée par toute l'équipe."
        ]
      },
      {
        id: "circulr-service-client",
        sender: "Manon Drevet",
        role: "Responsable service client",
        subject: "Les avis clients sur les retours plombent notre note",
        preview:
          "Un avis négatif sur cinq mentionne un retour trop long, et ça se voit sur notre note globale.",
        receivedAt: "11:41",
        body: [
          "Bonjour,",
          "Une grande partie de nos avis négatifs en ligne mentionnent un retour trop long. Ça abîme notre image, pas seulement notre délai.",
          "J'ai besoin d'une trajectoire concrète pour ce parcours, pas d'un simple rappel de ce qu'on sait déjà."
        ]
      }
    ],
    company: {
      name: "CirculR",
      monogram: "CR",
      presentation:
        "Enseigne de e-commerce (mode et équipement de la maison), connue pour ses délais de livraison courts. Le traitement des retours produits n'a jamais été mesuré de bout en bout, alors que les avis clients se dégradent.",
      location: "Lille, Hauts-de-France, France",
      headquartersVisual: "Siège et plateforme logistique (entrepôt de traitement des retours)",
      sector: "E-commerce",
      products: ["Vente en ligne de mode", "Vente en ligne d'équipement de la maison", "Marketplace de marques partenaires"],
      organization: [
        "Direction générale et direction e-commerce",
        "Entrepôt logistique avec équipe dédiée aux retours",
        "Service client centralisé",
        "Aucun pilotage de bout en bout du parcours retour"
      ],
      certifications: [
        "Certification ISO 9001 depuis 2021",
        "Charte qualité vendeur partenaire (marketplace)",
        "Engagements de délai affichés sur le site"
      ],
      strategicObjectives: [
        "Réduire le délai de remboursement des retours",
        "Diminuer le taux de litige après contrôle qualité",
        "Absorber les pics de retours sans dégrader le délai",
        "Donner à la direction un pilotage mesurable du parcours retour"
      ],
      mainContact: {
        name: "Victor Nguyen",
        role: "Responsable qualité produit et contrôle",
        email: "victor.nguyen@circulr.example"
      },
      mandateIssues: [
        "Transformer un parcours jamais mesuré en processus piloté, avec les six étapes du cycle BPM",
        "Relier le diagnostic aux avis clients négatifs sur les retours",
        "Proposer une trajectoire qui tienne compte des pics d'activité (soldes)"
      ],
      currentSituation: [
        "Le délai moyen de remboursement atteint 9 jours.",
        "Le taux de retours sur ventes atteint 14 %, avec un taux de litige de 9 % après contrôle.",
        "22 % des avis clients négatifs mentionnent un retour trop long.",
        "Les pics de retours (post-soldes) saturent la file de contrôle qualité en entrepôt."
      ],
      constraints: [
        "Dépendance aux délais des transporteurs pour le retour",
        "Équipe de contrôle qualité en effectif limité face aux pics",
        "Image de marque sensible aux avis clients en ligne",
        "Système logistique partagé avec les flux de vente"
      ],
      risks: [
        "Confondre le délai de transport (externe) avec la performance interne du processus",
        "Proposer un processus cible qui ignore les pics saisonniers",
        "Oublier la gouvernance et ne livrer qu'un diagnostic",
        "Sous-estimer le coût d'un contrôle qualité renforcé"
      ],
      revenue: "95 M EUR",
      headcount: "260 collaborateurs",
      clients: [
        "Clients particuliers en ligne",
        "Marques partenaires (marketplace)",
        "Transporteurs et prestataires logistiques"
      ]
    }
  },
  {
    id: "bpm-dynotek",
    cabinetName: "Cabinet Nova",
    title: "Trajectoire BPM — Dynotek (industrie)",
    sector: "Industrie",
    referential: "Management par les processus (BPM)",
    objective:
      "Appliquer les six étapes du cycle BPM à la gestion des interventions de maintenance de Dynotek, pour réduire le temps d'arrêt machine et capitaliser sur les causes de panne.",
    problematique:
      "Votre cabinet saura-t-il transformer la gestion des interventions de maintenance de Dynotek en un processus piloté — diagnostic chiffré, processus cible, indicateurs, gouvernance et conduite du changement — avec une restitution qui convainc le COMEX de vous confier la suite ?",
    issues: [
      "Le temps d'arrêt machine cumulé est élevé, sans qu'on distingue clairement pannes nouvelles et pannes récurrentes non traitées.",
      "Les témoignages recueillis décrivent des ruptures de stock de pièces critiques et une priorisation peu lisible entre lignes, sans donnée pour trancher.",
      "Des pannes se répètent sur les mêmes machines sans qu'aucune analyse de cause ne soit jamais capitalisée."
    ],
    comexExpectations: [
      "Un diagnostic chiffré du temps d'arrêt machine, avec ses causes hiérarchisées et la part des pannes récurrentes.",
      "Un processus cible qui réduit le temps d'arrêt, avec un scénario argumenté et des gains chiffrés.",
      "Une gouvernance claire (pilote, manager QSE, sponsor) et une feuille de route de mise en œuvre."
    ],
    specificMessages: [
      {
        id: "dynotek-maintenance",
        sender: "Sophie Kaddour",
        role: "Responsable maintenance",
        subject: "On n'a jamais le temps d'analyser, juste de réparer",
        preview:
          "On répare dans l'urgence, mais personne n'a le temps de comprendre pourquoi la même panne revient.",
        receivedAt: "10:31",
        body: [
          "Bonjour,",
          "On répare dans l'urgence, toujours. Mais personne n'a jamais le temps de comprendre pourquoi la même panne revient trois fois en deux mois sur la même machine.",
          "J'ai besoin d'un diagnostic qui remonte aux causes, pas d'un énième rappel que le temps d'arrêt coûte cher."
        ]
      },
      {
        id: "dynotek-production",
        sender: "Didier Almeida",
        role: "Responsable production",
        subject: "Les mêmes pannes reviennent, ça coûte cher",
        preview:
          "Le temps d'arrêt machine pèse directement sur nos objectifs de production.",
        receivedAt: "11:47",
        body: [
          "Bonjour,",
          "Chaque heure d'arrêt machine se voit directement sur nos objectifs de production. Et ce sont souvent les mêmes pannes qui reviennent.",
          "J'ai besoin d'une trajectoire concrète pour la maintenance, pas d'un simple constat que ça va mal."
        ]
      }
    ],
    company: {
      name: "Dynotek",
      monogram: "DT",
      presentation:
        "Fabricant d'équipements industriels, deux sites de production en flux continu. La gestion des interventions de maintenance n'a jamais été mesurée de bout en bout, alors que le temps d'arrêt machine pèse sur la production.",
      location: "Clermont-Ferrand, Auvergne-Rhône-Alpes, France",
      headquartersVisual: "Deux sites de production en flux continu, ateliers de maintenance",
      sector: "Industrie",
      products: ["Équipements de manutention industrielle", "Pièces de rechange et maintenance associée", "Solutions sur mesure pour clients industriels"],
      organization: [
        "Direction générale et direction production",
        "Service maintenance organisé par site",
        "Magasin de pièces de rechange",
        "Aucun pilotage de bout en bout des interventions de maintenance"
      ],
      certifications: [
        "Certification ISO 9001 depuis 2016",
        "Démarche de fiabilité industrielle en cours",
        "Engagements de disponibilité auprès des clients industriels"
      ],
      strategicObjectives: [
        "Réduire le temps d'arrêt machine cumulé",
        "Diminuer le taux de pannes récurrentes non traitées",
        "Fiabiliser la disponibilité des pièces critiques en stock",
        "Donner à la direction un pilotage mesurable de la maintenance"
      ],
      mainContact: {
        name: "Antoine Vidal",
        role: "Responsable QSE",
        email: "antoine.vidal@dynotek.example"
      },
      mandateIssues: [
        "Transformer un processus jamais mesuré en processus piloté, avec les six étapes du cycle BPM",
        "Relier le diagnostic au coût de l'arrêt machine et aux pannes récurrentes",
        "Proposer une trajectoire réaliste pour deux sites de production"
      ],
      currentSituation: [
        "Le temps d'arrêt machine cumulé atteint 68 heures par mois.",
        "23 % des pannes sont récurrentes (même cause en moins de 3 mois).",
        "Le taux de disponibilité des pièces critiques en stock n'est que de 61 %.",
        "Le coût estimé de l'arrêt machine atteint 450 euros par heure."
      ],
      constraints: [
        "Deux sites de production, équipes et stocks séparés",
        "Techniciens de maintenance peu disponibles pour une démarche processus",
        "Flux continu : toute intervention doit être rapide",
        "Magasin de pièces partagé entre maintenance curative et préventive"
      ],
      risks: [
        "Confondre l'urgence de la réparation avec la performance du processus",
        "Proposer un processus cible qui ignore la contrainte des deux sites",
        "Oublier la gouvernance et ne livrer qu'un diagnostic",
        "Ne pas capitaliser sur les pannes récurrentes, qui reviendront"
      ],
      revenue: "72 M EUR",
      headcount: "340 collaborateurs",
      clients: [
        "Clients industriels (contrats de maintenance)",
        "Distributeurs de pièces de rechange",
        "Donneurs d'ordre sur sites"
      ]
    }
  },
  {
    id: "bpm-civiteo",
    cabinetName: "Cabinet Zenith",
    title: "Trajectoire BPM — Civitéo (collectivité territoriale)",
    sector: "Secteur public / collectivité",
    referential: "Management par les processus (BPM)",
    objective:
      "Appliquer les six étapes du cycle BPM à l'instruction des demandes d'urbanisme de Civitéo, pour réduire le délai d'instruction et sécuriser la collectivité face au risque de contentieux.",
    problematique:
      "Votre cabinet saura-t-il transformer l'instruction des demandes d'urbanisme de Civitéo en un processus piloté — diagnostic chiffré, processus cible, indicateurs, gouvernance et conduite du changement — avec une restitution qui convainc le COMEX de vous confier la suite ?",
    issues: [
      "Le délai moyen d'instruction dépasse largement le délai légal, sans qu'on sache précisément à quelle étape le dossier s'enlise.",
      "Les témoignages recueillis évoquent plusieurs causes (dossiers incomplets, avis des services consultés, circuit de signature) sans hiérarchie établie.",
      "Les recours gracieux d'administrés augmentent, et le risque de contentieux inquiète les élus."
    ],
    comexExpectations: [
      "Un diagnostic chiffré du délai d'instruction, avec ses causes hiérarchisées.",
      "Un processus cible qui ramène le délai sous le délai légal, avec un scénario argumenté et des gains chiffrés.",
      "Une gouvernance claire (pilote, manager QSE, élu référent) et une feuille de route de mise en œuvre réaliste pour une collectivité."
    ],
    specificMessages: [
      {
        id: "civiteo-urbanisme",
        sender: "Romain Picard",
        role: "Responsable du service urbanisme",
        subject: "On est hors délai légal plus d'une fois sur deux",
        preview:
          "Plus de la moitié de nos dossiers dépassent le délai légal d'instruction, sans qu'on sache précisément pourquoi.",
        receivedAt: "10:34",
        body: [
          "Bonjour,",
          "Plus de la moitié de nos dossiers dépassent le délai légal d'instruction. On sent que ça coince à plusieurs endroits, mais on n'a jamais mesuré où précisément.",
          "J'ai besoin d'un diagnostic qui le dise clairement, pas d'une énième alerte sans chiffres."
        ]
      },
      {
        id: "civiteo-qualite",
        sender: "Farida Ziani",
        role: "Responsable qualité et modernisation",
        subject: "Les recours des administrés se multiplient",
        preview:
          "Les recours gracieux augmentent, et le risque de contentieux inquiète les élus.",
        receivedAt: "11:50",
        body: [
          "Bonjour,",
          "Les recours gracieux d'administrés augmentent chaque trimestre, et les élus s'inquiètent du risque de contentieux.",
          "J'ai besoin d'une trajectoire concrète et réaliste pour notre collectivité, pas d'un plan qui ignore nos contraintes."
        ]
      }
    ],
    company: {
      name: "Civitéo",
      monogram: "CV",
      presentation:
        "Collectivité territoriale de taille moyenne, service urbanisme en charge de l'instruction des autorisations. L'instruction des demandes n'a jamais été mesurée de bout en bout, alors que les délais légaux sont régulièrement dépassés.",
      location: "Tours, Centre-Val de Loire, France",
      headquartersVisual: "Hôtel de collectivité, service urbanisme et instruction",
      sector: "Secteur public / collectivité",
      products: ["Instruction des permis de construire", "Instruction des déclarations préalables", "Conseil aux administrés sur leurs projets"],
      organization: [
        "Direction générale des services et élu délégué à l'urbanisme",
        "Service urbanisme et instructeurs référents",
        "Services consultés (voirie, assainissement, Architecte des Bâtiments de France)",
        "Aucun pilotage de bout en bout du parcours d'instruction"
      ],
      certifications: [
        "Démarche qualité de service engagée auprès des administrés",
        "Charte de simplification administrative signée avec l'État",
        "Suivi réglementaire des délais légaux d'instruction"
      ],
      strategicObjectives: [
        "Réduire le délai moyen d'instruction sous le délai légal",
        "Diminuer le taux de dossiers incomplets au dépôt",
        "Réduire les recours gracieux et le risque de contentieux",
        "Donner à la direction générale un pilotage mesurable de l'instruction"
      ],
      mainContact: {
        name: "Farida Ziani",
        role: "Responsable qualité et modernisation",
        email: "farida.ziani@civiteo.example"
      },
      mandateIssues: [
        "Transformer un parcours jamais mesuré en processus piloté, avec les six étapes du cycle BPM",
        "Relier le diagnostic aux recours des administrés et au risque de contentieux",
        "Proposer une trajectoire réaliste pour une collectivité, avec des services externes à coordonner"
      ],
      currentSituation: [
        "Le délai moyen d'instruction atteint 45 jours, pour un délai légal de référence de 30 jours.",
        "28 % des dossiers sont incomplets au dépôt.",
        "52 % des dossiers dépassent le délai légal.",
        "9 recours gracieux d'administrés sont déposés chaque trimestre."
      ],
      constraints: [
        "Dépendance aux avis des services consultés, hors du périmètre direct du service urbanisme",
        "Circuit de signature impliquant un élu, aux disponibilités contraintes",
        "Obligations légales de délai et de motivation des décisions",
        "Moyens humains limités face au volume de dossiers"
      ],
      risks: [
        "Confondre le délai légal avec le délai réellement piloté",
        "Proposer un processus cible qui ignore la dépendance aux services externes",
        "Oublier la gouvernance et ne livrer qu'un diagnostic",
        "Sous-estimer le poids politique du circuit de signature"
      ],
      revenue: "Budget de fonctionnement : 45 M EUR",
      headcount: "85 agents (service urbanisme et instruction)",
      clients: [
        "Administrés déposant une demande d'urbanisme",
        "Professionnels de la construction et architectes",
        "Élus et services de l'État associés"
      ]
    }
  }
];

export const simulation: SimulationData = {
  missionLetter: {
    clientCompany: "Entreprise confiée à votre cabinet",
    context:
      "Chaque cabinet reçoit une entreprise cliente différente, dans un secteur différent, avec un processus cible jamais mesuré ni piloté.",
    objective:
      "Appliquer les six étapes du cycle BPM au processus confié, et construire une trajectoire complète : diagnostic, processus cible, mesure, gouvernance, conduite du changement.",
    assignedMandate:
      "L'entreprise et le processus confiés à votre équipe constituent le périmètre de votre mission. Il s'agit de dérouler les six étapes du cycle BPM sur ce seul processus, sans en sortir.",
    expectedDeliverable:
      "Une trajectoire BPM complète pour votre entreprise (diagnostic, processus cible, tableau de bord, gouvernance, feuille de route), présentée en restitution devant le COMEX.",
    presentationDate: "Aujourd'hui, 16h30"
  },
  messages: [
    {
      id: "coord-lancement",
      sender: "Secrétariat de la simulation",
      role: "Direction de la simulation",
      subject: "Lancement de l'exercice final",
      preview:
        "Chaque cabinet reçoit une entreprise différente : consultez votre lettre de mission pour découvrir la vôtre.",
      receivedAt: "08:40",
      body: [
        "Bonjour,",
        "Cette session confie à chaque cabinet une entreprise cliente différente, dans un secteur différent, avec un processus cible jamais mesuré ni piloté à ce jour.",
        "Votre travail est d'appliquer les six étapes du cycle BPM à ce seul processus : modélisation, analyse, design, mesure, technologie et transformation, organisation."
      ]
    },
    {
      id: "coord-donnees",
      sender: "Secrétariat de la simulation",
      role: "Direction de la simulation",
      subject: "Les données de votre entreprise",
      preview:
        "Organigramme, témoignages, données chiffrées et tableau de bord : tout est fourni, rien n'est pré-mâché.",
      receivedAt: "10:10",
      body: [
        "Bonjour,",
        "Votre dossier documentaire contient un organigramme, cinq témoignages, des données chiffrées sur le processus actuel et un tableau de bord. Aucune cartographie, aucun diagnostic, aucune analyse de cause ne vous est donné en l'état.",
        "C'est à vous de construire le SIPOC, le logigramme, la valeur ajoutée, le Pareto et l'Ishikawa à partir de ces éléments."
      ]
    },
    {
      id: "coord-restitution",
      sender: "Secrétariat de la simulation",
      role: "Direction de la simulation",
      subject: "Attentes pour la restitution de 16h30",
      preview:
        "Le COMEX évalue votre restitution sur six critères : diagnostic, processus cible, mesure, gouvernance, conduite du changement, restitution.",
      receivedAt: "15:35",
      body: [
        "Bonjour,",
        "Pour la restitution de 16h30, le COMEX attend une trajectoire BPM complète, pas une description du processus actuel.",
        "Chaque critère de la grille d'évaluation compte : un diagnostic qui reste descriptif, ou une gouvernance absente, pèseront sur la note."
      ]
    }
  ],
  // Grille d'évaluation reprise mot pour mot du support de cours (diapo 129 :
  // « Comment le COMEX évalue chaque restitution »).
  comexExpectations: [
    {
      title: "Diagnostic (20 %)",
      detail: "Les causes racines sont identifiées, pas seulement les symptômes."
    },
    {
      title: "Processus cible (20 %)",
      detail: "Choix argumentés, gains chiffrés, scénario justifié."
    },
    {
      title: "Mesure (15 %)",
      detail: "Indicateurs pertinents, reliés à des décisions."
    },
    {
      title: "Gouvernance (15 %)",
      detail: "Pilote, manager QSE et sponsor clairement positionnés."
    },
    {
      title: "Conduite du changement (20 %)",
      detail: "Feuille de route réaliste, risques humains traités."
    },
    {
      title: "Restitution (10 %)",
      detail: "Clarté, temps tenu, réponses aux questions."
    }
  ],
  keyDates: [
    "09h00 - Lancement de l'exercice final, découverte de l'entreprise confiée",
    "11h30 - Rappel sur les six étapes du cycle BPM",
    "14h00 - Préparation de l'équipe",
    "16h30 - Restitution devant le COMEX"
  ]
};

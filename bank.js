const BANK = {
  "tasks": {
    "R1": {
      "domain": "Processus",
      "name": "Plan intégré et choix de l'approche de livraison",
      "traps": "072, 131, 134, 148"
    },
    "R2": {
      "domain": "Processus",
      "name": "Développer et gérer le périmètre",
      "traps": "074 à 077, 082, 083"
    },
    "N7": {
      "domain": "Environnement du projet",
      "name": "Accompagner le changement organisationnel",
      "traps": "137, 142 à 145, 147"
    },
    "R5": {
      "domain": "Processus",
      "name": "Planifier et gérer les approvisionnements",
      "traps": "016, 017, 101 à 104"
    },
    "R6": {
      "domain": "Processus",
      "name": "Planifier et gérer les finances",
      "traps": "051 à 060, 117"
    },
    "P3": {
      "domain": "Personnes",
      "name": "Diriger l'équipe projet",
      "traps": "001, 002, 004 à 010, 041, 043 à 046"
    },
    "R7": {
      "domain": "Processus",
      "name": "Planifier et optimiser la qualité",
      "traps": "098, 100"
    },
    "N2": {
      "domain": "Environnement du projet",
      "name": "Planifier et gérer la conformité",
      "traps": "050, 097, 124 à 126, 129, 132, 133, 135, 139 à 141"
    },
    "R9": {
      "domain": "Processus",
      "name": "Évaluer et communiquer l'état du projet",
      "traps": "128"
    },
    "P2": {
      "domain": "Personnes",
      "name": "Gérer les conflits",
      "traps": "011 à 015, 018 à 020, 027, 048"
    },
    "P4": {
      "domain": "Personnes",
      "name": "Impliquer les parties prenantes",
      "traps": "021 à 023, 028, 029"
    },
    "P7": {
      "domain": "Personnes",
      "name": "Assurer le transfert des connaissances",
      "traps": "049"
    },
    "N3": {
      "domain": "Environnement du projet",
      "name": "Gérer et maîtriser les changements",
      "traps": "033, 035, 073, 079, 080"
    },
    "P8": {
      "domain": "Personnes",
      "name": "Planifier et gérer la communication",
      "traps": "030, 038, 040, 047"
    },
    "R8": {
      "domain": "Processus",
      "name": "Planifier et gérer l'échéancier",
      "traps": "061 à 066, 068 à 071"
    },
    "R3": {
      "domain": "Processus",
      "name": "Assurer une livraison axée sur la valeur",
      "traps": "078, 084, 109 à 113, 115, 116, 119, 120"
    },
    "N5": {
      "domain": "Environnement du projet",
      "name": "Planifier et gérer les risques",
      "traps": "085 à 089, 091 à 096"
    },
    "R10": {
      "domain": "Processus",
      "name": "Gérer la clôture du projet ou de la phase",
      "traps": "105 à 108"
    },
    "P6": {
      "domain": "Personnes",
      "name": "Gérer les attentes des clients",
      "traps": "025, 026"
    },
    "R4": {
      "domain": "Processus",
      "name": "Planifier et gérer les ressources",
      "traps": "042, 067, 146"
    },
    "N6": {
      "domain": "Environnement du projet",
      "name": "Piloter l'amélioration continue",
      "traps": "099"
    },
    "N8": {
      "domain": "Environnement du projet",
      "name": "Évaluer les changements de l'environnement externe",
      "traps": "121, 123, 136, 138, 149"
    },
    "P1": {
      "domain": "Personnes",
      "name": "Développer une vision commune",
      "traps": "003, 037"
    },
    "N4": {
      "domain": "Environnement du projet",
      "name": "Lever les obstacles et gérer les problèmes",
      "traps": "081, 090"
    },
    "N1": {
      "domain": "Environnement du projet",
      "name": "Définir et établir la gouvernance du projet",
      "traps": "032, 034, 114, 118, 122, 127, 130, 150"
    },
    "P5": {
      "domain": "Personnes",
      "name": "Aligner les attentes des parties prenantes",
      "traps": "024, 031, 036, 039"
    }
  },
  "exams": [
    [
      {
        "prompt": "Avant le lancement, vous devez choisir l'approche de livraison. Quelle option est la plus adaptée ?",
        "options": [
          "Une approche agile pour tout le projet, y compris le réaménagement des lignes.",
          "Une approche hybride : itérations pour le logiciel, plan prédictif avec jalons pour le réaménagement.",
          "Laisser chaque équipe choisir sa méthode sans cadre commun.",
          "Une approche prédictive pour tout le projet, afin d'avoir une seule référence de base."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R1",
        "explanation": "L'énoncé combine un livrable à forte incertitude (logiciel, retours utilisateurs) et un livrable physique contractualisé à prix forfaitaire. Le PMI attend une approche adaptée à chaque partie, donc hybride. D force un plan figé sur le logiciel. A applique des sprints à des travaux physiques sous contrat. C supprime la cohérence et la gouvernance.",
        "story": "Vous êtes cheffe de projet chez Ventora, une PME lyonnaise qui fabrique des équipements de cuisine professionnelle. Le comité de direction lance « Atelier 4.0 » : un nouvel outil de suivi de production (logiciel) et le réaménagement physique de deux lignes d'assemblage. Le budget approuvé est de 480 000 €, la date cible de fin est dans 10 mois. Le logiciel sera développé par une équipe interne de 6 personnes en sprints de 2 semaines. Le réaménagement des lignes est confié à un prestataire sous contrat à prix forfaitaire. Le directeur industriel, sponsor du projet, veut « tout voir avant de valider ». Les opérateurs de production, eux, craignent que l'outil serve à surveiller leur rendement individuel."
      },
      {
        "prompt": "Lors de la première revue de sprint, le sponsor demande d'ajouter un tableau de bord de rendement par opérateur, « c'est rapide à faire ». Que faites-vous ?",
        "options": [
          "Refuser, car la demande sort du périmètre initial.",
          "Transmettre la demande au Product Owner pour qu'elle soit évaluée et priorisée dans le backlog.",
          "Demander à l'équipe de l'ajouter dans le sprint en cours.",
          "Ouvrir immédiatement une demande au comité de contrôle des changements."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R2",
        "explanation": "En agile, toute nouvelle demande passe par le Product Owner, qui l'évalue et la priorise dans le backlog. C casse l'engagement du sprint. A refuse sans analyse. D applique un réflexe prédictif à la partie agile du projet.",
        "story": "Vous êtes cheffe de projet chez Ventora, une PME lyonnaise qui fabrique des équipements de cuisine professionnelle. Le comité de direction lance « Atelier 4.0 » : un nouvel outil de suivi de production (logiciel) et le réaménagement physique de deux lignes d'assemblage. Le budget approuvé est de 480 000 €, la date cible de fin est dans 10 mois. Le logiciel sera développé par une équipe interne de 6 personnes en sprints de 2 semaines. Le réaménagement des lignes est confié à un prestataire sous contrat à prix forfaitaire. Le directeur industriel, sponsor du projet, veut « tout voir avant de valider ». Les opérateurs de production, eux, craignent que l'outil serve à surveiller leur rendement individuel."
      },
      {
        "prompt": "Les opérateurs commencent à freiner les ateliers de recueil des besoins. Plusieurs disent que l'outil « va servir à les fliquer ». Quelle est la meilleure première action ?",
        "options": [
          "Demander au directeur industriel de rappeler que la participation est obligatoire.",
          "Rencontrer les opérateurs et leurs représentants pour comprendre leurs craintes et clarifier l'usage prévu des données.",
          "Ajouter un risque au registre et attendre la phase de déploiement.",
          "Continuer les ateliers avec les chefs d'équipe uniquement."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N7",
        "explanation": "La résistance vient d'une crainte. Le PMI attend qu'on comprenne la cause et qu'on implique les personnes touchées par le changement. A impose sans traiter la cause. D exclut les utilisateurs finaux. C attend alors que le problème est déjà là.",
        "story": "Vous êtes cheffe de projet chez Ventora, une PME lyonnaise qui fabrique des équipements de cuisine professionnelle. Le comité de direction lance « Atelier 4.0 » : un nouvel outil de suivi de production (logiciel) et le réaménagement physique de deux lignes d'assemblage. Le budget approuvé est de 480 000 €, la date cible de fin est dans 10 mois. Le logiciel sera développé par une équipe interne de 6 personnes en sprints de 2 semaines. Le réaménagement des lignes est confié à un prestataire sous contrat à prix forfaitaire. Le directeur industriel, sponsor du projet, veut « tout voir avant de valider ». Les opérateurs de production, eux, craignent que l'outil serve à surveiller leur rendement individuel."
      },
      {
        "prompt": "Au mois 4, le prestataire annonce que l'acier coûte 12 % plus cher et demande une rallonge. Le contrat est à prix forfaitaire. Que faites-vous en premier ?",
        "options": [
          "Puiser dans la réserve de management sans en parler au sponsor.",
          "Accepter la rallonge pour préserver la relation.",
          "Menacer de résilier le contrat.",
          "Relire les clauses du contrat (révision de prix, force majeure) avec le service achats avant de répondre."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R5",
        "explanation": "Avant toute décision sur un contrat, on vérifie ce que le contrat prévoit, avec la fonction achats. B et A engagent de l'argent sans analyse. C est une escalade agressive et prématurée.",
        "story": "Vous êtes cheffe de projet chez Ventora, une PME lyonnaise qui fabrique des équipements de cuisine professionnelle. Le comité de direction lance « Atelier 4.0 » : un nouvel outil de suivi de production (logiciel) et le réaménagement physique de deux lignes d'assemblage. Le budget approuvé est de 480 000 €, la date cible de fin est dans 10 mois. Le logiciel sera développé par une équipe interne de 6 personnes en sprints de 2 semaines. Le réaménagement des lignes est confié à un prestataire sous contrat à prix forfaitaire. Le directeur industriel, sponsor du projet, veut « tout voir avant de valider ». Les opérateurs de production, eux, craignent que l'outil serve à surveiller leur rendement individuel."
      },
      {
        "prompt": "Au mois 6, l'indice de performance des coûts (CPI) est de 0,92 et l'indice de performance des délais (SPI) de 1,04. Le sponsor vous demande une synthèse. Quelle lecture est correcte ?",
        "options": [
          "Le projet est en avance et sous le budget.",
          "Le projet est en avance et dépasse le budget.",
          "Le projet est en retard et dépasse le budget.",
          "Le projet est en retard et sous le budget."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R6",
        "explanation": "CPI < 1 : chaque euro dépensé produit moins de 1 € de valeur, le projet dépasse le budget. SPI > 1 : le projet avance plus vite que prévu. Les autres lectures inversent au moins un indice.",
        "story": "Vous êtes cheffe de projet chez Ventora, une PME lyonnaise qui fabrique des équipements de cuisine professionnelle. Le comité de direction lance « Atelier 4.0 » : un nouvel outil de suivi de production (logiciel) et le réaménagement physique de deux lignes d'assemblage. Le budget approuvé est de 480 000 €, la date cible de fin est dans 10 mois. Le logiciel sera développé par une équipe interne de 6 personnes en sprints de 2 semaines. Le réaménagement des lignes est confié à un prestataire sous contrat à prix forfaitaire. Le directeur industriel, sponsor du projet, veut « tout voir avant de valider ». Les opérateurs de production, eux, craignent que l'outil serve à surveiller leur rendement individuel."
      },
      {
        "prompt": "Karim manque trois revues de sprint de suite. Les priorités du backlog ne sont plus claires. Que faites-vous ?",
        "options": [
          "Annuler les revues de sprint jusqu'à son retour.",
          "Prioriser vous-même le backlog pour ne pas bloquer l'équipe.",
          "Signaler son absence à son responsable hiérarchique.",
          "Parler avec Karim de l'impact de son absence et chercher avec lui une solution (créneaux protégés, délégation formalisée)."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P3",
        "explanation": "Le PMI attend qu'on parle directement à la personne et qu'on cherche une solution avec elle. B prend le rôle du PO. C escalade avant d'avoir parlé. A supprime un événement clé de l'inspection.",
        "story": "Vous êtes Scrum Master d'une équipe de 8 personnes chez Assurio, un assureur basé à Nantes. L'équipe refond l'espace client en ligne. Le Product Owner, Karim, est très sollicité et souvent absent des événements. Deux développeurs seniors dominent les discussions, une développeuse junior parle peu. La direction de la conformité rappelle que les nouvelles fonctionnalités doivent respecter le RGPD et les règles d'accessibilité numérique (RGAA). Une IA générative est utilisée par l'équipe pour produire des tests."
      },
      {
        "prompt": "Pendant les rétrospectives, la développeuse junior ne s'exprime jamais. Quelle technique est la plus adaptée ?",
        "options": [
          "Utiliser des formats où chacun écrit d'abord en silence (post-it, tour de table structuré).",
          "Organiser des rétrospectives séparées pour les juniors.",
          "Laisser faire : la participation est volontaire.",
          "Lui demander de prendre la parole en premier à chaque fois."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P3",
        "explanation": "Le Scrum Master facilite la participation de tous. L'écriture silencieuse donne la parole à chacun sans mettre quelqu'un en difficulté. D met la personne sous pression. C ignore le problème. B divise l'équipe.",
        "story": "Vous êtes Scrum Master d'une équipe de 8 personnes chez Assurio, un assureur basé à Nantes. L'équipe refond l'espace client en ligne. Le Product Owner, Karim, est très sollicité et souvent absent des événements. Deux développeurs seniors dominent les discussions, une développeuse junior parle peu. La direction de la conformité rappelle que les nouvelles fonctionnalités doivent respecter le RGPD et les règles d'accessibilité numérique (RGAA). Une IA générative est utilisée par l'équipe pour produire des tests."
      },
      {
        "prompt": "Un développeur propose de livrer une nouvelle page sans vérifier le contraste des couleurs ni la navigation au clavier, « on corrigera plus tard ». Quelle est la meilleure réponse ?",
        "options": [
          "Rappeler que la définition de « Terminé » doit intégrer les critères d'accessibilité, et la mettre à jour si besoin avec l'équipe.",
          "Accepter, la vitesse prime en agile.",
          "Créer un projet séparé pour l'accessibilité.",
          "Demander à la direction de la conformité de tester après la mise en production."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R7",
        "explanation": "La qualité s'intègre dès le départ, et la définition de « Terminé » est l'outil pour cela. L'accessibilité est aussi une exigence de conformité. B, C et D repoussent la qualité à plus tard, ce qui coûte plus cher.",
        "story": "Vous êtes Scrum Master d'une équipe de 8 personnes chez Assurio, un assureur basé à Nantes. L'équipe refond l'espace client en ligne. Le Product Owner, Karim, est très sollicité et souvent absent des événements. Deux développeurs seniors dominent les discussions, une développeuse junior parle peu. La direction de la conformité rappelle que les nouvelles fonctionnalités doivent respecter le RGPD et les règles d'accessibilité numérique (RGAA). Une IA générative est utilisée par l'équipe pour produire des tests."
      },
      {
        "prompt": "L'équipe utilise une IA générative pour produire des jeux de données de test. Un testeur y colle des extraits de vraies fiches clients. Que faites-vous en premier ?",
        "options": [
          "Attendre la prochaine rétrospective pour en parler.",
          "Laisser faire si les tests sont meilleurs.",
          "Arrêter cette pratique, évaluer avec le responsable de la protection des données l'exposition éventuelle, et rappeler les règles d'usage.",
          "Interdire l'IA à toute l'équipe."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N2",
        "explanation": "Des données personnelles dans un outil d'IA posent un risque RGPD immédiat. On arrête la pratique, on évalue l'exposition avec la personne compétente et on clarifie les règles. D sur-réagit sans analyse. B et A laissent le risque courir.",
        "story": "Vous êtes Scrum Master d'une équipe de 8 personnes chez Assurio, un assureur basé à Nantes. L'équipe refond l'espace client en ligne. Le Product Owner, Karim, est très sollicité et souvent absent des événements. Deux développeurs seniors dominent les discussions, une développeuse junior parle peu. La direction de la conformité rappelle que les nouvelles fonctionnalités doivent respecter le RGPD et les règles d'accessibilité numérique (RGAA). Une IA générative est utilisée par l'équipe pour produire des tests."
      },
      {
        "prompt": "La vélocité de l'équipe chute de 38 à 27 points en deux sprints. La direction vous demande d'« augmenter la cadence ». Quelle est la meilleure action ?",
        "options": [
          "Allonger les sprints à trois semaines.",
          "Analyser avec l'équipe les causes (obstacles, dette technique, absences) et présenter les faits à la direction.",
          "Ajouter deux développeurs dès le prochain sprint.",
          "Fixer une vélocité cible de 40 points."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R9",
        "explanation": "On analyse avant d'agir, avec l'équipe, et on communique avec des faits. D impose une cible qui pousse à gonfler les estimations. C ajoute des personnes sans analyse (et ralentit souvent l'équipe à court terme). A change le cadre sans connaître la cause.",
        "story": "Vous êtes Scrum Master d'une équipe de 8 personnes chez Assurio, un assureur basé à Nantes. L'équipe refond l'espace client en ligne. Le Product Owner, Karim, est très sollicité et souvent absent des événements. Deux développeurs seniors dominent les discussions, une développeuse junior parle peu. La direction de la conformité rappelle que les nouvelles fonctionnalités doivent respecter le RGPD et les règles d'accessibilité numérique (RGAA). Une IA générative est utilisée par l'équipe pour produire des tests."
      },
      {
        "prompt": "Deux membres de votre équipe se disputent ouvertement en réunion sur le choix d'un outil. Le désaccord commence à toucher le reste de l'équipe. Quelle est la meilleure première action ?",
        "options": [
          "Leur demander de régler cela entre eux.",
          "Signaler le conflit aux ressources humaines.",
          "Rencontrer les deux personnes ensemble, en privé, pour comprendre les positions et chercher une solution commune.",
          "Trancher vous-même pour gagner du temps."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P2",
        "explanation": "Le PMI privilégie la collaboration (résolution de problème) et un échange direct, en privé. D impose une décision et ne traite pas le conflit. B escalade trop tôt. A abandonne votre rôle de leader."
      },
      {
        "prompt": "Vous démarrez un projet. Le sponsor vous remet la charte signée. Quelle est la prochaine étape la plus logique ?",
        "options": [
          "Établir la référence de base des coûts.",
          "Démarrer le travail de l'équipe.",
          "Organiser la réunion de clôture.",
          "Identifier les parties prenantes et analyser leurs intérêts et leur influence."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P4",
        "explanation": "Après la charte, on identifie les parties prenantes : elles influencent toute la planification. B démarre sans planifier. A vient plus tard dans la planification. C n'a pas de sens au démarrage."
      },
      {
        "prompt": "Votre projet a les données suivantes : valeur planifiée (PV) = 200 000 €, valeur acquise (EV) = 180 000 €, coût réel (AC) = 210 000 €. Quel est l'écart de coût (CV) ?",
        "options": [
          "+10 000 €",
          "−30 000 €",
          "+30 000 €",
          "−20 000 €"
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R6",
        "explanation": "CV = EV − AC = 180 000 − 210 000 = −30 000 €. Un CV négatif signale un dépassement de coût. D confond avec l'écart de délais (SV = EV − PV = −20 000 €)."
      },
      {
        "prompt": "Un membre clé de l'équipe annonce qu'il quitte l'entreprise dans trois semaines. Il est le seul à maîtriser le module de facturation. Que faites-vous en premier ?",
        "options": [
          "Retarder les livrables qui dépendent de lui.",
          "Recruter immédiatement un remplaçant externe.",
          "Organiser le transfert de connaissances (binômage, documentation) et mettre à jour le registre des risques.",
          "Lui demander de rester jusqu'à la fin du projet."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P7",
        "explanation": "Le risque de perte de savoir est immédiat. On organise le transfert pendant qu'il est encore là et on met à jour le registre des risques. D n'est pas réaliste. B prend du temps et ne capte pas le savoir. A subit le problème sans agir."
      },
      {
        "prompt": "Dans un projet prédictif, un ingénieur modifie une spécification à la demande d'un client, sans passer par le processus de changement. Le changement semble mineur. Que faites-vous ?",
        "options": [
          "Évaluer l'impact de la modification, la soumettre au processus de maîtrise des changements et rappeler la règle à l'équipe.",
          "Informer le client que toute modification est désormais interdite.",
          "Laisser la modification, puisqu'elle est mineure.",
          "Annuler la modification et sanctionner l'ingénieur."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N3",
        "explanation": "En prédictif, toute modification de la référence de base passe par la maîtrise intégrée des changements, même mineure. On analyse l'impact d'abord. C tolère une dérive du périmètre. D sanctionne sans analyse. B est excessif et nuit à la relation client."
      },
      {
        "prompt": "Un projet doit livrer un produit dans un secteur très réglementé, avec des exigences stables et un audit externe à chaque phase. Quelle approche est la plus adaptée ?",
        "options": [
          "Aucune approche formelle, pour rester flexible.",
          "Agile pure, avec des sprints de deux semaines.",
          "Kanban, avec un flux continu.",
          "Prédictive, avec une planification détaillée et des jalons de validation."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R1",
        "explanation": "Exigences stables, réglementation forte, audits par phase : tout pointe vers une approche prédictive. B et C conviennent mieux à une forte incertitude. A ignore les exigences d'audit."
      },
      {
        "prompt": "Votre équipe agile est répartie entre Lille, Casablanca et Montréal. Les échanges sont lents et des malentendus apparaissent. Quelle action est la plus efficace ?",
        "options": [
          "Réduire les échanges au strict minimum.",
          "Regrouper l'équipe à Lille.",
          "Définir avec l'équipe une charte de communication (outils, créneaux communs, délais de réponse) et des espaces de collaboration partagés.",
          "Imposer une réunion quotidienne à 8 h, heure de Paris."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P8",
        "explanation": "Une équipe distribuée a besoin d'accords de communication construits avec elle. D favorise un fuseau et ignore les autres. B n'est généralement pas réaliste. A aggrave les malentendus."
      },
      {
        "prompt": "Une partie prenante très influente s'oppose au projet depuis le début. Quelle stratégie est la plus adaptée ?",
        "options": [
          "Demander au sponsor de la remplacer.",
          "Lui envoyer plus de rapports d'avancement.",
          "L'exclure des communications.",
          "Comprendre ses objections et l'impliquer davantage dans les décisions qui la concernent."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P4",
        "explanation": "Une partie prenante influente et opposée doit être comprise et impliquée. C et B aggravent l'opposition. A n'est pas dans le pouvoir du chef de projet et ne traite pas la cause."
      },
      {
        "prompt": "Le chemin critique de votre projet est A-C-F-H, d'une durée de 42 jours. L'activité D, hors chemin critique, a une marge totale de 5 jours. Elle prend 3 jours de retard. Quel est l'impact sur la date de fin ?",
        "options": [
          "2 jours de retard.",
          "5 jours de retard.",
          "3 jours de retard.",
          "Aucun impact."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R8",
        "explanation": "Le retard (3 jours) est inférieur à la marge totale (5 jours) : la date de fin ne bouge pas. La marge restante passe à 2 jours. A confond retard et marge restante."
      },
      {
        "prompt": "Un fournisseur vous propose un week-end tous frais payés pendant la phase de sélection des fournisseurs. Que faites-vous ?",
        "options": [
          "Accepter, si vous restez objectif.",
          "Proposer que le week-end profite à toute l'équipe.",
          "Accepter et en informer le sponsor.",
          "Refuser et signaler l'offre selon la politique de l'organisation."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N2",
        "explanation": "Un cadeau d'un fournisseur en cours de sélection crée un conflit d'intérêts. Le code d'éthique du PMI demande de refuser et de signaler selon la politique. A, C et B acceptent un avantage qui compromet l'objectivité."
      },
      {
        "prompt": "Dans un projet agile, qui est responsable de la priorisation du backlog produit ?",
        "options": [
          "Le Product Owner.",
          "L'équipe de développement.",
          "Le Scrum Master.",
          "Le sponsor."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R3",
        "explanation": "Le Product Owner maximise la valeur et priorise le backlog. Le Scrum Master facilite, l'équipe estime et réalise, le sponsor finance et soutient."
      },
      {
        "prompt": "Vous constatez qu'un risque identifié s'est produit. Un plan de réponse était prévu dans le registre. Que faites-vous ?",
        "options": [
          "Mettre en œuvre la réponse prévue et suivre son efficacité.",
          "Créer une nouvelle réserve de contingence.",
          "Escalader au sponsor.",
          "Analyser à nouveau le risque."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N5",
        "explanation": "Quand un risque se réalise, on applique la réponse prévue, puis on suit son efficacité. D arrive trop tard. C n'est utile que si la réponse dépasse votre autorité. B n'est pas la première action."
      },
      {
        "prompt": "Votre équipe agile doit estimer les éléments du backlog. Quelles pratiques sont conformes à l'esprit agile ?",
        "options": [
          "L'équipe compare les éléments entre eux (estimation relative).",
          "Le sponsor valide chaque estimation.",
          "Le Product Owner impose les estimations.",
          "Le chef de projet estime seul pour gagner du temps.",
          "L'équipe estime en points d'histoire avec le planning poker."
        ],
        "items": [],
        "correct": [
          "A",
          "E"
        ],
        "code": "R8",
        "explanation": "En agile, l'équipe qui fait le travail l'estime, souvent de façon relative (points, planning poker). D, C et B retirent l'estimation à l'équipe."
      },
      {
        "prompt": "À la fin d'une phase, le sponsor vous demande si le projet doit continuer. Quel document vous aide le plus à répondre ?",
        "options": [
          "La matrice RACI.",
          "Le registre des problèmes.",
          "Le business case et le plan de gestion des bénéfices.",
          "Le calendrier des ressources."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R10",
        "explanation": "La décision de continuer se fonde sur la justification du projet (business case) et les bénéfices attendus. Les autres documents ne répondent pas à la question de la valeur."
      },
      {
        "prompt": "Votre organisation impose un nouvel outil de reporting à mi-projet. L'équipe résiste. Quelle est la meilleure approche ?",
        "options": [
          "Expliquer pourquoi le changement est fait, former l'équipe et recueillir ses retours pour faciliter l'adoption.",
          "Continuer avec l'ancien outil sans prévenir.",
          "Attendre la fin du projet pour adopter l'outil.",
          "Imposer l'outil sans discussion."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N7",
        "explanation": "L'adoption passe par le sens, la formation et l'écoute. D crée de la résistance. B est un manque de transparence. C refuse une décision de l'organisation."
      },
      {
        "prompt": "Un client se plaint que le livrable ne correspond pas à ses attentes, alors qu'il respecte les exigences signées. Que faites-vous en premier ?",
        "options": [
          "Refaire le livrable sans frais.",
          "Écouter le client pour comprendre l'écart entre ses attentes et les exigences, puis analyser les options.",
          "Rappeler au client qu'il a signé les exigences.",
          "Escalader au sponsor."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P6",
        "explanation": "On écoute d'abord pour comprendre l'écart. Le PMI attend une relation client centrée sur la satisfaction, pas sur la preuve contractuelle. C est défensif. A promet sans analyse. D escalade avant d'avoir compris."
      },
      {
        "prompt": "Combien de canaux de communication existe-t-il dans une équipe de 10 personnes ?",
        "options": [
          "90",
          "45",
          "100",
          "20"
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P8",
        "explanation": "Canaux = n(n−1)/2 = 10 × 9 / 2 = 45. A oublie de diviser par 2. D et C ne correspondent à aucune formule."
      },
      {
        "prompt": "Vous êtes chef de projet dans une organisation fortement matricielle. Un responsable fonctionnel retire une ressource de votre projet sans prévenir. Que faites-vous ?",
        "options": [
          "Accepter et retarder le projet.",
          "Escalader immédiatement au directeur général.",
          "Rencontrer le responsable fonctionnel pour comprendre la raison et négocier une solution, en vous appuyant sur le plan de gestion des ressources.",
          "Remplacer la ressource par un prestataire."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R4",
        "explanation": "On traite le problème au plus bas niveau, directement avec la personne, en s'appuyant sur les accords prévus. B escalade trop tôt. D et A subissent sans chercher de solution."
      },
      {
        "prompt": "Pendant la rétrospective, l'équipe identifie que les revues de code prennent trop de temps. Qui décide des actions d'amélioration ?",
        "options": [
          "Le Scrum Master.",
          "L'équipe.",
          "Le Product Owner.",
          "Le responsable qualité."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N6",
        "explanation": "En agile, l'équipe choisit ses propres actions d'amélioration en rétrospective. Le Scrum Master facilite, il ne décide pas à la place de l'équipe."
      },
      {
        "prompt": "Un nouveau règlement européen sur la cybersécurité entrera en vigueur avant la fin de votre projet. Il concerne directement votre produit. Que faites-vous en premier ?",
        "options": [
          "L'ignorer, il n'était pas prévu dans le périmètre.",
          "Arrêter le projet.",
          "Analyser son impact sur le projet avec les experts conformité, puis proposer les changements nécessaires par le processus prévu.",
          "Attendre qu'un audit le signale."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N8",
        "explanation": "Un changement externe se traite par une analyse d'impact avec les bons experts, puis par le processus de changement. A ignore une obligation légale. B est excessif. D est passif et risqué."
      },
      {
        "prompt": "Votre sponsor et le directeur commercial ont des visions opposées de l'objectif du projet. L'équipe ne sait plus quoi prioriser. Que faites-vous ?",
        "options": [
          "Organiser un atelier avec les deux parties pour clarifier les objectifs et les critères de succès, puis les formaliser.",
          "Suivre la vision du sponsor, puisqu'il finance le projet.",
          "Continuer le travail en attendant qu'ils se mettent d'accord.",
          "Laisser l'équipe choisir."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P1",
        "explanation": "Une vision commune se construit avec les parties prenantes, autour d'objectifs et de critères de succès partagés. B ignore une partie prenante clé. D transfère une décision qui n'est pas celle de l'équipe. C laisse le problème durer."
      },
      {
        "prompt": "Dans un projet prédictif, l'estimation à 3 points d'une activité donne : optimiste 4 jours, plus probable 7 jours, pessimiste 16 jours. Quelle est la durée PERT (bêta) ?",
        "options": [
          "9 jours",
          "10 jours",
          "8 jours",
          "7 jours"
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R8",
        "explanation": "PERT = (O + 4M + P) / 6 = (4 + 28 + 16) / 6 = 48 / 6 = 8 jours. D est la valeur la plus probable, pas la moyenne pondérée. A est la moyenne simple (27/3)."
      },
      {
        "prompt": "Un membre de l'équipe livre régulièrement en retard et la qualité baisse. Que faites-vous en premier ?",
        "options": [
          "Répartir son travail entre les autres membres.",
          "Le signaler à son responsable hiérarchique.",
          "Le retirer du projet.",
          "En parler avec lui en privé pour comprendre la cause et convenir d'actions."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P3",
        "explanation": "On parle d'abord directement à la personne, en privé, pour comprendre. C, B et A agissent sans connaître la cause."
      },
      {
        "prompt": "Votre projet utilise Kanban. Le travail s'accumule dans la colonne « Test ». Quelle action est la plus adaptée ?",
        "options": [
          "Ajouter une colonne « En attente de test ».",
          "Limiter le travail en cours (WIP) et inviter l'équipe à aider sur les tests avant de commencer de nouveaux éléments.",
          "Passer à Scrum.",
          "Demander aux développeurs d'accélérer."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R3",
        "explanation": "En Kanban, on limite le WIP et on finit avant de commencer : l'équipe aide à vider le goulot. A cache le problème. D ne traite pas la cause. C change de cadre sans raison."
      },
      {
        "prompt": "Un auditeur qualité constate que l'équipe ne suit pas la procédure de revue des plans exigée par la norme interne. Que faites-vous ?",
        "options": [
          "Analyser l'écart avec l'équipe, définir des actions correctives et mettre à jour le processus si besoin.",
          "Demander à l'auditeur de ne pas l'inclure dans son rapport.",
          "Attendre la fin du projet pour corriger.",
          "Contester le constat de l'auditeur."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R7",
        "explanation": "Un écart de processus se traite par une analyse et des actions correctives. D et B manquent de transparence. C laisse la non-conformité durer."
      },
      {
        "prompt": "Une partie prenante découvre en réunion de pilotage un retard dont elle n'avait pas été informée. Elle est mécontente. Quel document aurait dû prévenir cette situation ?",
        "options": [
          "Le plan de communication (ou de gestion de l'engagement des parties prenantes).",
          "Le registre des risques.",
          "La structure de découpage du projet (WBS).",
          "La charte du projet."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P8",
        "explanation": "Le plan de communication définit qui reçoit quelle information, quand et comment. Le problème vient d'une communication insuffisante, pas du registre des risques."
      },
      {
        "prompt": "Quelle est la principale différence entre un risque et un problème ?",
        "options": [
          "Un problème se gère dans le registre des risques.",
          "Un risque est un événement incertain futur, un problème est un événement qui s'est déjà produit.",
          "Il n'y a aucune différence pour le PMI.",
          "Un risque est toujours négatif, un problème peut être positif."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N4",
        "explanation": "Un risque est incertain et futur. Un problème est un fait présent qui se gère dans le registre des problèmes. D est faux : un risque peut être positif."
      },
      {
        "prompt": "Le sponsor vous demande de réduire la durée du projet de 3 semaines sans augmenter le budget. Quelle technique est la plus adaptée en premier ?",
        "options": [
          "L'exécution accélérée (fast tracking) des activités du chemin critique qui peuvent se chevaucher, après analyse des risques.",
          "La compression des délais par ajout de ressources (crashing).",
          "La réduction du périmètre sans consulter personne.",
          "Les heures supplémentaires pour toute l'équipe."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R8",
        "explanation": "Sans budget supplémentaire, l'exécution accélérée est la première option, car elle ne coûte pas forcément plus (elle ajoute du risque). B ajoute des coûts. C contourne les parties prenantes. D n'est pas une technique durable."
      },
      {
        "prompt": "Quels éléments font partie de la référence de base du périmètre en prédictif ?",
        "options": [
          "La WBS et son dictionnaire.",
          "Le registre des risques.",
          "Le plan de communication.",
          "L'énoncé du périmètre du projet.",
          "Le calendrier des ressources."
        ],
        "items": [],
        "correct": [
          "A",
          "D"
        ],
        "code": "R2",
        "explanation": "La référence de base du périmètre comprend l'énoncé du périmètre, la WBS et le dictionnaire de la WBS. Les autres éléments appartiennent à d'autres parties du plan."
      },
      {
        "prompt": "Un nouveau membre rejoint votre équipe agile en cours de projet. Quelle action favorise le mieux son intégration ?",
        "options": [
          "Organiser un binômage avec un membre expérimenté et lui présenter les accords d'équipe.",
          "Attendre qu'il pose des questions.",
          "L'affecter uniquement à des tâches administratives au début.",
          "Lui donner toute la documentation et le laisser lire seul."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P7",
        "explanation": "Le binômage et les accords d'équipe accélèrent le transfert de connaissances et l'intégration. D et B laissent la personne seule. C n'utilise pas ses compétences."
      },
      {
        "prompt": "Le comité de pilotage vous demande un rapport mensuel. Les membres n'ont que 5 minutes à y consacrer. Quel format est le plus adapté ?",
        "options": [
          "Un envoi de tous les comptes rendus de réunion.",
          "Une présentation orale de 2 heures.",
          "Un tableau de bord synthétique avec les indicateurs clés, les écarts et les décisions attendues.",
          "Un rapport détaillé de 30 pages."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R9",
        "explanation": "On adapte la communication au public : un tableau de bord synthétique pour des décideurs pressés. Les autres options ne respectent pas leur contrainte de temps."
      },
      {
        "prompt": "Dans un projet agile, le client demande pourquoi la fonctionnalité qu'il voulait n'est pas encore livrée. Que faites-vous ?",
        "options": [
          "Lui promettre qu'elle sera dans le prochain sprint.",
          "Lui expliquer que le backlog est confidentiel.",
          "Demander à l'équipe de l'ajouter en urgence.",
          "L'orienter vers le Product Owner et la transparence du backlog priorisé, et l'inviter aux revues de sprint."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P6",
        "explanation": "La transparence du backlog et les revues de sprint permettent au client de suivre la valeur. A promet à la place du PO. C casse le sprint. B va contre la transparence agile."
      },
      {
        "prompt": "Votre projet a un budget à l'achèvement (BAC) de 500 000 € et un CPI de 0,8. Si la performance actuelle continue, quelle est l'estimation à l'achèvement (EAC) ?",
        "options": [
          "625 000 €",
          "600 000 €",
          "400 000 €",
          "500 000 €"
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R6",
        "explanation": "EAC = BAC / CPI = 500 000 / 0,8 = 625 000 €. B est une erreur fréquente (500 000 × 1,2)."
      },
      {
        "prompt": "Pendant la clôture du projet, le client refuse de signer l'acceptation finale d'un livrable pourtant conforme aux critères d'acceptation. Que faites-vous ?",
        "options": [
          "Considérer le livrable comme accepté et fermer le projet.",
          "Refaire le livrable.",
          "Revoir avec le client les critères d'acceptation convenus, comprendre ses réserves et documenter le résultat.",
          "Menacer d'appliquer des pénalités."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R10",
        "explanation": "On revient aux critères convenus et on cherche à comprendre les réserves, en documentant. A ferme sans acceptation formelle. D est agressif. B refait sans raison."
      },
      {
        "prompt": "Deux membres de l'équipe ne se parlent plus depuis une dispute sur la répartition des tâches. Le travail commence à en souffrir. Ils vous demandent chacun de « prendre parti ». Que faites-vous ?",
        "options": [
          "Les réunir pour clarifier les faits, rappeler l'objectif commun et rechercher ensemble une répartition acceptable.",
          "Donner raison au plus expérimenté.",
          "Séparer leurs tâches pour qu'ils n'aient plus à travailler ensemble.",
          "Attendre que la tension retombe."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P2",
        "explanation": "La résolution de problème (collaboration) traite la cause et préserve la relation. B prend parti sans analyse. C évite le conflit sans le régler. D laisse le problème s'aggraver."
      },
      {
        "prompt": "Le registre des risques de votre projet n'a pas été mis à jour depuis le lancement, il y a six mois. Que faites-vous ?",
        "options": [
          "Le confier au PMO.",
          "Organiser une revue des risques avec l'équipe et les parties prenantes clés, et mettre en place une revue régulière.",
          "Rien, les risques ont été identifiés au début.",
          "Supprimer les risques anciens."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N5",
        "explanation": "La gestion des risques est continue. On fait une revue et on installe un rythme. C est le piège classique. A délègue sa responsabilité. D supprime sans analyse."
      },
      {
        "prompt": "Votre équipe doit choisir une solution technique. Les avis sont partagés et la décision est difficile à revenir en arrière. Quelle méthode de décision est la plus adaptée ?",
        "options": [
          "Le chef de projet décide seul.",
          "Laisser le membre le plus ancien décider.",
          "Un vote rapide à main levée.",
          "Une décision par consensus, avec analyse des options et critères partagés."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P1",
        "explanation": "Une décision importante et difficile à inverser mérite un consensus basé sur des critères partagés. C convient aux décisions mineures et réversibles. A et B excluent l'équipe."
      },
      {
        "prompt": "Un fournisseur livre un composant non conforme aux spécifications du contrat. Que faites-vous en premier ?",
        "options": [
          "Corriger le composant en interne sans prévenir le fournisseur.",
          "Documenter la non-conformité et appliquer les clauses prévues au contrat (notification, correction).",
          "Changer de fournisseur.",
          "Refuser le paiement total immédiatement."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R5",
        "explanation": "On documente et on suit le contrat. D et C sont des mesures excessives avant d'appliquer les clauses. A cache le problème et fait payer l'organisation."
      },
      {
        "prompt": "Associez chaque outil à son usage principal.",
        "options": [
          "Identifier les causes racines d'un problème.",
          "Repérer les quelques causes qui génèrent la majorité des défauts.",
          "Vérifier si un processus reste stable dans le temps.",
          "Visualiser la répartition d'une variable."
        ],
        "items": [
          "Diagramme d'Ishikawa",
          "Diagramme de Pareto",
          "Carte de contrôle",
          "Histogramme"
        ],
        "correct": [
          "A",
          "B",
          "C",
          "D"
        ],
        "code": "R7",
        "explanation": "Ishikawa (arête de poisson) cherche les causes. Pareto applique la règle des 80/20. La carte de contrôle surveille la stabilité d'un processus. L'histogramme montre une distribution."
      },
      {
        "prompt": "Pendant l'exécution, vous découvrez qu'une exigence importante a été oubliée lors du recueil. Le projet est prédictif. Que faites-vous ?",
        "options": [
          "L'ajouter discrètement au périmètre.",
          "L'ignorer, le périmètre est figé.",
          "Reporter l'exigence à un futur projet sans en parler.",
          "Analyser l'impact et soumettre une demande de changement."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R2",
        "explanation": "En prédictif, un ajout au périmètre passe par une demande de changement après analyse d'impact. A crée une dérive. B ignore un vrai besoin. C manque de transparence."
      },
      {
        "prompt": "Votre projet se termine. Quelle activité ne doit pas être oubliée lors de la clôture ?",
        "options": [
          "Supprimer la documentation.",
          "Augmenter le budget.",
          "Commencer un nouveau projet avec la même équipe.",
          "Capturer les leçons apprises et les archiver dans les actifs organisationnels."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R10",
        "explanation": "Les leçons apprises enrichissent les actifs de l'organisation. Elles se capturent pendant tout le projet et s'archivent à la clôture. Les autres options ne relèvent pas de la clôture."
      },
      {
        "prompt": "Le PMO impose un modèle de rapport qui ne convient pas à votre projet agile. Que faites-vous ?",
        "options": [
          "Remplir le modèle avec des données approximatives.",
          "L'ignorer.",
          "Discuter avec le PMO pour adapter le reporting tout en répondant à ses besoins d'information.",
          "Abandonner l'approche agile."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N1",
        "explanation": "On collabore avec la gouvernance pour adapter le reporting sans ignorer ses besoins. B et A manquent de transparence. D sacrifie l'approche du projet."
      },
      {
        "prompt": "Votre équipe est en phase de « tempête » (storming) selon le modèle de Tuckman. Quelle attitude est la plus adaptée ?",
        "options": [
          "Imposer des règles strictes sans discussion.",
          "Remplacer les membres en conflit.",
          "Laisser l'équipe se débrouiller.",
          "Faciliter le dialogue, clarifier les rôles et aider à construire des accords de fonctionnement."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P3",
        "explanation": "En phase de tempête, le leader facilite, clarifie et aide à construire des accords. C abandonne l'équipe. B et A ne traitent pas la dynamique."
      },
      {
        "prompt": "Une partie prenante externe (association de riverains) s'inquiète du bruit du chantier. Elle n'a pas d'autorité sur le projet. Que faites-vous ?",
        "options": [
          "Arrêter le chantier.",
          "L'inclure dans l'analyse des parties prenantes, la tenir informée et prendre en compte ses préoccupations dans la mesure du possible.",
          "L'ignorer, elle n'a aucune autorité.",
          "Lui demander de contacter le sponsor."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P4",
        "explanation": "Toute personne affectée par le projet est une partie prenante, même sans autorité. On l'identifie, on l'informe et on tient compte de ses préoccupations. C et D l'excluent. A est disproportionné."
      },
      {
        "prompt": "Le marché visé par votre produit s'effondre à mi-projet. Le business case n'est plus valable. Que faites-vous ?",
        "options": [
          "Informer le sponsor avec une analyse de la situation et des options, y compris l'arrêt du projet.",
          "Terminer le projet comme prévu.",
          "Accélérer pour finir avant que la situation empire.",
          "Ne rien dire pour ne pas démotiver l'équipe."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N8",
        "explanation": "Quand l'environnement change, on informe le sponsor avec des faits et des options. B et C continuent sans valeur. D manque de transparence."
      },
      {
        "prompt": "Votre équipe agile a terminé un sprint. Le Product Owner refuse une histoire utilisateur car elle ne remplit pas un critère d'acceptation. Que devient cette histoire ?",
        "options": [
          "Elle est supprimée.",
          "Elle retourne dans le backlog produit pour être repriorisée.",
          "Elle est automatiquement ajoutée au sprint suivant.",
          "Elle est livrée quand même."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R3",
        "explanation": "Une histoire non terminée retourne dans le backlog et le PO décide de sa priorité. D ne respecte pas la définition de « Terminé ». C retire la décision au PO. A perd le travail effectué."
      },
      {
        "prompt": "Un expert technique externe impose ses choix à l'équipe et crée des tensions. Que faites-vous ?",
        "options": [
          "Laisser faire, il est l'expert.",
          "Rappeler le rôle de chacun et organiser les décisions techniques avec l'équipe, en valorisant son expertise.",
          "Éviter toute réunion avec lui.",
          "Le remplacer."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P3",
        "explanation": "Le leader clarifie les rôles et crée un cadre où l'équipe décide, en utilisant l'expertise disponible. A laisse les tensions grandir. D et C évitent le problème."
      },
      {
        "prompt": "Un risque positif (opportunité) apparaît : un fournisseur propose une technologie qui réduirait les coûts de 15 %. Quelle stratégie vise à faire en sorte que l'opportunité se réalise à coup sûr ?",
        "options": [
          "Exploiter.",
          "Améliorer.",
          "Accepter.",
          "Partager."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N5",
        "explanation": "Exploiter vise à faire en sorte que l'opportunité se réalise. Améliorer augmente sa probabilité ou son impact. Partager la confie à un tiers. Accepter ne fait rien de particulier."
      },
      {
        "prompt": "Quels éléments aident à communiquer l'état d'un projet agile ?",
        "options": [
          "Le registre des achats.",
          "Le diagramme de Gantt détaillé de toutes les tâches.",
          "Le burndown chart.",
          "Les feuilles de temps individuelles.",
          "Le tableau des tâches visible par tous."
        ],
        "items": [],
        "correct": [
          "C",
          "E"
        ],
        "code": "R9",
        "explanation": "Les radiateurs d'information (burndown, tableau des tâches) rendent l'avancement visible. B n'est pas adapté à l'agile. D et A ne communiquent pas l'état du projet."
      },
      {
        "prompt": "Votre organisation s'engage à réduire son empreinte carbone. Votre projet prévoit de nombreux déplacements en avion pour l'équipe. Que faites-vous ?",
        "options": [
          "Évaluer avec le sponsor des alternatives (réunions à distance, regroupement des déplacements) et intégrer cet objectif au plan.",
          "Rien, ce n'est pas dans le périmètre.",
          "Compenser les émissions sans en parler.",
          "Supprimer tous les déplacements sans analyse."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N8",
        "explanation": "La durabilité fait partie des attentes du PMI. On propose des alternatives avec le sponsor et on les intègre au plan. B ignore un engagement de l'organisation. D agit sans analyse. C manque de transparence."
      },
      {
        "prompt": "Le service juridique et le service marketing ont des attentes contradictoires sur le contenu d'une campagne produite par votre projet. Que faites-vous ?",
        "options": [
          "Suivre le juridique sans en parler au marketing.",
          "Demander au sponsor de choisir sans analyse.",
          "Suivre le marketing, il est le client interne.",
          "Réunir les deux services pour identifier les contraintes de chacun et trouver une solution acceptable, en documentant la décision."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P5",
        "explanation": "Aligner les attentes, c'est réunir les parties, rendre visibles les contraintes et décider de façon documentée. C et A ignorent une partie prenante. B renvoie la décision sans analyse."
      },
      {
        "prompt": "Vous reprenez un projet en cours. Le chef de projet précédent est parti sans laisser de passation. Que faites-vous en premier ?",
        "options": [
          "Recommencer la planification depuis le début.",
          "Demander au sponsor de prolonger le délai.",
          "Consulter les documents du projet (charte, plan, registres) et rencontrer l'équipe et les parties prenantes clés.",
          "Continuer sans rien changer."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R1",
        "explanation": "On commence par consulter les documents et rencontrer les personnes avant de changer quoi que ce soit. A gaspille le travail fait. B et D agissent sans comprendre la situation."
      },
      {
        "prompt": "L'analyse quantitative des risques montre une valeur monétaire attendue (EMV) de −40 000 € pour un risque A et de +15 000 € pour une opportunité B. Quelle est l'EMV combinée ?",
        "options": [
          "−25 000 €",
          "+55 000 €",
          "+25 000 €",
          "−55 000 €"
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N5",
        "explanation": "L'EMV combinée additionne les valeurs : −40 000 + 15 000 = −25 000 €. Les opportunités ont une EMV positive, les menaces une EMV négative."
      },
      {
        "prompt": "Dans un projet agile, le Product Owner veut changer l'objectif du sprint en plein milieu du sprint. Que faites-vous ?",
        "options": [
          "Refuser toute discussion.",
          "Discuter avec le PO et l'équipe de l'impact. Si l'objectif devient obsolète, le PO peut annuler le sprint ; sinon la nouvelle demande va dans le backlog.",
          "Accepter, le PO a toujours raison.",
          "Demander à l'équipe de travailler les deux objectifs en parallèle."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R3",
        "explanation": "Seul le PO peut annuler un sprint si l'objectif devient obsolète. Sinon, la nouvelle demande va dans le backlog. C et D cassent l'engagement du sprint. A refuse le dialogue."
      },
      {
        "prompt": "Votre projet doit choisir entre acheter un logiciel du marché et le développer en interne. Quel outil vous aide à décider ?",
        "options": [
          "Une analyse « faire ou acheter » (make or buy), avec les coûts, les risques et les délais.",
          "Un histogramme des ressources.",
          "Une matrice RACI.",
          "Un diagramme de Gantt."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R5",
        "explanation": "L'analyse « faire ou acheter » compare coûts, risques, délais et capacités internes. Les autres outils ne répondent pas à cette décision."
      },
      {
        "prompt": "Votre équipe a besoin d'une compétence en sécurité informatique qu'aucun membre ne possède. Le projet dure encore 8 mois. Quelle option est la plus pertinente en premier ?",
        "options": [
          "Évaluer les options (formation, ressource interne, prestataire) selon le besoin, la durée et le budget.",
          "Recruter immédiatement un CDI.",
          "Ignorer la sécurité.",
          "Laisser l'équipe apprendre seule sur le tas."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R4",
        "explanation": "On choisit la solution adaptée au besoin réel, à la durée et au budget. D est risqué pour un sujet critique. C ignore une exigence. B décide sans analyse."
      },
      {
        "prompt": "Votre réserve de contingence est de 50 000 €. Un risque identifié se réalise et coûte 20 000 €. Comment le financez-vous ?",
        "options": [
          "Avec la réserve de management, sans autorisation.",
          "Avec la réserve de contingence, prévue pour les risques identifiés.",
          "En demandant un nouveau budget au sponsor.",
          "En réduisant la qualité."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R6",
        "explanation": "La réserve de contingence couvre les risques identifiés (les « inconnus connus »). La réserve de management couvre les risques non identifiés et demande une autorisation. C n'est pas nécessaire. D n'est jamais la bonne réponse."
      },
      {
        "prompt": "Une équipe agile auto-organisée…",
        "options": [
          "s'engage collectivement sur l'objectif du sprint.",
          "ne communique qu'avec le Scrum Master.",
          "attend que le chef de projet assigne chaque tâche.",
          "ne participe pas aux estimations.",
          "décide elle-même comment réaliser le travail du sprint."
        ],
        "items": [],
        "correct": [
          "A",
          "E"
        ],
        "code": "P3",
        "explanation": "Une équipe auto-organisée décide comment réaliser le travail et s'engage collectivement sur l'objectif. C, B et D décrivent une équipe dirigée et passive."
      },
      {
        "prompt": "Le sponsor annonce que la date de mise en service doit être avancée de deux mois. Que faites-vous en premier ?",
        "options": [
          "Analyser l'impact sur le périmètre, les coûts, les risques et la qualité, puis présenter les options au sponsor.",
          "Refuser, le plan est approuvé.",
          "Accepter et demander à l'équipe de travailler plus.",
          "Réduire le périmètre de moitié."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R8",
        "explanation": "On analyse l'impact sur toutes les contraintes, puis on présente des options. C n'est pas analysé. B est rigide. D décide sans les parties prenantes."
      },
      {
        "prompt": "Un client important vous appelle directement pour demander une modification. Il contourne le Product Owner. Que faites-vous ?",
        "options": [
          "Refuser de lui parler.",
          "Remercier le client, l'orienter vers le Product Owner et vous assurer que le PO est informé.",
          "Ajouter la modification au sprint en cours.",
          "Accepter la modification, c'est un client important."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P6",
        "explanation": "On respecte le rôle du PO tout en gardant une bonne relation avec le client. D et C contournent le PO. A nuit à la relation."
      },
      {
        "prompt": "Quelle est la meilleure façon de s'assurer qu'une équipe partage la même compréhension de « livrable terminé » ?",
        "options": [
          "Définir collectivement une définition de « Terminé » claire et visible.",
          "Réaliser un audit final.",
          "Demander au sponsor de valider chaque tâche.",
          "Laisser chacun juger."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R7",
        "explanation": "La définition de « Terminé » partagée crée une compréhension commune de la qualité attendue. Les autres options sont tardives ou individuelles."
      },
      {
        "prompt": "Un problème technique bloque l'équipe depuis deux jours. Il dépasse les compétences de l'équipe et votre autorité. Que faites-vous ?",
        "options": [
          "Inscrire le problème au registre, mobiliser les experts disponibles et escalader selon les seuils prévus.",
          "Contourner le problème sans le documenter.",
          "Attendre que l'équipe trouve une solution.",
          "Arrêter le projet."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N4",
        "explanation": "Un problème qui dépasse l'équipe et votre autorité se documente, mobilise les experts, puis s'escalade selon les seuils. C laisse l'équipe bloquée. D est excessif. B cache le problème."
      },
      {
        "prompt": "Votre organisation passe d'une gestion de projet purement prédictive à une approche hybride. Plusieurs chefs de projet seniors sont réticents. Quel est votre rôle en tant que chef de projet pilote ?",
        "options": [
          "Partager les résultats concrets de votre projet, les accompagner et recueillir leurs préoccupations.",
          "Les ignorer.",
          "Revenir au prédictif.",
          "Demander à la direction d'imposer le changement."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N7",
        "explanation": "Pour accompagner un changement, on montre des résultats concrets, on accompagne et on écoute. B et D créent de la résistance. C abandonne le changement."
      },
      {
        "prompt": "Lors de la planification, vous découvrez que deux activités du chemin critique peuvent être réalisées en parallèle. Quel est le principal risque de cette technique ?",
        "options": [
          "Des reprises de travail si la première activité change.",
          "La perte de la référence de base.",
          "La réduction du périmètre.",
          "L'augmentation du coût des ressources."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R8",
        "explanation": "L'exécution accélérée fait chevaucher des activités : si la première change, la seconde doit être refaite. D correspond à la compression par ajout de ressources (crashing)."
      },
      {
        "prompt": "Un membre de l'équipe vous signale qu'un collègue falsifie des résultats de tests pour respecter les délais. Que faites-vous ?",
        "options": [
          "Annoncer la situation à toute l'équipe.",
          "Licencier immédiatement la personne.",
          "Ignorer, les délais sont prioritaires.",
          "Vérifier les faits, traiter la situation avec la personne concernée et selon les politiques de l'organisation."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N2",
        "explanation": "La falsification est un manquement éthique grave. On vérifie les faits et on agit selon les politiques. C tolère une faute. A humilie sans vérifier. B sanctionne sans vérifier."
      },
      {
        "prompt": "Associez chaque type de contrat à son niveau de risque pour l'acheteur.",
        "options": [
          "Risque le plus faible pour l'acheteur, coût connu dès le départ.",
          "Risque le plus élevé pour l'acheteur, coûts réels remboursés.",
          "Risque intermédiaire, adapté aux besoins mal définis ou de courte durée."
        ],
        "items": [
          "Prix forfaitaire ferme (FFP)",
          "Coûts remboursables plus honoraires fixes (CPFF)",
          "Temps et matériel (T&M)"
        ],
        "correct": [
          "A",
          "B",
          "C"
        ],
        "code": "R5",
        "explanation": "Au prix forfaitaire ferme, le fournisseur porte le risque de coût. En coûts remboursables, l'acheteur paie les coûts réels et porte le risque. Le temps et matériel est intermédiaire et adapté aux besoins flous ou courts."
      },
      {
        "prompt": "Votre équipe a atteint de bons résultats. Quelle reconnaissance est la plus efficace selon le PMI ?",
        "options": [
          "Un classement public des meilleurs.",
          "Une reconnaissance adaptée à ce qui motive chacun, donnée rapidement et de façon sincère.",
          "Une prime identique pour tous, décidée sans échange.",
          "Aucune, c'est leur travail."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P3",
        "explanation": "La reconnaissance est efficace si elle est personnalisée, rapide et sincère. C ignore ce qui motive chacun. D démotive. A crée de la compétition."
      },
      {
        "prompt": "Le comité de contrôle des changements (CCB) a refusé une demande de changement. Le demandeur insiste auprès de vous. Que faites-vous ?",
        "options": [
          "Expliquer la décision et la raison, et l'informer qu'il peut soumettre une nouvelle demande avec de nouveaux éléments.",
          "Mettre en œuvre le changement quand même.",
          "Ignorer le demandeur.",
          "Escalader au directeur général."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N3",
        "explanation": "La décision du CCB s'applique. On explique et on indique la voie possible (nouvelle demande avec de nouveaux éléments). B contourne la gouvernance. D escalade sans raison. C nuit à la relation."
      },
      {
        "prompt": "Quel est l'objectif principal d'une revue de sprint ?",
        "options": [
          "Évaluer la performance individuelle.",
          "Inspecter l'incrément avec les parties prenantes et adapter le backlog.",
          "Planifier le prochain sprint en détail.",
          "Améliorer la façon de travailler de l'équipe."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R3",
        "explanation": "La revue de sprint inspecte l'incrément avec les parties prenantes et adapte le backlog. D décrit la rétrospective. C décrit la planification du sprint."
      },
      {
        "prompt": "Votre projet doit livrer un service dans plusieurs pays. Une crise politique dans l'un d'eux rend la livraison incertaine. Que faites-vous ?",
        "options": [
          "Continuer comme prévu.",
          "Annuler le projet dans tous les pays.",
          "Évaluer l'impact, mettre à jour le registre des risques et préparer des options avec le sponsor.",
          "Attendre la fin de la crise."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N8",
        "explanation": "Un changement externe se traite par l'analyse, la mise à jour des risques et des options avec le sponsor. A et D sont passifs. B est disproportionné."
      },
      {
        "prompt": "Le directeur financier exige un rapport de coûts hebdomadaire. Le reste du comité préfère un rapport mensuel. Que faites-vous ?",
        "options": [
          "Supprimer les rapports.",
          "Envoyer un rapport hebdomadaire à tout le monde.",
          "Ignorer la demande du directeur financier.",
          "Adapter le plan de communication : un point hebdomadaire ciblé pour le directeur financier, un rapport mensuel pour le comité."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P8",
        "explanation": "Le plan de communication s'adapte aux besoins de chaque partie prenante. B surcharge les autres. C ignore un besoin légitime. A supprime l'information."
      },
      {
        "prompt": "Votre projet atteint sa fin. Le produit doit être exploité par une autre équipe. Que faites-vous pour assurer la continuité ?",
        "options": [
          "Garder l'équipe projet pour l'exploitation sans en parler.",
          "Remettre les livrables sans explication.",
          "Fermer le projet immédiatement.",
          "Planifier une transition avec formation, documentation et période d'accompagnement de l'équipe d'exploitation."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P7",
        "explanation": "Le transfert vers l'exploitation se planifie : formation, documentation, accompagnement. B et C abandonnent l'équipe d'exploitation. A manque de transparence."
      },
      {
        "prompt": "La valeur acquise (EV) est de 300 000 €, la valeur planifiée (PV) de 350 000 €. Que vaut le SPI ?",
        "options": [
          "−50 000 €",
          "1,17",
          "0,95",
          "0,86"
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R6",
        "explanation": "SPI = EV / PV = 300 000 / 350 000 ≈ 0,86. Le projet est en retard. B inverse la formule. A est l'écart de délais (SV), pas l'indice."
      },
      {
        "prompt": "Votre équipe applique les « 5 pourquoi ». À quoi sert cette technique ?",
        "options": [
          "Remonter à la cause racine d'un problème.",
          "Estimer les durées.",
          "Prioriser le backlog.",
          "Évaluer la satisfaction client."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N6",
        "explanation": "Les 5 pourquoi remontent la chaîne des causes jusqu'à la cause racine. C'est un outil d'amélioration continue et de résolution de problèmes."
      },
      {
        "prompt": "Le sponsor veut ajouter une fonctionnalité qui augmenterait le risque de non-conformité réglementaire. Que faites-vous ?",
        "options": [
          "L'ajouter discrètement après la validation.",
          "Refuser sans explication.",
          "L'ajouter, le sponsor décide.",
          "Expliquer le risque avec les experts conformité, proposer des alternatives et documenter la décision."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N2",
        "explanation": "Le risque de non-conformité doit être rendu visible avec les experts, avec des alternatives et une décision documentée. C ignore le risque. B refuse sans dialogue. A est contraire à l'éthique."
      },
      {
        "prompt": "Dans un projet hybride, la phase de conception est prédictive et la phase de développement itérative. Comment gérer les changements dans la phase de développement ?",
        "options": [
          "Par le backlog et le Product Owner, en respectant les décisions de gouvernance qui touchent la référence de base globale.",
          "Les accepter tous sans analyse.",
          "Comme en prédictif, via le CCB pour chaque changement.",
          "Les interdire."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N3",
        "explanation": "En hybride, la partie itérative gère ses changements par le backlog, tandis que les changements qui touchent la référence de base globale suivent la gouvernance. C alourdit inutilement l'agile. D et B sont extrêmes."
      },
      {
        "prompt": "Vous constatez que les réunions d'équipe durent trop longtemps et deviennent improductives. Que faites-vous ?",
        "options": [
          "Définir avec l'équipe des règles de réunion (ordre du jour, durée, rôles) et les appliquer.",
          "Les supprimer.",
          "Ne plus y participer.",
          "Les rendre facultatives."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P3",
        "explanation": "Le leader facilite des accords d'équipe sur les réunions. B et D suppriment un outil de coordination. C abandonne son rôle."
      },
      {
        "prompt": "Quels sont des signes d'une bonne gouvernance de projet ?",
        "options": [
          "Des rôles et des seuils de décision clairs.",
          "Des décisions prises sans trace écrite.",
          "L'absence de reporting.",
          "Des points de contrôle définis avec le sponsor et le comité.",
          "Un chef de projet qui décide de tout seul."
        ],
        "items": [],
        "correct": [
          "A",
          "D"
        ],
        "code": "N1",
        "explanation": "Une bonne gouvernance repose sur des rôles, des seuils de décision et des points de contrôle clairs. B, E et C sont des signes de gouvernance faible."
      },
      {
        "prompt": "Vous préparez un projet de migration de données. Quelle action réduit le plus le risque de perte de données ?",
        "options": [
          "Planifier des tests de migration, une sauvegarde et un plan de retour arrière.",
          "Confier la migration à un stagiaire.",
          "Reporter la migration indéfiniment.",
          "Migrer tout en une fois le vendredi soir."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N5",
        "explanation": "Tests, sauvegarde et plan de retour arrière sont des réponses classiques pour réduire un risque majeur. D concentre le risque. B confie une tâche critique sans compétence. C évite sans raison."
      },
      {
        "prompt": "Un client vous demande de fournir des informations sur un concurrent qui est aussi votre client. Que faites-vous ?",
        "options": [
          "Les fournir, c'est un client fidèle.",
          "Demander au concurrent la permission en lui expliquant pourquoi.",
          "Fournir seulement les informations générales.",
          "Refuser poliment, car ces informations sont confidentielles."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N2",
        "explanation": "La confidentialité des informations d'un client est une obligation éthique. A et C la violent. B est inapproprié."
      },
      {
        "prompt": "Le burndown de votre sprint de 10 jours montre : jour 0 = 60 points restants, jour 5 = 55 points, jour 8 = 40 points. La ligne idéale prévoit 6 points en moins par jour. Quelle lecture est la plus juste ?",
        "options": [
          "Il faut allonger le sprint de 3 jours.",
          "L'équipe a pris du retard. Il faut en parler en mêlée quotidienne pour identifier les obstacles et, si besoin, renégocier le contenu avec le PO.",
          "Le burndown est faux, il faut le refaire.",
          "Le sprint est en avance."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R9",
        "explanation": "Au jour 8, la ligne idéale serait à 60 − 48 = 12 points, il en reste 40 : l'équipe est en retard. On en parle en mêlée et, si besoin, avec le PO. A change la durée d'un sprint, ce qui va contre le principe de durée fixe.",
        "chart": "1-91"
      },
      {
        "prompt": "Vous animez un atelier pour définir la vision d'un nouveau produit. Quel outil aide le plus à aligner l'équipe et les parties prenantes ?",
        "options": [
          "Un énoncé de vision ou un « product vision board » construit ensemble.",
          "Un diagramme de Gantt.",
          "Une matrice RACI.",
          "Un registre des problèmes."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P1",
        "explanation": "Une vision produit construite ensemble aligne l'équipe et les parties prenantes. Les autres outils servent à d'autres usages."
      },
      {
        "prompt": "Une partie prenante demande à recevoir toutes les informations techniques détaillées du projet. Elle n'en a pas besoin pour son rôle. Que faites-vous ?",
        "options": [
          "Comprendre son besoin réel d'information et l'adapter dans le plan de communication.",
          "Lui donner accès à tous les outils de l'équipe.",
          "Lui envoyer tout.",
          "Refuser sans explication."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P8",
        "explanation": "On adapte l'information au besoin réel de chaque partie prenante. C surcharge. D manque d'écoute. B expose des informations inutiles."
      },
      {
        "prompt": "Vous avez identifié un risque de pénurie d'un composant électronique. Vous décidez de commander le stock nécessaire dès maintenant. Quelle stratégie appliquez-vous ?",
        "options": [
          "Éviter.",
          "Atténuer.",
          "Transférer.",
          "Accepter."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N5",
        "explanation": "Commander tôt réduit la probabilité de pénurie : c'est atténuer. Éviter supprimerait la cause (par exemple changer de composant). Transférer passerait le risque à un tiers."
      },
      {
        "prompt": "Votre équipe développe un produit numérique. Quelle pratique permet de valider rapidement la valeur auprès des utilisateurs ?",
        "options": [
          "Livrer tout le produit à la fin.",
          "Faire un cahier des charges de 200 pages.",
          "Attendre la validation de tous les services.",
          "Livrer un produit minimum viable (MVP) et recueillir les retours."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R3",
        "explanation": "Le MVP permet d'apprendre vite avec un minimum d'effort. A, B et C retardent l'apprentissage et la valeur."
      },
      {
        "prompt": "Un membre de l'équipe vient d'une culture où l'on ne contredit pas un supérieur. Il ne signale jamais les problèmes. Que faites-vous ?",
        "options": [
          "Créer un climat de sécurité psychologique et des canaux pour remonter les problèmes sans crainte.",
          "Le considérer comme peu engagé.",
          "Lui reprocher en réunion.",
          "Le remplacer."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P3",
        "explanation": "Le leader crée la sécurité psychologique et adapte sa façon de faire à la diversité culturelle. B, D et C jugent ou sanctionnent sans comprendre."
      },
      {
        "prompt": "Le projet a un BAC de 800 000 €, une EV de 400 000 € et un AC de 500 000 €. On suppose que le reste du travail sera réalisé au taux budgété. Quelle est l'EAC ?",
        "options": [
          "800 000 €",
          "1 000 000 €",
          "1 200 000 €",
          "900 000 €"
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R6",
        "explanation": "EAC = AC + (BAC − EV) = 500 000 + (800 000 − 400 000) = 900 000 €. Cette formule s'applique quand le reste du travail suit le taux budgété. B correspond à BAC / CPI."
      },
      {
        "prompt": "Quelles actions favorisent l'engagement des parties prenantes dans un projet agile ?",
        "options": [
          "Rendre le backlog et la feuille de route visibles.",
          "Leur envoyer uniquement le rapport final.",
          "Limiter leur accès à l'équipe.",
          "Les inviter aux revues de sprint.",
          "Ne les consulter qu'en cas de problème."
        ],
        "items": [],
        "correct": [
          "A",
          "D"
        ],
        "code": "P4",
        "explanation": "Les revues de sprint et la transparence du backlog impliquent les parties prenantes. B, C et E les tiennent à distance."
      },
      {
        "prompt": "Vous découvrez qu'un livrable déjà accepté par le client contient un défaut. Le client ne l'a pas remarqué. Que faites-vous ?",
        "options": [
          "Corriger discrètement lors d'une prochaine livraison.",
          "Informer le client, analyser l'impact et proposer une correction.",
          "Attendre que le client le découvre.",
          "Ne rien dire."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R7",
        "explanation": "La transparence est une valeur clé. On informe le client et on propose une correction. D, A et C cachent un défaut."
      },
      {
        "prompt": "Votre organisation a une culture très hiérarchique. Vous voulez introduire des pratiques agiles. Quel est le meilleur point de départ ?",
        "options": [
          "Commencer par un projet pilote, mesurer les résultats et adapter progressivement.",
          "Ignorer la culture existante.",
          "Imposer Scrum à toutes les équipes.",
          "Attendre un changement de direction."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N7",
        "explanation": "Un projet pilote permet de démontrer la valeur et d'adapter le changement à la culture. C provoque de la résistance. B et D ignorent ou repoussent le sujet."
      },
      {
        "prompt": "Quel document définit qui est responsable, qui approuve, qui est consulté et qui est informé pour chaque livrable ?",
        "options": [
          "Le dictionnaire de la WBS.",
          "La charte.",
          "Le registre des risques.",
          "La matrice RACI."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R4",
        "explanation": "La matrice RACI clarifie les rôles par livrable : Responsable, Approbateur, Consulté, Informé."
      },
      {
        "prompt": "En cours de projet, de nouveaux membres rejoignent l'équipe et ne connaissent pas les objectifs. Plusieurs décisions vont dans des directions différentes. Que faites-vous ?",
        "options": [
          "Leur envoyer la charte.",
          "Prendre toutes les décisions vous-même.",
          "Réunir l'équipe pour revenir sur la vision, les objectifs et les priorités, et vérifier que chacun les comprend.",
          "Attendre la prochaine phase."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P1",
        "explanation": "On réaligne l'équipe sur la vision par un échange, pas seulement par un document. A est insuffisant. B retire l'autonomie de l'équipe. D laisse les incohérences s'installer."
      },
      {
        "prompt": "Vous devez présenter l'avancement à un comité de direction qui ne connaît pas l'agile. Quel indicateur est le plus parlant ?",
        "options": [
          "La vélocité brute en points.",
          "Le nombre de réunions.",
          "Le nombre de commits.",
          "La valeur livrée et l'avancement par rapport à la feuille de route et aux objectifs métiers."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R9",
        "explanation": "Un comité métier comprend la valeur et l'avancement vers les objectifs. La vélocité brute n'a de sens que pour l'équipe."
      },
      {
        "prompt": "Votre projet a des retards répétés sur les livraisons d'un service interne. Les échanges avec ce service sont tendus. Que faites-vous ?",
        "options": [
          "Rencontrer le responsable du service pour comprendre ses contraintes et convenir d'engagements réalistes.",
          "Escalader au directeur général.",
          "Contourner ce service.",
          "Accepter les retards."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P5",
        "explanation": "On traite le problème avec la personne concernée, au plus bas niveau. B escalade trop tôt. C contourne. D subit."
      },
      {
        "prompt": "Associez chaque élément à la réserve qui le couvre.",
        "options": [
          "Réserve de contingence (dans la référence de base des coûts).",
          "Réserve de management (hors référence de base, contrôlée par la direction)."
        ],
        "items": [
          "Un risque identifié et analysé.",
          "Un événement imprévu non identifié."
        ],
        "correct": [
          "A",
          "B"
        ],
        "code": "R6",
        "explanation": "La contingence couvre les risques identifiés et fait partie de la référence de base des coûts. La réserve de management couvre l'imprévu non identifié."
      },
      {
        "prompt": "Le PMO demande à tous les projets d'utiliser un indicateur de satisfaction client. Votre projet n'a pas de client externe. Que faites-vous ?",
        "options": [
          "Ignorer la demande.",
          "Inventer des chiffres.",
          "Échanger avec le PMO pour définir l'indicateur adapté (satisfaction des utilisateurs internes, par exemple).",
          "Demander une exemption sans discuter."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N1",
        "explanation": "On collabore avec le PMO pour adapter l'indicateur au contexte. A ignore la gouvernance. B est malhonnête. D refuse le dialogue."
      },
      {
        "prompt": "Un développeur propose une amélioration technique qui n'était pas demandée et qui retarderait la livraison. Que faites-vous ?",
        "options": [
          "L'accepter, c'est une amélioration.",
          "Remercier le développeur et soumettre l'idée au Product Owner pour qu'il en évalue la valeur.",
          "Refuser toute amélioration.",
          "La réaliser en dehors des heures."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R2",
        "explanation": "Toute nouvelle idée passe par le PO, qui évalue sa valeur. A ajoute du travail non priorisé (« gold plating »). C décourage l'initiative. D n'est pas une solution durable."
      },
      {
        "prompt": "Le sponsor quitte l'entreprise à mi-projet. Que faites-vous en premier ?",
        "options": [
          "Prendre le rôle du sponsor.",
          "Informer la gouvernance, faire identifier un nouveau sponsor et lui présenter le projet.",
          "Continuer comme si de rien n'était.",
          "Arrêter le projet."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N1",
        "explanation": "Sans sponsor, la gouvernance du projet est fragilisée. On en informe la gouvernance pour qu'un nouveau sponsor soit nommé. A dépasse votre rôle."
      },
      {
        "prompt": "Votre équipe fait face à un problème de qualité récurrent. Quelle démarche relève de l'amélioration continue ?",
        "options": [
          "Accepter le problème.",
          "Ajouter des contrôles à la fin uniquement.",
          "Changer d'équipe.",
          "Le cycle PDCA (planifier, faire, vérifier, agir)."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N6",
        "explanation": "Le PDCA est un cycle d'amélioration continue. B contrôle trop tard. C et A ne traitent pas la cause."
      },
      {
        "prompt": "Lors d'un atelier, un responsable métier coupe sans arrêt la parole aux autres et impose ses idées. Plusieurs participants se taisent. Que faites-vous ?",
        "options": [
          "Le laisser faire, il connaît le métier.",
          "Rappeler les règles de l'atelier, donner la parole à chacun (tour de table) et lui parler en privé après la séance.",
          "L'exclure de l'atelier.",
          "Annuler l'atelier."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P2",
        "explanation": "Le facilitateur protège le cadre de l'atelier et traite le comportement en privé. A laisse un participant dominer. C et D sont des réactions excessives."
      },
      {
        "prompt": "L'activité B dépend de la fin de l'activité A. B peut commencer 2 jours avant la fin de A. Comment s'appelle ce décalage ?",
        "options": [
          "Une avance (lead).",
          "Un retard (lag).",
          "Une contrainte obligatoire.",
          "Une marge libre."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R8",
        "explanation": "Une avance (lead) permet de commencer une activité avant la fin de la précédente. Un retard (lag) ajoute une attente."
      },
      {
        "prompt": "Quelles informations figurent dans une charte de projet ?",
        "options": [
          "Le code source du produit.",
          "Le nom du chef de projet et son niveau d'autorité.",
          "L'objectif et la justification du projet.",
          "La liste détaillée des tâches de chaque membre.",
          "Les feuilles de temps."
        ],
        "items": [],
        "correct": [
          "B",
          "C"
        ],
        "code": "R1",
        "explanation": "La charte contient l'objectif, la justification, les exigences de haut niveau et désigne le chef de projet avec son autorité. D, A et E relèvent de l'exécution."
      },
      {
        "prompt": "Votre équipe utilise un outil d'IA qui suggère des priorités dans le backlog. Le Product Owner veut suivre ces suggestions sans les examiner. Que conseillez-vous ?",
        "options": [
          "Interdire l'outil.",
          "Laisser l'équipe décider à la place du PO.",
          "Suivre l'IA sans vérification.",
          "Utiliser l'IA comme aide à la décision, mais garder la décision humaine et vérifier les suggestions avec les données métiers."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N2",
        "explanation": "L'IA est une aide, pas un décideur. Le PO garde la responsabilité et vérifie. C transfère la responsabilité à un outil. A rejette un outil utile. B retire le rôle du PO."
      },
      {
        "prompt": "Un membre de l'équipe vous dit qu'il est épuisé et que la charge de travail est intenable. Que faites-vous ?",
        "options": [
          "Lui proposer des heures supplémentaires payées.",
          "Le remplacer.",
          "Écouter, analyser sa charge et réajuster la répartition ou les priorités avec l'équipe.",
          "Lui dire de tenir jusqu'à la fin du projet."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P3",
        "explanation": "On écoute et on agit sur la charge. Le PMI attend un rythme soutenable. D et A ignorent le problème. B ne le traite pas."
      },
      {
        "prompt": "Pendant la clôture d'un contrat, quel élément doit être confirmé ?",
        "options": [
          "Que tous les livrables ont été acceptés et que les réclamations sont réglées.",
          "Que le fournisseur a été remplacé.",
          "Que le budget a augmenté.",
          "Que l'équipe a été dissoute."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R5",
        "explanation": "La clôture d'un contrat confirme l'acceptation des livrables et le règlement des réclamations, puis l'archivage. Les autres options ne relèvent pas de la clôture."
      },
      {
        "prompt": "Un changement de loi impose un nouveau format de facture électronique au 1er janvier. Votre projet développe le module de facturation. Que faites-vous ?",
        "options": [
          "Attendre une amende.",
          "Traiter l'exigence comme prioritaire, analyser l'impact et l'intégrer par le processus de changement.",
          "Arrêter le projet.",
          "Ignorer, la loi n'était pas prévue."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N8",
        "explanation": "Une exigence légale nouvelle devient prioritaire : on l'analyse et on l'intègre par le processus de changement. D et A exposent l'organisation. C est disproportionné."
      },
      {
        "prompt": "Votre sponsor demande un rapport qui cache un retard pour ne pas inquiéter la direction. Que faites-vous ?",
        "options": [
          "Refuser de cacher l'information, et proposer de présenter le retard avec ses causes et un plan d'action.",
          "Accepter.",
          "Ne rien envoyer.",
          "Démissionner."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P8",
        "explanation": "Le chef de projet doit être honnête et transparent. On présente le retard avec des faits et un plan. B est contraire à l'éthique. D et C ne règlent rien."
      },
      {
        "prompt": "Dans un projet agile, à quoi sert la « mêlée quotidienne » (daily scrum) ?",
        "options": [
          "Permettre à l'équipe de se synchroniser et d'identifier les obstacles.",
          "Résoudre tous les problèmes techniques en détail.",
          "Évaluer la performance de chacun.",
          "Faire un rapport au chef de projet."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P8",
        "explanation": "La mêlée quotidienne sert à l'équipe pour se synchroniser et repérer les obstacles. Ce n'est pas un rapport au chef."
      },
      {
        "prompt": "Votre projet de construction est en retard. Une activité du chemin critique peut être accélérée en ajoutant une équipe pour 15 000 €. Une autre peut l'être pour 8 000 €. Les deux donnent le même gain. Que choisissez-vous ?",
        "options": [
          "Les deux.",
          "Aucune.",
          "L'activité à 8 000 €.",
          "L'activité à 15 000 €."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R8",
        "explanation": "Pour un même gain de temps, on choisit l'option la moins chère : c'est le principe du crashing. A dépense inutilement."
      },
      {
        "prompt": "Votre organisation veut que tous les projets intègrent des critères de durabilité. Comment l'appliquer à votre projet ?",
        "options": [
          "L'ignorer si le budget est serré.",
          "Laisser chaque membre décider.",
          "Ajouter une phrase dans le rapport final.",
          "Définir des critères mesurables (énergie, déchets, impact social), les intégrer aux exigences et les suivre."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N8",
        "explanation": "La durabilité devient concrète quand elle est mesurable, intégrée aux exigences et suivie. C est symbolique. A et B l'abandonnent."
      },
      {
        "prompt": "Vous préparez le plan de gestion des parties prenantes. Une partie prenante a un fort pouvoir et un faible intérêt pour le projet. Quelle stratégie appliquer selon la grille pouvoir/intérêt ?",
        "options": [
          "La surveiller avec un effort minimum.",
          "La gérer de près.",
          "La garder satisfaite.",
          "La tenir informée."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P4",
        "explanation": "Fort pouvoir, faible intérêt : on la garde satisfaite. Fort pouvoir et fort intérêt : on la gère de près. Faible pouvoir et fort intérêt : on la tient informée."
      },
      {
        "prompt": "L'équipe ne comprend pas pourquoi le projet existe. Elle exécute les tâches sans motivation. Que faites-vous ?",
        "options": [
          "Attendre que la motivation revienne.",
          "Fixer des objectifs individuels plus stricts.",
          "Partager la vision, les objectifs et les bénéfices attendus, et relier le travail de chacun à ces objectifs.",
          "Augmenter le contrôle."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P1",
        "explanation": "La motivation vient du sens. On relie le travail à la vision et aux bénéfices. D et B augmentent la pression sans traiter la cause. A est passif."
      },
      {
        "prompt": "Un fournisseur clé est racheté par un concurrent de votre entreprise. Que faites-vous en premier ?",
        "options": [
          "Annoncer la nouvelle à l'équipe sans analyse.",
          "Évaluer les risques (confidentialité, continuité, clauses du contrat) avec les achats et le juridique.",
          "Ne rien faire, le contrat reste valable.",
          "Résilier le contrat immédiatement."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R5",
        "explanation": "On analyse les risques contractuels et de confidentialité avec les bons experts avant d'agir. D est prématuré. C ignore un vrai risque. A diffuse sans analyse."
      },
      {
        "prompt": "Quelles sont des sorties de la clôture d'un projet ?",
        "options": [
          "Le recrutement d'une nouvelle équipe.",
          "La mise à jour des actifs organisationnels (leçons apprises, archives).",
          "L'augmentation du périmètre.",
          "Le lancement d'un nouveau projet.",
          "Le transfert du produit final."
        ],
        "items": [],
        "correct": [
          "B",
          "E"
        ],
        "code": "R10",
        "explanation": "La clôture transfère le produit et met à jour les actifs organisationnels. Les autres options ne relèvent pas de la clôture."
      },
      {
        "prompt": "Le coût réel de votre projet est de 120 000 €, la valeur acquise de 150 000 €. Que vaut le CPI ?",
        "options": [
          "0,80",
          "30 000 €",
          "1,20",
          "1,25"
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R6",
        "explanation": "CPI = EV / AC = 150 000 / 120 000 = 1,25. Le projet coûte moins que prévu pour la valeur produite. A inverse la formule."
      },
      {
        "prompt": "Dans un projet prédictif, un changement approuvé modifie le périmètre. Que faut-il mettre à jour ?",
        "options": [
          "Les références de base et documents concernés (périmètre, échéancier, coûts), puis informer les parties prenantes.",
          "Seulement la WBS.",
          "Rien, le changement est approuvé.",
          "Uniquement le registre des changements."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N3",
        "explanation": "Un changement approuvé se répercute dans toutes les références et documents concernés, et les parties prenantes sont informées. B et D sont incomplets. C oublie la mise à jour."
      },
      {
        "prompt": "Deux équipes de votre programme utilisent des définitions différentes de « prêt pour le test ». Cela crée des retards. Que faites-vous ?",
        "options": [
          "Ajouter une étape de contrôle supplémentaire.",
          "Imposer la définition de l'équipe la plus rapide.",
          "Laisser chaque équipe garder sa définition.",
          "Faciliter un atelier entre les deux équipes pour harmoniser la définition et la documenter."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P5",
        "explanation": "Harmoniser une définition entre équipes passe par la facilitation et la formalisation. B impose sans adhésion. A alourdit sans traiter la cause."
      },
      {
        "prompt": "Deux chefs de service se disputent la même ressource rare pour leurs priorités respectives. Le conflit bloque votre projet. Quelle technique de gestion des conflits vise une solution durable ?",
        "options": [
          "Le retrait (éviter le sujet).",
          "L'imposition (forcer une décision).",
          "L'apaisement (minimiser le désaccord).",
          "La collaboration (résolution de problème)."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P2",
        "explanation": "La collaboration recherche une solution qui satisfait les deux parties et traite la cause : c'est la technique privilégiée par le PMI. Le retrait et l'apaisement repoussent le problème. L'imposition crée un gagnant et un perdant."
      },
      {
        "prompt": "Vous avez 4 semaines pour livrer. Le Product Owner demande une estimation de ce qui pourra être livré. L'équipe a une vélocité moyenne de 30 points par sprint de 2 semaines. Combien de points sont réalistes ?",
        "options": [
          "60",
          "90",
          "120",
          "30"
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R8",
        "explanation": "4 semaines = 2 sprints. 2 × 30 = 60 points. La vélocité passée sert à prévoir, sans la gonfler."
      },
      {
        "prompt": "Le client veut que le projet se termine plus tôt et accepte de payer plus. Quelle technique est adaptée ?",
        "options": [
          "Le nivellement des ressources.",
          "Le lissage des ressources.",
          "L'analyse de Monte-Carlo.",
          "La compression par ajout de ressources (crashing) sur le chemin critique."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R8",
        "explanation": "Le crashing ajoute des ressources sur le chemin critique contre un coût. Le client accepte de payer, donc c'est adapté. A et B gèrent la charge des ressources. C est un outil d'analyse."
      },
      {
        "prompt": "Les parties prenantes reçoivent beaucoup d'e-mails du projet et ne les lisent plus. Que faites-vous ?",
        "options": [
          "Arrêter de communiquer.",
          "Envoyer encore plus d'e-mails.",
          "Ajouter « URGENT » à chaque e-mail.",
          "Revoir le plan de communication avec elles pour choisir les canaux, la fréquence et le format adaptés."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P8",
        "explanation": "On revoit le plan de communication avec les destinataires. B et C aggravent la surcharge. A supprime l'information."
      },
      {
        "prompt": "Votre projet doit respecter une norme de sécurité industrielle. Un test de sécurité échoue juste avant la livraison. Que faites-vous ?",
        "options": [
          "Demander au client de signer une décharge.",
          "Ne pas livrer, analyser la cause, corriger et refaire le test, en informant les parties prenantes du nouveau calendrier.",
          "Modifier le rapport de test.",
          "Livrer quand même et corriger plus tard."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R7",
        "explanation": "La sécurité et la conformité ne se négocient pas. On corrige et on informe. D et A prennent un risque inacceptable. C est une fraude."
      },
      {
        "prompt": "Quelle est la meilleure façon de gérer les attentes d'un client qui change souvent d'avis ?",
        "options": [
          "Limiter les contacts avec le client.",
          "Figer le périmètre et refuser tout changement.",
          "Accepter tous les changements sans analyse.",
          "Utiliser une approche itérative avec des démonstrations fréquentes et une priorisation transparente."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P6",
        "explanation": "Pour un client qui change souvent d'avis, l'itératif et la transparence permettent d'ajuster sans perdre le contrôle. B est rigide. C est sans contrôle. A nuit à la relation."
      },
      {
        "prompt": "Un risque a une probabilité de 30 % et un impact de 200 000 €. Quelle est sa valeur monétaire attendue ?",
        "options": [
          "6 000 €",
          "60 000 €",
          "140 000 €",
          "200 000 €"
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N5",
        "explanation": "EMV = probabilité × impact = 0,3 × 200 000 = 60 000 €."
      },
      {
        "prompt": "Votre équipe a terminé un projet difficile. Plusieurs membres vont travailler sur d'autres projets. Comment garantir que leurs connaissances restent dans l'organisation ?",
        "options": [
          "Garder l'équipe ensemble.",
          "Organiser des sessions de partage, documenter les leçons apprises et les rendre accessibles.",
          "Compter sur leur mémoire.",
          "Leur demander de rester disponibles par téléphone."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P7",
        "explanation": "Le transfert de connaissances se fait par le partage et la documentation accessible. D et C dépendent des personnes. A n'est pas réaliste."
      },
      {
        "prompt": "Votre projet de déploiement d'un ERP va changer les habitudes de 300 utilisateurs. Quelle action est la plus importante pour l'adoption ?",
        "options": [
          "Laisser les utilisateurs découvrir seuls.",
          "Envoyer un e-mail le jour du déploiement.",
          "Former seulement les managers.",
          "Préparer un plan d'accompagnement du changement : communication, formation, relais métiers et soutien après le déploiement."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N7",
        "explanation": "L'adoption d'un changement majeur demande un plan complet : communication, formation, relais et soutien. B, C et A sont insuffisants."
      },
      {
        "prompt": "Associez chaque événement Scrum à son objectif.",
        "options": [
          "Inspecter l'incrément avec les parties prenantes.",
          "Améliorer la façon de travailler de l'équipe.",
          "Définir l'objectif du sprint et le travail à réaliser.",
          "Synchroniser l'équipe et repérer les obstacles."
        ],
        "items": [
          "Planification du sprint",
          "Mêlée quotidienne",
          "Revue de sprint",
          "Rétrospective"
        ],
        "correct": [
          "C",
          "D",
          "A",
          "B"
        ],
        "code": "R3",
        "explanation": "La planification fixe l'objectif et le travail, la mêlée synchronise, la revue inspecte le produit, la rétrospective améliore le fonctionnement de l'équipe."
      },
      {
        "prompt": "Votre projet est hors budget. Le sponsor vous demande de supprimer les tests pour économiser. Que faites-vous ?",
        "options": [
          "Supprimer les tests.",
          "Refuser sans proposer d'alternative.",
          "Supprimer les tests sans en parler à l'équipe.",
          "Expliquer les risques et le coût de la non-qualité, et proposer d'autres options (réduction de périmètre, phasage)."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R7",
        "explanation": "Supprimer les tests augmente le coût de la non-qualité. On explique et on propose des options. A et C sacrifient la qualité. B refuse sans aider le sponsor."
      },
      {
        "prompt": "Le directeur marketing attend un lancement en grande pompe. Le directeur technique veut un lancement discret pour limiter les risques. Le projet doit livrer dans deux mois. Que faites-vous ?",
        "options": [
          "Choisir le scénario du marketing.",
          "Réunir les deux directeurs pour expliciter les objectifs et les risques, et proposer un scénario de lancement commun (par exemple un lancement progressif).",
          "Choisir le scénario technique.",
          "Laisser le sponsor découvrir le problème plus tard."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P5",
        "explanation": "Aligner les attentes, c'est expliciter objectifs et risques et construire un scénario partagé. A et C ignorent une partie prenante. D manque de transparence."
      },
      {
        "prompt": "Votre organisation n'a pas de processus de gestion des changements adapté aux projets agiles. Que faites-vous ?",
        "options": [
          "Gérer les changements sans aucun processus.",
          "Appliquer le CCB à chaque histoire utilisateur.",
          "Proposer à la gouvernance un processus adapté, avec des seuils clairs entre ce que le PO décide et ce qui remonte au comité.",
          "Interdire les changements."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N3",
        "explanation": "Le chef de projet propose une gouvernance adaptée avec des seuils clairs. A est sans contrôle. B alourdit l'agile. D est irréaliste."
      },
      {
        "prompt": "Une partie prenante clé ne répond plus aux sollicitations depuis un mois. Que faites-vous ?",
        "options": [
          "Chercher à comprendre la raison (charge, désaccord, priorité) et adapter la façon de l'impliquer.",
          "La remplacer.",
          "Escalader au sponsor immédiatement.",
          "Continuer sans elle."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P4",
        "explanation": "On cherche la cause avant d'agir. D perd une partie prenante clé. B et C agissent sans comprendre."
      },
      {
        "prompt": "Un ingénieur senior refuse de documenter son travail : « c'est une perte de temps ». Que faites-vous ?",
        "options": [
          "Le sanctionner.",
          "Accepter.",
          "Expliquer l'importance de la documentation pour l'équipe et l'organisation, et convenir avec lui d'un format léger et utile.",
          "Documenter à sa place."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P7",
        "explanation": "On explique la valeur et on trouve un format acceptable avec la personne. B perd le savoir. A est punitif. D ne développe pas l'équipe."
      },
      {
        "prompt": "Votre équipe est très performante. Selon le modèle de leadership situationnel, quel style est le plus adapté ?",
        "options": [
          "Délégatif.",
          "Autoritaire.",
          "Persuasif.",
          "Directif."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P3",
        "explanation": "Une équipe compétente et motivée bénéficie d'un style délégatif. Le style directif convient à une équipe débutante."
      },
      {
        "prompt": "Le projet doit livrer un rapport réglementaire à une autorité de contrôle. La date ne peut pas bouger. Quelle contrainte domine ?",
        "options": [
          "Le coût.",
          "La qualité.",
          "Les ressources.",
          "L'échéance réglementaire, qui guide la planification et les priorités."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N2",
        "explanation": "Une échéance réglementaire est une contrainte forte qui guide la planification. Les autres contraintes s'ajustent autour."
      },
      {
        "prompt": "Quelles pratiques réduisent le risque de dérive du périmètre (scope creep) ?",
        "options": [
          "Un énoncé du périmètre clair et validé.",
          "Accepter les demandes informelles des clients.",
          "Ne pas documenter les exigences.",
          "Un processus de maîtrise des changements connu de tous.",
          "Laisser l'équipe ajouter des fonctionnalités utiles."
        ],
        "items": [],
        "correct": [
          "A",
          "D"
        ],
        "code": "R2",
        "explanation": "Un périmètre clair et un processus de changement connu limitent la dérive. B, E et C l'encouragent."
      },
      {
        "prompt": "Vous avez un retard de 2 semaines. Une activité non critique peut être retardée sans impact. Que faites-vous des ressources de cette activité ?",
        "options": [
          "Les réaffecter temporairement à une activité critique si leurs compétences le permettent.",
          "Leur demander d'attendre.",
          "Les former à un autre sujet.",
          "Les libérer."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R4",
        "explanation": "Les ressources d'une activité qui a de la marge peuvent aider une activité critique, si les compétences le permettent. C'est une façon d'utiliser la marge."
      },
      {
        "prompt": "Dans un projet agile, comment intégrer les exigences de conformité ?",
        "options": [
          "À la fin, avant la mise en production.",
          "Elles ne s'appliquent pas en agile.",
          "Dans un projet séparé.",
          "Dès le départ, dans le backlog, les critères d'acceptation et la définition de « Terminé »."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N2",
        "explanation": "En agile, la conformité s'intègre dès le départ dans le backlog et la définition de « Terminé ». A est trop tard. C sépare inutilement. B est faux."
      },
      {
        "prompt": "Le client demande d'ajouter une fonctionnalité gratuite « pour faire plaisir ». Votre équipe pense que c'est facile. Le projet est prédictif et sous contrat. Que faites-vous ?",
        "options": [
          "L'ajouter pour garder le client satisfait.",
          "Refuser sans explication.",
          "L'ajouter sans le dire au sponsor.",
          "Analyser l'impact et suivre le processus de changement prévu au contrat."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R2",
        "explanation": "Même « gratuit », un ajout modifie le périmètre contractuel et peut avoir un impact. On suit le processus. A et C créent une dérive du périmètre (gold plating). B nuit à la relation."
      },
      {
        "prompt": "Le marché de l'énergie connaît une hausse brutale des prix. Votre projet consomme beaucoup d'énergie. Que faites-vous ?",
        "options": [
          "Analyser l'impact sur les coûts, mettre à jour les prévisions et étudier des options (sobriété, contrats d'énergie) avec le sponsor.",
          "Rien, le budget est fixé.",
          "Arrêter le projet.",
          "Augmenter le prix de vente sans analyse."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N8",
        "explanation": "Un changement externe se traite par l'analyse d'impact et des options avec le sponsor. B ignore le problème. C et D sont des réactions sans analyse."
      },
      {
        "prompt": "Pendant une réunion, deux parties prenantes s'opposent sur la priorité de deux fonctionnalités. Le projet est agile. Qui tranche ?",
        "options": [
          "Le sponsor, toujours.",
          "Le Scrum Master.",
          "L'équipe de développement.",
          "Le Product Owner, après avoir écouté les deux parties."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P5",
        "explanation": "En agile, le PO tranche sur la priorité, après avoir écouté les parties prenantes. B facilite. C réalise. A n'intervient que si la gouvernance le prévoit."
      },
      {
        "prompt": "Votre projet a une marge totale de 0 sur le chemin critique. Une activité critique prend 4 jours de retard. Que faites-vous en premier ?",
        "options": [
          "Demander à l'équipe de faire des heures supplémentaires.",
          "Retirer l'activité du chemin critique.",
          "Annoncer un retard de 4 jours au client.",
          "Analyser les options de récupération (compression, chevauchement, réaffectation) et leur impact avant de communiquer."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R8",
        "explanation": "On analyse les options de récupération avant de communiquer un retard. C communique trop tôt sans plan. A décide sans analyse. B n'a pas de sens : le chemin critique ne se choisit pas."
      },
      {
        "prompt": "Une nouvelle partie prenante arrive en cours de projet : le nouveau directeur des systèmes d'information. Que faites-vous ?",
        "options": [
          "Attendre qu'il vous contacte.",
          "Continuer sans changer le registre.",
          "L'ajouter au registre des parties prenantes, analyser ses attentes et l'intégrer au plan de communication.",
          "Lui envoyer tout l'historique du projet."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P4",
        "explanation": "Une nouvelle partie prenante s'ajoute au registre, ses attentes s'analysent et la communication s'adapte. B et A sont passifs. D la noie d'informations."
      },
      {
        "prompt": "Vous êtes chef de projet. Votre équipe rencontre un obstacle administratif (accès à un environnement de test). Quel est votre rôle ?",
        "options": [
          "Lever l'obstacle vous-même en contactant les bonnes personnes.",
          "Attendre la prochaine rétrospective.",
          "Demander à l'équipe de régler le problème.",
          "Escalader au sponsor immédiatement."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N4",
        "explanation": "Le chef de projet lève les obstacles pour que l'équipe se concentre sur son travail. C lui renvoie l'obstacle. B attend trop. D escalade trop tôt."
      },
      {
        "prompt": "Quelles actions relèvent du leadership serviteur ?",
        "options": [
          "Répartir les tâches sans consulter.",
          "Prendre toutes les décisions techniques.",
          "Contrôler les horaires de chacun.",
          "Lever les obstacles de l'équipe.",
          "Favoriser le développement des membres."
        ],
        "items": [],
        "correct": [
          "D",
          "E"
        ],
        "code": "P3",
        "explanation": "Le leader serviteur lève les obstacles et développe les personnes. B, C et A décrivent un management directif."
      },
      {
        "prompt": "L'organisation veut mesurer les bénéfices du projet après sa clôture. Qui en est généralement responsable ?",
        "options": [
          "L'équipe de projet, après sa dissolution.",
          "Personne, le projet est terminé.",
          "Le fournisseur.",
          "Le propriétaire des bénéfices ou le métier, selon le plan de gestion des bénéfices."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R3",
        "explanation": "Les bénéfices se mesurent souvent après le projet, par le propriétaire des bénéfices désigné dans le plan. A est impossible. C et B sont faux."
      },
      {
        "prompt": "Une étude de faisabilité montre deux options. Option 1 : investissement de 100 000 €, bénéfices de 160 000 €. Option 2 : investissement de 60 000 €, bénéfices de 90 000 €. Les deux options durent un an. Laquelle offre le meilleur bénéfice net ?",
        "options": [
          "Elles sont équivalentes.",
          "On ne peut pas calculer.",
          "Option 2 (30 000 €).",
          "Option 1 (60 000 €)."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R6",
        "explanation": "Bénéfice net : option 1 = 160 000 − 100 000 = 60 000 €. Option 2 = 90 000 − 60 000 = 30 000 €. L'option 1 apporte le meilleur bénéfice net. (L'option 2 a un meilleur ratio, mais la question porte sur le bénéfice net.)"
      },
      {
        "prompt": "Votre équipe agile livre souvent des fonctionnalités, mais les utilisateurs ne les utilisent pas. Que faites-vous ?",
        "options": [
          "Arrêter les livraisons.",
          "Livrer encore plus vite.",
          "Analyser avec le PO et les utilisateurs pourquoi ces fonctionnalités n'apportent pas de valeur, et revoir la priorisation.",
          "Continuer, l'équipe est productive."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R3",
        "explanation": "La valeur se mesure à l'usage, pas au volume livré. On analyse avec le PO et les utilisateurs. B et D confondent production et valeur. A est extrême."
      },
      {
        "prompt": "Un conflit éclate entre l'équipe de développement et l'équipe d'exploitation sur la date de mise en production. Chacune accuse l'autre. Quelle est la meilleure première étape ?",
        "options": [
          "Reporter la mise en production sans date.",
          "Demander au sponsor de trancher immédiatement.",
          "Écouter chaque équipe séparément puis ensemble pour comprendre leurs contraintes, et chercher une date qui les prend en compte.",
          "Fixer la date vous-même."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P2",
        "explanation": "On comprend d'abord les contraintes de chacun, puis on construit une solution commune. D et B imposent sans comprendre. A crée de l'incertitude sans résoudre le conflit."
      },
      {
        "prompt": "Vous identifiez un risque dont la cause est hors de contrôle du projet (une grève nationale possible). Quelle réponse est la plus réaliste ?",
        "options": [
          "Prévoir une réponse de contingence (plan B) et surveiller les signaux d'alerte.",
          "Éviter le risque.",
          "Transférer le risque à l'équipe.",
          "Ignorer le risque."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N5",
        "explanation": "Quand la cause est externe et incontrôlable, on prépare un plan de contingence et on surveille les déclencheurs. B est impossible ici. C n'a pas de sens."
      },
      {
        "prompt": "Pendant la planification, l'équipe estime qu'il faudra 12 mois. Le sponsor veut 8 mois. Que faites-vous ?",
        "options": [
          "Présenter les estimations et les hypothèses, puis proposer des options (périmètre, ressources, phasage) pour trouver un accord.",
          "Refuser le projet.",
          "Accepter les 8 mois.",
          "Réduire les estimations de l'équipe."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R8",
        "explanation": "On présente les estimations et les hypothèses, puis on propose des options. C accepte un plan irréaliste. D ignore l'expertise de l'équipe. B est extrême."
      },
      {
        "prompt": "Que signifie « livrer de la valeur de façon incrémentale » ?",
        "options": [
          "Livrer régulièrement des parties utilisables du produit pour obtenir des retours et des bénéfices plus tôt.",
          "Livrer des documents à chaque étape.",
          "Livrer le plus de fonctionnalités possible.",
          "Tout livrer à la fin."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R3",
        "explanation": "L'incrémental livre régulièrement des parties utilisables pour obtenir des retours et de la valeur plus tôt."
      },
      {
        "prompt": "Votre projet de rénovation d'un bâtiment public doit respecter des normes d'accessibilité pour les personnes handicapées. Le budget est serré. Que faites-vous ?",
        "options": [
          "Réduire l'accessibilité pour tenir le budget.",
          "Traiter l'accessibilité comme une exigence obligatoire et ajuster d'autres éléments du périmètre ou demander un arbitrage.",
          "Demander une dérogation sans analyse.",
          "Reporter l'accessibilité à un autre projet."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N2",
        "explanation": "L'accessibilité est une exigence légale. On ajuste ailleurs ou on demande un arbitrage. A, D et C l'affaiblissent sans base."
      },
      {
        "prompt": "Le registre des problèmes contient 25 problèmes ouverts depuis plus d'un mois. Que faites-vous ?",
        "options": [
          "Les transférer au registre des risques.",
          "Les prioriser, assigner un responsable et une date à chacun, et suivre leur résolution.",
          "Les fermer tous.",
          "Les ignorer."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N4",
        "explanation": "Un problème se gère avec une priorité, un responsable et une date. C ferme sans résoudre. A confond problème et risque. D les laisse durer."
      },
      {
        "prompt": "Un sous-traitant vous signale qu'il ne pourra pas respecter une clause de sécurité du contrat. Que faites-vous ?",
        "options": [
          "Lui demander de signer quand même.",
          "Analyser l'impact, consulter les achats et la sécurité, et décider d'une solution formalisée (avenant, mesures compensatoires ou remplacement).",
          "Résilier immédiatement.",
          "Ignorer la clause."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R5",
        "explanation": "On analyse, on consulte les bons experts et on formalise la solution. D et A ignorent une exigence de sécurité. C est prématuré."
      },
      {
        "prompt": "Votre équipe compte des membres de 5 nationalités. Quelle pratique aide à construire une équipe performante ?",
        "options": [
          "Ignorer les différences culturelles.",
          "Imposer la culture du siège.",
          "Former des sous-équipes par nationalité.",
          "Construire ensemble des accords d'équipe et valoriser la diversité des points de vue."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P3",
        "explanation": "La diversité est une force quand l'équipe construit des accords communs. A, C et B l'ignorent ou la cloisonnent."
      },
      {
        "prompt": "La courbe en S de votre projet montre : à mi-parcours, la courbe des coûts réels (AC) est au-dessus de la courbe de valeur planifiée (PV), et la courbe de valeur acquise (EV) est en dessous de la PV. Quelle est la situation ?",
        "options": [
          "En avance et sous le budget.",
          "Dans les temps et dans le budget.",
          "En avance et au-dessus du budget.",
          "En retard et au-dessus du budget."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R9",
        "explanation": "EV < PV : en retard. AC > EV : au-dessus du budget (CPI < 1).",
        "chart": "1-166"
      },
      {
        "prompt": "Vous lancez un projet de transformation. Le sponsor dit : « On verra la gouvernance plus tard. » Que faites-vous ?",
        "options": [
          "Reporter le lancement.",
          "Définir la gouvernance seul sans le sponsor.",
          "Accepter.",
          "Expliquer pourquoi une gouvernance minimale (rôles, décisions, escalade) est nécessaire dès le départ et la proposer."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N1",
        "explanation": "Une gouvernance minimale dès le départ évite la confusion sur les décisions. On explique et on propose. C et A sont passifs. B exclut le sponsor."
      },
      {
        "prompt": "Un désaccord oppose le Product Owner et l'architecte technique : le PO veut livrer vite, l'architecte veut d'abord réduire la dette technique. Que faites-vous en tant que Scrum Master ?",
        "options": [
          "Donner raison à l'architecte.",
          "Faciliter une discussion pour rendre visibles les coûts et les risques de chaque option, afin que le PO priorise en connaissance de cause.",
          "Éviter le sujet pour ne pas créer de tension.",
          "Donner raison au PO."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P2",
        "explanation": "Le Scrum Master facilite et rend les compromis visibles. Le PO priorise avec une information complète. A et D prennent parti. C laisse le conflit grandir."
      },
      {
        "prompt": "Le PO et l'équipe ne s'accordent pas sur la taille d'une histoire utilisateur. Que faites-vous ?",
        "options": [
          "Laisser le PO décider de l'estimation.",
          "Faciliter une discussion pour clarifier l'histoire. Si elle est trop grosse, proposer de la découper.",
          "Retirer l'histoire du backlog.",
          "Prendre la moyenne."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R2",
        "explanation": "Le désaccord révèle souvent une histoire floue ou trop grosse. On clarifie et on découpe si besoin. A retire l'estimation à l'équipe. D masque le problème."
      },
      {
        "prompt": "Un conflit entre deux membres de l'équipe porte sur une question de valeurs personnelles, sans lien avec le travail. Il commence à peser sur l'ambiance. Que faites-vous ?",
        "options": [
          "Parler avec chacun, recentrer les échanges sur le respect mutuel et les accords d'équipe, et proposer une médiation si nécessaire.",
          "Organiser un débat devant toute l'équipe.",
          "Changer l'un des deux de projet immédiatement.",
          "Ignorer, ce n'est pas lié au projet."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P2",
        "explanation": "Le chef de projet protège le climat d'équipe : on traite le sujet en privé, autour du respect et des accords communs. D laisse la tension grandir. B expose les personnes. C est disproportionné."
      },
      {
        "prompt": "Quand faut-il capturer les leçons apprises ?",
        "options": [
          "Uniquement à la fin du projet.",
          "Tout au long du projet, et les consolider à la clôture.",
          "Jamais, elles ne servent pas.",
          "Uniquement en cas d'échec."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N6",
        "explanation": "Les leçons apprises se capturent tout au long du projet, puis se consolident à la clôture."
      },
      {
        "prompt": "Votre organisation fusionne avec une autre. Les priorités des projets vont changer. Que faites-vous pour votre projet ?",
        "options": [
          "Accélérer pour finir avant la fusion.",
          "Rester en contact avec la gouvernance, analyser l'alignement du projet avec la nouvelle stratégie et préparer des scénarios.",
          "Arrêter le projet par précaution.",
          "Continuer sans rien changer."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N8",
        "explanation": "On reste aligné avec la gouvernance et on prépare des scénarios. D ignore le contexte. C est prématuré. A est une fuite en avant."
      },
      {
        "prompt": "Un risque d'une probabilité très faible mais d'un impact très élevé apparaît. Que faites-vous ?",
        "options": [
          "L'ignorer, la probabilité est faible.",
          "Le transférer automatiquement.",
          "L'analyser et prévoir une réponse proportionnée, en particulier si l'impact est inacceptable.",
          "Arrêter le projet."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N5",
        "explanation": "Un impact très élevé justifie une réponse même si la probabilité est faible. A ignore le risque. D est disproportionné. B décide sans analyse."
      },
      {
        "prompt": "Un collègue d'un autre projet vous demande de lui prêter un membre de votre équipe pour une semaine. Votre projet est sous tension. Que faites-vous ?",
        "options": [
          "Refuser sans discussion.",
          "Demander au membre de travailler sur les deux projets en même temps.",
          "Évaluer l'impact sur votre projet, en discuter avec le membre et le responsable des ressources, puis décider.",
          "Accepter sans réfléchir."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R4",
        "explanation": "On évalue l'impact, on implique les personnes concernées et on décide de façon transparente. D et A décident sans analyse. B crée une surcharge."
      },
      {
        "prompt": "Quelles informations sont utiles dans un rapport d'avancement destiné au sponsor ?",
        "options": [
          "Les détails techniques de chaque tâche.",
          "Les noms des personnes en retard.",
          "Les écarts par rapport au plan et leurs causes.",
          "Les décisions ou arbitrages attendus.",
          "La liste complète des e-mails de l'équipe."
        ],
        "items": [],
        "correct": [
          "C",
          "D"
        ],
        "code": "R9",
        "explanation": "Le sponsor a besoin des écarts, de leurs causes et des décisions attendues. E et A sont trop détaillés. B pointe des personnes au lieu des faits."
      },
      {
        "prompt": "Votre équipe utilise un outil de gestion de projet partagé. Certains membres ne le mettent jamais à jour. Que faites-vous ?",
        "options": [
          "Les signaler au sponsor.",
          "Mettre à jour à leur place.",
          "Abandonner l'outil.",
          "Comprendre pourquoi (outil complexe, manque de temps, utilité perçue) et convenir avec l'équipe d'une pratique simple."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P8",
        "explanation": "On cherche la cause avant d'imposer. A escalade trop tôt. B cache le problème. C abandonne sans analyse."
      },
      {
        "prompt": "Un projet a un BAC de 200 000 €. Le travail est terminé à 40 %. Le coût réel est de 100 000 €. Quel est le CPI ?",
        "options": [
          "1,25",
          "0,8",
          "0,5",
          "2,0"
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R6",
        "explanation": "EV = 40 % × 200 000 = 80 000 €. CPI = EV / AC = 80 000 / 100 000 = 0,8. A inverse la formule."
      },
      {
        "prompt": "Le comité de pilotage hésite à approuver le passage à la phase suivante. Quel élément l'aide le plus à décider ?",
        "options": [
          "Un rapport de fin de phase avec l'état des livrables, des bénéfices, des risques et une recommandation.",
          "La liste des réunions tenues.",
          "Le nombre d'heures travaillées.",
          "Les feuilles de temps."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R10",
        "explanation": "Le rapport de fin de phase donne au comité les éléments pour décider : livrables, bénéfices, risques et recommandation. Les autres options mesurent l'activité, pas la valeur."
      },
      {
        "prompt": "Votre projet regroupe trois services qui ont chacun leur propre vision du résultat attendu. Avant le lancement, que faites-vous pour créer une vision commune ?",
        "options": [
          "Adopter la vision du service le plus important.",
          "Laisser chaque service garder sa vision.",
          "Rédiger seul la vision et l'envoyer par e-mail.",
          "Organiser un atelier pour co-construire la vision, les objectifs et les critères de succès, puis les rendre visibles."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P1",
        "explanation": "Une vision partagée se construit ensemble et reste visible. C ne crée pas d'adhésion. B produit des objectifs contradictoires. A exclut les autres services."
      },
      {
        "prompt": "À la fin du projet, l'équipe va être dissoute. Quelle action de leadership est la plus appropriée ?",
        "options": [
          "Rédiger une évaluation négative des membres les plus lents.",
          "Célébrer les réussites, remercier l'équipe, donner des retours individuels et faciliter les transitions.",
          "Partir sans dire au revoir.",
          "Envoyer un e-mail générique."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P3",
        "explanation": "La clôture d'équipe est un moment de reconnaissance et de développement. C et D manquent de respect. A est injuste et démotivant."
      }
    ],
    [
      {
        "prompt": "Les trois directions veulent chacune que « leurs » démarches sortent en premier. Comment établir les priorités ?",
        "options": [
          "Réunir les directions avec le sponsor pour définir des critères communs (nombre d'usagers, valeur, risque, contrainte légale) et prioriser à partir de ces critères.",
          "Laisser le prestataire décider.",
          "Suivre l'ordre alphabétique des directions.",
          "Livrer les trois en même temps à la fin."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P5",
        "explanation": "Des critères communs, construits avec les parties prenantes et le sponsor, permettent d'aligner les attentes et de rendre la priorisation acceptable. C et B n'ont pas de lien avec la valeur. D ignore l'attente d'une première version.",
        "story": "Vous êtes chef de projet à la mairie d'une ville de 90 000 habitants. Le projet « Guichet unique » doit regrouper en un seul portail en ligne les démarches de l'état civil, de l'urbanisme et des affaires scolaires. Budget : 650 000 €, durée prévue : 14 mois. Un prestataire informatique est retenu par appel d'offres, avec un contrat à prix forfaitaire par lot. Trois directions sont concernées et chacune a ses propres priorités. Le portail doit respecter le RGPD et le référentiel d'accessibilité (RGAA). Les élus veulent une première version visible avant les prochaines élections, dans 9 mois."
      },
      {
        "prompt": "Les élus veulent une version visible dans 9 mois. Le plan complet dure 14 mois. Quelle approche répond le mieux à cette attente ?",
        "options": [
          "Livrer tout le portail en une fois au mois 14.",
          "Réduire la durée du projet à 9 mois.",
          "Ignorer la demande des élus.",
          "Découper la livraison en incréments, avec une première version utile (par exemple les démarches les plus demandées) au mois 9."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R1",
        "explanation": "Une livraison incrémentale répond à l'attente des élus tout en gardant le plan global. A ne livre rien avant le mois 14. B n'est pas réaliste sans analyse. C ignore une partie prenante clé.",
        "story": "Vous êtes chef de projet à la mairie d'une ville de 90 000 habitants. Le projet « Guichet unique » doit regrouper en un seul portail en ligne les démarches de l'état civil, de l'urbanisme et des affaires scolaires. Budget : 650 000 €, durée prévue : 14 mois. Un prestataire informatique est retenu par appel d'offres, avec un contrat à prix forfaitaire par lot. Trois directions sont concernées et chacune a ses propres priorités. Le portail doit respecter le RGPD et le référentiel d'accessibilité (RGAA). Les élus veulent une première version visible avant les prochaines élections, dans 9 mois."
      },
      {
        "prompt": "Le prestataire livre le premier lot. Un audit montre que plusieurs pages ne respectent pas le RGAA, exigence inscrite au contrat. Que faites-vous ?",
        "options": [
          "Résilier le contrat.",
          "Accepter le lot et corriger plus tard.",
          "Corriger en interne sans prévenir le prestataire.",
          "Refuser l'acceptation du lot, notifier formellement les non-conformités selon le contrat et demander un plan de correction."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R5",
        "explanation": "Un livrable non conforme au contrat ne s'accepte pas : on notifie formellement et on demande un plan de correction. B accepte un défaut. C fait payer l'organisation. A est disproportionné avant d'appliquer les clauses.",
        "story": "Vous êtes chef de projet à la mairie d'une ville de 90 000 habitants. Le projet « Guichet unique » doit regrouper en un seul portail en ligne les démarches de l'état civil, de l'urbanisme et des affaires scolaires. Budget : 650 000 €, durée prévue : 14 mois. Un prestataire informatique est retenu par appel d'offres, avec un contrat à prix forfaitaire par lot. Trois directions sont concernées et chacune a ses propres priorités. Le portail doit respecter le RGPD et le référentiel d'accessibilité (RGAA). Les élus veulent une première version visible avant les prochaines élections, dans 9 mois."
      },
      {
        "prompt": "La direction de l'urbanisme, peu associée jusque-là, menace de bloquer le projet. Que faites-vous ?",
        "options": [
          "Rencontrer son directeur pour comprendre ses attentes, l'associer aux décisions qui la concernent et revoir le plan d'engagement.",
          "Demander au maire de la rappeler à l'ordre.",
          "Retirer l'urbanisme du périmètre.",
          "Continuer sans elle."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P4",
        "explanation": "Une partie prenante mal associée devient opposante. On comprend ses attentes et on l'implique. B et D aggravent l'opposition. C retire un pan du projet sans décision de gouvernance.",
        "story": "Vous êtes chef de projet à la mairie d'une ville de 90 000 habitants. Le projet « Guichet unique » doit regrouper en un seul portail en ligne les démarches de l'état civil, de l'urbanisme et des affaires scolaires. Budget : 650 000 €, durée prévue : 14 mois. Un prestataire informatique est retenu par appel d'offres, avec un contrat à prix forfaitaire par lot. Trois directions sont concernées et chacune a ses propres priorités. Le portail doit respecter le RGPD et le référentiel d'accessibilité (RGAA). Les élus veulent une première version visible avant les prochaines élections, dans 9 mois."
      },
      {
        "prompt": "Au mois 7, la valeur planifiée (PV) est de 350 000 €, la valeur acquise (EV) de 315 000 € et le coût réel (AC) de 300 000 €. Quelle est la situation ?",
        "options": [
          "En avance et sous le budget.",
          "En retard et au-dessus du budget.",
          "En retard et sous le budget.",
          "En avance et au-dessus du budget."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R6",
        "explanation": "SPI = 315 / 350 = 0,9 : en retard. CPI = 315 / 300 = 1,05 : sous le budget.",
        "story": "Vous êtes chef de projet à la mairie d'une ville de 90 000 habitants. Le projet « Guichet unique » doit regrouper en un seul portail en ligne les démarches de l'état civil, de l'urbanisme et des affaires scolaires. Budget : 650 000 €, durée prévue : 14 mois. Un prestataire informatique est retenu par appel d'offres, avec un contrat à prix forfaitaire par lot. Trois directions sont concernées et chacune a ses propres priorités. Le portail doit respecter le RGPD et le référentiel d'accessibilité (RGAA). Les élus veulent une première version visible avant les prochaines élections, dans 9 mois."
      },
      {
        "prompt": "Les trois équipes se bloquent mutuellement à cause de dépendances découvertes tard. Quelle pratique est la plus adaptée ?",
        "options": [
          "Mettre en place une coordination entre équipes (planification commune, synchronisation régulière, visualisation des dépendances).",
          "Interdire les dépendances.",
          "Fusionner les trois équipes en une seule.",
          "Laisser chaque équipe se débrouiller."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R3",
        "explanation": "À plusieurs équipes, la coordination (planification commune, synchronisation, visualisation des dépendances) réduit les blocages. C crée une équipe trop grande. B n'est pas réaliste. D laisse le problème durer.",
        "story": "Vous êtes coach agile chez Medilog, un éditeur bordelais de logiciels pour cabinets médicaux. Trois équipes Scrum travaillent sur le même produit. Les dépendances entre équipes créent des retards. Un nouveau règlement impose un niveau de sécurité renforcé pour les données de santé d'ici un an. La direction veut que les équipes « s'engagent sur des dates » pour chaque fonctionnalité."
      },
      {
        "prompt": "La direction exige des dates fermes pour chaque fonctionnalité. Comment répondre dans un cadre agile ?",
        "options": [
          "Donner des dates fermes et demander aux équipes de les tenir à tout prix.",
          "Refuser de donner toute information.",
          "Passer à une approche prédictive.",
          "Utiliser la vélocité et la feuille de route pour donner des prévisions avec une marge d'incertitude, et les mettre à jour à chaque sprint."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R9",
        "explanation": "En agile, on prévoit à partir de données réelles (vélocité, feuille de route) et on assume l'incertitude. A pousse à la sur-promesse. B manque de transparence. C change d'approche sans raison.",
        "story": "Vous êtes coach agile chez Medilog, un éditeur bordelais de logiciels pour cabinets médicaux. Trois équipes Scrum travaillent sur le même produit. Les dépendances entre équipes créent des retards. Un nouveau règlement impose un niveau de sécurité renforcé pour les données de santé d'ici un an. La direction veut que les équipes « s'engagent sur des dates » pour chaque fonctionnalité."
      },
      {
        "prompt": "Le règlement sur les données de santé doit être respecté dans un an. Comment l'intégrer ?",
        "options": [
          "Demander au service juridique de s'en charger seul.",
          "Traduire les exigences en éléments du backlog et en critères de la définition de « Terminé », priorisés avec le PO dès maintenant.",
          "Créer une équipe séparée qui s'en occupera dans 11 mois.",
          "Attendre les décrets d'application."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N2",
        "explanation": "La conformité s'intègre dès maintenant dans le backlog et la définition de « Terminé ». C et D la repoussent. A l'isole de l'équipe qui réalise le produit.",
        "story": "Vous êtes coach agile chez Medilog, un éditeur bordelais de logiciels pour cabinets médicaux. Trois équipes Scrum travaillent sur le même produit. Les dépendances entre équipes créent des retards. Un nouveau règlement impose un niveau de sécurité renforcé pour les données de santé d'ici un an. La direction veut que les équipes « s'engagent sur des dates » pour chaque fonctionnalité."
      },
      {
        "prompt": "Une équipe a une vélocité deux fois plus élevée que les autres. La direction veut comparer les équipes sur ce critère. Que conseillez-vous ?",
        "options": [
          "Expliquer que la vélocité est propre à chaque équipe et ne sert pas à les comparer, et proposer des indicateurs de valeur et de qualité.",
          "Classer les équipes selon leur vélocité.",
          "Supprimer la vélocité.",
          "Normaliser les points pour toutes les équipes."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R9",
        "explanation": "La vélocité est une mesure de planification propre à chaque équipe. La comparer pousse à gonfler les estimations. On propose des indicateurs de valeur et de qualité.",
        "story": "Vous êtes coach agile chez Medilog, un éditeur bordelais de logiciels pour cabinets médicaux. Trois équipes Scrum travaillent sur le même produit. Les dépendances entre équipes créent des retards. Un nouveau règlement impose un niveau de sécurité renforcé pour les données de santé d'ici un an. La direction veut que les équipes « s'engagent sur des dates » pour chaque fonctionnalité."
      },
      {
        "prompt": "Un développeur d'une équipe intervient souvent dans le code des autres équipes sans les prévenir. Des conflits apparaissent. Que faites-vous ?",
        "options": [
          "Le signaler à son manager.",
          "Laisser faire, il aide.",
          "Faciliter un échange entre les équipes pour définir des règles communes (revue, communication) et lui parler en privé.",
          "Lui interdire de toucher au code des autres."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P2",
        "explanation": "On traite le conflit par des règles communes entre équipes et un échange privé avec la personne. D interdit sans comprendre. A escalade trop tôt. B laisse les conflits grandir.",
        "story": "Vous êtes coach agile chez Medilog, un éditeur bordelais de logiciels pour cabinets médicaux. Trois équipes Scrum travaillent sur le même produit. Les dépendances entre équipes créent des retards. Un nouveau règlement impose un niveau de sécurité renforcé pour les données de santé d'ici un an. La direction veut que les équipes « s'engagent sur des dates » pour chaque fonctionnalité."
      },
      {
        "prompt": "Votre projet démarre. Le sponsor vous demande de rédiger la charte. Quel élément est indispensable ?",
        "options": [
          "Le budget détaillé par activité.",
          "La liste des fournisseurs retenus.",
          "L'objectif du projet, sa justification et le niveau d'autorité du chef de projet.",
          "Le planning détaillé des tâches."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R1",
        "explanation": "La charte donne l'objectif, la justification et l'autorité du chef de projet. Le reste vient avec la planification."
      },
      {
        "prompt": "Un membre de l'équipe critique publiquement le travail d'un collègue en réunion. Le collègue est humilié. Que faites-vous ?",
        "options": [
          "Laisser passer.",
          "Mettre fin à la réunion.",
          "Le réprimander devant tout le monde.",
          "Recadrer calmement la discussion pendant la réunion, puis parler en privé avec la personne qui a critiqué."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P2",
        "explanation": "On protège la personne et le cadre sur le moment, puis on traite le comportement en privé. A tolère un comportement nuisible. C humilie à son tour. B évite le problème."
      },
      {
        "prompt": "Vous gérez un projet avec un budget de 1 200 000 €. Le SPI est de 1,1 et le CPI de 0,9. Le sponsor veut savoir s'il faut s'inquiéter. Quelle réponse est la plus juste ?",
        "options": [
          "Oui, le projet est en retard.",
          "Non, les deux indices sont proches de 1.",
          "Oui pour les coûts : le projet dépense plus que prévu pour la valeur produite, même s'il est en avance.",
          "Non, le projet est en avance."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R6",
        "explanation": "CPI = 0,9 : le projet dépense 1 € pour 0,90 € de valeur produite. Sur 1,2 M€, l'écart peut devenir important. SPI = 1,1 : en avance, mais cela ne compense pas le dépassement de coûts."
      },
      {
        "prompt": "Votre projet de construction doit utiliser une grue louée. La disponibilité de la grue conditionne trois activités. Quel document précise quand la grue est disponible ?",
        "options": [
          "Le plan de communication.",
          "La charte.",
          "Le registre des risques.",
          "Le calendrier des ressources."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R4",
        "explanation": "Le calendrier des ressources indique quand chaque ressource est disponible."
      },
      {
        "prompt": "Un client vous demande de valider une modification par téléphone « pour aller vite ». Le projet est prédictif et sous contrat. Que faites-vous ?",
        "options": [
          "Refuser d'en parler.",
          "Demander à l'équipe de commencer pendant que vous formalisez.",
          "Accueillir la demande, puis la formaliser dans le processus de changement prévu.",
          "Valider par téléphone."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N3",
        "explanation": "On accueille la demande avec courtoisie, mais on la formalise dans le processus de changement. D et B contournent le processus. A nuit à la relation."
      },
      {
        "prompt": "Quels éléments aident à choisir entre une approche prédictive et une approche agile ?",
        "options": [
          "Le prénom du sponsor.",
          "La possibilité de livrer par incréments.",
          "La couleur du logo du client.",
          "Le niveau d'incertitude des exigences.",
          "Le nombre de salles de réunion."
        ],
        "items": [],
        "correct": [
          "B",
          "D"
        ],
        "code": "R1",
        "explanation": "Le niveau d'incertitude et la possibilité de livrer par incréments orientent le choix de l'approche. Les autres critères ne sont pas pertinents."
      },
      {
        "prompt": "Vous constatez qu'une partie prenante reçoit des informations contradictoires de l'équipe et de vous. Que faites-vous ?",
        "options": [
          "Clarifier dans le plan de communication qui communique quoi à qui, et harmoniser les messages.",
          "Interdire à l'équipe de parler aux parties prenantes.",
          "Envoyer un démenti à la partie prenante.",
          "Laisser l'équipe communiquer comme elle veut."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P8",
        "explanation": "Le plan de communication clarifie qui dit quoi, à qui. D crée la confusion. B coupe l'équipe des parties prenantes. C ne règle pas la cause."
      },
      {
        "prompt": "Dans un projet agile, quand une histoire utilisateur est-elle considérée comme « terminée » ?",
        "options": [
          "Quand le sprint se termine.",
          "Quand le développeur dit qu'elle est finie.",
          "Quand le sponsor la valide.",
          "Quand elle respecte la définition de « Terminé » et ses critères d'acceptation."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R7",
        "explanation": "Une histoire est terminée quand elle respecte la définition de « Terminé » et ses critères d'acceptation."
      },
      {
        "prompt": "Un fournisseur propose de réduire son prix si vous signez sans période d'essai. Que faites-vous ?",
        "options": [
          "Évaluer le risque de ne pas tester avec les achats et décider selon l'intérêt du projet.",
          "Refuser sans analyse.",
          "Signer et tester quand même en cachette.",
          "Signer, l'économie est intéressante."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R5",
        "explanation": "On évalue le risque avec les achats avant de décider. D prend un risque sans analyse. B refuse sans analyse. C est malhonnête."
      },
      {
        "prompt": "Une partie de l'équipe travaille en télétravail et se sent exclue des décisions prises au bureau. Que faites-vous ?",
        "options": [
          "Organiser les réunions et les décisions de façon inclusive (outils partagés, réunions hybrides structurées, décisions documentées).",
          "Prendre les décisions sans les télétravailleurs.",
          "Ignorer la remarque.",
          "Imposer le retour au bureau."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P3",
        "explanation": "Le leader crée un environnement inclusif pour tous les membres, quel que soit leur lieu de travail. D et B excluent. C ignore le problème."
      },
      {
        "prompt": "Votre organisation demande d'évaluer l'empreinte environnementale du produit dès sa conception. Quelle démarche est la plus adaptée ?",
        "options": [
          "Attendre la fin du projet.",
          "Confier le sujet au service communication.",
          "Ignorer la demande si le budget est serré.",
          "Intégrer des critères d'écoconception dans les exigences et les revues de conception."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N8",
        "explanation": "La durabilité s'intègre dès la conception, dans les exigences et les revues. A est trop tard. B la réduit à de la communication. C l'abandonne."
      },
      {
        "prompt": "Un risque a été accepté passivement. Il se produit. Que faites-vous ?",
        "options": [
          "Revenir sur la décision d'acceptation.",
          "Rien, il était accepté.",
          "Traiter les conséquences comme un problème, en utilisant si besoin la réserve prévue, et documenter.",
          "Blâmer la personne qui a accepté le risque."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N4",
        "explanation": "Un risque réalisé devient un problème. On traite les conséquences, éventuellement avec la réserve prévue, et on documente. B ignore les conséquences. A ne sert plus à rien. D ne règle rien."
      },
      {
        "prompt": "Associez chaque terme à sa définition.",
        "options": [
          "Le plus long chemin du réseau, qui détermine la durée minimale du projet.",
          "Retard possible d'une activité sans retarder la fin du projet.",
          "Retard possible d'une activité sans retarder le début au plus tôt de l'activité suivante."
        ],
        "items": [
          "Marge totale",
          "Marge libre",
          "Chemin critique"
        ],
        "correct": [
          "B",
          "C",
          "A"
        ],
        "code": "R8",
        "explanation": "La marge totale protège la date de fin. La marge libre protège le début de l'activité suivante. Le chemin critique est le plus long chemin du réseau."
      },
      {
        "prompt": "Votre sponsor vous dit : « Je veux juste le résultat, ne me dérangez pas. » Il doit pourtant valider des décisions clés. Que faites-vous ?",
        "options": [
          "Escalader à son supérieur.",
          "Convenir avec lui d'un format court et de moments précis pour les décisions qui relèvent de lui.",
          "Prendre les décisions à sa place.",
          "Ne plus le contacter."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P4",
        "explanation": "On adapte l'engagement au style du sponsor, sans lui retirer ses décisions. C dépasse votre autorité. D et A nuisent à la relation."
      },
      {
        "prompt": "Une étude montre que 70 % des défauts viennent de 3 causes. Quel outil a probablement été utilisé ?",
        "options": [
          "Le burndown chart.",
          "Le diagramme de Gantt.",
          "La matrice RACI.",
          "Le diagramme de Pareto."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R7",
        "explanation": "Le diagramme de Pareto montre que quelques causes produisent la majorité des effets (règle des 80/20)."
      },
      {
        "prompt": "Vous apprenez qu'un membre de l'équipe a un lien familial avec le dirigeant d'un fournisseur en compétition. Que faites-vous ?",
        "options": [
          "Annuler la consultation.",
          "L'exclure du projet.",
          "Rien, cela ne regarde pas le projet.",
          "Lui demander de déclarer le conflit d'intérêts et l'écarter du processus de sélection."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N2",
        "explanation": "Un conflit d'intérêts se déclare et la personne s'écarte de la décision concernée. C ignore le problème. B et A sont disproportionnés."
      },
      {
        "prompt": "Le projet est en phase de clôture. L'équipe veut partir sur d'autres projets avant la fin de l'archivage. Que faites-vous ?",
        "options": [
          "Laisser partir l'équipe et archiver seul plus tard.",
          "Planifier avec l'équipe les dernières activités de clôture et leur durée, en accord avec les managers des ressources.",
          "Ne pas archiver.",
          "Empêcher l'équipe de partir."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R10",
        "explanation": "La clôture se planifie avec l'équipe et les managers des ressources. A risque de perdre des informations. D est irréaliste. C va contre les bonnes pratiques."
      },
      {
        "prompt": "Une partie prenante très enthousiaste promet aux utilisateurs des fonctionnalités qui ne sont pas dans le périmètre. Que faites-vous ?",
        "options": [
          "La laisser faire.",
          "Rencontrer la partie prenante pour réaligner le message sur le périmètre validé, et clarifier la communication auprès des utilisateurs.",
          "Ajouter les fonctionnalités.",
          "La retirer de la liste des parties prenantes."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P5",
        "explanation": "On réaligne le message de la partie prenante sur le périmètre validé et on clarifie la communication. C crée une dérive du périmètre. A laisse grandir des attentes fausses. D ne règle rien."
      },
      {
        "prompt": "Votre équipe agile termine régulièrement ses sprints avec du travail non fini. Quelle est la cause probable la plus fréquente ?",
        "options": [
          "L'équipe s'engage sur plus que sa capacité réelle ou les histoires sont trop grosses.",
          "L'équipe est paresseuse.",
          "Le Scrum Master ne contrôle pas assez.",
          "Les sprints sont trop longs."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R8",
        "explanation": "Le travail non fini vient souvent d'un engagement au-delà de la capacité ou d'histoires trop grosses. B juge sans analyse. D n'est pas la cause typique. C va contre l'auto-organisation."
      },
      {
        "prompt": "Un nouveau concurrent lance un produit similaire au vôtre, moins cher. Votre projet est à mi-parcours. Que faites-vous ?",
        "options": [
          "Arrêter le projet immédiatement.",
          "Copier le concurrent.",
          "Informer le sponsor et le PO, analyser l'impact sur la valeur du projet et proposer d'éventuels ajustements de périmètre ou de priorité.",
          "Continuer sans changement."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N8",
        "explanation": "Un changement du marché se traite par l'analyse de la valeur avec le sponsor et le PO. D ignore le contexte. B copie sans analyse. A est prématuré."
      },
      {
        "prompt": "Vous prenez la direction d'une équipe qui vient d'être constituée. Les membres ne se connaissent pas. Quelle est la priorité ?",
        "options": [
          "Laisser chacun travailler de son côté.",
          "Fixer des objectifs individuels de performance.",
          "Organiser un lancement d'équipe : présentation, objectifs, rôles et accords de fonctionnement.",
          "Distribuer les tâches immédiatement."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P3",
        "explanation": "Une équipe nouvelle a besoin d'un lancement qui crée les bases : objectifs, rôles et accords. D et B passent à côté de la construction de l'équipe. A ne crée pas d'équipe."
      },
      {
        "prompt": "Deux experts techniques ont un désaccord sur l'architecture. Le délai ne permet pas une longue discussion et la décision peut être revue plus tard. Quelle approche est acceptable ?",
        "options": [
          "Remplacer l'un des experts.",
          "Ignorer le désaccord.",
          "Laisser le désaccord se régler tout seul.",
          "Le compromis ou une décision rapide avec une date de réexamen."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P2",
        "explanation": "Quand le temps presse et que la décision est réversible, un compromis ou une décision rapide avec une date de réexamen est acceptable. B et C laissent le conflit actif. A est disproportionné."
      },
      {
        "prompt": "Un client exige un niveau de qualité supérieur à celui prévu au contrat, sans payer plus. Que faites-vous ?",
        "options": [
          "Clarifier avec lui les exigences contractuelles et, s'il le souhaite, proposer une demande de changement avec son coût.",
          "Refuser toute discussion.",
          "Baisser la qualité pour compenser.",
          "Accepter pour garder une bonne relation."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P6",
        "explanation": "On clarifie le contrat et on propose une voie formelle si le client veut plus. D crée du « gold plating » non payé. B nuit à la relation. C est contraire à l'éthique."
      },
      {
        "prompt": "Votre équipe travaille sur un produit utilisé par des personnes âgées. Comment mieux comprendre leurs besoins ?",
        "options": [
          "Demander à l'équipe d'imaginer leurs besoins.",
          "Copier un produit concurrent.",
          "Impliquer des utilisateurs représentatifs (entretiens, tests utilisateurs, observation).",
          "Attendre leurs plaintes après la livraison."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P6",
        "explanation": "Impliquer des utilisateurs représentatifs donne une compréhension réelle des besoins. A et B reposent sur des suppositions. D est trop tard."
      },
      {
        "prompt": "Un expert clé va partir à la retraite dans 6 mois. Il est le seul à connaître un ancien système que votre projet doit remplacer. Que faites-vous ?",
        "options": [
          "Attendre son départ.",
          "Planifier dès maintenant le transfert de connaissances (entretiens, documentation, binômage) et l'intégrer au plan.",
          "Recruter un expert externe plus tard.",
          "Lui demander de rester."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P7",
        "explanation": "Le transfert de connaissances se planifie tôt, quand l'expert est encore là. A et C attendent trop. D n'est pas réaliste."
      },
      {
        "prompt": "Quelles pratiques améliorent la communication dans une équipe agile ?",
        "options": [
          "Une communication uniquement par e-mail.",
          "Une équipe colocalisée ou des outils de collaboration partagés.",
          "Des radiateurs d'information visibles par tous.",
          "Des rapports écrits hebdomadaires obligatoires pour chaque membre.",
          "Des réunions sans ordre du jour."
        ],
        "items": [],
        "correct": [
          "B",
          "C"
        ],
        "code": "P8",
        "explanation": "La proximité (physique ou outillée) et les radiateurs d'information améliorent la communication. D, E et A alourdissent ou appauvrissent les échanges."
      },
      {
        "prompt": "Lors du recueil des exigences, les utilisateurs ont du mal à décrire ce qu'ils veulent. Quelle technique est la plus adaptée ?",
        "options": [
          "Utiliser des prototypes ou des maquettes pour recueillir des retours concrets.",
          "Attendre qu'ils sachent ce qu'ils veulent.",
          "Leur envoyer un questionnaire de 50 questions.",
          "Rédiger les exigences à leur place."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R2",
        "explanation": "Les prototypes aident les utilisateurs à réagir à du concret. C est lourd et peu efficace. D impose sans valider. B est passif."
      },
      {
        "prompt": "Votre plan de management de projet prévoit un rapport mensuel. Le sponsor demande un point chaque semaine. Que faites-vous ?",
        "options": [
          "Refuser, le plan est approuvé.",
          "Comprendre son besoin, adapter le plan de communication et l'informer de la mise à jour.",
          "Envoyer le rapport mensuel chaque semaine.",
          "Demander à l'équipe de faire ce point à votre place."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P8",
        "explanation": "Le plan de communication évolue avec les besoins des parties prenantes. A est rigide. C n'a pas de sens. D délègue sans raison."
      },
      {
        "prompt": "L'équipe hésite à vous signaler les mauvaises nouvelles. Elle vous informe des problèmes au dernier moment. Quelle est la cause probable et que faites-vous ?",
        "options": [
          "Rien à faire, c'est normal.",
          "L'équipe ne se sent pas en sécurité. Vous montrez que les mauvaises nouvelles sont bienvenues et traitées sans blâme.",
          "L'équipe est paresseuse. Vous renforcez le contrôle.",
          "L'équipe manque de compétences. Vous la formez."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P3",
        "explanation": "Une équipe qui cache les problèmes manque de sécurité psychologique. Le leader montre que les mauvaises nouvelles sont traitées sans blâme. D et C se trompent de cause. A est passif."
      },
      {
        "prompt": "Un membre de l'équipe et un sous-traitant se disputent régulièrement sur la qualité des livrables. Que faites-vous ?",
        "options": [
          "Donner raison au membre de l'équipe.",
          "Les laisser régler cela.",
          "Revenir avec eux aux critères de qualité et d'acceptation convenus, et faciliter un accord sur leur application.",
          "Changer de sous-traitant."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P2",
        "explanation": "Revenir aux critères convenus donne une base objective au désaccord. A prend parti. D est prématuré. B laisse le conflit grandir."
      },
      {
        "prompt": "Un client vous demande d'ajouter une fonctionnalité « indispensable » juste avant la livraison finale d'un projet prédictif. Que faites-vous ?",
        "options": [
          "Retarder la livraison sans le dire.",
          "Analyser l'impact, présenter les options (livrer puis ajouter, décaler) et suivre le processus de changement.",
          "Refuser immédiatement.",
          "L'ajouter pour lui faire plaisir."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R2",
        "explanation": "On analyse l'impact et on présente des options dans le processus de changement. D et A contournent le processus. C refuse sans analyse."
      },
      {
        "prompt": "Vous animez une réunion de lancement. Quel est son objectif principal ?",
        "options": [
          "Signer les contrats fournisseurs.",
          "Aligner les parties prenantes sur les objectifs, les rôles, la gouvernance et les prochaines étapes.",
          "Présenter le planning détaillé de chaque tâche.",
          "Évaluer les compétences de l'équipe."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P1",
        "explanation": "La réunion de lancement aligne tout le monde sur les objectifs, les rôles et la gouvernance. Les autres options ne sont pas son but principal."
      },
      {
        "prompt": "Associez chaque style de leadership à la situation la plus adaptée.",
        "options": [
          "Une équipe expérimentée et autonome.",
          "Une équipe nouvelle, face à une urgence.",
          "Une équipe motivée qui développe ses compétences."
        ],
        "items": [
          "Directif",
          "Coach",
          "Délégatif"
        ],
        "correct": [
          "B",
          "C",
          "A"
        ],
        "code": "P3",
        "explanation": "Le style directif convient à l'urgence ou à une équipe débutante. Le coaching aide une équipe motivée qui progresse. La délégation convient à une équipe autonome."
      },
      {
        "prompt": "Une partie prenante influente répand des rumeurs négatives sur le projet. Que faites-vous ?",
        "options": [
          "L'ignorer.",
          "Demander au sponsor de la sanctionner.",
          "La rencontrer pour comprendre ses inquiétudes et lui donner une information exacte.",
          "Répondre publiquement aux rumeurs."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P4",
        "explanation": "On traite la cause en rencontrant la personne et en donnant une information exacte. D expose le conflit. A laisse les rumeurs grandir. B est disproportionné."
      },
      {
        "prompt": "Une erreur d'estimation importante est découverte : le coût d'un lot sera 25 % plus élevé. Que faites-vous en premier ?",
        "options": [
          "Demander à l'équipe de travailler gratuitement.",
          "Réduire la qualité du lot.",
          "Cacher l'écart en espérant le rattraper.",
          "Analyser l'écart et ses causes, mettre à jour les prévisions et informer le sponsor avec des options."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R6",
        "explanation": "On analyse, on met à jour les prévisions et on informe le sponsor avec des options. C est contraire à la transparence. B et A ne sont pas acceptables."
      },
      {
        "prompt": "L'organisation impose une revue de conformité avant chaque mise en production. L'équipe agile voit cela comme un frein. Que faites-vous ?",
        "options": [
          "Contourner la revue.",
          "Supprimer les mises en production fréquentes.",
          "Demander une exemption permanente.",
          "Travailler avec les responsables de la conformité pour intégrer la revue dans le flux (critères connus à l'avance, revue plus tôt, automatisation)."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N2",
        "explanation": "On intègre la conformité dans le flux agile avec les responsables concernés. A et C contournent les règles. B sacrifie la valeur de l'agile."
      },
      {
        "prompt": "Quel est le rôle principal d'un PMO de type « soutien » ?",
        "options": [
          "Approuver tous les budgets.",
          "Diriger directement les projets.",
          "Fournir des modèles, des bonnes pratiques et des formations aux projets.",
          "Remplacer le sponsor."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N1",
        "explanation": "Un PMO de soutien fournit des modèles, des pratiques et des formations. Un PMO directif dirige les projets."
      },
      {
        "prompt": "Votre équipe a commis une erreur qui a coûté une journée de travail au client. Le client est mécontent. Que faites-vous ?",
        "options": [
          "Attendre que le client oublie.",
          "Reconnaître l'erreur, expliquer les mesures de correction et de prévention, et suivre la relation.",
          "Minimiser l'erreur.",
          "Rejeter la faute sur un membre de l'équipe."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P6",
        "explanation": "Reconnaître l'erreur et montrer les mesures prises renforce la confiance. D est injuste. C et A nuisent à la relation."
      },
      {
        "prompt": "Pour estimer un nouveau projet, vous utilisez la durée d'un projet similaire réalisé l'an dernier. Quelle technique utilisez-vous ?",
        "options": [
          "L'estimation à trois points.",
          "L'estimation par analogie.",
          "L'estimation ascendante.",
          "L'estimation paramétrique."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R8",
        "explanation": "L'estimation par analogie s'appuie sur un projet similaire. La paramétrique utilise une relation statistique (par exemple, coût par m²)."
      },
      {
        "prompt": "Un membre de l'équipe demande à suivre une formation qui l'absentera 3 jours pendant une période chargée. Que faites-vous ?",
        "options": [
          "Lui dire d'y aller sur ses congés.",
          "Accepter sans regarder l'impact.",
          "Refuser sans discussion.",
          "Discuter avec lui de l'intérêt de la formation et du calendrier, et chercher une date ou une organisation qui protège le projet."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R4",
        "explanation": "On concilie le développement des personnes et les besoins du projet par le dialogue. C et A démotivent. B ignore l'impact."
      },
      {
        "prompt": "Vous gérez un projet hybride. La partie matérielle suit un plan prédictif, la partie logicielle des sprints. Comment suivre l'avancement global ?",
        "options": [
          "Combiner les jalons du plan et les indicateurs agiles (burnup, incréments livrés) dans un tableau de bord commun.",
          "Uniquement avec la vélocité.",
          "Ne pas suivre la partie logicielle.",
          "Uniquement avec le diagramme de Gantt."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R9",
        "explanation": "En hybride, on combine les indicateurs des deux approches dans un tableau de bord commun. D et B ne couvrent qu'une partie. C ignore une partie du projet."
      },
      {
        "prompt": "Une partie prenante externe vous demande des informations confidentielles sur le budget du projet. Que faites-vous ?",
        "options": [
          "Les lui donner.",
          "Lui donner des chiffres approximatifs.",
          "Vérifier son droit d'accès selon les règles de l'organisation et ne partager que ce qui est autorisé.",
          "Refuser tout contact."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N2",
        "explanation": "On respecte les règles de confidentialité et les droits d'accès. A et B les violent. D nuit à la relation sans raison."
      },
      {
        "prompt": "La qualité d'un livrable baisse depuis l'arrivée d'un nouvel outil. Quelle est la meilleure première action ?",
        "options": [
          "Ajouter des contrôles supplémentaires.",
          "Analyser les causes avec l'équipe (formation, paramétrage, processus) avant de décider.",
          "Revenir à l'ancien outil immédiatement.",
          "Blâmer le fournisseur de l'outil."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R7",
        "explanation": "On analyse les causes avant d'agir. C décide sans analyse. A traite le symptôme. D cherche un coupable."
      },
      {
        "prompt": "Quelles situations relèvent du registre des problèmes ?",
        "options": [
          "Une hausse des prix est possible.",
          "Un membre clé est absent pour maladie depuis une semaine.",
          "Un fournisseur pourrait faire faillite l'an prochain.",
          "Un serveur de test est en panne depuis hier.",
          "Une loi pourrait changer dans deux ans."
        ],
        "items": [],
        "correct": [
          "B",
          "D"
        ],
        "code": "N4",
        "explanation": "Un problème est un fait présent : la panne et l'absence. Les autres situations sont des risques futurs."
      },
      {
        "prompt": "Un membre de l'équipe vous demande de l'aide pour progresser vers un poste de chef de projet. Que faites-vous ?",
        "options": [
          "Lui donner tout de suite la direction du projet.",
          "Lui dire que ce n'est pas votre rôle.",
          "Lui conseiller de changer d'entreprise.",
          "L'accompagner : lui confier des responsabilités progressives et des retours réguliers."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P3",
        "explanation": "Développer les personnes fait partie du leadership. On donne des responsabilités progressives et des retours. B et C ne soutiennent pas la personne. A est imprudent."
      },
      {
        "prompt": "Le CPI de votre projet est de 1,2 depuis trois mois. Que pouvez-vous conclure en premier ?",
        "options": [
          "Le projet est en retard.",
          "Le projet est parfaitement géré.",
          "Le projet coûte moins que prévu, mais il faut vérifier si les estimations initiales étaient surévaluées ou si des travaux ont été oubliés.",
          "Il faut dépenser le surplus."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R6",
        "explanation": "Un CPI durablement élevé est une bonne nouvelle à vérifier : estimations trop larges ou travaux oubliés. B conclut trop vite. A confond avec le SPI. D n'a pas de sens."
      },
      {
        "prompt": "Vous travaillez avec une équipe dans un pays où les décisions se prennent après de longues consultations. Votre siège exige des décisions rapides. Que faites-vous ?",
        "options": [
          "Laisser l'équipe locale décider à son rythme sans informer le siège.",
          "Imposer le rythme du siège.",
          "Prendre toutes les décisions vous-même.",
          "Expliquer les différences de fonctionnement aux deux parties et convenir d'un processus de décision réaliste."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P5",
        "explanation": "On aligne les attentes des deux parties en rendant visibles les différences culturelles et en convenant d'un processus. B et A ignorent une partie. C retire la décision aux bonnes personnes."
      },
      {
        "prompt": "Un nouveau règlement oblige à conserver certaines données 10 ans. Votre produit les supprime après 2 ans. Que faites-vous ?",
        "options": [
          "Attendre une sanction.",
          "Rien, le produit est déjà livré.",
          "Analyser l'impact, créer une demande de changement et prioriser la mise en conformité.",
          "Modifier la configuration sans validation."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N8",
        "explanation": "Une nouvelle obligation légale demande une analyse et une mise en conformité priorisée. B et A exposent l'organisation. D contourne le processus."
      },
      {
        "prompt": "Pendant la revue de sprint, les parties prenantes ne donnent aucun retour. Que faites-vous ?",
        "options": [
          "Supprimer la revue.",
          "Continuer sans changer.",
          "Envoyer une vidéo à la place.",
          "Revoir le format avec le PO : démonstrations concrètes, questions ciblées, bonnes personnes invitées."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R3",
        "explanation": "Le PO et le Scrum Master adaptent le format pour obtenir des retours utiles. A supprime l'inspection. B ne change rien. C réduit l'échange."
      },
      {
        "prompt": "Vous apprenez qu'une autre équipe de l'organisation a déjà résolu un problème technique similaire au vôtre. Que faites-vous ?",
        "options": [
          "Demander à l'autre équipe de faire le travail.",
          "Résoudre le problème seul pour garder le mérite.",
          "Ignorer l'information.",
          "Contacter cette équipe pour profiter de son expérience et documenter ce que vous apprenez."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P7",
        "explanation": "Utiliser l'expérience d'autres équipes et documenter ce qu'on apprend est au cœur du transfert de connaissances. B et C gaspillent un savoir existant. A n'est pas approprié."
      },
      {
        "prompt": "Votre projet a un BAC de 400 000 €. EV = 160 000 €, AC = 200 000 €. Si la performance des coûts actuelle se maintient, combien coûtera encore le travail restant (ETC) ?",
        "options": [
          "240 000 €",
          "300 000 €",
          "500 000 €",
          "200 000 €"
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R6",
        "explanation": "CPI = 160 / 200 = 0,8. EAC = BAC / CPI = 400 000 / 0,8 = 500 000 €. ETC = EAC − AC = 500 000 − 200 000 = 300 000 €. C est l'EAC, pas l'ETC. A est le travail restant au coût budgété."
      },
      {
        "prompt": "Un risque a été identifié mais son responsable n'a jamais été désigné. Le déclencheur apparaît. Que faites-vous ?",
        "options": [
          "Attendre que quelqu'un réagisse.",
          "Escalader au sponsor.",
          "Supprimer le risque du registre.",
          "Désigner immédiatement un responsable, lancer la réponse prévue et corriger la faille dans le processus."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N5",
        "explanation": "Chaque risque doit avoir un responsable. On en désigne un, on lance la réponse et on corrige le processus. A et C laissent le risque se réaliser. B escalade sans agir."
      },
      {
        "prompt": "Quelles stratégies s'appliquent aux menaces ?",
        "options": [
          "Partager.",
          "Transférer.",
          "Améliorer.",
          "Éviter.",
          "Exploiter."
        ],
        "items": [],
        "correct": [
          "B",
          "D"
        ],
        "code": "N5",
        "explanation": "Les stratégies pour les menaces sont éviter, atténuer, transférer, accepter et escalader. Exploiter, améliorer et partager sont des stratégies pour les opportunités."
      },
      {
        "prompt": "Votre organisation adopte une nouvelle politique de sécurité informatique en cours de projet. Elle impose l'authentification forte sur tous les outils. Que faites-vous ?",
        "options": [
          "L'appliquer uniquement à la fin du projet.",
          "Demander une dérogation sans analyse.",
          "Analyser l'impact sur le produit et les outils du projet, planifier la mise en conformité et informer les parties prenantes.",
          "Ignorer la politique."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N2",
        "explanation": "Une nouvelle politique interne se traite par l'analyse d'impact, la planification et l'information. A repousse la conformité. B et D contournent la règle."
      },
      {
        "prompt": "Une demande de changement est soumise. Quelle est la bonne séquence ?",
        "options": [
          "Approuver, puis informer le demandeur.",
          "Analyser l'impact, soumettre à la décision du comité compétent, puis mettre en œuvre si approuvé et mettre à jour les documents.",
          "Mettre en œuvre, puis analyser l'impact.",
          "Informer l'équipe, puis la laisser décider."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N3",
        "explanation": "On analyse l'impact, on soumet à la décision, puis on met en œuvre et on met à jour. C inverse l'ordre. A décide sans analyse. D contourne la gouvernance."
      },
      {
        "prompt": "L'équipe bute sur un problème technique depuis plusieurs jours. Personne ne trouve la cause. Quelle approche est la plus adaptée ?",
        "options": [
          "Attendre que le problème disparaisse.",
          "Changer de technologie immédiatement.",
          "Demander à chacun de chercher seul.",
          "Organiser une séance d'analyse des causes (diagramme d'Ishikawa, 5 pourquoi) avec les personnes concernées."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N4",
        "explanation": "Une analyse structurée des causes avec les bonnes personnes débloque un problème complexe. C isole les efforts. A est passif. B décide sans connaître la cause."
      },
      {
        "prompt": "Votre organisation lance un vaste plan de réorganisation. Votre projet en est l'un des leviers. Les salariés sont inquiets. Que faites-vous ?",
        "options": [
          "Accélérer le projet pour finir vite.",
          "Éviter de parler de la réorganisation.",
          "Coordonner avec la direction du changement une communication claire et régulière, et prévoir des moments d'écoute.",
          "Laisser les managers gérer seuls."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N7",
        "explanation": "Dans un changement organisationnel, la communication claire et l'écoute réduisent l'inquiétude. B et D laissent la rumeur grandir. A ignore l'impact humain."
      },
      {
        "prompt": "Le comité de pilotage n'a jamais défini de seuils d'escalade. Chaque petit problème remonte au sponsor. Que faites-vous ?",
        "options": [
          "Proposer au comité des seuils clairs (coût, délai, risque) qui précisent ce que vous pouvez décider seul.",
          "Continuer ainsi.",
          "Décider de tout seul.",
          "Ne plus rien remonter."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N1",
        "explanation": "Des seuils d'escalade clairs font partie d'une bonne gouvernance. B surcharge le sponsor. D et C suppriment le contrôle."
      },
      {
        "prompt": "Votre équipe pratique les rétrospectives, mais les actions décidées ne sont jamais réalisées. Que faites-vous ?",
        "options": [
          "Choisir vous-même les actions.",
          "Supprimer les rétrospectives.",
          "Limiter le nombre d'actions, leur donner un responsable et les suivre au début de la rétrospective suivante.",
          "Rendre les rétrospectives plus longues."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N6",
        "explanation": "Des actions peu nombreuses, avec un responsable et un suivi, rendent l'amélioration réelle. B supprime l'amélioration. A retire la décision à l'équipe. D ne règle pas le problème."
      },
      {
        "prompt": "Un événement géopolitique bloque l'importation d'un composant essentiel. Que faites-vous en premier ?",
        "options": [
          "Commander le composant auprès d'un fournisseur non vérifié.",
          "Attendre la fin de la crise.",
          "Évaluer l'impact, chercher des alternatives (autres fournisseurs, conception) et présenter des options au sponsor.",
          "Arrêter le projet."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N8",
        "explanation": "On analyse l'impact et on cherche des alternatives, puis on présente des options. D et B sont passifs ou disproportionnés. A crée un nouveau risque."
      },
      {
        "prompt": "Quel est le rôle du chef de projet dans la gestion des bénéfices ?",
        "options": [
          "Mesurer uniquement les coûts.",
          "Garantir seul tous les bénéfices après la fin du projet.",
          "Livrer les produits qui permettent les bénéfices, suivre les indicateurs prévus et faciliter le transfert au propriétaire des bénéfices.",
          "Aucun, ce n'est pas son rôle."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R3",
        "explanation": "Le chef de projet livre ce qui permet les bénéfices, suit les indicateurs et facilite le transfert au propriétaire des bénéfices. B est irréaliste. D et A sont trop limités."
      },
      {
        "prompt": "Un nouveau membre de l'équipe ne connaît pas la méthode agile utilisée. Que faites-vous ?",
        "options": [
          "Lui proposer une courte formation et un accompagnement par un membre expérimenté.",
          "Lui confier uniquement de la documentation.",
          "Changer de méthode.",
          "Le laisser apprendre seul."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P7",
        "explanation": "La formation et l'accompagnement par un pair accélèrent l'intégration. D et B laissent la personne seule. C est disproportionné."
      },
      {
        "prompt": "Pendant l'exécution, vous découvrez que des tâches prévues dans la WBS ne sont plus nécessaires. Que faites-vous ?",
        "options": [
          "Analyser l'impact et suivre le processus de changement pour mettre à jour le périmètre.",
          "Les garder quand même.",
          "Les supprimer sans rien dire.",
          "Les remplacer par d'autres tâches."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R2",
        "explanation": "Toute modification du périmètre de référence passe par le processus de changement, même une suppression. C crée un écart non documenté. B gaspille des ressources. D change sans contrôle."
      },
      {
        "prompt": "Associez chaque estimation à sa description.",
        "options": [
          "À partir d'un projet passé similaire.",
          "À partir d'une relation statistique (par exemple, coût par unité).",
          "En additionnant les estimations détaillées de chaque élément de la WBS."
        ],
        "items": [
          "Estimation ascendante (bottom-up)",
          "Estimation paramétrique",
          "Estimation par analogie"
        ],
        "correct": [
          "C",
          "B",
          "A"
        ],
        "code": "R6",
        "explanation": "L'ascendante additionne les éléments détaillés. La paramétrique utilise une relation statistique. L'analogie compare avec un projet similaire."
      },
      {
        "prompt": "Votre organisation applique les principes ESG (environnement, social, gouvernance). Votre projet de logistique peut choisir entre deux transporteurs : l'un moins cher, l'autre beaucoup moins émetteur de CO₂. Que faites-vous ?",
        "options": [
          "Laisser le service achats décider sans critères.",
          "Prendre le moins cher sans analyse.",
          "Comparer les options selon les critères de l'organisation (coût, impact environnemental, risques) et faire valider le choix par la gouvernance.",
          "Prendre le moins émetteur sans regarder le coût."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N8",
        "explanation": "La durabilité s'intègre dans les décisions par des critères explicites validés par la gouvernance. B et D ne regardent qu'un critère. A décide sans cadre."
      },
      {
        "prompt": "Un livrable doit être accepté par un comité. La réunion du comité est annulée deux fois. Le projet est bloqué. Que faites-vous ?",
        "options": [
          "Continuer en ignorant l'acceptation.",
          "Informer le sponsor de l'impact du blocage et proposer une solution (validation écrite, délégation, nouvelle date ferme).",
          "Considérer le livrable comme accepté.",
          "Arrêter le projet."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N4",
        "explanation": "On rend visible l'impact du blocage et on propose une solution. C et A contournent l'acceptation. D est disproportionné."
      },
      {
        "prompt": "Quelle est la meilleure définition d'un « incrément » en Scrum ?",
        "options": [
          "La somme des éléments terminés pendant le sprint, utilisable et conforme à la définition de « Terminé ».",
          "Un rapport d'avancement.",
          "Une liste de tâches à faire.",
          "Un document de conception."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R3",
        "explanation": "L'incrément est la somme des éléments terminés, utilisable et conforme à la définition de « Terminé »."
      },
      {
        "prompt": "Votre projet a un risque de 20 % de perdre 100 000 € et une opportunité de 40 % de gagner 50 000 €. Quelle est la valeur monétaire attendue (EMV) combinée de ces deux événements ?",
        "options": [
          "40 000 €",
          "20 000 €",
          "150 000 €",
          "0 €"
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N5",
        "explanation": "EMV du risque = 0,2 × −100 000 = −20 000 €. EMV de l'opportunité = 0,4 × 50 000 = +20 000 €. Total = 0 €."
      },
      {
        "prompt": "Un sous-traitant change d'équipe sans vous prévenir. Les nouveaux intervenants ne connaissent pas le projet. Que faites-vous ?",
        "options": [
          "Rappeler au sous-traitant ses obligations contractuelles, demander une passation et suivre la qualité de près.",
          "Former vous-même les nouveaux intervenants gratuitement.",
          "Ignorer le changement.",
          "Résilier le contrat immédiatement."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R5",
        "explanation": "On fait respecter le contrat et on demande une passation. C ignore un risque. D est prématuré. B fait payer l'organisation."
      },
      {
        "prompt": "Votre équipe est stressée par une échéance serrée. Une rumeur circule sur des licenciements. Que faites-vous ?",
        "options": [
          "Accélérer le travail pour détourner l'attention.",
          "Ignorer la rumeur.",
          "Démentir la rumeur sans savoir.",
          "Vous renseigner auprès de la direction et partager avec l'équipe l'information disponible, honnêtement."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P3",
        "explanation": "L'honnêteté et la transparence renforcent la confiance, même en période d'incertitude. B et A laissent l'inquiétude grandir. C est malhonnête."
      },
      {
        "prompt": "Quelles actions aident à maîtriser la qualité d'un produit logiciel ?",
        "options": [
          "Supprimer les tests en cas de retard.",
          "Des tests automatisés intégrés au cycle de développement.",
          "Un seul test à la fin du projet.",
          "Des revues de code entre pairs.",
          "Laisser le client trouver les erreurs."
        ],
        "items": [],
        "correct": [
          "B",
          "D"
        ],
        "code": "R7",
        "explanation": "Les tests automatisés et les revues de code intègrent la qualité au processus. C, A et E repoussent la qualité ou la sacrifient."
      },
      {
        "prompt": "Vous constatez que la charge de travail est très inégale entre les membres. Certains sont surchargés, d'autres sous-utilisés. Que faites-vous ?",
        "options": [
          "Analyser la charge avec l'équipe et rééquilibrer en tenant compte des compétences.",
          "Retirer les sous-utilisés du projet.",
          "Demander aux surchargés de travailler plus vite.",
          "Rien, chacun a son rôle."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R4",
        "explanation": "On analyse et on rééquilibre en tenant compte des compétences. D ignore le problème. C épuise l'équipe. B retire des ressources utiles."
      },
      {
        "prompt": "Le sponsor approuve un changement qui ajoute 2 mois au projet. Que faites-vous ensuite ?",
        "options": [
          "Garder l'ancienne date dans les rapports.",
          "Demander à l'équipe de rattraper les 2 mois.",
          "Mettre à jour la référence de base de l'échéancier et les documents concernés, puis informer les parties prenantes.",
          "Rien, le sponsor a approuvé."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N3",
        "explanation": "Un changement approuvé met à jour la référence de base et les documents, puis on informe. D oublie les mises à jour. B ignore la décision. A est malhonnête."
      },
      {
        "prompt": "Une partie prenante change d'avis sur une décision déjà prise et validée. Que faites-vous ?",
        "options": [
          "Comprendre ce qui a changé, analyser l'impact et, si nécessaire, passer par le processus de changement.",
          "Ignorer sa demande.",
          "Appliquer immédiatement son nouvel avis.",
          "Refuser toute discussion."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P5",
        "explanation": "On comprend ce qui a changé et on suit le processus. C contourne le processus. D et B nuisent à la relation."
      },
      {
        "prompt": "Un projet est jugé non rentable lors d'une revue de phase. Quelle est la décision la plus responsable ?",
        "options": [
          "Recommander l'arrêt ou une réorientation, en s'appuyant sur la valeur future attendue et non sur les coûts passés.",
          "Réduire la qualité pour finir.",
          "Cacher les résultats.",
          "Continuer pour ne pas perdre l'argent déjà dépensé."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R10",
        "explanation": "Les coûts passés ne doivent pas guider la décision. On regarde la valeur future. D est le piège des coûts irrécupérables. C est malhonnête. B sacrifie la qualité."
      },
      {
        "prompt": "Pendant une revue de sprint, le client découvre qu'une fonctionnalité ne correspond pas à son besoin. Que se passe-t-il ?",
        "options": [
          "On annule le sprint suivant.",
          "L'équipe est sanctionnée.",
          "On la livre quand même.",
          "Le PO intègre le retour dans le backlog et le repriorise. C'est le but de la revue."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P6",
        "explanation": "La revue de sprint sert à recueillir ce type de retour. Le PO l'intègre au backlog. C ignore le client. B et A sont contre-productifs."
      },
      {
        "prompt": "Vous avez un conflit avec un autre chef de projet qui partage les mêmes ressources. Que faites-vous en premier ?",
        "options": [
          "Lui laisser toutes les ressources.",
          "Garder les ressources sans le consulter.",
          "Le rencontrer pour comparer les priorités, les calendriers et chercher un accord.",
          "Escalader au directeur des projets."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P2",
        "explanation": "On traite le conflit directement, au plus bas niveau, avec des faits. D escalade trop tôt. B et A ne cherchent pas d'accord."
      },
      {
        "prompt": "Votre projet est audité par une autorité externe. L'auditeur demande des documents. Que faites-vous ?",
        "options": [
          "Retarder l'audit.",
          "Fournir les documents demandés de façon complète et honnête, selon les règles de l'organisation.",
          "Demander à l'équipe de ne pas répondre.",
          "Ne fournir que les documents favorables."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N2",
        "explanation": "L'honnêteté et la transparence s'appliquent aux audits. D et C cachent des informations. A fait obstruction."
      },
      {
        "prompt": "Votre organisation veut améliorer la façon dont elle gère tous ses projets. Vous avez de bonnes pratiques à partager. Que faites-vous ?",
        "options": [
          "Attendre qu'on vous le demande.",
          "Les garder pour vous.",
          "Les publier sur un site externe.",
          "Les partager avec le PMO et les autres chefs de projet (retours d'expérience, modèles)."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N6",
        "explanation": "Partager les bonnes pratiques améliore l'organisation entière. B et A la privent de savoir. C peut violer la confidentialité."
      },
      {
        "prompt": "Une équipe fonctionnelle doit adopter le nouveau processus livré par votre projet. Les premiers retours montrent qu'elle continue d'utiliser l'ancien. Que faites-vous ?",
        "options": [
          "Signaler l'équipe à sa direction.",
          "Supprimer l'ancien processus sans prévenir.",
          "Considérer le projet comme terminé.",
          "Analyser les freins à l'adoption avec l'équipe, ajuster l'accompagnement (formation, soutien, relais) et suivre l'usage."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N7",
        "explanation": "L'adoption est un résultat attendu du projet : on analyse les freins et on ajuste l'accompagnement. C ignore les bénéfices. B force sans accompagner. A cherche un coupable."
      },
      {
        "prompt": "Le burnup de votre projet montre deux lignes : le travail total (périmètre) et le travail terminé. Depuis trois sprints, la ligne du périmètre monte aussi vite que celle du travail terminé. Que signifie cette situation ?",
        "options": [
          "L'équipe est très performante.",
          "Le projet sera terminé plus tôt.",
          "Le graphique est faux.",
          "Le périmètre augmente au même rythme que la production. La date de fin s'éloigne si rien ne change. Il faut en parler avec le PO."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R9",
        "explanation": "Un burnup où le périmètre monte au même rythme que le travail terminé montre que la date de fin s'éloigne. On en parle avec le PO pour décider.",
        "chart": "2-91"
      },
      {
        "prompt": "Un client exprime son mécontentement par e-mail, avec copie à votre direction. Que faites-vous ?",
        "options": [
          "Laisser votre direction répondre.",
          "Répondre par e-mail à tout le monde pour vous défendre.",
          "Ignorer l'e-mail.",
          "Appeler ou rencontrer le client pour comprendre le problème, puis répondre par écrit avec les actions convenues."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P6",
        "explanation": "Un échange direct permet de comprendre et d'apaiser. On confirme ensuite par écrit. B s'enferme dans une défense. A se décharge. C ignore le client."
      },
      {
        "prompt": "Votre équipe doit livrer un produit dont les exigences sont claires, mais la technologie est nouvelle pour elle. Quelle pratique réduit le plus le risque technique ?",
        "options": [
          "Commencer directement la production.",
          "Ignorer le risque.",
          "Réaliser une preuve de concept (spike) avant de s'engager sur la solution.",
          "Demander au client de choisir la technologie."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N5",
        "explanation": "Une preuve de concept réduit l'incertitude technique avant l'engagement. A prend un risque inutile. B l'ignore. D transfère une décision technique au client."
      },
      {
        "prompt": "Deux membres de l'équipe vous rapportent chacun une version différente d'un incident. Que faites-vous ?",
        "options": [
          "Croire le plus ancien.",
          "Ignorer l'incident.",
          "Réunir les faits (documents, journaux, témoins) et entendre les deux personnes avant de conclure.",
          "Sanctionner les deux."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P2",
        "explanation": "On s'appuie sur les faits et on entend les deux parties. A, D et B jugent sans information."
      },
      {
        "prompt": "Votre projet utilise un contrat à coûts remboursables. Quel est le principal point d'attention pour l'acheteur ?",
        "options": [
          "Réduire le périmètre.",
          "Aucun, le risque est chez le fournisseur.",
          "Négocier un prix fixe.",
          "Contrôler les coûts déclarés et la performance, car l'acheteur porte le risque de dépassement."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R5",
        "explanation": "En coûts remboursables, l'acheteur porte le risque. Il doit contrôler les coûts et la performance. B inverse la répartition du risque."
      },
      {
        "prompt": "Pendant la planification, l'équipe identifie 120 risques. Que faites-vous ?",
        "options": [
          "Les transférer à l'assureur.",
          "Garder seulement les 10 premiers et supprimer les autres.",
          "Les traiter tous avec le même niveau d'effort.",
          "Les prioriser par une analyse qualitative (probabilité et impact) pour concentrer les efforts sur les plus importants."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N5",
        "explanation": "L'analyse qualitative priorise les risques pour concentrer l'effort. C disperse l'effort. B supprime sans analyse. A n'est pas adapté à tous les risques."
      },
      {
        "prompt": "Le PO change les priorités du backlog après chaque revue de sprint. L'équipe est frustrée. Que faites-vous ?",
        "options": [
          "Ignorer la frustration.",
          "Expliquer à l'équipe que l'adaptation des priorités est normale en agile, et aider le PO à partager la vision et la feuille de route pour donner de la stabilité.",
          "Remplacer le PO.",
          "Interdire au PO de changer les priorités."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R3",
        "explanation": "En agile, les priorités s'adaptent. Une vision et une feuille de route partagées donnent de la stabilité. D va contre l'agile. A ignore l'équipe. C est disproportionné."
      },
      {
        "prompt": "Quels éléments sont des entrées utiles pour développer l'échéancier ?",
        "options": [
          "La liste des activités et leurs dépendances.",
          "Les comptes rendus de la fête de fin de projet.",
          "Les estimations de durée et la disponibilité des ressources.",
          "Le logo du projet.",
          "Le registre des leçons apprises de la clôture d'un autre projet uniquement."
        ],
        "items": [],
        "correct": [
          "A",
          "C"
        ],
        "code": "R8",
        "explanation": "L'échéancier se construit à partir des activités, des dépendances, des durées et de la disponibilité des ressources. Les leçons apprises en général sont utiles, mais E est trop restrictif. D et B ne servent pas."
      },
      {
        "prompt": "Votre projet a atteint ses objectifs, mais l'équipe a été épuisée par les heures supplémentaires. Que retenez-vous pour les leçons apprises ?",
        "options": [
          "Noter que l'équipe était trop lente.",
          "Rien, le projet a réussi.",
          "Documenter les causes de la surcharge et les pratiques à changer pour un rythme soutenable.",
          "Féliciter l'équipe et passer à autre chose."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N6",
        "explanation": "Les leçons apprises portent aussi sur les pratiques de travail. Un rythme soutenable est attendu. B et D passent à côté du problème. A blâme sans analyse."
      },
      {
        "prompt": "Un client demande des rapports plus fréquents. Cela prendrait du temps à l'équipe. Que faites-vous ?",
        "options": [
          "Demander à l'équipe de faire des rapports quotidiens.",
          "Comprendre le besoin derrière la demande et proposer un format efficace (tableau de bord partagé, revue courte).",
          "Refuser.",
          "Facturer chaque rapport."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P8",
        "explanation": "On cherche le besoin réel et un format efficace. C refuse sans dialogue. A surcharge l'équipe. D n'est pas une réponse adaptée."
      },
      {
        "prompt": "Lors d'une réunion, vous remarquez qu'un membre de l'équipe semble en désaccord mais ne dit rien. Que faites-vous ?",
        "options": [
          "Lui donner l'occasion de s'exprimer, en réunion ou en privé ensuite.",
          "Lui demander devant tout le monde pourquoi il fait cette tête.",
          "Considérer son silence comme un accord.",
          "Ignorer, il parlera s'il veut."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P3",
        "explanation": "Le leader encourage chacun à s'exprimer. D et C se trompent en supposant l'accord. B met la personne mal à l'aise."
      },
      {
        "prompt": "L'activité A dure 5 jours, B dure 3 jours et dépend de A, C dure 6 jours et dépend de A, D dure 2 jours et dépend de B et C. Quelle est la durée du projet ?",
        "options": [
          "16 jours",
          "10 jours",
          "13 jours",
          "11 jours"
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R8",
        "explanation": "Chemins : A-B-D = 5 + 3 + 2 = 10 jours. A-C-D = 5 + 6 + 2 = 13 jours. Le chemin critique est A-C-D : 13 jours."
      },
      {
        "prompt": "Votre sponsor vous demande de commencer le travail avant la signature de la charte. Que faites-vous ?",
        "options": [
          "Expliquer les risques de démarrer sans autorisation formelle et proposer d'accélérer la validation de la charte.",
          "Commencer en cachette.",
          "Refuser de travailler.",
          "Commencer immédiatement."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R1",
        "explanation": "La charte autorise formellement le projet. On explique le risque et on aide à accélérer la validation. D et B démarrent sans autorisation. C refuse sans dialogue."
      },
      {
        "prompt": "Vous identifiez que votre projet va générer beaucoup de déchets électroniques. Que faites-vous ?",
        "options": [
          "En parler seulement si quelqu'un pose la question.",
          "Rien, ce n'est pas dans le périmètre.",
          "Intégrer des exigences de recyclage ou de réemploi en lien avec la politique de l'organisation et les règles applicables.",
          "Jeter les déchets au plus vite."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N8",
        "explanation": "La durabilité et les règles environnementales s'intègrent aux exigences. B et A l'ignorent. D est contraire aux règles."
      },
      {
        "prompt": "Le Product Owner vous demande d'estimer la date de fin d'un backlog de 240 points. La vélocité moyenne est de 40 points par sprint de 2 semaines. Quelle est l'estimation la plus raisonnable ?",
        "options": [
          "On ne peut rien estimer en agile.",
          "12 semaines, avec une marge d'incertitude à préciser au fil des sprints.",
          "24 semaines.",
          "6 semaines."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R8",
        "explanation": "240 / 40 = 6 sprints, soit 12 semaines. On précise l'incertitude au fil des sprints. D oublie la durée du sprint. A est faux : l'agile permet de prévoir."
      },
      {
        "prompt": "Vous découvrez qu'un livrable important n'a pas de responsable clairement identifié. Que faites-vous ?",
        "options": [
          "Attendre que quelqu'un s'en occupe.",
          "Le retirer du périmètre.",
          "Le faire vous-même.",
          "Clarifier la responsabilité avec l'équipe et mettre à jour la matrice RACI."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R4",
        "explanation": "On clarifie la responsabilité avec l'équipe et on met à jour la RACI. C crée un goulot. A laisse un trou. B retire un livrable sans décision."
      },
      {
        "prompt": "Votre projet a un comité de contrôle des changements qui se réunit une fois par mois. Une demande urgente ne peut pas attendre. Que faites-vous ?",
        "options": [
          "Refuser la demande.",
          "Mettre en œuvre la demande sans approbation.",
          "Attendre le prochain comité.",
          "Utiliser la procédure d'urgence prévue par la gouvernance ou demander une réunion exceptionnelle."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N3",
        "explanation": "Une bonne gouvernance prévoit une procédure d'urgence. B contourne la gouvernance. A et C ignorent l'urgence."
      },
      {
        "prompt": "Un membre de l'équipe partage des idées innovantes mais ses collègues les rejettent sans les écouter. Que faites-vous ?",
        "options": [
          "L'affecter à un autre projet.",
          "Créer un cadre où toutes les idées sont écoutées et évaluées selon des critères partagés.",
          "Lui demander d'arrêter.",
          "Adopter toutes ses idées."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P3",
        "explanation": "Un climat où les idées sont écoutées et évaluées objectivement favorise l'innovation. C, D et A ne traitent pas la dynamique."
      },
      {
        "prompt": "Quel est l'objectif d'un registre des hypothèses ?",
        "options": [
          "Lister les tâches de l'équipe.",
          "Suivre les heures travaillées.",
          "Documenter les hypothèses et contraintes du projet pour les vérifier au fil du temps.",
          "Remplacer le registre des risques."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R1",
        "explanation": "Le registre des hypothèses documente les hypothèses et les contraintes pour les vérifier. Une hypothèse fausse peut devenir un risque ou un problème."
      },
      {
        "prompt": "Le sponsor vous demande pourquoi le projet a besoin d'une réserve de management. Quelle réponse est la plus juste ?",
        "options": [
          "Pour compenser les erreurs du chef de projet.",
          "Pour financer les risques identifiés.",
          "Pour payer les primes de l'équipe.",
          "Pour couvrir des imprévus non identifiés. Son utilisation demande une autorisation de la direction."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R6",
        "explanation": "La réserve de management couvre l'imprévu non identifié et son usage est autorisé par la direction. B décrit la contingence."
      },
      {
        "prompt": "Un défaut critique est découvert en production après la livraison. Que faites-vous en premier ?",
        "options": [
          "Chercher le responsable.",
          "Attendre la prochaine version.",
          "Contenir l'impact (correctif, contournement), informer les parties prenantes concernées, puis analyser la cause.",
          "Supprimer la fonctionnalité sans prévenir."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N4",
        "explanation": "On contient l'impact, on informe, puis on analyse la cause. A cherche un coupable avant d'agir. B laisse le problème. D manque de transparence."
      },
      {
        "prompt": "Associez chaque rôle à sa responsabilité principale.",
        "options": [
          "Maximiser la valeur du produit et prioriser le backlog.",
          "Financer le projet et soutenir ses objectifs dans l'organisation.",
          "Réaliser le travail et contribuer aux estimations.",
          "Coordonner le projet pour atteindre ses objectifs."
        ],
        "items": [
          "Sponsor",
          "Chef de projet",
          "Product Owner",
          "Membre de l'équipe"
        ],
        "correct": [
          "B",
          "D",
          "A",
          "C"
        ],
        "code": "P3",
        "explanation": "Le sponsor finance et soutient, le chef de projet coordonne, le PO maximise la valeur, l'équipe réalise et estime."
      },
      {
        "prompt": "Votre projet subit des retards dus à un service support interne qui ne traite pas vos demandes. Le service est surchargé. Que faites-vous ?",
        "options": [
          "Faire le travail du service vous-même.",
          "Envoyer des relances quotidiennes.",
          "Contourner le service.",
          "Rencontrer le responsable du service pour comprendre la situation et convenir de priorités, puis escalader si nécessaire."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N4",
        "explanation": "On traite l'obstacle au plus bas niveau, puis on escalade si nécessaire. C, B et A ne traitent pas la cause."
      },
      {
        "prompt": "Votre client est très satisfait d'une version intermédiaire. Il veut l'utiliser tout de suite, alors qu'elle n'a pas passé tous les tests de sécurité. Que faites-vous ?",
        "options": [
          "Refuser sans explication.",
          "La lui livrer pour lui faire plaisir.",
          "Expliquer les risques et proposer une date réaliste après les tests, ou un usage limité validé par la sécurité.",
          "Livrer et prévenir après."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P6",
        "explanation": "La sécurité ne se négocie pas, mais on cherche une solution avec le client. B et D prennent un risque. A nuit à la relation."
      },
      {
        "prompt": "Une technique de gestion des conflits consiste à mettre l'accent sur les points d'accord et à minimiser les différences. Comment s'appelle-t-elle ?",
        "options": [
          "L'apaisement (accommodement).",
          "La collaboration.",
          "Le retrait.",
          "L'imposition."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P2",
        "explanation": "L'apaisement met l'accent sur les accords et minimise les différences. Il préserve la relation à court terme sans résoudre la cause."
      },
      {
        "prompt": "Une partie prenante clé partira en congé pendant un mois au moment où une décision importante doit être prise. Que faites-vous ?",
        "options": [
          "Anticiper : avancer la décision ou convenir d'un remplaçant habilité à décider.",
          "Retarder le projet d'un mois.",
          "Prendre la décision sans elle.",
          "L'appeler pendant ses congés."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P4",
        "explanation": "On anticipe la disponibilité des décideurs. C exclut une partie prenante clé. B retarde sans raison. D est irrespectueux."
      },
      {
        "prompt": "Votre équipe utilise un tableau Kanban. Le temps de cycle moyen augmente. Que faites-vous ?",
        "options": [
          "Ajouter des colonnes.",
          "Demander à chacun de travailler plus.",
          "Ignorer cet indicateur.",
          "Analyser avec l'équipe où le travail attend (goulots, WIP trop élevé) et ajuster les limites."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R3",
        "explanation": "Un temps de cycle qui augmente révèle souvent un goulot ou un WIP trop élevé. On analyse avec l'équipe. A et B ne traitent pas la cause. C ignore un signal."
      },
      {
        "prompt": "À la fin d'une phase, le comité constate que le projet n'est plus aligné avec la stratégie de l'organisation. Que faites-vous ?",
        "options": [
          "Continuer selon le plan.",
          "Démissionner.",
          "Ne rien dire à l'équipe.",
          "Préparer une analyse des options (réorientation, réduction, arrêt) pour la décision du comité."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R10",
        "explanation": "Un projet qui n'est plus aligné avec la stratégie doit être réévalué. On prépare des options pour le comité. A continue sans valeur. B et C sont inadaptés."
      },
      {
        "prompt": "Un membre de l'équipe vous signale qu'un fournisseur lui a offert un cadeau de faible valeur après la signature du contrat. La politique autorise les cadeaux symboliques. Que faites-vous ?",
        "options": [
          "Vérifier que le cadeau respecte la politique de l'organisation et qu'il est déclaré si la politique le demande.",
          "Le partager avec l'équipe.",
          "Ignorer.",
          "Lui demander de le rendre dans tous les cas."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N2",
        "explanation": "On vérifie la conformité avec la politique de l'organisation. D est plus strict que la règle. B et C ignorent la politique."
      },
      {
        "prompt": "Votre organisation veut connaître l'avancement de tous ses projets. Chaque chef de projet utilise un format différent. Que proposez-vous ?",
        "options": [
          "Un rapport très détaillé pour tous.",
          "Que chacun garde son format.",
          "Un format de reporting commun défini avec le PMO, adapté aux besoins de décision.",
          "Rien."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N1",
        "explanation": "Un format commun défini avec le PMO facilite la gouvernance. D et B laissent la confusion. A surcharge."
      },
      {
        "prompt": "Votre équipe et celle d'un partenaire ont chacune leur propre vision du produit final. Le partenaire finance 30 % du projet. Que faites-vous ?",
        "options": [
          "Suivre votre vision, vous financez 70 %.",
          "Laisser le partenaire décider.",
          "Laisser chaque équipe développer sa partie.",
          "Organiser un atelier commun pour définir une vision partagée et des objectifs mesurables."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P1",
        "explanation": "Une vision partagée se construit avec tous les financeurs et parties clés. A et B excluent une partie. C produit des résultats incohérents."
      },
      {
        "prompt": "Vous devez choisir un outil de collaboration pour une équipe répartie sur trois fuseaux horaires. Quel critère est le plus important ?",
        "options": [
          "Sa capacité à soutenir la communication asynchrone et la visibilité du travail pour tous.",
          "Le prix le plus bas.",
          "Sa popularité sur Internet.",
          "La préférence du chef de projet."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P8",
        "explanation": "Pour une équipe répartie, l'outil doit soutenir l'asynchrone et la visibilité. Les autres critères sont secondaires."
      },
      {
        "prompt": "Le client et l'équipe ne s'entendent pas sur l'interprétation d'une exigence. Que faites-vous ?",
        "options": [
          "Suivre l'interprétation de l'équipe.",
          "Suivre l'interprétation du client sans analyse.",
          "Revenir à la documentation, clarifier avec le client par des exemples concrets et formaliser l'interprétation retenue.",
          "Laisser l'exigence en suspens."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P6",
        "explanation": "On clarifie avec des exemples concrets et on formalise. A et B prennent parti sans analyse. D bloque le travail."
      },
      {
        "prompt": "Un membre clé de l'équipe vous annonce qu'il est en arrêt maladie pour plusieurs semaines. Que faites-vous en premier ?",
        "options": [
          "Arrêter le projet.",
          "Lui demander de travailler depuis chez lui.",
          "Évaluer l'impact sur le planning, redistribuer le travail critique et mettre à jour les risques et le plan.",
          "Attendre son retour."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R4",
        "explanation": "On évalue l'impact, on redistribue le travail critique et on met à jour le plan. B n'est pas respectueux. A et D sont passifs ou excessifs."
      },
      {
        "prompt": "Quelles pratiques aident à aligner les attentes des parties prenantes ?",
        "options": [
          "L'absence de documentation.",
          "Des démonstrations régulières de l'avancement.",
          "Une communication limitée aux mauvaises nouvelles.",
          "Des promesses différentes à chaque partie prenante.",
          "Des critères de succès définis et validés ensemble."
        ],
        "items": [],
        "correct": [
          "B",
          "E"
        ],
        "code": "P5",
        "explanation": "Des critères de succès communs et des démonstrations régulières alignent les attentes. D, C et A créent des malentendus."
      },
      {
        "prompt": "L'équipe vous informe qu'une tâche prévue pour 5 jours en prendra 10. L'activité a 3 jours de marge. Quel est l'impact sur la fin du projet ?",
        "options": [
          "5 jours de retard.",
          "7 jours de retard.",
          "Aucun.",
          "2 jours de retard."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R8",
        "explanation": "Retard de 5 jours, marge de 3 jours : la fin du projet recule de 5 − 3 = 2 jours."
      },
      {
        "prompt": "Un client demande à rencontrer directement les développeurs pour accélérer les échanges. Le projet est agile. Que faites-vous ?",
        "options": [
          "Encourager les échanges directs utiles, tout en gardant le PO responsable des priorités.",
          "Laisser le client donner des ordres aux développeurs.",
          "Organiser une seule réunion à la fin du projet.",
          "Refuser, seul le PO parle au client."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P4",
        "explanation": "En agile, la collaboration directe avec le client est encouragée, mais le PO reste responsable des priorités. D est trop rigide. B crée de la confusion. C retarde les échanges."
      },
      {
        "prompt": "Votre équipe livre souvent avec des défauts. L'analyse montre que les exigences sont souvent mal comprises. Quelle action est la plus efficace ?",
        "options": [
          "Améliorer la clarification des exigences (critères d'acceptation, exemples, échanges avec le PO) avant le développement.",
          "Ajouter des tests à la fin.",
          "Allonger les sprints.",
          "Sanctionner les développeurs."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R7",
        "explanation": "On traite la cause racine : la compréhension des exigences. B traite le symptôme trop tard. D est injuste. C ne règle rien."
      },
      {
        "prompt": "Un membre de l'équipe vous demande d'arbitrer un désaccord technique entre lui et un collègue. Vous n'êtes pas expert du sujet. Que faites-vous ?",
        "options": [
          "Escalader à la direction technique.",
          "Leur dire de se débrouiller.",
          "Les aider à structurer la décision (critères, données, avis d'un expert si besoin) pour qu'ils trouvent ensemble la solution.",
          "Trancher au hasard."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P2",
        "explanation": "Le chef de projet facilite la décision avec des critères et des données. D est arbitraire. B abandonne l'équipe. A escalade trop tôt."
      },
      {
        "prompt": "Le fournisseur annonce qu'il ne pourra pas livrer à temps à cause d'une pénurie de matières premières. Le contrat contient une clause de force majeure. Que faites-vous ?",
        "options": [
          "Résilier le contrat.",
          "Appliquer les pénalités sans analyse.",
          "Accepter le retard sans rien vérifier.",
          "Vérifier avec les achats et le juridique si la situation relève de la clause, puis évaluer l'impact et les alternatives."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R5",
        "explanation": "On vérifie l'application du contrat avec les experts avant d'agir, puis on cherche des alternatives. B et C décident sans analyse. A est prématuré."
      },
      {
        "prompt": "Votre projet doit choisir entre deux solutions techniques. La solution A coûte 50 000 € de plus mais réduit fortement un risque majeur. Comment décider ?",
        "options": [
          "Prendre la plus chère, elle est forcément meilleure.",
          "Comparer les options sur le coût, la réduction du risque (EMV par exemple) et la valeur, puis décider avec les parties prenantes concernées.",
          "Prendre la moins chère.",
          "Laisser l'équipe tirer au sort."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N5",
        "explanation": "On compare coût, réduction du risque et valeur, puis on décide avec les personnes concernées. C et A ne regardent qu'un critère. D n'est pas sérieux."
      },
      {
        "prompt": "Un partenaire externe ne répond pas à vos demandes depuis deux semaines. Son retard bloque votre projet. Que faites-vous ?",
        "options": [
          "Attendre.",
          "Le remplacer immédiatement.",
          "Le relancer directement, comprendre le blocage, puis activer le canal d'escalade prévu dans l'accord si nécessaire.",
          "Le dénigrer publiquement."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N4",
        "explanation": "On traite l'obstacle directement, puis on escalade selon l'accord. A est passif. B est prématuré. D est contraire à l'éthique."
      },
      {
        "prompt": "Votre sponsor vous demande de mesurer la satisfaction des utilisateurs du nouveau système. Quand le faire ?",
        "options": [
          "Une seule fois avant le déploiement.",
          "Uniquement à la clôture du projet.",
          "Régulièrement pendant le déploiement et après, selon le plan de gestion des bénéfices.",
          "Jamais, ce n'est pas le rôle du projet."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R3",
        "explanation": "La satisfaction et les bénéfices se mesurent pendant et après le déploiement, selon le plan de gestion des bénéfices."
      },
      {
        "prompt": "Pendant une revue, un auditeur relève que les décisions du comité de pilotage ne sont pas tracées. Que faites-vous ?",
        "options": [
          "Reconstituer les décisions de mémoire et les antidater.",
          "Mettre en place un registre des décisions et des comptes rendus validés.",
          "Ignorer la remarque.",
          "Demander à l'auditeur de retirer la remarque."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N1",
        "explanation": "La traçabilité des décisions fait partie d'une bonne gouvernance. C et D ignorent un écart. A est une falsification."
      },
      {
        "prompt": "Associez chaque technique de résolution de conflit à sa description.",
        "options": [
          "Chacun cède une partie pour arriver à un accord.",
          "Une solution est imposée par une personne en position de pouvoir.",
          "On évite le conflit ou on le repousse.",
          "On cherche ensemble une solution qui satisfait toutes les parties."
        ],
        "items": [
          "Collaboration",
          "Compromis",
          "Imposition",
          "Retrait"
        ],
        "correct": [
          "D",
          "A",
          "B",
          "C"
        ],
        "code": "P2",
        "explanation": "Collaboration = solution gagnant-gagnant. Compromis = chacun cède. Imposition = décision imposée. Retrait = évitement."
      },
      {
        "prompt": "Votre équipe a des difficultés avec un client exigeant qui change souvent les priorités. Le projet est agile. Comment protéger l'équipe ?",
        "options": [
          "Arrêter les revues de sprint.",
          "Laisser le PO gérer le backlog et ses priorités, tout en protégeant l'engagement du sprint en cours.",
          "Accepter chaque changement dans le sprint en cours.",
          "Interdire au client de parler au PO."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P6",
        "explanation": "Le PO gère les priorités et le sprint protège l'équipe des changements continus. D est irréaliste. C casse le sprint. A supprime le dialogue avec le client."
      },
      {
        "prompt": "Vous découvrez que votre projet fait double emploi avec un autre projet de l'organisation. Que faites-vous ?",
        "options": [
          "Continuer sans rien dire.",
          "Arrêter votre projet.",
          "Informer le sponsor et le PMO pour que la gouvernance décide d'une coordination ou d'une fusion.",
          "Accélérer pour finir avant l'autre."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N1",
        "explanation": "Les doublons se traitent par la gouvernance, qui décide de la coordination. A, B et D décident seuls ou cachent l'information."
      },
      {
        "prompt": "Le coût d'une activité dépasse le budget prévu de 10 %. Les seuils du plan indiquent qu'au-delà de 15 % il faut prévenir le sponsor. Que faites-vous ?",
        "options": [
          "Prévenir le sponsor immédiatement.",
          "Augmenter le budget.",
          "Ignorer l'écart.",
          "Analyser l'écart, prendre des actions correctives dans votre périmètre d'autorité et suivre l'évolution."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R6",
        "explanation": "Sous le seuil d'escalade, le chef de projet agit dans son autorité et suit l'écart. A ne respecte pas les seuils. C ignore l'écart. B n'est pas dans son autorité."
      },
      {
        "prompt": "Une nouvelle personne rejoint le comité de pilotage. Elle ne connaît pas le projet et pose beaucoup de questions déjà traitées. Que faites-vous ?",
        "options": [
          "Lui proposer une présentation rapide du projet (objectifs, décisions clés, risques) avant le prochain comité.",
          "Demander au sponsor de la retirer du comité.",
          "Ignorer ses questions.",
          "Lui dire de lire les comptes rendus."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P4",
        "explanation": "Une présentation rapide permet à la nouvelle partie prenante de s'impliquer efficacement. D est peu engageant. C et B nuisent à la relation."
      },
      {
        "prompt": "Quelle est la meilleure pratique pour gérer les attentes d'un client sur la date de livraison ?",
        "options": [
          "Donner la date la plus optimiste.",
          "Donner une date très lointaine pour être sûr.",
          "Partager une date réaliste avec ses hypothèses et ses risques, et tenir le client informé des évolutions.",
          "Ne jamais donner de date."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P6",
        "explanation": "Une date réaliste avec ses hypothèses et une communication régulière gèrent les attentes. A et B sont trompeurs. D manque de transparence."
      },
      {
        "prompt": "Votre équipe agile a beaucoup de dette technique. Le PO ne veut pas consacrer de temps à la réduire. Que faites-vous ?",
        "options": [
          "Arrêter de livrer des fonctionnalités.",
          "Rendre visibles l'impact de la dette (vitesse, défauts, risques) et aider le PO à l'intégrer dans le backlog.",
          "Accepter et ne rien dire.",
          "Réduire la dette en cachette."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R7",
        "explanation": "On rend visible l'impact de la dette pour que le PO la priorise. D manque de transparence. C laisse la dette grandir. A est extrême."
      },
      {
        "prompt": "Un fournisseur vous propose de modifier le contrat pour ajouter un service. Que faites-vous ?",
        "options": [
          "Refuser sans analyse.",
          "Analyser le besoin et l'impact, puis formaliser par un avenant selon le processus d'approvisionnement.",
          "Accepter oralement.",
          "Demander à l'équipe de décider."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R5",
        "explanation": "Toute modification de contrat se formalise par un avenant après analyse. C n'est pas formalisé. A refuse sans analyse. D ne relève pas de l'équipe."
      },
      {
        "prompt": "Pendant la réunion quotidienne, un membre prend 10 minutes pour expliquer un problème technique en détail. Que faites-vous ?",
        "options": [
          "Annuler la mêlée.",
          "Proposer de traiter le sujet juste après la mêlée avec les personnes concernées.",
          "L'interrompre sèchement.",
          "Le laisser finir."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P8",
        "explanation": "La mêlée reste courte. Les sujets détaillés se traitent juste après avec les personnes concernées. D allonge la mêlée. C manque de respect. A supprime l'événement."
      },
      {
        "prompt": "Votre projet a une SV de −20 000 € et une CV de +10 000 €. Quelle est la situation ?",
        "options": [
          "En retard et sous le budget.",
          "En avance et au-dessus du budget.",
          "En avance et sous le budget.",
          "En retard et au-dessus du budget."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R6",
        "explanation": "SV négative : en retard. CV positive : sous le budget."
      },
      {
        "prompt": "Un membre de l'équipe vous dit qu'un collègue reçoit toujours les tâches les plus intéressantes. Que faites-vous ?",
        "options": [
          "Ignorer la remarque.",
          "Retirer les tâches intéressantes au collègue.",
          "Examiner la répartition des tâches et en discuter avec l'équipe pour la rendre plus transparente et équitable.",
          "Lui dire qu'il doit mériter les tâches intéressantes."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P3",
        "explanation": "La transparence et l'équité de la répartition renforcent la confiance. A ignore une perception d'injustice. B et D ne traitent pas le sujet."
      },
      {
        "prompt": "Votre projet est en phase de clôture administrative. Quelle activité est prioritaire ?",
        "options": [
          "Démarrer le projet suivant.",
          "Vérifier que tous les contrats sont clos, les comptes soldés, les documents archivés et les ressources libérées.",
          "Réduire le budget.",
          "Supprimer les fichiers du projet."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R10",
        "explanation": "La clôture administrative clôt les contrats, solde les comptes, archive et libère les ressources."
      },
      {
        "prompt": "Vous voulez améliorer la motivation de votre équipe. Selon la théorie de Herzberg, quel élément est un facteur de motivation (et pas seulement d'hygiène) ?",
        "options": [
          "Le salaire.",
          "La politique de l'entreprise.",
          "La reconnaissance et les responsabilités.",
          "Les conditions de travail."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P3",
        "explanation": "Selon Herzberg, la reconnaissance et les responsabilités motivent. Salaire, conditions de travail et politique sont des facteurs d'hygiène : leur absence démotive, leur présence ne motive pas."
      },
      {
        "prompt": "Un client vous demande de garder secrète une information qui concerne la sécurité des utilisateurs finaux. Que faites-vous ?",
        "options": [
          "Garder le secret.",
          "Publier l'information sur les réseaux sociaux.",
          "Ignorer la demande.",
          "Expliquer au client que la sécurité des personnes ne peut pas être cachée, et suivre les obligations légales et les politiques de signalement."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N2",
        "explanation": "La sécurité des personnes prime. On suit les obligations légales et les politiques. A est contraire à l'éthique. B ne suit aucun processus. C ignore le problème."
      },
      {
        "prompt": "Le PO veut ajouter une histoire importante au sprint en cours. L'équipe pense pouvoir l'absorber en retirant une histoire de même taille. Que faites-vous ?",
        "options": [
          "Ajouter l'histoire sans rien retirer.",
          "Annuler le sprint.",
          "Refuser tout changement dans le sprint.",
          "Laisser le PO et l'équipe négocier l'échange, tant que l'objectif du sprint reste atteignable."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R3",
        "explanation": "Le PO et l'équipe peuvent ajuster le contenu du sprint tant que l'objectif reste atteignable. C est trop rigide. A surcharge. B est disproportionné."
      },
      {
        "prompt": "Votre projet a utilisé une approche innovante qui a très bien marché. Que faites-vous à la clôture ?",
        "options": [
          "Rien de particulier.",
          "Attendre qu'on vous la demande.",
          "La garder pour vos prochains projets.",
          "Documenter l'approche dans les leçons apprises et la partager avec le PMO et les autres équipes."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N6",
        "explanation": "Partager une réussite fait progresser l'organisation. A, C et B gardent le savoir pour soi."
      },
      {
        "prompt": "Vous préparez le plan de gestion du périmètre d'un projet prédictif. Quel est l'objectif de la WBS ?",
        "options": [
          "Lister les risques.",
          "Planifier les dates de chaque tâche.",
          "Décomposer hiérarchiquement le travail en livrables et lots de travail gérables.",
          "Attribuer les salaires."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R2",
        "explanation": "La WBS décompose le travail en livrables et lots de travail. Elle ne contient pas les dates (qui sont dans l'échéancier)."
      },
      {
        "prompt": "Le PO vous demande comment mesurer la valeur livrée par l'équipe. Quelle option est la plus pertinente ?",
        "options": [
          "Le nombre de lignes de code.",
          "Le nombre de réunions.",
          "Le nombre d'heures travaillées.",
          "Des indicateurs métiers liés aux objectifs (usage, satisfaction, revenus, temps gagné)."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R3",
        "explanation": "La valeur se mesure par des indicateurs métiers liés aux objectifs. Les autres mesurent l'activité, pas la valeur."
      },
      {
        "prompt": "Votre projet comporte une activité dont la durée est très incertaine. Quel outil aide à estimer la probabilité de tenir la date de fin ?",
        "options": [
          "Le diagramme de Pareto.",
          "La matrice RACI.",
          "La charte.",
          "La simulation de Monte-Carlo."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R8",
        "explanation": "La simulation de Monte-Carlo calcule la probabilité d'atteindre une date selon l'incertitude des durées."
      },
      {
        "prompt": "Un membre de l'équipe vous propose de livrer une fonctionnalité supplémentaire « en bonus » au client, sans le dire au PO. Que faites-vous ?",
        "options": [
          "Le sanctionner.",
          "Laisser faire sans rien dire.",
          "Accepter, le client sera content.",
          "Expliquer que tout ajout doit être priorisé par le PO, pour éviter le « gold plating » et ses risques."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R2",
        "explanation": "Le gold plating ajoute des risques et du travail non priorisé. Tout ajout passe par le PO. C et B laissent faire. A est disproportionné."
      },
      {
        "prompt": "Vous devez acheter un service dont le besoin est mal défini et qui durera peu de temps. Quel type de contrat est le plus adapté ?",
        "options": [
          "Prix forfaitaire ferme.",
          "Coûts remboursables plus intéressement.",
          "Aucun contrat.",
          "Temps et matériel, avec un plafond."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R5",
        "explanation": "Pour un besoin flou et court, le temps et matériel avec un plafond protège l'acheteur. Le prix forfaitaire demande un besoin bien défini."
      },
      {
        "prompt": "Quelles activités font partie de la maîtrise de la qualité ?",
        "options": [
          "Choisir le sponsor.",
          "Mesurer les résultats et identifier les écarts.",
          "Définir la politique qualité de l'entreprise.",
          "Inspecter les livrables par rapport aux exigences.",
          "Recruter l'équipe."
        ],
        "items": [],
        "correct": [
          "B",
          "D"
        ],
        "code": "R7",
        "explanation": "La maîtrise de la qualité inspecte, mesure et identifie les écarts. La politique qualité de l'entreprise n'est pas une activité du projet."
      },
      {
        "prompt": "L'équipe a terminé 60 % du travail, et 75 % du budget est dépensé. Le BAC est de 200 000 €. Quel est le CPI ?",
        "options": [
          "0,8",
          "0,75",
          "1,25",
          "0,6"
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R6",
        "explanation": "EV = 60 % × 200 000 = 120 000 €. AC = 75 % × 200 000 = 150 000 €. CPI = 120 / 150 = 0,8."
      },
      {
        "prompt": "Vous devez remplacer un membre de l'équipe en cours de projet. Quel est le principal risque à gérer ?",
        "options": [
          "Le coût du recrutement.",
          "Le changement de bureau.",
          "Le changement de nom dans la RACI.",
          "La perte de connaissances et le temps de montée en compétence du remplaçant."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R4",
        "explanation": "Remplacer quelqu'un fait perdre des connaissances et demande du temps de montée en compétence. Ce risque doit être géré par un transfert planifié."
      },
      {
        "prompt": "Pendant l'exécution, vous constatez que le plan de communication n'est pas suivi : certaines parties prenantes ne reçoivent pas les rapports. Que faites-vous ?",
        "options": [
          "Corriger la diffusion, vérifier que les parties prenantes ont l'information utile et analyser pourquoi le plan n'a pas été suivi.",
          "Rien, elles demanderont si besoin.",
          "Supprimer ces parties prenantes de la liste.",
          "Envoyer tous les rapports en retard d'un coup sans explication."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P8",
        "explanation": "On corrige la diffusion, on vérifie l'information et on analyse la cause. B est passif. C retire des parties prenantes. D crée de la confusion."
      },
      {
        "prompt": "Le sponsor veut ajouter une phase pilote avant le déploiement général. Cela ajoute 6 semaines. Quel est l'intérêt principal d'un pilote ?",
        "options": [
          "Réduire les risques en testant la solution à petite échelle et en ajustant avant le déploiement général.",
          "Allonger le projet.",
          "Occuper l'équipe.",
          "Dépenser le budget restant."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N5",
        "explanation": "Le pilote réduit les risques en testant à petite échelle. Les autres options n'ont pas de valeur."
      },
      {
        "prompt": "Votre projet de construction doit obtenir un permis. La date d'obtention est incertaine. Comment la traiter dans le planning ?",
        "options": [
          "Comme une dépendance externe, avec un risque associé et une marge si nécessaire.",
          "L'ignorer.",
          "Commencer les travaux sans permis.",
          "Comme une certitude."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R8",
        "explanation": "Une dépendance externe incertaine se planifie avec un risque et une marge. D et B ignorent l'incertitude. C est illégal."
      },
      {
        "prompt": "Votre équipe a fait une erreur qui n'a pas encore d'impact. Personne ne l'a remarquée. Que faites-vous ?",
        "options": [
          "Accuser un fournisseur.",
          "Attendre de voir si quelqu'un la découvre.",
          "La corriger, informer les personnes concernées si nécessaire et en tirer une leçon.",
          "Ne rien dire."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N6",
        "explanation": "L'honnêteté et l'apprentissage priment : on corrige, on informe si nécessaire et on capitalise. D et B cachent l'erreur. A est malhonnête."
      },
      {
        "prompt": "Associez chaque document à son contenu.",
        "options": [
          "Les événements incertains, leur analyse et leurs réponses.",
          "Les personnes et groupes concernés, leur intérêt et leur influence.",
          "Les connaissances acquises pendant le projet.",
          "Les difficultés actuelles, leurs responsables et leur statut."
        ],
        "items": [
          "Registre des parties prenantes",
          "Registre des risques",
          "Registre des problèmes",
          "Registre des leçons apprises"
        ],
        "correct": [
          "B",
          "A",
          "D",
          "C"
        ],
        "code": "N4",
        "explanation": "Chaque registre a un rôle : parties prenantes, risques (futurs), problèmes (présents), leçons apprises (connaissances)."
      },
      {
        "prompt": "Un nouveau sprint commence. L'équipe ne sait pas sur quoi s'engager, car le backlog n'est pas prêt. Que faites-vous ?",
        "options": [
          "Rédiger vous-même les histoires.",
          "Annuler le sprint.",
          "Laisser l'équipe choisir n'importe quoi.",
          "Travailler avec le PO pour affiner le backlog régulièrement (raffinement), afin que les éléments prioritaires soient prêts."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R2",
        "explanation": "Le raffinement régulier du backlog rend les éléments prioritaires prêts. C crée du désordre. B est disproportionné. A prend le rôle du PO."
      },
      {
        "prompt": "Vous constatez qu'une partie prenante a des attentes irréalistes sur les fonctionnalités de la première version. Que faites-vous ?",
        "options": [
          "Attendre la livraison pour la décevoir.",
          "L'ignorer.",
          "Partager tôt la feuille de route et le contenu prévu, en expliquant les choix de priorité.",
          "Promettre ce qu'elle veut."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P5",
        "explanation": "Partager tôt la feuille de route aligne les attentes. A crée une déception. D promet sans base. B ignore le problème."
      },
      {
        "prompt": "Quel est le but principal de la gestion de la configuration ?",
        "options": [
          "Choisir les fournisseurs.",
          "Planifier les réunions.",
          "Identifier et contrôler les versions des livrables et de la documentation.",
          "Gérer les salaires."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R7",
        "explanation": "La gestion de la configuration identifie et contrôle les versions des livrables et des documents."
      },
      {
        "prompt": "Votre projet doit s'arrêter avant la fin à cause d'une décision stratégique. Que faites-vous ?",
        "options": [
          "Suivre une clôture ordonnée : documenter l'état des livrables, clore les contrats, capter les leçons apprises et accompagner l'équipe.",
          "Contester la décision.",
          "Continuer en cachette.",
          "Arrêter tout immédiatement sans rien documenter."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R10",
        "explanation": "Un projet arrêté se clôt de façon ordonnée. D perd des informations. C est contraire à la décision. B refuse une décision légitime de la gouvernance."
      },
      {
        "prompt": "La durée d'une tâche est estimée à 10 jours avec une personne. Le sponsor suggère d'ajouter une deuxième personne pour la faire en 5 jours. Quel est le risque principal ?",
        "options": [
          "La tâche n'est pas forcément divisible : le temps de coordination et de montée en compétence peut réduire le gain.",
          "Aucun.",
          "La qualité augmente automatiquement.",
          "Le coût baisse."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R4",
        "explanation": "Ajouter une personne ne divise pas forcément la durée : coordination et montée en compétence réduisent le gain."
      },
      {
        "prompt": "Les membres de l'équipe ne savent pas qui contacter pour quoi chez le client. Que faites-vous ?",
        "options": [
          "Leur dire de passer toujours par vous.",
          "Préciser dans le plan de communication les interlocuteurs, leurs rôles et les canaux, et le partager.",
          "Interdire les contacts avec le client.",
          "Les laisser chercher."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P8",
        "explanation": "Le plan de communication précise les interlocuteurs et les canaux. A crée un goulot. D et C sont inefficaces."
      },
      {
        "prompt": "Un indicateur montre que la satisfaction client baisse depuis deux mois, alors que les délais et coûts sont respectés. Que faites-vous ?",
        "options": [
          "Rien, le projet est dans les clous.",
          "Rencontrer le client pour comprendre les causes et ajuster la façon de travailler ou les priorités.",
          "Ignorer cet indicateur.",
          "Demander un bonus pour l'équipe."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P6",
        "explanation": "La satisfaction client compte autant que les délais et les coûts. On cherche les causes avec le client. A et C ignorent un signal. D n'a pas de sens."
      },
      {
        "prompt": "Pendant la planification, vous identifiez une contrainte réglementaire qui impose un audit externe avant la mise en service. Comment la traiter ?",
        "options": [
          "L'intégrer au planning comme un jalon, avec ses délais et les livrables nécessaires.",
          "La confier au client.",
          "L'ignorer jusqu'à la fin.",
          "Demander une dérogation."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N2",
        "explanation": "Une exigence réglementaire devient un jalon planifié avec ses délais et ses livrables. C et B l'oublient ou la transfèrent. D n'est pas justifié."
      },
      {
        "prompt": "Un fournisseur vous propose d'utiliser une IA pour générer automatiquement les spécifications techniques. Quel est le principal point de vigilance ?",
        "options": [
          "La vérification humaine de l'exactitude des spécifications, la propriété intellectuelle et la confidentialité des données fournies.",
          "Le prix de l'abonnement.",
          "La couleur de l'interface.",
          "Aucun."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N2",
        "explanation": "L'IA demande une vérification humaine et une attention à la propriété intellectuelle et à la confidentialité."
      },
      {
        "prompt": "Vous devez réaliser une estimation des coûts très tôt, avec peu d'informations. Quelle précision est généralement attendue pour une estimation d'ordre de grandeur ?",
        "options": [
          "± 5 %",
          "Exactement le coût final.",
          "Une fourchette large (par exemple −25 % à +75 %).",
          "± 1 %"
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R6",
        "explanation": "Une estimation d'ordre de grandeur est peu précise, avec une fourchette large. La précision augmente au fil du projet."
      },
      {
        "prompt": "L'équipe agile doit présenter son travail à un comité qui attend des documents formels. Que faites-vous ?",
        "options": [
          "Refuser de produire des documents.",
          "Trouver avec le comité un équilibre : démonstration du produit et documentation légère qui répond à ses besoins de décision.",
          "Laisser le comité sans information.",
          "Produire des documents de 100 pages."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N1",
        "explanation": "On répond aux besoins de décision de la gouvernance avec une documentation légère et des démonstrations. A et C ignorent le comité. D est disproportionné."
      },
      {
        "prompt": "Un membre de l'équipe rate souvent la réunion quotidienne. Que faites-vous ?",
        "options": [
          "Le signaler à son manager.",
          "Le sanctionner.",
          "Supprimer la réunion.",
          "Lui parler pour comprendre la raison et voir avec l'équipe si l'horaire ou le format conviennent."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P3",
        "explanation": "On cherche la cause avec la personne et l'équipe. A et B sanctionnent sans comprendre. C supprime un outil utile."
      },
      {
        "prompt": "Quelles actions font partie de la clôture d'une phase ?",
        "options": [
          "Évaluer la performance de la phase et capter les leçons apprises.",
          "Supprimer le registre des risques.",
          "Recruter l'équipe de la phase suivante sans validation.",
          "Obtenir l'acceptation des livrables de la phase.",
          "Arrêter toute communication."
        ],
        "items": [],
        "correct": [
          "A",
          "D"
        ],
        "code": "R10",
        "explanation": "La clôture d'une phase comprend l'acceptation des livrables, l'évaluation et les leçons apprises."
      },
      {
        "prompt": "Votre budget est de 300 000 €. EV = 120 000 €, AC = 150 000 €, PV = 100 000 €. Quel énoncé est vrai ?",
        "options": [
          "En retard et sous le budget.",
          "En retard et au-dessus du budget.",
          "En avance et sous le budget.",
          "En avance et au-dessus du budget."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R6",
        "explanation": "EV > PV : en avance (SPI = 1,2). AC > EV : au-dessus du budget (CPI = 0,8)."
      },
      {
        "prompt": "Le comité de pilotage veut des indicateurs sur l'impact environnemental du projet. Vous n'en avez pas. Que faites-vous ?",
        "options": [
          "Inventer des chiffres.",
          "Répondre que ce n'est pas possible.",
          "Ignorer la demande.",
          "Définir avec les experts des indicateurs pertinents et mesurables, puis les intégrer au reporting."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N8",
        "explanation": "On définit des indicateurs pertinents avec des experts. A est malhonnête. B et C ignorent une demande légitime."
      },
      {
        "prompt": "Votre équipe a réussi un sprint difficile. Quelle action renforce le plus la cohésion ?",
        "options": [
          "Rien, c'est normal.",
          "Féliciter seulement le meilleur.",
          "Reconnaître le travail de l'équipe et célébrer la réussite.",
          "Augmenter immédiatement les objectifs."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P3",
        "explanation": "La reconnaissance collective renforce la cohésion. D décourage. B divise."
      },
      {
        "prompt": "Après la livraison, le client demande une modification mineure gratuite, hors contrat. Le projet est clos. Que faites-vous ?",
        "options": [
          "Refuser sans explication.",
          "Orienter la demande vers le support ou un nouveau contrat, selon les règles de l'organisation.",
          "La faire gratuitement.",
          "Rouvrir le projet clos."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P6",
        "explanation": "Une fois le projet clos, la demande suit les canaux prévus (support, nouveau contrat). C crée un précédent non contrôlé. A nuit à la relation. D n'est pas adapté."
      }
    ],
    [
      {
        "prompt": "Quelle approche de livraison est la plus adaptée à ce projet ?",
        "options": [
          "Agile, avec des sprints de deux semaines pour tout le chantier.",
          "Prédictive, avec des phases, des jalons de contrôle et une gestion formelle des changements.",
          "Kanban, sans planification.",
          "Aucune, l'entrepreneur s'en charge."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R1",
        "explanation": "Un chantier hospitalier avec des exigences stables, des contrôles formels et un contrat forfaitaire appelle une approche prédictive. A et C ne conviennent pas à un chantier physique contrôlé. D abandonne le rôle du chef de projet.",
        "story": "Vous êtes chef de projet pour la construction d'une nouvelle aile d'un hôpital à Toulouse : 40 chambres et un bloc opératoire. Budget : 18 M€, durée : 30 mois. L'hôpital doit rester ouvert pendant les travaux. Les exigences sanitaires sont strictes et un organisme de contrôle valide chaque étape. Le directeur de l'hôpital est le sponsor. Les chirurgiens veulent participer au choix des équipements du bloc. Un entrepreneur général est sous contrat à prix forfaitaire avec révision de prix sur les matériaux."
      },
      {
        "prompt": "Les chirurgiens demandent à changer le modèle de table d'opération après la validation des plans. Que faites-vous ?",
        "options": [
          "Changer le modèle immédiatement.",
          "Demander à l'entrepreneur de décider.",
          "Refuser, les plans sont validés.",
          "Documenter la demande, analyser l'impact (coût, délai, installation, contrôle) et la soumettre au processus de maîtrise des changements."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N3",
        "explanation": "Après validation des plans, tout changement passe par la maîtrise des changements avec une analyse d'impact. A contourne le processus. C refuse sans analyse. B transfère la décision.",
        "story": "Vous êtes chef de projet pour la construction d'une nouvelle aile d'un hôpital à Toulouse : 40 chambres et un bloc opératoire. Budget : 18 M€, durée : 30 mois. L'hôpital doit rester ouvert pendant les travaux. Les exigences sanitaires sont strictes et un organisme de contrôle valide chaque étape. Le directeur de l'hôpital est le sponsor. Les chirurgiens veulent participer au choix des équipements du bloc. Un entrepreneur général est sous contrat à prix forfaitaire avec révision de prix sur les matériaux."
      },
      {
        "prompt": "Le bruit des travaux perturbe les patients d'un service voisin. Le chef de service se plaint au directeur. Que faites-vous ?",
        "options": [
          "Ignorer, les travaux sont autorisés.",
          "Rencontrer le chef de service, comprendre les contraintes (horaires de soins, repos) et adapter le planning des travaux bruyants quand c'est possible.",
          "Arrêter les travaux.",
          "Demander au directeur de calmer le chef de service."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P4",
        "explanation": "On écoute la partie prenante touchée et on adapte quand c'est possible. A ignore l'impact sur les patients. C est disproportionné. D escalade sans traiter.",
        "story": "Vous êtes chef de projet pour la construction d'une nouvelle aile d'un hôpital à Toulouse : 40 chambres et un bloc opératoire. Budget : 18 M€, durée : 30 mois. L'hôpital doit rester ouvert pendant les travaux. Les exigences sanitaires sont strictes et un organisme de contrôle valide chaque étape. Le directeur de l'hôpital est le sponsor. Les chirurgiens veulent participer au choix des équipements du bloc. Un entrepreneur général est sous contrat à prix forfaitaire avec révision de prix sur les matériaux."
      },
      {
        "prompt": "L'organisme de contrôle refuse de valider l'étape « réseaux de gaz médicaux ». Que faites-vous en premier ?",
        "options": [
          "Contester la décision.",
          "Analyser les écarts relevés avec l'entrepreneur, planifier les corrections et une nouvelle inspection, et informer le sponsor de l'impact.",
          "Passer à l'étape suivante.",
          "Demander à l'organisme de revenir sur sa décision."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R7",
        "explanation": "Un refus de contrôle se traite par l'analyse des écarts, la correction et une nouvelle inspection, avec une information au sponsor. C contourne le contrôle. A et D ne règlent pas les écarts.",
        "story": "Vous êtes chef de projet pour la construction d'une nouvelle aile d'un hôpital à Toulouse : 40 chambres et un bloc opératoire. Budget : 18 M€, durée : 30 mois. L'hôpital doit rester ouvert pendant les travaux. Les exigences sanitaires sont strictes et un organisme de contrôle valide chaque étape. Le directeur de l'hôpital est le sponsor. Les chirurgiens veulent participer au choix des équipements du bloc. Un entrepreneur général est sous contrat à prix forfaitaire avec révision de prix sur les matériaux."
      },
      {
        "prompt": "Le prix de l'acier augmente de 18 %. Le contrat prévoit une révision de prix sur les matériaux. Que faites-vous ?",
        "options": [
          "Changer d'entrepreneur.",
          "Payer la hausse sans vérifier.",
          "Appliquer la clause de révision selon ses modalités, mettre à jour les prévisions de coûts et informer le sponsor.",
          "Refuser toute hausse."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R5",
        "explanation": "On applique la clause de révision prévue, on met à jour les prévisions et on informe. D va contre le contrat. B paie sans vérifier. A est disproportionné.",
        "story": "Vous êtes chef de projet pour la construction d'une nouvelle aile d'un hôpital à Toulouse : 40 chambres et un bloc opératoire. Budget : 18 M€, durée : 30 mois. L'hôpital doit rester ouvert pendant les travaux. Les exigences sanitaires sont strictes et un organisme de contrôle valide chaque étape. Le directeur de l'hôpital est le sponsor. Les chirurgiens veulent participer au choix des équipements du bloc. Un entrepreneur général est sous contrat à prix forfaitaire avec révision de prix sur les matériaux."
      },
      {
        "prompt": "Les fondateurs demandent de nouvelles fonctionnalités en plein sprint. L'équipe est désorientée. Que faites-vous ?",
        "options": [
          "Allonger les sprints.",
          "Interdire aux fondateurs de parler à l'équipe.",
          "Rappeler le rôle du PO et du backlog : les nouvelles idées vont dans le backlog et sont priorisées pour les prochains sprints.",
          "Accepter chaque demande dans le sprint."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R2",
        "explanation": "Les nouvelles idées vont dans le backlog, priorisé par le PO. Le sprint en cours reste protégé. D désorganise l'équipe. B coupe le dialogue. A ne règle pas la cause.",
        "story": "Vous êtes cheffe de projet chez Payfast, une jeune entreprise parisienne de paiement mobile. Le projet : lancer une application de paiement entre particuliers en 6 mois. Une équipe Scrum de 7 personnes développe l'application. La conformité bancaire (lutte contre le blanchiment, protection des données) est obligatoire avant le lancement. Les fondateurs changent souvent d'avis sur les fonctionnalités. L'équipe s'épuise."
      },
      {
        "prompt": "L'équipe travaille tous les week-ends depuis un mois. Deux personnes parlent de partir. Que faites-vous ?",
        "options": [
          "Revenir à un rythme soutenable : revoir la capacité, le contenu des sprints et les priorités avec le PO et les fondateurs.",
          "Ne rien changer jusqu'au lancement.",
          "Recruter rapidement trois personnes.",
          "Leur offrir une prime pour rester."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P3",
        "explanation": "Le PMI attend un rythme soutenable. On revoit la capacité et les priorités. D et B ne traitent pas la cause. C prend du temps et ralentit l'équipe à court terme.",
        "story": "Vous êtes cheffe de projet chez Payfast, une jeune entreprise parisienne de paiement mobile. Le projet : lancer une application de paiement entre particuliers en 6 mois. Une équipe Scrum de 7 personnes développe l'application. La conformité bancaire (lutte contre le blanchiment, protection des données) est obligatoire avant le lancement. Les fondateurs changent souvent d'avis sur les fonctionnalités. L'équipe s'épuise."
      },
      {
        "prompt": "La conformité bancaire impose des contrôles d'identité des utilisateurs. Comment l'intégrer au produit ?",
        "options": [
          "Lancer sans contrôles et les ajouter plus tard.",
          "Laisser la banque partenaire s'en charger.",
          "Les intégrer dans le backlog avec une priorité élevée et dans la définition de « Terminé », avec l'aide d'un expert conformité.",
          "Les ajouter juste avant le lancement."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N2",
        "explanation": "La conformité s'intègre dès le départ, en priorité, avec un expert. D et A exposent l'entreprise. B transfère une obligation qui reste la vôtre.",
        "story": "Vous êtes cheffe de projet chez Payfast, une jeune entreprise parisienne de paiement mobile. Le projet : lancer une application de paiement entre particuliers en 6 mois. Une équipe Scrum de 7 personnes développe l'application. La conformité bancaire (lutte contre le blanchiment, protection des données) est obligatoire avant le lancement. Les fondateurs changent souvent d'avis sur les fonctionnalités. L'équipe s'épuise."
      },
      {
        "prompt": "Un fondateur veut communiquer une date de lancement à la presse. L'équipe n'est pas sûre de la tenir. Que faites-vous ?",
        "options": [
          "Interdire toute annonce.",
          "Présenter au fondateur les prévisions basées sur la vélocité et les risques, et proposer une communication prudente (fenêtre de lancement).",
          "Promettre que l'équipe fera tout pour y arriver.",
          "Laisser annoncer la date."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P5",
        "explanation": "On aligne les attentes avec des faits et on propose une communication prudente. D expose l'entreprise à une promesse non tenue. A est trop rigide. C promet sans base.",
        "story": "Vous êtes cheffe de projet chez Payfast, une jeune entreprise parisienne de paiement mobile. Le projet : lancer une application de paiement entre particuliers en 6 mois. Une équipe Scrum de 7 personnes développe l'application. La conformité bancaire (lutte contre le blanchiment, protection des données) est obligatoire avant le lancement. Les fondateurs changent souvent d'avis sur les fonctionnalités. L'équipe s'épuise."
      },
      {
        "prompt": "Pour décider des fonctionnalités du lancement, quelle approche est la plus adaptée ?",
        "options": [
          "Définir un produit minimum viable avec les fonctionnalités essentielles et conformes, puis enrichir après le lancement.",
          "Copier toutes les fonctionnalités des concurrents.",
          "Tout livrer au lancement.",
          "Laisser chaque développeur choisir."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R3",
        "explanation": "Le MVP livre l'essentiel conforme, puis on apprend. C retarde le lancement. D et B n'ont pas de lien avec la valeur.",
        "story": "Vous êtes cheffe de projet chez Payfast, une jeune entreprise parisienne de paiement mobile. Le projet : lancer une application de paiement entre particuliers en 6 mois. Une équipe Scrum de 7 personnes développe l'application. La conformité bancaire (lutte contre le blanchiment, protection des données) est obligatoire avant le lancement. Les fondateurs changent souvent d'avis sur les fonctionnalités. L'équipe s'épuise."
      },
      {
        "prompt": "Votre organisation crée un nouveau département. Vous dirigez le projet de mise en place. Les futurs employés ne savent pas ce qu'on attend d'eux. Que faites-vous en premier ?",
        "options": [
          "Attendre que les managers s'en occupent.",
          "Partager la vision et les objectifs du département, et clarifier les rôles avec eux.",
          "Leur envoyer l'organigramme.",
          "Rédiger des fiches de poste sans les consulter."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P1",
        "explanation": "Partager la vision et clarifier les rôles avec les personnes donne du sens. C est insuffisant. A et D excluent les personnes."
      },
      {
        "prompt": "Un membre de l'équipe refuse de travailler avec un collègue à cause d'un conflit passé. Que faites-vous ?",
        "options": [
          "Obliger la collaboration sans discussion.",
          "Parler avec chacun puis les réunir pour poser des règles de collaboration centrées sur le travail.",
          "Les séparer définitivement.",
          "Ignorer la situation."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P2",
        "explanation": "On traite le conflit en privé puis ensemble, avec des règles centrées sur le travail. C et D évitent le problème. A impose sans traiter la cause."
      },
      {
        "prompt": "Votre projet prévoit EV = 90 000 €, PV = 100 000 €, AC = 80 000 €. Quel est l'écart de délais (SV) ?",
        "options": [
          "−20 000 €",
          "−10 000 €",
          "+10 000 €",
          "+20 000 €"
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R6",
        "explanation": "SV = EV − PV = 90 000 − 100 000 = −10 000 €. Le projet est en retard. C correspond à l'écart de coût (CV = EV − AC = +10 000 €), pas à l'écart de délais."
      },
      {
        "prompt": "Vous devez présenter le projet à des parties prenantes non techniques. Quel support est le plus adapté ?",
        "options": [
          "Le cahier des charges technique complet.",
          "Le code source.",
          "Le registre des risques complet.",
          "Une présentation visuelle centrée sur les bénéfices, les étapes clés et ce qui change pour elles."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P8",
        "explanation": "On adapte la communication au public : bénéfices, étapes et impacts. Les autres supports sont trop techniques."
      },
      {
        "prompt": "Un membre de l'équipe demande à travailler à temps partiel pour raisons familiales. Que faites-vous ?",
        "options": [
          "Lui conseiller de quitter le projet.",
          "Refuser, le projet ne le permet pas.",
          "Accepter sans regarder l'impact.",
          "Étudier la demande avec lui et les RH, évaluer l'impact et ajuster l'organisation si possible."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R4",
        "explanation": "On étudie la demande avec la personne et les RH, puis on évalue l'impact. B et A ne cherchent pas de solution. C ignore l'impact."
      },
      {
        "prompt": "Quelles informations un plan de gestion des risques définit-il ?",
        "options": [
          "Le nom du fournisseur choisi.",
          "Les salaires de l'équipe.",
          "La méthode d'identification et d'analyse des risques.",
          "La liste définitive de tous les risques.",
          "Les échelles de probabilité et d'impact."
        ],
        "items": [],
        "correct": [
          "C",
          "E"
        ],
        "code": "N5",
        "explanation": "Le plan de gestion des risques définit la méthode et les échelles. La liste des risques est dans le registre, et elle évolue."
      },
      {
        "prompt": "Votre projet se termine. Les utilisateurs doivent être formés au nouveau système. Qui doit être impliqué dans la préparation de la formation ?",
        "options": [
          "Uniquement le sponsor.",
          "L'équipe projet, des représentants des utilisateurs et les futurs responsables de l'exploitation.",
          "Uniquement le formateur.",
          "Personne, les utilisateurs apprendront seuls."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P7",
        "explanation": "La formation se prépare avec ceux qui connaissent le système et ceux qui vont l'utiliser et l'exploiter. Les autres options sont incomplètes."
      },
      {
        "prompt": "Un client mécontent menace de rompre le contrat. Que faites-vous en premier ?",
        "options": [
          "Accepter toutes ses demandes.",
          "Écouter ses griefs, analyser la situation avec des faits et proposer un plan de redressement.",
          "Laisser le service juridique gérer.",
          "Rompre le contrat le premier."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P6",
        "explanation": "On écoute, on analyse avec des faits et on propose un plan. A promet sans analyse. C délègue trop tôt. D est une réaction excessive."
      },
      {
        "prompt": "Pendant la planification du sprint, l'équipe s'engage sur 50 points alors que sa vélocité moyenne est de 35. Que faites-vous ?",
        "options": [
          "Laisser faire, c'est leur engagement.",
          "Doubler la durée du sprint.",
          "Imposer 35 points.",
          "Partager la donnée de vélocité et poser la question du réalisme, tout en laissant l'équipe décider."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R8",
        "explanation": "Le Scrum Master partage les données et questionne, mais l'équipe décide de son engagement. A ne joue pas le rôle de coach. C retire la décision à l'équipe. B change le cadre."
      },
      {
        "prompt": "Votre organisation adopte une charte éthique sur l'usage de l'IA. Votre projet utilise un modèle d'IA pour trier des candidatures. Que faites-vous ?",
        "options": [
          "Vérifier avec les experts que l'usage respecte la charte et la réglementation (biais, transparence, contrôle humain), et adapter si nécessaire.",
          "Arrêter l'outil sans analyse.",
          "Rien, l'outil fonctionne.",
          "Cacher l'usage de l'IA."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N2",
        "explanation": "L'usage de l'IA doit respecter la charte et la réglementation (biais, transparence, contrôle humain). C ignore le risque. B sur-réagit. D est contraire à la transparence."
      },
      {
        "prompt": "Un sponsor vous demande de « faire au mieux » sans définir de critères de succès. Que faites-vous ?",
        "options": [
          "Refuser le projet.",
          "Proposer des critères de succès mesurables et les faire valider.",
          "Définir les critères vous-même sans validation.",
          "Commencer le travail."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P1",
        "explanation": "Des critères de succès mesurables et validés donnent un cap commun. D et C laissent une ambiguïté. A est extrême."
      },
      {
        "prompt": "Une partie prenante vous demande de ne plus la mettre en copie des e-mails, mais veut être informée des décisions importantes. Que faites-vous ?",
        "options": [
          "La retirer de toutes les communications.",
          "Lui demander de lire le dossier partagé.",
          "Continuer à la mettre en copie.",
          "Adapter le plan de communication : un résumé des décisions importantes selon le canal qu'elle préfère."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P8",
        "explanation": "On adapte la communication aux préférences de chaque partie prenante. A et B lui retirent l'information utile. C ignore sa demande."
      },
      {
        "prompt": "Associez chaque outil agile à son usage.",
        "options": [
          "Estimer de façon collective.",
          "Visualiser le travail restant dans le temps.",
          "Visualiser le parcours utilisateur et organiser les livraisons.",
          "Visualiser le flux de travail et ses étapes."
        ],
        "items": [
          "Carte d'histoires utilisateur (story map)",
          "Planning poker",
          "Burndown chart",
          "Tableau Kanban"
        ],
        "correct": [
          "C",
          "A",
          "B",
          "D"
        ],
        "code": "R3",
        "explanation": "La story map organise les livraisons par parcours. Le planning poker estime. Le burndown montre le travail restant. Le Kanban visualise le flux."
      },
      {
        "prompt": "Un problème récurrent de livraison fournisseur affecte votre projet depuis trois mois. Que faites-vous ?",
        "options": [
          "Changer de fournisseur sans analyse.",
          "Augmenter les stocks sans en parler.",
          "Accepter les retards.",
          "Analyser les causes avec le fournisseur, convenir d'un plan d'amélioration et appliquer les clauses du contrat si nécessaire."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R5",
        "explanation": "On traite la cause avec le fournisseur et on applique le contrat si nécessaire. C est passif. A décide sans analyse. B cache le problème et ajoute des coûts."
      },
      {
        "prompt": "Pendant la revue d'une phase, le sponsor constate que les bénéfices attendus ont diminué. Que faites-vous ?",
        "options": [
          "Continuer le projet sans changement.",
          "Cacher l'information.",
          "Mettre à jour le business case et présenter au comité des options (continuer, ajuster, arrêter).",
          "Arrêter le projet sans consulter."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R10",
        "explanation": "Le business case se met à jour et la gouvernance décide sur des options. A ignore la valeur. B est malhonnête. D dépasse votre autorité."
      },
      {
        "prompt": "La loi sur l'accessibilité numérique s'étend à votre secteur. Votre site sera concerné l'an prochain. Que faites-vous ?",
        "options": [
          "Évaluer l'écart du site avec les exigences et planifier la mise en conformité.",
          "Attendre la date d'application.",
          "Ignorer, le site fonctionne.",
          "Supprimer le site."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N8",
        "explanation": "On évalue l'écart et on planifie tôt. B attend trop. C ignore une obligation. D est disproportionné."
      },
      {
        "prompt": "Combien de canaux de communication supplémentaires sont créés quand une équipe passe de 5 à 8 personnes ?",
        "options": [
          "28",
          "10",
          "18",
          "3"
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P8",
        "explanation": "5 personnes : 5 × 4 / 2 = 10 canaux. 8 personnes : 8 × 7 / 2 = 28 canaux. Différence : 28 − 10 = 18. A est le total pour 8 personnes."
      },
      {
        "prompt": "Le projet a pris du retard. Vous voulez savoir quelles activités peuvent glisser sans retarder la fin. Que regardez-vous ?",
        "options": [
          "Le registre des parties prenantes.",
          "La marge totale de chaque activité.",
          "La charte.",
          "Le budget."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R8",
        "explanation": "La marge totale indique de combien une activité peut glisser sans retarder la fin."
      },
      {
        "prompt": "Un membre de l'équipe vous signale qu'il a vu un collègue copier des données clients sur une clé USB personnelle. Que faites-vous ?",
        "options": [
          "Fouiller les affaires du collègue.",
          "Annoncer l'incident à toute l'équipe.",
          "Ignorer.",
          "Vérifier les faits rapidement, appliquer la procédure de sécurité de l'organisation et impliquer les responsables compétents."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N2",
        "explanation": "Une fuite possible de données se traite rapidement selon la procédure de sécurité, avec les bons responsables. C laisse le risque. A est illégal. B expose la personne sans vérifier."
      },
      {
        "prompt": "Votre projet doit transférer un système à une équipe de maintenance externe. Que doit contenir la passation ?",
        "options": [
          "Le code source uniquement.",
          "La documentation technique et fonctionnelle, les accès, les procédures et une période d'accompagnement.",
          "Un e-mail de fin de projet.",
          "Rien, l'équipe externe se débrouillera."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P7",
        "explanation": "Une passation complète comprend documentation, accès, procédures et accompagnement. A, C et D sont insuffisants."
      },
      {
        "prompt": "Vous êtes chef de projet dans une organisation fonctionnelle. Votre autorité sur les ressources est faible. Quelle compétence est la plus utile ?",
        "options": [
          "Le contrôle des horaires.",
          "L'influence et la négociation avec les responsables fonctionnels.",
          "La menace d'escalade.",
          "L'autorité hiérarchique."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P3",
        "explanation": "Dans une organisation fonctionnelle, le chef de projet a peu d'autorité formelle : l'influence et la négociation sont essentielles. D n'existe pas ici. A et C nuisent aux relations."
      },
      {
        "prompt": "Un changement approuvé est mis en œuvre. Que devez-vous vérifier ensuite ?",
        "options": [
          "Rien, il est approuvé.",
          "Que le changement a été réalisé comme prévu et que les documents et références de base ont été mis à jour.",
          "Que le budget a augmenté.",
          "Que le demandeur est satisfait uniquement."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N3",
        "explanation": "Après la mise en œuvre, on vérifie que le changement est réalisé et que les documents sont à jour. Les autres options sont incomplètes."
      },
      {
        "prompt": "L'équipe agile n'arrive pas à finir les éléments du sprint parce qu'elle attend souvent les validations d'un service externe. Que faites-vous ?",
        "options": [
          "Supprimer les validations.",
          "Ignorer, ce n'est pas dans votre périmètre.",
          "Traiter cette attente comme un obstacle : rencontrer le service pour convenir de délais de validation, et l'inviter à intervenir plus tôt.",
          "Allonger les sprints."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N4",
        "explanation": "Une attente répétée est un obstacle à lever avec le service concerné. B est passif. A contourne une exigence. D ne règle pas la cause."
      },
      {
        "prompt": "Un risque a une probabilité de 10 % et un impact de 500 000 €. Un autre a une probabilité de 50 % et un impact de 80 000 €. Lequel a la plus forte valeur monétaire attendue ?",
        "options": [
          "On ne peut pas comparer.",
          "Le second (40 000 €).",
          "Le premier (50 000 €).",
          "Ils sont égaux."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N5",
        "explanation": "EMV 1 = 0,1 × 500 000 = 50 000 €. EMV 2 = 0,5 × 80 000 = 40 000 €. Le premier a la plus forte EMV."
      },
      {
        "prompt": "Votre équipe a un nouveau membre très compétent mais qui travaille seul et ne partage pas. Que faites-vous ?",
        "options": [
          "Lui parler de l'importance du travail d'équipe et lui proposer des occasions de partage (binômage, revues).",
          "Le critiquer en réunion.",
          "Le laisser faire, il est efficace.",
          "Le remplacer."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P3",
        "explanation": "On développe la collaboration par le dialogue et des occasions de partage. C crée une dépendance. D et B sont excessifs."
      },
      {
        "prompt": "Un client demande une remise parce qu'il est mécontent d'un retard. Le retard vient d'une décision tardive du client lui-même. Que faites-vous ?",
        "options": [
          "Ignorer la demande.",
          "Rappeler avec des faits l'origine du retard, rester à l'écoute et chercher une solution qui préserve la relation.",
          "Accorder la remise.",
          "Refuser sèchement."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P6",
        "explanation": "On reste factuel et à l'écoute, et on cherche une solution. C récompense un argument faux. D et A nuisent à la relation."
      },
      {
        "prompt": "Quels éléments favorisent le transfert de connaissances dans un projet ?",
        "options": [
          "Un expert qui garde le savoir pour lui.",
          "Aucune documentation.",
          "Des retours d'expérience réguliers.",
          "La rotation rapide sans passation.",
          "Une base de connaissances partagée et à jour."
        ],
        "items": [],
        "correct": [
          "C",
          "E"
        ],
        "code": "P7",
        "explanation": "Une base partagée et des retours réguliers diffusent le savoir. A, B et D le perdent."
      },
      {
        "prompt": "Pendant une réunion de pilotage, un membre du comité critique durement le travail de l'équipe sans arguments. Que faites-vous ?",
        "options": [
          "Quitter la réunion.",
          "Répondre sur le même ton.",
          "Accuser un autre service.",
          "Rester factuel, demander des précisions et proposer d'analyser les points soulevés."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P2",
        "explanation": "On reste factuel et on transforme la critique en analyse. B envenime. A fuit. C cherche un coupable."
      },
      {
        "prompt": "L'activité A (4 jours) précède B (6 jours). C (3 jours) commence en même temps que A et précède D (5 jours). B et D précèdent E (2 jours). Quelle est la durée du projet ?",
        "options": [
          "12 jours",
          "10 jours",
          "20 jours",
          "14 jours"
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R8",
        "explanation": "Chemin A-B-E = 4 + 6 + 2 = 12 jours. Chemin C-D-E = 3 + 5 + 2 = 10 jours. Le chemin critique est A-B-E : 12 jours."
      },
      {
        "prompt": "Votre organisation demande d'appliquer un processus de sélection des fournisseurs avec appel d'offres. Le sponsor veut choisir directement un fournisseur qu'il connaît. Que faites-vous ?",
        "options": [
          "Suivre le sponsor.",
          "Choisir un autre fournisseur sans le dire.",
          "Rappeler la règle de l'organisation et les risques (conformité, conflit d'intérêts), et proposer de l'inclure dans l'appel d'offres.",
          "Annuler l'achat."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R5",
        "explanation": "Les règles d'achat s'appliquent à tous. On explique les risques et on propose une solution conforme. A va contre la règle. B manque de transparence. D est extrême."
      },
      {
        "prompt": "Votre équipe utilise un nouvel outil de gestion basé sur l'IA qui prévoit les retards. Les prévisions semblent incohérentes. Que faites-vous ?",
        "options": [
          "Comparer les prévisions avec les données réelles et l'avis de l'équipe, et signaler les incohérences au fournisseur de l'outil.",
          "Masquer les prévisions.",
          "Suivre l'outil.",
          "Supprimer l'outil."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R9",
        "explanation": "Un outil d'IA se vérifie avec les données réelles et l'expertise de l'équipe. C suit l'outil aveuglément. D et B réagissent sans analyse."
      },
      {
        "prompt": "Un projet utilise une approche hybride. Le sponsor demande un indicateur unique d'avancement. Que proposez-vous ?",
        "options": [
          "Le pourcentage des tâches du Gantt.",
          "Le nombre d'heures travaillées.",
          "Un indicateur basé sur les livrables terminés et acceptés (prédictifs et incréments agiles), relié aux jalons.",
          "La vélocité de l'équipe agile."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R9",
        "explanation": "En hybride, un indicateur basé sur les livrables terminés et acceptés, relié aux jalons, couvre tout le projet. A et D ne couvrent qu'une partie. B mesure l'effort."
      },
      {
        "prompt": "Vous découvrez qu'un membre de l'équipe a menti sur ses qualifications. Que faites-vous ?",
        "options": [
          "L'exposer devant l'équipe.",
          "Ignorer s'il travaille bien.",
          "Le licencier vous-même.",
          "Traiter la situation selon les politiques RH de l'organisation, en vérifiant les faits."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N2",
        "explanation": "Une fausse déclaration se traite selon les politiques RH, après vérification. B ignore une faute. A humilie. C dépasse votre autorité."
      },
      {
        "prompt": "Le produit livré par votre projet ne génère pas les bénéfices attendus six mois après la mise en service. Qui doit analyser la situation en priorité ?",
        "options": [
          "Le fournisseur.",
          "L'équipe projet dissoute.",
          "Le propriétaire des bénéfices, avec l'appui de la gouvernance.",
          "Personne."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R3",
        "explanation": "Après le projet, le propriétaire des bénéfices et la gouvernance suivent les bénéfices."
      },
      {
        "prompt": "Associez chaque type de dépendance à son exemple.",
        "options": [
          "Les tests ne peuvent finir que lorsque le développement est fini.",
          "On ne peut peindre un mur qu'une fois qu'il est construit.",
          "La rédaction de la documentation commence en même temps que le développement."
        ],
        "items": [
          "Fin à début",
          "Début à début",
          "Fin à fin"
        ],
        "correct": [
          "B",
          "C",
          "A"
        ],
        "code": "R8",
        "explanation": "Fin à début : B commence quand A finit. Début à début : B commence quand A commence. Fin à fin : B finit quand A finit."
      },
      {
        "prompt": "Les membres de votre équipe ont des niveaux d'expérience très différents. Comment favoriser la montée en compétences ?",
        "options": [
          "Confier les tâches complexes uniquement aux experts.",
          "Laisser chacun progresser seul.",
          "Former uniquement les débutants à l'extérieur.",
          "Mettre en place du mentorat, du binômage et des partages de connaissances réguliers."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P7",
        "explanation": "Mentorat, binômage et partages réguliers développent l'équipe. B et C isolent. A crée une dépendance."
      },
      {
        "prompt": "Un projet prédictif a une référence de base approuvée. Le client veut modifier une exigence importante. Qui approuve normalement le changement ?",
        "options": [
          "L'équipe.",
          "Le comité de contrôle des changements (ou l'instance prévue par la gouvernance).",
          "Le chef de projet seul.",
          "Le client seul."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N3",
        "explanation": "En prédictif, les changements importants sont approuvés par le comité prévu par la gouvernance. Le chef de projet a parfois une autorité limitée par des seuils."
      },
      {
        "prompt": "Votre projet prend du retard à cause d'un obstacle que l'équipe a signalé il y a deux semaines. Vous ne l'avez pas encore traité. Que faites-vous ?",
        "options": [
          "Escalader immédiatement.",
          "Le traiter en priorité, informer l'équipe de vos actions et revoir votre suivi des obstacles.",
          "Attendre qu'il se règle.",
          "Demander à l'équipe de le contourner."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N4",
        "explanation": "Lever les obstacles est une responsabilité clé. On agit, on informe l'équipe et on améliore le suivi. C est passif. D renvoie le problème. A escalade sans avoir agi."
      },
      {
        "prompt": "Pour estimer les coûts d'un bâtiment, vous utilisez un coût moyen de 2 000 € par m². Quelle technique utilisez-vous ?",
        "options": [
          "Paramétrique.",
          "Ascendante.",
          "À trois points.",
          "Par analogie."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R6",
        "explanation": "Un coût par unité (€/m²) est une estimation paramétrique."
      },
      {
        "prompt": "Une partie prenante veut absolument être informée de chaque détail technique. Elle a une influence faible. Que faites-vous ?",
        "options": [
          "Lui envoyer tout.",
          "La tenir informée selon son intérêt, avec un effort proportionné.",
          "L'ignorer.",
          "La gérer de près comme le sponsor."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P4",
        "explanation": "Faible influence, fort intérêt : on la tient informée, avec un effort proportionné. A et D sont disproportionnés. C ignore une partie prenante."
      },
      {
        "prompt": "L'équipe a découvert une meilleure façon de réaliser un livrable, plus rapide et moins chère, qui respecte les exigences. Le projet est prédictif. Que faites-vous ?",
        "options": [
          "Attendre le prochain projet.",
          "L'appliquer sans rien dire.",
          "Ignorer l'idée.",
          "Évaluer l'impact. Si la référence de base change, passer par le processus de changement."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R2",
        "explanation": "Une amélioration qui modifie la référence de base passe par le processus de changement. B crée un écart non documenté. C et A gaspillent une opportunité."
      },
      {
        "prompt": "Vous constatez que les retrospectives de l'équipe deviennent des séances de plaintes sans actions. Que faites-vous ?",
        "options": [
          "Les animer vous-même en imposant les sujets.",
          "Les supprimer.",
          "Inviter le sponsor.",
          "Changer de format, recentrer sur des actions concrètes et suivre leur réalisation."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N6",
        "explanation": "Changer de format et recentrer sur des actions concrètes rend la rétrospective utile. B supprime l'amélioration. A retire la parole à l'équipe. C change la dynamique sans raison."
      },
      {
        "prompt": "Un nouvel impôt sur les emballages plastiques entre en vigueur. Votre produit utilise beaucoup d'emballages. Que faites-vous ?",
        "options": [
          "Attendre la facture.",
          "Augmenter le prix sans analyse.",
          "Rien, ce n'est pas le rôle du projet.",
          "Analyser l'impact financier et les options (emballages alternatifs), et en discuter avec le sponsor."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N8",
        "explanation": "Un changement fiscal se traite par l'analyse de l'impact et des options avec le sponsor. C, B et A sont passifs ou non analysés."
      },
      {
        "prompt": "Un membre de l'équipe vous dit qu'il ne comprend pas comment son travail contribue au projet. Que faites-vous ?",
        "options": [
          "Ignorer la question.",
          "Lui donner d'autres tâches.",
          "Lui expliquer le lien entre ses tâches, les objectifs du projet et les bénéfices attendus.",
          "Lui dire de faire ce qu'on lui demande."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P1",
        "explanation": "Relier le travail aux objectifs donne du sens. D et A démotivent. B ne répond pas à la question."
      },
      {
        "prompt": "Quelles sont des caractéristiques d'un bon critère d'acceptation ?",
        "options": [
          "Il est défini après la livraison.",
          "Il est compris et validé par le PO et l'équipe.",
          "Il dépend de l'humeur du client.",
          "Il est vague pour laisser de la souplesse.",
          "Il est vérifiable."
        ],
        "items": [],
        "correct": [
          "B",
          "E"
        ],
        "code": "R7",
        "explanation": "Un bon critère d'acceptation est vérifiable et partagé. D, A et C le rendent inutile."
      },
      {
        "prompt": "Votre projet a un budget de 2 M€. Une hausse des taux de change augmente le coût d'équipements importés. Que faites-vous ?",
        "options": [
          "Réduire la qualité.",
          "Ignorer.",
          "Évaluer l'impact, mettre à jour les prévisions, utiliser la réserve prévue si le risque était identifié, et informer le sponsor.",
          "Annuler les achats."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R6",
        "explanation": "On évalue l'impact, on met à jour les prévisions, on utilise la réserve si le risque était prévu et on informe le sponsor."
      },
      {
        "prompt": "L'équipe fait face à un problème qui touche plusieurs projets de l'organisation. Que faites-vous ?",
        "options": [
          "L'ignorer.",
          "Le signaler au PMO ou à la gouvernance pour une solution commune.",
          "Attendre qu'un autre projet le résolve.",
          "Le résoudre seul pour votre projet."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N1",
        "explanation": "Un problème qui touche plusieurs projets relève de la gouvernance ou du PMO. D, A et C ignorent la dimension commune."
      },
      {
        "prompt": "Pendant la phase d'initiation, vous réalisez une analyse des parties prenantes. Quel est son objectif principal ?",
        "options": [
          "Préparer les contrats.",
          "Choisir les membres de l'équipe.",
          "Faire une liste de contacts.",
          "Comprendre les intérêts, l'influence et les attentes des parties prenantes pour planifier leur engagement."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P4",
        "explanation": "L'analyse des parties prenantes sert à comprendre leurs intérêts, leur influence et leurs attentes pour planifier leur engagement."
      },
      {
        "prompt": "Un consultant propose d'externaliser une partie du projet à bas coût dans un pays où les conditions de travail ne respectent pas les normes de votre organisation. Que faites-vous ?",
        "options": [
          "Accepter, le coût est intéressant.",
          "Demander au consultant de cacher l'information.",
          "Refuser cette option, car elle va contre les valeurs et les politiques de l'organisation, et chercher d'autres solutions.",
          "Accepter sans le dire au sponsor."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N8",
        "explanation": "La responsabilité sociale fait partie des valeurs de l'organisation et du PMI. On refuse et on cherche une autre solution. A, D et B ignorent l'éthique."
      },
      {
        "prompt": "L'équipe ne parvient pas à respecter la définition de « Terminé » faute de temps. Le PO propose de l'assouplir. Que conseillez-vous ?",
        "options": [
          "Analyser les conséquences sur la qualité avec l'équipe et le PO, et ajuster plutôt la quantité de travail du sprint.",
          "Ajouter des heures supplémentaires.",
          "L'assouplir sans discussion.",
          "Supprimer la définition de « Terminé »."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R7",
        "explanation": "On protège la qualité en ajustant la quantité de travail, pas en assouplissant la définition. C et D sacrifient la qualité. B n'est pas durable."
      },
      {
        "prompt": "Votre projet prédictif est à 50 % de son avancement. Le sponsor demande une prévision fiable de la date de fin. Quel outil est le plus adapté ?",
        "options": [
          "L'analyse de la valeur acquise (SPI) et le chemin critique mis à jour.",
          "L'intuition de l'équipe.",
          "Le registre des parties prenantes.",
          "La charte."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R9",
        "explanation": "L'analyse de la valeur acquise et le chemin critique à jour fondent une prévision fiable. B n'est pas factuel. C et D ne mesurent pas l'avancement."
      },
      {
        "prompt": "Vous devez planifier les ressources d'un projet avec des pics de charge. Une technique ajuste les dates des activités pour respecter la disponibilité des ressources, quitte à allonger le projet. Laquelle ?",
        "options": [
          "La compression.",
          "L'exécution accélérée.",
          "Le lissage des ressources.",
          "Le nivellement des ressources."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R4",
        "explanation": "Le nivellement modifie les dates pour respecter la disponibilité des ressources et peut allonger le projet. Le lissage reste dans les marges sans changer la date de fin."
      },
      {
        "prompt": "Quelles situations justifient de passer par un contrat à prix forfaitaire ?",
        "options": [
          "Le besoin est très flou.",
          "Le besoin est bien défini et stable.",
          "L'acheteur veut connaître le coût à l'avance.",
          "Le travail est de la recherche exploratoire.",
          "Le fournisseur refuse tout engagement."
        ],
        "items": [],
        "correct": [
          "B",
          "C"
        ],
        "code": "R5",
        "explanation": "Le prix forfaitaire convient à un besoin clair et stable, quand l'acheteur veut connaître le coût à l'avance. A et D appellent des contrats plus souples."
      },
      {
        "prompt": "Votre équipe doit utiliser un nouveau logiciel imposé par l'organisation. Certains membres ont du mal. Que faites-vous ?",
        "options": [
          "Les laisser se débrouiller.",
          "Revenir à l'ancien logiciel.",
          "Remplacer ces membres.",
          "Organiser une formation adaptée et identifier des référents dans l'équipe."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N7",
        "explanation": "On accompagne le changement par la formation et des référents. A laisse les personnes seules. B refuse une décision de l'organisation. C est excessif."
      },
      {
        "prompt": "Votre projet produit un rapport d'état chaque mois. Le sponsor dit qu'il ne le lit pas car il est trop long. Que faites-vous ?",
        "options": [
          "Arrêter les rapports.",
          "Continuer ainsi.",
          "L'envoyer à une autre personne.",
          "Le revoir avec lui : synthèse en une page, indicateurs clés, décisions attendues."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P8",
        "explanation": "On adapte la communication au destinataire. B et C ne règlent rien. A supprime l'information."
      },
      {
        "prompt": "Deux départements se disputent la propriété d'un livrable du projet. Que faites-vous ?",
        "options": [
          "Diviser le livrable en deux.",
          "Laisser les départements régler entre eux.",
          "Attribuer le livrable au département le plus puissant.",
          "Faire clarifier la propriété par la gouvernance du projet, en s'appuyant sur la charte et les objectifs."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N1",
        "explanation": "La gouvernance tranche sur la propriété des livrables en s'appuyant sur la charte et les objectifs. C, B et A évitent la décision ou la rendent arbitraire."
      },
      {
        "prompt": "Un client demande de supprimer une fonctionnalité qui avait été priorisée. Le projet est agile. Que se passe-t-il ?",
        "options": [
          "Il faut passer par le CCB.",
          "Le Scrum Master décide.",
          "L'équipe la développe quand même.",
          "Le PO retire ou dépriorise l'élément dans le backlog, après échange avec le client."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R2",
        "explanation": "En agile, le PO gère le backlog, y compris le retrait d'éléments. C gaspille l'effort. B n'est pas son rôle. A est un réflexe prédictif."
      },
      {
        "prompt": "Votre organisation dispose d'une base de leçons apprises. Quand la consulter ?",
        "options": [
          "Seulement à la clôture.",
          "Jamais.",
          "Dès l'initiation et la planification, puis tout au long du projet.",
          "Seulement en cas d'échec."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N6",
        "explanation": "Les leçons apprises se consultent dès le début et tout au long du projet."
      },
      {
        "prompt": "Un nouveau membre arrive d'une culture où l'on parle très directement. Certains collègues trouvent ses remarques blessantes. Que faites-vous ?",
        "options": [
          "Ignorer.",
          "Parler avec lui des attentes de communication de l'équipe et aider l'équipe à mieux comprendre les différences de style.",
          "Lui demander de se taire.",
          "Le changer d'équipe."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P2",
        "explanation": "On aide chacun à comprendre les différences de style et on clarifie les attentes. C et D excluent. A laisse le conflit grandir."
      },
      {
        "prompt": "Un risque de forte inondation menace votre chantier. Vous souscrivez une assurance. Quelle stratégie appliquez-vous ?",
        "options": [
          "Éviter.",
          "Accepter.",
          "Atténuer.",
          "Transférer."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N5",
        "explanation": "L'assurance transfère l'impact financier à un tiers."
      },
      {
        "prompt": "Le PO est absent pour trois semaines. Personne n'est désigné pour le remplacer. Que faites-vous ?",
        "options": [
          "Prioriser le backlog vous-même.",
          "Arrêter les sprints.",
          "Faire désigner avec le PO et le sponsor une personne habilitée à décider pendant son absence.",
          "Laisser l'équipe choisir ce qu'elle veut faire."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R3",
        "explanation": "Le rôle de PO doit être tenu. On fait désigner un remplaçant habilité. A prend le rôle du PO. B et D bloquent ou désorganisent."
      },
      {
        "prompt": "Votre projet de déménagement d'un centre de données doit être réalisé un week-end précis. Comment réduire le risque ?",
        "options": [
          "Faire confiance au prestataire sans vérifier.",
          "Préparer un plan détaillé, des répétitions, des critères de go/no-go et un plan de retour arrière.",
          "Déplacer le centre de données en semaine sans prévenir.",
          "Improviser le jour J."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N5",
        "explanation": "Un plan détaillé, des répétitions, des critères de go/no-go et un retour arrière réduisent le risque. D et A sont risqués. C crée d'autres problèmes."
      },
      {
        "prompt": "Une partie prenante se plaint que l'équipe ne répond pas à ses demandes. Que faites-vous en premier ?",
        "options": [
          "Comprendre la nature des demandes et le canal utilisé, puis clarifier le processus de demande et les délais.",
          "Escalader au sponsor.",
          "Demander à l'équipe de répondre à toutes ses demandes.",
          "L'ignorer."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P4",
        "explanation": "On comprend avant d'agir et on clarifie le processus. C surcharge l'équipe sans analyse. D ignore la partie prenante. B escalade trop tôt."
      },
      {
        "prompt": "Le cycle de vie de votre projet est itératif. Qu'est-ce que cela signifie ?",
        "options": [
          "Tout le produit est livré à la fin.",
          "Il n'y a pas de planification.",
          "Le produit est développé par cycles répétés qui permettent d'affiner la solution grâce aux retours.",
          "Les phases sont figées."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R1",
        "explanation": "L'itératif affine la solution par cycles répétés et retours."
      },
      {
        "prompt": "Un fournisseur demande un paiement anticipé important avant toute livraison. Que faites-vous ?",
        "options": [
          "Payer sans discussion.",
          "Refuser tout paiement.",
          "Évaluer le risque avec les achats et négocier des paiements liés à des jalons de livraison.",
          "Payer en cachette."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R5",
        "explanation": "On évalue le risque et on lie les paiements aux livraisons. A prend un risque. B bloque la relation. D est contraire à l'éthique."
      },
      {
        "prompt": "L'équipe a terminé la phase de conception. Avant de passer à la réalisation, que faites-vous ?",
        "options": [
          "Augmenter le budget.",
          "Changer d'équipe.",
          "Organiser une revue de fin de phase pour valider les livrables et la décision de continuer.",
          "Commencer directement la réalisation."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R10",
        "explanation": "Une revue de fin de phase valide les livrables et la décision de continuer."
      },
      {
        "prompt": "Associez chaque coût de la qualité à sa catégorie.",
        "options": [
          "Coût de prévention.",
          "Coût d'évaluation.",
          "Coût de défaillance interne.",
          "Coût de défaillance externe."
        ],
        "items": [
          "Formation de l'équipe",
          "Inspection des livrables",
          "Reprise d'un défaut avant livraison",
          "Réparation sous garantie chez le client"
        ],
        "correct": [
          "A",
          "B",
          "C",
          "D"
        ],
        "code": "R7",
        "explanation": "Prévention : éviter les défauts. Évaluation : contrôler. Défaillance interne : défaut trouvé avant livraison. Défaillance externe : défaut trouvé par le client."
      },
      {
        "prompt": "Votre organisation interdit l'usage d'outils d'IA publics pour des documents confidentiels. Un membre de l'équipe l'ignore. Que faites-vous ?",
        "options": [
          "Laisser faire.",
          "Le dénoncer publiquement.",
          "Lui rappeler la règle en privé, évaluer avec la sécurité si des données ont été exposées et proposer un outil autorisé.",
          "Interdire tous les outils informatiques."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N2",
        "explanation": "On rappelle la règle en privé, on évalue l'exposition et on propose une alternative conforme. A tolère le risque. B humilie. D est disproportionné."
      },
      {
        "prompt": "Votre projet doit livrer un nouvel outil à 2 000 employés. Comment mesurer l'adoption ?",
        "options": [
          "Ne pas la mesurer.",
          "Demander au sponsor s'il est content.",
          "Suivre des indicateurs d'usage (connexions, fonctionnalités utilisées) et de satisfaction.",
          "Compter les e-mails envoyés."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N7",
        "explanation": "L'adoption se mesure par l'usage réel et la satisfaction."
      },
      {
        "prompt": "Un membre de l'équipe a un comportement irrespectueux répété envers ses collègues. Une discussion privée n'a rien changé. Que faites-vous ?",
        "options": [
          "Documenter les faits et impliquer son responsable hiérarchique et les RH selon les politiques.",
          "Le retirer vous-même du projet.",
          "L'humilier en réunion.",
          "Ignorer."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P3",
        "explanation": "Après un échange privé sans effet, on documente et on implique les bonnes personnes selon les politiques. D tolère. C humilie. B dépasse souvent votre autorité."
      },
      {
        "prompt": "La valeur acquise est de 250 000 €, le coût réel de 200 000 €, la valeur planifiée de 300 000 €. Quel énoncé est vrai ?",
        "options": [
          "En retard, au-dessus du budget.",
          "En retard, sous le budget.",
          "En avance, au-dessus du budget.",
          "En avance, sous le budget."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R6",
        "explanation": "EV < PV : en retard (SPI ≈ 0,83). EV > AC : sous le budget (CPI = 1,25)."
      },
      {
        "prompt": "Vous remarquez que votre équipe passe beaucoup de temps sur des fonctionnalités peu utilisées. Que proposez-vous ?",
        "options": [
          "Continuer.",
          "Arrêter toutes les fonctionnalités.",
          "Ajouter des développeurs.",
          "Analyser l'usage réel avec le PO et repriorer le backlog selon la valeur."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R3",
        "explanation": "On s'appuie sur l'usage réel pour prioriser la valeur. A gaspille l'effort. B et C ne répondent pas au problème."
      },
      {
        "prompt": "Quelles actions aident à prévenir les conflits dans une équipe ?",
        "options": [
          "Une information inégale entre membres.",
          "Des accords d'équipe construits ensemble.",
          "L'absence de réunions.",
          "Des objectifs individuels concurrents.",
          "Des rôles et des responsabilités clairs."
        ],
        "items": [],
        "correct": [
          "B",
          "E"
        ],
        "code": "P2",
        "explanation": "Des rôles clairs et des accords d'équipe préviennent les conflits. D, A et C les favorisent."
      },
      {
        "prompt": "Le client demande que le produit soit compatible avec un ancien système qu'il utilise. Ce n'était pas prévu. Le projet est prédictif. Que faites-vous ?",
        "options": [
          "Refuser.",
          "Ajouter la compatibilité.",
          "Analyser l'impact et traiter la demande par le processus de changement.",
          "Demander à l'équipe de le faire le week-end."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R2",
        "explanation": "En prédictif, une nouvelle exigence passe par le processus de changement. B crée une dérive. A refuse sans analyse. D n'est pas durable."
      },
      {
        "prompt": "Votre équipe est composée de prestataires de plusieurs sociétés. Les règles de travail diffèrent. Que faites-vous ?",
        "options": [
          "Laisser chacun suivre ses règles.",
          "Établir des accords de travail communs au projet, compatibles avec les contrats de chacun.",
          "Remplacer les prestataires.",
          "Imposer les règles de votre société sans regarder les contrats."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P3",
        "explanation": "Des accords communs, compatibles avec les contrats, créent une équipe cohérente. A crée de la confusion. D ignore les contrats. C est excessif."
      },
      {
        "prompt": "Vous préparez le budget d'un projet. Quel est l'ordre logique ?",
        "options": [
          "Réserve de management, puis contingence, puis estimations.",
          "Estimation des coûts des activités, agrégation, ajout de la contingence pour former la référence de base des coûts, puis ajout de la réserve de management pour le budget total.",
          "Référence de base, puis estimations.",
          "Budget, puis estimation des coûts, puis référence de base."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R6",
        "explanation": "On agrège les estimations, on ajoute la contingence pour obtenir la référence de base des coûts, puis la réserve de management pour le budget total."
      },
      {
        "prompt": "Un sous-traitant ne respecte pas les règles de sécurité sur le chantier. Un accident a failli arriver. Que faites-vous ?",
        "options": [
          "Ignorer.",
          "Résilier le contrat immédiatement.",
          "Attendre un accident.",
          "Arrêter le travail dangereux, rappeler les obligations contractuelles de sécurité, documenter et exiger des mesures correctives."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R5",
        "explanation": "La sécurité prime. On arrête le danger, on rappelle le contrat et on exige des corrections. A et C sont dangereux. B est prématuré."
      },
      {
        "prompt": "Votre sponsor vous demande d'intégrer au projet un objectif d'insertion professionnelle (embauche de jeunes en formation). Que faites-vous ?",
        "options": [
          "L'intégrer comme exigence avec des indicateurs, et analyser l'impact sur l'organisation du travail.",
          "Le confier aux RH sans suivi.",
          "Refuser, ce n'est pas un objectif de projet.",
          "Accepter sans planifier."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N8",
        "explanation": "Un objectif social se traite comme une exigence mesurable, intégrée au plan. C refuse une demande légitime. D et B ne la suivent pas."
      },
      {
        "prompt": "Votre projet a beaucoup de dépendances avec d'autres projets du programme. Qui coordonne ces dépendances ?",
        "options": [
          "Le responsable de programme, avec les chefs de projet.",
          "Chaque chef de projet seul.",
          "Le PO.",
          "Personne."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N1",
        "explanation": "Le responsable de programme coordonne les dépendances entre projets, avec les chefs de projet."
      },
      {
        "prompt": "Pendant la clôture, vous découvrez qu'un livrable n'a jamais été formellement accepté. Que faites-vous ?",
        "options": [
          "Supprimer le livrable.",
          "Considérer qu'il est accepté.",
          "Obtenir l'acceptation formelle du client avant de clore.",
          "Clore sans en parler."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R10",
        "explanation": "Chaque livrable doit être formellement accepté avant la clôture. B, A et D contournent l'acceptation."
      },
      {
        "prompt": "Le diagramme de flux cumulé (CFD) de votre équipe Kanban montre que la bande « En cours » s'élargit de semaine en semaine, alors que la bande « Terminé » progresse lentement. Que signifie cette situation ?",
        "options": [
          "L'équipe livre de plus en plus vite.",
          "Le travail en cours s'accumule : il faut réduire le WIP et traiter les blocages.",
          "Le graphique est normal.",
          "Il faut ajouter une colonne."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R9",
        "explanation": "Une bande « En cours » qui s'élargit montre une accumulation de travail. On réduit le WIP et on traite les blocages.",
        "chart": "3-91"
      },
      {
        "prompt": "Votre équipe et le client ont une vision différente du « succès » du projet. L'équipe pense délais, le client pense satisfaction des utilisateurs. Que faites-vous ?",
        "options": [
          "Suivre la vision de l'équipe.",
          "Ignorer la différence.",
          "Suivre la vision du client sans en parler à l'équipe.",
          "Organiser un échange pour définir ensemble des critères de succès qui intègrent les deux dimensions."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P1",
        "explanation": "On construit des critères de succès communs. A et C prennent parti. B laisse un désaccord qui reviendra."
      },
      {
        "prompt": "Un membre de l'équipe vous confie qu'il est harcelé par un collègue. Que faites-vous ?",
        "options": [
          "Lui dire de régler cela lui-même.",
          "Attendre d'avoir d'autres plaintes.",
          "Prendre la situation au sérieux, le protéger et suivre immédiatement la procédure de l'organisation avec les RH.",
          "Organiser une confrontation devant l'équipe."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P3",
        "explanation": "Le harcèlement est grave : on protège la personne et on suit la procédure avec les RH. A, D et B sont inacceptables."
      },
      {
        "prompt": "Un expert de l'équipe va être réaffecté à un autre projet dans deux semaines. Que faites-vous ?",
        "options": [
          "Retarder sa réaffectation sans en parler.",
          "Lui demander de rester disponible le soir.",
          "Organiser avec lui une passation (documentation, sessions avec les collègues) avant son départ.",
          "Rien."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P7",
        "explanation": "La passation s'organise avant le départ. D perd le savoir. B n'est pas respectueux. A manque de transparence."
      },
      {
        "prompt": "Une partie prenante clé est très occupée et ne peut assister à aucune revue. Comment garder son engagement ?",
        "options": [
          "Demander au sponsor de la forcer à venir.",
          "Lui proposer un format adapté : courte démonstration individuelle, vidéo ou synthèse avec les décisions qui la concernent.",
          "L'ignorer.",
          "Décider à sa place."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P4",
        "explanation": "On adapte le format d'engagement à la disponibilité de la partie prenante. C et D l'excluent. A nuit à la relation."
      },
      {
        "prompt": "Votre projet a une durée de 12 mois. Après 6 mois, 40 % du travail est réalisé. Le SPI est donc d'environ :",
        "options": [
          "1,0",
          "1,2",
          "0,4",
          "0,8"
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R6",
        "explanation": "Au bout de 6 mois sur 12, la valeur planifiée est de 50 %. 40 % réalisés : SPI = 0,4 / 0,5 = 0,8."
      },
      {
        "prompt": "Un client vous demande de prolonger la garantie au-delà du contrat. Que faites-vous ?",
        "options": [
          "Accepter oralement.",
          "Refuser sans discussion.",
          "Promettre une réponse que vous ne donnerez pas.",
          "Analyser la demande avec les services concernés et, si elle est acceptée, la formaliser par un avenant."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P6",
        "explanation": "On analyse et on formalise par un avenant. A n'est pas formalisé. B nuit à la relation. C est malhonnête."
      },
      {
        "prompt": "Une technologie émergente pourrait rendre une partie de votre projet obsolète. Que faites-vous ?",
        "options": [
          "Évaluer l'impact potentiel avec les experts et le sponsor, et ajuster les risques et les options.",
          "Arrêter le projet.",
          "L'ignorer.",
          "Changer immédiatement de technologie."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N8",
        "explanation": "On évalue l'impact avec les experts et le sponsor. C ignore le risque. D et B réagissent sans analyse."
      },
      {
        "prompt": "Quels éléments rendent une réunion de communication efficace ?",
        "options": [
          "Un compte rendu avec les décisions et les actions.",
          "Un ordre du jour partagé à l'avance.",
          "Le plus de participants possible.",
          "Une durée illimitée.",
          "L'absence d'objectif."
        ],
        "items": [],
        "correct": [
          "A",
          "B"
        ],
        "code": "P8",
        "explanation": "Un ordre du jour et un compte rendu des décisions rendent la réunion efficace."
      },
      {
        "prompt": "Votre projet suit une approche prédictive. Le client veut voir des résultats plus tôt. Que proposez-vous ?",
        "options": [
          "Envoyer plus de rapports.",
          "Tout passer en agile immédiatement.",
          "Rien, ce n'est pas possible en prédictif.",
          "Ajouter des livraisons intermédiaires ou des démonstrations, dans une logique hybride si cela crée de la valeur."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R1",
        "explanation": "Une approche hybride peut ajouter des livraisons intermédiaires qui créent de la valeur. C est rigide. B change tout sans analyse. A ne répond pas au besoin."
      },
      {
        "prompt": "L'équipe a identifié un risque que le sponsor juge improbable. Le sponsor veut le retirer du registre. Que faites-vous ?",
        "options": [
          "Le retirer.",
          "Escalader au conseil d'administration.",
          "Présenter les données qui justifient le risque et proposer de le garder avec un suivi proportionné.",
          "Le garder en secret."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N5",
        "explanation": "On s'appuie sur des données et on propose un suivi proportionné. A ignore l'analyse de l'équipe. D manque de transparence. B escalade sans raison."
      },
      {
        "prompt": "Un membre de l'équipe a fait une erreur qui a coûté une journée. Comment réagir ?",
        "options": [
          "Analyser l'erreur sans blâme, en tirer une leçon et améliorer le processus.",
          "Ignorer.",
          "Le blâmer devant l'équipe.",
          "Lui retirer ses responsabilités."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P3",
        "explanation": "Une culture sans blâme favorise l'apprentissage et la transparence. C, B et D ne l'encouragent pas."
      },
      {
        "prompt": "Votre projet d'infrastructure a besoin d'un permis environnemental. L'autorité demande une étude d'impact supplémentaire. Que faites-vous ?",
        "options": [
          "Contester la demande.",
          "Commencer les travaux sans permis.",
          "Planifier l'étude, mettre à jour l'échéancier et informer les parties prenantes de l'impact.",
          "Abandonner le projet."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N2",
        "explanation": "Une exigence réglementaire s'intègre au plan, avec information des parties prenantes. B est illégal. A et D sont excessifs."
      },
      {
        "prompt": "Le PO hésite entre deux fonctionnalités. Comment l'aider à prioriser ?",
        "options": [
          "Lui proposer une méthode de priorisation (valeur, coût, risque, par exemple MoSCoW ou WSJF) basée sur des données.",
          "Choisir à sa place.",
          "Tirer au sort.",
          "Faire les deux en même temps."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R3",
        "explanation": "On aide le PO avec une méthode de priorisation basée sur la valeur. B prend son rôle. C et D ne sont pas sérieux."
      },
      {
        "prompt": "Un membre de l'équipe veut toujours avoir raison et bloque les décisions collectives. Que faites-vous ?",
        "options": [
          "Le laisser décider pour gagner du temps.",
          "Lui parler en privé de l'impact de son comportement et utiliser des méthodes de décision qui donnent la parole à tous.",
          "L'exclure des réunions.",
          "Ignorer."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P2",
        "explanation": "On traite le comportement en privé et on utilise des méthodes de décision inclusives. A cède. C exclut. D laisse faire."
      },
      {
        "prompt": "Quel est le principal objectif du plan de gestion des parties prenantes ?",
        "options": [
          "Définir les stratégies et les actions pour impliquer efficacement chaque partie prenante.",
          "Définir le périmètre.",
          "Planifier les coûts.",
          "Lister les noms et téléphones."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P4",
        "explanation": "Le plan de gestion des parties prenantes définit les stratégies d'engagement."
      },
      {
        "prompt": "Votre projet a reçu un budget supplémentaire. Que devez-vous faire ?",
        "options": [
          "Augmenter les salaires.",
          "Le garder en réserve secrète.",
          "Le dépenser immédiatement.",
          "Mettre à jour la référence de base des coûts selon le processus de changement et informer les parties prenantes."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R6",
        "explanation": "Un budget supplémentaire passe par le processus de changement et met à jour la référence de base."
      },
      {
        "prompt": "Un fournisseur vous informe qu'un de ses employés a eu accès par erreur à des données de votre projet. Que faites-vous ?",
        "options": [
          "Ignorer.",
          "Évaluer l'incident avec la sécurité et le délégué à la protection des données, et appliquer la procédure (notification si nécessaire).",
          "Résilier le contrat immédiatement.",
          "Demander au fournisseur de ne rien dire."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N2",
        "explanation": "Un incident sur des données se traite selon la procédure, avec les bons experts. A ignore une obligation. C est prématuré. D est contraire à la loi."
      },
      {
        "prompt": "Votre équipe agile ne sait pas si elle a atteint l'objectif du sprint. Que manque-t-il probablement ?",
        "options": [
          "Un objectif de sprint clair et mesurable.",
          "Plus de réunions.",
          "Un chef plus autoritaire.",
          "Un sprint plus long."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R3",
        "explanation": "Sans objectif de sprint clair et mesurable, l'équipe ne peut pas savoir si elle l'a atteint."
      },
      {
        "prompt": "Associez chaque phase du modèle de Tuckman à sa description.",
        "options": [
          "L'équipe établit ses règles et sa confiance.",
          "Les membres se découvrent, encore polis et prudents.",
          "L'équipe travaille de façon autonome et efficace.",
          "Les désaccords apparaissent sur les rôles et les méthodes."
        ],
        "items": [
          "Formation (forming)",
          "Tension (storming)",
          "Normalisation (norming)",
          "Performance (performing)"
        ],
        "correct": [
          "B",
          "D",
          "A",
          "C"
        ],
        "code": "P3",
        "explanation": "Formation : découverte. Tension : désaccords. Normalisation : règles et confiance. Performance : autonomie."
      },
      {
        "prompt": "Le sponsor demande d'ajouter un livrable. L'analyse montre un impact de +3 semaines et +40 000 €. Que faites-vous ?",
        "options": [
          "Présenter l'impact au comité de changement avec des options et attendre la décision.",
          "L'ajouter sans changer le plan.",
          "Refuser.",
          "L'ajouter et réduire la qualité pour compenser."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N3",
        "explanation": "On présente l'impact et les options au comité, qui décide. B, C et D contournent le processus."
      },
      {
        "prompt": "Vous dirigez un projet où l'équipe est très expérimentée. Elle propose une façon de travailler différente de vos habitudes. Que faites-vous ?",
        "options": [
          "Laisser faire sans en parler.",
          "Refuser par principe.",
          "Imposer vos méthodes.",
          "Écouter la proposition, l'évaluer avec l'équipe et l'essayer si elle sert les objectifs."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P3",
        "explanation": "Avec une équipe expérimentée, le leader écoute et encourage l'expérimentation. C et B freinent l'équipe. A manque de transparence."
      },
      {
        "prompt": "Le client se plaint de recevoir trop de documents techniques qu'il ne comprend pas. Que faites-vous ?",
        "options": [
          "Lui proposer une formation technique.",
          "Continuer.",
          "Adapter la communication : synthèses claires, et les documents techniques seulement sur demande.",
          "Arrêter d'envoyer des documents."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P6",
        "explanation": "On adapte la communication aux besoins du client. B ignore la plainte. D prive d'information. A est disproportionné."
      },
      {
        "prompt": "Un projet a une marge totale négative sur une activité. Que signifie cette situation ?",
        "options": [
          "L'activité n'est pas importante.",
          "Il y a une erreur de calcul.",
          "Le projet ne pourra pas tenir la date imposée sans action corrective.",
          "Le projet est en avance."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R8",
        "explanation": "Une marge négative signifie que la date imposée ne sera pas tenue sans action corrective."
      },
      {
        "prompt": "Vous découvrez que votre projet n'a pas de propriétaire clair pour les bénéfices après la livraison. Que faites-vous ?",
        "options": [
          "Laisser l'équipe s'en charger.",
          "Faire désigner par la gouvernance un propriétaire des bénéfices et l'intégrer au plan de transition.",
          "Prendre ce rôle vous-même pour toujours.",
          "Rien."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R10",
        "explanation": "Les bénéfices ont besoin d'un propriétaire désigné par la gouvernance. D laisse un trou. C et A ne sont pas durables."
      },
      {
        "prompt": "Quelles actions aident à gérer un changement organisationnel ?",
        "options": [
          "Éviter de répondre aux questions.",
          "Annoncer le changement le jour même.",
          "Imposer sans expliquer.",
          "Mesurer la préparation des personnes au changement et adapter l'accompagnement.",
          "Identifier des relais (ambassadeurs) dans les équipes concernées."
        ],
        "items": [],
        "correct": [
          "D",
          "E"
        ],
        "code": "N7",
        "explanation": "Des relais et une mesure de la préparation des personnes aident l'adoption. B, A et C créent de la résistance."
      },
      {
        "prompt": "Un membre de l'équipe vous demande de ne pas inscrire dans le rapport un problème qu'il a causé. Que faites-vous ?",
        "options": [
          "Supprimer le rapport.",
          "Accepter.",
          "Refuser gentiment, expliquer l'importance de la transparence et l'aider à présenter le problème avec un plan d'action.",
          "Le signaler à la direction."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P8",
        "explanation": "La transparence est essentielle. On aide la personne à présenter le problème avec un plan. B est malhonnête. D est trop dur. A supprime l'information."
      },
      {
        "prompt": "Le chemin critique de votre projet change après un retard sur une activité non critique. Que faites-vous ?",
        "options": [
          "Annuler l'activité.",
          "Garder l'ancien chemin dans les rapports.",
          "Mettre à jour l'analyse du chemin critique et concentrer le suivi sur le nouveau chemin.",
          "Rien."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R8",
        "explanation": "Le chemin critique peut changer. On met à jour l'analyse et on suit le nouveau chemin."
      },
      {
        "prompt": "Votre organisation est en pleine transformation numérique. Votre projet en fait partie. Les managers intermédiaires résistent. Que faites-vous ?",
        "options": [
          "Les contourner.",
          "Les impliquer tôt, comprendre leurs craintes (rôle, charge) et les associer à la conception du changement.",
          "Demander leur remplacement.",
          "Attendre qu'ils s'adaptent."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N7",
        "explanation": "Les managers intermédiaires sont des relais clés du changement. On les implique tôt. A, C et D augmentent la résistance."
      },
      {
        "prompt": "Pendant l'exécution, la direction vous annonce une réduction de budget de 20 %. Que faites-vous ?",
        "options": [
          "Continuer comme prévu.",
          "Démissionner.",
          "Analyser l'impact et proposer des options (réduction du périmètre, phasage, report) au sponsor.",
          "Réduire chaque poste de 20 %."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R6",
        "explanation": "On analyse l'impact et on propose des options. D coupe sans réfléchir. A ignore la décision. B n'est pas une réponse."
      },
      {
        "prompt": "Votre projet de construction utilise un contrat à prix forfaitaire. Le client demande une modification du plan d'un étage. Que faites-vous ?",
        "options": [
          "Évaluer l'impact, préparer une demande de modification et faire valider un avenant avant d'exécuter.",
          "Faire la modification gratuitement.",
          "Refuser toute modification.",
          "Exécuter puis facturer sans prévenir."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N3",
        "explanation": "Avec un contrat forfaitaire, toute modification passe par une demande et un avenant. B, C et D contournent le processus."
      },
      {
        "prompt": "Quelle est la différence principale entre la réserve pour aléas et la réserve de management ?",
        "options": [
          "La réserve pour aléas sert aux nouvelles fonctionnalités.",
          "Il n'y a aucune différence.",
          "La réserve pour aléas couvre les risques identifiés et fait partie de la référence de base ; la réserve de management couvre les inconnues et reste sous le contrôle de la direction.",
          "La réserve de management est gérée par l'équipe."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R6",
        "explanation": "La réserve pour aléas couvre les risques connus (dans la référence de base). La réserve de management couvre les inconnues, sous contrôle de la direction."
      },
      {
        "prompt": "Un diagramme de Pareto des défauts montre que 3 causes sur 12 représentent 78 % des défauts. Que recommandez-vous ?",
        "options": [
          "Traiter d'abord les causes les moins fréquentes.",
          "Traiter les 12 causes en même temps.",
          "Concentrer les actions correctives sur les 3 causes principales.",
          "Ignorer le diagramme."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R7",
        "explanation": "Le Pareto (80/20) montre où concentrer l'effort : sur les quelques causes principales.",
        "chart": "3-123"
      },
      {
        "prompt": "Une équipe agile termine régulièrement des stories qui ne respectent pas tous les critères d'acceptation. Que faites-vous ?",
        "options": [
          "Accepter les stories quand même.",
          "Supprimer les critères d'acceptation.",
          "Prolonger chaque sprint.",
          "Rappeler la définition de « terminé », et en rétrospective chercher pourquoi les critères ne sont pas atteints."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R7",
        "explanation": "La définition de « terminé » doit être respectée, et la rétrospective sert à trouver les causes. A et B dégradent la qualité. C ne règle pas le problème."
      },
      {
        "prompt": "Au moment d'estimer, l'équipe n'a que peu d'informations, mais un projet similaire existe. Quelle technique est la plus adaptée ?",
        "options": [
          "Aucune estimation.",
          "Estimation ascendante.",
          "Estimation par analogie.",
          "Estimation paramétrique détaillée."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R8",
        "explanation": "L'estimation par analogie s'utilise tôt, avec peu d'informations, quand un projet similaire existe."
      },
      {
        "prompt": "Le fournisseur principal livre en retard pour la troisième fois. Le contrat prévoit des pénalités. Que faites-vous en premier ?",
        "options": [
          "Ignorer les retards.",
          "Résilier immédiatement le contrat.",
          "Analyser les causes avec le fournisseur, documenter les retards et appliquer les clauses du contrat si nécessaire.",
          "Trouver un autre fournisseur sans prévenir."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R5",
        "explanation": "On analyse les causes, on documente et on applique le contrat si nécessaire. B est prématuré. A ignore le problème. D n'est pas transparent."
      },
      {
        "prompt": "Quels documents sont généralement mis à jour à la clôture du projet ?",
        "options": [
          "Les actifs organisationnels (archives, modèles).",
          "Le business case initial.",
          "La charte du projet.",
          "Le contrat signé.",
          "Le registre des leçons apprises."
        ],
        "items": [],
        "correct": [
          "A",
          "E"
        ],
        "code": "R10",
        "explanation": "À la clôture, on met à jour les leçons apprises et les actifs organisationnels."
      },
      {
        "prompt": "Votre projet doit livrer une application. Les besoins sont stables, bien connus et réglementés. Quelle approche de livraison choisir ?",
        "options": [
          "Une approche prédictive, éventuellement avec quelques éléments itératifs.",
          "Aucune méthode.",
          "Agile pure, sans documentation.",
          "Kanban sans planification."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R1",
        "explanation": "Des besoins stables, connus et réglementés conviennent à une approche prédictive."
      },
      {
        "prompt": "Valeur acquise (EV) = 80 000 €, coût réel (AC) = 100 000 €. Que vaut le CPI et que signifie-t-il ?",
        "options": [
          "0,8, le projet est en avance.",
          "0,8, le projet dépense plus que prévu pour le travail réalisé.",
          "1,0, le projet est conforme.",
          "1,25, le projet est sous le budget."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R6",
        "explanation": "CPI = EV / AC = 80 000 / 100 000 = 0,8. Un CPI inférieur à 1 signifie un dépassement de coût."
      },
      {
        "prompt": "Le sponsor vous demande un rapport d'avancement. Quel contenu est le plus utile ?",
        "options": [
          "Uniquement les bonnes nouvelles.",
          "Les feuilles de temps de l'équipe.",
          "L'état par rapport aux références de base, les risques majeurs, les décisions attendues et les prévisions.",
          "La liste détaillée de toutes les tâches."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R9",
        "explanation": "Le sponsor a besoin de l'état par rapport aux références de base, des risques, des décisions et des prévisions."
      },
      {
        "prompt": "Une ressource clé est partagée entre deux projets et crée des conflits de planning. Que faites-vous ?",
        "options": [
          "Annuler les activités concernées.",
          "Demander à la ressource de travailler le week-end.",
          "La prendre à 100 % sans en parler.",
          "Négocier avec l'autre chef de projet et le responsable fonctionnel, et utiliser le nivellement des ressources si nécessaire."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R4",
        "explanation": "On négocie avec les personnes concernées et on nivelle les ressources si nécessaire. C, A et B ne sont pas des solutions durables."
      },
      {
        "prompt": "Dans un projet agile, qui est responsable de l'ordre du backlog produit ?",
        "options": [
          "L'équipe de développement seule.",
          "Le Scrum Master.",
          "Le Product Owner.",
          "Le sponsor."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R3",
        "explanation": "Le Product Owner ordonne le backlog selon la valeur."
      },
      {
        "prompt": "Votre équipe fait des contrôles qualité seulement à la fin du projet. Que recommandez-vous ?",
        "options": [
          "Intégrer la qualité tout au long du projet (revues, tests continus), car prévenir coûte moins que corriger.",
          "Supprimer les contrôles.",
          "Continuer, c'est plus rapide.",
          "Engager plus de testeurs à la fin."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R7",
        "explanation": "Prévenir coûte moins que corriger : la qualité s'intègre tout au long du projet."
      },
      {
        "prompt": "Le projet est terminé et le client a accepté les livrables. Que reste-t-il à faire ?",
        "options": [
          "Supprimer les documents.",
          "Clôturer les contrats, libérer les ressources, archiver les documents et capitaliser les leçons apprises.",
          "Commencer un nouveau projet tout de suite.",
          "Rien."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R10",
        "explanation": "La clôture comprend les contrats, les ressources, l'archivage et les leçons apprises."
      },
      {
        "prompt": "Associez chaque type de contrat à sa caractéristique.",
        "options": [
          "Le risque est surtout pour l'acheteur, qui rembourse les coûts réels plus un honoraire.",
          "Le risque est surtout pour le vendeur, le prix est fixé à l'avance.",
          "Paiement selon un taux horaire et les matériaux, adapté aux petits travaux au périmètre flou."
        ],
        "items": [
          "Prix forfaitaire (FFP)",
          "Coût majoré d'honoraires (CPFF)",
          "Temps et matériel (T&M)"
        ],
        "correct": [
          "B",
          "A",
          "C"
        ],
        "code": "R5",
        "explanation": "FFP : risque pour le vendeur. CPFF : risque pour l'acheteur. T&M : petits travaux au périmètre flou."
      },
      {
        "prompt": "Le chemin critique de votre projet dure 40 jours. Le client demande 35 jours sans budget supplémentaire. Quelle technique pouvez-vous envisager en priorité ?",
        "options": [
          "L'exécution accélérée (fast tracking) des activités en parallèle, en acceptant plus de risque.",
          "La compression des délais par ajout de ressources (crashing).",
          "Supprimer les tests.",
          "Ignorer la demande."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R8",
        "explanation": "Sans budget supplémentaire, le fast tracking est envisagé en priorité ; il augmente le risque. Le crashing coûte plus cher. C dégrade la qualité."
      },
      {
        "prompt": "Dans une équipe hybride, la partie prédictive et la partie agile ont du mal à se synchroniser. Que faites-vous ?",
        "options": [
          "Tout passer en agile.",
          "Tout passer en prédictif.",
          "Laisser chaque partie travailler seule.",
          "Définir des points de synchronisation communs (jalons, revues d'intégration) et un plan intégré."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R1",
        "explanation": "Un projet hybride a besoin de points de synchronisation et d'un plan intégré."
      },
      {
        "prompt": "Quels éléments font partie de la référence de base du périmètre ?",
        "options": [
          "Le plan de communication.",
          "Le budget.",
          "Le registre des risques.",
          "La WBS (SDP) et son dictionnaire.",
          "L'énoncé du périmètre du projet."
        ],
        "items": [],
        "correct": [
          "D",
          "E"
        ],
        "code": "R2",
        "explanation": "La référence de base du périmètre comprend l'énoncé du périmètre, la WBS et son dictionnaire."
      },
      {
        "prompt": "Un membre de l'équipe se sent démotivé après un échec. Que faites-vous ?",
        "options": [
          "Ignorer, il va se reprendre.",
          "En parler devant l'équipe.",
          "Lui parler en privé, reconnaître ses efforts et l'aider à identifier ce qu'il peut apprendre et améliorer.",
          "Le remplacer."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P3",
        "explanation": "Le leader soutient l'équipe : écoute, reconnaissance et apprentissage. A, D et B aggravent la situation."
      },
      {
        "prompt": "Deux membres de l'équipe ne sont pas d'accord sur une solution technique. Les deux options sont valables. Quelle méthode est la plus efficace à long terme ?",
        "options": [
          "Choisir l'option du plus ancien.",
          "Imposer votre choix.",
          "Reporter la décision indéfiniment.",
          "Les aider à collaborer pour trouver une solution qui combine les avantages (résolution de problème)."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P2",
        "explanation": "La résolution de problème (collaboration) donne les résultats les plus durables. B force. A n'est pas objectif. C évite le conflit."
      },
      {
        "prompt": "Une partie prenante influente découvre tardivement le projet et s'y oppose. Que faites-vous ?",
        "options": [
          "L'ignorer.",
          "Arrêter le projet.",
          "Demander au sponsor de la faire taire.",
          "La rencontrer, comprendre ses préoccupations, l'ajouter au registre et adapter la stratégie d'engagement."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P4",
        "explanation": "Une partie prenante découverte tardivement doit être engagée : écoute, registre, stratégie. A, C et B aggravent l'opposition."
      },
      {
        "prompt": "Comment l'équipe agile peut-elle renforcer sa vision commune du produit ?",
        "options": [
          "Ne jamais parler du produit.",
          "Changer la vision à chaque sprint.",
          "Laisser chacun avoir sa propre vision.",
          "Partager une vision produit claire, revue régulièrement avec le PO et liée aux objectifs de sprint."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P1",
        "explanation": "Une vision produit claire, revue régulièrement, aligne l'équipe. A, C et B créent de la confusion."
      },
      {
        "prompt": "Votre équipe est répartie entre Paris et Montréal. Les réunions sont difficiles à organiser. Que faites-vous ?",
        "options": [
          "Supprimer les réunions.",
          "Faire toutes les réunions à l'heure de Paris.",
          "Trouver un créneau commun, alterner les horaires difficiles et utiliser des outils asynchrones.",
          "Ne travailler qu'avec l'équipe de Paris."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P8",
        "explanation": "On cherche l'équité entre les fuseaux et on complète avec l'asynchrone. B n'est pas équitable. A et D excluent."
      },
      {
        "prompt": "Le client attend une fonctionnalité qui n'a jamais été dans le périmètre. Il pense qu'elle était promise. Que faites-vous ?",
        "options": [
          "La livrer gratuitement pour éviter le conflit.",
          "Revoir avec lui la documentation du périmètre, clarifier le malentendu et proposer une demande de modification si besoin.",
          "Lui dire qu'il a tort.",
          "Ignorer sa demande."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P6",
        "explanation": "On clarifie le malentendu avec la documentation et on propose une demande de modification. A crée un précédent. C nuit à la relation. D ignore le client."
      },
      {
        "prompt": "Un membre de l'équipe partage des informations confidentielles du projet sur un réseau social. Que faites-vous ?",
        "options": [
          "Publier une réponse publique.",
          "Le licencier vous-même.",
          "Lui demander de retirer la publication, évaluer l'impact et appliquer la politique de l'organisation.",
          "Ignorer."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N2",
        "explanation": "On limite l'impact et on applique la politique de l'organisation. D ignore le risque. A l'amplifie. B dépasse votre rôle."
      },
      {
        "prompt": "Une nouvelle loi sur l'accessibilité numérique s'appliquera à votre application dans 6 mois. Que faites-vous ?",
        "options": [
          "Attendre l'entrée en vigueur.",
          "Analyser les exigences, les intégrer au backlog ou au périmètre selon le processus, et planifier la conformité.",
          "Ignorer, ce n'est pas le rôle du projet.",
          "Arrêter le développement."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N8",
        "explanation": "Une nouvelle loi s'anticipe : analyse, intégration au backlog ou au périmètre, plan de conformité."
      },
      {
        "prompt": "La direction veut ajouter un comité de pilotage à votre projet, déjà en cours. Que faites-vous ?",
        "options": [
          "Ignorer le comité.",
          "Mettre à jour la structure de gouvernance, clarifier le rôle du comité et les niveaux de décision.",
          "Inviter tout le monde.",
          "Refuser."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N1",
        "explanation": "On met à jour la gouvernance et on clarifie les rôles et les niveaux de décision."
      },
      {
        "prompt": "Un risque identifié se produit. Le plan de réponse prévu ne fonctionne pas. Que faites-vous ?",
        "options": [
          "Mettre en place une solution de contournement, puis mettre à jour le registre des risques et analyser pourquoi la réponse n'a pas fonctionné.",
          "Clôturer le risque.",
          "Attendre.",
          "Blâmer le propriétaire du risque."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N5",
        "explanation": "Quand la réponse prévue échoue, on met en place une solution de contournement, puis on met à jour le registre et on apprend de l'échec."
      },
      {
        "prompt": "Un changement de taux de change augmente le coût de vos achats à l'étranger. Que faites-vous ?",
        "options": [
          "Ignorer.",
          "Évaluer l'impact sur le budget, utiliser la réserve prévue si elle existe et informer le sponsor.",
          "Réduire la qualité.",
          "Annuler les achats."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N8",
        "explanation": "Un changement économique externe s'évalue et se gère avec les réserves prévues, avec information du sponsor."
      },
      {
        "prompt": "Votre organisation remplace un ancien système par un nouveau. Les utilisateurs continuent à utiliser l'ancien en parallèle. Que faites-vous ?",
        "options": [
          "Laisser faire.",
          "Garder les deux pour toujours.",
          "Comprendre pourquoi, renforcer l'accompagnement (formation, support) et définir avec la direction une date d'arrêt de l'ancien système.",
          "Couper l'ancien système sans prévenir."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N7",
        "explanation": "On comprend la résistance, on renforce l'accompagnement et on fixe une date d'arrêt avec la direction. A et B prolongent le problème. D est brutal."
      },
      {
        "prompt": "Un nouveau membre rejoint l'équipe agile en milieu de projet. Que faites-vous en premier ?",
        "options": [
          "Le laisser se débrouiller.",
          "Lui envoyer toute la documentation sans explication.",
          "Lui confier la tâche la plus critique.",
          "Organiser son intégration : présentation de la vision, des règles de l'équipe, et un binôme pour les premiers jours."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P3",
        "explanation": "Une bonne intégration (vision, règles, binôme) accélère la contribution. A, C et B laissent le nouveau seul ou le mettent en difficulté."
      },
      {
        "prompt": "Le sponsor et le client se contredisent sur la priorité d'un livrable. Que faites-vous ?",
        "options": [
          "Choisir vous-même.",
          "Faire les deux à moitié.",
          "Les réunir pour clarifier les objectifs et aligner la priorité, en vous appuyant sur le business case.",
          "Suivre le dernier qui a parlé."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P5",
        "explanation": "On aligne les attentes en s'appuyant sur le business case. D, A et B ne règlent pas le désaccord."
      },
      {
        "prompt": "Un membre de l'équipe ne respecte pas les règles de travail définies ensemble. Que faites-vous ?",
        "options": [
          "Le sanctionner en public.",
          "L'ignorer.",
          "Changer les règles pour lui.",
          "Lui rappeler en privé la charte d'équipe et comprendre ce qui l'empêche de la suivre."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P3",
        "explanation": "On rappelle la charte en privé et on comprend la cause. B laisse faire. A humilie. C affaiblit la charte."
      },
      {
        "prompt": "Un conflit éclate entre l'équipe et un fournisseur sur l'interprétation d'une exigence. Que faites-vous ?",
        "options": [
          "Laisser l'équipe et le fournisseur régler cela seuls.",
          "Donner raison à l'équipe.",
          "Revoir le contrat et les spécifications avec les deux parties pour clarifier l'exigence.",
          "Résilier le contrat."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P2",
        "explanation": "On s'appuie sur le contrat et les spécifications pour clarifier objectivement. B est partial. D est disproportionné. A se retire."
      },
      {
        "prompt": "Quels comportements caractérisent un leadership serviteur ?",
        "options": [
          "Favoriser le développement et l'autonomie des membres.",
          "Contrôler les heures de chacun.",
          "Distribuer les tâches chaque matin.",
          "Prendre toutes les décisions techniques.",
          "Lever les obstacles pour l'équipe."
        ],
        "items": [],
        "correct": [
          "A",
          "E"
        ],
        "code": "P3",
        "explanation": "Le leader serviteur lève les obstacles et favorise l'autonomie. D, B et C relèvent du contrôle."
      },
      {
        "prompt": "Un expert quitte définitivement l'entreprise demain. Il n'a rien documenté. Que faites-vous en priorité ?",
        "options": [
          "Reprocher son manque de documentation.",
          "Rien, c'est trop tard.",
          "Lui demander de rester un mois de plus.",
          "Organiser aujourd'hui une session de transfert sur les sujets les plus critiques, enregistrée si possible."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P7",
        "explanation": "On sauve en priorité les connaissances critiques par une session enregistrée. B, C et A n'aident pas."
      },
      {
        "prompt": "Le client se plaint de ne jamais savoir où en est le projet. Que faites-vous ?",
        "options": [
          "Lui envoyer un rapport plus long.",
          "Revoir avec lui ses besoins d'information et adapter le plan de communication (fréquence, format, canal).",
          "L'inviter à toutes les réunions internes.",
          "Ignorer la plainte."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P8",
        "explanation": "On adapte le plan de communication aux besoins du client. A, C et D ne répondent pas au besoin."
      },
      {
        "prompt": "Un membre de l'équipe a un niveau de compétence plus faible que prévu. Que faites-vous ?",
        "options": [
          "Faire son travail à sa place.",
          "Évaluer les écarts, prévoir une formation ou du mentorat, et adapter temporairement ses tâches.",
          "Le remplacer immédiatement.",
          "Ne rien faire."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P3",
        "explanation": "On développe la personne (formation, mentorat) et on adapte ses tâches. C est prématuré. D et A ne règlent rien."
      },
      {
        "prompt": "Pendant une réunion, le client critique durement l'équipe. Que faites-vous ?",
        "options": [
          "Lui donner raison sur tout.",
          "Répondre sur le même ton.",
          "Quitter la réunion.",
          "Écouter, reconnaître sa frustration, recentrer sur les faits et proposer d'analyser les points soulevés."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P6",
        "explanation": "On reste professionnel : écoute, faits, analyse. B et C dégradent la relation. A n'est pas objectif."
      },
      {
        "prompt": "Une partie prenante est passée de « neutre » à « réfractaire ». Que faites-vous ?",
        "options": [
          "Rien.",
          "Lui envoyer plus de rapports.",
          "L'exclure.",
          "Comprendre ce qui a changé, mettre à jour la matrice d'engagement et ajuster la stratégie."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P4",
        "explanation": "On cherche ce qui a changé et on ajuste la stratégie d'engagement. A, C et B n'aident pas."
      },
      {
        "prompt": "Quel outil aide à visualiser la décomposition hiérarchique du travail du projet ?",
        "options": [
          "La WBS (structure de découpage du projet).",
          "Le registre des risques.",
          "La matrice RACI.",
          "Le diagramme de Gantt."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R2",
        "explanation": "La WBS décompose hiérarchiquement le travail du projet."
      },
      {
        "prompt": "Le PO veut ajouter une story au sprint en cours. Que faites-vous ?",
        "options": [
          "L'ajouter immédiatement.",
          "Rappeler que le sprint backlog appartient à l'équipe ; la story peut aller au backlog produit, sauf si l'équipe accepte un échange sans mettre l'objectif en danger.",
          "Annuler le sprint.",
          "Refuser de parler au PO."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R3",
        "explanation": "Le sprint backlog appartient à l'équipe. Les nouvelles stories vont au backlog produit, sauf échange accepté par l'équipe."
      },
      {
        "prompt": "Quel indicateur montre le mieux la valeur livrée au client dans un projet agile ?",
        "options": [
          "Le nombre de lignes de code.",
          "Le nombre de réunions.",
          "Les fonctionnalités utilisées et les résultats métier obtenus.",
          "Le nombre d'heures travaillées."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R3",
        "explanation": "La valeur se mesure par l'usage et les résultats métier, pas par l'activité."
      },
      {
        "prompt": "Un diagramme de contrôle montre 7 points consécutifs au-dessus de la moyenne, tous dans les limites de contrôle. Que faut-il conclure ?",
        "options": [
          "Les données sont fausses.",
          "Il s'agit d'une tendance (règle des sept) : le processus est peut-être hors contrôle, il faut en chercher la cause.",
          "Le processus est parfaitement stable.",
          "Il faut élargir les limites."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R7",
        "explanation": "La règle des sept : 7 points consécutifs du même côté de la moyenne indiquent une cause spéciale à investiguer.",
        "chart": "3-164"
      },
      {
        "prompt": "Vous devez choisir entre deux fournisseurs. Comment décider de façon objective ?",
        "options": [
          "Choisir le moins cher.",
          "Utiliser des critères de sélection pondérés définis à l'avance (prix, qualité, expérience, délais).",
          "Tirer au sort.",
          "Choisir celui que vous connaissez."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R5",
        "explanation": "Des critères pondérés définis à l'avance rendent la sélection objective. A ne regarde que le prix. D et C ne sont pas objectifs."
      },
      {
        "prompt": "Le budget à l'achèvement (BAC) est de 200 000 €. Le CPI est de 0,8 et devrait rester stable. Quelle est l'estimation à l'achèvement (EAC) ?",
        "options": [
          "160 000 €",
          "250 000 €",
          "240 000 €",
          "200 000 €"
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R6",
        "explanation": "EAC = BAC / CPI = 200 000 / 0,8 = 250 000 €."
      },
      {
        "prompt": "Le client refuse de signer l'acceptation finale parce qu'un petit défaut subsiste. Que faites-vous ?",
        "options": [
          "Clôturer sans signature.",
          "Menacer de facturer des pénalités.",
          "Abandonner le projet.",
          "Corriger le défaut ou convenir avec lui d'un plan de correction, en vous basant sur les critères d'acceptation."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R10",
        "explanation": "L'acceptation se base sur les critères d'acceptation. On corrige ou on convient d'un plan. A, B et C ne sont pas professionnels."
      },
      {
        "prompt": "Le plan de management du projet doit être adapté à votre contexte. Comment s'appelle cette pratique ?",
        "options": [
          "La standardisation.",
          "L'adaptation (tailoring).",
          "L'escalade.",
          "La décomposition."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R1",
        "explanation": "L'adaptation (tailoring) ajuste les processus au contexte du projet."
      },
      {
        "prompt": "Une activité a une durée optimiste de 4 jours, probable de 6 jours et pessimiste de 14 jours. Quelle est l'estimation PERT (bêta) ?",
        "options": [
          "7 jours",
          "24 jours",
          "6 jours",
          "8 jours"
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R8",
        "explanation": "PERT = (O + 4M + P) / 6 = (4 + 24 + 14) / 6 = 42 / 6 = 7 jours."
      },
      {
        "prompt": "Vous préparez un projet de migration. Quel livrable définit les besoins des parties prenantes et leur traçabilité ?",
        "options": [
          "La matrice de traçabilité des exigences.",
          "Le diagramme de réseau.",
          "Le registre des problèmes.",
          "Le plan des ressources."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R2",
        "explanation": "La matrice de traçabilité des exigences relie chaque exigence à son origine et à son livrable."
      },
      {
        "prompt": "Associez chaque outil à son usage.",
        "options": [
          "Identifier les causes d'un problème.",
          "Clarifier qui est responsable, approbateur, consulté, informé.",
          "Suivre le travail réalisé par rapport au périmètre total.",
          "Visualiser la charge des ressources dans le temps."
        ],
        "items": [
          "Matrice RACI",
          "Diagramme d'Ishikawa",
          "Histogramme des ressources",
          "Burnup chart"
        ],
        "correct": [
          "B",
          "A",
          "D",
          "C"
        ],
        "code": "R9",
        "explanation": "RACI : rôles. Ishikawa : causes. Histogramme des ressources : charge. Burnup : travail réalisé par rapport au total."
      },
      {
        "prompt": "Un incident technique bloque l'équipe depuis deux jours. L'équipe ne peut pas le résoudre seule. Que faites-vous ?",
        "options": [
          "Attendre.",
          "Demander à l'équipe de travailler plus.",
          "Escalader rapidement aux bonnes personnes (experts, management) et enregistrer le problème dans le registre.",
          "Masquer le blocage dans le rapport."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N4",
        "explanation": "Un blocage qui dure s'escalade rapidement et s'enregistre. A et B ne règlent rien. D manque de transparence."
      },
      {
        "prompt": "Votre organisation fixe de nouvelles règles de durabilité (réduction des déchets, empreinte carbone). Comment les appliquer à votre projet ?",
        "options": [
          "Les appliquer seulement à la fin.",
          "Les ignorer.",
          "Les laisser au service RSE.",
          "Les intégrer aux exigences, aux critères d'achat et au suivi du projet."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N2",
        "explanation": "Les règles de durabilité s'intègrent aux exigences, aux achats et au suivi, dès le début."
      },
      {
        "prompt": "Le comité de pilotage rejette une demande de modification importante pour le client. Que faites-vous ?",
        "options": [
          "Informer le client de la décision et de ses raisons, et voir avec lui les alternatives possibles.",
          "Faire la modification quand même.",
          "Contester publiquement la décision.",
          "Cacher la décision au client."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N3",
        "explanation": "On respecte la décision de la gouvernance, on l'explique au client et on cherche des alternatives. B contourne le comité. D n'est pas transparent. C nuit à la gouvernance."
      },
      {
        "prompt": "Quelles actions sont adaptées pour gérer un risque positif (opportunité) ?",
        "options": [
          "Atténuer.",
          "Transférer à un assureur.",
          "Exploiter.",
          "Améliorer.",
          "Éviter."
        ],
        "items": [],
        "correct": [
          "C",
          "D"
        ],
        "code": "N5",
        "explanation": "Pour une opportunité : exploiter, améliorer, partager, accepter. Éviter, transférer et atténuer sont des réponses aux menaces."
      },
      {
        "prompt": "L'équipe découvre une façon de réduire le temps de test de 30 %. Que faites-vous ?",
        "options": [
          "L'expérimenter, mesurer les résultats et, si elle est efficace, la partager avec l'organisation.",
          "Garder l'idée pour vous.",
          "L'appliquer à tous les projets immédiatement.",
          "L'ignorer."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N6",
        "explanation": "L'amélioration continue : expérimenter, mesurer, partager. C généralise sans preuve."
      },
      {
        "prompt": "Un concurrent lance un produit similaire avant vous. Que faites-vous ?",
        "options": [
          "Arrêter le projet immédiatement.",
          "Rien.",
          "Évaluer avec le sponsor et le PO l'impact sur la valeur et adapter les priorités ou la stratégie si nécessaire.",
          "Copier le produit concurrent."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N8",
        "explanation": "Un changement du marché s'évalue avec le sponsor et le PO pour adapter la valeur. B ignore le changement. A et D réagissent sans analyse."
      },
      {
        "prompt": "Le projet utilise une IA générative pour produire des documents. Les experts découvrent des erreurs factuelles. Que faites-vous ?",
        "options": [
          "Faire confiance à l'IA.",
          "Mettre en place une relecture humaine obligatoire et définir des règles d'usage de l'IA.",
          "Ignorer les erreurs.",
          "Arrêter l'IA pour toujours."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N1",
        "explanation": "On encadre l'IA par une relecture humaine et des règles d'usage. D est excessif. C et A sont risqués."
      },
      {
        "prompt": "Le département qualité impose un audit non prévu. Que faites-vous ?",
        "options": [
          "Cacher les problèmes.",
          "Refuser.",
          "Coopérer, préparer les documents, planifier l'audit et intégrer les recommandations.",
          "Reporter l'audit indéfiniment."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N2",
        "explanation": "On coopère à l'audit et on intègre les recommandations. B, D et A sont contraires à la gouvernance."
      },
      {
        "prompt": "Une réorganisation interne change le sponsor du projet. Que faites-vous en premier ?",
        "options": [
          "Attendre qu'il vous contacte.",
          "Arrêter le projet.",
          "Continuer comme avant.",
          "Rencontrer le nouveau sponsor pour présenter le projet, confirmer les objectifs et ses attentes."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N1",
        "explanation": "Un nouveau sponsor doit être rencontré rapidement pour confirmer les objectifs et ses attentes."
      }
    ],
    [
      {
        "prompt": "Les commerçants du centre craignent une perte de chiffre d'affaires pendant les travaux. Que faites-vous en premier ?",
        "options": [
          "Les rencontrer pour comprendre leurs préoccupations et intégrer des mesures (phasage, accès, communication) dans le plan.",
          "Attendre les premières plaintes.",
          "Leur expliquer que le projet est d'intérêt public.",
          "Laisser les élus gérer."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P4",
        "explanation": "On engage les parties prenantes affectées tôt et on intègre des mesures concrètes. C ne traite pas la préoccupation. B est réactif. D délègue votre rôle.",
        "story": "La métropole de Bordeaux lance une nouvelle ligne de tramway (budget 180 M€, 4 ans). Vous êtes chef de projet côté maîtrise d'ouvrage. Les riverains, les commerçants, deux entreprises de BTP, l'autorité environnementale et les élus sont parties prenantes. Les travaux de la phase 1 commencent dans 3 mois."
      },
      {
        "prompt": "Les deux entreprises de BTP utilisent des outils de planification différents. Les plannings ne sont pas cohérents. Que faites-vous ?",
        "options": [
          "Résilier un des deux contrats.",
          "Laisser chacune travailler avec son outil.",
          "Faire vous-même les deux plannings.",
          "Définir un format commun et un planning intégré, avec des points de synchronisation réguliers."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R1",
        "explanation": "Plusieurs fournisseurs exigent un planning intégré et un format commun. B crée des incohérences. A et C ne sont pas adaptés.",
        "story": "La métropole de Bordeaux lance une nouvelle ligne de tramway (budget 180 M€, 4 ans). Vous êtes chef de projet côté maîtrise d'ouvrage. Les riverains, les commerçants, deux entreprises de BTP, l'autorité environnementale et les élus sont parties prenantes. Les travaux de la phase 1 commencent dans 3 mois."
      },
      {
        "prompt": "L'autorité environnementale exige la protection d'une espèce d'oiseau sur le tracé pendant la période de nidification. Que faites-vous ?",
        "options": [
          "Commencer les travaux avant la décision.",
          "Ignorer, l'impact est mineur.",
          "Contester la décision.",
          "Intégrer la contrainte au planning (décalage des travaux de la zone) et évaluer l'impact avec les parties prenantes."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N2",
        "explanation": "Une exigence environnementale s'intègre au planning. A est illégal. C et B ignorent l'obligation.",
        "story": "La métropole de Bordeaux lance une nouvelle ligne de tramway (budget 180 M€, 4 ans). Vous êtes chef de projet côté maîtrise d'ouvrage. Les riverains, les commerçants, deux entreprises de BTP, l'autorité environnementale et les élus sont parties prenantes. Les travaux de la phase 1 commencent dans 3 mois."
      },
      {
        "prompt": "Un élu demande de modifier le tracé pour desservir son quartier. Que faites-vous ?",
        "options": [
          "Faire analyser l'impact et soumettre la demande à la gouvernance du projet.",
          "Promettre d'étudier sans rien faire.",
          "Refuser directement.",
          "Accepter pour garder son soutien."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N3",
        "explanation": "Une demande de modification s'analyse et passe par la gouvernance, quel que soit son auteur.",
        "story": "La métropole de Bordeaux lance une nouvelle ligne de tramway (budget 180 M€, 4 ans). Vous êtes chef de projet côté maîtrise d'ouvrage. Les riverains, les commerçants, deux entreprises de BTP, l'autorité environnementale et les élus sont parties prenantes. Les travaux de la phase 1 commencent dans 3 mois."
      },
      {
        "prompt": "Une réunion publique est prévue. Quelle approche de communication est la plus adaptée ?",
        "options": [
          "Présenter clairement les bénéfices, les impacts et le calendrier, et laisser du temps pour les questions.",
          "Ne pas faire de réunion.",
          "Inviter uniquement les soutiens du projet.",
          "Présenter des plans techniques détaillés."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P8",
        "explanation": "Pour le grand public : bénéfices, impacts, calendrier, et du temps pour les questions. D est trop technique. B et C excluent.",
        "story": "La métropole de Bordeaux lance une nouvelle ligne de tramway (budget 180 M€, 4 ans). Vous êtes chef de projet côté maîtrise d'ouvrage. Les riverains, les commerçants, deux entreprises de BTP, l'autorité environnementale et les élus sont parties prenantes. Les travaux de la phase 1 commencent dans 3 mois."
      },
      {
        "prompt": "Après 6 mois de travaux, EV = 20 M€, PV = 25 M€, AC = 22 M€. Quelle est la situation ?",
        "options": [
          "En avance et au-dessus du budget.",
          "En retard et sous le budget.",
          "En avance et sous le budget.",
          "En retard et au-dessus du budget."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R6",
        "explanation": "SPI = 20 / 25 = 0,8 (en retard). CPI = 20 / 22 = 0,91 (au-dessus du budget).",
        "story": "La métropole de Bordeaux lance une nouvelle ligne de tramway (budget 180 M€, 4 ans). Vous êtes chef de projet côté maîtrise d'ouvrage. Les riverains, les commerçants, deux entreprises de BTP, l'autorité environnementale et les élus sont parties prenantes. Les travaux de la phase 1 commencent dans 3 mois."
      },
      {
        "prompt": "Le PO veut publier une fonctionnalité qui collecte des données de santé sans analyse d'impact. Que faites-vous ?",
        "options": [
          "Laisser faire, c'est son rôle.",
          "Supprimer la fonctionnalité.",
          "Rappeler l'obligation d'analyse d'impact (RGPD) et associer le délégué à la protection des données avant la mise en production.",
          "Publier et analyser ensuite."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N2",
        "explanation": "Le traitement de données de santé exige une analyse d'impact (AIPD) et l'avis du DPO avant la mise en production.",
        "story": "Une mutuelle de santé basée à Nantes développe une application mobile pour ses adhérents, en Scrum, avec 2 équipes. Les données de santé sont sensibles. Le Product Owner vient du marketing."
      },
      {
        "prompt": "Les deux équipes Scrum travaillent sur le même produit mais leurs livraisons ne s'intègrent pas bien. Que faites-vous ?",
        "options": [
          "Laisser chaque équipe livrer seule.",
          "Mettre en place une coordination entre équipes (backlog commun, revue commune, synchronisation régulière).",
          "Arrêter une équipe.",
          "Fusionner les équipes en une équipe de 18 personnes."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R1",
        "explanation": "Plusieurs équipes sur un produit ont besoin d'une coordination à l'échelle. D crée une équipe trop grande. A et C ne règlent rien.",
        "story": "Une mutuelle de santé basée à Nantes développe une application mobile pour ses adhérents, en Scrum, avec 2 équipes. Les données de santé sont sensibles. Le Product Owner vient du marketing."
      },
      {
        "prompt": "Le PO a du mal à rédiger des stories utilisables. Que faites-vous ?",
        "options": [
          "Demander son remplacement.",
          "Ignorer.",
          "Le coacher sur la rédaction des user stories et des critères d'acceptation, avec l'aide de l'équipe.",
          "Les écrire à sa place."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P3",
        "explanation": "On développe le PO par le coaching. D prend son rôle. A est prématuré. B laisse le problème.",
        "story": "Une mutuelle de santé basée à Nantes développe une application mobile pour ses adhérents, en Scrum, avec 2 équipes. Les données de santé sont sensibles. Le Product Owner vient du marketing."
      },
      {
        "prompt": "Les adhérents testeurs trouvent l'application difficile à utiliser. Que faites-vous ?",
        "options": [
          "Intégrer les retours au backlog et prioriser avec le PO les améliorations d'ergonomie.",
          "Continuer selon le plan.",
          "Former les adhérents.",
          "Changer de testeurs."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R3",
        "explanation": "Les retours utilisateurs alimentent le backlog et la priorisation par la valeur.",
        "story": "Une mutuelle de santé basée à Nantes développe une application mobile pour ses adhérents, en Scrum, avec 2 équipes. Les données de santé sont sensibles. Le Product Owner vient du marketing."
      },
      {
        "prompt": "Quelles pratiques aident à intégrer la sécurité dans un projet agile ?",
        "options": [
          "Laisser la sécurité à l'équipe infrastructure.",
          "Ignorer la sécurité jusqu'au lancement.",
          "Automatiser des tests de sécurité dans le pipeline.",
          "Inclure des exigences de sécurité dans la définition de « terminé ».",
          "Faire un audit uniquement à la fin."
        ],
        "items": [],
        "correct": [
          "C",
          "D"
        ],
        "code": "N2",
        "explanation": "La sécurité s'intègre en continu : dans la définition de « terminé » et par des tests automatisés.",
        "story": "Une mutuelle de santé basée à Nantes développe une application mobile pour ses adhérents, en Scrum, avec 2 équipes. Les données de santé sont sensibles. Le Product Owner vient du marketing."
      },
      {
        "prompt": "Après 3 sprints, la vélocité des équipes chute. Que faites-vous ?",
        "options": [
          "Ajouter des heures supplémentaires.",
          "Exiger plus de points.",
          "Aborder le sujet en rétrospective pour trouver les causes avec les équipes.",
          "Comparer les équipes publiquement."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P3",
        "explanation": "La rétrospective permet de trouver les causes avec l'équipe. B, D et A mettent la pression sans comprendre.",
        "story": "Une mutuelle de santé basée à Nantes développe une application mobile pour ses adhérents, en Scrum, avec 2 équipes. Les données de santé sont sensibles. Le Product Owner vient du marketing."
      },
      {
        "prompt": "Votre équipe ne partage pas les mêmes valeurs de travail : certains privilégient la vitesse, d'autres la qualité. Que faites-vous ?",
        "options": [
          "Imposer la vitesse.",
          "Ignorer.",
          "Séparer l'équipe en deux.",
          "Construire avec l'équipe une charte qui définit les valeurs et les compromis acceptés."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P1",
        "explanation": "Une charte d'équipe crée une vision et des valeurs communes. A impose. C divise. B laisse le désaccord."
      },
      {
        "prompt": "Un membre senior refuse d'aider les juniors. Que faites-vous ?",
        "options": [
          "Le forcer.",
          "Le critiquer en réunion.",
          "Lui parler en privé, valoriser son expertise et lui proposer un rôle de mentor reconnu.",
          "Ignorer."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P3",
        "explanation": "On valorise l'expertise et on donne un rôle reconnu de mentor. A force. B humilie. D laisse faire."
      },
      {
        "prompt": "Le directeur financier veut des rapports chaque semaine, le directeur technique tous les mois. Que faites-vous ?",
        "options": [
          "Adapter le plan de communication aux besoins de chacun.",
          "Choisir une seule fréquence.",
          "Envoyer le même rapport chaque semaine à tous.",
          "Ne plus envoyer de rapports."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P8",
        "explanation": "Le plan de communication s'adapte aux besoins de chaque partie prenante."
      },
      {
        "prompt": "Une partie prenante exprime des attentes irréalistes sur le délai. Que faites-vous ?",
        "options": [
          "Expliquer les contraintes avec des données et chercher ensemble des options réalistes.",
          "L'ignorer.",
          "Les accepter.",
          "Promettre et voir plus tard."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P5",
        "explanation": "On aligne les attentes avec des données et des options réalistes. C et D font des promesses intenables. B ignore."
      },
      {
        "prompt": "Deux membres se disputent souvent en réunion. Les tensions affectent toute l'équipe. Que faites-vous en premier ?",
        "options": [
          "Les rencontrer pour comprendre la cause du conflit et les aider à trouver une solution.",
          "Escalader aux RH.",
          "Les séparer définitivement.",
          "Ignorer."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P2",
        "explanation": "On traite d'abord la cause avec les personnes concernées. C et B sont prématurés. D laisse le conflit s'aggraver."
      },
      {
        "prompt": "Vous devez préparer le transfert du projet vers l'équipe d'exploitation. Que faites-vous ?",
        "options": [
          "Laisser l'équipe projet faire l'exploitation.",
          "Rien.",
          "Planifier tôt le transfert : documentation, formations, période d'accompagnement.",
          "Leur envoyer les livrables le dernier jour."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P7",
        "explanation": "Le transfert vers l'exploitation se planifie tôt : documentation, formation, accompagnement."
      },
      {
        "prompt": "Le budget de votre projet est 500 000 €. Vous avez dépensé 300 000 € et réalisé 50 % du travail. Quel est le CPI ?",
        "options": [
          "1,2",
          "0,83",
          "1,0",
          "0,6"
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R6",
        "explanation": "EV = 50 % × 500 000 = 250 000. CPI = 250 000 / 300 000 = 0,83."
      },
      {
        "prompt": "Le sponsor veut lancer le projet sans charte. Que faites-vous ?",
        "options": [
          "Rédiger la charte seul et la signer.",
          "Expliquer l'importance de la charte (autorisation, objectifs, autorité du chef de projet) et l'aider à la rédiger rapidement.",
          "Commencer sans charte.",
          "Refuser de travailler."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N1",
        "explanation": "La charte autorise formellement le projet et donne son autorité au chef de projet. On aide le sponsor à la rédiger. A : c'est le sponsor qui la signe."
      },
      {
        "prompt": "Le burnup chart montre que la ligne du périmètre total monte chaque sprint, alors que la ligne du travail réalisé progresse régulièrement. Que signifie cette situation ?",
        "options": [
          "L'équipe ralentit.",
          "Le périmètre augmente : la date de fin s'éloigne si cela continue.",
          "Le projet est terminé.",
          "Le graphique est faux."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R9",
        "explanation": "Une ligne de périmètre qui monte montre une augmentation du périmètre, qui repousse la fin.",
        "chart": "4-21"
      },
      {
        "prompt": "Dans quelle situation une approche agile est-elle la plus adaptée ?",
        "options": [
          "Le projet est très réglementé et sans changements.",
          "Les exigences sont stables et bien définies.",
          "Les exigences sont incertaines et le client veut des retours fréquents.",
          "Le client ne veut participer qu'à la fin."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R1",
        "explanation": "L'agile convient aux exigences incertaines et aux retours fréquents du client."
      },
      {
        "prompt": "Une activité non critique prend du retard, mais reste dans sa marge. Que faites-vous ?",
        "options": [
          "Escalader au sponsor.",
          "Ajouter des ressources.",
          "La suivre de près, sans action corrective immédiate.",
          "Changer tout le planning."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R8",
        "explanation": "Une activité dans sa marge ne retarde pas le projet : on la suit sans action immédiate."
      },
      {
        "prompt": "Un fournisseur propose un prix très bas, bien en dessous des autres offres. Que faites-vous ?",
        "options": [
          "Le choisir immédiatement.",
          "L'écarter sans analyse.",
          "Analyser l'offre pour comprendre l'écart et vérifier sa capacité à livrer.",
          "Demander aux autres de baisser leur prix au même niveau."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R5",
        "explanation": "Un prix anormalement bas doit être analysé (erreur, risque de non-livraison). A et B ne sont pas prudents. D n'est pas éthique."
      },
      {
        "prompt": "Associez chaque estimation à sa description.",
        "options": [
          "Agréger les estimations des lots de travail.",
          "Estimation très large au démarrage (-25 % à +75 %).",
          "Estimation précise faite plus tard (-5 % à +10 %)."
        ],
        "items": [
          "Ordre de grandeur (ROM)",
          "Estimation définitive",
          "Estimation ascendante"
        ],
        "correct": [
          "B",
          "C",
          "A"
        ],
        "code": "R6",
        "explanation": "ROM : -25 % à +75 %. Définitive : -5 % à +10 %. Ascendante : agrégation des lots de travail."
      },
      {
        "prompt": "La qualité des livrables est bonne mais le client n'est pas satisfait. Que faites-vous ?",
        "options": [
          "Changer de client.",
          "Rien, la qualité est bonne.",
          "Baisser le prix.",
          "Vérifier avec le client si ses attentes et besoins réels étaient bien compris et intégrés."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P6",
        "explanation": "La satisfaction dépend des attentes réelles du client. On vérifie qu'elles ont été comprises."
      },
      {
        "prompt": "Votre projet doit respecter une nouvelle norme de sécurité industrielle. Qui doit être consulté en premier ?",
        "options": [
          "Le service marketing.",
          "Les concurrents.",
          "Personne.",
          "Les experts conformité ou sécurité de l'organisation."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N2",
        "explanation": "Pour une norme de sécurité, on consulte d'abord les experts conformité de l'organisation."
      },
      {
        "prompt": "Le comité de changement approuve une modification. Que faites-vous ensuite ?",
        "options": [
          "Mettre à jour le plan et les références de base, informer les parties prenantes et faire exécuter le changement.",
          "Rien.",
          "Attendre la clôture.",
          "Faire le changement sans le documenter."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N3",
        "explanation": "Après approbation : mise à jour du plan et des références de base, communication, exécution."
      },
      {
        "prompt": "Quelles réponses s'appliquent à une menace ?",
        "options": [
          "Transférer.",
          "Partager.",
          "Améliorer.",
          "Exploiter.",
          "Éviter."
        ],
        "items": [],
        "correct": [
          "A",
          "E"
        ],
        "code": "N5",
        "explanation": "Les réponses aux menaces sont éviter, transférer, atténuer, accepter et escalader. Exploiter, améliorer et partager s'appliquent aux opportunités."
      },
      {
        "prompt": "Une crise sanitaire impose le télétravail à toute l'équipe. Que faites-vous ?",
        "options": [
          "Adapter rapidement les outils, les rituels et la communication au travail à distance, et réévaluer les risques.",
          "Exiger le retour au bureau.",
          "Attendre la fin de la crise.",
          "Arrêter le projet."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N8",
        "explanation": "Un changement externe impose d'adapter le fonctionnement de l'équipe et de réévaluer les risques."
      },
      {
        "prompt": "Le travail de l'équipe est mal réparti : certains sont surchargés, d'autres attendent. Que faites-vous ?",
        "options": [
          "Laisser l'équipe s'organiser sans rien dire.",
          "Rendre la charge visible (tableau, WIP) et aider l'équipe à rééquilibrer le travail.",
          "Distribuer vous-même toutes les tâches.",
          "Ajouter des personnes."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P3",
        "explanation": "On rend la charge visible et on aide l'équipe à rééquilibrer. A ne fait rien. C retire l'autonomie. D ne règle pas la répartition."
      },
      {
        "prompt": "Un membre de l'équipe propose une idée en réunion. Un autre se moque de lui. Que faites-vous ?",
        "options": [
          "Ignorer.",
          "Intervenir calmement pour rappeler les règles de respect et préserver la sécurité psychologique.",
          "Arrêter la réunion.",
          "Rire avec l'équipe."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P3",
        "explanation": "Le leader protège la sécurité psychologique en rappelant les règles. A, D et C l'affaiblissent."
      },
      {
        "prompt": "Votre équipe doit prendre une décision importante. Les avis sont partagés. Quelle technique favorise une décision rapide et inclusive ?",
        "options": [
          "Laisser le plus expérimenté décider.",
          "Le vote à main levée du chef de projet seul.",
          "Reporter la décision.",
          "Le vote « pouce » (fist of five) pour mesurer le niveau d'accord et discuter des réserves."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P2",
        "explanation": "Le fist of five mesure rapidement l'accord et fait remonter les réserves."
      },
      {
        "prompt": "Un client important demande à vous parler directement chaque jour. Cela prend beaucoup de temps. Que faites-vous ?",
        "options": [
          "Le renvoyer au sponsor.",
          "Proposer un rythme de communication régulier et adapté qui répond à ses besoins.",
          "Ignorer ses appels.",
          "Accepter."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P6",
        "explanation": "On propose un rythme de communication régulier qui répond à ses besoins."
      },
      {
        "prompt": "Une partie prenante clé n'est pas favorable au projet mais a beaucoup d'influence. Quelle stratégie appliquer selon la grille pouvoir/intérêt ?",
        "options": [
          "La tenir informée uniquement.",
          "La surveiller avec un minimum d'effort.",
          "L'ignorer.",
          "La gérer de près et chercher activement son engagement."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P4",
        "explanation": "Pouvoir élevé et intérêt élevé : on gère de près et on cherche activement l'engagement."
      },
      {
        "prompt": "Les attentes du client changent souvent. Les livrables ne correspondent jamais à ce qu'il veut. Que proposez-vous ?",
        "options": [
          "Un contrat plus strict.",
          "Plus de documentation.",
          "Moins de contacts avec le client.",
          "Des livraisons courtes et des démonstrations fréquentes pour valider tôt ses attentes."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P6",
        "explanation": "Des démonstrations fréquentes valident tôt les attentes du client."
      },
      {
        "prompt": "Un conflit oppose le chef de projet (vous) et un responsable fonctionnel sur l'affectation d'une ressource. Que faites-vous ?",
        "options": [
          "Discuter directement avec lui pour trouver un compromis qui respecte les priorités des deux.",
          "Escalader immédiatement à la direction.",
          "Prendre la ressource sans accord.",
          "Abandonner."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P2",
        "explanation": "On discute d'abord directement pour trouver un compromis. B escalade trop tôt. C n'est pas éthique. D abandonne."
      },
      {
        "prompt": "Votre équipe a réussi une livraison difficile. Que faites-vous ?",
        "options": [
          "Remercier uniquement le chef d'équipe.",
          "Augmenter les objectifs.",
          "Reconnaître le travail de l'équipe, de façon adaptée aux préférences de chacun.",
          "Passer directement au travail suivant."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P3",
        "explanation": "On reconnaît l'équipe, en adaptant la reconnaissance aux préférences de chacun."
      },
      {
        "prompt": "Le registre des parties prenantes contient des informations sensibles (opinions sur des personnes). Que faites-vous ?",
        "options": [
          "L'envoyer au client.",
          "Le partager avec tout le monde.",
          "En limiter l'accès et faire attention à la formulation des informations sensibles.",
          "Le supprimer."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P4",
        "explanation": "Le registre des parties prenantes est sensible : accès limité, formulations prudentes."
      },
      {
        "prompt": "Qui est responsable de lever les obstacles d'une équipe Scrum ?",
        "options": [
          "Le Scrum Master.",
          "Le client.",
          "Le sponsor.",
          "Le Product Owner."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P3",
        "explanation": "Le Scrum Master lève les obstacles de l'équipe."
      },
      {
        "prompt": "Le business case montre que le projet n'est plus rentable à cause d'un changement de marché. Que faites-vous ?",
        "options": [
          "Modifier le business case pour qu'il reste positif.",
          "Continuer sans en parler.",
          "Arrêter le projet vous-même.",
          "Informer le sponsor et la gouvernance avec l'analyse pour qu'ils décident de la suite."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N1",
        "explanation": "La décision de continuer appartient à la gouvernance. On l'informe avec l'analyse. A est malhonnête."
      },
      {
        "prompt": "Dans le diagramme de réseau, les activités A (5 jours) puis B (3 jours) forment un chemin, et C (4 jours) puis D (6 jours) un autre chemin parallèle. Les deux chemins se rejoignent sur E (2 jours). Quelle est la durée du projet ?",
        "options": [
          "10 jours",
          "12 jours",
          "8 jours",
          "20 jours"
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R8",
        "explanation": "Chemin A-B-E = 10 jours. Chemin C-D-E = 12 jours. Le plus long, 12 jours, est le chemin critique.",
        "chart": "4-42"
      },
      {
        "prompt": "Dans l'exemple précédent, quelle est la marge totale du chemin A-B ?",
        "options": [
          "4 jours",
          "2 jours",
          "0 jour",
          "6 jours"
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R8",
        "explanation": "12 − 10 = 2 jours de marge pour le chemin A-B.",
        "story": "Dans le diagramme de réseau, les activités A (5 jours) puis B (3 jours) forment un chemin, et C (4 jours) puis D (6 jours) un autre chemin parallèle. Les deux chemins se rejoignent sur E (2 jours).",
        "chart": "4-42"
      },
      {
        "prompt": "Que signifie une relation « début-début » entre deux activités ?",
        "options": [
          "B ne peut commencer que quand A est terminée.",
          "B ne peut commencer que quand A a commencé.",
          "B ne peut se terminer que quand A est terminée.",
          "A et B n'ont pas de lien."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R8",
        "explanation": "Début-début : B ne peut commencer que quand A a commencé."
      },
      {
        "prompt": "Votre équipe utilise Kanban. Le délai de traitement (lead time) augmente. Quelle action est la plus pertinente ?",
        "options": [
          "Démarrer plus de tâches.",
          "Ajouter des colonnes.",
          "Supprimer le tableau.",
          "Analyser les goulots d'étranglement et ajuster les limites WIP."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R3",
        "explanation": "On analyse les goulots et on ajuste le WIP pour fluidifier le flux."
      },
      {
        "prompt": "Un fournisseur demande une avance de 50 % avant de commencer. Ce n'est pas prévu au contrat. Que faites-vous ?",
        "options": [
          "Analyser la demande avec le service achats et, si elle est acceptée, la formaliser par un avenant.",
          "Payer immédiatement.",
          "Payer en secret.",
          "Refuser toute discussion."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R5",
        "explanation": "Une modification des conditions de paiement passe par les achats et un avenant."
      },
      {
        "prompt": "Quels éléments sont inclus dans un énoncé du travail (SOW) d'un appel d'offres ?",
        "options": [
          "Les exigences et les délais attendus.",
          "Le business case interne.",
          "Les salaires des employés du fournisseur.",
          "Les opinions du chef de projet.",
          "La description des produits ou services attendus."
        ],
        "items": [],
        "correct": [
          "A",
          "E"
        ],
        "code": "R5",
        "explanation": "Le SOW décrit les produits ou services attendus, les exigences et les délais."
      },
      {
        "prompt": "Le coût de la non-qualité comprend :",
        "options": [
          "Les tests prévus.",
          "Les audits qualité.",
          "Les reprises, les retours clients et les garanties.",
          "Les formations et la prévention."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R7",
        "explanation": "Le coût de la non-qualité comprend les défaillances internes et externes : reprises, retours, garanties."
      },
      {
        "prompt": "Votre projet doit livrer un produit minimum viable (MVP). Quel est son objectif principal ?",
        "options": [
          "Tester rapidement une hypothèse de valeur avec de vrais utilisateurs.",
          "Réduire la qualité.",
          "Faire plaisir au sponsor.",
          "Livrer toutes les fonctionnalités."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R3",
        "explanation": "Le MVP teste rapidement une hypothèse de valeur avec de vrais utilisateurs."
      },
      {
        "prompt": "L'équipe estime une story à 13 points, mais elle ne tient pas dans un sprint. Que faites-vous ?",
        "options": [
          "Allonger le sprint.",
          "La supprimer.",
          "La garder telle quelle.",
          "Aider le PO et l'équipe à découper la story en plus petites stories qui ont de la valeur."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R2",
        "explanation": "Une grosse story se découpe en stories plus petites qui gardent de la valeur."
      },
      {
        "prompt": "Après une revue de phase, la gouvernance demande un rapport sur l'atteinte des bénéfices. Quel document utilisez-vous ?",
        "options": [
          "Le registre des problèmes.",
          "Le plan de gestion des bénéfices.",
          "Le plan de communication.",
          "La matrice RACI."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R3",
        "explanation": "Le plan de gestion des bénéfices définit les bénéfices, leurs indicateurs et leur suivi."
      },
      {
        "prompt": "Le projet doit être clôturé avant la fin, car le sponsor l'arrête. Que faites-vous ?",
        "options": [
          "Continuer en secret.",
          "Suivre le processus de clôture : documenter l'état, clôturer les contrats, archiver et capitaliser les leçons apprises.",
          "Partir sans rien faire.",
          "Détruire les documents."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R10",
        "explanation": "Même un projet arrêté doit suivre un processus de clôture."
      },
      {
        "prompt": "Une activité requiert une compétence rare. La ressource n'est disponible que dans 2 mois. Que faites-vous ?",
        "options": [
          "Attendre sans rien dire.",
          "Annuler l'activité.",
          "Donner la tâche à quelqu'un sans compétence.",
          "Analyser les options (formation interne, sous-traitance, réorganisation du planning) et choisir avec le sponsor."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R4",
        "explanation": "On analyse les options et on choisit avec le sponsor. C crée un risque de qualité."
      },
      {
        "prompt": "Que montre l'indice SPI = 1,15 ?",
        "options": [
          "Le projet est sous le budget.",
          "Le projet avance plus vite que prévu.",
          "Le projet est au-dessus du budget.",
          "Le projet est en retard."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R6",
        "explanation": "Un SPI supérieur à 1 signifie que le projet avance plus vite que prévu."
      },
      {
        "prompt": "Le PO accepte une story alors que les tests ne sont pas faits. Que faites-vous ?",
        "options": [
          "Rappeler la définition de « terminé » au PO et à l'équipe, et en discuter en rétrospective.",
          "Rien.",
          "Annuler le sprint.",
          "Faire les tests vous-même en secret."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R7",
        "explanation": "La définition de « terminé » doit être respectée par tous. On en discute en rétrospective."
      },
      {
        "prompt": "Un membre de la direction vous demande de cacher un problème de qualité au client. Que faites-vous ?",
        "options": [
          "Informer la presse.",
          "Accepter.",
          "Refuser, expliquer les risques et proposer d'informer le client avec un plan de correction.",
          "Démissionner."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N1",
        "explanation": "L'éthique impose la transparence. On refuse et on propose une communication honnête avec un plan."
      },
      {
        "prompt": "Votre organisation passe à une gestion de portefeuille. Le projet doit maintenant être aligné sur la stratégie. Que faites-vous ?",
        "options": [
          "Arrêter le projet.",
          "Changer les objectifs seul.",
          "Ignorer.",
          "Vérifier l'alignement du projet avec les objectifs stratégiques et adapter le reporting au portefeuille."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N1",
        "explanation": "Dans un portefeuille, le projet doit être aligné sur la stratégie et le reporting adapté."
      },
      {
        "prompt": "Un risque identifié ne se produit pas, et sa période d'exposition est terminée. Que faites-vous ?",
        "options": [
          "Le supprimer sans trace.",
          "Le garder actif.",
          "Le clôturer dans le registre et libérer éventuellement la réserve associée selon le processus.",
          "Augmenter sa probabilité."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N5",
        "explanation": "Un risque expiré est clôturé dans le registre. La réserve associée peut être libérée selon le processus."
      },
      {
        "prompt": "Votre projet a un problème qui dépasse votre autorité. Que faites-vous ?",
        "options": [
          "L'escalader au bon niveau avec une analyse et des recommandations.",
          "Le résoudre quand même.",
          "L'ignorer.",
          "Attendre qu'il disparaisse."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N4",
        "explanation": "Un problème hors de votre autorité s'escalade avec une analyse et des recommandations."
      },
      {
        "prompt": "Quels facteurs environnementaux de l'entreprise (EEF) peuvent influencer le projet ?",
        "options": [
          "Les modèles de documents.",
          "Les procédures internes.",
          "Le registre des leçons apprises.",
          "La réglementation du pays.",
          "La culture de l'organisation."
        ],
        "items": [],
        "correct": [
          "D",
          "E"
        ],
        "code": "N8",
        "explanation": "La culture et la réglementation sont des EEF. Leçons apprises, modèles et procédures sont des actifs organisationnels (OPA)."
      },
      {
        "prompt": "Vous prenez la direction d'une équipe qui a eu un chef très autoritaire. Les membres n'osent pas prendre d'initiatives. Que faites-vous ?",
        "options": [
          "Les laisser complètement seuls dès le premier jour.",
          "Remplacer l'équipe.",
          "Continuer le même style.",
          "Encourager progressivement l'autonomie, demander leurs avis et valoriser les initiatives."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P3",
        "explanation": "On développe progressivement l'autonomie d'une équipe habituée au contrôle. C garde l'ancien style. A est trop brutal. B n'est pas justifié."
      },
      {
        "prompt": "Un membre de l'équipe annonce qu'il va être absent 3 mois pour raisons familiales. Que faites-vous ?",
        "options": [
          "Le soutenir, organiser la passation et planifier son remplacement temporaire.",
          "Le convaincre de rester.",
          "Lui demander de travailler à distance.",
          "Ignorer l'impact."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P3",
        "explanation": "On soutient la personne et on organise passation et remplacement. B et C ne respectent pas sa situation. D ignore le risque."
      },
      {
        "prompt": "Le sponsor et vous n'avez pas la même vision des priorités du projet. Que faites-vous ?",
        "options": [
          "Suivre votre vision.",
          "Suivre sa vision sans rien dire.",
          "Demander à l'équipe de voter.",
          "Échanger avec le sponsor pour aligner les priorités sur les objectifs du business case."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P1",
        "explanation": "On aligne la vision avec le sponsor sur la base du business case."
      },
      {
        "prompt": "Une partie prenante externe demande des informations confidentielles sur le projet. Que faites-vous ?",
        "options": [
          "Les donner.",
          "Lui envoyer tous les documents.",
          "Refuser tout contact.",
          "Vérifier ses droits d'accès selon les règles de confidentialité et ne partager que ce qui est autorisé."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P8",
        "explanation": "On partage selon les règles de confidentialité et les droits d'accès."
      },
      {
        "prompt": "L'équipe ne comprend pas pourquoi le projet est important. La motivation baisse. Que faites-vous ?",
        "options": [
          "Expliquer le « pourquoi » du projet et son impact, éventuellement avec le sponsor ou des utilisateurs.",
          "Augmenter le contrôle.",
          "Promettre des primes.",
          "Ignorer."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P1",
        "explanation": "Donner du sens (le « pourquoi ») renforce la vision commune et la motivation."
      },
      {
        "prompt": "Un conflit éclate entre le PO et l'équipe sur l'estimation d'une story. Que faites-vous ?",
        "options": [
          "Supprimer la story.",
          "Rappeler que l'estimation appartient à l'équipe, et aider le PO à clarifier la story si besoin.",
          "Laisser le PO fixer l'estimation.",
          "Estimer vous-même."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P2",
        "explanation": "L'estimation appartient à l'équipe. Le PO clarifie le besoin."
      },
      {
        "prompt": "Vous devez communiquer une mauvaise nouvelle (retard important) au comité de pilotage. Que faites-vous ?",
        "options": [
          "Faire communiquer l'équipe.",
          "Informer rapidement, avec les causes, l'impact et des options de rattrapage.",
          "Attendre la prochaine réunion prévue dans un mois.",
          "Minimiser le retard."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P8",
        "explanation": "Une mauvaise nouvelle se communique vite, avec causes, impact et options."
      },
      {
        "prompt": "Un membre de l'équipe prend régulièrement la parole à la place des autres. Que faites-vous ?",
        "options": [
          "L'exclure.",
          "Faciliter les réunions pour donner la parole à tous (tour de table, temps de parole) et lui en parler en privé.",
          "L'interrompre en public.",
          "Ignorer."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P3",
        "explanation": "On facilite pour donner la parole à tous et on parle en privé à la personne."
      },
      {
        "prompt": "La documentation du projet est dispersée et difficile à trouver. Que faites-vous ?",
        "options": [
          "Demander à chacun de garder ses documents.",
          "Tout imprimer.",
          "Ignorer.",
          "Organiser un espace de connaissance partagé et clair, et définir des règles de mise à jour."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P7",
        "explanation": "Un espace de connaissance partagé facilite le transfert des connaissances."
      },
      {
        "prompt": "Le client souhaite rencontrer directement les développeurs pour donner ses idées. Que faites-vous ?",
        "options": [
          "Refuser.",
          "Le laisser donner des ordres à l'équipe.",
          "L'ignorer.",
          "Organiser ces échanges dans un cadre adapté (revue, atelier) avec le PO, pour que les idées passent par le backlog."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P4",
        "explanation": "On engage le client dans un cadre adapté, avec le PO, pour que les idées passent par le backlog."
      },
      {
        "prompt": "Le planning montre que le projet finira 3 semaines en retard. Vous avez un budget supplémentaire. Quelle technique pouvez-vous utiliser ?",
        "options": [
          "La compression par ajout de ressources (crashing) sur les activités critiques.",
          "Ignorer le retard.",
          "Supprimer des activités sans accord.",
          "L'ajout de ressources sur les activités non critiques."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R8",
        "explanation": "Avec un budget supplémentaire, le crashing sur les activités critiques réduit la durée. D n'a pas d'effet sur la date."
      },
      {
        "prompt": "Un indice CPI de 0,7 se maintient depuis plusieurs mois. Que faites-vous ?",
        "options": [
          "Augmenter le budget sans approbation.",
          "Rien.",
          "Analyser les causes, prendre des actions correctives et mettre à jour les prévisions (EAC).",
          "Cacher l'indice."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R6",
        "explanation": "Un CPI durablement bas impose une analyse, des actions et la mise à jour de l'EAC."
      },
      {
        "prompt": "Le graphique de la valeur acquise montre la courbe AC au-dessus de la courbe EV, et la courbe EV sous la courbe PV. Quelle est la situation ?",
        "options": [
          "Le projet est en retard et au-dessus du budget.",
          "Le projet est en avance et au-dessus du budget.",
          "Le projet est en avance et sous le budget.",
          "Le projet est conforme."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R6",
        "explanation": "EV sous PV : en retard. AC au-dessus d'EV : au-dessus du budget.",
        "chart": "4-73"
      },
      {
        "prompt": "Un client signale un défaut après la livraison. Le défaut est dans le périmètre de la garantie. Que faites-vous ?",
        "options": [
          "Dire que le défaut n'existe pas.",
          "Ignorer.",
          "Corriger le défaut selon les conditions de garantie et analyser la cause pour éviter qu'il se répète.",
          "Facturer la correction."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R7",
        "explanation": "On respecte la garantie et on analyse la cause pour l'amélioration."
      },
      {
        "prompt": "Le PO veut savoir quand une fonctionnalité sera livrée. Quel outil agile est le plus utile ?",
        "options": [
          "La vélocité moyenne de l'équipe et le backlog ordonné (prévision).",
          "Le contrat.",
          "La charte.",
          "Le registre des risques."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R9",
        "explanation": "La vélocité moyenne appliquée au backlog ordonné permet une prévision de livraison."
      },
      {
        "prompt": "Quelles informations sont dans le dictionnaire de la WBS ?",
        "options": [
          "La description du lot de travail.",
          "Les critères d'acceptation et les ressources du lot.",
          "Le nom du sponsor.",
          "Le plan de communication.",
          "La liste des parties prenantes."
        ],
        "items": [],
        "correct": [
          "A",
          "B"
        ],
        "code": "R2",
        "explanation": "Le dictionnaire de la WBS décrit chaque lot : description, critères d'acceptation, ressources, etc."
      },
      {
        "prompt": "Vous devez décider d'acheter un logiciel ou de le développer. Quel outil utiliser ?",
        "options": [
          "La matrice RACI.",
          "Le diagramme de Gantt.",
          "L'analyse « faire ou acheter » (make or buy).",
          "Le registre des problèmes."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R5",
        "explanation": "L'analyse make or buy compare acheter et développer."
      },
      {
        "prompt": "Le travail est découpé jusqu'à quel niveau dans la WBS ?",
        "options": [
          "Jusqu'aux lots de travail, que l'on peut estimer et gérer.",
          "Jusqu'aux phases seulement.",
          "Il n'y a pas de règle.",
          "Jusqu'aux tâches de 15 minutes."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R2",
        "explanation": "La WBS descend jusqu'aux lots de travail, que l'on peut estimer et gérer."
      },
      {
        "prompt": "Vous gérez un projet avec trois sous-traitants. Comment vous assurer qu'ils respectent la qualité ?",
        "options": [
          "Contrôler seulement à la fin.",
          "Faire le travail vous-même.",
          "Leur faire confiance.",
          "Définir des exigences qualité dans les contrats et faire des inspections et des audits réguliers."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R7",
        "explanation": "La qualité des sous-traitants se gère par le contrat et des contrôles réguliers."
      },
      {
        "prompt": "Associez chaque terme agile à sa définition.",
        "options": [
          "Partie du produit terminée et utilisable à la fin d'un sprint.",
          "Période de temps fixe pour une activité.",
          "Quantité de travail terminée par sprint.",
          "Activité continue de préparation et de clarification du backlog."
        ],
        "items": [
          "Vélocité",
          "Incrément",
          "Timebox",
          "Refinement"
        ],
        "correct": [
          "C",
          "A",
          "B",
          "D"
        ],
        "code": "R3",
        "explanation": "Vélocité : travail par sprint. Incrément : produit utilisable. Timebox : durée fixe. Refinement : préparation du backlog."
      },
      {
        "prompt": "Votre projet atteint sa date de fin, mais un livrable n'est pas accepté. Que faites-vous ?",
        "options": [
          "Clôturer quand même.",
          "Analyser avec le client ce qui manque par rapport aux critères d'acceptation, et planifier la correction.",
          "Livrer un autre livrable.",
          "Abandonner ce livrable."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R10",
        "explanation": "L'acceptation se base sur les critères d'acceptation. On analyse et on planifie la correction."
      },
      {
        "prompt": "Le projet utilise beaucoup de prestataires externes. Le coût augmente à cause du taux horaire. Que faites-vous ?",
        "options": [
          "Réduire la qualité.",
          "Arrêter tous les prestataires.",
          "Ignorer.",
          "Analyser les écarts de coût, revoir le plan des ressources et étudier des options (internaliser, renégocier)."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R4",
        "explanation": "On analyse les écarts et on revoit le plan des ressources, avec des options."
      },
      {
        "prompt": "Un changement mineur du périmètre est demandé. L'organisation exige que tout changement passe par le comité. Que faites-vous ?",
        "options": [
          "Faire le changement sans le comité, il est mineur.",
          "Attendre la fin du projet.",
          "Refuser le changement.",
          "Suivre le processus défini, même si le changement est mineur."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N3",
        "explanation": "Le processus de changement s'applique à tous les changements définis, même mineurs."
      },
      {
        "prompt": "Vous découvrez qu'un membre de l'équipe a accepté un cadeau coûteux d'un fournisseur en cours de sélection. Que faites-vous ?",
        "options": [
          "Ignorer.",
          "Appliquer la politique de l'organisation sur les conflits d'intérêts et en informer les personnes compétentes.",
          "Demander une part du cadeau.",
          "Choisir ce fournisseur."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N1",
        "explanation": "Un conflit d'intérêts se traite selon la politique de l'organisation. A, C et D ne sont pas éthiques."
      },
      {
        "prompt": "Une analyse qualitative des risques classe un risque « probabilité élevée, impact élevé ». Que faites-vous ensuite ?",
        "options": [
          "L'ignorer.",
          "L'accepter.",
          "Le transférer automatiquement.",
          "Le prioriser, éventuellement l'analyser quantitativement, et définir une réponse adaptée avec un propriétaire."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N5",
        "explanation": "Un risque élevé se priorise et reçoit une réponse avec un propriétaire."
      },
      {
        "prompt": "Un problème technique récurrent revient à chaque sprint. Que faites-vous ?",
        "options": [
          "Analyser la cause racine (par exemple avec les 5 pourquoi) et mettre en place une solution durable.",
          "Le corriger chaque fois.",
          "L'ignorer.",
          "Changer d'équipe."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N6",
        "explanation": "Un problème récurrent demande une analyse de la cause racine et une solution durable."
      },
      {
        "prompt": "Le comité de pilotage ne se réunit plus. Les décisions s'accumulent. Que faites-vous ?",
        "options": [
          "Alerter le sponsor sur l'impact et proposer un format de décision plus rapide.",
          "Prendre les décisions à sa place.",
          "Attendre.",
          "Arrêter le projet."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N1",
        "explanation": "On alerte le sponsor et on propose un mode de décision adapté. B dépasse votre autorité."
      },
      {
        "prompt": "La direction lance une transformation agile. Votre équipe a peur de perdre ses repères. Que faites-vous ?",
        "options": [
          "Expliquer le pourquoi, former, accompagner progressivement et écouter les craintes.",
          "Ignorer la transformation.",
          "Imposer les nouvelles méthodes.",
          "Garder l'ancienne méthode en secret."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N7",
        "explanation": "On accompagne le changement : sens, formation, écoute."
      },
      {
        "prompt": "Une nouvelle réglementation européenne sur l'intelligence artificielle s'applique au produit. Que faites-vous ?",
        "options": [
          "Évaluer avec les experts juridiques le niveau de risque du système et intégrer les exigences.",
          "L'ignorer.",
          "Supprimer l'IA du produit.",
          "Attendre un contrôle."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N8",
        "explanation": "L'AI Act classe les systèmes par niveau de risque. On évalue avec les experts et on intègre les exigences."
      },
      {
        "prompt": "L'équipe a fini un projet difficile. Elle a identifié plusieurs améliorations possibles. Que faites-vous ?",
        "options": [
          "Les envoyer au client.",
          "Les documenter dans les leçons apprises et les partager avec l'organisation.",
          "Les oublier.",
          "Les garder pour l'équipe."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N6",
        "explanation": "Les améliorations se documentent et se partagent avec l'organisation."
      },
      {
        "prompt": "Votre équipe est composée de personnes de cinq nationalités. Des malentendus apparaissent. Que faites-vous ?",
        "options": [
          "Sensibiliser l'équipe aux différences culturelles et définir ensemble des règles de communication claires.",
          "Ignorer.",
          "Imposer une seule façon de communiquer sans discussion.",
          "Regrouper les membres par nationalité."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P3",
        "explanation": "On sensibilise aux différences culturelles et on crée des règles communes. C impose. B ignore. D divise."
      },
      {
        "prompt": "Un membre vous demande de l'aide pour prioriser son travail entre deux projets. Que faites-vous ?",
        "options": [
          "Lui dire de choisir seul.",
          "L'aider avec les priorités connues et, si besoin, clarifier avec l'autre chef de projet ou le responsable fonctionnel.",
          "Lui dire de faire votre projet en premier.",
          "Ignorer."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P3",
        "explanation": "On aide à prioriser et on clarifie avec les responsables concernés. C n'est pas collaboratif."
      },
      {
        "prompt": "Le client vous demande de réduire la qualité pour gagner du temps. Que faites-vous ?",
        "options": [
          "Réduire la qualité en secret.",
          "Expliquer les conséquences sur la qualité et les risques, proposer des options et formaliser la décision.",
          "Accepter sans analyse.",
          "Refuser sans discussion."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P6",
        "explanation": "On explique l'impact et on propose des options. La décision du client est formalisée."
      },
      {
        "prompt": "Deux parties prenantes ont des exigences contradictoires. Que faites-vous ?",
        "options": [
          "Faire les deux exigences.",
          "Choisir la plus influente.",
          "Les réunir pour comprendre les besoins et trouver une solution acceptable, en s'appuyant sur les objectifs du projet.",
          "Ignorer les deux."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P5",
        "explanation": "On aligne les attentes en s'appuyant sur les objectifs du projet. B est partial. D ignore. A crée des incohérences."
      },
      {
        "prompt": "Vous remarquez qu'un membre fait des heures excessives depuis des semaines. Que faites-vous ?",
        "options": [
          "Le donner en exemple.",
          "Lui parler de sa charge, revoir la répartition du travail et veiller à un rythme soutenable.",
          "Ignorer.",
          "Le féliciter."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P3",
        "explanation": "Le leader veille à un rythme soutenable. D et A encouragent l'épuisement."
      },
      {
        "prompt": "La revue de sprint se transforme en séance de critique. Que faites-vous ?",
        "options": [
          "Faire la revue sans le client.",
          "Recentrer la revue sur l'objectif : inspecter l'incrément et recueillir des retours constructifs pour le backlog.",
          "Interdire les retours.",
          "Annuler les revues."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P8",
        "explanation": "La revue sert à inspecter l'incrément et à recueillir des retours constructifs."
      },
      {
        "prompt": "Une partie prenante clé change de poste. Que faites-vous ?",
        "options": [
          "Continuer à envoyer les informations à l'ancienne personne.",
          "Rien.",
          "Supprimer la ligne du registre.",
          "Identifier son remplaçant, mettre à jour le registre et l'engager rapidement."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P4",
        "explanation": "On identifie le remplaçant, on met à jour le registre et on l'engage rapidement."
      },
      {
        "prompt": "Un membre de l'équipe partage une erreur qu'il a faite. Comment renforcer cette transparence ?",
        "options": [
          "Le remercier de sa transparence et traiter l'erreur comme une occasion d'apprendre.",
          "Ignorer.",
          "En parler à la direction.",
          "Le sanctionner."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P3",
        "explanation": "On remercie la transparence et on apprend de l'erreur : c'est la sécurité psychologique."
      },
      {
        "prompt": "Quels éléments aident à créer une vision commune dans une équipe ?",
        "options": [
          "Un atelier de lancement avec toutes les parties prenantes clés.",
          "Une vision produit écrite et partagée.",
          "Ne pas expliquer le contexte.",
          "Limiter l'information.",
          "Des objectifs différents pour chaque membre."
        ],
        "items": [],
        "correct": [
          "A",
          "B"
        ],
        "code": "P1",
        "explanation": "Une vision écrite et partagée et un atelier de lancement créent une vision commune."
      },
      {
        "prompt": "L'équipe d'exploitation n'a pas été formée avant la mise en production. Que faites-vous ?",
        "options": [
          "Garder l'équipe projet en exploitation pour toujours.",
          "Rien.",
          "Organiser rapidement des formations et une période de support, et retenir la leçon pour les prochains projets.",
          "Reporter la mise en production d'un an."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P7",
        "explanation": "On corrige vite le manque de transfert et on retient la leçon."
      },
      {
        "prompt": "Quel est l'objectif de la référence de base des coûts ?",
        "options": [
          "Servir de référence approuvée pour mesurer la performance des coûts.",
          "Calculer les salaires.",
          "Remplacer le budget.",
          "Lister les fournisseurs."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R6",
        "explanation": "La référence de base des coûts est le budget approuvé qui sert à mesurer la performance."
      },
      {
        "prompt": "Vous devez estimer le budget d'un projet très semblable à un projet précédent. Le projet précédent a coûté 2 M€. Quelle méthode est la plus rapide ?",
        "options": [
          "Analyse de Monte-Carlo.",
          "Aucune.",
          "Estimation ascendante.",
          "Estimation par analogie."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R6",
        "explanation": "L'estimation par analogie est la plus rapide pour un projet similaire."
      },
      {
        "prompt": "Une activité de 10 jours doit être réalisée. Elle a une contrainte « doit commencer le 1er mars ». Quel type de contrainte est-ce ?",
        "options": [
          "Une contrainte de date imposée.",
          "Une dépendance discrétionnaire.",
          "Un jalon.",
          "Une dépendance obligatoire."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R8",
        "explanation": "« Doit commencer le » est une contrainte de date imposée."
      },
      {
        "prompt": "Le burndown montre une ligne plate pendant les 3 premiers jours du sprint, puis une forte baisse le dernier jour. Que signifie ce profil ?",
        "options": [
          "Le travail n'est terminé qu'à la fin : les stories sont peut-être trop grandes ou le flux est bloqué.",
          "Le sprint est trop court.",
          "L'équipe travaille bien.",
          "Le graphique est faux."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R9",
        "explanation": "Un travail terminé seulement à la fin montre des stories trop grandes ou un flux bloqué.",
        "chart": "4-104"
      },
      {
        "prompt": "Le client veut une démonstration du produit chaque mois, mais le projet est prédictif. Que faites-vous ?",
        "options": [
          "Passer tout le projet en agile.",
          "Organiser des démonstrations de l'avancement ou de prototypes, si cela aide à valider les attentes.",
          "Envoyer des rapports écrits à la place.",
          "Refuser."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R1",
        "explanation": "Une approche hybride peut ajouter des démonstrations pour valider les attentes."
      },
      {
        "prompt": "L'équipe ne respecte pas les normes de codage de l'organisation. Que faites-vous ?",
        "options": [
          "Ignorer.",
          "Faire réécrire tout le code.",
          "Rappeler les normes, les intégrer à la définition de « terminé » et utiliser des revues de code.",
          "Changer les normes."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R7",
        "explanation": "On intègre les normes dans la définition de « terminé » et on les vérifie par des revues de code."
      },
      {
        "prompt": "La gestion des approvisionnements exige trois devis. Le fournisseur habituel est très bon. Que faites-vous ?",
        "options": [
          "Suivre la politique : demander trois devis et évaluer selon les critères définis.",
          "Le choisir directement.",
          "Ignorer la règle.",
          "Demander deux faux devis."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R5",
        "explanation": "La politique d'achat s'applique. D est malhonnête."
      },
      {
        "prompt": "Associez chaque technique d'analyse des risques à son usage.",
        "options": [
          "Classer les risques par priorité.",
          "Choisir entre plusieurs options en calculant la valeur attendue.",
          "Simuler de nombreux scénarios pour évaluer la probabilité de tenir la date ou le budget.",
          "Identifier forces, faiblesses, opportunités et menaces."
        ],
        "items": [
          "Analyse de Monte-Carlo",
          "Matrice probabilité-impact",
          "Arbre de décision",
          "Analyse SWOT"
        ],
        "correct": [
          "C",
          "A",
          "B",
          "D"
        ],
        "code": "N5",
        "explanation": "Monte-Carlo : simulation. Matrice : priorité. Arbre de décision : valeur attendue. SWOT : forces, faiblesses, opportunités, menaces."
      },
      {
        "prompt": "Le sponsor veut ajouter une ressource au projet en retard. Selon la loi de Brooks, quel est le risque ?",
        "options": [
          "Le coût baisse.",
          "Aucun.",
          "L'ajout tardif de personnes peut retarder encore plus le projet (intégration, communication).",
          "La qualité augmente automatiquement."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R4",
        "explanation": "La loi de Brooks : ajouter des personnes à un projet en retard peut le retarder encore plus."
      },
      {
        "prompt": "Quel est le principal objectif d'un plan de gestion des exigences ?",
        "options": [
          "Définir le budget.",
          "Décrire comment les exigences seront collectées, analysées, documentées et suivies.",
          "Décrire la communication.",
          "Lister les risques."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R2",
        "explanation": "Le plan de gestion des exigences décrit comment les exigences sont collectées, analysées, documentées et suivies."
      },
      {
        "prompt": "À la fin d'une phase, que vérifie la revue de phase (gate) ?",
        "options": [
          "Le moral de l'équipe uniquement.",
          "Les heures de chaque membre.",
          "Si les objectifs de la phase sont atteints et si le projet peut passer à la phase suivante.",
          "Les salaires."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R10",
        "explanation": "La revue de phase vérifie l'atteinte des objectifs et décide du passage à la phase suivante."
      },
      {
        "prompt": "Le projet a besoin d'un matériel spécifique dont le délai de livraison est de 12 semaines. Que faites-vous ?",
        "options": [
          "Ignorer le délai.",
          "L'intégrer au planning comme activité à long délai et le commander suffisamment tôt.",
          "Le commander quand on en aura besoin.",
          "Utiliser un autre matériel sans analyse."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R5",
        "explanation": "Un article à long délai s'intègre au planning et se commande tôt."
      },
      {
        "prompt": "Que montre l'indice TCPI = 1,25 ?",
        "options": [
          "Le projet est sous le budget.",
          "L'efficacité des coûts doit atteindre 1,25 sur le travail restant pour respecter le budget.",
          "Le projet est terminé.",
          "Le projet est en avance."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R6",
        "explanation": "TCPI = 1,25 : il faut une efficacité de 1,25 sur le travail restant pour tenir le budget."
      },
      {
        "prompt": "Une équipe externe a un accès à votre code source. Le contrat se termine. Que faites-vous ?",
        "options": [
          "Rien.",
          "Leur demander de ne plus se connecter.",
          "Garder les accès au cas où.",
          "Retirer les accès selon la procédure de sécurité et récupérer les éléments prévus au contrat."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N2",
        "explanation": "La fin d'un contrat impose le retrait des accès selon la procédure de sécurité."
      },
      {
        "prompt": "Un problème est enregistré mais personne ne s'en occupe. Que faites-vous ?",
        "options": [
          "Attendre.",
          "Attribuer un propriétaire, une date et un suivi dans le registre des problèmes.",
          "Le supprimer du registre.",
          "Le résoudre seul en secret."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N4",
        "explanation": "Un problème a besoin d'un propriétaire, d'une date et d'un suivi."
      },
      {
        "prompt": "La direction change la stratégie de l'entreprise. Votre projet n'est plus prioritaire. Que faites-vous ?",
        "options": [
          "Ne rien dire à l'équipe.",
          "Évaluer avec le sponsor l'alignement du projet sur la nouvelle stratégie et proposer les options (continuer, adapter, arrêter).",
          "Arrêter tout de suite.",
          "Continuer comme prévu."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N8",
        "explanation": "Un changement de stratégie s'évalue avec le sponsor, qui décide parmi les options."
      },
      {
        "prompt": "Un risque a une probabilité de 30 % et un impact de 50 000 €. Quelle est sa valeur monétaire attendue (EMV) ?",
        "options": [
          "35 000 €",
          "15 000 €",
          "1 500 €",
          "50 000 €"
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N5",
        "explanation": "EMV = 30 % × 50 000 € = 15 000 €."
      },
      {
        "prompt": "Les employés résistent à un nouvel outil parce qu'ils ne voient pas son utilité. Que faites-vous ?",
        "options": [
          "Sanctionner.",
          "Imposer l'outil.",
          "Montrer concrètement les bénéfices pour leur travail, avec des démonstrations et des utilisateurs pilotes.",
          "Abandonner l'outil."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N7",
        "explanation": "On montre les bénéfices concrets avec des démonstrations et des utilisateurs pilotes."
      },
      {
        "prompt": "Dans un projet très réglementé, les auditeurs demandent la preuve de toutes les décisions. Que faites-vous ?",
        "options": [
          "Reconstituer les décisions à la fin.",
          "Tenir un journal des décisions avec les dates, les responsables et les justifications.",
          "Rien.",
          "Refuser l'audit."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N1",
        "explanation": "Un journal des décisions garantit la traçabilité exigée par la gouvernance."
      },
      {
        "prompt": "Quelles actions favorisent l'amélioration continue ?",
        "options": [
          "Ne jamais parler des erreurs.",
          "Mesurer l'effet des changements.",
          "Attendre la fin du projet pour réfléchir.",
          "Garder toujours le même processus.",
          "Des rétrospectives régulières avec des actions suivies."
        ],
        "items": [],
        "correct": [
          "B",
          "E"
        ],
        "code": "N6",
        "explanation": "Rétrospectives avec actions suivies et mesure des effets : la base de l'amélioration continue."
      },
      {
        "prompt": "Votre équipe auto-organisée demande moins de réunions de suivi. Que faites-vous ?",
        "options": [
          "Refuser.",
          "Discuter avec l'équipe des besoins réels d'information et ajuster les réunions tout en gardant la transparence.",
          "Supprimer toutes les réunions.",
          "Ajouter des réunions."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P3",
        "explanation": "Une équipe auto-organisée peut adapter ses réunions, tant que la transparence est préservée."
      },
      {
        "prompt": "Un membre très compétent veut évoluer vers un rôle de leader. Que faites-vous ?",
        "options": [
          "Lui donner des occasions de développer son leadership (animation, mentorat) et en parler avec son responsable.",
          "Lui dire d'attendre.",
          "Lui donner votre rôle.",
          "Ignorer."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P3",
        "explanation": "Le leader développe les talents en donnant des occasions concrètes de leadership."
      },
      {
        "prompt": "Vous entendez une rumeur sur des licenciements. L'équipe s'inquiète. Que faites-vous ?",
        "options": [
          "Confirmer la rumeur.",
          "Inventer une réponse rassurante.",
          "Vous informer auprès de la direction et communiquer ce qui est connu de façon honnête.",
          "Ignorer."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P8",
        "explanation": "On communique honnêtement ce qui est connu, après s'être informé. A et B ne sont pas fondés."
      },
      {
        "prompt": "Un client interne demande des changements fréquents pendant la phase de test. Que faites-vous ?",
        "options": [
          "Refuser tous les changements.",
          "Accepter tous les changements.",
          "L'exclure des tests.",
          "Lui rappeler le processus de changement et l'aider à prioriser ses demandes."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P6",
        "explanation": "On rappelle le processus de changement et on aide à prioriser."
      },
      {
        "prompt": "Le sponsor annonce un nouvel objectif stratégique. L'équipe ne comprend pas le lien avec son travail. Que faites-vous ?",
        "options": [
          "Changer tout le plan.",
          "Demander au sponsor de ne plus changer d'avis.",
          "Ignorer.",
          "Expliquer comment le travail de l'équipe contribue à l'objectif et ajuster les priorités si nécessaire."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P1",
        "explanation": "On relie le travail de l'équipe aux objectifs stratégiques pour garder une vision commune."
      },
      {
        "prompt": "Deux membres de l'équipe sont en conflit sur un sujet personnel qui n'a rien à voir avec le projet. Le travail en souffre. Que faites-vous ?",
        "options": [
          "Les licencier.",
          "Leur parler de l'impact sur le travail et les aider à trouver un mode de collaboration professionnel ; orienter vers les RH si besoin.",
          "Choisir un camp.",
          "Ignorer, ce n'est pas le projet."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P2",
        "explanation": "On traite l'impact sur le travail et on oriente vers les RH si nécessaire."
      },
      {
        "prompt": "Vous devez présenter le projet à de nouveaux investisseurs. Quelle approche de communication ?",
        "options": [
          "Envoyer le plan complet.",
          "Ne parler que des risques.",
          "Adapter le message à leurs intérêts : valeur, risques, rentabilité et calendrier.",
          "Présenter tous les détails techniques."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P8",
        "explanation": "Le message s'adapte au public : valeur, risques, rentabilité, calendrier."
      },
      {
        "prompt": "Le client veut que l'équipe travaille dans ses locaux. L'équipe préfère le télétravail. Que faites-vous ?",
        "options": [
          "Laisser chacun décider seul.",
          "Imposer les locaux du client.",
          "Refuser la demande du client.",
          "Discuter des besoins du client et de l'équipe pour trouver un fonctionnement hybride acceptable."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P5",
        "explanation": "On aligne les attentes des deux côtés pour trouver un fonctionnement acceptable."
      },
      {
        "prompt": "Quelles actions favorisent l'engagement d'une partie prenante réticente ?",
        "options": [
          "Ne lui envoyer que des rapports.",
          "Comprendre ses intérêts et ses craintes.",
          "L'exclure des décisions.",
          "L'associer à des décisions qui la concernent.",
          "Critiquer ses idées publiquement."
        ],
        "items": [],
        "correct": [
          "B",
          "D"
        ],
        "code": "P4",
        "explanation": "Comprendre ses intérêts et l'associer aux décisions favorisent l'engagement."
      },
      {
        "prompt": "Le projet a un budget de 1 M€. La réserve de management est de 100 000 €. Un risque non identifié se produit et coûte 60 000 €. Que faites-vous ?",
        "options": [
          "Ignorer le coût.",
          "Utiliser la réserve pour aléas.",
          "Demander à la direction l'utilisation de la réserve de management selon le processus.",
          "Réduire le périmètre sans accord."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R6",
        "explanation": "Un risque non identifié (inconnu-inconnu) relève de la réserve de management, sous le contrôle de la direction."
      },
      {
        "prompt": "Quelle technique permet de réduire les pics de charge des ressources sans changer la date de fin ?",
        "options": [
          "Le lissage des ressources (dans les marges disponibles).",
          "Le fast tracking.",
          "Le nivellement des ressources.",
          "Le crashing."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R4",
        "explanation": "Le lissage déplace les activités dans leurs marges sans changer la date de fin. Le nivellement peut décaler la date."
      },
      {
        "prompt": "Un projet hybride utilise des sprints pour le logiciel et un planning prédictif pour le matériel. Comment suivre l'avancement global ?",
        "options": [
          "Uniquement avec le burndown.",
          "Ne pas suivre.",
          "Uniquement avec le Gantt.",
          "Avec un tableau de bord intégré qui combine les jalons prédictifs et les indicateurs agiles."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R9",
        "explanation": "Un projet hybride se suit avec un tableau de bord intégré."
      },
      {
        "prompt": "Une story est terminée mais ne crée pas de valeur pour les utilisateurs. Que faites-vous ?",
        "options": [
          "La supprimer sans analyse.",
          "Blâmer l'équipe.",
          "Analyser avec le PO pourquoi l'hypothèse de valeur n'est pas confirmée et ajuster le backlog.",
          "La garder."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R3",
        "explanation": "On vérifie l'hypothèse de valeur et on ajuste le backlog."
      },
      {
        "prompt": "Le fournisseur livre un produit qui ne respecte pas les spécifications. Que faites-vous ?",
        "options": [
          "Résilier le contrat immédiatement.",
          "L'accepter.",
          "Refuser le livrable selon le contrat, documenter les écarts et demander une correction.",
          "Le corriger vous-même."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R5",
        "explanation": "Un livrable non conforme se refuse selon le contrat, avec documentation et demande de correction."
      },
      {
        "prompt": "Le diagramme de Gantt montre qu'une activité critique est décalée de 5 jours. Que se passe-t-il pour la date de fin du projet, sans action ?",
        "options": [
          "Elle est décalée de 5 jours.",
          "Elle est avancée de 5 jours.",
          "On ne peut pas savoir.",
          "Elle ne change pas."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R8",
        "explanation": "Une activité critique n'a pas de marge : un retard de 5 jours décale la fin de 5 jours.",
        "chart": "4-135"
      },
      {
        "prompt": "Le projet a un objectif de qualité « zéro défaut critique ». Comment le mesurer ?",
        "options": [
          "Par l'avis du chef de projet.",
          "Par des métriques qualité définies (nombre et gravité des défauts) et suivies régulièrement.",
          "Par le nombre de réunions.",
          "À la fin uniquement."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R7",
        "explanation": "Un objectif qualité se mesure par des métriques définies et suivies."
      },
      {
        "prompt": "Un livrable a été accepté par le client. Qu'est-ce que cela confirme ?",
        "options": [
          "La validation du périmètre par le client.",
          "Le paiement immédiat.",
          "La fin du projet.",
          "La vérification de la qualité interne."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R2",
        "explanation": "L'acceptation par le client correspond à la validation du périmètre."
      },
      {
        "prompt": "Quelle est la différence entre « contrôler la qualité » et « valider le périmètre » ?",
        "options": [
          "Le contrôle qualité vérifie la conformité en interne ; la validation du périmètre est l'acceptation formelle par le client.",
          "Le contrôle qualité est fait par le client.",
          "La validation du périmètre est faite par l'équipe.",
          "Il n'y a pas de différence."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R2",
        "explanation": "Contrôle qualité : conformité vérifiée en interne. Validation du périmètre : acceptation formelle par le client."
      },
      {
        "prompt": "Vous devez choisir la durée des sprints pour une nouvelle équipe. Que conseillez-vous ?",
        "options": [
          "Changer de durée à chaque sprint.",
          "Faire des sprints de 3 mois.",
          "Choisir une durée fixe adaptée au contexte (souvent 2 semaines) et la garder pour créer un rythme.",
          "Ne pas fixer de durée."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R1",
        "explanation": "Une durée fixe crée un rythme prévisible."
      },
      {
        "prompt": "Le sponsor demande d'estimer le coût d'un projet avec un modèle de coût par mètre carré. Quelle technique est-ce ?",
        "options": [
          "Estimation à trois points.",
          "Estimation paramétrique.",
          "Estimation par analogie.",
          "Estimation ascendante."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R6",
        "explanation": "Un modèle avec un coût unitaire (par m²) correspond à l'estimation paramétrique."
      },
      {
        "prompt": "Pendant la clôture, un sous-traitant n'a pas encore été payé. Que faites-vous ?",
        "options": [
          "Vérifier que les livrables sont acceptés, régler les paiements prévus et clôturer formellement le contrat.",
          "Laisser la comptabilité gérer seule.",
          "Clôturer le projet quand même.",
          "Ne pas le payer."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R10",
        "explanation": "La clôture des contrats comprend l'acceptation, le paiement et la clôture formelle."
      },
      {
        "prompt": "Une demande de modification est approuvée, mais elle change aussi les risques. Que faites-vous ?",
        "options": [
          "Ignorer les risques.",
          "Annuler la modification.",
          "Mettre à jour le registre des risques avec les nouveaux risques et leurs réponses.",
          "Rien."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N5",
        "explanation": "Un changement approuvé peut créer de nouveaux risques : on met à jour le registre."
      },
      {
        "prompt": "Votre projet a été choisi pour un audit de conformité RGPD. Que préparez-vous en priorité ?",
        "options": [
          "Les CV de l'équipe.",
          "Rien.",
          "Le planning du projet.",
          "Le registre des traitements, les analyses d'impact et les preuves des mesures de protection."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N2",
        "explanation": "Un audit RGPD vérifie le registre des traitements, les AIPD et les mesures de protection."
      },
      {
        "prompt": "Un problème bloque deux équipes. Chacune pense que c'est à l'autre de le résoudre. Que faites-vous ?",
        "options": [
          "Attendre.",
          "Escalader au conseil d'administration.",
          "Choisir une équipe au hasard.",
          "Réunir les deux équipes, clarifier la responsabilité et attribuer un propriétaire au problème."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N4",
        "explanation": "On clarifie la responsabilité et on attribue un propriétaire au problème."
      },
      {
        "prompt": "Associez chaque réponse aux risques à un exemple.",
        "options": [
          "Souscrire une assurance.",
          "Changer de technologie pour supprimer le risque.",
          "Ajouter des tests pour réduire la probabilité.",
          "Prévoir une réserve et surveiller le risque."
        ],
        "items": [
          "Éviter",
          "Transférer",
          "Atténuer",
          "Accepter"
        ],
        "correct": [
          "B",
          "A",
          "C",
          "D"
        ],
        "code": "N5",
        "explanation": "Éviter : supprimer la cause. Transférer : assurance. Atténuer : réduire la probabilité. Accepter : réserve et surveillance."
      },
      {
        "prompt": "Le projet introduit un nouveau processus de facturation. Comment préparer les équipes concernées ?",
        "options": [
          "Laisser les managers s'en occuper seuls.",
          "Évaluer l'impact sur leurs tâches, former, communiquer tôt et prévoir un support.",
          "Ne rien faire.",
          "Envoyer un e-mail le jour du lancement."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "N7",
        "explanation": "On accompagne le changement : analyse d'impact, formation, communication et support."
      },
      {
        "prompt": "Une hausse importante du prix de l'énergie augmente le coût de production. Que faites-vous ?",
        "options": [
          "Arrêter la production.",
          "Ignorer.",
          "Évaluer l'impact, mettre à jour les prévisions de coût et informer le sponsor des options.",
          "Réduire les salaires."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N8",
        "explanation": "Un changement économique externe s'évalue et se communique au sponsor avec des options."
      },
      {
        "prompt": "La politique de l'organisation impose une revue de sécurité avant chaque mise en production. Le client presse pour livrer. Que faites-vous ?",
        "options": [
          "Respecter la revue, expliquer son importance au client et chercher comment l'accélérer.",
          "Faire une fausse revue.",
          "Retarder la livraison sans explication.",
          "Livrer sans revue."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N2",
        "explanation": "La politique de sécurité s'applique. On explique et on cherche à accélérer."
      },
      {
        "prompt": "Vous voulez améliorer les estimations de l'équipe. Que faites-vous ?",
        "options": [
          "Comparer régulièrement les estimations et les résultats réels, et ajuster la méthode.",
          "Rien.",
          "Doubler toutes les estimations.",
          "Estimer vous-même."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N6",
        "explanation": "Comparer les estimations aux résultats réels améliore la méthode."
      },
      {
        "prompt": "Le sponsor veut une gouvernance très légère, mais le projet est à haut risque. Que faites-vous ?",
        "options": [
          "Accepter sans discussion.",
          "Ignorer la gouvernance.",
          "Créer une gouvernance très lourde.",
          "Proposer une gouvernance adaptée au niveau de risque, avec les points de décision nécessaires."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N1",
        "explanation": "La gouvernance s'adapte au niveau de risque du projet."
      },
      {
        "prompt": "Vous constituez une nouvelle équipe. Quelle action est la plus utile au début ?",
        "options": [
          "Organiser un lancement pour clarifier les objectifs, les rôles et les règles de fonctionnement.",
          "Choisir un chef d'équipe sans consulter.",
          "Attendre que l'équipe se forme seule.",
          "Distribuer les tâches immédiatement."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P3",
        "explanation": "Un lancement clarifie les objectifs, les rôles et les règles dès le début."
      },
      {
        "prompt": "Un membre exprime son désaccord avec une décision déjà prise par l'équipe. Que faites-vous ?",
        "options": [
          "L'ignorer.",
          "Changer la décision seul.",
          "Lui dire que la décision est finale.",
          "Écouter ses arguments ; si de nouveaux éléments apparaissent, proposer à l'équipe de revoir la décision."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P2",
        "explanation": "On écoute le désaccord et on revoit la décision si de nouveaux éléments apparaissent. C ferme le dialogue. B contourne l'équipe."
      },
      {
        "prompt": "Le client est très satisfait mais ne participe plus aux revues. Que faites-vous ?",
        "options": [
          "Lui rappeler l'importance de sa participation pour la valeur du produit et adapter le format si nécessaire.",
          "Rien, il est satisfait.",
          "Inviter quelqu'un d'autre sans le prévenir.",
          "Arrêter les revues."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P6",
        "explanation": "La participation du client reste importante pour la valeur. On adapte le format."
      },
      {
        "prompt": "Une partie prenante influente envoie ses demandes directement aux développeurs. Que faites-vous ?",
        "options": [
          "Laisser faire.",
          "Lui expliquer le circuit des demandes (via le PO et le backlog) et protéger l'équipe des interruptions.",
          "Ignorer ses demandes.",
          "Interdire tout contact."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "P4",
        "explanation": "On explique le circuit des demandes et on protège l'équipe. D est excessif. C ignore la partie prenante."
      },
      {
        "prompt": "L'équipe n'arrive pas à se mettre d'accord sur la définition de « terminé ». Que faites-vous ?",
        "options": [
          "Ne pas en avoir.",
          "La définir vous-même.",
          "Faciliter un atelier pour construire une définition commune, en tenant compte des exigences qualité de l'organisation.",
          "Copier celle d'une autre équipe sans discussion."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "P1",
        "explanation": "Une définition de « terminé » construite ensemble crée une compréhension commune."
      },
      {
        "prompt": "Avant de quitter le projet, vous devez passer la main à un nouveau chef de projet. Que faites-vous ?",
        "options": [
          "Organiser une passation complète : état du projet, risques, parties prenantes, décisions en cours et présentations.",
          "Partir sans rien faire.",
          "Lui dire d'appeler en cas de besoin.",
          "Lui envoyer les fichiers."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P7",
        "explanation": "Une passation complète transfère les connaissances au nouveau chef de projet."
      },
      {
        "prompt": "Un conflit oppose le service juridique et l'équipe technique sur une clause du contrat. Que faites-vous ?",
        "options": [
          "Laisser le juridique décider seul.",
          "Ignorer.",
          "Donner raison à l'équipe technique.",
          "Les réunir pour clarifier les risques et les contraintes de chacun et trouver une solution acceptable."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "P2",
        "explanation": "On réunit les parties pour comprendre les contraintes et trouver une solution."
      },
      {
        "prompt": "Quels éléments rendent une communication avec les parties prenantes efficace ?",
        "options": [
          "Communiquer seulement par e-mail.",
          "Éviter les mauvaises nouvelles.",
          "Utiliser le même rapport détaillé pour tout le monde.",
          "Vérifier que le message a été compris (retour).",
          "Adapter le message au public."
        ],
        "items": [],
        "correct": [
          "D",
          "E"
        ],
        "code": "P8",
        "explanation": "Adapter le message et vérifier la compréhension rendent la communication efficace."
      },
      {
        "prompt": "Un membre de l'équipe ne connaît pas les objectifs du sprint. Que faites-vous ?",
        "options": [
          "Rendre l'objectif du sprint visible et le rappeler lors des daily meetings.",
          "Le lui reprocher.",
          "Supprimer l'objectif.",
          "Ignorer."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "P1",
        "explanation": "L'objectif du sprint doit être visible et partagé par tous."
      },
      {
        "prompt": "Le projet doit lancer un appel d'offres européen. Que faites-vous ?",
        "options": [
          "Choisir un fournisseur connu.",
          "Faire un appel d'offres privé.",
          "Suivre les règles des marchés publics (publicité, délais, critères) avec le service achats.",
          "Ignorer les règles."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R5",
        "explanation": "Un marché public suit des règles strictes : publicité, délais et critères."
      },
      {
        "prompt": "Le projet est en avance et sous le budget. Que faites-vous ?",
        "options": [
          "Réduire l'équipe sans analyse.",
          "Vérifier que les données sont exactes, informer les parties prenantes et continuer à suivre la performance.",
          "Ne rien dire.",
          "Ajouter des fonctionnalités sans accord."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R9",
        "explanation": "On vérifie les données et on communique l'état de façon transparente. D est du « gold plating »."
      },
      {
        "prompt": "L'analyse de Monte-Carlo indique 40 % de probabilité de finir avant la date prévue. Que conclure ?",
        "options": [
          "Le projet finira à temps.",
          "La date prévue est risquée : il faut revoir le plan, les réserves ou discuter de la date avec le sponsor.",
          "L'analyse est fausse.",
          "Il faut ignorer l'analyse."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R8",
        "explanation": "40 % de probabilité, c'est un risque élevé. On revoit le plan ou la date avec le sponsor.",
        "chart": "4-162"
      },
      {
        "prompt": "Le PO veut maximiser la valeur. Quelle technique de priorisation utilise le coût du retard (cost of delay) ?",
        "options": [
          "Ishikawa.",
          "WSJF (Weighted Shortest Job First).",
          "RACI.",
          "PERT."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R3",
        "explanation": "WSJF priorise selon le coût du retard divisé par la taille du travail."
      },
      {
        "prompt": "Une story est trop vague pour être estimée. Que faites-vous ?",
        "options": [
          "L'estimer au hasard.",
          "La clarifier avec le PO pendant le refinement, éventuellement avec un spike.",
          "La supprimer.",
          "La mettre dans le sprint."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R2",
        "explanation": "Une story vague se clarifie en refinement, éventuellement avec un spike."
      },
      {
        "prompt": "Le planning est trop optimiste : l'équipe ne respecte jamais les dates. Que faites-vous ?",
        "options": [
          "Ajouter des heures supplémentaires.",
          "Revoir les estimations avec l'équipe, à partir des données réelles, et mettre à jour le planning.",
          "Ignorer.",
          "Mettre la pression."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R8",
        "explanation": "On réestime à partir des données réelles et on met à jour le planning."
      },
      {
        "prompt": "Un audit qualité révèle que les procédures ne sont pas suivies. Que faites-vous ?",
        "options": [
          "Changer d'auditeur.",
          "Sanctionner l'équipe.",
          "Analyser les causes avec l'équipe, définir un plan d'action et suivre sa mise en œuvre.",
          "Ignorer."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R7",
        "explanation": "Un écart d'audit demande une analyse des causes, un plan d'action et un suivi."
      },
      {
        "prompt": "Vous devez estimer la durée d'une activité avec incertitude. Les estimations sont O = 3, M = 5, P = 13 jours. Quel est l'écart type (PERT) ?",
        "options": [
          "1,67 jour",
          "10 jours",
          "2,5 jours",
          "6 jours"
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R8",
        "explanation": "Écart type = (P − O) / 6 = (13 − 3) / 6 = 1,67 jour."
      },
      {
        "prompt": "Une ressource matérielle est partagée entre plusieurs équipes. Comment éviter les conflits ?",
        "options": [
          "Interdire son utilisation.",
          "Laisser le premier arrivé la prendre.",
          "En acheter une pour chaque équipe sans analyse.",
          "Planifier son utilisation dans un calendrier des ressources partagé."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R4",
        "explanation": "Un calendrier des ressources partagé évite les conflits d'utilisation."
      },
      {
        "prompt": "Associez chaque document à son rôle.",
        "options": [
          "Autoriser le projet et donner l'autorité au chef de projet.",
          "Décrire comment le projet sera exécuté, suivi et clôturé.",
          "Suivre les demandes de modification et leurs décisions.",
          "Lister les hypothèses et les contraintes à vérifier."
        ],
        "items": [
          "Charte du projet",
          "Plan de management du projet",
          "Registre des hypothèses",
          "Journal des changements"
        ],
        "correct": [
          "A",
          "B",
          "D",
          "C"
        ],
        "code": "R1",
        "explanation": "Charte : autorisation. Plan : comment exécuter et suivre. Hypothèses : à vérifier. Journal des changements : demandes et décisions."
      },
      {
        "prompt": "Le contrat est à coût majoré d'une prime d'incitation (CPIF). Le fournisseur termine sous le coût cible. Que se passe-t-il généralement ?",
        "options": [
          "Les économies sont partagées entre l'acheteur et le fournisseur selon la formule du contrat.",
          "Le fournisseur ne reçoit aucune prime.",
          "Le contrat est annulé.",
          "L'acheteur paie le coût cible complet."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "R5",
        "explanation": "Dans un CPIF, les économies sous le coût cible sont partagées selon la formule du contrat."
      },
      {
        "prompt": "Pour un projet à forte incertitude technique, quel cycle de vie est le plus adapté ?",
        "options": [
          "Aucun.",
          "Itératif ou agile, avec des boucles d'apprentissage rapides.",
          "Prédictif.",
          "Un seul grand livrable à la fin."
        ],
        "items": [],
        "correct": [
          "B"
        ],
        "code": "R1",
        "explanation": "Une forte incertitude demande un cycle de vie itératif ou agile."
      },
      {
        "prompt": "À la clôture, l'équipe veut partir rapidement sans faire de rétrospective finale. Que faites-vous ?",
        "options": [
          "Accepter.",
          "Faire la rétrospective seul.",
          "Organiser une rétrospective courte pour capturer les leçons apprises essentielles.",
          "Annuler la clôture."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "R10",
        "explanation": "Une rétrospective courte capture les leçons essentielles avant la clôture."
      },
      {
        "prompt": "Une demande de modification arrive. Quelle est la première étape ?",
        "options": [
          "L'enregistrer et analyser son impact.",
          "La mettre en œuvre.",
          "La refuser.",
          "L'approuver."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N3",
        "explanation": "Une demande de modification s'enregistre et s'analyse d'abord."
      },
      {
        "prompt": "La gouvernance demande de suivre des indicateurs ESG (environnementaux, sociaux et de gouvernance). Que faites-vous ?",
        "options": [
          "Les intégrer aux objectifs et au reporting du projet.",
          "Les ignorer.",
          "Les laisser à la communication.",
          "Les mesurer à la fin."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N1",
        "explanation": "Les indicateurs ESG demandés par la gouvernance s'intègrent aux objectifs et au reporting."
      },
      {
        "prompt": "Un risque a été accepté passivement. Il se produit. Que faites-vous ?",
        "options": [
          "Gérer les conséquences (solution de contournement) et mettre à jour le registre.",
          "Le transférer.",
          "Blâmer l'équipe.",
          "Rien, il était accepté."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N5",
        "explanation": "Un risque accepté passivement qui se produit demande une solution de contournement, puis la mise à jour du registre."
      },
      {
        "prompt": "La direction impose un outil de gestion de projet commun. Votre équipe préfère son ancien outil. Que faites-vous ?",
        "options": [
          "Garder l'ancien outil.",
          "Laisser chacun choisir.",
          "Expliquer la raison du changement, former l'équipe et faire remonter ses besoins.",
          "Utiliser les deux."
        ],
        "items": [],
        "correct": [
          "C"
        ],
        "code": "N7",
        "explanation": "On explique le changement, on forme et on fait remonter les besoins."
      },
      {
        "prompt": "Une catastrophe naturelle bloque l'usine d'un fournisseur. Que faites-vous ?",
        "options": [
          "Arrêter le projet.",
          "Ignorer.",
          "Attendre.",
          "Activer le plan de continuité ou les fournisseurs alternatifs prévus, et évaluer l'impact."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "N8",
        "explanation": "Un événement externe active le plan de continuité ou les fournisseurs alternatifs."
      },
      {
        "prompt": "Vous constatez que les actions des rétrospectives ne sont jamais mises en œuvre. Que faites-vous ?",
        "options": [
          "Limiter le nombre d'actions, leur attribuer un responsable et les suivre au sprint suivant.",
          "Faire les actions vous-même.",
          "Supprimer les rétrospectives.",
          "Ignorer."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N6",
        "explanation": "Peu d'actions, un responsable et un suivi rendent l'amélioration continue réelle."
      },
      {
        "prompt": "Un problème juridique avec un client bloque une livraison. Que faites-vous ?",
        "options": [
          "Impliquer le service juridique, documenter le problème et informer le sponsor.",
          "Résoudre le problème seul.",
          "Ignorer.",
          "Livrer quand même."
        ],
        "items": [],
        "correct": [
          "A"
        ],
        "code": "N4",
        "explanation": "Un problème juridique s'escalade aux experts et au sponsor."
      },
      {
        "prompt": "Le projet arrive à terme. Les bénéfices ne seront visibles que dans 12 mois. Que faites-vous ?",
        "options": [
          "Garder le projet ouvert 12 mois.",
          "Rien, le projet est fini.",
          "Supposer que les bénéfices viendront.",
          "Transférer le suivi des bénéfices à leur propriétaire désigné, avec les indicateurs et les dates de mesure."
        ],
        "items": [],
        "correct": [
          "D"
        ],
        "code": "R10",
        "explanation": "Les bénéfices tardifs se transfèrent à un propriétaire désigné, avec des indicateurs."
      }
    ]
  ]
};

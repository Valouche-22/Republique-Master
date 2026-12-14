import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  X,
  Check,
  ArrowRight,
  RotateCcw,
  Sparkles,
  BookOpen,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Send,
  Loader2,
  HelpCircle,
  PenTool,
  Timer,
  RefreshCw,
  Key,
  Wifi,
  Share2,
  Download,
  Copy,
  ShieldCheck,
  Smartphone,
  Map,
  GraduationCap,
  Trash2,
  LayoutGrid,
  Play,
  Pause,
  Music,
  Repeat
} from 'lucide-react';

// ============================================================================
// 1. RÉFÉRENTIEL RIGOREUX DES 10 NATURES (TERMINOLOGIE MODERNE)
// ============================================================================

// ============================================================================
// LexiMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================

// ============================================================================
// ArtiMaître — Données arts (arts plastiques, histoire des arts, musique)
// Mêmes schémas que GrammaMaître/LexiMaître. Parcours courts (~20 min),
// essentiels pour l'évaluation du 15 décembre 2026 (Hida /10, AP /15, Musique /15).
// Contenu fidèle aux cours ISFEC Bretagne et aux Digipads d'arts plastiques.
// ============================================================================
// ArtiMaître — Données arts (arts plastiques, histoire des arts, musique)
// Mêmes schémas que GrammaMaître/LexiMaître. Parcours courts (~20 min),
// essentiels pour l'évaluation du 15 décembre 2026 (Hida /10, AP /15, Musique /15).
// Contenu fidèle aux cours ISFEC Bretagne et aux Digipads d'arts plastiques.
// ============================================================================
// ArtiMaître — Données arts (arts plastiques, histoire des arts, musique)
// Mêmes schémas que GrammaMaître/LexiMaître. Parcours courts (~20 min),
// essentiels pour l'évaluation du 15 décembre 2026 (Hida /10, AP /15, Musique /15).
// Contenu fidèle aux cours ISFEC Bretagne et aux Digipads d'arts plastiques.
// ============================================================================
// ArtiMaître — Données arts (arts plastiques, histoire des arts, musique)
// Mêmes schémas que GrammaMaître/LexiMaître. Parcours courts (~20 min),
// essentiels pour l'évaluation du 15 décembre 2026 (Hida /10, AP /15, Musique /15).
// Contenu fidèle aux cours ISFEC Bretagne et aux Digipads d'arts plastiques.
// ============================================================================
// ArtiMaître — Données arts (arts plastiques, histoire des arts, musique)
// Mêmes schémas que GrammaMaître/LexiMaître. Parcours courts (~20 min),
// essentiels pour l'évaluation du 15 décembre 2026 (Hida /10, AP /15, Musique /15).
// Contenu fidèle aux cours ISFEC Bretagne et aux Digipads d'arts plastiques.
// ============================================================================
// Républimètre — Données Bloc 3 (différenciation, laïcité, valeurs)
// Mêmes schémas que GrammaMaître/LexiMaître/Républimètre. Parcours longs,
// cartes courtes, pour l'évaluation du mardi 15 décembre 2026.
// Contenu fidèle aux cours ISFEC Bretagne : différenciation (tout le semestre),
// laïcité, symboles, démocratie, indivisible et sociale, République à l'École,
// point d'actualité du 23 novembre 2026. Pas d'histoire de l'éducation.
// ============================================================================
// Républimètre — Données Bloc 3 (différenciation, laïcité, valeurs)
// Mêmes schémas que GrammaMaître/LexiMaître/ArtsMaître. Parcours longs,
// cartes courtes, pour l'évaluation du mardi 15 décembre 2026.
// Contenu fidèle aux cours ISFEC Bretagne : différenciation (tout le semestre),
// laïcité, symboles, démocratie, indivisible et sociale, République à l'École,
// point d'actualité du 23 novembre 2026. Pas d'histoire de l'éducation.
// ============================================================================
// Républimètre — Données Bloc 3 (différenciation, laïcité, valeurs)
// Mêmes schémas que GrammaMaître/LexiMaître/ArtsMaître. Parcours longs,
// cartes courtes, pour l'évaluation du mardi 15 décembre 2026.
// Contenu fidèle aux cours ISFEC Bretagne : différenciation (tout le semestre),
// laïcité, symboles, démocratie, indivisible et sociale, République à l'École,
// point d'actualité du 23 novembre 2026. Pas d'histoire de l'éducation.
// ============================================================================
// Républimètre — Données Bloc 3 (différenciation, laïcité, valeurs)
// Mêmes schémas que GrammaMaître/LexiMaître/ArtsMaître. Parcours longs,
// cartes courtes, pour l'évaluation du mardi 15 décembre 2026.
// Contenu fidèle aux cours ISFEC Bretagne : différenciation (tout le semestre),
// laïcité, symboles, démocratie, indivisible et sociale, République à l'École,
// point d'actualité du 23 novembre 2026. Pas d'histoire de l'éducation.
// ============================================================================

const NATURES_SHEETS = [
  {
    "id": "diff_definition",
    "name": "Définir la différenciation",
    "shortName": "Définition",
    "category": "variable",
    "summary": "Différencier, c'est rompre avec l'indifférence aux différences (Perrenoud) : des moyens variés pour des objectifs communs.",
    "pitfalls": "Différencier n'est pas baisser l'objectif pour certains : les objectifs restent communs, ce sont les chemins qui varient.",
    "cours": "Définition. Différencier, c'est, selon Philippe Perrenoud, sociologue et pédagogue, « rompre avec l'indifférence aux différences ». Les élèves d'une classe ne sont pas identiques, et faire comme s'ils l'étaient n'est pas neutre. La différenciation est une organisation du travail scolaire qui refuse le dogme de la leçon collective identique pour tous : même consigne, même support, même rythme imposés à chacun au même moment. Elle met en œuvre des moyens et des procédures d'enseignement pour permettre à des élèves aux capacités, aux rythmes et aux modes d'apprentissage différents d'atteindre des objectifs communs.\n\nObjectifs communs, chemins différents. Le point décisif tient dans les derniers mots : les objectifs restent communs. Différencier ne consiste donc pas à baisser l'exigence pour certains ni à leur réserver un programme au rabais. Ce sont les chemins qui varient, pas la destination. Un élève peut manipuler des objets pour compter quand un autre passe déjà par un schéma, ou lire un texte plus court quand un autre lit un texte plus long : tous travaillent la même notion et visent la même compétence. C'est ce qui distingue la différenciation d'un tri en groupes de niveau figés.\n\nUne pratique qui se prépare. La différenciation ne s'improvise pas quand on constate un échec. Elle se prépare en amont, quand l'enseignant choisit contenu, support, outils, organisation du travail et étayage, à partir de ce qu'il a observé : qui bloque sur quoi, qui va vite, qui a besoin de repères visuels, qui fatigue vite. Sans cette observation, les adaptations sont arbitraires ; avec elle, elles répondent à des besoins réels et peuvent se justifier.\n\nÀ retenir. Il faut redire la définition de Perrenoud, le refus de la leçon identique pour tous et l'idée centrale : des moyens variés pour des objectifs communs. Objectif commun, chemins différents. Toute différenciation qui abandonne l'objectif commun cesse d'être de la différenciation.",
    "items": [
      {
        "title": "La formule de Perrenoud",
        "desc": "« Différencier, c'est rompre avec l'indifférence aux différences »",
        "words": "Philippe Perrenoud, sociologue et pédagogue",
        "example": "À citer telle quelle dans une copie"
      },
      {
        "title": "Refus de la leçon identique",
        "desc": "Refus du dogme de la leçon collective identique pour tous",
        "words": "organisation du travail scolaire",
        "example": "Même consigne, même support, même rythme pour tous : ce n'est pas différencier"
      },
      {
        "title": "Objectifs communs",
        "desc": "Des élèves aux capacités, rythmes et modes d'apprentissage différents atteignent des objectifs communs",
        "words": "capacités, rythmes, modes d'apprentissage",
        "example": "Objectif commun, chemins différents"
      },
      {
        "title": "Moyens et procédures",
        "desc": "Un ensemble de moyens et de procédures d'enseignement mis en œuvre",
        "words": "contenu, support, outils, organisation, étayage",
        "example": "La différenciation se prépare, elle ne s'improvise pas"
      }
    ]
  },
  {
    "id": "diff_leviers",
    "name": "Les leviers de la différenciation",
    "shortName": "Leviers",
    "category": "variable",
    "summary": "Contenu, support, organisation de la classe, outils, passation de consigne, étayage, évaluations et productions.",
    "pitfalls": "Un seul levier ne suffit pas toujours : combiner, par exemple, support allégé et étayage oral.",
    "cours": "Les leviers. Différencier ne signifie pas inventer une activité par élève, ce qui serait intenable, mais agir sur un nombre limité de leviers, combinés selon les besoins observés. Le premier est le contenu : réduire la quantité d'items ou la complexité d'une tâche, sans renoncer à la notion visée. Moins d'exercices, mais la même notion, vaut mieux qu'un exercice entier inaccessible. Le deuxième est le support : une feuille allégée, plus aérée ou déjà partiellement remplie peut rendre une tâche accessible.\n\nOutils, organisation, consigne. Le troisième levier regroupe les outils : référentiels, pictogrammes, matériel de manipulation, table de multiplication, début de phrase à compléter. Ils ne donnent pas la réponse ; ils permettent de travailler seul là où l'on serait sinon bloqué. Le quatrième est l'organisation de la classe : modalité de travail, seul, en binôme ou en groupe, et rythme, par exemple un temps supplémentaire ou une tâche découpée en étapes. Le cinquième est la passation de consigne, orale, écrite, illustrée ou donnée une par une. S'y ajoutent l'étayage, aide de l'enseignant pendant l'activité, et les évaluations et productions attendues, adaptables dans leur forme.\n\nCombiner plutôt qu'isoler. Un seul levier ne suffit pas toujours : en petite section, on associe pictogrammes et rituels rassurants ; pour un élève fragile en lecture, un support allégé gagne à être accompagné d'un étayage oral. Chaque choix doit se justifier : on adapte le support parce que l'élève se perd sur la feuille, on découpe la consigne parce qu'il est surchargé, on autorise un outil parce qu'un automatisme manquant l'empêche d'accéder à la notion.\n\nÀ retenir. Il faut énumérer les leviers en les reliant à un besoin : contenu, support, outils, organisation et rythme, passation de consigne, étayage, évaluations et productions. On les combine parce qu'un blocage a rarement une seule cause : une réponse ajustée vaut mieux qu'une aide générique.",
    "items": [
      {
        "title": "Différencier le contenu",
        "desc": "Adapter ce qui est travaillé, sans renoncer à l'objectif commun",
        "words": "contenu, quantité, complexité",
        "example": "Moins d'items mais même notion"
      },
      {
        "title": "Le support et les outils",
        "desc": "Feuille, texte, matériel, référentiels, pictogrammes",
        "words": "support, outils, référentiel",
        "example": "Pictogrammes et rituels pour un élève de petite section"
      },
      {
        "title": "L'organisation de la classe",
        "desc": "Modalité de travail (seul, binôme, groupe) et rythme",
        "words": "modalité, rythme, regroupement",
        "example": "Temps supplémentaire ou tâche découpée"
      },
      {
        "title": "Consigne, étayage, évaluation",
        "desc": "Passation de consigne, aide de l'enseignant, productions et évaluations adaptées",
        "words": "consigne reformulée, étayage, production",
        "example": "Consigne donnée une par une pour ne pas surcharger"
      }
    ]
  },
  {
    "id": "diff_consigne",
    "name": "La consigne, point de blocage",
    "shortName": "Consigne",
    "category": "variable",
    "summary": "Beaucoup d'échecs viennent de la consigne : double consigne, vocabulaire, surcharge cognitive.",
    "pitfalls": "Un élève qui ne démarre pas n'a pas forcément un problème de notion : vérifier d'abord la compréhension de la consigne.",
    "cours": "Un blocage souvent invisible. Beaucoup d'échecs ne viennent pas de la notion travaillée, mais de la consigne. Un élève qui ne démarre pas, fait autre chose ou s'arrête en cours de route n'a pas forcément un problème de compréhension de la leçon : il peut ne pas avoir compris ce qu'on attendait de lui. Premier réflexe donc : vérifier la compréhension de la consigne avant de conclure à une difficulté sur la notion. C'est analyser la situation au lieu d'étiqueter l'élève.\n\nDouble consigne et surcharge. La difficulté la plus fréquente est la double consigne, deux actions enchaînées : souligner puis encadrer, découper puis raconter. Retenir deux actions, leur ordre et leur code peut bloquer un élève qui saurait faire chacune séparément. Au cœur de l'apprentissage de la lecture, décoder des graphèmes demande déjà un effort cognitif intense, mobilisation mentale qui s'épuise vite, avec une attention d'environ quinze minutes. Une consigne écrite double surcharge alors l'élève : décoder, comprendre et produire en même temps dépasse ce qu'il peut traiter. Donner les consignes une par une est une différenciation simple et efficace.\n\nFaire reformuler, différencier la passation. Une consigne comprise est une consigne que l'élève peut redire. Faire reformuler, demander « qui peut redire ce qu'il faut faire ? », montrer un exemple permet de vérifier la compréhension et de la construire pour ceux qui n'avaient pas saisi. La passation peut être différenciée : orale, écrite, illustrée par des pictogrammes pour les élèves fragiles en lecture ou les plus jeunes, découpée en étapes pour ceux qui se perdent dans un énoncé long. Le vocabulaire compte aussi : un mot inconnu peut tout bloquer.\n\nÀ retenir. Devant un échec, interroger d'abord la consigne : double, vocabulaire inconnu, effort cognitif trop élevé ? Reformuler, illustrer et découper, c'est déjà différencier, et souvent ce qui débloque l'entrée dans la tâche.",
    "items": [
      {
        "title": "Double consigne",
        "desc": "Deux actions à enchaîner : souligner puis encadrer, découper puis raconter",
        "words": "consigne double, surcharge",
        "example": "Donner les consignes une par une"
      },
      {
        "title": "Reformulation",
        "desc": "Faire reformuler par un élève, montrer un exemple",
        "words": "reformuler, exemple, modèle",
        "example": "« Qui peut redire ce qu'il faut faire ? »"
      },
      {
        "title": "Effort cognitif",
        "desc": "Intensité de la mobilisation mentale : décoder + comprendre + produire peut épuiser",
        "words": "effort cognitif, attention limitée",
        "example": "CP : décoder des graphèmes épuise vite, attention d'environ 15 minutes"
      },
      {
        "title": "Passation différenciée",
        "desc": "Consigne orale, écrite, illustrée, découpée en étapes",
        "words": "pictogrammes, étapes, oral",
        "example": "Consigne illustrée pour les élèves fragiles en lecture"
      }
    ]
  },
  {
    "id": "diff_profils",
    "name": "Connaître les profils d'élèves",
    "shortName": "Profils",
    "category": "variable",
    "summary": "Attention, abstraction, langage d'évocation, métacognition, automatisation : les élèves n'apprennent pas au même rythme.",
    "pitfalls": "Ne pas confondre lenteur et incapacité : un élève peut comprendre le sens mais être bloqué par un automatisme manquant.",
    "cours": "Des rythmes différents. Différencier suppose de connaître les profils des élèves, la manière dont chacun apprend à un moment de sa scolarité. Premier repère, l'attention, dont la durée varie selon l'âge et l'élève : cinq à dix minutes chez les plus jeunes, très dépendants de l'adulte, environ quinze à vingt minutes chez l'élève qui commence à automatiser la lecture de mots simples, puis vingt-cinq à trente minutes plus tard. Découper une tâche en temps courts répond à une limite réelle de concentration, ce n'est pas un confort.\n\nManipuler, puis abstraire. Deuxième repère, le rapport au concret. Manipuler, c'est agir sur des objets ou du matériel pour comprendre des notions abstraites : cubes et jetons pour les groupements par dix, objets pour compter. L'abstraction est le processus inverse et complémentaire : s'éloigner du concret pour extraire et généraliser les propriétés essentielles d'une situation, jusqu'à résoudre des problèmes complexes sans dessin ni matériel, ou transposer des concepts abstraits en schémas. Tous ne franchissent pas ce passage au même moment ; priver trop tôt un élève de la manipulation, c'est souvent le priver de l'accès à la notion.\n\nLangage d'évocation, métacognition, automatisation. Le langage d'évocation permet de parler de ce qui n'est pas présent : raconter un événement passé de manière structurée sans support d'image, par exemple une histoire après avoir rangé les images. La métacognition est la capacité à réfléchir sur ses processus mentaux, expliquer sa démarche, planifier et ajuster ses stratégies : penser à sa façon de penser pour mieux apprendre. Automatiser, c'est répéter un savoir jusqu'au réflexe fluide, tables de multiplication ou lecture de mots simples, ce qui libère l'attention pour des tâches plus complexes.\n\nÀ retenir. Ne pas confondre lenteur et incapacité : on peut comprendre le sens d'une notion mais être bloqué par un automatisme manquant, une attention courte ou un langage d'évocation fragile. Connaître ces profils permet de cibler l'aide au bon endroit.",
    "items": [
      {
        "title": "Attention",
        "desc": "Durée de concentration très variable selon l'âge et l'élève",
        "words": "5 à 10 minutes chez les plus jeunes, 25 à 30 minutes plus tard",
        "example": "Découper la tâche en temps courts"
      },
      {
        "title": "Manipulation et abstraction",
        "desc": "Manipuler des objets pour comprendre, puis s'éloigner du concret",
        "words": "manipuler, abstraction, schémas",
        "example": "Objets pour compter, cubes et jetons pour les groupements par 10"
      },
      {
        "title": "Langage d'évocation",
        "desc": "Parler de ce qui n'est pas présent : raconter un événement passé sans support",
        "words": "raconter, évoquer, structurer",
        "example": "Raconter l'histoire après avoir rangé les images"
      },
      {
        "title": "Métacognition et automatisation",
        "desc": "Réfléchir sur sa façon d'apprendre ; répéter jusqu'au réflexe fluide",
        "words": "métacognition, automatiser, planifier",
        "example": "Expliquer sa démarche de résolution, tables de multiplication automatisées"
      }
    ]
  },
  {
    "id": "diff_situations_maternelle",
    "name": "Situations en maternelle",
    "shortName": "Maternelle",
    "category": "invariable",
    "summary": "Petite et grande section : outil, autonomie fragile, langue, organisation spatiale.",
    "pitfalls": "En maternelle, la tenue de l'outil et l'autonomie sur table sont des apprentissages, pas des évidences.",
    "cours": "Petite section : des apprentissages qui ne vont pas de soi. Première situation : petite section, classe à double niveau de vingt-deux élèves, fin de premier trimestre. Il faut tracer des traits verticaux, la pluie, des nuages aux fleurs sur une feuille A3, avec un feutre vert à pointe moyenne. La tenue de l'outil commence seulement à être travaillée, l'autonomie sur table reste fragile pour un tiers de la classe, malgré une ATSEM présente. Tenue du feutre et installation sur la feuille sont des apprentissages en cours, pas des évidences. Différencier peut porter sur l'outil, le support, par exemple une feuille avec repères, ou l'étayage de l'adulte, plus présent auprès de ceux qui n'entrent pas seuls dans l'activité. Pictogrammes et rituels rassurants aident ces élèves très dépendants de l'adulte, à l'attention de cinq à dix minutes, qui apprennent par manipulation sensorielle, jeu et répétition.\n\nGrande section : chronologie et langage. Deuxième situation : grande section, école urbaine en réseau d'éducation prioritaire, vingt-six élèves. Découper les images des Trois Petits Cochons, les coller dans l'ordre chronologique, puis raconter l'histoire. La maîtrise du français est très hétérogène, plusieurs élèves bénéficient d'un accompagnement en langage. Ciseaux et colle sont maîtrisés par la majorité, mais l'organisation spatiale sur la feuille reste compliquée pour certains, et la consigne est triple. On peut donner les images déjà découpées à ceux pour qui découper prendrait toute l'énergie, une feuille avec cases ou repères à ceux qui se perdent dans la page, et étayer le récit des élèves fragiles en langage, par exemple avec un début de phrase fourni, sans renoncer à l'objectif commun : ordonner et raconter.\n\nÀ retenir. En maternelle, outil, autonomie, organisation spatiale et langage sont des objets d'apprentissage, pas des prérequis. Adapter outil, support, repères et étayage oral permet à chaque enfant d'accéder à la même activité sans être bloqué par ce qui l'entoure.",
    "items": [
      {
        "title": "Petite section, graphisme",
        "desc": "Tracer des traits verticaux, la pluie, des nuages aux fleurs, feuille A3",
        "words": "feutre à pointe moyenne, double niveau, ATSEM",
        "example": "Différencier l'outil, le support, l'étayage de l'adulte"
      },
      {
        "title": "Grande section, récit",
        "desc": "Découper, coller dans l'ordre chronologique, raconter les Trois Petits Cochons",
        "words": "chronologie, langage, REP",
        "example": "Images déjà découpées pour certains, aide au récit pour d'autres"
      },
      {
        "title": "Hétérogénéité de langue",
        "desc": "Forte hétérogénéité dans la maîtrise du français, accompagnement en langage",
        "words": "langage, vocabulaire, étayage oral",
        "example": "Raconter avec un début de phrase fourni"
      },
      {
        "title": "Organisation spatiale",
        "desc": "Se repérer sur la feuille reste compliqué pour certains",
        "words": "repères, cadre, modèle",
        "example": "Feuille avec repères ou cases pour coller"
      }
    ]
  },
  {
    "id": "diff_situations_elementaire",
    "name": "Situations en élémentaire",
    "shortName": "Élémentaire",
    "category": "invariable",
    "summary": "CP lecture, CE2 grammaire, CM1 géographie, CM2 division : des blocages différents, des leviers différents.",
    "pitfalls": "Le même élève peut être en réussite dans un domaine et bloqué dans un autre : différencier par situation, pas par étiquette.",
    "cours": "Quatre situations, quatre blocages. En élémentaire, le levier utile dépend du blocage analysé. Au CP, début de troisième trimestre, l'écart en lecture s'est creusé depuis janvier : un groupe lit de petits romans en autonomie, un petit groupe peine à combiner les graphèmes complexes eau, au ou en, dans des phrases à lire à voix haute puis à relier à une illustration. Proposer des textes de longueur et de difficulté variées, en gardant le même objectif de compréhension pour tous.\n\nCE2 et CM1 : la forme de la tâche. Au CE2, entourer les sujets en bleu, souligner les verbes conjugués en vert, indiquer le temps de chaque verbe, dans un texte suivi. Les notions ont été travaillées au CE1, mais l'analyse en texte suivi, non plus sur phrases isolées, pose problème, notamment aux élèves avec troubles de l'attention ou dyslexiques ; la consigne est en outre triple. Texte plus court, retour d'abord aux phrases isolées, appui sur le code couleur sont des réponses possibles. Au CM1, en géographie, placer océans et grandes métropoles de la France sur les points noirs d'une carte muette, première évaluation bilan de l'année. Le repérage bloque les élèves manquant de représentation spatiale ou en difficulté de lecture : carte avec quelques repères déjà placés ou liste de noms fournie permet le même repérage sans exiger mémoire et lecture parfaites.\n\nCM2 : un automatisme bloque la notion. Poser et effectuer 1 464 divisé par 8, technique opératoire abordée la semaine précédente. Le sens de la division est globalement compris, mais les écarts d'assimilation des tables, notamment 6, 7 et 8, bloquent l'algorithme. Table à disposition ou nombres plus simples pour s'entraîner permettent de travailler la technique sans être arrêté par l'automatisme manquant.\n\nÀ retenir. On peut réussir dans un domaine et être bloqué dans un autre : différencier par situation, pas par étiquette. Nommer le blocage, justifier le levier, montrer que l'objectif reste commun.",
    "items": [
      {
        "title": "CP, lecture",
        "desc": "Graphèmes complexes eau, au, en ; écart creusé depuis janvier",
        "words": "phonie-graphie, lecture à voix haute",
        "example": "Textes de longueur et de difficulté variées, même objectif de compréhension"
      },
      {
        "title": "CE2, grammaire",
        "desc": "Sujets et verbes en texte suivi, plus dur que sur phrases isolées",
        "words": "troubles de l'attention, dyslexie",
        "example": "Texte plus court, phrases isolées d'abord, code couleur"
      },
      {
        "title": "CM1, géographie",
        "desc": "Carte muette : océans et grandes métropoles, repérage spatial",
        "words": "carte muette, repères, lecture",
        "example": "Carte avec quelques repères déjà placés, liste de noms fournie"
      },
      {
        "title": "CM2, division",
        "desc": "1 464 ÷ 8 : le sens est compris, les tables de 6, 7, 8 bloquent l'algorithme",
        "words": "technique opératoire, tables",
        "example": "Table de multiplication à disposition, nombres plus simples pour s'entraîner"
      }
    ]
  },
  {
    "id": "diff_geometrie",
    "name": "La situation support : géométrie CM1",
    "shortName": "Situation CM1",
    "category": "invariable",
    "summary": "CM1, 24 élèves, construire un losange de 5 cm de côté, diagonales 6 et 8 cm, puis écrire les étapes de vérification.",
    "pitfalls": "Des résultats différents ne prouvent pas qu'il y a eu différenciation : la consigne était identique pour tous.",
    "cours": "La situation support. CM1, vingt-quatre élèves, école de quartier urbain mixte, classe hétérogène au climat bienveillant. La séance vise à identifier et tracer des quadrilatères particuliers, carré, rectangle et losange, à partir de leurs propriétés : angles droits, côtés égaux et diagonales. Consigne : « Vous disposez d'une feuille blanche, d'une règle graduée, d'une équerre et d'un compas. Construisez un losange de 5 cm de côté dont les diagonales mesurent 6 cm et 8 cm. Écrivez ensuite sous votre tracé les étapes que vous avez suivies pour vérifier qu'il s'agit bien d'un losange. »\n\nTrois questions pour analyser. Les résultats seront-ils différents d'un élève à l'autre ? Très probablement : ni même rythme, ni même aisance avec les outils, ni même capacité à planifier un programme de construction. Y a-t-il eu différenciation ? Non, piège central : des résultats différents ne le prouvent pas, consigne, support et outils étant identiques pour tous. Constater des écarts n'est pas différencier. Troisième question, la plus utile : qu'aurait-on pu apporter, et pourquoi ?\n\nCe qu'on aurait pu apporter. Chaque levier se justifie par un blocage probable. On peut fournir un support avec les diagonales de 6 et 8 cm déjà tracées à ceux qui ne savent pas par où commencer, afin qu'ils se concentrent sur les côtés égaux et la vérification. On peut découper le programme en étapes pour ceux que la consigne longue surcharge, faire travailler en binôme et différencier les outils selon l'aisance. La production écrite finale, qui demande d'écrire les étapes de vérification en mobilisant les propriétés du losange, peut être étayée par un début de phrase, « C'est un losange car... », pour les élèves bloqués par l'écriture alors qu'ils ont compris la géométrie.\n\nÀ retenir. La consigne unique n'est pas une différenciation, même si les productions diffèrent. Proposer ensuite des adaptations précises et justifiées, maintenant l'objectif commun : construire le losange et vérifier ses propriétés.",
    "items": [
      {
        "title": "La consigne unique",
        "desc": "Feuille blanche, règle, équerre, compas ; losange 5 cm, diagonales 6 et 8 cm",
        "words": "quadrilatères particuliers, propriétés",
        "example": "Angles droits, côtés égaux, diagonales"
      },
      {
        "title": "Les questions à se poser",
        "desc": "Des résultats différents ? Y a-t-il eu différenciation ? Qu'aurait-on pu apporter, et pourquoi ?",
        "words": "analyser, justifier",
        "example": "Trois questions pour analyser une séance"
      },
      {
        "title": "Leviers possibles",
        "desc": "Support avec diagonales tracées, programme de construction découpé, outils, binômes",
        "words": "étayage, étapes, vérification",
        "example": "Donner les diagonales déjà tracées à certains"
      },
      {
        "title": "La production écrite",
        "desc": "Écrire les étapes suivies pour vérifier qu'il s'agit d'un losange",
        "words": "justifier, propriétés du losange",
        "example": "Début de phrase fourni : « C'est un losange car... »"
      }
    ]
  },
  {
    "id": "diff_equite",
    "name": "Différenciation, égalité, équité",
    "shortName": "Équité",
    "category": "invariable",
    "summary": "Traiter tous les élèves à l'identique creuse les écarts : viser l'équité pédagogique pour la réussite de tous.",
    "pitfalls": "Égalité de traitement n'est pas égalité des chances : l'indifférence aux différences favorise les déjà favorisés.",
    "cours": "Égalité de traitement et égalité réelle. Traiter tous les élèves à l'identique peut sembler juste : même consigne, même support, même temps. En réalité, cela creuse les écarts : les élèves déjà à l'aise profitent de la situation, ceux qui ont besoin de repères, de temps ou d'étayage restent bloqués. C'est l'indifférence aux différences de Perrenoud : ne pas voir les différences favorise les déjà favorisés. L'égalité de traitement n'est donc pas l'égalité des chances, distinction essentielle.\n\nL'équité pédagogique. Viser l'équité, c'est adapter l'action de l'enseignant aux besoins pour rendre l'égalité effective, réelle et pas seulement formelle : plus d'étayage pour ceux qui en ont besoin, support allégé pour celui qui se perd sur la feuille, outil de référence pour celui qu'un automatisme bloque, objectifs communs pour tous. L'enjeu est la réussite de tous par la différenciation, non celle des plus rapides pendant que les autres décrochent, mais un accès réel de chacun aux apprentissages. Différenciation et école inclusive sont la traduction scolaire de la République sociale, qui garantit à chaque élève un accès effectif à l'éducation au lieu de seulement proclamer l'égalité.\n\nArgumenter sans baisser l'exigence. Pourquoi certains auraient-ils aide, outil ou temps supplémentaire que d'autres n'ont pas ? Réponse : mêmes objectifs, chemins différents, justifiés par l'observation des élèves. L'aide n'est pas un passe-droit : elle compense un obstacle précis, identifié, et vise la même exigence finale pour tous. Différencier n'est ni favoriser ni renoncer, c'est donner à chacun les moyens d'atteindre ce qui est attendu de tous.\n\nÀ retenir. Égalité comme principe, équité comme moyen de la rendre réelle, réussite de tous comme enjeu. Traiter à l'identique creuse les écarts ; différencier selon les besoins rend l'égalité effective.",
    "items": [
      {
        "title": "Réussite de tous",
        "desc": "L'enjeu : la réussite de tous par la différenciation",
        "words": "réussite de tous, objectifs communs",
        "example": "Titre du cours à réutiliser en copie"
      },
      {
        "title": "Équité pédagogique",
        "desc": "Adapter l'action aux besoins pour rendre l'égalité effective",
        "words": "équité, besoins, égalité réelle",
        "example": "Plus d'étayage pour ceux qui en ont besoin"
      },
      {
        "title": "École inclusive",
        "desc": "Différenciation et école inclusive, traduction scolaire de la République sociale",
        "words": "inclusion, accès effectif à l'éducation",
        "example": "Chaque élève accède réellement aux apprentissages"
      },
      {
        "title": "Argument à rédiger",
        "desc": "Mêmes objectifs, chemins différents, justifiés par l'observation des élèves",
        "words": "argumenter, justifier, observer",
        "example": "Phrase type pour une copie ou un oral"
      }
    ]
  }
];

const CLASSIC_PITFALLS_MEMO = [
  [
    "différencier / baisser l'exigence",
    "Objectifs communs, chemins variés",
    "Pas des objectifs au rabais pour certains"
  ],
  [
    "résultats différents / différenciation",
    "Des résultats différents après une consigne unique",
    "Ne prouve pas qu'il y a eu différenciation"
  ],
  [
    "égalité / équité",
    "Égalité : même loi, mêmes droits",
    "Équité : adapter aux besoins pour l'égalité réelle"
  ],
  [
    "consigne / notion",
    "Échec sur la consigne : double consigne, vocabulaire",
    "Pas forcément un échec sur la notion"
  ],
  [
    "sens / automatisme",
    "CM2 : sens de la division compris",
    "Tables non automatisées qui bloquent l'algorithme"
  ],
  [
    "manipuler / abstraire",
    "Manipuler des objets pour comprendre",
    "Abstraire : s'éloigner du concret, généraliser"
  ],
  [
    "attention / paresse",
    "Attention limitée, effort cognitif élevé",
    "Pas un manque de volonté"
  ],
  [
    "étayage / faire à la place",
    "Étayage : aide qui rend autonome",
    "Pas faire l'exercice à la place de l'élève"
  ],
  [
    "support / contenu",
    "Support : feuille, texte, matériel présenté",
    "Contenu : ce qui est travaillé"
  ],
  [
    "groupe de niveau figé / regroupement souple",
    "Regroupements selon le besoin du moment",
    "Pas des groupes de niveau définitifs"
  ]
];

const STEPS_DATA = [
  {
    "id": 1,
    "title": "Définir la différenciation",
    "subtitle": "La formule de Perrenoud",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "Différencier : objectifs communs, chemins différents",
        "body": "Différencier, ce n'est pas baisser l'objectif : c'est varier les chemins pour que tous les élèves atteignent le même objectif.\n\n1. La définition à citer — Perrenoud : « Différencier, c'est rompre avec l'indifférence aux différences. »\n2. Ce qu'on refuse — le dogme de la leçon collective identique pour tous : même consigne, même support, même rythme imposés à chacun.\n3. Pourquoi — les élèves diffèrent par leurs capacités, leurs rythmes et leurs modes d'apprentissage.\n4. Comment — l'enseignant met en œuvre des moyens et des procédures variés, préparés à partir de l'observation des élèves.\nEx. : l'un manipule des objets pour compter, l'autre passe déjà par un schéma ; la notion visée est la même.\n\nÀ retenir : objectifs communs, chemins différents — jamais un programme au rabais pour certains.",
        "tip": "Objectifs communs, chemins différents."
      },
      {
        "type": "qcm",
        "natureId": "diff_definition",
        "prompt": "Selon Perrenoud, différencier, c'est rompre avec...",
        "options": [
          "L'indifférence aux différences",
          "Les objectifs communs",
          "L'évaluation"
        ],
        "answer": 0,
        "hint": "La formule exacte.",
        "explanationRight": "Exact ! Rompre avec l'indifférence aux différences.",
        "explanationWrong": "C'est l'indifférence aux différences qu'on refuse, pas les objectifs communs.",
        "testTip": "Perrenoud : indifférence aux différences."
      },
      {
        "type": "qcm",
        "natureId": "diff_definition",
        "prompt": "Dans la différenciation, les objectifs d'apprentissage sont...",
        "options": [
          "Différents pour chaque élève",
          "Communs à tous les élèves",
          "Réservés aux élèves rapides"
        ],
        "answer": 1,
        "hint": "Chemins ou buts ?",
        "explanationRight": "Exact ! Objectifs communs, moyens variés.",
        "explanationWrong": "On ne baisse pas l'objectif : on varie les chemins.",
        "testTip": "But commun, chemins différents."
      },
      {
        "type": "clickword",
        "natureId": "diff_definition",
        "prompt": "Clique sur ce que la différenciation refuse :",
        "tokens": [
          "Objectifs communs",
          "Leçon identique pour tous",
          "Étayage",
          "Rythmes différents"
        ],
        "correctIndex": 1,
        "hint": "Le dogme refusé.",
        "explanationRight": "Bien vu ! Le dogme de la leçon collective identique pour tous.",
        "explanationWrong": "La différenciation refuse la leçon identique pour tous.",
        "testTip": "Refus : identique pour tous."
      },
      {
        "type": "duel",
        "natureId": "diff_definition",
        "word": "différencier",
        "sentenceA": "Tous les élèves font le même exercice, avec le même support et le même temps.",
        "sentenceB": "Même objectif pour tous, mais supports et étayages variés selon les besoins.",
        "prompt": "Dans quelle phrase y a-t-il différenciation ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Objectif commun, moyens variés.",
        "explanationRight": "Exact ! Même objectif, moyens adaptés aux élèves.",
        "explanationWrong": "La phrase A est la leçon identique pour tous, sans différenciation.",
        "testTip": "Différencier = adapter les moyens."
      },
      {
        "type": "qcm",
        "natureId": "diff_definition",
        "prompt": "Les élèves diffèrent notamment par...",
        "options": [
          "Leurs capacités, rythmes et modes d'apprentissage",
          "Leur droit à apprendre",
          "Les objectifs du programme"
        ],
        "answer": 0,
        "hint": "Trois mots de la définition.",
        "explanationRight": "Exact ! Capacités, rythmes, modes d'apprentissage.",
        "explanationWrong": "Les droits et les objectifs sont communs ; les profils diffèrent.",
        "testTip": "Capacités, rythmes, modes."
      },
      {
        "type": "axes",
        "natureId": "diff_definition",
        "sentence": "Objectif commun ; support adapté à un élève",
        "prompt": "Classe chaque élément :",
        "axes": [
          {
            "label": "Objectif commun",
            "options": [
              "À garder pour tous",
              "À baisser pour certains"
            ],
            "answer": 0
          },
          {
            "label": "Support adapté",
            "options": [
              "Chemin différencié",
              "Objectif différent"
            ],
            "answer": 0
          }
        ],
        "hint": "But contre chemin.",
        "explanationRight": "Parfait ! But commun, chemin adapté.",
        "explanationWrong": "L'objectif reste commun, le support est un chemin.",
        "testTip": "But commun, chemins variés."
      },
      {
        "type": "ardoise",
        "natureId": "diff_definition",
        "title": "Ardoise — Définir",
        "prompt": "Écris de mémoire, en 4 points numérotés, la définition de la différenciation comme dans une copie : 1) la citation de Perrenoud ; 2) ce que la différenciation refuse ; 3) ce que l'enseignant met en œuvre ; 4) pour quels élèves, et vers quel objectif.",
        "checklist": [
          "1) Citation de Perrenoud : « rompre avec l'indifférence aux différences »",
          "2) Refus du dogme de la leçon collective identique pour tous",
          "3) Des moyens et des procédures d'enseignement variés, préparés à partir de l'observation",
          "4) Pour des élèves aux capacités, rythmes et modes d'apprentissage différents, vers des objectifs communs"
        ],
        "tip": "Enchaîne dans cet ordre : citation → refus → moyens → objectif commun."
      }
    ]
  },
  {
    "id": 2,
    "title": "Les leviers de la différenciation",
    "subtitle": "Contenu, support, organisation, outils",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "Les leviers de la différenciation : 7 leviers à combiner",
        "body": "On ne prépare pas une activité différente par élève : on combine quelques leviers, choisis selon le blocage observé.\n\n1. Le contenu — moins d'items ou une tâche moins complexe, mais la même notion.\n2. Le support — feuille allégée ou plus aérée, texte plus court, début déjà rempli.\n3. Les outils — référentiel, pictogrammes, matériel de manipulation, table de multiplication à disposition.\n4. L'organisation — seul, en binôme ou en groupe ; rythme adapté : plus de temps, tâche découpée en étapes.\n5. La passation de consigne — orale, écrite, illustrée, ou donnée une par une.\n6. L'étayage — l'aide de l'enseignant pendant l'activité : guider pas à pas, sans faire à la place de l'élève.\n7. Les évaluations et productions — adaptables dans leur forme, objectif gardé.\n\nÀ retenir : contenu, support, outils, organisation, consigne, étayage, évaluation — chaque levier se justifie par un besoin précis.",
        "tip": "Contenu, support, organisation, outils, consigne, étayage, évaluation."
      },
      {
        "type": "qcm",
        "natureId": "diff_leviers",
        "prompt": "Donner une table de multiplication à disposition, c'est différencier...",
        "options": [
          "Les outils",
          "Le contenu",
          "L'objectif"
        ],
        "answer": 0,
        "hint": "Un aide-mémoire.",
        "explanationRight": "Exact ! Un outil mis à disposition.",
        "explanationWrong": "L'objectif et le contenu restent les mêmes ; l'outil aide.",
        "testTip": "Outil = aide matérielle."
      },
      {
        "type": "qcm",
        "natureId": "diff_leviers",
        "prompt": "Travailler en binôme plutôt que seul relève de...",
        "options": [
          "L'organisation de la classe",
          "Le contenu",
          "L'évaluation"
        ],
        "answer": 0,
        "hint": "Modalité de travail.",
        "explanationRight": "Exact ! Modalité de travail, donc organisation.",
        "explanationWrong": "Le binôme est une modalité d'organisation.",
        "testTip": "Binôme = organisation."
      },
      {
        "type": "clickword",
        "natureId": "diff_leviers",
        "prompt": "Clique sur le levier « étayage » :",
        "tokens": [
          "Reformuler et guider pas à pas",
          "Changer d'objectif",
          "Supprimer l'exercice",
          "Noter plus sévèrement"
        ],
        "correctIndex": 0,
        "hint": "Aider sans faire à la place.",
        "explanationRight": "Bien vu ! Guider l'élève vers l'autonomie.",
        "explanationWrong": "L'étayage aide et guide, il ne supprime pas la tâche.",
        "testTip": "Étayage = guider."
      },
      {
        "type": "duel",
        "natureId": "diff_leviers",
        "word": "levier",
        "sentenceA": "Elle donne le même texte à tous, mais un questionnaire allégé à certains.",
        "sentenceB": "Elle supprime l'objectif de compréhension pour les élèves fragiles.",
        "prompt": "Dans quelle phrase le levier est-il bien utilisé ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Objectif commun gardé.",
        "explanationRight": "Exact ! Même texte, production adaptée, objectif gardé.",
        "explanationWrong": "Supprimer l'objectif n'est pas différencier.",
        "testTip": "Adapter la production, garder l'objectif."
      },
      {
        "type": "qcm",
        "natureId": "diff_leviers",
        "prompt": "Laisser plus de temps à un élève, c'est jouer sur...",
        "options": [
          "Le rythme",
          "Le contenu",
          "Le support"
        ],
        "answer": 0,
        "hint": "Organisation de la classe.",
        "explanationRight": "Exact ! Le rythme fait partie de l'organisation.",
        "explanationWrong": "Le temps relève du rythme, pas du contenu.",
        "testTip": "Temps = rythme."
      },
      {
        "type": "axes",
        "natureId": "diff_leviers",
        "sentence": "Texte plus court ; consigne reformulée à l'oral",
        "prompt": "Classe chaque levier :",
        "axes": [
          {
            "label": "Texte plus court",
            "options": [
              "Support adapté",
              "Étayage oral"
            ],
            "answer": 0
          },
          {
            "label": "Consigne reformulée",
            "options": [
              "Support adapté",
              "Passation de consigne"
            ],
            "answer": 1
          }
        ],
        "hint": "Matériel contre oral.",
        "explanationRight": "Parfait ! Support d'un côté, passation de consigne de l'autre.",
        "explanationWrong": "Texte = support ; reformulation = passation de consigne.",
        "testTip": "Support / consigne."
      },
      {
        "type": "ardoise",
        "natureId": "diff_leviers",
        "title": "Ardoise — Les leviers",
        "prompt": "Écris de mémoire les leviers de différenciation, en 4 points numérotés, avec un exemple par levier : 1) contenu, support et outils ; 2) organisation de la classe ; 3) passation de consigne et étayage ; 4) évaluations et productions.",
        "checklist": [
          "1) Contenu, support, outils : un exemple chacun (ex. moins d'items, texte plus court, table à disposition)",
          "2) Organisation : modalité de travail (seul, binôme, groupe) et rythme (plus de temps, étapes), avec un exemple",
          "3) Passation de consigne (une par une, reformulée…) et étayage (guider sans faire à la place), avec un exemple chacun",
          "4) Évaluations et productions adaptées dans leur forme, objectif commun gardé, avec un exemple"
        ],
        "tip": "Récite d'abord la liste des 7 leviers, puis ajoute un exemple concret derrière chacun."
      }
    ]
  },
  {
    "id": 3,
    "title": "La consigne, point de blocage",
    "subtitle": "Double consigne et effort cognitif",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "La consigne : un blocage souvent invisible",
        "body": "Un élève qui ne démarre pas n'a pas forcément un problème de notion : il n'a peut-être pas compris ce qu'on attendait de lui.\n\n1. La double consigne — deux actions à enchaîner : « souligne le verbe et encadre le sujet », découper puis raconter.\nRetenir les deux actions et leur ordre peut bloquer un élève qui saurait faire chacune séparément.\n2. L'effort cognitif — au CP, décoder les graphèmes mobilise déjà toute l'attention (environ 15 minutes).\nDécoder + comprendre + produire en même temps surcharge et épuise.\n3. Le vocabulaire — un mot inconnu dans la consigne peut tout bloquer.\n4. Les leviers — consignes données une par une ; reformulation (« Qui peut redire ce qu'il faut faire ? ») ; exemple ou modèle montré ; consigne orale, écrite, illustrée par pictogrammes, découpée en étapes.\n\nÀ retenir : devant un échec, vérifier d'abord la consigne avant de conclure sur la notion.",
        "tip": "Vérifier la consigne avant de juger la notion."
      },
      {
        "type": "qcm",
        "natureId": "diff_consigne",
        "prompt": "« Souligne le verbe et encadre le sujet » est une consigne...",
        "options": [
          "Simple",
          "Double",
          "Interdite"
        ],
        "answer": 1,
        "hint": "Deux actions.",
        "explanationRight": "Exact ! Deux actions à enchaîner.",
        "explanationWrong": "Souligner puis encadrer : c'est une double consigne.",
        "testTip": "Deux verbes d'action = double."
      },
      {
        "type": "qcm",
        "natureId": "diff_consigne",
        "prompt": "Un élève de CP qui décode péniblement les graphèmes complexes est surtout limité par...",
        "options": [
          "L'effort cognitif",
          "La paresse",
          "Le programme"
        ],
        "answer": 0,
        "hint": "Décoder épuise.",
        "explanationRight": "Exact ! Décoder mobilise toute l'attention.",
        "explanationWrong": "L'effort de décodage sature l'attention disponible.",
        "testTip": "Décoder = effort cognitif."
      },
      {
        "type": "clickword",
        "natureId": "diff_consigne",
        "prompt": "Clique sur le levier qui aide face à une double consigne :",
        "tokens": [
          "Donner les consignes une par une",
          "Ajouter une troisième consigne",
          "Parler plus fort",
          "Supprimer l'exercice"
        ],
        "correctIndex": 0,
        "hint": "Découper.",
        "explanationRight": "Bien vu ! Une consigne à la fois évite la surcharge.",
        "explanationWrong": "Découper la consigne, pas l'alourdir.",
        "testTip": "Une par une."
      },
      {
        "type": "duel",
        "natureId": "diff_consigne",
        "word": "consigne",
        "sentenceA": "L'élève ne démarre pas : l'enseignant lui fait reformuler la consigne.",
        "sentenceB": "L'élève ne démarre pas : l'enseignant conclut qu'il n'a rien compris à la notion.",
        "prompt": "Dans quelle phrase la réaction est-elle la plus juste ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Vérifier d'abord la consigne.",
        "explanationRight": "Exact ! On vérifie la compréhension de la consigne d'abord.",
        "explanationWrong": "Ne pas démarrer peut venir de la consigne, pas de la notion.",
        "testTip": "D'abord la consigne."
      },
      {
        "type": "qcm",
        "natureId": "diff_consigne",
        "prompt": "Faire reformuler la consigne par un élève sert à...",
        "options": [
          "Vérifier sa compréhension",
          "Gagner du temps",
          "Éviter d'expliquer"
        ],
        "answer": 0,
        "hint": "Contrôle de compréhension.",
        "explanationRight": "Exact ! On s'assure que la tâche est comprise.",
        "explanationWrong": "La reformulation vérifie la compréhension avant de commencer.",
        "testTip": "Reformuler = vérifier."
      },
      {
        "type": "axes",
        "natureId": "diff_consigne",
        "sentence": "Consigne illustrée par pictogrammes ; exemple montré au tableau",
        "prompt": "Classe chaque aide :",
        "axes": [
          {
            "label": "Pictogrammes",
            "options": [
              "Passation de consigne",
              "Contenu allégé"
            ],
            "answer": 0
          },
          {
            "label": "Exemple au tableau",
            "options": [
              "Modèle pour démarrer",
              "Évaluation"
            ],
            "answer": 0
          }
        ],
        "hint": "Deux aides au démarrage.",
        "explanationRight": "Parfait ! Deux façons de rendre la consigne accessible.",
        "explanationWrong": "Pictogrammes et exemple aident à comprendre la tâche.",
        "testTip": "Rendre la consigne accessible."
      },
      {
        "type": "ardoise",
        "natureId": "diff_consigne",
        "title": "Ardoise — Argument consigne",
        "prompt": "Écris un court argument en 4 points numérotés : pourquoi un échec peut-il venir de la consigne plutôt que de la notion ? 1) la double consigne ; 2) l'effort cognitif ; 3) les leviers qui rendent la consigne accessible ; 4) ta conclusion pour l'enseignant.",
        "checklist": [
          "1) Double consigne : deux actions à enchaîner (ex. souligner puis encadrer), risque de surcharge ; un mot de vocabulaire inconnu peut aussi bloquer",
          "2) Effort cognitif : décoder + comprendre + produire en même temps épuise l'attention (au CP, environ 15 minutes)",
          "3) Leviers : consigne une par une, reformulation par un élève, exemple ou modèle, pictogrammes, étapes",
          "4) Conclusion : vérifier la compréhension de la consigne avant de conclure à une difficulté sur la notion"
        ],
        "tip": "Pars d'un exemple de double consigne, explique la surcharge, puis donne les leviers."
      }
    ]
  },
  {
    "id": 4,
    "title": "Connaître les profils d'élèves",
    "subtitle": "Attention, manipulation, métacognition",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 4",
        "title": "Connaître les profils d'élèves pour cibler l'aide",
        "body": "Les élèves n'apprennent ni au même rythme, ni de la même façon : connaître leur profil permet de cibler l'aide au bon endroit.\n\n1. L'attention — 5 à 10 minutes chez les plus jeunes, environ 15 à 20 minutes quand la lecture de mots simples s'automatise, 25 à 30 minutes plus tard.\nLevier : découper la tâche en temps courts.\n2. Manipuler, puis abstraire — manipuler des objets pour comprendre (cubes et jetons pour les groupements par 10), puis s'éloigner du concret : schémas, puis sans matériel.\nPriver trop tôt un élève de la manipulation, c'est souvent le priver de l'accès à la notion.\n3. Le langage d'évocation — parler de ce qui n'est pas présent : raconter un événement passé sans support d'image.\nLevier : début de phrase ou vocabulaire fourni.\n4. La métacognition — réfléchir sur sa façon d'apprendre : expliquer sa démarche, planifier, ajuster ses stratégies.\n5. L'automatisation — répéter un savoir jusqu'au réflexe fluide (tables de multiplication, lecture de mots simples) ; cela libère l'attention pour des tâches plus complexes.\n\nÀ retenir : lenteur n'est pas incapacité — on peut comprendre le sens mais être bloqué par un automatisme manquant, une attention courte ou un langage fragile.",
        "tip": "Observer le profil avant de différencier."
      },
      {
        "type": "qcm",
        "natureId": "diff_profils",
        "prompt": "La métacognition, c'est...",
        "options": [
          "Réfléchir sur sa façon d'apprendre",
          "Apprendre par cœur",
          "Manipuler des objets"
        ],
        "answer": 0,
        "hint": "Penser sa pensée.",
        "explanationRight": "Exact ! Penser à sa façon de penser pour mieux apprendre.",
        "explanationWrong": "La métacognition porte sur sa propre manière d'apprendre.",
        "testTip": "Métacognition = apprendre à apprendre."
      },
      {
        "type": "qcm",
        "natureId": "diff_profils",
        "prompt": "Automatiser une table de multiplication, c'est la rendre...",
        "options": [
          "Un réflexe fluide et inconscient",
          "Plus difficile",
          "Inutile"
        ],
        "answer": 0,
        "hint": "Répétition jusqu'au réflexe.",
        "explanationRight": "Exact ! Répéter jusqu'au réflexe fluide.",
        "explanationWrong": "Automatiser libère l'attention pour le reste de la tâche.",
        "testTip": "Automatiser = réflexe."
      },
      {
        "type": "clickword",
        "natureId": "diff_profils",
        "prompt": "Clique sur ce qui aide un élève qui a besoin de manipuler :",
        "tokens": [
          "Cubes et jetons pour compter",
          "Texte plus long",
          "Consigne double",
          "Moins de temps"
        ],
        "correctIndex": 0,
        "hint": "Objets concrets.",
        "explanationRight": "Bien vu ! Le matériel concret rend la notion accessible.",
        "explanationWrong": "Manipuler aide à comprendre avant d'abstraire.",
        "testTip": "Manipuler = concret."
      },
      {
        "type": "duel",
        "natureId": "diff_profils",
        "word": "profil",
        "sentenceA": "Il comprend le sens de la division mais bloque sur les tables de 6, 7 et 8.",
        "sentenceB": "Il ne comprend ni le sens ni la technique de la division.",
        "prompt": "Dans quelle phrase le blocage vient-il d'un automatisme manquant ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Sens compris, tables bloquantes.",
        "explanationRight": "Exact ! Le sens est là, l'automatisme manque.",
        "explanationWrong": "Phrase A : blocage d'automatisation, pas de compréhension.",
        "testTip": "Sens oui, automatisme non."
      },
      {
        "type": "qcm",
        "natureId": "diff_profils",
        "prompt": "Raconter un événement passé sans support, c'est le langage...",
        "options": [
          "D'évocation",
          "De manipulation",
          "D'automatisation"
        ],
        "answer": 0,
        "hint": "Parler de l'absent.",
        "explanationRight": "Exact ! Évoquer ce qui n'est pas immédiatement présent.",
        "explanationWrong": "Le langage d'évocation parle de ce qui n'est pas là.",
        "testTip": "Évocation = absent."
      },
      {
        "type": "axes",
        "natureId": "diff_profils",
        "sentence": "Attention de 5 à 10 minutes ; capable d'abstraction et de planification",
        "prompt": "Classe chaque profil :",
        "axes": [
          {
            "label": "Attention courte",
            "options": [
              "Élève jeune ou fragile",
              "Élève autonome avancé"
            ],
            "answer": 0
          },
          {
            "label": "Abstraction et planification",
            "options": [
              "Élève jeune ou fragile",
              "Élève autonome avancé"
            ],
            "answer": 1
          }
        ],
        "hint": "Deux extrêmes de profil.",
        "explanationRight": "Parfait ! Profils très différents, différenciation nécessaire.",
        "explanationWrong": "Attention courte contre abstraction : deux besoins opposés.",
        "testTip": "Profils opposés."
      },
      {
        "type": "ardoise",
        "natureId": "diff_profils",
        "title": "Ardoise — Profils",
        "prompt": "Écris 4 différences de profils d'élèves, en points numérotés, avec pour chacune un levier de différenciation : 1) l'attention ; 2) le besoin de manipuler avant d'abstraire ; 3) le langage d'évocation ; 4) l'automatisation.",
        "checklist": [
          "1) Attention limitée selon l'âge (5 à 10 minutes chez les plus jeunes, jusqu'à 25-30 minutes plus tard) → tâche découpée en temps courts",
          "2) Besoin de manipuler pour comprendre avant d'abstraire → matériel concret (cubes, jetons), puis schémas",
          "3) Langage d'évocation fragile (raconter ce qui n'est pas présent) → début de phrase, vocabulaire fourni",
          "4) Automatisme manquant (ex. tables non automatisées) → référentiel à disposition, entraînement ciblé"
        ],
        "tip": "Pour chaque profil, écris toujours la paire : ce qui bloque → le levier qui débloque."
      }
    ]
  },
  {
    "id": 5,
    "title": "Situations en maternelle",
    "subtitle": "Petite et grande section",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "Maternelle : outil, autonomie, langue s'apprennent",
        "body": "En maternelle, tenir l'outil, être autonome sur sa feuille, se repérer dans la page et raconter sont des apprentissages, pas des évidences.\n\nPetite section — tracer la pluie : traits verticaux, des nuages aux fleurs, feuille A3, feutre vert à pointe moyenne (double niveau, 22 élèves, fin de premier trimestre).\n• Difficultés : tenue de l'outil en cours d'apprentissage, autonomie sur table fragile pour un tiers de la classe malgré l'ATSEM ; attention de 5 à 10 minutes, apprentissage par manipulation sensorielle, jeu et répétition.\n• Leviers : outil adapté, support avec repères, étayage de l'adulte, pictogrammes et rituels rassurants.\n\nGrande section — les Trois Petits Cochons : découper les images, les coller dans l'ordre chronologique, puis raconter (école urbaine en REP, 26 élèves).\n• Difficultés : maîtrise du français très hétérogène, accompagnement en langage pour plusieurs élèves ; organisation spatiale sur la feuille compliquée pour certains ; consigne triple.\n• Leviers : images déjà découpées pour certains, feuille avec cases ou repères, début de récit fourni — objectif gardé : ordonner et raconter.\n\nÀ retenir : adapter outil, support, repères et étayage oral pour que chacun accède à la même activité.",
        "tip": "En maternelle, l'outil et l'autonomie s'apprennent."
      },
      {
        "type": "qcm",
        "natureId": "diff_situations_maternelle",
        "prompt": "En petite section, tracer des traits verticaux « la pluie » travaille surtout...",
        "options": [
          "Le graphisme et la tenue de l'outil",
          "La lecture de romans",
          "La division"
        ],
        "answer": 0,
        "hint": "Dessin et graphisme.",
        "explanationRight": "Exact ! Graphisme, outil, geste vertical.",
        "explanationWrong": "C'est une activité de graphisme en petite section.",
        "testTip": "PS = graphisme, outil."
      },
      {
        "type": "qcm",
        "natureId": "diff_situations_maternelle",
        "prompt": "En grande section, ranger les images des Trois Petits Cochons puis raconter travaille...",
        "options": [
          "La chronologie et le langage",
          "Les tables de multiplication",
          "Les quadrilatères"
        ],
        "answer": 0,
        "hint": "Ordre de l'histoire.",
        "explanationRight": "Exact ! Structuration du temps et langage.",
        "explanationWrong": "Découper, ordonner, raconter : temps et langage.",
        "testTip": "GS = chronologie, récit."
      },
      {
        "type": "clickword",
        "natureId": "diff_situations_maternelle",
        "prompt": "Clique sur un levier adapté en petite section :",
        "tokens": [
          "Feutre adapté et étayage de l'adulte",
          "Consigne écrite longue",
          "Évaluation notée",
          "Travail seul sans aide"
        ],
        "correctIndex": 0,
        "hint": "Outil et adulte.",
        "explanationRight": "Bien vu ! Outil adapté, ATSEM et enseignant en étayage.",
        "explanationWrong": "En PS, on adapte l'outil et on étaye.",
        "testTip": "PS : outil + étayage."
      },
      {
        "type": "duel",
        "natureId": "diff_situations_maternelle",
        "word": "maternelle",
        "sentenceA": "Images déjà découpées pour un élève qui peine avec les ciseaux, même récit à raconter.",
        "sentenceB": "Récit supprimé pour l'élève qui peine avec les ciseaux.",
        "prompt": "Dans quelle phrase différencie-t-on sans baisser l'objectif ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Objectif de récit gardé.",
        "explanationRight": "Exact ! On adapte le découpage, on garde l'objectif de langage.",
        "explanationWrong": "Supprimer le récit baisse l'objectif.",
        "testTip": "Adapter le geste, garder l'objectif."
      },
      {
        "type": "qcm",
        "natureId": "diff_situations_maternelle",
        "prompt": "L'organisation spatiale sur la feuille, en grande section, est...",
        "options": [
          "Compliquée pour certains élèves",
          "Acquise par tous",
          "Sans importance"
        ],
        "answer": 0,
        "hint": "Se repérer sur la page.",
        "explanationRight": "Exact ! Elle reste fragile pour certains.",
        "explanationWrong": "D'où des repères ou des cases pour coller.",
        "testTip": "Repères sur la feuille."
      },
      {
        "type": "axes",
        "natureId": "diff_situations_maternelle",
        "sentence": "Tenue de l'outil fragile ; langue française hétérogène",
        "prompt": "Classe chaque difficulté :",
        "axes": [
          {
            "label": "Tenue de l'outil",
            "options": [
              "Petite section, graphisme",
              "Grande section, récit"
            ],
            "answer": 0
          },
          {
            "label": "Langue hétérogène",
            "options": [
              "Petite section, graphisme",
              "Grande section, récit"
            ],
            "answer": 1
          }
        ],
        "hint": "PS contre GS.",
        "explanationRight": "Parfait ! Deux situations, deux besoins.",
        "explanationWrong": "Outil en PS, langue en GS dans ces situations.",
        "testTip": "PS outil, GS langue."
      },
      {
        "type": "ardoise",
        "natureId": "diff_situations_maternelle",
        "title": "Ardoise — Maternelle",
        "prompt": "Écris en 4 points numérotés, petite section d'abord, grande section ensuite : 1) la difficulté principale en petite section ; 2) deux leviers en petite section ; 3) les difficultés principales en grande section ; 4) deux leviers en grande section, en précisant l'objectif gardé.",
        "checklist": [
          "1) Petite section : tenue de l'outil en cours, autonomie sur table fragile malgré l'ATSEM (tracer la pluie au feutre)",
          "2) Leviers PS, deux au choix : outil adapté, support avec repères, étayage de l'adulte, pictogrammes et rituels",
          "3) Grande section : langue très hétérogène et organisation spatiale fragile (découper, coller dans l'ordre, raconter)",
          "4) Leviers GS, deux au choix : images déjà découpées, feuille avec cases ou repères, début de récit fourni ; objectif gardé : ordonner et raconter"
        ],
        "tip": "Même plan pour les deux sections : difficulté → leviers → objectif commun gardé."
      }
    ]
  },
  {
    "id": 6,
    "title": "Situations en élémentaire",
    "subtitle": "CP, CE2, CM1, CM2",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 6",
        "title": "Élémentaire : quatre situations, quatre blocages",
        "body": "En élémentaire, le bon levier dépend du blocage analysé : un même élève peut réussir dans un domaine et être bloqué dans un autre.\n\n1. CP, lecture — début de troisième trimestre, écart creusé depuis janvier : certains lisent de petits romans en autonomie, d'autres peinent sur les graphèmes complexes eau, au, en.\nLevier : textes de longueur et de difficulté variées, même objectif de compréhension pour tous.\n2. CE2, grammaire — entourer les sujets en bleu, souligner les verbes en vert, indiquer le temps, dans un texte suivi : plus dur que sur phrases isolées (notions vues au CE1), surtout avec troubles de l'attention ou dyslexie ; consigne triple.\nLeviers : texte plus court, retour d'abord aux phrases isolées, appui sur le code couleur.\n3. CM1, géographie — carte muette : placer océans et grandes métropoles sur les points noirs (première évaluation bilan de l'année).\nLe repérage bloque les élèves manquant de représentation spatiale ou en difficulté de lecture.\nLeviers : carte avec quelques repères déjà placés, liste de noms fournie.\n4. CM2, division — poser et effectuer 1 464 ÷ 8, technique abordée la semaine précédente : le sens est compris, mais les tables de 6, 7 et 8 bloquent l'algorithme.\nLeviers : table de multiplication à disposition, nombres plus simples pour s'entraîner.\n\nÀ retenir : différencier par situation, pas par étiquette — nommer le blocage, justifier le levier, garder l'objectif commun.",
        "tip": "Différencier par situation, pas par étiquette."
      },
      {
        "type": "qcm",
        "natureId": "diff_situations_elementaire",
        "prompt": "Au CP, « le petit crapaud saute dans l'eau » pose surtout le problème des...",
        "options": [
          "Graphèmes complexes eau, au",
          "Quadrilatères",
          "Tables de multiplication"
        ],
        "answer": 0,
        "hint": "Phonie-graphie.",
        "explanationRight": "Exact ! Eau, au, en : graphèmes complexes à combiner.",
        "explanationWrong": "C'est une situation de lecture, phonie-graphie.",
        "testTip": "CP = graphèmes complexes."
      },
      {
        "type": "qcm",
        "natureId": "diff_situations_elementaire",
        "prompt": "Au CE2, entourer les sujets et souligner les verbes en texte suivi est plus dur que...",
        "options": [
          "Sur des phrases isolées",
          "En maternelle",
          "Sans consigne"
        ],
        "answer": 0,
        "hint": "Texte suivi contre phrases isolées.",
        "explanationRight": "Exact ! Le texte suivi ajoute une charge.",
        "explanationWrong": "Notions vues au CE1, mais en texte suivi c'est plus dur.",
        "testTip": "Texte suivi = plus dur."
      },
      {
        "type": "clickword",
        "natureId": "diff_situations_elementaire",
        "prompt": "Clique sur le levier adapté pour la carte muette de CM1 :",
        "tokens": [
          "Quelques repères déjà placés et liste de noms",
          "Carte plus grande seulement",
          "Supprimer la géographie",
          "Noter plus sévèrement"
        ],
        "correctIndex": 0,
        "hint": "Repères d'appui.",
        "explanationRight": "Bien vu ! Repères et liste aident le repérage spatial.",
        "explanationWrong": "On étaye le repérage sans supprimer l'objectif.",
        "testTip": "Repères déjà placés."
      },
      {
        "type": "duel",
        "natureId": "diff_situations_elementaire",
        "word": "élémentaire",
        "sentenceA": "Division 1 464 ÷ 8 : sens compris, tables de 6, 7, 8 non automatisées.",
        "sentenceB": "Division 1 464 ÷ 8 : aucun élève ne sait ce que diviser veut dire.",
        "prompt": "Dans quelle phrase un référentiel de tables est-il le bon levier ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Automatisme manquant.",
        "explanationRight": "Exact ! Le référentiel débloque l'algorithme.",
        "explanationWrong": "Phrase A : le sens est compris, seul l'automatisme manque.",
        "testTip": "Tables à disposition."
      },
      {
        "type": "qcm",
        "natureId": "diff_situations_elementaire",
        "prompt": "L'écart de niveau en lecture au CP, début du troisième trimestre, s'est...",
        "options": [
          "Creusé depuis janvier",
          "Résorbé tout seul",
          "Inversé"
        ],
        "answer": 0,
        "hint": "Groupe qui lit des romans, groupe qui peine.",
        "explanationRight": "Exact ! L'écart s'est creusé, d'où la différenciation.",
        "explanationWrong": "Certains lisent des romans, d'autres peinent sur eau, au, en.",
        "testTip": "Écart creusé = différencier."
      },
      {
        "type": "axes",
        "natureId": "diff_situations_elementaire",
        "sentence": "Texte de lecture plus court ; code couleur pour sujets et verbes",
        "prompt": "Classe chaque levier :",
        "axes": [
          {
            "label": "Texte plus court",
            "options": [
              "Support adapté, CP",
              "Outil d'aide, CE2"
            ],
            "answer": 0
          },
          {
            "label": "Code couleur",
            "options": [
              "Support adapté, CP",
              "Outil d'aide, CE2"
            ],
            "answer": 1
          }
        ],
        "hint": "CP contre CE2.",
        "explanationRight": "Parfait ! Support allégé d'un côté, outil de repérage de l'autre.",
        "explanationWrong": "Deux leviers différents selon la situation.",
        "testTip": "Support / outil."
      },
      {
        "type": "ardoise",
        "natureId": "diff_situations_elementaire",
        "title": "Ardoise — Élémentaire",
        "prompt": "Choisis 2 situations parmi CP lecture, CE2 grammaire, CM1 géographie, CM2 division, et écris en 4 points numérotés : 1) situation A : niveau, domaine et blocage précis ; 2) le levier adapté à la situation A et l'objectif gardé ; 3) situation B : niveau, domaine et blocage précis ; 4) le levier adapté à la situation B et l'objectif gardé.",
        "checklist": [
          "1) Situation A nommée (niveau et domaine) avec un blocage précis, pas « il est faible »",
          "2) Levier A adapté à ce blocage précis, objectif commun maintenu",
          "3) Situation B nommée (niveau et domaine) avec un blocage précis, différent du premier",
          "4) Levier B adapté à ce blocage précis, objectif commun maintenu"
        ],
        "tip": "Pour chaque situation : blocage précis d'abord, levier ensuite — jamais l'inverse."
      }
    ]
  },
  {
    "id": 7,
    "title": "La situation support : géométrie CM1",
    "subtitle": "Construire un losange",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 7",
        "title": "Géométrie CM1 : un losange, une consigne unique",
        "body": "Des résultats différents ne prouvent pas qu'il y a eu différenciation : si la consigne est identique pour tous, personne n'a différencié.\n\nLa situation — CM1, 24 élèves, école de quartier urbain mixte, classe hétérogène au climat bienveillant.\nObjectif : identifier et tracer des quadrilatères particuliers (carré, rectangle, losange) à partir de leurs propriétés : angles droits, côtés égaux, diagonales.\nLa consigne — feuille blanche, règle graduée, équerre, compas : « Construisez un losange de 5 cm de côté dont les diagonales mesurent 6 cm et 8 cm. Écrivez ensuite les étapes suivies pour vérifier qu'il s'agit bien d'un losange. »\n\nLes 3 questions d'analyse :\n1. Les résultats seront-ils différents ? Oui, très probablement : rythmes, aisance avec les outils et capacité à planifier diffèrent.\n2. Y a-t-il eu différenciation ? Non : consigne, support et outils identiques pour tous. Constater des écarts n'est pas différencier.\n3. Qu'aurait-on pu apporter, et pourquoi ?\n• Diagonales de 6 et 8 cm déjà tracées pour ceux qui ne savent pas par où commencer → ils se concentrent sur les côtés égaux et la vérification.\n• Programme de construction découpé en étapes pour ceux que la consigne longue surcharge ; binômes et outils différenciés selon l'aisance.\n• Début de phrase « C'est un losange car... » pour ceux que l'écriture bloque alors qu'ils ont compris la géométrie.\n\nÀ retenir : proposer des adaptations précises et justifiées, en maintenant l'objectif commun : construire le losange et vérifier ses propriétés.",
        "tip": "Des résultats différents ne prouvent pas une différenciation."
      },
      {
        "type": "qcm",
        "natureId": "diff_geometrie",
        "prompt": "La consigne demande de construire un losange de côté...",
        "options": [
          "5 cm, diagonales 6 et 8 cm",
          "3 cm, diagonales 4 et 5 cm",
          "10 cm, sans diagonales"
        ],
        "answer": 0,
        "hint": "Chiffres de la consigne.",
        "explanationRight": "Exact ! 5 cm de côté, diagonales 6 et 8 cm.",
        "explanationWrong": "Retiens les trois mesures de la situation support.",
        "testTip": "5 cm, 6 et 8 cm."
      },
      {
        "type": "qcm",
        "natureId": "diff_geometrie",
        "prompt": "Après la séance, les résultats sont différents. Cela prouve que...",
        "options": [
          "Il y a eu différenciation",
          "Rien, à lui seul, sur la différenciation",
          "Tous ont réussi"
        ],
        "answer": 1,
        "hint": "Consigne identique pour tous.",
        "explanationRight": "Exact ! La consigne était unique, sans adaptation.",
        "explanationWrong": "Résultats différents ne veut pas dire différenciation.",
        "testTip": "Résultats ≠ différenciation."
      },
      {
        "type": "clickword",
        "natureId": "diff_geometrie",
        "prompt": "Clique sur un levier possible pour cette séance :",
        "tokens": [
          "Diagonales déjà tracées sur la feuille de certains",
          "Même feuille pour tous, sans aide",
          "Supprimer la vérification écrite",
          "Noter uniquement la rapidité"
        ],
        "correctIndex": 0,
        "hint": "Support étayé.",
        "explanationRight": "Bien vu ! Support préparé pour certains, objectif gardé.",
        "explanationWrong": "On adapte le support, pas l'objectif.",
        "testTip": "Diagonales tracées = étayage."
      },
      {
        "type": "duel",
        "natureId": "diff_geometrie",
        "word": "losange",
        "sentenceA": "Programme de construction découpé en étapes pour les élèves fragiles, même losange à construire.",
        "sentenceB": "Losange remplacé par un coloriage pour les élèves fragiles.",
        "prompt": "Dans quelle phrase différencie-t-on correctement ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Même objectif, étapes guidées.",
        "explanationRight": "Exact ! Étayage par étapes, objectif maintenu.",
        "explanationWrong": "Colorier à la place baisse l'objectif.",
        "testTip": "Étapes guidées, même losange."
      },
      {
        "type": "qcm",
        "natureId": "diff_geometrie",
        "prompt": "Écrire les étapes de vérification sert à travailler...",
        "options": [
          "La justification par les propriétés du losange",
          "La rapidité d'exécution",
          "Le coloriage"
        ],
        "answer": 0,
        "hint": "Angles droits, côtés égaux, diagonales.",
        "explanationRight": "Exact ! Justifier avec les propriétés des quadrilatères.",
        "explanationWrong": "La production écrite fait partie de l'objectif.",
        "testTip": "Justifier par les propriétés."
      },
      {
        "type": "axes",
        "natureId": "diff_geometrie",
        "sentence": "Binômes d'entraide ; début de phrase « C'est un losange car... »",
        "prompt": "Classe chaque levier :",
        "axes": [
          {
            "label": "Binômes",
            "options": [
              "Organisation de la classe",
              "Production écrite étayée"
            ],
            "answer": 0
          },
          {
            "label": "Début de phrase",
            "options": [
              "Organisation de la classe",
              "Production écrite étayée"
            ],
            "answer": 1
          }
        ],
        "hint": "Modalité contre écrit.",
        "explanationRight": "Parfait ! Organisation d'un côté, étayage de la production de l'autre.",
        "explanationWrong": "Deux leviers complémentaires pour la même séance.",
        "testTip": "Binôme / début de phrase."
      },
      {
        "type": "ardoise",
        "natureId": "diff_geometrie",
        "title": "Ardoise — Analyser la séance",
        "prompt": "Écris l'analyse de la séance de géométrie CM1 en 4 points numérotés : 1) la situation et la consigne ; 2) y a-t-il eu différenciation ? pourquoi ? ; 3) trois leviers qu'on aurait pu apporter ; 4) la justification de chaque levier par un besoin d'élève.",
        "checklist": [
          "1) Situation : CM1, losange de 5 cm de côté, diagonales de 6 et 8 cm, étapes de vérification à écrire",
          "2) Non, pas de différenciation : consigne unique pour tous, même si les résultats diffèrent",
          "3) Trois leviers au choix : diagonales déjà tracées, programme découpé en étapes, binômes ou outils différenciés, début de phrase « C'est un losange car... »",
          "4) Chaque levier justifié par un besoin précis (ne sait pas commencer, surcharge, écriture bloquante…) et objectif commun maintenu"
        ],
        "tip": "Réponds aux 3 questions dans l'ordre : résultats ? différenciation ? qu'apporter, et pourquoi ?"
      }
    ]
  },
  {
    "id": 8,
    "title": "Différenciation, égalité, équité",
    "subtitle": "Réussite de tous",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 8",
        "title": "Égalité et équité : la réussite de tous",
        "body": "Traiter tous les élèves à l'identique semble juste, mais cela creuse les écarts : les déjà à l'aise profitent de la situation, les autres restent bloqués.\n\n1. Égalité de traitement ≠ égalité des chances — ne pas voir les différences, c'est l'indifférence aux différences de Perrenoud : elle favorise les déjà favorisés.\n2. L'équité pédagogique — adapter l'action de l'enseignant aux besoins pour rendre l'égalité effective, réelle et pas seulement formelle.\nEx. : plus d'étayage pour celui qui en a besoin, support allégé pour celui qui se perd sur la feuille, outil de référence pour celui qu'un automatisme bloque.\n3. Sans baisser l'exigence — mêmes objectifs, chemins différents, justifiés par l'observation des élèves.\nL'aide n'est pas un passe-droit : elle compense un obstacle précis et vise la même exigence finale pour tous.\n4. L'enjeu — la réussite de tous par la différenciation, pas seulement celle des plus rapides.\nDifférenciation et école inclusive sont la traduction scolaire de la République sociale : un accès effectif de chaque élève à l'éducation.\n\nÀ retenir : l'égalité comme principe, l'équité comme moyen de la rendre réelle, la réussite de tous comme enjeu.",
        "tip": "Mêmes objectifs, chemins différents, justifiés par l'observation."
      },
      {
        "type": "qcm",
        "natureId": "diff_equite",
        "prompt": "Traiter tous les élèves exactement à l'identique, en classe, tend à...",
        "options": [
          "Creuser les écarts",
          "Supprimer les écarts",
          "Garantir la réussite de tous"
        ],
        "answer": 0,
        "hint": "Indifférence aux différences.",
        "explanationRight": "Exact ! L'identique favorise les déjà favorisés.",
        "explanationWrong": "C'est le piège à éviter : viser l'équité pédagogique.",
        "testTip": "Identique = écarts creusés."
      },
      {
        "type": "qcm",
        "natureId": "diff_equite",
        "prompt": "L'équité pédagogique consiste à...",
        "options": [
          "Adapter l'action aux besoins des élèves",
          "Donner la même aide à tous",
          "Réserver l'aide aux meilleurs"
        ],
        "answer": 0,
        "hint": "Besoins différents, aides différentes.",
        "explanationRight": "Exact ! Adapter pour rendre l'égalité effective.",
        "explanationWrong": "Équité n'est pas uniformité.",
        "testTip": "Équité = adapter aux besoins."
      },
      {
        "type": "clickword",
        "natureId": "diff_equite",
        "prompt": "Clique sur la formule de l'enjeu du cours :",
        "tokens": [
          "La réussite de tous par la différenciation",
          "La réussite des meilleurs seulement",
          "L'indifférence aux différences",
          "La leçon identique pour tous"
        ],
        "correctIndex": 0,
        "hint": "Titre du cours.",
        "explanationRight": "Bien vu ! Réussite de tous, pas seulement des plus rapides.",
        "explanationWrong": "L'enjeu est la réussite de tous.",
        "testTip": "Réussite de tous."
      },
      {
        "type": "duel",
        "natureId": "diff_equite",
        "word": "équité",
        "sentenceA": "Même objectif de lecture pour tous, textes et étayages adaptés aux profils.",
        "sentenceB": "Même texte, même temps, même aide pour tous, au nom de l'égalité.",
        "prompt": "Dans quelle phrase vise-t-on l'équité pédagogique ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Adapter aux besoins.",
        "explanationRight": "Exact ! Objectif commun, moyens adaptés.",
        "explanationWrong": "L'uniformité de la phrase B creuse les écarts.",
        "testTip": "Équité contre uniformité."
      },
      {
        "type": "qcm",
        "natureId": "diff_definition",
        "prompt": "Rappel : la formule « rompre avec l'indifférence aux différences » est de...",
        "options": [
          "Philippe Perrenoud",
          "Aristide Briand",
          "Jules Ferry"
        ],
        "answer": 0,
        "hint": "Sociologue et pédagogue.",
        "explanationRight": "Exact ! Philippe Perrenoud.",
        "explanationWrong": "Perrenoud pour la différenciation, Briand pour la laïcité.",
        "testTip": "Perrenoud = différenciation."
      },
      {
        "type": "axes",
        "natureId": "diff_equite",
        "sentence": "Programmes nationaux communs ; différenciation et école inclusive",
        "prompt": "Classe chaque élément :",
        "axes": [
          {
            "label": "Programmes communs",
            "options": [
              "Unité républicaine",
              "Équité en classe"
            ],
            "answer": 0
          },
          {
            "label": "Différenciation",
            "options": [
              "Unité républicaine",
              "Équité en classe"
            ],
            "answer": 1
          }
        ],
        "hint": "Indivisible et sociale.",
        "explanationRight": "Parfait ! Unité des programmes, équité des chemins.",
        "explanationWrong": "Articulation indivisibilité et action sociale à l'école.",
        "testTip": "Programmes communs, chemins adaptés."
      },
      {
        "type": "ardoise",
        "natureId": "diff_equite",
        "title": "Ardoise — Argument final",
        "prompt": "Écris un paragraphe argumenté en 5 points numérotés : pourquoi différencier est-il une exigence d'égalité, et pas son contraire ? 1) la définition de Perrenoud ; 2) l'effet du traitement identique pour tous ; 3) ce qu'est l'équité pédagogique ; 4) un exemple concret de classe ; 5) ta conclusion.",
        "checklist": [
          "1) Définition de Perrenoud citée : rompre avec l'indifférence aux différences",
          "2) Traitement identique pour tous = écarts creusés, les déjà favorisés avantagés",
          "3) Équité pédagogique : objectifs communs, moyens adaptés aux besoins, égalité rendue effective",
          "4) Exemple concret de classe à l'appui (étayage, support allégé, outil de référence…)",
          "5) Conclusion : la réussite de tous, sans baisser l'exigence"
        ],
        "tip": "Plan de copie : définition → problème → équité → exemple → réussite de tous."
      }
    ]
  }
];

const EXAM_BANK_L2 = [
  {
    "natureId": "diff_definition",
    "sentence": "Différencier, c'est rompre avec l'indifférence aux différences.",
    "target": "indifférence aux différences",
    "prompt": "Cette formule, qui définit la différenciation, est de qui ?",
    "options": [
      "Philippe Perrenoud",
      "Aristide Briand",
      "Émile Combes",
      "Jules Ferry"
    ],
    "answer": 0,
    "hint": "Sociologue et pédagogue.",
    "expRight": "Perrenoud.",
    "expWrong": "La formule est de Philippe Perrenoud.",
    "testTip": "Perrenoud."
  },
  {
    "natureId": "diff_definition",
    "sentence": "La leçon collective identique pour tous est présentée comme un dogme à refuser.",
    "target": "identique pour tous",
    "prompt": "Refuser la leçon identique pour tous, c'est refuser quoi ?",
    "options": [
      "Les objectifs communs",
      "Le dogme de l'uniformité",
      "L'évaluation",
      "Les programmes"
    ],
    "answer": 1,
    "hint": "Dogme refusé.",
    "expRight": "Le dogme de l'uniformité.",
    "expWrong": "On refuse l'uniformité, pas les objectifs.",
    "testTip": "Refus de l'uniformité."
  },
  {
    "natureId": "diff_definition",
    "sentence": "Des élèves aux rythmes différents atteignent des objectifs communs.",
    "target": "objectifs communs",
    "prompt": "Dans cette phrase, qu'est-ce qui reste commun à tous les élèves ?",
    "options": [
      "Les supports",
      "Les rythmes",
      "Les objectifs",
      "Les outils"
    ],
    "answer": 2,
    "hint": "But partagé.",
    "expRight": "Les objectifs.",
    "expWrong": "Objectifs communs, chemins variés.",
    "testTip": "Objectifs communs."
  },
  {
    "natureId": "diff_leviers",
    "sentence": "Elle met une table de multiplication à disposition pendant la division.",
    "target": "table de multiplication",
    "prompt": "Mettre une table à disposition relève de quel levier ?",
    "options": [
      "Le contenu",
      "Les outils",
      "L'objectif",
      "La notation"
    ],
    "answer": 1,
    "hint": "Aide matérielle.",
    "expRight": "Les outils.",
    "expWrong": "Un référentiel est un outil.",
    "testTip": "Outil."
  },
  {
    "natureId": "diff_leviers",
    "sentence": "Il laisse dix minutes de plus à un élève pour terminer.",
    "target": "dix minutes de plus",
    "prompt": "Laisser plus de temps relève de quel levier ?",
    "options": [
      "Le rythme",
      "Le support",
      "Le contenu",
      "La consigne"
    ],
    "answer": 0,
    "hint": "Temps.",
    "expRight": "Le rythme.",
    "expWrong": "Le temps, c'est le rythme.",
    "testTip": "Rythme."
  },
  {
    "natureId": "diff_leviers",
    "sentence": "Les élèves travaillent en binômes d'entraide.",
    "target": "binômes",
    "prompt": "Travailler en binômes relève de quel levier ?",
    "options": [
      "L'évaluation",
      "Le contenu",
      "L'organisation de la classe",
      "Les outils"
    ],
    "answer": 2,
    "hint": "Modalité de travail.",
    "expRight": "L'organisation.",
    "expWrong": "Modalité de travail = organisation.",
    "testTip": "Organisation."
  },
  {
    "natureId": "diff_consigne",
    "sentence": "Souligne le verbe et encadre le sujet.",
    "target": "Souligne le verbe et encadre le sujet",
    "prompt": "Cette consigne est une consigne...",
    "options": [
      "Simple",
      "Double",
      "Orale",
      "Illustrée"
    ],
    "answer": 1,
    "hint": "Deux actions.",
    "expRight": "Double consigne.",
    "expWrong": "Deux actions à enchaîner.",
    "testTip": "Double."
  },
  {
    "natureId": "diff_consigne",
    "sentence": "Au CP, décoder les graphèmes complexes épuise vite l'attention.",
    "target": "décoder",
    "prompt": "Décoder en mobilisant toute l'attention relève de quel concept ?",
    "options": [
      "La métacognition",
      "L'effort cognitif",
      "L'abstraction",
      "La planification"
    ],
    "answer": 1,
    "hint": "Mobilisation mentale.",
    "expRight": "L'effort cognitif.",
    "expWrong": "Décoder sature l'attention.",
    "testTip": "Effort cognitif."
  },
  {
    "natureId": "diff_profils",
    "sentence": "Elle explique la démarche qu'elle a utilisée pour résoudre le problème.",
    "target": "explique la démarche",
    "prompt": "Expliquer sa démarche relève de quel concept ?",
    "options": [
      "L'automatisation",
      "La manipulation",
      "La métacognition",
      "L'évocation"
    ],
    "answer": 2,
    "hint": "Penser sa façon d'apprendre.",
    "expRight": "La métacognition.",
    "expWrong": "Réfléchir sur sa démarche, c'est la métacognition.",
    "testTip": "Métacognition."
  },
  {
    "natureId": "diff_profils",
    "sentence": "Il raconte un événement passé sans aucun support.",
    "target": "raconte un événement passé",
    "prompt": "Raconter sans support relève de quel langage ?",
    "options": [
      "Langage d'évocation",
      "Langage de manipulation",
      "Langage écrit",
      "Langage gestuel"
    ],
    "answer": 0,
    "hint": "Parler de l'absent.",
    "expRight": "Langage d'évocation.",
    "expWrong": "Évoquer ce qui n'est pas présent.",
    "testTip": "Évocation."
  },
  {
    "natureId": "diff_situations_maternelle",
    "sentence": "En petite section, tracer la pluie au feutre sur une feuille A3.",
    "target": "tracer la pluie",
    "prompt": "Cette activité de petite section travaille surtout...",
    "options": [
      "La lecture",
      "Le graphisme et l'outil",
      "La division",
      "La géographie"
    ],
    "answer": 1,
    "hint": "Dessin et graphisme.",
    "expRight": "Graphisme et tenue de l'outil.",
    "expWrong": "Activité de graphisme en PS.",
    "testTip": "Graphisme."
  },
  {
    "natureId": "diff_situations_maternelle",
    "sentence": "En grande section, coller les images dans l'ordre puis raconter l'histoire.",
    "target": "dans l'ordre",
    "prompt": "Coller dans l'ordre puis raconter travaille...",
    "options": [
      "Les tables",
      "La chronologie et le langage",
      "Les quadrilatères",
      "La conjugaison"
    ],
    "answer": 1,
    "hint": "Temps et récit.",
    "expRight": "Chronologie et langage.",
    "expWrong": "Structuration du temps et langage.",
    "testTip": "Chronologie, récit."
  },
  {
    "natureId": "diff_situations_elementaire",
    "sentence": "Le petit crapaud saute dans l'eau.",
    "target": "crapaud",
    "prompt": "Au CP, ce mot pose surtout le problème de quel graphème ?",
    "options": [
      "eau et au",
      "gn",
      "ch",
      "ou"
    ],
    "answer": 0,
    "hint": "Graphèmes complexes.",
    "expRight": "Eau et au.",
    "expWrong": "Crapaud, eau : graphèmes complexes.",
    "testTip": "Eau, au."
  },
  {
    "natureId": "diff_situations_elementaire",
    "sentence": "Pose et effectue la division 1 464 ÷ 8.",
    "target": "division",
    "prompt": "En CM2, ce qui bloque surtout les élèves dans cette division, c'est...",
    "options": [
      "Le sens de la division",
      "Les tables de 6, 7 et 8 non automatisées",
      "La consigne",
      "Le matériel"
    ],
    "answer": 1,
    "hint": "Automatisme manquant.",
    "expRight": "Les tables non automatisées.",
    "expWrong": "Sens compris, tables bloquantes.",
    "testTip": "Tables."
  },
  {
    "natureId": "diff_geometrie",
    "sentence": "Construisez un losange de 5 cm de côté, diagonales 6 et 8 cm.",
    "target": "losange",
    "prompt": "Quelles sont les mesures de la consigne de géométrie CM1 ?",
    "options": [
      "Côté 3 cm, diagonales 4 et 5 cm",
      "Côté 5 cm, diagonales 6 et 8 cm",
      "Côté 8 cm, diagonales 5 et 6 cm",
      "Côté 6 cm, diagonales 5 et 8 cm"
    ],
    "answer": 1,
    "hint": "Trois mesures.",
    "expRight": "5 cm, 6 et 8 cm.",
    "expWrong": "Retiens 5, 6, 8.",
    "testTip": "5, 6, 8."
  },
  {
    "natureId": "diff_geometrie",
    "sentence": "Les résultats de la séance sont très différents d'un élève à l'autre.",
    "target": "résultats",
    "prompt": "Des résultats différents après une consigne unique prouvent que...",
    "options": [
      "Il y a eu différenciation",
      "Tous ont compris",
      "Rien, à eux seuls, sur la différenciation",
      "La séance a échoué"
    ],
    "answer": 2,
    "hint": "Consigne identique.",
    "expRight": "Rien à eux seuls.",
    "expWrong": "La consigne était unique, sans adaptation.",
    "testTip": "Résultats ≠ différenciation."
  },
  {
    "natureId": "diff_equite",
    "sentence": "Traiter tous les élèves à l'identique creuse les écarts.",
    "target": "à l'identique",
    "prompt": "Selon le cours, traiter tous les élèves à l'identique...",
    "options": [
      "Garantit l'égalité des chances",
      "Creuse les écarts",
      "Supprime les différences",
      "Rend l'école inclusive"
    ],
    "answer": 1,
    "hint": "Piège à éviter.",
    "expRight": "Creuse les écarts.",
    "expWrong": "Viser l'équité pédagogique.",
    "testTip": "Identique = écarts."
  },
  {
    "natureId": "diff_equite",
    "sentence": "Adapter l'aide aux besoins de chaque élève pour un même objectif.",
    "target": "Adapter l'aide",
    "prompt": "Adapter l'aide aux besoins pour un même objectif, c'est viser...",
    "options": [
      "L'uniformité",
      "L'équité pédagogique",
      "La sélection",
      "L'indifférence"
    ],
    "answer": 1,
    "hint": "Besoins différents.",
    "expRight": "L'équité pédagogique.",
    "expWrong": "Équité : adapter pour l'égalité réelle.",
    "testTip": "Équité."
  },
  {
    "natureId": "diff_leviers",
    "sentence": "Elle reformule la consigne et montre un exemple avant de commencer.",
    "target": "reformule la consigne",
    "prompt": "Reformuler la consigne relève de quel levier ?",
    "options": [
      "La passation de consigne",
      "Le contenu",
      "L'évaluation",
      "Le rythme"
    ],
    "answer": 0,
    "hint": "Rendre la tâche accessible.",
    "expRight": "La passation de consigne.",
    "expWrong": "Reformulation et exemple : passation.",
    "testTip": "Passation."
  },
  {
    "natureId": "diff_profils",
    "sentence": "Répéter les tables jusqu'à ce qu'elles deviennent un réflexe.",
    "target": "réflexe",
    "prompt": "Répéter jusqu'au réflexe fluide, c'est...",
    "options": [
      "Abstraire",
      "Automatiser",
      "Évoquer",
      "Planifier"
    ],
    "answer": 1,
    "hint": "Automatisation.",
    "expRight": "Automatiser.",
    "expWrong": "Réflexe fluide et inconscient.",
    "testTip": "Automatiser."
  }
];

const EXAM_BANK_L2_S2 = [
  {
    "natureId": "diff_definition",
    "sentence": "Une organisation du travail scolaire qui refuse la leçon identique pour tous.",
    "target": "organisation du travail scolaire",
    "prompt": "Cette définition de la différenciation insiste sur quoi ?",
    "options": [
      "Une organisation du travail scolaire",
      "Une baisse des objectifs",
      "Un tri des élèves",
      "Une évaluation unique"
    ],
    "answer": 0,
    "hint": "Organisation.",
    "expRight": "Une organisation du travail scolaire.",
    "expWrong": "Différencier s'organise et se prépare.",
    "testTip": "Organisation."
  },
  {
    "natureId": "diff_leviers",
    "sentence": "Questionnaire allégé sur le même texte pour certains élèves.",
    "target": "Questionnaire allégé",
    "prompt": "Un questionnaire allégé sur le même texte adapte quoi ?",
    "options": [
      "L'objectif",
      "La production demandée",
      "Le programme",
      "La notation"
    ],
    "answer": 1,
    "hint": "Production adaptée.",
    "expRight": "La production.",
    "expWrong": "Même texte, production adaptée.",
    "testTip": "Production."
  },
  {
    "natureId": "diff_consigne",
    "sentence": "Donner les consignes une par une à un élève surchargé.",
    "target": "une par une",
    "prompt": "Donner les consignes une par une évite surtout...",
    "options": [
      "La surcharge cognitive",
      "La réussite",
      "L'autonomie",
      "La compréhension"
    ],
    "answer": 0,
    "hint": "Découper.",
    "expRight": "La surcharge cognitive.",
    "expWrong": "Éviter la surcharge de la double consigne.",
    "testTip": "Surcharge."
  },
  {
    "natureId": "diff_profils",
    "sentence": "Manipuler des cubes pour comprendre les groupements par 10.",
    "target": "Manipuler des cubes",
    "prompt": "Manipuler des cubes pour comprendre, c'est apprendre par...",
    "options": [
      "L'abstraction immédiate",
      "Le concret",
      "La mémorisation seule",
      "L'évocation"
    ],
    "answer": 1,
    "hint": "Objets concrets.",
    "expRight": "Le concret.",
    "expWrong": "Manipuler avant d'abstraire.",
    "testTip": "Concret."
  },
  {
    "natureId": "diff_situations_maternelle",
    "sentence": "Autonomie sur table encore fragile pour un tiers de la classe de petite section.",
    "target": "Autonomie",
    "prompt": "En petite section, qu'est-ce qui justifie l'étayage de l'adulte ?",
    "options": [
      "L'autonomie fragile et la tenue de l'outil",
      "La lecture de romans",
      "Les tables",
      "La géométrie"
    ],
    "answer": 0,
    "hint": "PS.",
    "expRight": "Autonomie fragile, outil en cours.",
    "expWrong": "ATSEM et enseignant en étayage.",
    "testTip": "PS : autonomie fragile."
  },
  {
    "natureId": "diff_situations_elementaire",
    "sentence": "En CE2, l'analyse grammaticale en texte suivi pose problème.",
    "target": "texte suivi",
    "prompt": "En CE2, pourquoi l'analyse en texte suivi est-elle plus difficile ?",
    "options": [
      "Notions jamais vues",
      "Charge plus grande que sur phrases isolées",
      "Consigne interdite",
      "Texte trop court"
    ],
    "answer": 1,
    "hint": "Texte suivi.",
    "expRight": "Charge plus grande.",
    "expWrong": "Notions vues au CE1, texte suivi plus dur.",
    "testTip": "Texte suivi."
  },
  {
    "natureId": "diff_situations_elementaire",
    "sentence": "Placer les océans et les métropoles sur une carte muette.",
    "target": "carte muette",
    "prompt": "En CM1, la carte muette bloque surtout les élèves qui manquent de...",
    "options": [
      "Tables de multiplication",
      "Représentation spatiale",
      "Graphisme",
      "Conjugaison"
    ],
    "answer": 1,
    "hint": "Repérage spatial.",
    "expRight": "Représentation spatiale.",
    "expWrong": "Repérage sur carte muette.",
    "testTip": "Spatial."
  },
  {
    "natureId": "diff_geometrie",
    "sentence": "Écrivez les étapes suivies pour vérifier qu'il s'agit bien d'un losange.",
    "target": "vérifier",
    "prompt": "Écrire les étapes de vérification travaille surtout...",
    "options": [
      "La justification par les propriétés",
      "La rapidité",
      "Le coloriage",
      "La mémorisation"
    ],
    "answer": 0,
    "hint": "Propriétés.",
    "expRight": "La justification.",
    "expWrong": "Justifier avec les propriétés du losange.",
    "testTip": "Justifier."
  },
  {
    "natureId": "diff_equite",
    "sentence": "La réussite de tous par la différenciation.",
    "target": "réussite de tous",
    "prompt": "Quel est l'enjeu affiché du cours sur la différenciation ?",
    "options": [
      "La réussite des meilleurs",
      "La réussite de tous",
      "Le tri des élèves",
      "L'uniformité"
    ],
    "answer": 1,
    "hint": "Tous.",
    "expRight": "La réussite de tous.",
    "expWrong": "Enjeu : réussite de tous.",
    "testTip": "Réussite de tous."
  },
  {
    "natureId": "diff_definition",
    "sentence": "Capacités, rythmes et modes d'apprentissage différents.",
    "target": "rythmes",
    "prompt": "Ces trois différences entre élèves justifient quoi ?",
    "options": [
      "Des objectifs différents",
      "Des moyens différenciés pour des objectifs communs",
      "Une sélection",
      "Une leçon unique"
    ],
    "answer": 1,
    "hint": "Moyens variés.",
    "expRight": "Des moyens différenciés, objectifs communs.",
    "expWrong": "Profils différents, but commun.",
    "testTip": "Moyens variés."
  },
  {
    "natureId": "diff_leviers",
    "sentence": "Feuille avec les diagonales déjà tracées pour certains élèves.",
    "target": "diagonales déjà tracées",
    "prompt": "Des diagonales déjà tracées, c'est différencier...",
    "options": [
      "Le support",
      "L'objectif",
      "La notation",
      "Le programme"
    ],
    "answer": 0,
    "hint": "Support préparé.",
    "expRight": "Le support.",
    "expWrong": "Support étayé, objectif gardé.",
    "testTip": "Support."
  },
  {
    "natureId": "diff_consigne",
    "sentence": "Un élève ne démarre pas l'exercice.",
    "target": "ne démarre pas",
    "prompt": "Face à un élève qui ne démarre pas, le premier réflexe est de vérifier...",
    "options": [
      "Sa volonté",
      "La compréhension de la consigne",
      "Son niveau général",
      "Sa rapidité"
    ],
    "answer": 1,
    "hint": "D'abord la consigne.",
    "expRight": "La compréhension de la consigne.",
    "expWrong": "Vérifier la consigne avant la notion.",
    "testTip": "Consigne d'abord."
  },
  {
    "natureId": "diff_profils",
    "sentence": "Attention soutenue de 5 à 10 minutes, pensée égocentrique, apprentissage par le jeu.",
    "target": "5 à 10 minutes",
    "prompt": "Ce portrait correspond plutôt à un élève...",
    "options": [
      "De fin de cycle 3",
      "Très jeune, en début de scolarité",
      "De collège",
      "Autonome avancé"
    ],
    "answer": 1,
    "hint": "Attention courte.",
    "expRight": "Très jeune élève.",
    "expWrong": "Attention courte, jeu, manipulation sensorielle.",
    "testTip": "Jeune élève."
  },
  {
    "natureId": "diff_situations_maternelle",
    "sentence": "Forte hétérogénéité dans la maîtrise de la langue française en grande section.",
    "target": "hétérogénéité",
    "prompt": "En grande section en REP, l'hétérogénéité porte surtout sur...",
    "options": [
      "La langue française",
      "Les tables",
      "La géométrie",
      "Le sport"
    ],
    "answer": 0,
    "hint": "Langage.",
    "expRight": "La langue française.",
    "expWrong": "Accompagnement en langage pour plusieurs élèves.",
    "testTip": "Langue."
  },
  {
    "natureId": "diff_equite",
    "sentence": "Différenciation et école inclusive traduisent à l'école la République sociale.",
    "target": "école inclusive",
    "prompt": "Différenciation et école inclusive sont la traduction scolaire de quoi ?",
    "options": [
      "La République sociale",
      "L'uniformité",
      "La sélection",
      "L'indifférence"
    ],
    "answer": 0,
    "hint": "Sociale.",
    "expRight": "La République sociale.",
    "expWrong": "Égalité effective à l'école.",
    "testTip": "République sociale."
  },
  {
    "natureId": "diff_geometrie",
    "sentence": "Classe de CM1 hétérogène, climat scolaire bienveillant, 24 élèves.",
    "target": "CM1",
    "prompt": "Quel est le contexte de la situation support de géométrie ?",
    "options": [
      "CP, 20 élèves",
      "CM1, 24 élèves, classe hétérogène",
      "GS, 26 élèves",
      "CM2, 24 élèves"
    ],
    "answer": 1,
    "hint": "Situation support.",
    "expRight": "CM1, 24 élèves, hétérogène.",
    "expWrong": "Contexte de la situation support.",
    "testTip": "CM1, 24, hétérogène."
  }
];

const PHRASES_SHEETS = [
  {
    "id": "lai_piliers",
    "name": "Les quatre piliers de la laïcité",
    "shortName": "Piliers",
    "category": "variable",
    "summary": "Liberté, séparation, neutralité, égalité : les quatre piliers de la République laïque.",
    "pitfalls": "La laïcité n'est pas l'interdiction de croire : c'est une garantie des libertés fondamentales.",
    "cours": "Définir la laïcité. La laïcité n'est ni l'interdiction de croire ni une hostilité envers les religions : c'est un principe qui garantit les libertés fondamentales et permet à des citoyens aux convictions différentes de vivre ensemble dans une même République. Son esprit originel, celui de la loi de séparation des Églises et de l'État de 1905, tient en trois mots : émancipation, liberté et cohésion nationale. Quatre piliers qui se répondent permettent de l'expliquer : liberté, séparation, neutralité et égalité.\n\nLiberté et séparation. Le premier pilier est la liberté de conscience et de culte : croire, ne pas croire, changer de religion ou l'abandonner. Le deuxième est la séparation, autonomie stricte entre l'État et les cultes : l'État ne reconnaît officiellement aucun culte et n'en subventionne aucun, article 2 de la loi de 1905. Ces piliers se complètent : parce que l'État ne privilégie aucune croyance, la liberté de chacun est protégée ; parce que chacun est libre, l'État n'a pas à imposer ses convictions.\n\nNeutralité et égalité. Le troisième pilier est la neutralité des services publics et de leurs agents. À l'école, l'enseignant l'incarne : en fonction, strict devoir de neutralité philosophique, religieuse et politique, sans prosélytisme. Le quatrième est l'égalité de tous devant la loi, sans distinction selon les options religieuses ou philosophiques : nul ne peut être privilégié ou désavantagé en raison de ses croyances. Cette citoyenneté commune fonde l'école pour tous.\n\nÀ retenir. Liberté de conscience et de culte, séparation, neutralité des services publics, égalité des citoyens. La laïcité ne supprime pas les religions : elle garantit la liberté des convictions et l'égalité de tous.",
    "items": [
      {
        "title": "Liberté",
        "desc": "Liberté de conscience et de culte",
        "words": "croire, ne pas croire, changer",
        "example": "Article 1er de la loi de 1905"
      },
      {
        "title": "Séparation",
        "desc": "Autonomie stricte entre l'État et les cultes",
        "words": "pas de subvention, pas de reconnaissance officielle",
        "example": "Article 2 de la loi de 1905"
      },
      {
        "title": "Neutralité",
        "desc": "Impartialité des services publics et de leurs agents",
        "words": "devoir de neutralité, pas de prosélytisme",
        "example": "L'enseignant incarne la neutralité de l'École"
      },
      {
        "title": "Égalité",
        "desc": "Non-discrimination selon les croyances",
        "words": "citoyenneté commune, même loi pour tous",
        "example": "Ni privilège ni désavantage pour ses croyances"
      }
    ]
  },
  {
    "id": "lai_liberte",
    "name": "Liberté de conscience et de culte",
    "shortName": "Liberté",
    "category": "variable",
    "summary": "Liberté absolue de croire ou de ne pas croire, de changer ou d'abandonner sa religion, protégée par l'article 1er de 1905.",
    "pitfalls": "La liberté de culte s'exerce sous les seules restrictions de l'ordre public : elle n'autorise pas le prosélytisme à l'école.",
    "cours": "Une liberté absolue de conscience. Premier pilier de la laïcité, la liberté : chacun choisit librement ses convictions philosophiques ou religieuses, croire, ne pas croire, pratiquer un culte ou aucun. Cette liberté de conscience est absolue, car elle relève du for intérieur, sur lequel ni l'État ni l'école n'ont à exercer de contrainte. Garantie fondamentale de l'émancipation individuelle, protégée par la loi, elle distingue la laïcité d'une simple interdiction des religions.\n\nChanger ou abandonner sa religion. Cette liberté comprend aussi celle de changer de religion ou de l'abandonner : nul n'est enfermé dans une appartenance convictionnelle, les convictions peuvent évoluer au cours d'une vie. Pour l'enseignant du premier degré, la portée est concrète : élèves et familles arrivent avec des convictions diverses, l'école n'a pas à les juger mais à accueillir chacun à égalité, quelles que soient ses croyances.\n\nLe texte de référence. Article 1er de la loi de 1905, à savoir citer : « La République assure la liberté de conscience. Elle garantit le libre exercice des cultes sous les seules restrictions édictées ci-après dans l'intérêt de l'ordre public. » Deux engagements complémentaires : assurer la liberté de conscience, intérieure, et garantir le libre exercice des cultes, sa manifestation. Seule limite, l'ordre public : le culte ne peut justifier troubles ni, à l'école, prosélytisme. Cette protection vaut pour toutes les convictions, sans hiérarchie entre elles.\n\nÀ retenir. La laïcité protège d'abord une liberté : croire, ne pas croire, changer ou abandonner sa religion. Citer l'article 1er de 1905 et sa limite, l'ordre public, qui encadre l'exercice sans toucher à la conscience.",
    "items": [
      {
        "title": "Croire ou ne pas croire",
        "desc": "Chaque individu choisit librement ses convictions philosophiques ou religieuses",
        "words": "liberté absolue de conscience",
        "example": "Émancipation individuelle"
      },
      {
        "title": "Changer ou abandonner",
        "desc": "Liberté de changer ou d'abandonner sa religion",
        "words": "garantie fondamentale",
        "example": "Protégée par la loi"
      },
      {
        "title": "Article 1er de 1905",
        "desc": "« La République assure la liberté de conscience. Elle garantit le libre exercice des cultes... »",
        "words": "liberté de conscience, libre exercice des cultes",
        "example": "À citer dans une copie"
      },
      {
        "title": "Limite : ordre public",
        "desc": "Restrictions édictées dans l'intérêt de l'ordre public",
        "words": "ordre public",
        "example": "Seule limite prévue par l'article 1er"
      }
    ]
  },
  {
    "id": "lai_separation",
    "name": "Séparation et neutralité",
    "shortName": "Séparation",
    "category": "variable",
    "summary": "L'État ne subventionne aucun culte ; les agents publics sont tenus à une stricte neutralité, sans prosélytisme.",
    "pitfalls": "Neutralité des agents ne veut pas dire neutralité des usagers : les parents accompagnateurs ne sont pas des agents publics.",
    "cours": "Séparer le politique et le religieux. La séparation, deuxième pilier de la laïcité, signifie l'autonomie stricte entre l'État et les cultes : le pouvoir politique ne s'immisce pas dans le dogme religieux, le pouvoir religieux n'édicte pas la loi civile. Cette indépendance mutuelle est libérale : il ne s'agit ni de soumettre les religions à l'État, ni de soumettre l'État aux religions, mais de garantir à chacun son domaine propre, sans tutelle ni persécution.\n\nL'article 2 de la loi de 1905. Concrètement, la séparation met fin à la reconnaissance officielle des cultes et au budget des cultes : l'État ne subventionne aucun culte, comme l'établit l'article 2 de la loi de séparation des Églises et de l'État. Aucune religion n'a donc de statut privilégié, ce qui protège à la fois l'égalité des citoyens et la liberté de chaque culte, qui n'a plus à dépendre de l'État pour exister. Associer séparation, article 2 et absence de subvention est un repère sûr et précis.\n\nLa neutralité des agents publics. De la séparation découle la neutralité des services publics, troisième pilier. Les agents publics, donc les enseignants, sont tenus en fonction à un strict devoir de neutralité philosophique, religieuse et politique : aucun signe d'appartenance convictionnelle en service, et prosélytisme interdit, c'est-à-dire volonté de convertir ou d'imposer ses convictions. L'enseignant incarne ainsi la neutralité de l'école républicaine, qui garantit l'égalité de tous les élèves, quelle que soit leur famille.\n\nÀ retenir. Distinguer les agents des usagers du service public : les parents accompagnant une sortie scolaire sont des usagers, non des agents, et ne sont pas soumis à cette neutralité stricte. La séparation protège l'indépendance réciproque de l'État et des cultes ; la neutralité s'impose aux agents, à commencer par l'enseignant, pour garantir l'égalité de tous.",
    "items": [
      {
        "title": "Article 2 de 1905",
        "desc": "Fin de la reconnaissance officielle et du budget des cultes",
        "words": "aucun culte subventionné",
        "example": "Séparation des Églises et de l'État"
      },
      {
        "title": "Indépendance mutuelle",
        "desc": "Le politique ne s'immisce pas dans le dogme, le religieux n'édicte pas la loi civile",
        "words": "autonomie réciproque",
        "example": "Ni tutelle ni persécution"
      },
      {
        "title": "Neutralité des agents",
        "desc": "Strict devoir de neutralité philosophique, religieuse et politique en fonction",
        "words": "agents publics, enseignants",
        "example": "Aucun signe d'appartenance convictionnelle en service"
      },
      {
        "title": "Interdiction du prosélytisme",
        "desc": "Ne pas chercher à convertir ou imposer ses convictions",
        "words": "prosélytisme interdit",
        "example": "Garantir l'égalité de tous les élèves"
      }
    ]
  },
  {
    "id": "lai_histoire",
    "name": "1905 : Combes contre Briand",
    "shortName": "1905",
    "category": "variable",
    "summary": "Laïcité de combat d'Émile Combes contre laïcité de conciliation et de liberté d'Aristide Briand, rapporteur de la loi.",
    "pitfalls": "La loi de 1905 n'est pas une loi anticlericale : c'est le compromis libéral de Briand qui l'emporte.",
    "cours": "Une France divisée. La loi de 1905 naît dans un contexte de fortes tensions : relations diplomatiques rompues avec le Vatican, querelles autour des congrégations religieuses, affrontement idéologique majeur à la Chambre. Les débats passionnent la société, comme en témoigne une presse satirique virulente, riche en caricatures sur le découpage de l'État et de l'Église. Deux visions s'opposent : éradiquer l'influence religieuse, ou trouver un compromis durable garantissant les libertés.\n\nÉmile Combes, la laïcité de combat. La première vision est celle d'Émile Combes, associée à un anticléricalisme affirmé : une laïcité de combat, qui veut soumettre l'Église à l'État et affaiblir l'institution catholique, dans la confrontation et le contrôle étroit. La séparation vise alors à supprimer ou restreindre fortement la présence religieuse dans la sphère publique. C'est cette image d'une loi hostile aux religions qui nourrit encore les idées reçues sur la laïcité, alors qu'elle ne correspond pas au texte finalement adopté.\n\nAristide Briand, la conciliation. La seconde vision est celle d'Aristide Briand, rapporteur de la loi : une laïcité de conciliation et de liberté, un texte libéral garantissant le libre exercice des cultes sans persécution ni tutelle, dans un esprit de tolérance mutuelle. Séparer les Églises et l'État ne doit pas conduire à un affrontement permanent, mais à un équilibre durable où État et cultes sont indépendants et où la liberté de conscience est pleinement assurée.\n\nÀ retenir. C'est le rapport de Briand qui l'emporte : la loi de 1905 est une loi de liberté, garantissant paix civile et cohésion nationale, dans un esprit d'émancipation et de liberté, non de persécution. Opposer Combes et Briand, puis conclure que la loi adoptée n'est pas anticléricale, mais le compromis libéral et apaisé de Briand.",
    "items": [
      {
        "title": "Contexte de tensions",
        "desc": "Rupture avec le Vatican, querelles des congrégations, affrontement à la Chambre",
        "words": "France divisée, débats fondateurs",
        "example": "Presse satirique, caricatures"
      },
      {
        "title": "Émile Combes",
        "desc": "Laïcité de combat, anticléricalisme, soumettre l'Église à l'État",
        "words": "confrontation, contrôle étroit",
        "example": "Vision radicale"
      },
      {
        "title": "Aristide Briand",
        "desc": "Rapporteur de la loi, conciliation, liberté, libre exercice des cultes sans persécution ni tutelle",
        "words": "texte libéral, tolérance mutuelle",
        "example": "Vision libérale et apaisée"
      },
      {
        "title": "Le compromis l'emporte",
        "desc": "Une loi de liberté qui garantit la paix civile",
        "words": "paix civile, cohésion nationale",
        "example": "Esprit originel : émancipation, liberté, cohésion"
      }
    ]
  },
  {
    "id": "lai_lois",
    "name": "Les grandes étapes législatives",
    "shortName": "Lois",
    "category": "invariable",
    "summary": "1905 séparation, 1958 Constitution, 2004 signes ostensibles à l'école, 2010 dissimulation du visage.",
    "pitfalls": "La loi de 2010 sur la dissimulation du visage est une loi de sécurité et d'ordre public dans l'espace public, pas seulement une loi de laïcité scolaire.",
    "cours": "1905, l'acte fondateur. La loi de séparation des Églises et de l'État de 1905 est l'acte fondateur de la laïcité. Son article 1er assure la liberté de conscience et le libre exercice des cultes, son article 2 met fin à la reconnaissance officielle et au financement des cultes. Sa date reste vivante à l'école : la Journée nationale de la laïcité à l'École de la République, créée en 2015, est fixée au 9 décembre, en référence à cette loi.\n\n1958, la valeur constitutionnelle. La Constitution de la Ve République, du 4 octobre 1958, affirme en son article 1er : « La France est une République indivisible, laïque, démocratique et sociale. » La laïcité devient ainsi un principe constitutionnel, au cœur de la définition même de la République. Citer cette phrase montre qu'elle engage l'ensemble des institutions et des services publics, pas seulement l'école.\n\n2004 et 2010, deux lois à distinguer. La loi du 15 mars 2004 encadre le port de signes religieux par les élèves dans les écoles, collèges et lycées publics : les signes ostensibles y sont interdits, les signes discrets tolérés. C'est la loi qui concerne directement la vie de la classe et le discernement de l'enseignant. La loi de 2010 interdit la dissimulation du visage dans l'espace public : loi de sécurité et d'ordre public, qui ne se limite pas à l'école et ne doit pas être réduite à une loi de laïcité scolaire.\n\nÀ retenir. Redire la chronologie en quatre dates : 1905, la séparation ; 1958, la Constitution et son article 1er ; 2004, les signes ostensibles à l'école publique ; 2010, la dissimulation du visage dans l'espace public. Associer chaque date à son objet évite les confusions.",
    "items": [
      {
        "title": "1905",
        "desc": "Loi de séparation des Églises et de l'État, acte fondateur",
        "words": "9 décembre 1905, journée de la laïcité",
        "example": "Journée nationale de la laïcité à l'École fixée au 9 décembre"
      },
      {
        "title": "1958",
        "desc": "Constitution de la Ve République, article 1er : République indivisible, laïque, démocratique et sociale",
        "words": "article 1er, 4 octobre 1958",
        "example": "La laïcité devient constitutionnelle"
      },
      {
        "title": "2004",
        "desc": "Loi du 15 mars 2004 sur les signes ostensibles dans les écoles, collèges et lycées publics",
        "words": "signes ostensibles, élèves",
        "example": "Signes discrets tolérés"
      },
      {
        "title": "2010",
        "desc": "Loi interdisant la dissimulation du visage dans l'espace public",
        "words": "sécurité, ordre public",
        "example": "Espace public, pas seulement l'école"
      }
    ]
  },
  {
    "id": "lai_outils",
    "name": "Charte, vademecum, signalement",
    "shortName": "Outils",
    "category": "invariable",
    "summary": "Charte de la laïcité à l'École affichée partout, vademecum Éduscol, dispositif de signalement et équipe académique.",
    "pitfalls": "Ne jamais rester isolé : direction, IEN, équipe académique Valeurs de la République.",
    "cours": "La Charte de la laïcité à l'École. L'enseignant ne fait pas face seul aux questions de laïcité : il dispose d'outils de référence. La Charte de la laïcité à l'École, texte explicatif de quinze articles élaboré en 2013 et 2014, est affichée de façon visible à l'entrée de toutes les écoles. Elle fait comprendre les principes aux élèves, aux familles et aux personnels, et appuyer sa réponse sur ses articles donne un fondement clair, commun et partageable.\n\nLe vademecum de la laïcité. Deuxième outil, le vademecum de la laïcité, guide opérationnel proposé par Éduscol, apporte des réponses juridiques et pratiques aux situations concrètes : refus d'une activité, signe religieux, parent accompagnateur, propos stigmatisants. Il évite les réponses improvisées. Avant de trancher un cas délicat, l'enseignant y vérifie le cadre applicable, puis dialogue, explique et rappelle la règle, sans renoncer aux principes.\n\nSignaler et ne pas rester isolé. Troisième outil, le dispositif de signalement : un formulaire d'atteinte au principe de laïcité, réservé aux personnels de l'Éducation nationale, permet de faire remonter une situation et d'obtenir le soutien de l'équipe académique « Valeurs de la République ». Règle professionnelle : ne jamais rester isolé, s'appuyer sur la direction, l'inspecteur de l'Éducation nationale et cette équipe. Le travail d'équipe conditionne une réponse juste et apaisée. Ces outils donnent à l'enseignant un cadre commun, opposable et rassurant pour les familles comme pour les élèves.\n\nÀ retenir. S'ajoute la formation continue, ressources Éduscol et masterclasse laïcité organisée avec Lumni en décembre 2024, qui éclaire la portée constitutionnelle du principe. Triptyque à retenir : Charte pour expliquer, vademecum pour décider, signalement pour ne jamais gérer seul.",
    "items": [
      {
        "title": "Charte de la laïcité",
        "desc": "Texte explicatif de 15 articles, affiché dans toutes les écoles, visible à l'entrée",
        "words": "2013-2014, 15 articles",
        "example": "Faire comprendre les principes"
      },
      {
        "title": "Vademecum de la laïcité",
        "desc": "Guide opérationnel Éduscol, réponses juridiques et pratiques aux situations d'école",
        "words": "Éduscol, guide pratique",
        "example": "À consulter avant de trancher un cas"
      },
      {
        "title": "Signalement",
        "desc": "Formulaire d'atteinte au principe de laïcité, soutien de l'équipe académique Valeurs de la République",
        "words": "signalement, équipe académique",
        "example": "Réservé aux personnels de l'Éducation nationale"
      },
      {
        "title": "Se former",
        "desc": "Ressources Éduscol, masterclasse laïcité Lumni de décembre 2024",
        "words": "formation continue",
        "example": "Portée constitutionnelle du principe"
      }
    ]
  },
  {
    "id": "lai_cas_enseignement",
    "name": "Cas pratiques : enseignements obligatoires",
    "shortName": "Cas 1",
    "category": "invariable",
    "summary": "Refus de musique, dispense de natation : pas d'enseignement à la carte, seul un certificat médical dispense.",
    "pitfalls": "Dialoguer avec la famille sans jamais renoncer aux principes : enseignement obligatoire pour tous.",
    "cours": "Le principe : pas d'enseignement à la carte. Deux situations fréquentes mettent la laïcité à l'épreuve : le refus d'une activité artistique ou musicale et la demande de dispense de natation. Dans les deux cas, la règle est la même : les enseignements inscrits aux programmes s'imposent à tous les élèves, il n'existe pas d'enseignement à la carte selon les convictions des familles. L'école accueille toutes les croyances sans renoncer à ses enseignements obligatoires, qui relèvent de l'obligation scolaire commune.\n\nRefus de musique en CE2-CM1. Des parents refusent que leur enfant chante ou pratique la musique, au motif que ce serait contraire à leurs convictions religieuses. L'éducation musicale est pourtant inscrite au Code de l'éducation : elle est obligatoire. La posture attendue n'est pas le refus sec, mais le dialogue : un entretien avec la famille pour expliquer le projet pédagogique, ce qui est travaillé en classe et pourquoi. Si le refus persiste, l'enseignant informe directement le directeur d'école et l'inspecteur de l'Éducation nationale, sans rester seul face à la situation.\n\nNatation en CP-CE1. Une famille demande l'exemption du cycle piscine, ou une tenue couvrante intégrale, pour des motifs de pudeur religieuse. Seul un certificat médical d'inaptitude peut dispenser un élève : aucune dispense n'est accordée sur motif religieux. Les tenues sont régies par le règlement de la piscine et de l'école, pour des raisons d'hygiène et de sécurité qui s'appliquent à tous. C'est ce cadre commun, et non la conviction d'une famille, qui fixe la règle.\n\nÀ retenir. Articuler deux idées : privilégier le dialogue et la pédagogie avec les familles, sans jamais renoncer aux principes. Expliquer, puis, si le refus persiste, s'appuyer sur la direction et l'inspection, en rappelant que seul un certificat médical dispense et qu'il n'y a pas d'enseignement à la carte.",
    "items": [
      {
        "title": "Refus de musique",
        "desc": "Parents refusant le chant pour convictions religieuses, CE2-CM1",
        "words": "éducation musicale obligatoire, Code de l'éducation",
        "example": "Entretien, puis directeur et IEN si refus persistant"
      },
      {
        "title": "Pas d'enseignement à la carte",
        "desc": "Les programmes s'imposent à tous les élèves",
        "words": "obligation scolaire",
        "example": "Expliquer le projet pédagogique"
      },
      {
        "title": "Natation et dispense",
        "desc": "Demande d'exemption ou tenue couvrante intégrale, CP-CE1",
        "words": "certificat médical d'inaptitude seulement",
        "example": "Pas de dispense sur motif religieux"
      },
      {
        "title": "Hygiène et sécurité",
        "desc": "Tenues régies par le règlement de la piscine et de l'école",
        "words": "règlement intérieur, sécurité",
        "example": "Cadre commun à tous"
      }
    ]
  },
  {
    "id": "lai_cas_vie_ecole",
    "name": "Cas pratiques : vie de l'école",
    "shortName": "Cas 2",
    "category": "invariable",
    "summary": "Signe discret ou ostensible, parent accompagnateur voilé, mixité refusée, propos stigmatisants à la cantine.",
    "pitfalls": "Distinguer pratique individuelle, qui est libre, et prosélytisme ou stigmatisation, qui sont interdits.",
    "cours": "Signe discret ou signe ostensible. Un élève porte une grande croix ou une main de Fatma, pour le protéger, parce que Dieu le veut. La loi du 15 mars 2004 interdit les signes ostensibles dans les écoles publiques, les signes discrets sont tolérés. L'enseignant fait preuve de discernement, avec apaisement et rappel pédagogique : à l'école, on apprend ensemble. Si le signe devient ostensible ou prosélyte, un dialogue s'ouvre avec la famille pour expliquer le cadre.\n\nLe parent accompagnateur. En sortie scolaire de maternelle, une maman portant un voile accompagne la classe ; un autre parent conteste sa présence au nom de la laïcité. Or les parents sont des usagers du service public, non des agents : ils ne sont pas soumis à la neutralité stricte des enseignants. Sa présence est donc autorisée, sauf prosélytisme ou disposition contraire du règlement intérieur. L'enseignant recadre fermement le parent protestataire en lui rappelant le droit.\n\nMixité et propos stigmatisants. En EPS ou en danse, un élève de CM1 ou de CM2 refuse un binôme avec une fille, sur ordre supposé de sa famille ou de sa religion. Égalité filles-garçons et mixité sont non négociables : l'activité se fait en binôme comme prévu, avec entretien familial si le refus persiste. À la cantine, refuser un aliment au nom d'interdits relève de la liberté individuelle ; affirmer que c'est de la nourriture d'impurs et que les autres iront en enfer doit être interrompu immédiatement : chacun est libre de ses choix, nul ne peut juger autrui.\n\nÀ retenir. Pratique individuelle libre, prosélytisme et stigmatisation interdits. Discernement, dialogue et fermeté : signes ostensibles interdits, usagers non soumis à la neutralité stricte, mixité non négociable.",
    "items": [
      {
        "title": "Signe religieux d'un élève",
        "desc": "Grande croix ou main de Fatma : loi de 2004, signes ostensibles interdits, discrets tolérés",
        "words": "discernement, dialogue avec la famille",
        "example": "« À l'école, on apprend ensemble »"
      },
      {
        "title": "Parent accompagnateur",
        "desc": "Maman voilée en sortie : usagère, pas agent public, pas de neutralité stricte",
        "words": "autorisé sauf prosélytisme ou règlement contraire",
        "example": "Recadrer le parent qui conteste, rappeler le droit"
      },
      {
        "title": "Mixité refusée",
        "desc": "Refus de binôme avec une fille en EPS ou danse : égalité et mixité non négociables",
        "words": "égalité filles-garçons",
        "example": "Activité en binôme comme prévu, entretien si persistance"
      },
      {
        "title": "Propos stigmatisants",
        "desc": "« Nourriture d'impurs, vous irez en enfer » : interrompre immédiatement",
        "words": "liberté des interdits alimentaires, jugement interdit",
        "example": "Chacun libre de ses choix, nul ne juge autrui"
      }
    ]
  }
];

const PHRASES_PITFALLS_MEMO = [
  [
    "laïcité / interdiction de croire",
    "Liberté de conscience et de culte garantie",
    "Pas une interdiction des religions"
  ],
  [
    "Combes / Briand",
    "Combes : combat anticlerical",
    "Briand : conciliation et liberté, rapporteur"
  ],
  [
    "agent / usager",
    "Agent public : neutralité stricte",
    "Parent accompagnateur : usager, pas de neutralité stricte"
  ],
  [
    "ostensible / discret",
    "Signe ostensible : interdit à l'école publique depuis 2004",
    "Signe discret : toléré"
  ],
  [
    "dispense religieuse / médicale",
    "Natation : seul un certificat médical dispense",
    "Pas de dispense sur motif religieux"
  ],
  [
    "pratique individuelle / prosélytisme",
    "Interdit alimentaire personnel : libre",
    "Propos stigmatisants : interdits"
  ],
  [
    "1905 / 2004",
    "1905 : séparation des Églises et de l'État",
    "2004 : signes ostensibles à l'école"
  ],
  [
    "dialogue / renoncement",
    "Dialoguer avec les familles, expliquer",
    "Sans jamais renoncer aux principes"
  ],
  [
    "neutralité / indifférence",
    "Neutralité : impartialité qui garantit l'égalité",
    "Pas ignorer les atteintes à la laïcité"
  ],
  [
    "2010 / laïcité scolaire",
    "2010 : dissimulation du visage, ordre public",
    "Espace public entier, pas que l'école"
  ]
];

const PHRASES_STEPS_DATA = [
  {
    "id": 1,
    "title": "Les quatre piliers",
    "subtitle": "Liberté, séparation, neutralité, égalité",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "La laïcité : quatre piliers",
        "body": "La laïcité est d'abord une garantie des libertés fondamentales : elle n'interdit pas de croire, elle protège la liberté de chacun.\n\n1. Liberté — liberté de conscience et de culte (article 1er de la loi de 1905).\n2. Séparation — autonomie stricte entre l'État et les cultes : aucun culte reconnu ni subventionné (article 2 de la loi de 1905).\n3. Neutralité — impartialité des services publics et de leurs agents : l'enseignant incarne la neutralité de l'École.\n4. Égalité — non-discrimination selon les croyances : ni privilège, ni désavantage pour ses convictions.\nRepère : la journée nationale de la laïcité à l'École est fixée au 9 décembre, date de la loi de 1905.\n\nÀ retenir : liberté, séparation, neutralité, égalité — les quatre piliers, dans cet ordre.",
        "tip": "Liberté, séparation, neutralité, égalité."
      },
      {
        "type": "qcm",
        "natureId": "lai_piliers",
        "prompt": "Lequel n'est pas un pilier de la laïcité ?",
        "options": [
          "Liberté",
          "Séparation",
          "Prosélytisme"
        ],
        "answer": 2,
        "hint": "Quatre piliers seulement.",
        "explanationRight": "Exact ! Le prosélytisme est interdit, ce n'est pas un pilier.",
        "explanationWrong": "Liberté, séparation, neutralité, égalité.",
        "testTip": "Quatre piliers."
      },
      {
        "type": "qcm",
        "natureId": "lai_piliers",
        "prompt": "La laïcité est d'abord une garantie de quoi ?",
        "options": [
          "Des libertés fondamentales",
          "De l'interdiction de croire",
          "Du budget des cultes"
        ],
        "answer": 0,
        "hint": "Émancipation.",
        "explanationRight": "Exact ! Une garantie des libertés fondamentales.",
        "explanationWrong": "Déconstruire l'idée reçue : la laïcité protège les libertés.",
        "testTip": "Laïcité = libertés."
      },
      {
        "type": "clickword",
        "natureId": "lai_piliers",
        "prompt": "Clique sur le pilier de l'impartialité des services publics :",
        "tokens": [
          "Liberté",
          "Neutralité",
          "Séparation",
          "Égalité"
        ],
        "correctIndex": 1,
        "hint": "Agents publics impartiaux.",
        "explanationRight": "Bien vu ! Neutralité des services publics.",
        "explanationWrong": "L'impartialité, c'est la neutralité.",
        "testTip": "Neutralité = impartialité."
      },
      {
        "type": "duel",
        "natureId": "lai_piliers",
        "word": "laïcité",
        "sentenceA": "L'école interdit aux élèves de croire en une religion.",
        "sentenceB": "L'école garantit la liberté de conscience et la neutralité des enseignants.",
        "prompt": "Dans quelle phrase la laïcité est-elle correctement présentée ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Garantie des libertés.",
        "explanationRight": "Exact ! Liberté de conscience et neutralité des agents.",
        "explanationWrong": "La laïcité n'interdit pas de croire.",
        "testTip": "Liberté + neutralité."
      },
      {
        "type": "qcm",
        "natureId": "lai_piliers",
        "prompt": "La journée nationale de la laïcité à l'École est fixée au...",
        "options": [
          "9 décembre",
          "14 juillet",
          "11 novembre"
        ],
        "answer": 0,
        "hint": "Date de la loi de 1905.",
        "explanationRight": "Exact ! Le 9 décembre, date de la loi de 1905.",
        "explanationWrong": "9 décembre, journée de la laïcité.",
        "testTip": "9 décembre."
      },
      {
        "type": "axes",
        "natureId": "lai_piliers",
        "sentence": "Liberté de culte ; aucun culte subventionné",
        "prompt": "Classe chaque élément :",
        "axes": [
          {
            "label": "Liberté de culte",
            "options": [
              "Pilier liberté",
              "Pilier séparation"
            ],
            "answer": 0
          },
          {
            "label": "Aucun culte subventionné",
            "options": [
              "Pilier liberté",
              "Pilier séparation"
            ],
            "answer": 1
          }
        ],
        "hint": "Croire contre financer.",
        "explanationRight": "Parfait ! Liberté d'un côté, séparation de l'autre.",
        "explanationWrong": "Liberté de culte, séparation financière.",
        "testTip": "Liberté / séparation."
      },
      {
        "type": "ardoise",
        "natureId": "lai_piliers",
        "title": "Ardoise — Quatre piliers",
        "prompt": "Écris les quatre piliers de la laïcité en 4 points numérotés, avec une phrase d'explication pour chacun : 1) la liberté ; 2) la séparation ; 3) la neutralité ; 4) l'égalité.",
        "checklist": [
          "1) Liberté : liberté de conscience et de culte, garantie par l'article 1er de 1905",
          "2) Séparation : autonomie entre l'État et les cultes, aucun culte subventionné ni reconnu (article 2)",
          "3) Neutralité : impartialité des services publics et de leurs agents",
          "4) Égalité : non-discrimination selon les croyances, ni privilège ni désavantage"
        ],
        "tip": "Récite les 4 mots dans l'ordre — liberté, séparation, neutralité, égalité — puis explique chacun."
      }
    ]
  },
  {
    "id": 2,
    "title": "Liberté de conscience",
    "subtitle": "L'article 1er de 1905",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "Liberté de conscience : croire, ne pas croire, changer",
        "body": "Croire, ne pas croire, changer ou abandonner sa religion : ce sont des libertés protégées, pas des fautes.\n\n1. Une liberté absolue — chaque individu choisit librement ses convictions philosophiques ou religieuses : c'est l'émancipation individuelle.\n2. Changer ou abandonner sa religion est aussi une liberté garantie par la loi.\n3. Le texte à citer — article 1er de la loi de 1905 : « La République assure la liberté de conscience. Elle garantit le libre exercice des cultes sous les seules restrictions édictées ci-après dans l'intérêt de l'ordre public. »\n4. La seule limite — l'ordre public : il encadre l'exercice du culte (pas de troubles, pas de prosélytisme à l'école), sans toucher à la conscience elle-même.\nCroire librement est un droit ; imposer sa religion aux autres, c'est du prosélytisme, interdit.\n\nÀ retenir : article 1er de 1905 = liberté de conscience et libre exercice des cultes, seule limite : l'ordre public.",
        "tip": "Article 1er : liberté de conscience."
      },
      {
        "type": "qcm",
        "natureId": "lai_liberte",
        "prompt": "L'article 1er de la loi de 1905 garantit...",
        "options": [
          "La liberté de conscience et le libre exercice des cultes",
          "Le budget des cultes",
          "La religion d'État"
        ],
        "answer": 0,
        "hint": "Premier article.",
        "explanationRight": "Exact ! Liberté de conscience, libre exercice des cultes.",
        "explanationWrong": "L'article 1er protège les libertés.",
        "testTip": "Article 1er = libertés."
      },
      {
        "type": "qcm",
        "natureId": "lai_liberte",
        "prompt": "Changer ou abandonner sa religion est...",
        "options": [
          "Interdit",
          "Une liberté garantie",
          "Réservé aux adultes"
        ],
        "answer": 1,
        "hint": "Émancipation individuelle.",
        "explanationRight": "Exact ! Garantie fondamentale de l'émancipation.",
        "explanationWrong": "Choisir, changer, abandonner : libertés protégées.",
        "testTip": "Changer = liberté."
      },
      {
        "type": "clickword",
        "natureId": "lai_liberte",
        "prompt": "Clique sur la seule limite prévue à l'article 1er :",
        "tokens": [
          "L'ordre public",
          "L'avis des voisins",
          "La tradition",
          "Le calendrier"
        ],
        "correctIndex": 0,
        "hint": "Restrictions édictées.",
        "explanationRight": "Bien vu ! Les restrictions de l'ordre public.",
        "explanationWrong": "Seule limite : l'intérêt de l'ordre public.",
        "testTip": "Limite : ordre public."
      },
      {
        "type": "duel",
        "natureId": "lai_liberte",
        "word": "liberté",
        "sentenceA": "Chaque élève choisit librement ses convictions, l'enseignant reste neutre.",
        "sentenceB": "L'enseignant explique en classe pourquoi sa religion est la vraie.",
        "prompt": "Dans quelle phrase la liberté de conscience est-elle respectée ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Neutralité de l'enseignant.",
        "explanationRight": "Exact ! Liberté des élèves, neutralité du maître.",
        "explanationWrong": "La phrase B est du prosélytisme, interdit.",
        "testTip": "Liberté + neutralité."
      },
      {
        "type": "qcm",
        "natureId": "lai_liberte",
        "prompt": "La liberté de conscience concerne les convictions...",
        "options": [
          "Philosophiques ou religieuses",
          "Uniquement sportives",
          "Uniquement politiques"
        ],
        "answer": 0,
        "hint": "Philosophiques ou religieuses.",
        "explanationRight": "Exact ! Convictions philosophiques ou religieuses.",
        "explanationWrong": "Conscience : philosophique et religieux.",
        "testTip": "Conscience = convictions."
      },
      {
        "type": "axes",
        "natureId": "lai_liberte",
        "sentence": "Croire librement ; imposer sa religion en classe",
        "prompt": "Classe chaque attitude :",
        "axes": [
          {
            "label": "Croire librement",
            "options": [
              "Liberté garantie",
              "Prosélytisme interdit"
            ],
            "answer": 0
          },
          {
            "label": "Imposer sa religion",
            "options": [
              "Liberté garantie",
              "Prosélytisme interdit"
            ],
            "answer": 1
          }
        ],
        "hint": "Liberté contre imposition.",
        "explanationRight": "Parfait ! Liberté garantie, prosélytisme interdit.",
        "explanationWrong": "Croire est libre, imposer est interdit.",
        "testTip": "Croire oui, imposer non."
      },
      {
        "type": "ardoise",
        "natureId": "lai_liberte",
        "title": "Ardoise — Article 1er",
        "prompt": "Écris en 4 points numérotés : 1) le début de l'article 1er de la loi de 1905 ; 2) la suite de l'article 1er ; 3) la seule limite prévue ; 4) l'explication en une phrase : quelles libertés sont protégées ?",
        "checklist": [
          "1) « La République assure la liberté de conscience »",
          "2) « Elle garantit le libre exercice des cultes »",
          "3) Seule limite : les restrictions édictées dans l'intérêt de l'ordre public",
          "4) Explication : croire, ne pas croire, changer ou abandonner sa religion sont des libertés protégées"
        ],
        "tip": "Cite l'article 1er en deux temps : assurer la conscience, garantir l'exercice — puis la limite."
      }
    ]
  },
  {
    "id": 3,
    "title": "Séparation et neutralité",
    "subtitle": "Articles 2 et devoir des agents",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "Séparation et neutralité : ni subvention, ni prosélytisme",
        "body": "L'État ne finance aucun culte, et ses agents ne montrent aucune conviction : deux règles, deux articles à ne pas confondre.\n\n1. La séparation — article 2 de la loi de 1905 : l'État ne reconnaît et ne subventionne aucun culte ; fin de la reconnaissance officielle et du budget des cultes.\n2. L'indépendance mutuelle — le politique ne s'immisce pas dans le dogme, le religieux n'édicte pas la loi civile : ni tutelle, ni persécution.\n3. La neutralité des agents — les agents publics, dont l'enseignant en classe, observent une stricte neutralité philosophique, religieuse et politique.\nConcrètement : aucun signe d'appartenance convictionnelle en service, prosélytisme interdit.\n4. Le cas des parents — un parent accompagnateur est un usager du service public, pas un agent : il n'est pas soumis à la neutralité stricte et reste autorisé, sauf prosélytisme.\n\nÀ retenir : article 2 = séparation ; agent public = neutralité stricte ; parent = usager, autorisé sauf prosélytisme.",
        "tip": "Séparation et neutralité des agents."
      },
      {
        "type": "qcm",
        "natureId": "lai_separation",
        "prompt": "Selon l'article 2 de 1905, l'État...",
        "options": [
          "Subventionne tous les cultes",
          "Ne subventionne aucun culte",
          "Reconnaît une religion officielle"
        ],
        "answer": 1,
        "hint": "Fin du budget des cultes.",
        "explanationRight": "Exact ! Aucun culte subventionné ni reconnu.",
        "explanationWrong": "Article 2 : séparation financière et officielle.",
        "testTip": "Article 2 = pas de subvention."
      },
      {
        "type": "qcm",
        "natureId": "lai_separation",
        "prompt": "Un enseignant en classe doit observer...",
        "options": [
          "Une stricte neutralité",
          "Ses convictions personnelles",
          "Le prosélytisme discret"
        ],
        "answer": 0,
        "hint": "Agent public.",
        "explanationRight": "Exact ! Neutralité philosophique, religieuse et politique.",
        "explanationWrong": "L'enseignant incarne la neutralité de l'École.",
        "testTip": "Enseignant = neutralité."
      },
      {
        "type": "clickword",
        "natureId": "lai_separation",
        "prompt": "Clique sur ce qui est interdit à un enseignant en service :",
        "tokens": [
          "Porter un signe d'appartenance convictionnelle",
          "Enseigner les programmes",
          "Accueillir tous les élèves",
          "Afficher la charte"
        ],
        "correctIndex": 0,
        "hint": "Neutralité stricte.",
        "explanationRight": "Bien vu ! Aucun signe convictionnel pour les agents.",
        "explanationWrong": "Neutralité stricte des agents publics.",
        "testTip": "Pas de signe pour l'agent."
      },
      {
        "type": "duel",
        "natureId": "lai_separation",
        "word": "neutralité",
        "sentenceA": "La maman voilée accompagne la sortie scolaire comme parent.",
        "sentenceB": "L'enseignante porte un signe religieux en classe devant ses élèves.",
        "prompt": "Dans quelle phrase la neutralité est-elle respectée ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Usagère contre agente.",
        "explanationRight": "Exact ! Parent usager, pas soumis à la neutralité stricte.",
        "explanationWrong": "L'enseignante, agente publique, doit être neutre.",
        "testTip": "Parent usager, enseignant neutre."
      },
      {
        "type": "qcm",
        "natureId": "lai_separation",
        "prompt": "L'indépendance mutuelle signifie que le pouvoir religieux...",
        "options": [
          "N'édicte pas la loi civile",
          "Fixe les programmes scolaires",
          "Nomme les enseignants"
        ],
        "answer": 0,
        "hint": "Autonomie réciproque.",
        "explanationRight": "Exact ! Le religieux n'édicte pas la loi civile.",
        "explanationWrong": "Ni le politique dans le dogme, ni le religieux dans la loi.",
        "testTip": "Indépendance mutuelle."
      },
      {
        "type": "axes",
        "natureId": "lai_separation",
        "sentence": "Enseignant en service ; parent accompagnateur",
        "prompt": "Classe chaque statut :",
        "axes": [
          {
            "label": "Enseignant",
            "options": [
              "Agent public, neutralité stricte",
              "Usager du service public"
            ],
            "answer": 0
          },
          {
            "label": "Parent accompagnateur",
            "options": [
              "Agent public, neutralité stricte",
              "Usager du service public"
            ],
            "answer": 1
          }
        ],
        "hint": "Agent contre usager.",
        "explanationRight": "Parfait ! Agent neutre, parent usager.",
        "explanationWrong": "Distinction essentielle dans les cas pratiques.",
        "testTip": "Agent / usager."
      },
      {
        "type": "ardoise",
        "natureId": "lai_separation",
        "title": "Ardoise — Séparation",
        "prompt": "Écris en 4 points numérotés : 1) l'article 2 de la loi de 1905 ; 2) l'indépendance mutuelle du politique et du religieux ; 3) la neutralité des agents publics ; 4) pourquoi les parents accompagnateurs ne sont pas concernés de la même façon.",
        "checklist": [
          "1) Article 2 de 1905 : aucun culte reconnu ni subventionné, fin du budget des cultes",
          "2) Indépendance mutuelle : le politique hors du dogme, le religieux hors de la loi civile",
          "3) Agents publics : neutralité stricte, aucun signe convictionnel en service, pas de prosélytisme",
          "4) Parents : usagers, pas agents, donc autorisés sauf prosélytisme"
        ],
        "tip": "Oppose les deux statuts : l'agent, neutre ; le parent, usager."
      }
    ]
  },
  {
    "id": 4,
    "title": "1905 : Combes contre Briand",
    "subtitle": "Le compromis libéral",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 4",
        "title": "1905 : Combes contre Briand, le compromis libéral",
        "body": "La loi de 1905 n'est pas une loi contre les religions : c'est le compromis libéral d'Aristide Briand qui l'emporte sur la laïcité de combat.\n\n1. Le contexte — une France divisée : rupture avec le Vatican, querelles des congrégations, affrontement à la Chambre.\n2. Émile Combes — la laïcité de combat : anticléricalisme, volonté de soumettre l'Église à l'État.\n3. Aristide Briand, rapporteur de la loi — la conciliation : liberté, libre exercice des cultes, sans persécution ni tutelle.\n4. Le résultat — le texte de Briand l'emporte : une loi de liberté qui garantit la paix civile.\nL'esprit originel de 1905 : émancipation, liberté et cohésion nationale.\n\nÀ retenir : Combes = combat anticlérical ; Briand, rapporteur = conciliation et liberté. C'est Briand qui gagne.",
        "tip": "Briand l'emporte : loi de liberté."
      },
      {
        "type": "qcm",
        "natureId": "lai_histoire",
        "prompt": "Le rapporteur de la loi de 1905, partisan de la conciliation, est...",
        "options": [
          "Émile Combes",
          "Aristide Briand",
          "Patrick Weil"
        ],
        "answer": 1,
        "hint": "Texte libéral.",
        "explanationRight": "Exact ! Aristide Briand, rapporteur de la loi.",
        "explanationWrong": "Briand : conciliation et liberté.",
        "testTip": "Briand = conciliation."
      },
      {
        "type": "qcm",
        "natureId": "lai_histoire",
        "prompt": "Émile Combes défendait une laïcité...",
        "options": [
          "De combat, anticléricale",
          "De conciliation",
          "Indifférente"
        ],
        "answer": 0,
        "hint": "Soumettre l'Église à l'État.",
        "explanationRight": "Exact ! Laïcité de combat, confrontation.",
        "explanationWrong": "Combes contre Briand : combat contre conciliation.",
        "testTip": "Combes = combat."
      },
      {
        "type": "clickword",
        "natureId": "lai_histoire",
        "prompt": "Clique sur le résultat des débats de 1905 :",
        "tokens": [
          "Le compromis libéral de Briand",
          "L'éradication des religions",
          "Une religion d'État",
          "Le budget des cultes"
        ],
        "correctIndex": 0,
        "hint": "Paix civile.",
        "explanationRight": "Bien vu ! Une loi de liberté qui garantit la paix civile.",
        "explanationWrong": "Le rapport Briand l'emporte.",
        "testTip": "Compromis de Briand."
      },
      {
        "type": "duel",
        "natureId": "lai_histoire",
        "word": "1905",
        "sentenceA": "Soumettre l'Église à l'État et affaiblir l'institution catholique.",
        "sentenceB": "Garantir le libre exercice des cultes sans persécution ni tutelle.",
        "prompt": "Dans quelle phrase reconnaît-on la vision de Briand ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Liberté sans tutelle.",
        "explanationRight": "Exact ! Briand : liberté, conciliation, tolérance.",
        "explanationWrong": "La phrase A est la vision de Combes.",
        "testTip": "Briand = liberté."
      },
      {
        "type": "qcm",
        "natureId": "lai_histoire",
        "prompt": "L'esprit originel de la loi de 1905, c'est un principe...",
        "options": [
          "D'émancipation, de liberté et de cohésion nationale",
          "D'interdiction des cultes",
          "De financement des Églises"
        ],
        "answer": 0,
        "hint": "Retour au texte de 1905.",
        "explanationRight": "Exact ! Émancipation, liberté, cohésion nationale.",
        "explanationWrong": "Comprendre l'esprit originel du texte.",
        "testTip": "Émancipation, liberté, cohésion."
      },
      {
        "type": "axes",
        "natureId": "lai_histoire",
        "sentence": "Anticléricalisme de combat ; conciliation et tolérance mutuelle",
        "prompt": "Classe chaque vision :",
        "axes": [
          {
            "label": "Combat anticlerical",
            "options": [
              "Émile Combes",
              "Aristide Briand"
            ],
            "answer": 0
          },
          {
            "label": "Conciliation",
            "options": [
              "Émile Combes",
              "Aristide Briand"
            ],
            "answer": 1
          }
        ],
        "hint": "Deux hommes, deux visions.",
        "explanationRight": "Parfait ! Combes le combat, Briand la conciliation.",
        "explanationWrong": "Opposition fondatrice de 1905.",
        "testTip": "Combes / Briand."
      },
      {
        "type": "ardoise",
        "natureId": "lai_histoire",
        "title": "Ardoise — 1905",
        "prompt": "Écris un paragraphe argumenté en 4 points numérotés sur les débats de 1905 : 1) le contexte ; 2) la vision d'Émile Combes ; 3) la vision d'Aristide Briand ; 4) le compromis final et son esprit.",
        "checklist": [
          "1) Contexte : France divisée, rupture avec le Vatican, querelles des congrégations",
          "2) Combes : laïcité de combat, anticléricalisme, soumettre l'Église à l'État",
          "3) Briand, rapporteur : conciliation, liberté, libre exercice des cultes sans persécution ni tutelle",
          "4) Résultat : loi de liberté, paix civile ; esprit originel : émancipation, liberté, cohésion nationale"
        ],
        "tip": "Deux hommes, deux visions, un résultat : contexte → Combes → Briand → compromis."
      }
    ]
  },
  {
    "id": 5,
    "title": "Les grandes étapes législatives",
    "subtitle": "1905, 1958, 2004, 2010",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "La laïcité en quatre dates : 1905, 1958, 2004, 2010",
        "body": "Quatre dates, quatre contenus différents : le piège est de les confondre, surtout 1905 et 2004.\n\n1. 1905, le 9 décembre — loi de séparation des Églises et de l'État, l'acte fondateur.\nC'est aussi la journée nationale de la laïcité à l'École.\n2. 1958 — Constitution de la Ve République, article 1er : la France est une République « indivisible, laïque, démocratique et sociale ». La laïcité devient constitutionnelle.\n3. 2004, le 15 mars — loi sur les signes ostensibles dans les écoles, collèges et lycées publics ; les signes discrets restent tolérés.\n4. 2010 — loi interdisant la dissimulation du visage dans l'espace public, au nom de la sécurité et de l'ordre public ; elle concerne l'espace public entier, pas seulement l'école.\n\nÀ retenir : 1905 sépare l'État et les cultes ; 2004 encadre les signes des élèves à l'école publique.",
        "tip": "1905, 1958, 2004, 2010."
      },
      {
        "type": "qcm",
        "natureId": "lai_lois",
        "prompt": "La loi sur les signes ostensibles à l'école date du...",
        "options": [
          "15 mars 2004",
          "9 décembre 1905",
          "4 octobre 1958"
        ],
        "answer": 0,
        "hint": "Écoles, collèges, lycées publics.",
        "explanationRight": "Exact ! Loi du 15 mars 2004.",
        "explanationWrong": "2004 : signes ostensibles des élèves.",
        "testTip": "2004 = signes ostensibles."
      },
      {
        "type": "qcm",
        "natureId": "lai_lois",
        "prompt": "L'article 1er de la Constitution de 1958 déclare la France République...",
        "options": [
          "Indivisible, laïque, démocratique et sociale",
          "Monarchique et religieuse",
          "Fédérale et neutre"
        ],
        "answer": 0,
        "hint": "Quatre adjectifs.",
        "explanationRight": "Exact ! Indivisible, laïque, démocratique et sociale.",
        "explanationWrong": "Formule constitutionnelle à connaître par cœur.",
        "testTip": "Indivisible, laïque, démocratique, sociale."
      },
      {
        "type": "clickword",
        "natureId": "lai_lois",
        "prompt": "Clique sur la loi de 2010 :",
        "tokens": [
          "Interdiction de la dissimulation du visage",
          "Séparation des Églises et de l'État",
          "Signes ostensibles à l'école",
          "Constitution de la Ve République"
        ],
        "correctIndex": 0,
        "hint": "Espace public.",
        "explanationRight": "Bien vu ! Dissimulation du visage, sécurité et ordre public.",
        "explanationWrong": "2010 concerne l'espace public entier.",
        "testTip": "2010 = visage dissimulé."
      },
      {
        "type": "duel",
        "natureId": "lai_lois",
        "word": "dates",
        "sentenceA": "1905 : loi sur les signes ostensibles à l'école.",
        "sentenceB": "1905 : loi de séparation des Églises et de l'État.",
        "prompt": "Dans quelle phrase la date est-elle juste ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Acte fondateur.",
        "explanationRight": "Exact ! 1905, séparation des Églises et de l'État.",
        "explanationWrong": "Les signes ostensibles, c'est 2004.",
        "testTip": "1905 séparation, 2004 signes."
      },
      {
        "type": "qcm",
        "natureId": "lai_piliers",
        "prompt": "Rappel : le pilier qui interdit de privilégier un élève pour ses croyances est...",
        "options": [
          "L'égalité",
          "La séparation",
          "La liberté"
        ],
        "answer": 0,
        "hint": "Non-discrimination.",
        "explanationRight": "Exact ! Égalité, non-discrimination selon les croyances.",
        "explanationWrong": "Citoyenneté commune, même loi pour tous.",
        "testTip": "Égalité = non-discrimination."
      },
      {
        "type": "axes",
        "natureId": "lai_lois",
        "sentence": "Séparation des Églises et de l'État ; signes ostensibles à l'école",
        "prompt": "Classe chaque loi :",
        "axes": [
          {
            "label": "Séparation",
            "options": [
              "1905",
              "2004"
            ],
            "answer": 0
          },
          {
            "label": "Signes ostensibles",
            "options": [
              "1905",
              "2004"
            ],
            "answer": 1
          }
        ],
        "hint": "Deux dates à ne pas confondre.",
        "explanationRight": "Parfait ! 1905 séparation, 2004 signes ostensibles.",
        "explanationWrong": "Dates fondatrices de la laïcité.",
        "testTip": "1905 / 2004."
      },
      {
        "type": "ardoise",
        "natureId": "lai_lois",
        "title": "Ardoise — Quatre dates",
        "prompt": "Écris les quatre étapes législatives en 4 points numérotés, avec pour chacune la date exacte et son contenu : 1) 1905 ; 2) 1958 ; 3) 2004 ; 4) 2010.",
        "checklist": [
          "1) 1905, 9 décembre : séparation des Églises et de l'État",
          "2) 1958 : Constitution, article 1er, République indivisible, laïque, démocratique et sociale",
          "3) 2004, 15 mars : signes ostensibles interdits à l'école publique, signes discrets tolérés",
          "4) 2010 : dissimulation du visage interdite dans l'espace public, ordre public"
        ],
        "tip": "Pour chaque date, écris le couple date + contenu : ne donne jamais une date seule."
      }
    ]
  },
  {
    "id": 6,
    "title": "Charte, vademecum, signalement",
    "subtitle": "Les outils de l'enseignant",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 6",
        "title": "Charte, vademecum, signalement : ne jamais rester isolé",
        "body": "Face à une situation de laïcité, l'enseignant ne tranche pas seul : il s'appuie sur des textes et sur une équipe.\n\n1. La charte de la laïcité à l'École — un texte explicatif de 15 articles, affiché de manière visible à l'entrée de toutes les écoles, pour faire comprendre les principes.\n2. Le vademecum de la laïcité — le guide opérationnel Éduscol : des réponses juridiques et pratiques aux situations d'école, à consulter avant de trancher un cas.\n3. Le signalement — en cas d'atteinte au principe de laïcité : signaler, s'appuyer sur la direction et l'IEN, et sur l'équipe académique Valeurs de la République.\n4. La posture — dialoguer avec les familles sans renoncer aux principes, travailler en équipe.\nLes trois leviers à retenir : charte, partenariat avec les familles, travail d'équipe.\n\nÀ retenir : charte affichée, vademecum consulté, signalement si atteinte — et jamais rester isolé.",
        "tip": "Charte, vademecum, signalement, équipe."
      },
      {
        "type": "qcm",
        "natureId": "lai_outils",
        "prompt": "La charte de la laïcité à l'École compte...",
        "options": [
          "15 articles",
          "4 articles",
          "100 articles"
        ],
        "answer": 0,
        "hint": "Affichée à l'entrée.",
        "explanationRight": "Exact ! 15 articles accessibles à tous.",
        "explanationWrong": "Charte affichée de manière visible à l'entrée.",
        "testTip": "Charte : 15 articles."
      },
      {
        "type": "qcm",
        "natureId": "lai_outils",
        "prompt": "Le vademecum de la laïcité est un guide...",
        "options": [
          "Opérationnel, juridique et pratique",
          "De recettes",
          "Historique seulement"
        ],
        "answer": 0,
        "hint": "Éduscol.",
        "explanationRight": "Exact ! Réponses juridiques et pratiques aux situations d'école.",
        "explanationWrong": "Guide opérationnel Éduscol.",
        "testTip": "Vademecum = guide pratique."
      },
      {
        "type": "clickword",
        "natureId": "lai_outils",
        "prompt": "Clique sur le bon réflexe face à une atteinte à la laïcité :",
        "tokens": [
          "Signaler et s'appuyer sur la direction et l'IEN",
          "Rester isolé et ne rien dire",
          "Céder à la demande",
          "Punir sans dialogue"
        ],
        "correctIndex": 0,
        "hint": "Travail d'équipe.",
        "explanationRight": "Bien vu ! Ne jamais rester isolé.",
        "explanationWrong": "Direction, IEN, équipe académique.",
        "testTip": "Signaler, équipe."
      },
      {
        "type": "duel",
        "natureId": "lai_outils",
        "word": "outils",
        "sentenceA": "Je consulte le vademecum avant de répondre à la famille.",
        "sentenceB": "Je tranche seul, sans texte de référence, au feeling.",
        "prompt": "Dans quelle phrase la posture professionnelle est-elle juste ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "S'appuyer sur les textes.",
        "explanationRight": "Exact ! Maîtriser la charte et les ressources.",
        "explanationWrong": "S'appuyer sur les textes et l'équipe.",
        "testTip": "Textes et équipe."
      },
      {
        "type": "qcm",
        "natureId": "lai_outils",
        "prompt": "Les trois leviers pour réussir face à un jury ou en situation sont...",
        "options": [
          "Charte, partenariat familles, travail d'équipe",
          "Punition, exclusion, silence",
          "Improvisation, hasard, autorité"
        ],
        "answer": 0,
        "hint": "Synthèse du cours.",
        "explanationRight": "Exact ! Charte, familles, équipe.",
        "explanationWrong": "Dialogue sans renoncer aux principes.",
        "testTip": "Charte, familles, équipe."
      },
      {
        "type": "axes",
        "natureId": "lai_outils",
        "sentence": "Texte affiché à l'entrée de l'école ; guide de réponses pratiques",
        "prompt": "Classe chaque outil :",
        "axes": [
          {
            "label": "Texte affiché",
            "options": [
              "Charte de la laïcité",
              "Vademecum"
            ],
            "answer": 0
          },
          {
            "label": "Guide pratique",
            "options": [
              "Charte de la laïcité",
              "Vademecum"
            ],
            "answer": 1
          }
        ],
        "hint": "Affichage contre guide.",
        "explanationRight": "Parfait ! Charte affichée, vademecum consulté.",
        "explanationWrong": "Deux outils complémentaires.",
        "testTip": "Charte / vademecum."
      },
      {
        "type": "ardoise",
        "natureId": "lai_outils",
        "title": "Ardoise — Outils",
        "prompt": "Écris en 4 points numérotés les outils et la posture de l'enseignant face à une situation de laïcité : 1) la charte ; 2) le vademecum ; 3) le signalement et l'équipe d'appui ; 4) la posture à tenir avec les familles et les collègues.",
        "checklist": [
          "1) Charte de la laïcité à l'École : 15 articles, affichée de manière visible à l'entrée",
          "2) Vademecum Éduscol : guide opérationnel, réponses juridiques et pratiques",
          "3) Signalement d'une atteinte à la laïcité : direction, IEN, équipe académique Valeurs de la République",
          "4) Posture : dialogue avec les familles sans renoncer aux principes, travail d'équipe, jamais isolé"
        ],
        "tip": "Trois outils puis une posture : charte, vademecum, signalement — et l'équipe."
      }
    ]
  },
  {
    "id": 7,
    "title": "Cas pratiques : enseignements obligatoires",
    "subtitle": "Musique et natation",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 7",
        "title": "Enseignements obligatoires : pas d'enseignement à la carte",
        "body": "Les programmes s'imposent à tous les élèves : on dialogue avec la famille, mais on ne renonce pas au principe.\n\nCas 1 — Refus de musique (CE2-CM1) : des parents refusent que leur enfant chante, pour convictions religieuses.\n• L'éducation musicale est obligatoire, inscrite au Code de l'éducation : pas d'enseignement à la carte.\n• D'abord un entretien avec la famille : expliquer le projet pédagogique.\n• Si le refus persiste : informer le directeur et l'IEN.\n\nCas 2 — Dispense de natation (CP-CE1) : demande d'exemption ou de tenue couvrante intégrale.\n• Seul un certificat médical d'inaptitude dispense du cycle piscine ; pas de dispense sur motif religieux, un mot des parents ne suffit pas.\n• Les tenues sont régies par le règlement de la piscine et de l'école : hygiène et sécurité, cadre commun à tous.\n\nÀ retenir : obligatoire pour tous, dialogue sans renoncer ; pour la natation, seul le certificat médical dispense.",
        "tip": "Obligatoire pour tous, dialogue sans renoncer."
      },
      {
        "type": "qcm",
        "natureId": "lai_cas_enseignement",
        "prompt": "Des parents refusent que leur enfant chante, pour convictions religieuses. L'éducation musicale est...",
        "options": [
          "Optionnelle",
          "Obligatoire, inscrite au Code de l'éducation",
          "Réservée aux volontaires"
        ],
        "answer": 1,
        "hint": "Pas d'enseignement à la carte.",
        "explanationRight": "Exact ! Enseignement obligatoire pour tous.",
        "explanationWrong": "Expliquer le projet pédagogique, sans céder sur le principe.",
        "testTip": "Musique obligatoire."
      },
      {
        "type": "qcm",
        "natureId": "lai_cas_enseignement",
        "prompt": "Pour dispenser un élève du cycle piscine, il faut...",
        "options": [
          "Un mot des parents",
          "Un certificat médical d'inaptitude",
          "Un motif religieux"
        ],
        "answer": 1,
        "hint": "Sécurité et obligation scolaire.",
        "explanationRight": "Exact ! Seul un certificat médical dispense.",
        "explanationWrong": "Pas de dispense sur motif religieux.",
        "testTip": "Certificat médical seulement."
      },
      {
        "type": "clickword",
        "natureId": "lai_cas_enseignement",
        "prompt": "Clique sur la bonne démarche si le refus de musique persiste :",
        "tokens": [
          "Informer le directeur et l'IEN",
          "Supprimer la musique pour toute la classe",
          "Ignorer la famille",
          "Exclure l'élève"
        ],
        "correctIndex": 0,
        "hint": "Travail d'équipe.",
        "explanationRight": "Bien vu ! Directeur et IEN informés directement.",
        "explanationWrong": "Entretien d'abord, puis direction et IEN.",
        "testTip": "Directeur et IEN."
      },
      {
        "type": "duel",
        "natureId": "lai_cas_enseignement",
        "word": "obligation",
        "sentenceA": "Entretien avec la famille pour expliquer le projet, activité maintenue pour l'enfant.",
        "sentenceB": "Dispense accordée à l'enfant pour éviter tout conflit.",
        "prompt": "Dans quelle phrase la posture est-elle juste ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Dialogue sans renoncer.",
        "explanationRight": "Exact ! Dialoguer, expliquer, maintenir le principe.",
        "explanationWrong": "Céder crée un enseignement à la carte.",
        "testTip": "Dialoguer, maintenir."
      },
      {
        "type": "qcm",
        "natureId": "lai_cas_enseignement",
        "prompt": "Les tenues de piscine sont régies par...",
        "options": [
          "Le règlement de la piscine et de l'école",
          "Chaque famille librement",
          "La charte de la laïcité seule"
        ],
        "answer": 0,
        "hint": "Hygiène et sécurité.",
        "explanationRight": "Exact ! Règlement, hygiène et sécurité pour tous.",
        "explanationWrong": "Cadre commun, sans exception religieuse.",
        "testTip": "Règlement piscine."
      },
      {
        "type": "axes",
        "natureId": "lai_cas_enseignement",
        "sentence": "Refus de chant ; demande de dispense de piscine",
        "prompt": "Classe chaque réponse :",
        "axes": [
          {
            "label": "Refus de chant",
            "options": [
              "Enseignement obligatoire, entretien famille",
              "Certificat médical exigé"
            ],
            "answer": 0
          },
          {
            "label": "Dispense piscine",
            "options": [
              "Enseignement obligatoire, entretien famille",
              "Certificat médical exigé"
            ],
            "answer": 1
          }
        ],
        "hint": "Deux cas, deux cadres.",
        "explanationRight": "Parfait ! Obligation d'un côté, certificat médical de l'autre.",
        "explanationWrong": "Deux cas pratiques à ne pas confondre.",
        "testTip": "Musique / natation."
      },
      {
        "type": "ardoise",
        "natureId": "lai_cas_enseignement",
        "title": "Ardoise — Cas musique et natation",
        "prompt": "Écris la réponse professionnelle en 4 points numérotés : d'abord le refus de musique, ensuite la natation. 1) le principe pour la musique ; 2) la première démarche auprès de la famille ; 3) si le refus persiste ; 4) la règle pour la dispense de natation et les tenues.",
        "checklist": [
          "1) Musique : enseignement obligatoire, Code de l'éducation, pas d'enseignement à la carte",
          "2) Entretien avec la famille : expliquer le projet pédagogique, dialoguer sans renoncer",
          "3) Si le refus persiste : informer le directeur et l'IEN",
          "4) Natation : seul un certificat médical d'inaptitude dispense ; tenues selon le règlement de la piscine et de l'école, hygiène et sécurité"
        ],
        "tip": "Musique en trois temps — principe, entretien, direction et IEN — puis la règle natation."
      }
    ]
  },
  {
    "id": 8,
    "title": "Cas pratiques : vie de l'école",
    "subtitle": "Signe, parent, mixité, cantine",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 8",
        "title": "Vie de l'école : distinguer pratique libre et prosélytisme",
        "body": "La règle qui tranche les cas pratiques : la pratique individuelle est libre, le prosélytisme et le jugement des autres sont interdits.\n\n1. Le signe d'un élève — loi de 2004 : les signes ostensibles sont interdits à l'école publique (ex. grande croix, main de Fatma bien visible), les signes discrets sont tolérés (ex. petite médaille).\nRéponse : discernement, apaisement, dialogue avec la famille.\n2. Le parent accompagnateur — une maman voilée en sortie est une usagère, pas un agent public : autorisée, sauf prosélytisme.\nSi un autre parent conteste sa présence : le recadrer et rappeler le droit.\n3. La mixité refusée — un élève refuse un binôme avec une fille en EPS ou en danse : l'égalité filles-garçons et la mixité sont non négociables.\nRéponse : le binôme est maintenu, activité comme prévu, entretien si le refus persiste.\n4. Les propos à la cantine — ne pas manger un aliment est une pratique libre ; dire « nourriture d'impurs, vous irez en enfer » est une stigmatisation : interrompre les propos immédiatement.\nChacun est libre de ses choix, nul ne juge autrui.\n\nÀ retenir : pratique libre, oui ; prosélytisme, refus de mixité et propos stigmatisants, non.",
        "tip": "Pratique libre, prosélytisme et jugement interdits."
      },
      {
        "type": "qcm",
        "natureId": "lai_cas_vie_ecole",
        "prompt": "Un élève porte une petite médaille discrète. Selon la loi de 2004...",
        "options": [
          "Les signes discrets sont tolérés",
          "Tout signe est interdit",
          "Seuls les enseignants peuvent en porter"
        ],
        "answer": 0,
        "hint": "Discernement.",
        "explanationRight": "Exact ! Ostensible interdit, discret toléré.",
        "explanationWrong": "Discernement et apaisement.",
        "testTip": "Discret toléré."
      },
      {
        "type": "qcm",
        "natureId": "lai_cas_vie_ecole",
        "prompt": "Un élève refuse un binôme avec une fille en danse. L'enseignant...",
        "options": [
          "Cède pour éviter le conflit",
          "Maintient le binôme, mixité non négociable",
          "Supprime la danse"
        ],
        "answer": 1,
        "hint": "Égalité filles-garçons.",
        "explanationRight": "Exact ! Égalité et mixité non négociables.",
        "explanationWrong": "Activité comme prévu, entretien si persistance.",
        "testTip": "Mixité non négociable."
      },
      {
        "type": "clickword",
        "natureId": "lai_cas_vie_ecole",
        "prompt": "Clique sur la réaction juste face à « nourriture d'impurs, vous irez en enfer » :",
        "tokens": [
          "Interrompre les propos stigmatisants immédiatement",
          "Laisser dire, c'est une opinion",
          "Interdire l'aliment à tous",
          "Punir toute la classe"
        ],
        "correctIndex": 0,
        "hint": "Stigmatisation interdite.",
        "explanationRight": "Bien vu ! Interdit alimentaire personnel libre, jugement interdit.",
        "explanationWrong": "Chacun libre, nul ne juge autrui.",
        "testTip": "Interrompre la stigmatisation."
      },
      {
        "type": "duel",
        "natureId": "lai_cas_vie_ecole",
        "word": "parent",
        "sentenceA": "Un parent conteste la présence d'une maman voilée en sortie : l'enseignant rappelle le droit.",
        "sentenceB": "L'enseignant demande à la maman voilée de ne pas accompagner la sortie.",
        "prompt": "Dans quelle phrase la posture est-elle juste ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Usagère, pas agente.",
        "explanationRight": "Exact ! Parent usager, autorisé sauf prosélytisme.",
        "explanationWrong": "Recadrer le parent protestataire, rappeler le droit.",
        "testTip": "Parent usager autorisé."
      },
      {
        "type": "qcm",
        "natureId": "lai_histoire",
        "prompt": "Rappel : le rapporteur de la loi de 1905 est...",
        "options": [
          "Aristide Briand",
          "Émile Combes",
          "Jules Ferry"
        ],
        "answer": 0,
        "hint": "Conciliation.",
        "explanationRight": "Exact ! Aristide Briand.",
        "explanationWrong": "Briand, laïcité de conciliation et de liberté.",
        "testTip": "Briand rapporteur."
      },
      {
        "type": "axes",
        "natureId": "lai_cas_vie_ecole",
        "sentence": "Ne pas manger un aliment ; traiter les autres d'impurs",
        "prompt": "Classe chaque attitude :",
        "axes": [
          {
            "label": "Ne pas manger",
            "options": [
              "Pratique individuelle libre",
              "Prosélytisme ou stigmatisation"
            ],
            "answer": 0
          },
          {
            "label": "Traiter d'impurs",
            "options": [
              "Pratique individuelle libre",
              "Prosélytisme ou stigmatisation"
            ],
            "answer": 1
          }
        ],
        "hint": "Pratique contre jugement.",
        "explanationRight": "Parfait ! Pratique libre, stigmatisation interdite.",
        "explanationWrong": "Distinction centrale des cas pratiques.",
        "testTip": "Pratique / stigmatisation."
      },
      {
        "type": "ardoise",
        "natureId": "lai_cas_vie_ecole",
        "title": "Ardoise — Quatre cas",
        "prompt": "Écris la réponse professionnelle pour 4 cas, en points numérotés : 1) un élève porte un signe religieux ; 2) un parent accompagnateur porte un voile en sortie ; 3) un élève refuse un binôme mixte ; 4) des propos stigmatisants à la cantine.",
        "checklist": [
          "1) Signe : ostensible interdit depuis 2004, discret toléré ; discernement et dialogue avec la famille",
          "2) Parent : usager, pas agent, autorisé sauf prosélytisme ; rappeler le droit si contestation",
          "3) Mixité : égalité filles-garçons non négociable, binôme maintenu, entretien si persistance",
          "4) Cantine : interdit alimentaire personnel libre, mais propos stigmatisants interrompus immédiatement"
        ],
        "tip": "Pour chaque cas : la règle de droit d'abord, la réponse professionnelle ensuite."
      }
    ]
  }
];

const PHRASES_EXAM_BANK_L2 = [
  {
    "natureId": "lai_piliers",
    "sentence": "Liberté, séparation, neutralité, égalité.",
    "target": "neutralité",
    "prompt": "Ces quatre termes désignent quoi ?",
    "options": [
      "Les symboles de la République",
      "Les quatre piliers de la laïcité",
      "Les époques de la musique",
      "Les cycles d'enseignement"
    ],
    "answer": 1,
    "hint": "Piliers.",
    "expRight": "Les quatre piliers de la laïcité.",
    "expWrong": "Liberté, séparation, neutralité, égalité.",
    "testTip": "Quatre piliers."
  },
  {
    "natureId": "lai_liberte",
    "sentence": "La République assure la liberté de conscience.",
    "target": "liberté de conscience",
    "prompt": "Cette phrase est tirée de quel texte ?",
    "options": [
      "Article 1er de la loi de 1905",
      "Article 2 de la Constitution",
      "Loi de 2004",
      "Charte de la laïcité"
    ],
    "answer": 0,
    "hint": "1905.",
    "expRight": "Article 1er de la loi de 1905.",
    "expWrong": "Liberté de conscience, libre exercice des cultes.",
    "testTip": "Article 1er 1905."
  },
  {
    "natureId": "lai_separation",
    "sentence": "L'État ne subventionne aucun culte.",
    "target": "ne subventionne aucun culte",
    "prompt": "Ce principe est posé par quel article ?",
    "options": [
      "Article 1er de 1905",
      "Article 2 de 1905",
      "Article 1er de 1958",
      "Loi de 2010"
    ],
    "answer": 1,
    "hint": "Séparation.",
    "expRight": "Article 2 de 1905.",
    "expWrong": "Fin du budget des cultes.",
    "testTip": "Article 2."
  },
  {
    "natureId": "lai_separation",
    "sentence": "L'enseignante ne porte aucun signe convictionnel en classe.",
    "target": "aucun signe convictionnel",
    "prompt": "Cette obligation relève de quel devoir des agents publics ?",
    "options": [
      "La liberté de culte",
      "La neutralité stricte",
      "Le prosélytisme",
      "La séparation des pouvoirs"
    ],
    "answer": 1,
    "hint": "Agent public.",
    "expRight": "Neutralité stricte.",
    "expWrong": "Agents publics : neutralité en fonction.",
    "testTip": "Neutralité des agents."
  },
  {
    "natureId": "lai_histoire",
    "sentence": "Aristide Briand, rapporteur de la loi de 1905.",
    "target": "Aristide Briand",
    "prompt": "Quelle vision de la laïcité défendait Aristide Briand ?",
    "options": [
      "Combat anticlerical",
      "Conciliation et liberté",
      "Religion d'État",
      "Interdiction des cultes"
    ],
    "answer": 1,
    "hint": "Texte libéral.",
    "expRight": "Conciliation et liberté.",
    "expWrong": "Briand : loi de liberté, paix civile.",
    "testTip": "Briand conciliation."
  },
  {
    "natureId": "lai_histoire",
    "sentence": "Émile Combes voulait soumettre l'Église à l'État.",
    "target": "Émile Combes",
    "prompt": "Quelle vision défendait Émile Combes ?",
    "options": [
      "Conciliation",
      "Laïcité de combat, anticléricalisme",
      "Neutralité des usagers",
      "Liberté de culte"
    ],
    "answer": 1,
    "hint": "Combat.",
    "expRight": "Laïcité de combat.",
    "expWrong": "Combes contre Briand.",
    "testTip": "Combes combat."
  },
  {
    "natureId": "lai_lois",
    "sentence": "Loi du 15 mars 2004 sur les signes ostensibles.",
    "target": "signes ostensibles",
    "prompt": "La loi du 15 mars 2004 encadre quoi ?",
    "options": [
      "Le budget des cultes",
      "Les signes religieux ostensibles des élèves à l'école publique",
      "La dissimulation du visage",
      "La Constitution"
    ],
    "answer": 1,
    "hint": "École publique.",
    "expRight": "Signes ostensibles des élèves.",
    "expWrong": "Écoles, collèges, lycées publics.",
    "testTip": "2004 signes."
  },
  {
    "natureId": "lai_lois",
    "sentence": "La France est une République indivisible, laïque, démocratique et sociale.",
    "target": "laïque",
    "prompt": "Cette formule vient de quel texte ?",
    "options": [
      "Loi de 1905",
      "Article 1er de la Constitution de 1958",
      "Loi de 2004",
      "Déclaration de 1789"
    ],
    "answer": 1,
    "hint": "1958.",
    "expRight": "Article 1er de 1958.",
    "expWrong": "Formule constitutionnelle.",
    "testTip": "1958 article 1er."
  },
  {
    "natureId": "lai_outils",
    "sentence": "Charte affichée à l'entrée de toutes les écoles.",
    "target": "Charte",
    "prompt": "Combien d'articles compte la charte de la laïcité à l'École ?",
    "options": [
      "4",
      "9",
      "15",
      "30"
    ],
    "answer": 2,
    "hint": "Affichage obligatoire.",
    "expRight": "15 articles.",
    "expWrong": "Charte de 15 articles.",
    "testTip": "15 articles."
  },
  {
    "natureId": "lai_outils",
    "sentence": "Guide opérationnel Éduscol de réponses juridiques et pratiques.",
    "target": "Guide opérationnel",
    "prompt": "Comment s'appelle ce guide de la laïcité ?",
    "options": [
      "Le vademecum",
      "La charte",
      "Le règlement intérieur",
      "Le socle commun"
    ],
    "answer": 0,
    "hint": "Éduscol.",
    "expRight": "Le vademecum.",
    "expWrong": "Guide pratique Éduscol.",
    "testTip": "Vademecum."
  },
  {
    "natureId": "lai_cas_enseignement",
    "sentence": "Nous refusons que notre enfant chante, c'est contraire à nos convictions.",
    "target": "refusons que notre enfant chante",
    "prompt": "Face à ce refus de musique, la bonne réponse est...",
    "options": [
      "Dispense accordée",
      "Enseignement obligatoire, entretien avec la famille",
      "Musique supprimée pour tous",
      "Élève exclu"
    ],
    "answer": 1,
    "hint": "Pas d'enseignement à la carte.",
    "expRight": "Obligatoire, entretien famille.",
    "expWrong": "Code de l'éducation, dialogue sans renoncer.",
    "testTip": "Musique obligatoire."
  },
  {
    "natureId": "lai_cas_enseignement",
    "sentence": "Demande d'exemption du cycle piscine pour motif religieux.",
    "target": "exemption du cycle piscine",
    "prompt": "Qui peut dispenser un élève de natation ?",
    "options": [
      "Les parents",
      "Un certificat médical d'inaptitude",
      "Le directeur seul",
      "L'élève lui-même"
    ],
    "answer": 1,
    "hint": "Sécurité.",
    "expRight": "Certificat médical seulement.",
    "expWrong": "Pas de dispense religieuse.",
    "testTip": "Certificat médical."
  },
  {
    "natureId": "lai_cas_vie_ecole",
    "sentence": "Une maman voilée accompagne la sortie scolaire.",
    "target": "maman voilée",
    "prompt": "Quel est le statut de cette maman au regard de la laïcité ?",
    "options": [
      "Agent public neutre",
      "Usagère du service public",
      "Enseignante",
      "Élue"
    ],
    "answer": 1,
    "hint": "Parent accompagnateur.",
    "expRight": "Usagère du service public.",
    "expWrong": "Pas de neutralité stricte pour les usagers.",
    "testTip": "Parent usager."
  },
  {
    "natureId": "lai_cas_vie_ecole",
    "sentence": "Il refuse de se mettre en binôme avec une fille en danse.",
    "target": "refuse de se mettre en binôme",
    "prompt": "Face à ce refus de mixité, l'enseignant doit...",
    "options": [
      "Céder",
      "Maintenir le binôme, égalité non négociable",
      "Supprimer l'activité",
      "Séparer filles et garçons"
    ],
    "answer": 1,
    "hint": "Égalité filles-garçons.",
    "expRight": "Maintenir le binôme.",
    "expWrong": "Mixité non négociable.",
    "testTip": "Mixité maintenue."
  },
  {
    "natureId": "lai_cas_vie_ecole",
    "sentence": "C'est de la nourriture d'impurs, vous allez aller en enfer.",
    "target": "impurs",
    "prompt": "Face à ces propos à la cantine, il faut...",
    "options": [
      "Laisser dire",
      "Interrompre immédiatement les propos stigmatisants",
      "Interdire l'aliment",
      "Punir la classe"
    ],
    "answer": 1,
    "hint": "Stigmatisation.",
    "expRight": "Interrompre immédiatement.",
    "expWrong": "Pratique libre, jugement interdit.",
    "testTip": "Interrompre."
  },
  {
    "natureId": "lai_piliers",
    "sentence": "Journée nationale de la laïcité à l'École.",
    "target": "Journée nationale de la laïcité",
    "prompt": "À quelle date cette journée est-elle fixée ?",
    "options": [
      "14 juillet",
      "9 décembre",
      "16 octobre",
      "20 novembre"
    ],
    "answer": 1,
    "hint": "Loi de 1905.",
    "expRight": "Le 9 décembre.",
    "expWrong": "Date de la loi de 1905.",
    "testTip": "9 décembre."
  },
  {
    "natureId": "lai_liberte",
    "sentence": "Liberté de changer ou d'abandonner sa religion.",
    "target": "changer ou d'abandonner",
    "prompt": "Cette liberté est présentée comme...",
    "options": [
      "Une tolérance révocable",
      "Une garantie fondamentale de l'émancipation",
      "Un privilège",
      "Une exception"
    ],
    "answer": 1,
    "hint": "Émancipation.",
    "expRight": "Garantie fondamentale.",
    "expWrong": "Protégée par la loi.",
    "testTip": "Émancipation."
  },
  {
    "natureId": "lai_lois",
    "sentence": "Loi interdisant la dissimulation du visage dans l'espace public.",
    "target": "dissimulation du visage",
    "prompt": "De quelle année date cette loi ?",
    "options": [
      "1905",
      "1958",
      "2004",
      "2010"
    ],
    "answer": 3,
    "hint": "Ordre public.",
    "expRight": "2010.",
    "expWrong": "Sécurité et ordre public.",
    "testTip": "2010 visage."
  },
  {
    "natureId": "lai_outils",
    "sentence": "Formulaire d'atteinte au principe de laïcité.",
    "target": "atteinte au principe de laïcité",
    "prompt": "Après un signalement, quel soutien peut-on obtenir ?",
    "options": [
      "Aucun",
      "L'équipe académique Valeurs de la République",
      "Les parents d'élèves",
      "La presse"
    ],
    "answer": 1,
    "hint": "Travail d'équipe.",
    "expRight": "Équipe académique.",
    "expWrong": "Ne jamais rester isolé.",
    "testTip": "Équipe académique."
  },
  {
    "natureId": "lai_cas_vie_ecole",
    "sentence": "Un élève porte une petite médaille discrète sous son pull.",
    "target": "médaille discrète",
    "prompt": "Selon la loi de 2004, un signe discret est...",
    "options": [
      "Interdit",
      "Toléré",
      "Réservé aux adultes",
      "Obligatoire"
    ],
    "answer": 1,
    "hint": "Discernement.",
    "expRight": "Toléré.",
    "expWrong": "Ostensible interdit, discret toléré.",
    "testTip": "Discret toléré."
  }
];

const PHRASES_EXAM_BANK_L2_S2 = [
  {
    "natureId": "lai_piliers",
    "sentence": "La laïcité comme garantie des libertés fondamentales.",
    "target": "garantie des libertés",
    "prompt": "Cette présentation de la laïcité vise à déconstruire quelle idée reçue ?",
    "options": [
      "La laïcité protège les libertés",
      "La laïcité interdit de croire",
      "La laïcité finance les cultes",
      "La laïcité est récente"
    ],
    "answer": 1,
    "hint": "Idée reçue.",
    "expRight": "La laïcité interdit de croire.",
    "expWrong": "Elle garantit les libertés.",
    "testTip": "Pas d'interdiction de croire."
  },
  {
    "natureId": "lai_separation",
    "sentence": "Le pouvoir politique ne s'immisce pas dans le dogme.",
    "target": "dogme",
    "prompt": "Ce principe illustre quelle notion ?",
    "options": [
      "Le prosélytisme",
      "L'indépendance mutuelle du politique et du religieux",
      "La neutralité des usagers",
      "La liberté de culte"
    ],
    "answer": 1,
    "hint": "Autonomie réciproque.",
    "expRight": "Indépendance mutuelle.",
    "expWrong": "Ni tutelle ni persécution.",
    "testTip": "Indépendance mutuelle."
  },
  {
    "natureId": "lai_histoire",
    "sentence": "Une loi de liberté qui garantit la paix civile.",
    "target": "paix civile",
    "prompt": "Quel texte l'emporte en 1905 ?",
    "options": [
      "Le rapport d'Aristide Briand",
      "Le projet d'Émile Combes",
      "Le budget des cultes",
      "La religion d'État"
    ],
    "answer": 0,
    "hint": "Compromis.",
    "expRight": "Le rapport Briand.",
    "expWrong": "Compromis libéral.",
    "testTip": "Briand l'emporte."
  },
  {
    "natureId": "lai_lois",
    "sentence": "Acte fondateur de la laïcité, séparation des Églises et de l'État.",
    "target": "Acte fondateur",
    "prompt": "De quelle loi s'agit-il ?",
    "options": [
      "1905",
      "1958",
      "2004",
      "2010"
    ],
    "answer": 0,
    "hint": "Séparation.",
    "expRight": "La loi de 1905.",
    "expWrong": "Acte fondateur.",
    "testTip": "1905."
  },
  {
    "natureId": "lai_cas_enseignement",
    "sentence": "Si le refus de musique persiste après l'entretien avec la famille.",
    "target": "refus de musique persiste",
    "prompt": "Qui faut-il alors informer directement ?",
    "options": [
      "La presse",
      "Le directeur d'école et l'IEN",
      "Les autres parents",
      "Personne"
    ],
    "answer": 1,
    "hint": "Travail d'équipe.",
    "expRight": "Directeur et IEN.",
    "expWrong": "Ne jamais rester isolé.",
    "testTip": "Directeur, IEN."
  },
  {
    "natureId": "lai_cas_vie_ecole",
    "sentence": "Grande croix portée de façon ostensible par un élève.",
    "target": "ostensible",
    "prompt": "Face à un signe devenu ostensible ou prosélyte, la démarche est...",
    "options": [
      "Exclusion immédiate sans dialogue",
      "Dialogue avec la famille et rappel pédagogique",
      "Ignorer",
      "Confisquer sans explication"
    ],
    "answer": 1,
    "hint": "Discernement.",
    "expRight": "Dialogue et rappel pédagogique.",
    "expWrong": "Apaisement, puis dialogue famille.",
    "testTip": "Dialogue famille."
  },
  {
    "natureId": "lai_outils",
    "sentence": "Maîtriser la charte, partenariat avec les familles, travail d'équipe.",
    "target": "Maîtriser la charte",
    "prompt": "Ces trois éléments sont présentés comme...",
    "options": [
      "Les trois leviers de la posture professionnelle",
      "Les trois piliers",
      "Les trois cycles",
      "Les trois lois"
    ],
    "answer": 0,
    "hint": "Synthèse.",
    "expRight": "Les trois leviers.",
    "expWrong": "Charte, familles, équipe.",
    "testTip": "Trois leviers."
  },
  {
    "natureId": "lai_liberte",
    "sentence": "Libre exercice des cultes sous les seules restrictions de l'ordre public.",
    "target": "ordre public",
    "prompt": "Quelle est la seule limite au libre exercice des cultes dans l'article 1er ?",
    "options": [
      "L'avis du maire",
      "L'intérêt de l'ordre public",
      "La tradition locale",
      "Le calendrier scolaire"
    ],
    "answer": 1,
    "hint": "Article 1er.",
    "expRight": "L'ordre public.",
    "expWrong": "Seule limite prévue.",
    "testTip": "Ordre public."
  },
  {
    "natureId": "lai_separation",
    "sentence": "Aucun signe d'appartenance convictionnelle pour les enseignants.",
    "target": "Aucun signe",
    "prompt": "Cette interdiction concerne qui ?",
    "options": [
      "Les élèves",
      "Les parents",
      "Les enseignants et personnels d'État",
      "Les visiteurs"
    ],
    "answer": 2,
    "hint": "Agents publics.",
    "expRight": "Enseignants et personnels d'État.",
    "expWrong": "Neutralité stricte des agents.",
    "testTip": "Agents neutres."
  },
  {
    "natureId": "lai_piliers",
    "sentence": "Pas de distinction des citoyens selon leurs options religieuses.",
    "target": "Pas de distinction",
    "prompt": "Ce principe relève de quel pilier ?",
    "options": [
      "Liberté",
      "Séparation",
      "Neutralité",
      "Égalité"
    ],
    "answer": 3,
    "hint": "Non-discrimination.",
    "expRight": "L'égalité.",
    "expWrong": "Citoyenneté commune.",
    "testTip": "Égalité."
  },
  {
    "natureId": "lai_histoire",
    "sentence": "Rupture des relations diplomatiques avec le Vatican, querelles des congrégations.",
    "target": "Vatican",
    "prompt": "Ce contexte de tensions précède quelle loi ?",
    "options": [
      "La loi de 1905",
      "La loi de 2004",
      "La Constitution de 1958",
      "La loi de 2010"
    ],
    "answer": 0,
    "hint": "France divisée.",
    "expRight": "La loi de 1905.",
    "expWrong": "Débats fondateurs.",
    "testTip": "Contexte 1905."
  },
  {
    "natureId": "lai_lois",
    "sentence": "Encadrement du port de signes religieux par les élèves des écoles publiques.",
    "target": "signes religieux par les élèves",
    "prompt": "Quelle loi encadre ce port de signes ?",
    "options": [
      "1905",
      "1958",
      "2004",
      "2010"
    ],
    "answer": 2,
    "hint": "Ostensible.",
    "expRight": "La loi de 2004.",
    "expWrong": "15 mars 2004.",
    "testTip": "2004."
  },
  {
    "natureId": "lai_cas_enseignement",
    "sentence": "Tenues de piscine régies par le règlement, hygiène et sécurité.",
    "target": "hygiène et sécurité",
    "prompt": "Pourquoi la tenue couvrante intégrale peut-elle être refusée à la piscine ?",
    "options": [
      "Motif religieux",
      "Règlement hygiène et sécurité commun à tous",
      "Avis des autres parents",
      "Charte de la laïcité seule"
    ],
    "answer": 1,
    "hint": "Règlement commun.",
    "expRight": "Règlement hygiène et sécurité.",
    "expWrong": "Cadre commun à tous.",
    "testTip": "Règlement piscine."
  },
  {
    "natureId": "lai_cas_vie_ecole",
    "sentence": "À l'école, on apprend ensemble.",
    "target": "on apprend ensemble",
    "prompt": "Cette phrase est un exemple de quoi, face à un signe religieux d'élève ?",
    "options": [
      "Punition",
      "Rappel pédagogique d'apaisement",
      "Prosélytisme",
      "Exclusion"
    ],
    "answer": 1,
    "hint": "Apaisement.",
    "expRight": "Rappel pédagogique.",
    "expWrong": "Posture d'apaisement.",
    "testTip": "Apaisement."
  },
  {
    "natureId": "lai_outils",
    "sentence": "Masterclasse laïcité Lumni, décembre 2024, introduction de Laurent Fabius.",
    "target": "Masterclasse",
    "prompt": "Cette masterclasse sert à saisir quoi ?",
    "options": [
      "La portée constitutionnelle du principe",
      "Les tables de multiplication",
      "L'histoire de l'art",
      "La géographie"
    ],
    "answer": 0,
    "hint": "Formation continue.",
    "expRight": "La portée constitutionnelle.",
    "expWrong": "Se former en tant qu'enseignant.",
    "testTip": "Portée constitutionnelle."
  },
  {
    "natureId": "lai_liberte",
    "sentence": "Chaque individu choisit librement ses convictions philosophiques ou religieuses.",
    "target": "choisit librement",
    "prompt": "Cette liberté est qualifiée comment dans le cours ?",
    "options": [
      "Relative",
      "Absolue",
      "Provisoire",
      "Réservée aux majeurs"
    ],
    "answer": 1,
    "hint": "Conscience.",
    "expRight": "Absolue.",
    "expWrong": "Liberté absolue de conscience.",
    "testTip": "Absolue."
  }
];

const MUSIQUE_SHEETS = [
  {
    "id": "val_symboles",
    "name": "Les symboles de la République",
    "shortName": "Symboles",
    "category": "variable",
    "summary": "Drapeau, Marseillaise, Marianne, sceau, 14 juillet, coq, faisceau de licteur, devise : connaître, assimiler, transmettre.",
    "pitfalls": "Le coq gaulois est un symbole d'usage non officiel, contrairement au drapeau et à la devise inscrits à l'article 2 de la Constitution.",
    "cours": "Connaître pour transmettre. Pour un professeur des écoles, il faut les assimiler, adhérer au cadre qu'ils représentent avec l'exemplarité d'un agent de l'État, puis les transmettre avec des mots adaptés.\n\nLe drapeau et l'hymne. L'emblème national est le drapeau tricolore, bleu, blanc et rouge, inscrit à l'article 2 de la Constitution de 1958. Il unit le blanc royal aux couleurs de Paris, bleu et rouge. Adopté officiellement le 15 février 1794, réaffirmé en 1848, confirmé par les Constitutions de 1946 et de 1958. L'hymne national, La Marseillaise, relève du même article 2 et du Code de l'éducation. Composée par Rouget de Lisle en 1792 comme chant de guerre pour l'armée du Rhin, elle n'est devenue hymne officiel qu'en 1879, sous la IIIe République.\n\nMarianne, le sceau et la fête nationale. Marianne, au bonnet phrygien dès 1792, visage de la liberté et de la démocratie républicaine, rappelle l'affranchissement des esclaves et du peuple libre. Le sceau de l'État, fixé en 1848 par Jacques-Jean Barre, représente la Liberté assise ; détenu par le garde des Sceaux, ministre de la Justice, il scelle les lois constitutionnelles et marque la continuité de l'État et la rigueur d'une loi applicable à tous. Le 14 juillet, fête nationale par la loi du 6 juillet 1880, commémore la prise de la Bastille en 1789, fin de l'absolutisme, et la Fête de la Fédération en 1790, concorde nationale.\n\nSymboles officiels et d'usage. Le faisceau de licteur, sur le passeport français, dit que l'union fait la force. Mais tous n'ont pas le même statut, piège classique : le coq gaulois, vigilance, fierté et ténacité, est un emblème d'usage non officiel, sport ou monuments, alors que drapeau et devise sont inscrits dans la Constitution.\n\nÀ retenir. Nommer chaque symbole, sa date, son statut, sa signification : drapeau et devise relèvent de l'article 2, le coq reste un usage, tous font vivre les valeurs de la République.",
    "items": [
      {
        "title": "Drapeau tricolore",
        "desc": "Bleu, blanc, rouge, union du blanc royal et des couleurs de Paris ; adoption officielle le 15 février 1794",
        "words": "article 2 de la Constitution",
        "example": "Réaffirmé en 1848, confirmé en 1946 et 1958"
      },
      {
        "title": "La Marseillaise",
        "desc": "Chant de guerre pour l'armée du Rhin, Rouget de Lisle, 1792 ; hymne officiel en 1879",
        "words": "article 2, Code de l'éducation",
        "example": "Chant de liberté contre la tyrannie, unité nationale"
      },
      {
        "title": "Marianne et le sceau",
        "desc": "Marianne au bonnet phrygien, affranchissement ; sceau de l'État, Liberté assise, 1848, graveur Jacques-Jean Barre",
        "words": "mairies, tribunaux, timbres, monnaies",
        "example": "Sceau détenu par le garde des Sceaux"
      },
      {
        "title": "14 juillet, coq, faisceau",
        "desc": "Fête nationale par la loi du 6 juillet 1880 ; coq non officiel, vigilance ; faisceau, l'union fait la force",
        "words": "Bastille 1789, Fête de la Fédération 1790",
        "example": "Faisceau sur le passeport français"
      }
    ]
  },
  {
    "id": "val_devise",
    "name": "Liberté, Égalité, Fraternité",
    "shortName": "Devise",
    "category": "variable",
    "summary": "Le triptyque fondateur, formulé en 1790, officialisé en 1848, article 2 de la Constitution, au fronton des écoles.",
    "pitfalls": "La fraternité est un principe constitutionnel depuis la décision du Conseil constitutionnel de 2018, pas seulement une valeur morale.",
    "cours": "Un triptyque fondateur. « Liberté, Égalité, Fraternité », devise de la République, est inscrite à l'article 2 de la Constitution de 1958 et au fronton des écoles. Formulée en 1790, officialisée en 1848 sous la IIe République, elle résume des droits indissociables assurant la cohésion sociale et civique : une liberté sans égalité deviendrait le privilège de quelques-uns, une égalité sans fraternité une règle froide, sans lien entre citoyens.\n\nLa liberté. Philosophiquement, autonomie de la conscience : penser librement, faire tout ce qui ne nuit pas à autrui. Juridiquement, elle s'appuie sur la Déclaration des droits de l'homme et du citoyen de 1789, articles 4 et 10 notamment, et sur la loi de 1905 protégeant la liberté de conscience. À l'école : jugement autonome et esprit critique des élèves, neutralité du maître qui ne doit pas imposer ses convictions. Un débat réglé la fait vivre concrètement.\n\nL'égalité. D'abord une égalité en droit : refus des privilèges de naissance, même dignité pour chacun. L'article 1er de la Déclaration de 1789 et la Constitution de 1958 posent l'égalité devant la loi sans distinction d'origine, de race ou de religion. À l'école, elle devient égalité des chances : gratuité pour tous, mixité filles-garçons, inclusion de tous. Deux élèves ont les mêmes droits, quelle que soit leur famille : c'est l'égalité républicaine au quotidien.\n\nLa fraternité. Lien social et solidarité, obligation morale de secours mutuel entre citoyens. Ne pas la réduire à une valeur morale : depuis la décision du Conseil constitutionnel de 2018, c'est un principe constitutionnel à part entière. À l'école, elle s'apprend par coopération, empathie, entraide et lutte contre le harcèlement.\n\nÀ retenir. Dater la devise, citer l'article 2, définir chaque terme avec son appui juridique, montrer comment l'école les fait vivre ensemble : leur articulation fonde la cohésion républicaine.",
    "items": [
      {
        "title": "Liberté",
        "desc": "Autonomie de la conscience, faire tout ce qui ne nuit pas à autrui ; DDHC articles 4 et 10, loi de 1905",
        "words": "esprit critique, jugement autonome",
        "example": "Neutralité du maître, esprit critique des élèves"
      },
      {
        "title": "Égalité",
        "desc": "Égalité en droit, refus des privilèges de naissance ; article 1er de la DDHC et Constitution de 1958",
        "words": "égalité des chances, inclusion, mixité",
        "example": "École gratuite pour tous, filles et garçons"
      },
      {
        "title": "Fraternité",
        "desc": "Lien social et solidarité, secours mutuel ; principe constitutionnel en 2018",
        "words": "coopération, empathie, entraide",
        "example": "Travail collectif, lutte contre le harcèlement"
      },
      {
        "title": "Devise",
        "desc": "Formulée en 1790, officialisée en 1848 sous la IIe République",
        "words": "article 2, frontons des écoles",
        "example": "Droits indissociables, cohésion sociale et civique"
      }
    ]
  },
  {
    "id": "val_democratie_def",
    "name": "Définir la démocratie",
    "shortName": "Démocratie",
    "category": "variable",
    "summary": "Dêmos et kratos à Athènes, puis représentation, délibération, participation : trois dimensions en tension.",
    "pitfalls": "Athènes n'était pas une démocratie pour tous : femmes, métèques et esclaves en étaient exclus.",
    "cours": "Une valeur constitutionnelle. La démocratie n'est pas seulement une manière d'organiser des élections, c'est une valeur de la République. L'article 1er de la Constitution du 4 octobre 1958 : « la France est une République indivisible, laïque, démocratique et sociale ». L'article 2 ajoute que son principe est le « gouvernement du peuple, par et pour le peuple », l'article 3 que la souveraineté nationale appartient exclusivement au peuple.\n\nLes racines athéniennes. Du grec dêmos, le peuple, et kratos, le pouvoir : littéralement, le pouvoir du peuple. À Athènes, au Ve siècle avant Jésus-Christ, les citoyens se réunissaient à l'Ecclésia, le tirage au sort désignait certaines charges : un modèle proche de la démocratie directe. Mais femmes, métèques et esclaves en étaient exclus : Athènes n'était pas une démocratie pour tous. Qui compose « le peuple » ? La question, posée dès le départ, n'a jamais cessé de traverser l'histoire démocratique.\n\nLe tournant représentatif. La démocratie moderne repose sur la délégation du pouvoir à des élus : les citoyens ne décident plus directement de chaque loi, ils élisent périodiquement des représentants, en conservant un contrôle sur eux, notamment par le vote qui peut les remplacer.\n\nTrois dimensions en tension. La représentation consiste à déléguer la décision aux élus. La délibération consiste à débattre rationnellement avant le vote, car une décision démocratique suppose des arguments échangés, pas seulement des voix comptées. La participation consiste à agir directement dans la cité. Elles coexistent sans toujours s'accorder : trop de délégation éloigne les citoyens, trop de participation directe peut court-circuiter le débat, la délibération demande du temps. En classe, délégués, conseil d'élèves et débat réglé les font expérimenter, sans confondre la classe avec un peuple souverain.\n\nÀ retenir. Il faut partir de l'étymologie et d'Athènes avec ses exclusions, expliquer le tournant représentatif, puis la tension entre représentation, délibération et participation, ancrée dans les articles 1er, 2 et 3 de 1958.",
    "items": [
      {
        "title": "Athènes, Ve siècle avant J.-C.",
        "desc": "Dêmos, le peuple, kratos, le pouvoir ; tirage au sort et Ecclésia",
        "words": "exclusion des femmes, métèques, esclaves",
        "example": "Démocratie directe mais limitée"
      },
      {
        "title": "Tournant représentatif",
        "desc": "Délégation du pouvoir aux élus, contrôle citoyen, élections périodiques",
        "words": "représentation, élus",
        "example": "Démocratie moderne"
      },
      {
        "title": "Trois dimensions",
        "desc": "Représentation, délibération, participation en tension",
        "words": "déléguer, débattre, agir",
        "example": "Qui définit le peuple ?"
      },
      {
        "title": "Souveraineté nationale",
        "desc": "Appartient exclusivement au peuple, article 3 ; gouvernement du peuple, par et pour le peuple, article 2",
        "words": "Constitution de 1958",
        "example": "Lien avec liberté et égalité"
      }
    ]
  },
  {
    "id": "val_democratie_criteres",
    "name": "Critères et mesure de la démocratie",
    "shortName": "Critères",
    "category": "variable",
    "summary": "Quatre critères : scrutin, État de droit, libertés publiques, pluralisme. Un scrutin seul ne fait pas une démocratie.",
    "pitfalls": "La France est classée démocratie imparfaite au Democracy Index 2024, avec 7,99 sur 10 : le dire avec sa source et son année.",
    "cours": "Quatre critères. Voter ne suffit pas à dire un régime démocratique. Le premier critère est la souveraineté et le scrutin, avec des élections libres, régulières et transparentes rendant l'alternance possible. Le deuxième est l'État de droit et la séparation des pouvoirs, les gouvernants étant soumis à la loi et les pouvoirs se contrôlant mutuellement grâce à des contre-pouvoirs effectifs. Le troisième concerne les libertés publiques, expression, presse, conscience, association et manifestation. Le quatrième est le pluralisme, qui protège l'opposition et les minorités, y compris contre la tyrannie de la majorité, car une majorité élue ne peut pas tout faire.\n\nAu-delà des urnes. Un scrutin seul ne fait pas une démocratie. Sans libertés publiques, État de droit et pluralisme, l'élection légitime un pouvoir autoritaire en lui donnant une apparence de consentement populaire. L'analyse doit donc croiser les quatre critères, sans s'arrêter au jour du vote.\n\nMesurer la démocratie. Le Democracy Index 2024, publié par l'EIU, distingue 25 démocraties pleines, 46 démocraties imparfaites, 36 régimes hybrides et 60 régimes autoritaires. La France y obtient 7,99 sur 10, démocratie imparfaite : résultat à citer avec source et année, sans en faire une vérité intemporelle. D'autres indices existent, comme Freedom House, centré sur les droits politiques et les libertés, ou V-Dem, qui distingue cinq dimensions démocratiques fines. Un regard critique reste nécessaire, ces outils pouvant porter un biais libéral et occidental.\n\nLe recul démocratique. La démocratie peut reculer sans coup d'État, par érosion interne : affaiblissement des contre-pouvoirs, presse ciblée, abstention et défiance croissantes, formes extérieures du vote conservées. À l'école, apprendre à argumenter, à refuser les discriminations et à distinguer une opinion d'un argument prépare à défendre ces critères au quotidien.\n\nÀ retenir. Il faut énoncer les quatre critères, rappeler qu'un scrutin seul ne suffit pas, citer le classement de la France au Democracy Index 2024 avec sa source et signaler le risque d'érosion interne.",
    "items": [
      {
        "title": "Quatre critères",
        "desc": "Souveraineté et scrutin ; État de droit et séparation des pouvoirs ; libertés publiques ; pluralisme et minorités",
        "words": "alternance, contre-pouvoirs",
        "example": "Protection contre la tyrannie de la majorité"
      },
      {
        "title": "Au-delà des urnes",
        "desc": "Sans libertés, État de droit ni pluralisme, l'élection légitime un pouvoir autoritaire",
        "words": "scrutin seul insuffisant",
        "example": "Phrase à citer"
      },
      {
        "title": "Democracy Index 2024",
        "desc": "Démocraties pleines 25 pays, imparfaites 46, régimes hybrides 36, autoritaires 60 ; France 7,99 sur 10, imparfaite",
        "words": "EIU, 2024",
        "example": "Regard critique : biais normatif libéral-occidental"
      },
      {
        "title": "Recul démocratique",
        "desc": "Érosion interne, affaiblissement des contre-pouvoirs, presse ciblée, abstention et défiance",
        "words": "Freedom House, V-Dem",
        "example": "Recul sans coup d'État"
      }
    ]
  },
  {
    "id": "val_institutions",
    "name": "Institutions de la Ve République",
    "shortName": "Institutions",
    "category": "invariable",
    "summary": "Exécutif, législatif bicaméral, justice et contrôle constitutionnel : régime semi-présidentiel, parlementarisme rationalisé.",
    "pitfalls": "La classe n'est pas souveraine : le maître est nommé, garant du cadre légal, même quand les élèves votent des délégués.",
    "cours": "Un régime semi-présidentiel. La Ve République, Constitution de 1958, organise un régime semi-présidentiel et un parlementarisme rationalisé : exécutif fort, Parlement aux moyens de contrôle encadrés, contrôle juridictionnel de la Constitution. La souveraineté du peuple, article 3, s'exerce ainsi sans se confondre avec le pouvoir d'un seul.\n\nL'exécutif. Il est partagé entre le président de la République et le gouvernement. Le président, élu au suffrage direct, tient de là une légitimité populaire propre ; il est notamment chargé de la défense et de la diplomatie. Le Premier ministre dirige le gouvernement, responsable devant l'Assemblée nationale qui peut le renverser. C'est la double tête du régime, un président fort et un gouvernement devant garder la confiance des députés.\n\nLe législatif bicaméral. Le Parlement comprend deux chambres. L'Assemblée nationale, élue au suffrage direct, vote la loi et peut adopter une motion de censure contre le gouvernement. Le Sénat, élu par les grands électeurs, participe à l'élaboration de la loi par la navette, texte passant d'une chambre à l'autre jusqu'à un accord. Le parlementarisme rationalisé encadre ce fonctionnement pour éviter l'instabilité, mais il nourrit aussi des tensions, par exemple autour de l'article 49.3, de l'abstention ou de la place des minorités.\n\nLa justice et le contrôle constitutionnel. L'autorité judiciaire, le Conseil d'État et le Conseil constitutionnel complètent l'édifice. Ce dernier contrôle la conformité des lois à la Constitution, avant promulgation dans le contrôle a priori, ou lors d'un litige par la question prioritaire de constitutionnalité. C'est la traduction institutionnelle de l'État de droit, car les gouvernants eux-mêmes sont soumis à la loi et aucun pouvoir n'échappe à tout contrôle. La souveraineté s'exprime par les élus au suffrage universel et, ponctuellement, par le référendum.\n\nÀ retenir. Il faut décrire les trois pouvoirs, nommer le régime semi-présidentiel et le parlementarisme rationalisé, et signaler les tensions du système. À l'école, la classe n'est pas souveraine : le maître, nommé, reste garant du cadre légal, même quand les élèves votent ou délibèrent.",
    "items": [
      {
        "title": "Exécutif",
        "desc": "Président au suffrage direct, défense et diplomatie ; Premier ministre responsable devant l'Assemblée",
        "words": "régime semi-présidentiel",
        "example": "Exécutif fort, contrôle juridictionnel"
      },
      {
        "title": "Législatif bicaméral",
        "desc": "Assemblée nationale au suffrage direct, motion de censure ; Sénat par les grands électeurs, navette",
        "words": "deux chambres",
        "example": "Parlementarisme rationalisé"
      },
      {
        "title": "Justice et contrôle",
        "desc": "Autorité judiciaire, Conseil d'État, Conseil constitutionnel, contrôle a priori et QPC",
        "words": "État de droit",
        "example": "Gouvernants soumis à la loi"
      },
      {
        "title": "Souveraineté",
        "desc": "Représentants élus au suffrage universel et référendum ponctuel",
        "words": "suffrage universel, référendum",
        "example": "Tensions : abstention, article 49.3, minorités"
      }
    ]
  },
  {
    "id": "val_indivisible_sociale",
    "name": "Indivisible et sociale",
    "shortName": "Indivisible",
    "category": "invariable",
    "summary": "Unité du peuple et de la loi, solidarité et égalité des chances : l'indivisibilité n'est pas l'uniformité.",
    "pitfalls": "Éviter deux écueils : l'uniformité aveugle côté indivisible, la stigmatisation sociale côté social.",
    "cours": "Un double ancrage. L'article 1er de la Constitution de 1958 : « la France est une République indivisible, laïque, démocratique et sociale », avec l'égalité devant la loi sans distinction. L'indivisibilité hérite de 1792, unicité du peuple et du territoire ; le caractère social s'appuie sur le préambule de 1946, droits sociaux et solidarité nationale.\n\nIndivisible. Elle reconnaît un peuple unique, dont aucune section ne peut s'attribuer la souveraineté, et la même loi s'applique sur tout le territoire. La décentralisation donne une autonomie locale, sans fédéralisme, l'unité politique n'étant pas remise en cause. Diversité culturelle, langues régionales et outre-mer interrogent pourtant l'uniformité de la norme, tandis que l'universalisme refuse les droits collectifs communautaires au profit du citoyen. Premier écueil : l'uniformité aveugle, confondre unité et traitement identique de situations différentes.\n\nSociale. Elle corrige les inégalités au nom de la solidarité nationale, en protégeant face aux risques de la vie, en redistribuant les ressources et en visant un accès effectif aux droits, pas seulement des droits écrits. Les services publics y sont centraux, continuité territoriale et cohésion civique. Quatre piliers portent cette cohésion : redistribution par l'impôt progressif et les aides, péréquation pour les territoires moins favorisés, par exemple l'éducation prioritaire, universalisme du citoyen, école commune et gratuite contre les déterminismes. Le second écueil serait de stigmatiser les bénéficiaires au lieu de garantir leurs droits.\n\nLa traduction scolaire. L'indivisibilité s'y traduit par des programmes nationaux communs, identiques sur tout le territoire, et le caractère social par la différenciation et l'école inclusive. L'équité pédagogique y adapte l'aide aux besoins, car traiter tous les élèves à l'identique peut creuser les écarts. En éducation morale et civique, égalité des droits, refus des discriminations et entraide donnent à ces principes une forme vécue.\n\nÀ retenir. L'indivisibilité n'est pas l'uniformité ; la République sociale rend l'égalité effective. Sans régulation des fractures territoriales et sociales, l'unité reste théorique.",
    "items": [
      {
        "title": "Indivisible",
        "desc": "Peuple unique, aucune section ne s'attribue la souveraineté, même loi sur tout le territoire",
        "words": "héritage de 1792, décentralisation sans fédéralisme",
        "example": "Tensions : langues régionales, outre-mer, universalisme"
      },
      {
        "title": "Sociale",
        "desc": "Solidarité nationale, égalité réelle, services publics, préambule de 1946",
        "words": "redistribution, accès effectif aux droits",
        "example": "Protection face aux risques de la vie"
      },
      {
        "title": "Quatre piliers de cohésion",
        "desc": "Redistribution, péréquation, universalisme, école commune",
        "words": "impôt progressif, éducation prioritaire",
        "example": "Gratuité et lutte contre les déterminismes"
      },
      {
        "title": "Traduction scolaire",
        "desc": "Programmes nationaux communs ; différenciation et école inclusive",
        "words": "égalité contre équité",
        "example": "L'indivisibilité n'est pas l'uniformité"
      }
    ]
  },
  {
    "id": "val_ecole",
    "name": "La République à l'École",
    "shortName": "École",
    "category": "invariable",
    "summary": "Cinq fonctions de l'école, affichages obligatoires, architecture, journées mémorielles, professeur fonctionnaire, compétence P3.",
    "pitfalls": "L'école n'est pas un espace neutre au sens d'indifférent : elle transmet les valeurs fondatrices, sans endoctrinement.",
    "cours": "Un espace non neutre. L'école n'est jamais déconnectée du pouvoir politique en place : la dire neutre au sens d'indifférent serait naïf. En démocratie républicaine, elle transmet liberté, égalité, fraternité et laïcité et donne les codes du pacte républicain, sans endoctrinement, contrairement aux régimes autoritaires qui inculquent une idéologie unique.\n\nCinq fonctions. Elle assure d'abord une socialisation politique, en transmettant idées et repères communs. Elle transforme ensuite les individus en citoyens plutôt qu'en sujets, acteurs dotés de droits, de devoirs et d'un vote éclairé, selon l'idéal de Condorcet. Elle forme aussi des acteurs économiques et des acteurs sociaux du vivre-ensemble. Elle instruit enfin pour émanciper, selon Jules Ferry, en arrachant l'enfant aux déterminismes et en développant l'esprit critique.\n\nLes murs parlent. Cette présence est aussi matérielle : les lois de 2013 et de 2022 imposent la devise et le drapeau tricolore sur la façade des écoles. La Déclaration de 1789 est affichée dans le hall, la charte de la laïcité, quinze articles, à l'entrée, et les paroles de La Marseillaise dans les classes, son apprentissage relevant de l'éducation morale et civique. Les journées mémorielles, 11 novembre, 8 mai, 9 décembre et 16 octobre, relient la théorie à l'histoire collective.\n\nLe professeur fonctionnaire. Fonctionnaire de la République, il relève du droit public et du Code général de la fonction publique, sert l'intérêt général et est tenu à la neutralité, au devoir de réserve, à l'obéissance hiérarchique sauf ordre manifestement illégal et à l'exemplarité. La compétence P3 du référentiel, « faire partager les valeurs de la République », exige de maîtriser les institutions, de les expliquer simplement, de faire vivre la laïcité et de prévenir discriminations, sexisme et harcèlement.\n\nÀ retenir. L'école transmet les valeurs sans endoctriner : cinq fonctions, affichages obligatoires et professeur fonctionnaire mettent les savoirs au service de l'émancipation et de la socialisation républicaine.",
    "items": [
      {
        "title": "Cinq fonctions",
        "desc": "Socialisation politique, former des citoyens, instruire pour émanciper, acteurs économiques, acteurs sociaux du vivre-ensemble",
        "words": "Condorcet, Jules Ferry",
        "example": "Citoyen acteur contre sujet soumis"
      },
      {
        "title": "Affichages obligatoires",
        "desc": "Devise et drapeau sur la façade, DDHC dans le hall, charte de la laïcité à l'entrée, paroles de la Marseillaise en classe",
        "words": "lois de 2013 et 2022",
        "example": "Les murs parlent"
      },
      {
        "title": "Architecture et mémoire",
        "desc": "École au centre de la cité, espace sanctuarisé, égalité spatiale ; 11 novembre, 8 mai, 9 décembre, 16 octobre",
        "words": "buste de Marianne",
        "example": "Lier théorie et histoire collective"
      },
      {
        "title": "Professeur fonctionnaire",
        "desc": "Droit public, intérêt général, neutralité, réserve, exemplarité ; compétence P3, faire partager les valeurs de la République",
        "words": "CGFP, Code de l'éducation, casier bulletin n°2",
        "example": "Prévenir discriminations, sexisme, harcèlement"
      }
    ]
  },
  {
    "id": "val_actualite",
    "name": "Droits de l'enfant et alliance éducative",
    "shortName": "Actualité",
    "category": "invariable",
    "summary": "Point d'actualité du 23 novembre 2026 : CIDE de 1989, droits de l'enfant, 12 fiches pour les familles après PISA 2026.",
    "pitfalls": "Reprendre ces éléments avec leur date : actualité de novembre 2026, pas des principes intemporels.",
    "cours": "Une actualité datée. Ce point d'actualité, présenté le 23 novembre 2026, relie les droits de l'enfant et l'alliance éducative avec les familles. Il faut le reprendre avec ses dates, car ce sont des éléments de novembre 2026, non des principes intemporels.\n\nLes droits de l'enfant. Le 20 novembre, Journée internationale des droits de l'enfant, renvoie à la CIDE, adoptée par l'ONU en 1989 et ratifiée par 196 États, traité de droits humains le plus ratifié au monde. Son idée centrale est que l'enfant est un sujet de droits, non seulement un être à protéger, et que la protection, l'éducation, la santé et la liberté d'expression lui sont garanties.\n\nLes obligations du professeur. L'enseignant doit les intégrer au parcours citoyen et à l'éducation morale et civique, assurer la séance annuelle obligatoire contre la maltraitance de l'article L.542-3, exercer un devoir de vigilance, parole de l'enfant recueillie et information préoccupante transmise si nécessaire, et garantir l'inclusion de chaque élève.\n\nPISA 2026 et les familles. Après l'enquête PISA 2026, le constat présenté en novembre 2026 est celui d'un décrochage familial, car la part des élèves français dont les parents demandent chaque semaine ce qu'ils apprennent en classe recule, ce qui fragilise le suivi scolaire et creuse les inégalités. En réponse, douze fiches « Ce que votre enfant va apprendre à l'École », publiées en novembre 2026, de la petite section à la troisième, trois en maternelle, cinq en élémentaire, du CP au CM2, quatre au collège. Leur objectif est de bâtir un langage commun entre l'enseignant et la maison pour accompagner la scolarité. Calendrier présenté : mise en ligne en novembre 2026, réunions parents-professeurs en 2026-2027, remise à chaque famille à la rentrée 2027.\n\nÀ retenir. Il faut dater chaque élément, la CIDE de 1989 et le 20 novembre, la séance annuelle de l'article L.542-3, puis, pour novembre 2026, le constat tiré de PISA 2026 et les douze fiches au service de l'alliance éducative.",
    "items": [
      {
        "title": "CIDE, 1989",
        "desc": "Convention internationale des droits de l'enfant adoptée par l'ONU, 196 États, traité le plus ratifié",
        "words": "20 novembre, journée des droits de l'enfant",
        "example": "Enfant sujet de droits : protection, éducation, santé, expression"
      },
      {
        "title": "Obligations du professeur",
        "desc": "Intégrer les droits en EMC, séance annuelle contre la maltraitance, vigilance et information préoccupante, inclusion",
        "words": "article L.542-3",
        "example": "Recueillir la parole de l'enfant"
      },
      {
        "title": "PISA 2026 et parents",
        "desc": "Recul des parents demandant chaque semaine ce que l'enfant apprend ; décrochage familial",
        "words": "coéducation, alliance éducative",
        "example": "Inégalités creusées par le suivi fragile"
      },
      {
        "title": "12 fiches familles",
        "desc": "« Ce que votre enfant va apprendre à l'École », novembre 2026, de la petite section à la troisième",
        "words": "3 maternelle, 5 élémentaire, 4 collège",
        "example": "Langage commun entre enseignant et maison"
      }
    ]
  }
];

const MUSIQUE_PITFALLS_MEMO = [
  [
    "coq / drapeau",
    "Coq gaulois : usage non officiel",
    "Drapeau et devise : article 2 de la Constitution"
  ],
  [
    "scrutin / démocratie",
    "Élections libres nécessaires",
    "Scrutin seul ne fait pas une démocratie"
  ],
  [
    "Athènes / démocratie pour tous",
    "Tirage au sort, Ecclésia",
    "Femmes, métèques, esclaves exclus"
  ],
  [
    "indivisible / uniforme",
    "Indivisible : unité du peuple et de la loi",
    "Pas l'uniformité : différenciation possible"
  ],
  [
    "égalité / équité",
    "Égalité en droit pour tous",
    "Équité : adapter pour l'égalité réelle"
  ],
  [
    "classe / démocratie",
    "Délégués, conseil, débat réglé",
    "La classe n'est pas souveraine, le maître garantit le cadre"
  ],
  [
    "endoctrinement / transmission",
    "Autoritaire : formater, glorifier le chef",
    "République : transmettre liberté, égalité, fraternité, laïcité"
  ],
  [
    "fraternité / morale",
    "Valeur de la devise",
    "Principe constitutionnel depuis 2018"
  ],
  [
    "France / démocratie pleine",
    "Democracy Index 2024 : 7,99 sur 10",
    "Démocratie imparfaite selon cet indice"
  ],
  [
    "sujet / citoyen",
    "Sujet : obéissance sans droit de regard",
    "Citoyen : droits, devoirs, vote éclairé"
  ]
];

const MUSIQUE_STEPS_DATA = [
  {
    "id": 1,
    "title": "Les symboles de la République",
    "subtitle": "Drapeau, Marseillaise, Marianne",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "Les symboles de la République : officiels ou d'usage ?",
        "body": "Connaître, assimiler, transmettre les symboles — et savoir distinguer les symboles officiels du symbole d'usage non officiel.\n\nOfficiels, à l'article 2 de la Constitution : le drapeau, la devise et l'hymne.\n1. Le drapeau tricolore — bleu, blanc, rouge : union du blanc royal et des couleurs de Paris, bleu et rouge ; adoption officielle le 15 février 1794. Il symbolise l'union de la Nation.\n2. La devise — Liberté, Égalité, Fraternité (détaillée à l'étape suivante).\n3. La Marseillaise — chant de guerre pour l'armée du Rhin, composé par Rouget de Lisle en 1792, hymne officiel en 1879 : chant de liberté contre la tyrannie, unité nationale.\n\nAutres symboles à connaître :\n4. Marianne — au bonnet phrygien, symbole d'affranchissement des esclaves et du peuple libre : elle incarne la liberté et la démocratie.\n5. Le sceau de l'État — Liberté assise, 1848, graveur Jacques-Jean Barre ; détenu par le garde des Sceaux, il marque l'autorité et la continuité.\n6. Le 14 juillet — fête nationale par la loi du 6 juillet 1880 : 1789, fin de l'absolutisme, et 1790, fête de la Fédération et concorde nationale.\n7. Le faisceau de licteur — des baguettes liées : l'union fait la force (on le voit sur le passeport français).\n8. Le coq gaulois — symbole d'usage non officiel : vigilance et fierté, sport et diplomatie.\n\nÀ retenir : article 2 = drapeau, devise, Marseillaise ; le coq est le seul non officiel de la liste.",
        "tip": "Symboles officiels et non officiels."
      },
      {
        "type": "qcm",
        "natureId": "val_symboles",
        "prompt": "Le drapeau tricolore est l'union du blanc royal et des couleurs de...",
        "options": [
          "Paris, bleu et rouge",
          "La Bretagne",
          "L'armée du Rhin"
        ],
        "answer": 0,
        "hint": "Union de la Nation.",
        "explanationRight": "Exact ! Blanc royal, bleu et rouge de Paris.",
        "explanationWrong": "Adoption officielle le 15 février 1794.",
        "testTip": "Bleu, blanc, rouge."
      },
      {
        "type": "qcm",
        "natureId": "val_symboles",
        "prompt": "La Marseillaise a été composée en 1792 par...",
        "options": [
          "Rouget de Lisle",
          "Jacques-Jean Barre",
          "Condorcet"
        ],
        "answer": 0,
        "hint": "Chant de guerre pour l'armée du Rhin.",
        "explanationRight": "Exact ! Rouget de Lisle, 1792, officielle en 1879.",
        "explanationWrong": "Hymne national, article 2 de la Constitution.",
        "testTip": "Rouget de Lisle 1792."
      },
      {
        "type": "clickword",
        "natureId": "val_symboles",
        "prompt": "Clique sur le symbole d'usage non officiel :",
        "tokens": [
          "Drapeau tricolore",
          "Coq gaulois",
          "Devise républicaine",
          "Marseillaise"
        ],
        "correctIndex": 1,
        "hint": "Vigilance et fierté, mais non officiel.",
        "explanationRight": "Bien vu ! Le coq, emblème d'usage, sport et diplomatie.",
        "explanationWrong": "Drapeau, devise, hymne sont à l'article 2.",
        "testTip": "Coq non officiel."
      },
      {
        "type": "duel",
        "natureId": "val_symboles",
        "word": "symboles",
        "sentenceA": "Marianne porte le bonnet phrygien, symbole d'affranchissement.",
        "sentenceB": "Marianne porte la couronne royale, symbole de la monarchie.",
        "prompt": "Dans quelle phrase la symbolique est-elle juste ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Peuple libre.",
        "explanationRight": "Exact ! Bonnet phrygien, affranchissement des esclaves et peuple libre.",
        "explanationWrong": "Marianne incarne la liberté et la démocratie.",
        "testTip": "Bonnet phrygien."
      },
      {
        "type": "qcm",
        "natureId": "val_symboles",
        "prompt": "Le 14 juillet est fête nationale par la loi du...",
        "options": [
          "6 juillet 1880",
          "15 mars 2004",
          "9 décembre 1905"
        ],
        "answer": 0,
        "hint": "Bastille et Fédération.",
        "explanationRight": "Exact ! Loi du 6 juillet 1880, 1789 et 1790.",
        "explanationWrong": "Fin de l'absolutisme et concorde nationale.",
        "testTip": "14 juillet, loi de 1880."
      },
      {
        "type": "axes",
        "natureId": "val_symboles",
        "sentence": "Faisceau de licteur ; sceau de l'État",
        "prompt": "Classe chaque symbole :",
        "axes": [
          {
            "label": "Faisceau",
            "options": [
              "L'union fait la force",
              "Liberté assise, garde des Sceaux"
            ],
            "answer": 0
          },
          {
            "label": "Sceau",
            "options": [
              "L'union fait la force",
              "Liberté assise, garde des Sceaux"
            ],
            "answer": 1
          }
        ],
        "hint": "Baguettes liées contre Liberté assise.",
        "explanationRight": "Parfait ! Faisceau, union ; sceau, autorité et continuité.",
        "explanationWrong": "Deux symboles, deux sens.",
        "testTip": "Faisceau union, sceau autorité."
      },
      {
        "type": "ardoise",
        "natureId": "val_symboles",
        "title": "Ardoise — Symboles",
        "prompt": "Écris les symboles de la République en 4 points numérotés, avec date ou référence et signification : 1) le drapeau tricolore ; 2) la Marseillaise ; 3) Marianne ; 4) quatre repères courts : a) le sceau de l'État, b) le 14 juillet, c) le coq, d) le faisceau de licteur.",
        "checklist": [
          "1) Drapeau tricolore : adoption officielle en 1794, article 2 de la Constitution, union de la Nation (blanc royal et couleurs de Paris)",
          "2) Marseillaise : Rouget de Lisle, 1792, hymne officiel en 1879, article 2",
          "3) Marianne : bonnet phrygien, affranchissement, peuple libre, liberté et démocratie",
          "4) Sceau de l'État 1848, Liberté assise ; 14 juillet, loi du 6 juillet 1880 ; coq d'usage non officiel ; faisceau de licteur, l'union fait la force"
        ],
        "tip": "Commence par les trois symboles de l'article 2, puis les repères courts du point 4."
      }
    ]
  },
  {
    "id": 2,
    "title": "Liberté, Égalité, Fraternité",
    "subtitle": "Le triptyque fondateur",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "Liberté, Égalité, Fraternité : trois valeurs indissociables",
        "body": "La devise, formulée en 1790 et officialisée en 1848 sous la IIe République, est à l'article 2 de la Constitution de 1958 et au fronton des écoles : trois droits indissociables.\n\n1. Liberté — l'autonomie de la conscience : faire tout ce qui ne nuit pas à autrui.\nRéférences : DDHC, articles 4 et 10 ; loi de 1905 pour la liberté de conscience.\nÀ l'école : esprit critique et jugement autonome des élèves, neutralité du maître.\n2. Égalité — l'égalité en droit, le refus des privilèges de naissance.\nRéférences : article 1er de la DDHC, Constitution de 1958.\nÀ l'école : école gratuite pour tous, filles et garçons, inclusion et mixité.\n3. Fraternité — le lien social et la solidarité, le secours mutuel ; pas seulement une valeur morale : un principe constitutionnel depuis 2018, consacré par le Conseil constitutionnel.\nÀ l'école : travail collectif et coopération, entraide, lutte contre le harcèlement.\n\nÀ retenir : liberté de conscience, égalité en droit, fraternité comme lien social — devise de 1848, article 2.",
        "tip": "Liberté, égalité, fraternité, article 2."
      },
      {
        "type": "qcm",
        "natureId": "val_devise",
        "prompt": "La devise a été officialisée en...",
        "options": [
          "1790",
          "1848",
          "1958"
        ],
        "answer": 1,
        "hint": "IIe République.",
        "explanationRight": "Exact ! Formulée en 1790, officialisée en 1848.",
        "explanationWrong": "Article 2 de la Constitution de 1958.",
        "testTip": "Devise 1848."
      },
      {
        "type": "qcm",
        "natureId": "val_devise",
        "prompt": "La fraternité est un principe constitutionnel depuis...",
        "options": [
          "1789",
          "1848",
          "2018"
        ],
        "answer": 2,
        "hint": "Conseil constitutionnel.",
        "explanationRight": "Exact ! Consacrée en 2018 par le Conseil constitutionnel.",
        "explanationWrong": "Pas seulement une valeur morale.",
        "testTip": "Fraternité 2018."
      },
      {
        "type": "clickword",
        "natureId": "val_devise",
        "prompt": "Clique sur l'application scolaire de la fraternité :",
        "tokens": [
          "Coopération et lutte contre le harcèlement",
          "Neutralité du maître",
          "École gratuite",
          "Esprit critique"
        ],
        "correctIndex": 0,
        "hint": "Lien social.",
        "explanationRight": "Bien vu ! Travail collectif, entraide, anti-harcèlement.",
        "explanationWrong": "Fraternité : coopération et empathie.",
        "testTip": "Fraternité = entraide."
      },
      {
        "type": "duel",
        "natureId": "val_devise",
        "word": "valeurs",
        "sentenceA": "Même dignité pour chaque être humain, refus des privilèges de naissance.",
        "sentenceB": "Pouvoir de faire tout ce qui ne nuit pas à autrui.",
        "prompt": "Dans quelle phrase définit-on l'égalité ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Égalité en droit.",
        "explanationRight": "Exact ! Égalité en droit, article 1er de la DDHC.",
        "explanationWrong": "La phrase B définit la liberté.",
        "testTip": "Égalité en droit."
      },
      {
        "type": "qcm",
        "natureId": "val_devise",
        "prompt": "À l'école, la liberté se traduit notamment par...",
        "options": [
          "L'esprit critique et le jugement autonome",
          "L'obéissance sans question",
          "Le tri des élèves"
        ],
        "answer": 0,
        "hint": "Autonomie de la conscience.",
        "explanationRight": "Exact ! Esprit critique, neutralité du maître.",
        "explanationWrong": "Liberté de conscience à l'école.",
        "testTip": "Liberté = esprit critique."
      },
      {
        "type": "axes",
        "natureId": "val_devise",
        "sentence": "Inclusion et mixité filles-garçons ; coopération et empathie",
        "prompt": "Classe chaque application :",
        "axes": [
          {
            "label": "Inclusion, mixité",
            "options": [
              "Égalité",
              "Fraternité"
            ],
            "answer": 0
          },
          {
            "label": "Coopération, empathie",
            "options": [
              "Égalité",
              "Fraternité"
            ],
            "answer": 1
          }
        ],
        "hint": "Droits contre lien social.",
        "explanationRight": "Parfait ! Égalité des chances d'un côté, lien social de l'autre.",
        "explanationWrong": "Deux valeurs, deux applications scolaires.",
        "testTip": "Égalité / fraternité."
      },
      {
        "type": "ardoise",
        "natureId": "val_devise",
        "title": "Ardoise — Trois valeurs",
        "prompt": "Écris en 4 points numérotés : pour chaque valeur, la définition, la référence juridique et une application à l'école. 1) la liberté ; 2) l'égalité ; 3) la fraternité ; 4) la devise elle-même : dates et place dans la Constitution.",
        "checklist": [
          "1) Liberté : autonomie de la conscience, DDHC articles 4 et 10 ; à l'école, esprit critique et neutralité du maître",
          "2) Égalité : égalité en droit, refus des privilèges, article 1er de la DDHC ; à l'école, gratuité, inclusion et mixité",
          "3) Fraternité : lien social et solidarité, principe constitutionnel depuis 2018 ; à l'école, coopération et lutte contre le harcèlement",
          "4) Devise : formulée en 1790, officialisée en 1848, article 2 de la Constitution, au fronton des écoles"
        ],
        "tip": "Même trio pour chaque valeur : définition → référence → application à l'école."
      }
    ]
  },
  {
    "id": 3,
    "title": "Définir la démocratie",
    "subtitle": "D'Athènes à la représentation",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "Définir la démocratie : du peuple au pouvoir",
        "body": "Démocratie vient de dêmos, le peuple, et kratos, le pouvoir : le pouvoir du peuple. Mais qui est « le peuple », et comment exerce-t-il ce pouvoir ?\n\n1. Athènes, Ve siècle avant J.-C. — démocratie directe : tirage au sort des magistrats, Ecclésia, l'assemblée des citoyens.\nLimite majeure : les femmes, les métèques et les esclaves en sont exclus. Directe, mais pas pour tous.\n2. Le tournant représentatif — dans la démocratie moderne, le pouvoir est délégué aux élus, avec des élections périodiques et un contrôle citoyen.\nSans élection ni contrôle, pas de démocratie.\n3. La souveraineté — elle appartient exclusivement au peuple (article 3 de la Constitution) : gouvernement du peuple, par le peuple et pour le peuple (article 2).\n4. Trois dimensions en tension — représenter (déléguer aux élus), délibérer (débattre rationnellement avant le vote), participer (prendre part directement aux décisions).\n\nÀ retenir : dêmos et kratos à Athènes, puis représentation, délibération, participation — trois dimensions à articuler.",
        "tip": "Représenter, délibérer, participer."
      },
      {
        "type": "qcm",
        "natureId": "val_democratie_def",
        "prompt": "Démocratie vient de dêmos et kratos, c'est-à-dire...",
        "options": [
          "Le peuple et le pouvoir",
          "Le roi et la loi",
          "La cité et l'armée"
        ],
        "answer": 0,
        "hint": "Athènes.",
        "explanationRight": "Exact ! Dêmos, le peuple, kratos, le pouvoir.",
        "explanationWrong": "Racines athéniennes, Ve siècle avant J.-C.",
        "testTip": "Dêmos + kratos."
      },
      {
        "type": "qcm",
        "natureId": "val_democratie_def",
        "prompt": "À Athènes, qui était exclu de la démocratie ?",
        "options": [
          "Les citoyens tirés au sort",
          "Les femmes, les métèques et les esclaves",
          "Les orateurs de l'Ecclésia"
        ],
        "answer": 1,
        "hint": "Démocratie limitée.",
        "explanationRight": "Exact ! Femmes, métèques, esclaves exclus.",
        "explanationWrong": "Démocratie directe mais pas pour tous.",
        "testTip": "Exclusions athéniennes."
      },
      {
        "type": "clickword",
        "natureId": "val_democratie_def",
        "prompt": "Clique sur la dimension « débattre rationnellement avant le vote » :",
        "tokens": [
          "Représentation",
          "Délibération",
          "Participation",
          "Souveraineté"
        ],
        "correctIndex": 1,
        "hint": "Débattre avant de décider.",
        "explanationRight": "Bien vu ! La délibération.",
        "explanationWrong": "Représenter, délibérer, participer.",
        "testTip": "Délibération = débattre."
      },
      {
        "type": "duel",
        "natureId": "val_democratie_def",
        "word": "démocratie",
        "sentenceA": "Déléguer la décision à des représentants élus et contrôlés.",
        "sentenceB": "Décider seul, sans élection ni contrôle, au nom du peuple.",
        "prompt": "Dans quelle phrase la démocratie représentative est-elle respectée ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Délégation et contrôle.",
        "explanationRight": "Exact ! Délégation aux élus, contrôle citoyen, élections périodiques.",
        "explanationWrong": "Sans élection ni contrôle, pas de démocratie.",
        "testTip": "Élus et contrôle."
      },
      {
        "type": "qcm",
        "natureId": "val_democratie_def",
        "prompt": "La souveraineté nationale appartient, selon l'article 3, à...",
        "options": [
          "Au président seul",
          "Exclusivement au peuple français",
          "Aux élus seuls"
        ],
        "answer": 1,
        "hint": "Constitution de 1958.",
        "explanationRight": "Exact ! Au peuple, gouvernement du peuple, par et pour le peuple.",
        "explanationWrong": "Articles 2 et 3 de la Constitution.",
        "testTip": "Souveraineté du peuple."
      },
      {
        "type": "axes",
        "natureId": "val_democratie_def",
        "sentence": "Tirage au sort à Athènes ; élections périodiques modernes",
        "prompt": "Classe chaque pratique :",
        "axes": [
          {
            "label": "Tirage au sort",
            "options": [
              "Démocratie athénienne directe",
              "Démocratie représentative"
            ],
            "answer": 0
          },
          {
            "label": "Élections périodiques",
            "options": [
              "Démocratie athénienne directe",
              "Démocratie représentative"
            ],
            "answer": 1
          }
        ],
        "hint": "Directe contre représentative.",
        "explanationRight": "Parfait ! Deux âges de la démocratie.",
        "explanationWrong": "D'Athènes au tournant représentatif.",
        "testTip": "Directe / représentative."
      },
      {
        "type": "ardoise",
        "natureId": "val_democratie_def",
        "title": "Ardoise — Définir la démocratie",
        "prompt": "Écris une définition de la démocratie en 4 points numérotés, d'Athènes à aujourd'hui : 1) l'origine du mot et Athènes ; 2) la limite de la démocratie athénienne ; 3) le tournant représentatif ; 4) les trois dimensions de la démocratie aujourd'hui.",
        "checklist": [
          "1) Dêmos (le peuple) et kratos (le pouvoir) ; Athènes, Ve siècle avant J.-C., tirage au sort et Ecclésia",
          "2) Limite : femmes, métèques et esclaves exclus de la démocratie athénienne",
          "3) Tournant représentatif : délégation aux élus, élections périodiques, contrôle citoyen",
          "4) Trois dimensions en tension : représentation, délibération, participation"
        ],
        "tip": "Suis la chronologie : Athènes → sa limite → représentation → trois dimensions."
      }
    ]
  },
  {
    "id": 4,
    "title": "Critères et mesure de la démocratie",
    "subtitle": "Au-delà des urnes",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 4",
        "title": "Les critères de la démocratie : au-delà des urnes",
        "body": "Un scrutin seul ne fait pas une démocratie : sans libertés ni État de droit, l'élection peut légitimer un pouvoir autoritaire. Il faut quatre critères réunis.\n\n1. Souveraineté et scrutin — des élections libres, régulières et transparentes, avec possibilité d'alternance.\n2. État de droit et séparation des pouvoirs — les gouvernants sont soumis à la loi, les pouvoirs se contrôlent mutuellement.\n3. Libertés publiques — liberté d'expression, de la presse, de conscience, d'association.\n4. Pluralisme et protection des minorités — l'opposition est protégée, contre la tyrannie de la majorité.\n\nMesurer : au Democracy Index 2024 (EIU), la France obtient 7,99 sur 10 et est classée démocratie imparfaite.\nÀ citer avec l'indice, l'année et le score.\n\nÀ retenir : scrutin, État de droit, libertés, pluralisme — les quatre ensemble, jamais le scrutin seul.",
        "tip": "Scrutin, État de droit, libertés, pluralisme."
      },
      {
        "type": "qcm",
        "natureId": "val_democratie_criteres",
        "prompt": "« Un scrutin seul ne fait pas une démocratie » signifie que sans libertés ni État de droit, l'élection...",
        "options": [
          "Légitime un pouvoir autoritaire",
          "Suffit toujours",
          "Est interdite"
        ],
        "answer": 0,
        "hint": "Au-delà des urnes.",
        "explanationRight": "Exact ! Elle peut légitimer un pouvoir autoritaire.",
        "explanationWrong": "Quatre critères, pas un seul.",
        "testTip": "Scrutin seul insuffisant."
      },
      {
        "type": "qcm",
        "natureId": "val_democratie_criteres",
        "prompt": "Au Democracy Index 2024, la France est classée...",
        "options": [
          "Démocratie pleine",
          "Démocratie imparfaite, 7,99 sur 10",
          "Régime hybride"
        ],
        "answer": 1,
        "hint": "EIU, 2024.",
        "explanationRight": "Exact ! 7,99 sur 10, démocratie imparfaite.",
        "explanationWrong": "Citer l'indice, l'année et le score.",
        "testTip": "France 7,99, imparfaite."
      },
      {
        "type": "clickword",
        "natureId": "val_democratie_criteres",
        "prompt": "Clique sur un critère de démocratie :",
        "tokens": [
          "Pluralisme et protection des minorités",
          "Culte du chef",
          "Presse muselée",
          "Pouvoir sans contrôle"
        ],
        "correctIndex": 0,
        "hint": "Contre la tyrannie de la majorité.",
        "explanationRight": "Bien vu ! Pluralisme et minorités protégées.",
        "explanationWrong": "Quatre critères fondamentaux.",
        "testTip": "Pluralisme."
      },
      {
        "type": "duel",
        "natureId": "val_democratie_criteres",
        "word": "critères",
        "sentenceA": "Élections libres, presse libre, juges indépendants, opposition protégée.",
        "sentenceB": "Élections organisées, mais presse ciblée et contre-pouvoirs affaiblis.",
        "prompt": "Dans quelle phrase les quatre critères sont-ils réunis ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Scrutin, droit, libertés, pluralisme.",
        "explanationRight": "Exact ! Les quatre critères ensemble.",
        "explanationWrong": "La phrase B décrit un recul démocratique.",
        "testTip": "Quatre critères ensemble."
      },
      {
        "type": "qcm",
        "natureId": "val_symboles",
        "prompt": "Rappel : le coq gaulois est un symbole...",
        "options": [
          "Officiel, article 2",
          "D'usage non officiel",
          "Interdit"
        ],
        "answer": 1,
        "hint": "Vigilance et fierté.",
        "explanationRight": "Exact ! Usage non officiel, monuments, diplomatie, sport.",
        "explanationWrong": "Drapeau et devise sont officiels.",
        "testTip": "Coq non officiel."
      },
      {
        "type": "axes",
        "natureId": "val_democratie_criteres",
        "sentence": "Alternance possible ; opposition protégée",
        "prompt": "Classe chaque garantie :",
        "axes": [
          {
            "label": "Alternance",
            "options": [
              "Souveraineté et scrutin",
              "Pluralisme et minorités"
            ],
            "answer": 0
          },
          {
            "label": "Opposition protégée",
            "options": [
              "Souveraineté et scrutin",
              "Pluralisme et minorités"
            ],
            "answer": 1
          }
        ],
        "hint": "Voter contre s'opposer.",
        "explanationRight": "Parfait ! Scrutin d'un côté, pluralisme de l'autre.",
        "explanationWrong": "Deux critères distincts.",
        "testTip": "Scrutin / pluralisme."
      },
      {
        "type": "ardoise",
        "natureId": "val_democratie_criteres",
        "title": "Ardoise — Quatre critères",
        "prompt": "Écris en 5 points numérotés : 1) le premier critère, et pourquoi un scrutin seul ne suffit pas ; 2) le deuxième critère ; 3) le troisième critère ; 4) le quatrième critère ; 5) l'exemple mesuré de la France, avec indice, année et score.",
        "checklist": [
          "1) Souveraineté et scrutin libre, régulier, transparent, avec alternance ; seul, le scrutin peut légitimer un pouvoir autoritaire",
          "2) État de droit et séparation des pouvoirs : les gouvernants soumis à la loi",
          "3) Libertés publiques : expression, presse, conscience, association",
          "4) Pluralisme et protection des minorités, contre la tyrannie de la majorité",
          "5) France : 7,99 sur 10 au Democracy Index 2024, démocratie imparfaite"
        ],
        "tip": "Quatre critères dans l'ordre, puis le chiffre : indice, année, score, classement."
      }
    ]
  },
  {
    "id": 5,
    "title": "Institutions de la Ve République",
    "subtitle": "Semi-présidentiel",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "Ve République : trois pouvoirs, un équilibre",
        "body": "La Ve République est un régime semi-présidentiel, à parlementarisme rationalisé : un exécutif fort, mais contrôlé.\n\n1. L'exécutif — le président de la République, élu au suffrage direct, chargé notamment de la défense et de la diplomatie ; le Premier ministre, responsable devant l'Assemblée nationale.\n2. Le législatif, bicaméral — l'Assemblée nationale, élue au suffrage direct, qui peut voter une motion de censure ; le Sénat, élu par les grands électeurs ; les textes font la navette entre les deux chambres.\n3. La justice et le contrôle — l'autorité judiciaire, le Conseil d'État, et le Conseil constitutionnel, qui contrôle la constitutionnalité des lois, a priori et par la QPC : les gouvernants sont soumis à la loi.\n4. La souveraineté — exercée par les représentants élus au suffrage universel et, ponctuellement, par référendum.\nTensions du cas français : abstention, article 49.3, place des minorités.\nRepère école : délégués et débat en classe, oui, mais la classe n'est pas souveraine : le maître reste garant du cadre.\n\nÀ retenir : exécutif fort, Parlement bicaméral qui contrôle, justice et Conseil constitutionnel qui veillent.",
        "tip": "Exécutif, législatif, justice et contrôle."
      },
      {
        "type": "qcm",
        "natureId": "val_institutions",
        "prompt": "Le Premier ministre est responsable devant...",
        "options": [
          "L'Assemblée nationale",
          "Le Sénat seul",
          "Le Conseil constitutionnel"
        ],
        "answer": 0,
        "hint": "Exécutif contrôlé.",
        "explanationRight": "Exact ! Responsable devant l'Assemblée, motion de censure possible.",
        "explanationWrong": "Équilibre des pouvoirs.",
        "testTip": "PM responsable devant l'Assemblée."
      },
      {
        "type": "qcm",
        "natureId": "val_institutions",
        "prompt": "Le Parlement français est bicaméral, composé de...",
        "options": [
          "Assemblée nationale et Sénat",
          "Président et Premier ministre",
          "Conseil d'État et QPC"
        ],
        "answer": 0,
        "hint": "Deux chambres.",
        "explanationRight": "Exact ! Assemblée au suffrage direct, Sénat par les grands électeurs.",
        "explanationWrong": "Navette entre les deux chambres.",
        "testTip": "Assemblée et Sénat."
      },
      {
        "type": "clickword",
        "natureId": "val_institutions",
        "prompt": "Clique sur l'organe du contrôle de constitutionnalité :",
        "tokens": [
          "Conseil constitutionnel",
          "Assemblée nationale",
          "Sénat",
          "Premier ministre"
        ],
        "correctIndex": 0,
        "hint": "Contrôle a priori et QPC.",
        "explanationRight": "Bien vu ! Conseil constitutionnel.",
        "explanationWrong": "État de droit : gouvernants soumis à la loi.",
        "testTip": "Conseil constitutionnel."
      },
      {
        "type": "duel",
        "natureId": "val_institutions",
        "word": "institutions",
        "sentenceA": "Les élèves élisent des délégués, le maître garantit le cadre légal.",
        "sentenceB": "La classe vote l'abolition du règlement et devient souveraine.",
        "prompt": "Dans quelle phrase la démocratie à l'école est-elle juste ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Classe non souveraine.",
        "explanationRight": "Exact ! Délégués et débat, mais maître garant du cadre.",
        "explanationWrong": "Piège : la classe n'est pas souveraine.",
        "testTip": "Maître garant du cadre."
      },
      {
        "type": "qcm",
        "natureId": "val_institutions",
        "prompt": "Le régime de la Ve République est dit...",
        "options": [
          "Semi-présidentiel",
          "Parlementaire pur",
          "Présidentiel sans contrôle"
        ],
        "answer": 0,
        "hint": "Exécutif fort, contrôle juridictionnel.",
        "explanationRight": "Exact ! Semi-présidentiel, parlementarisme rationalisé.",
        "explanationWrong": "Équilibre des pouvoirs.",
        "testTip": "Semi-présidentiel."
      },
      {
        "type": "axes",
        "natureId": "val_institutions",
        "sentence": "Motion de censure ; question prioritaire de constitutionnalité",
        "prompt": "Classe chaque mécanisme :",
        "axes": [
          {
            "label": "Motion de censure",
            "options": [
              "Contrôle parlementaire",
              "Contrôle constitutionnel"
            ],
            "answer": 0
          },
          {
            "label": "QPC",
            "options": [
              "Contrôle parlementaire",
              "Contrôle constitutionnel"
            ],
            "answer": 1
          }
        ],
        "hint": "Assemblée contre Conseil constitutionnel.",
        "explanationRight": "Parfait ! Deux contrôles différents.",
        "explanationWrong": "Équilibre des pouvoirs en actes.",
        "testTip": "Censure / QPC."
      },
      {
        "type": "ardoise",
        "natureId": "val_institutions",
        "title": "Ardoise — Institutions",
        "prompt": "Écris l'architecture de la Ve République en 4 points numérotés : 1) l'exécutif ; 2) le législatif ; 3) la justice et le contrôle de constitutionnalité ; 4) une tension du cas français, au choix parmi celles du mémo.",
        "checklist": [
          "1) Exécutif : président élu au suffrage direct ; Premier ministre responsable devant l'Assemblée nationale",
          "2) Législatif bicaméral : Assemblée nationale et Sénat, navette des textes, motion de censure possible",
          "3) Justice et contrôle : Conseil constitutionnel (contrôle a priori et QPC), Conseil d'État, gouvernants soumis à la loi",
          "4) Une tension nommée et expliquée en une phrase : abstention, article 49.3 ou place des minorités"
        ],
        "tip": "Un pouvoir par point, dans l'ordre : exécutif → législatif → justice → tension."
      }
    ]
  },
  {
    "id": 6,
    "title": "Indivisible et sociale",
    "subtitle": "Unité et justice",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 6",
        "title": "Indivisible et sociale : l'unité n'est pas l'uniformité",
        "body": "« L'indivisibilité n'est pas l'uniformité » : même loi pour tous, mais des actions adaptées aux besoins. C'est la phrase clé à réutiliser.\n\n1. Indivisible — un peuple unique, dont aucune section ne peut s'attribuer la souveraineté ; la même loi sur tout le territoire.\nLa décentralisation existe, mais sans fédéralisme. Tensions : langues régionales, outre-mer, universalisme.\n2. Sociale — la solidarité nationale et l'égalité réelle : services publics, protection face aux risques de la vie.\nRéférence : le préambule de la Constitution de 1946, droits sociaux et solidarité nationale ; formule complète à l'article 1er de 1958.\n3. Quatre piliers de cohésion — la redistribution (ex. impôt progressif) ; la péréquation, soutien aux territoires moins favorisés ; l'universalisme, primauté du citoyen sur les origines ; l'école commune.\n4. La traduction scolaire — des programmes nationaux communs pour tous, et en même temps différenciation et école inclusive : chemins adaptés dans une loi commune, équité en classe.\n\nÀ retenir : unité du peuple et de la loi, justice sociale par la solidarité — et à l'école, programmes communs et différenciation.",
        "tip": "Unité et justice sociale."
      },
      {
        "type": "qcm",
        "natureId": "val_indivisible_sociale",
        "prompt": "« L'indivisibilité n'est pas l'uniformité » signifie que...",
        "options": [
          "On peut adapter l'action aux besoins dans une loi commune",
          "Tout doit être identique partout",
          "Les territoires sont indépendants"
        ],
        "answer": 0,
        "hint": "Unité sans uniformité.",
        "explanationRight": "Exact ! Même loi, actions adaptées, équité.",
        "explanationWrong": "Phrase clé du cours.",
        "testTip": "Indivisible ≠ uniforme."
      },
      {
        "type": "qcm",
        "natureId": "val_indivisible_sociale",
        "prompt": "La République sociale repose notamment sur le préambule de...",
        "options": [
          "1789",
          "1946",
          "2004"
        ],
        "answer": 1,
        "hint": "Droits sociaux.",
        "explanationRight": "Exact ! Préambule de 1946, droits sociaux et solidarité nationale.",
        "explanationWrong": "Article 1er de 1958 pour la formule complète.",
        "testTip": "Préambule 1946."
      },
      {
        "type": "clickword",
        "natureId": "val_indivisible_sociale",
        "prompt": "Clique sur un pilier de la cohésion républicaine :",
        "tokens": [
          "Péréquation vers les territoires moins favorisés",
          "Sélection des élèves",
          "Uniformité aveugle",
          "Stigmatisation sociale"
        ],
        "correctIndex": 0,
        "hint": "Quatre piliers.",
        "explanationRight": "Bien vu ! Redistribution, péréquation, universalisme, école commune.",
        "explanationWrong": "Soutien aux territoires moins favorisés.",
        "testTip": "Péréquation."
      },
      {
        "type": "duel",
        "natureId": "val_indivisible_sociale",
        "word": "indivisible",
        "sentenceA": "Programmes nationaux communs, différenciation en classe selon les besoins.",
        "sentenceB": "Programmes différents selon les origines des élèves, droits collectifs communautaires.",
        "prompt": "Dans quelle phrase indivisibilité et équité sont-elles articulées ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Unité et adaptation.",
        "explanationRight": "Exact ! Programmes communs, chemins adaptés.",
        "explanationWrong": "Universalisme : primauté du citoyen sur les origines.",
        "testTip": "Commun et adapté."
      },
      {
        "type": "qcm",
        "natureId": "val_democratie_criteres",
        "prompt": "Rappel : la France au Democracy Index 2024 obtient...",
        "options": [
          "9,50 sur 10",
          "7,99 sur 10",
          "4,20 sur 10"
        ],
        "answer": 1,
        "hint": "Démocratie imparfaite.",
        "explanationRight": "Exact ! 7,99 sur 10, démocratie imparfaite.",
        "explanationWrong": "Indice EIU 2024.",
        "testTip": "7,99 sur 10."
      },
      {
        "type": "axes",
        "natureId": "val_indivisible_sociale",
        "sentence": "Même loi sur tout le territoire ; impôt progressif et aides sociales",
        "prompt": "Classe chaque principe :",
        "axes": [
          {
            "label": "Même loi partout",
            "options": [
              "République indivisible",
              "République sociale"
            ],
            "answer": 0
          },
          {
            "label": "Impôt progressif",
            "options": [
              "République indivisible",
              "République sociale"
            ],
            "answer": 1
          }
        ],
        "hint": "Unité contre solidarité.",
        "explanationRight": "Parfait ! Indivisible d'un côté, sociale de l'autre.",
        "explanationWrong": "Deux principes articulés.",
        "testTip": "Indivisible / sociale."
      },
      {
        "type": "ardoise",
        "natureId": "val_indivisible_sociale",
        "title": "Ardoise — Indivisible et sociale",
        "prompt": "Écris un paragraphe en 4 points numérotés articulant indivisibilité et République sociale : 1) indivisible ; 2) sociale, avec sa référence ; 3) les piliers de la cohésion ; 4) la traduction à l'école.",
        "checklist": [
          "1) Indivisible : peuple unique, même loi partout, décentralisation sans fédéralisme",
          "2) Sociale : solidarité nationale, égalité réelle, services publics ; préambule de 1946",
          "3) Cohésion : redistribution, péréquation, universalisme, école commune",
          "4) École : programmes nationaux communs, différenciation, inclusion et équité — l'indivisibilité n'est pas l'uniformité"
        ],
        "tip": "Termine par l'école : c'est là que l'unité et l'adaptation se rejoignent."
      }
    ]
  },
  {
    "id": 7,
    "title": "La République à l'École",
    "subtitle": "Fonctions, murs, fonctionnaire",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 7",
        "title": "La République à l'École : les murs parlent, le maître incarne",
        "body": "L'école républicaine transmet des valeurs sans endoctriner : elle forme un citoyen acteur, pas un sujet soumis.\n\n1. Les cinq fonctions de l'école — socialisation politique ; former des citoyens ; instruire pour émanciper, arracher aux déterminismes (le projet de Jules Ferry : le savoir contre l'ignorance et les superstitions) ; former des acteurs économiques ; former des acteurs sociaux du vivre-ensemble.\n2. Les affichages obligatoires, « les murs parlent » — devise et drapeau sur la façade ; DDHC dans le hall ; charte de la laïcité à l'entrée ; paroles de la Marseillaise en classe.\n3. L'architecture et la mémoire — l'école au centre de la cité, espace sanctuarisé, égalité spatiale ; les journées mémorielles : 11 novembre, 8 mai, 9 décembre, 16 octobre.\n4. Le professeur fonctionnaire — au service de l'intérêt général et de la Nation, en droit public : neutralité, réserve, exemplarité.\nSa compétence P3 : faire partager les valeurs de la République, maîtriser les institutions, faire vivre la laïcité, prévenir discriminations, sexisme et harcèlement.\n\nÀ retenir : cinq fonctions, des murs qui parlent, des journées de mémoire, un professeur fonctionnaire porteur de la compétence P3.",
        "tip": "Transmettre sans endoctriner."
      },
      {
        "type": "qcm",
        "natureId": "val_ecole",
        "prompt": "Instruire la population pour émanciper, arracher aux déterminismes, c'est le projet de...",
        "options": [
          "Jules Ferry, école républicaine et laïque",
          "L'Ancien Régime",
          "L'endoctrinement autoritaire"
        ],
        "answer": 0,
        "hint": "Esprit critique contre les dogmes.",
        "explanationRight": "Exact ! Cœur du projet républicain et laïc de Jules Ferry.",
        "explanationWrong": "Savoir contre ignorance et superstitions.",
        "testTip": "Ferry, émancipation."
      },
      {
        "type": "qcm",
        "natureId": "val_ecole",
        "prompt": "La compétence P3 du professeur des écoles est...",
        "options": [
          "Faire partager les valeurs de la République",
          "Tenir la comptabilité",
          "Choisir les programmes seul"
        ],
        "answer": 0,
        "hint": "Référentiel de compétences.",
        "explanationRight": "Exact ! Maîtriser les institutions, faire vivre la laïcité, prévenir les discriminations.",
        "explanationWrong": "Compétence P3 à citer.",
        "testTip": "P3 : valeurs de la République."
      },
      {
        "type": "clickword",
        "natureId": "val_ecole",
        "prompt": "Clique sur un affichage obligatoire à l'école :",
        "tokens": [
          "Devise et drapeau sur la façade",
          "Publicité commerciale",
          "Affiches de partis",
          "Photos de famille"
        ],
        "correctIndex": 0,
        "hint": "Les murs parlent.",
        "explanationRight": "Bien vu ! Devise et drapeau visibles, lois de 2013 et 2022.",
        "explanationWrong": "DDHC, charte, Marseillaise aussi.",
        "testTip": "Affichages obligatoires."
      },
      {
        "type": "duel",
        "natureId": "val_ecole",
        "word": "école",
        "sentenceA": "Transmettre liberté, égalité, fraternité, laïcité, et donner les codes du pacte républicain.",
        "sentenceB": "Formater les esprits, glorifier le chef, embrigader la jeunesse.",
        "prompt": "Dans quelle phrase l'école est-elle républicaine et démocratique ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Transmission contre endoctrinement.",
        "explanationRight": "Exact ! Transmettre des valeurs, pas formater.",
        "explanationWrong": "La phrase B décrit les régimes autoritaires.",
        "testTip": "Transmettre, pas endoctriner."
      },
      {
        "type": "qcm",
        "natureId": "val_ecole",
        "prompt": "Le professeur des écoles, fonctionnaire, est au service de...",
        "options": [
          "L'intérêt général et de la Nation",
          "Un employeur lucratif",
          "Ses convictions personnelles"
        ],
        "answer": 0,
        "hint": "Droit public.",
        "explanationRight": "Exact ! Intérêt général, neutralité, réserve, exemplarité.",
        "explanationWrong": "Code général de la fonction publique.",
        "testTip": "Intérêt général."
      },
      {
        "type": "axes",
        "natureId": "val_ecole",
        "sentence": "Sujet soumis sans droit de regard ; citoyen acteur doté de droits et de vote",
        "prompt": "Classe chaque figure :",
        "axes": [
          {
            "label": "Sujet soumis",
            "options": [
              "Ancien Régime",
              "République, Condorcet"
            ],
            "answer": 0
          },
          {
            "label": "Citoyen acteur",
            "options": [
              "Ancien Régime",
              "République, Condorcet"
            ],
            "answer": 1
          }
        ],
        "hint": "Obéissance contre citoyenneté.",
        "explanationRight": "Parfait ! Du sujet au citoyen.",
        "explanationWrong": "Condorcet : rendre le citoyen capable des fonctions publiques.",
        "testTip": "Sujet / citoyen."
      },
      {
        "type": "ardoise",
        "natureId": "val_ecole",
        "title": "Ardoise — République à l'École",
        "prompt": "Écris en 4 points numérotés : 1) les fonctions de l'école ; 2) l'incarnation de la République dans les murs ; 3) les journées mémorielles ; 4) la posture du professeur fonctionnaire et sa compétence P3.",
        "checklist": [
          "1) Cinq fonctions, dont instruire pour émanciper et former des citoyens (socialiser, acteurs économiques, vivre-ensemble)",
          "2) Affichages obligatoires : devise et drapeau sur la façade, DDHC, charte de la laïcité, Marseillaise",
          "3) Journées mémorielles : 11 novembre, 8 mai, 9 décembre, 16 octobre",
          "4) Professeur fonctionnaire : intérêt général, neutralité, réserve, exemplarité ; compétence P3, faire partager les valeurs de la République"
        ],
        "tip": "Du plus général au plus concret : fonctions → murs → journées → professeur."
      }
    ]
  },
  {
    "id": 8,
    "title": "Droits de l'enfant et alliance éducative",
    "subtitle": "Actualité du 23 novembre 2026",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 8",
        "title": "Droits de l'enfant et alliance éducative (actualité 2026)",
        "body": "Point d'actualité du 23 novembre 2026, à dater dans une copie : l'enfant est un sujet de droits, et l'école renforce son alliance avec les familles.\n\n1. La CIDE — Convention internationale des droits de l'enfant, adoptée par l'ONU en 1989, ratifiée par 196 États : le traité le plus ratifié.\nJournée internationale des droits de l'enfant : le 20 novembre. Droits visés : protection, éducation, santé, expression.\n2. Les obligations du professeur — intégrer les droits de l'enfant en EMC ; séance annuelle obligatoire de prévention contre la maltraitance ; vigilance : recueillir la parole de l'enfant et transmettre une information préoccupante ; inclusion de tous les élèves.\n3. Le constat PISA 2026 — recul des parents qui demandent chaque semaine à leur enfant ce qu'il apprend : un décrochage familial qui creuse les inégalités, car le suivi à la maison devient fragile.\n4. La réponse, novembre 2026 — 12 fiches pour les familles, « Ce que votre enfant va apprendre à l'École », de la petite section à la troisième : un langage commun entre l'enseignant et la maison, pour la coéducation.\n\nÀ retenir : CIDE 1989 et enfant sujet de droits ; en novembre 2026, 12 fiches familles après le constat PISA 2026.",
        "tip": "Actualité datée : novembre 2026."
      },
      {
        "type": "qcm",
        "natureId": "val_actualite",
        "prompt": "La Convention internationale des droits de l'enfant a été adoptée en...",
        "options": [
          "1789",
          "1989",
          "2013"
        ],
        "answer": 1,
        "hint": "ONU.",
        "explanationRight": "Exact ! 1989, 196 États, traité le plus ratifié.",
        "explanationWrong": "Enfant sujet de droits.",
        "testTip": "CIDE 1989."
      },
      {
        "type": "qcm",
        "natureId": "val_actualite",
        "prompt": "La journée internationale des droits de l'enfant est le...",
        "options": [
          "20 novembre",
          "9 décembre",
          "14 juillet"
        ],
        "answer": 0,
        "hint": "Point d'actualité.",
        "explanationRight": "Exact ! Le 20 novembre.",
        "explanationWrong": "Protection, éducation, santé, expression.",
        "testTip": "20 novembre."
      },
      {
        "type": "clickword",
        "natureId": "val_actualite",
        "prompt": "Clique sur une obligation du professeur pour les droits de l'enfant :",
        "tokens": [
          "Recueillir la parole et transmettre une information préoccupante",
          "Ignorer les signaux de maltraitance",
          "Séparer école et familles",
          "Réserver l'éducation à certains"
        ],
        "correctIndex": 0,
        "hint": "Devoir de vigilance.",
        "explanationRight": "Bien vu ! Vigilance, parole recueillie, information préoccupante.",
        "explanationWrong": "Séance annuelle obligatoire contre la maltraitance.",
        "testTip": "Vigilance."
      },
      {
        "type": "duel",
        "natureId": "val_actualite",
        "word": "familles",
        "sentenceA": "Douze fiches pour bâtir un langage commun entre enseignant et maison.",
        "sentenceB": "Aucune information aux familles sur ce que l'enfant apprend.",
        "prompt": "Dans quelle phrase l'alliance éducative est-elle renforcée ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Coéducation.",
        "explanationRight": "Exact ! Fiches de novembre 2026, de la petite section à la troisième.",
        "explanationWrong": "Après le constat PISA 2026 de décrochage familial.",
        "testTip": "Alliance éducative."
      },
      {
        "type": "qcm",
        "natureId": "val_ecole",
        "prompt": "Rappel : la compétence P3 demande aussi de combattre activement...",
        "options": [
          "Le sexisme et le harcèlement",
          "La mixité",
          "La laïcité"
        ],
        "answer": 0,
        "hint": "Prévention des discriminations.",
        "explanationRight": "Exact ! Identifier et prévenir discriminations, sexisme, harcèlement.",
        "explanationWrong": "Faire partager les valeurs de la République.",
        "testTip": "P3 anti-discriminations."
      },
      {
        "type": "axes",
        "natureId": "val_actualite",
        "sentence": "Séance annuelle contre la maltraitance ; fiches « Ce que votre enfant va apprendre »",
        "prompt": "Classe chaque dispositif :",
        "axes": [
          {
            "label": "Séance maltraitance",
            "options": [
              "Droits de l'enfant, protection",
              "Alliance avec les familles"
            ],
            "answer": 0
          },
          {
            "label": "Fiches familles",
            "options": [
              "Droits de l'enfant, protection",
              "Alliance avec les familles"
            ],
            "answer": 1
          }
        ],
        "hint": "Protection contre coéducation.",
        "explanationRight": "Parfait ! Protection de l'enfant et alliance éducative.",
        "explanationWrong": "Deux volets du point d'actualité.",
        "testTip": "Protection / alliance."
      },
      {
        "type": "ardoise",
        "natureId": "val_actualite",
        "title": "Ardoise — Actualité argumentée",
        "prompt": "Écris un paragraphe daté, comme en copie, en 4 points numérotés : 1) la date du point d'actualité ; 2) la CIDE et les droits de l'enfant ; 3) les obligations du professeur ; 4) le constat PISA 2026 et la réponse des 12 fiches familles.",
        "checklist": [
          "1) Point d'actualité du 23 novembre 2026, daté explicitement",
          "2) CIDE adoptée par l'ONU en 1989, 196 États, journée du 20 novembre, enfant sujet de droits",
          "3) Obligations : droits en EMC, séance annuelle contre la maltraitance, vigilance et information préoccupante, inclusion",
          "4) PISA 2026 : décrochage du suivi familial ; 12 fiches familles de novembre 2026, langage commun école-maison"
        ],
        "tip": "Date d'abord, puis droits → obligations → constat PISA → fiches familles."
      }
    ]
  }
];

const MUSIQUE_EXAM_BANK_L2 = [
  {
    "natureId": "val_symboles",
    "sentence": "Bleu, blanc, rouge, adoption officielle le 15 février 1794.",
    "target": "15 février 1794",
    "prompt": "De quel symbole s'agit-il ?",
    "options": [
      "La Marseillaise",
      "Le drapeau tricolore",
      "Le sceau de l'État",
      "Le faisceau de licteur"
    ],
    "answer": 1,
    "hint": "Union de la Nation.",
    "expRight": "Le drapeau tricolore.",
    "expWrong": "Article 2 de la Constitution.",
    "testTip": "Drapeau 1794."
  },
  {
    "natureId": "val_symboles",
    "sentence": "Chant de guerre pour l'armée du Rhin, composé en 1792.",
    "target": "1792",
    "prompt": "Qui a composé ce chant, devenu la Marseillaise ?",
    "options": [
      "Jacques-Jean Barre",
      "Rouget de Lisle",
      "Condorcet",
      "Aristide Briand"
    ],
    "answer": 1,
    "hint": "Hymne national.",
    "expRight": "Rouget de Lisle.",
    "expWrong": "Officielle en 1879.",
    "testTip": "Rouget de Lisle."
  },
  {
    "natureId": "val_symboles",
    "sentence": "Bonnet phrygien, symbole d'affranchissement.",
    "target": "bonnet phrygien",
    "prompt": "Qui porte le bonnet phrygien comme allégorie de la République ?",
    "options": [
      "Marianne",
      "La Liberté assise du sceau",
      "Le coq gaulois",
      "La devise"
    ],
    "answer": 0,
    "hint": "Peuple libre.",
    "expRight": "Marianne.",
    "expWrong": "Mairies, tribunaux, timbres.",
    "testTip": "Marianne."
  },
  {
    "natureId": "val_symboles",
    "sentence": "Vigilance, fierté, jeu de mots latin Gallus.",
    "target": "Gallus",
    "prompt": "De quel symbole s'agit-il, d'usage non officiel ?",
    "options": [
      "Le drapeau",
      "Le coq gaulois",
      "Le sceau",
      "La Marseillaise"
    ],
    "answer": 1,
    "hint": "Non officiel.",
    "expRight": "Le coq gaulois.",
    "expWrong": "Sport, diplomatie, monuments.",
    "testTip": "Coq non officiel."
  },
  {
    "natureId": "val_devise",
    "sentence": "Formulée en 1790, officialisée en 1848.",
    "target": "1848",
    "prompt": "De quoi s'agit-il ?",
    "options": [
      "La devise Liberté, Égalité, Fraternité",
      "La loi de séparation",
      "La Constitution",
      "La charte de la laïcité"
    ],
    "answer": 0,
    "hint": "Triptyque.",
    "expRight": "La devise républicaine.",
    "expWrong": "Article 2, frontons des écoles.",
    "testTip": "Devise 1848."
  },
  {
    "natureId": "val_devise",
    "sentence": "Principe constitutionnel consacré en 2018 par le Conseil constitutionnel.",
    "target": "2018",
    "prompt": "Quelle valeur de la devise est concernée ?",
    "options": [
      "Liberté",
      "Égalité",
      "Fraternité",
      "Laïcité"
    ],
    "answer": 2,
    "hint": "Lien social.",
    "expRight": "La fraternité.",
    "expWrong": "Solidarité, secours mutuel.",
    "testTip": "Fraternité 2018."
  },
  {
    "natureId": "val_democratie_def",
    "sentence": "Dêmos et kratos, tirage au sort et Ecclésia.",
    "target": "Ecclésia",
    "prompt": "De quelle démocratie s'agit-il ?",
    "options": [
      "Athènes, Ve siècle avant J.-C.",
      "La Ve République",
      "La démocratie représentative moderne",
      "Le régime autoritaire"
    ],
    "answer": 0,
    "hint": "Racines.",
    "expRight": "Athènes.",
    "expWrong": "Exclusion des femmes, métèques, esclaves.",
    "testTip": "Athènes."
  },
  {
    "natureId": "val_democratie_def",
    "sentence": "Représentation, délibération, participation.",
    "target": "délibération",
    "prompt": "Ces trois termes désignent quoi ?",
    "options": [
      "Les piliers de la laïcité",
      "Les trois dimensions en tension de la démocratie",
      "Les symboles",
      "Les cycles"
    ],
    "answer": 1,
    "hint": "Trois dimensions.",
    "expRight": "Dimensions de la démocratie.",
    "expWrong": "Déléguer, débattre, agir.",
    "testTip": "Trois dimensions."
  },
  {
    "natureId": "val_democratie_criteres",
    "sentence": "Un scrutin seul ne fait pas une démocratie.",
    "target": "scrutin seul",
    "prompt": "Que faut-il en plus du scrutin ?",
    "options": [
      "Un chef fort",
      "Libertés publiques, État de droit, pluralisme",
      "Une religion d'État",
      "La censure"
    ],
    "answer": 1,
    "hint": "Quatre critères.",
    "expRight": "Libertés, État de droit, pluralisme.",
    "expWrong": "Au-delà des urnes.",
    "testTip": "Quatre critères."
  },
  {
    "natureId": "val_democratie_criteres",
    "sentence": "France, 7,99 sur 10, démocratie imparfaite.",
    "target": "7,99 sur 10",
    "prompt": "Cette évaluation vient de quel indice et de quelle année ?",
    "options": [
      "Democracy Index 2024",
      "PISA 2026",
      "Loi de 1905",
      "Charte de 2013"
    ],
    "answer": 0,
    "hint": "EIU.",
    "expRight": "Democracy Index 2024.",
    "expWrong": "Citer source et année.",
    "testTip": "Democracy Index 2024."
  },
  {
    "natureId": "val_institutions",
    "sentence": "Assemblée nationale et Sénat, navette entre les deux chambres.",
    "target": "Assemblée nationale et Sénat",
    "prompt": "Comment qualifie-t-on ce Parlement à deux chambres ?",
    "options": [
      "Unicaméral",
      "Bicaméral",
      "Semi-présidentiel",
      "Constitutionnel"
    ],
    "answer": 1,
    "hint": "Deux chambres.",
    "expRight": "Bicaméral.",
    "expWrong": "Assemblée et Sénat.",
    "testTip": "Bicaméral."
  },
  {
    "natureId": "val_institutions",
    "sentence": "Contrôle a priori et question prioritaire de constitutionnalité.",
    "target": "constitutionnalité",
    "prompt": "Quel organe exerce ce contrôle ?",
    "options": [
      "Le Sénat",
      "Le Conseil constitutionnel",
      "Le Premier ministre",
      "L'Assemblée seule"
    ],
    "answer": 1,
    "hint": "État de droit.",
    "expRight": "Le Conseil constitutionnel.",
    "expWrong": "Gouvernants soumis à la loi.",
    "testTip": "Conseil constitutionnel."
  },
  {
    "natureId": "val_indivisible_sociale",
    "sentence": "L'indivisibilité n'est pas l'uniformité.",
    "target": "pas l'uniformité",
    "prompt": "Que signifie cette formule à l'école ?",
    "options": [
      "Programmes communs et différenciation possible",
      "Tout identique partout",
      "Droits différents selon les origines",
      "Aucun programme national"
    ],
    "answer": 0,
    "hint": "Unité et équité.",
    "expRight": "Programmes communs, différenciation.",
    "expWrong": "Égalité effective.",
    "testTip": "Indivisible ≠ uniforme."
  },
  {
    "natureId": "val_indivisible_sociale",
    "sentence": "Redistribution, péréquation, universalisme, école commune.",
    "target": "péréquation",
    "prompt": "Ces quatre éléments sont les piliers de quoi ?",
    "options": [
      "La laïcité",
      "La promesse républicaine de cohésion",
      "La démocratie athénienne",
      "Les symboles"
    ],
    "answer": 1,
    "hint": "Cohésion.",
    "expRight": "La promesse républicaine.",
    "expWrong": "Unité et justice sociale.",
    "testTip": "Cohésion."
  },
  {
    "natureId": "val_ecole",
    "sentence": "Devise et drapeau sur la façade, DDHC dans le hall, charte à l'entrée.",
    "target": "Devise et drapeau",
    "prompt": "Ces éléments relèvent de quoi ?",
    "options": [
      "Affichages obligatoires, les murs parlent",
      "Décoration libre",
      "Publicité",
      "Règlement de cantine"
    ],
    "answer": 0,
    "hint": "Lois de 2013 et 2022.",
    "expRight": "Affichages obligatoires.",
    "expWrong": "Incarnation républicaine.",
    "testTip": "Affichages obligatoires."
  },
  {
    "natureId": "val_ecole",
    "sentence": "Faire partager les valeurs de la République.",
    "target": "valeurs de la République",
    "prompt": "Cette compétence du professeur des écoles porte quel numéro ?",
    "options": [
      "P1",
      "P3",
      "C1",
      "L2"
    ],
    "answer": 1,
    "hint": "Référentiel.",
    "expRight": "Compétence P3.",
    "expWrong": "Institutions, laïcité, anti-discriminations.",
    "testTip": "P3."
  },
  {
    "natureId": "val_actualite",
    "sentence": "Convention adoptée par l'ONU en 1989, 196 États.",
    "target": "1989",
    "prompt": "De quel texte s'agit-il ?",
    "options": [
      "DDHC",
      "CIDE, droits de l'enfant",
      "Loi de 1905",
      "Constitution de 1958"
    ],
    "answer": 1,
    "hint": "Enfant sujet de droits.",
    "expRight": "La CIDE.",
    "expWrong": "Traité le plus ratifié.",
    "testTip": "CIDE 1989."
  },
  {
    "natureId": "val_actualite",
    "sentence": "Douze fiches, de la petite section à la troisième, novembre 2026.",
    "target": "Douze fiches",
    "prompt": "Quel est l'objectif de ces fiches pour les familles ?",
    "options": [
      "Bâtir un langage commun école-maison",
      "Remplacer les enseignants",
      "Noter les parents",
      "Supprimer les réunions"
    ],
    "answer": 0,
    "hint": "Alliance éducative.",
    "expRight": "Langage commun.",
    "expWrong": "Après PISA 2026.",
    "testTip": "Langage commun."
  },
  {
    "natureId": "val_symboles",
    "sentence": "Loi du 6 juillet 1880, Bastille et Fête de la Fédération.",
    "target": "6 juillet 1880",
    "prompt": "Quelle fête cette loi proclame-t-elle ?",
    "options": [
      "9 décembre",
      "14 juillet",
      "20 novembre",
      "11 novembre"
    ],
    "answer": 1,
    "hint": "Fête nationale.",
    "expRight": "Le 14 juillet.",
    "expWrong": "1789 et 1790.",
    "testTip": "14 juillet 1880."
  },
  {
    "natureId": "val_devise",
    "sentence": "Refus des privilèges de naissance, même dignité pour chacun.",
    "target": "privilèges de naissance",
    "prompt": "Quelle valeur est définie ici ?",
    "options": [
      "Liberté",
      "Égalité",
      "Fraternité",
      "Laïcité"
    ],
    "answer": 1,
    "hint": "Égalité en droit.",
    "expRight": "L'égalité.",
    "expWrong": "Article 1er de la DDHC.",
    "testTip": "Égalité en droit."
  }
];

const MUSIQUE_EXAM_BANK_L2_S2 = [
  {
    "natureId": "val_symboles",
    "sentence": "Baguettes liées entourant une hache, sur le passeport français.",
    "target": "Baguettes liées",
    "prompt": "De quel symbole s'agit-il ?",
    "options": [
      "Le sceau",
      "Le faisceau de licteur",
      "Le coq",
      "Marianne"
    ],
    "answer": 1,
    "hint": "Union fait la force.",
    "expRight": "Le faisceau de licteur.",
    "expWrong": "Insigne de la présidence.",
    "testTip": "Faisceau."
  },
  {
    "natureId": "val_symboles",
    "sentence": "Liberté assise, graveur Jacques-Jean Barre, 1848.",
    "target": "Jacques-Jean Barre",
    "prompt": "De quel symbole s'agit-il ?",
    "options": [
      "Le drapeau",
      "La Marseillaise",
      "Le sceau de l'État",
      "Le faisceau"
    ],
    "answer": 2,
    "hint": "Garde des Sceaux.",
    "expRight": "Le sceau de l'État.",
    "expWrong": "Continuité de l'État.",
    "testTip": "Sceau 1848."
  },
  {
    "natureId": "val_democratie_def",
    "sentence": "Délégation du pouvoir aux élus, contrôle citoyen, élections périodiques.",
    "target": "Délégation du pouvoir",
    "prompt": "Ce tournant moderne de la démocratie s'appelle...",
    "options": [
      "Le tirage au sort",
      "Le tournant représentatif",
      "L'endoctrinement",
      "La séparation"
    ],
    "answer": 1,
    "hint": "Représentation.",
    "expRight": "Le tournant représentatif.",
    "expWrong": "Démocratie moderne.",
    "testTip": "Représentatif."
  },
  {
    "natureId": "val_democratie_criteres",
    "sentence": "Presse ciblée, contre-pouvoirs affaiblis, recul sans coup d'État.",
    "target": "contre-pouvoirs affaiblis",
    "prompt": "Ce phénomène est décrit comme...",
    "options": [
      "Un progrès démocratique",
      "Un recul démocratique par érosion interne",
      "Une démocratie pleine",
      "Une alternance"
    ],
    "answer": 1,
    "hint": "Érosion interne.",
    "expRight": "Recul démocratique.",
    "expWrong": "Abstention et défiance.",
    "testTip": "Recul démocratique."
  },
  {
    "natureId": "val_institutions",
    "sentence": "La classe vote des délégués, le maître garantit le cadre légal.",
    "target": "garantit le cadre légal",
    "prompt": "Pourquoi la classe n'est-elle pas une démocratie souveraine ?",
    "options": [
      "Les élèves sont trop jeunes pour tout",
      "Le maître est nommé, garant du cadre légal",
      "Le vote est interdit",
      "Les délégués sont inutiles"
    ],
    "answer": 1,
    "hint": "Piège à éviter.",
    "expRight": "Maître garant du cadre.",
    "expWrong": "Délégués, conseil, débat réglé.",
    "testTip": "Classe non souveraine."
  },
  {
    "natureId": "val_indivisible_sociale",
    "sentence": "Peuple unique, aucune section ne s'attribue la souveraineté.",
    "target": "Peuple unique",
    "prompt": "Quel principe est défini ici ?",
    "options": [
      "République sociale",
      "République indivisible",
      "Laïcité",
      "Fraternité"
    ],
    "answer": 1,
    "hint": "Unité.",
    "expRight": "République indivisible.",
    "expWrong": "Même loi partout.",
    "testTip": "Indivisible."
  },
  {
    "natureId": "val_indivisible_sociale",
    "sentence": "Solidarité nationale, égalité réelle, services publics.",
    "target": "Solidarité nationale",
    "prompt": "Quel principe est défini ici ?",
    "options": [
      "République indivisible",
      "République sociale",
      "Séparation",
      "Démocratie directe"
    ],
    "answer": 1,
    "hint": "Justice sociale.",
    "expRight": "République sociale.",
    "expWrong": "Préambule de 1946.",
    "testTip": "Sociale."
  },
  {
    "natureId": "val_ecole",
    "sentence": "Formater les esprits, glorifier le chef, embrigader la jeunesse.",
    "target": "Formater les esprits",
    "prompt": "Cette fonction de l'école caractérise quels régimes ?",
    "options": [
      "Démocratie républicaine",
      "Régimes autoritaires",
      "École laïque",
      "République sociale"
    ],
    "answer": 1,
    "hint": "Endoctrinement.",
    "expRight": "Régimes autoritaires.",
    "expWrong": "Contre-modèle de la transmission républicaine.",
    "testTip": "Autoritaire."
  },
  {
    "natureId": "val_ecole",
    "sentence": "11 novembre, 8 mai, 9 décembre, 16 octobre.",
    "target": "9 décembre",
    "prompt": "Ces dates correspondent à quoi à l'école ?",
    "options": [
      "Vacances",
      "Journées mémorielles et civiques",
      "Évaluations",
      "Sorties sportives"
    ],
    "answer": 1,
    "hint": "Mémoire collective.",
    "expRight": "Journées mémorielles.",
    "expWrong": "Lier théorie et histoire de la Nation.",
    "testTip": "Journées mémorielles."
  },
  {
    "natureId": "val_actualite",
    "sentence": "Séance annuelle obligatoire de sensibilisation contre la maltraitance.",
    "target": "maltraitance",
    "prompt": "Cette obligation du professeur relève de quel article cité dans le cours ?",
    "options": [
      "Article 1er de 1905",
      "Article L.542-3",
      "Article 2 de la Constitution",
      "Loi de 2004"
    ],
    "answer": 1,
    "hint": "Droits de l'enfant.",
    "expRight": "Article L.542-3.",
    "expWrong": "Vigilance et information préoccupante.",
    "testTip": "L.542-3."
  },
  {
    "natureId": "val_actualite",
    "sentence": "Recul des parents demandant chaque semaine ce que l'enfant apprend.",
    "target": "chaque semaine",
    "prompt": "Ce constat, daté de 2026, vient de quelle enquête ?",
    "options": [
      "Democracy Index",
      "PISA 2026",
      "Charte de la laïcité",
      "Vademecum"
    ],
    "answer": 1,
    "hint": "Décrochage familial.",
    "expRight": "PISA 2026.",
    "expWrong": "Alliance éducative à reconstruire.",
    "testTip": "PISA 2026."
  },
  {
    "natureId": "val_devise",
    "sentence": "Autonomie de la conscience, esprit critique des élèves.",
    "target": "Autonomie de la conscience",
    "prompt": "Quelle valeur est appliquée ici à l'école ?",
    "options": [
      "Liberté",
      "Égalité",
      "Fraternité",
      "Indivisibilité"
    ],
    "answer": 0,
    "hint": "Jugement autonome.",
    "expRight": "La liberté.",
    "expWrong": "DDHC articles 4 et 10.",
    "testTip": "Liberté."
  },
  {
    "natureId": "val_democratie_criteres",
    "sentence": "Protection des minorités contre la tyrannie de la majorité.",
    "target": "tyrannie de la majorité",
    "prompt": "Quel critère démocratique est en jeu ?",
    "options": [
      "Le scrutin",
      "Le pluralisme",
      "La séparation des Églises",
      "La péréquation"
    ],
    "answer": 1,
    "hint": "Minorités.",
    "expRight": "Le pluralisme.",
    "expWrong": "Opposition protégée.",
    "testTip": "Pluralisme."
  },
  {
    "natureId": "val_institutions",
    "sentence": "Régime semi-présidentiel, parlementarisme rationalisé.",
    "target": "semi-présidentiel",
    "prompt": "De quel régime s'agit-il ?",
    "options": [
      "Ve République",
      "Athènes",
      "Monarchie",
      "Régime autoritaire"
    ],
    "answer": 0,
    "hint": "1958.",
    "expRight": "La Ve République.",
    "expWrong": "Exécutif fort, contrôle juridictionnel.",
    "testTip": "Ve République."
  },
  {
    "natureId": "val_ecole",
    "sentence": "Droit public, intérêt général, neutralité, réserve, exemplarité.",
    "target": "intérêt général",
    "prompt": "Quel statut du professeur des écoles est décrit ?",
    "options": [
      "Salarié privé",
      "Fonctionnaire de la République",
      "Bénévole",
      "Élu local"
    ],
    "answer": 1,
    "hint": "Agent de l'État.",
    "expRight": "Fonctionnaire de la République.",
    "expWrong": "CGFP, Code de l'éducation.",
    "testTip": "Fonctionnaire."
  },
  {
    "natureId": "val_symboles",
    "sentence": "Connaître, assimiler et appliquer, maîtriser et transmettre.",
    "target": "transmettre",
    "prompt": "Ce triptyque décrit quoi pour le futur professeur ?",
    "options": [
      "Les piliers de la laïcité",
      "La posture professionnelle face aux valeurs",
      "Les cycles",
      "Les symboles"
    ],
    "answer": 1,
    "hint": "Posture.",
    "expRight": "La posture professionnelle.",
    "expWrong": "Savoirs, exemplarité, mission pédagogique.",
    "testTip": "Posture professionnelle."
  }
];

const ALL_SHEETS = [...NATURES_SHEETS, ...PHRASES_SHEETS, ...MUSIQUE_SHEETS];
const MUSIQUE_SHEET_IDS = new Set(MUSIQUE_SHEETS.map((s) => s.id));
const NATURES_SHEET_IDS = new Set(NATURES_SHEETS.map((s) => s.id));
const PHRASES_SHEET_IDS = new Set(PHRASES_SHEETS.map((s) => s.id));


// ============================================================================
// 5. UTILITAIRES, MARKDOWN PROPRE, PARSEUR [[QCM]] & GEMINI API
// ============================================================================

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}


// Mélange l'ordre des réponses d'une carte pour éviter tout motif prévisible
// (ex. alternance régulière dérivation/composition dans les classements).
function shuffleCard(card) {
  if (!card || typeof card !== 'object') return card;
  if (card.type === 'axes' && Array.isArray(card.axes)) {
    return {
      ...card,
      axes: shuffle(card.axes).map((ax) => {
        if (!Array.isArray(ax.options)) return ax;
        const order = shuffle(ax.options.map((_, i) => i));
        return { ...ax, options: order.map((i) => ax.options[i]), answer: order.indexOf(ax.answer) };
      })
    };
  }
  if (card.type === 'duel' && card.sentenceA && card.sentenceB) {
    if (Math.random() >= 0.5) return card;
    const swapAB = (s) => (typeof s === 'string'
      ? s.replace(/phrase A/g, 'phrase ').replace(/phrase B/g, 'phrase A').replace(/phrase /g, 'phrase B')
         .replace(/Phrase A/g, 'Phrase ').replace(/Phrase B/g, 'Phrase A').replace(/Phrase /g, 'Phrase B')
      : s);
    return {
      ...card,
      sentenceA: card.sentenceB,
      sentenceB: card.sentenceA,
      answer: card.answer === 0 ? 1 : 0,
      prompt: swapAB(card.prompt),
      hint: swapAB(card.hint),
      explanationRight: swapAB(card.explanationRight),
      explanationWrong: swapAB(card.explanationWrong),
      testTip: swapAB(card.testTip)
    };
  }
  if (Array.isArray(card.options) && typeof card.answer === 'number') {
    const order = shuffle(card.options.map((_, i) => i));
    return { ...card, options: order.map((i) => card.options[i]), answer: order.indexOf(card.answer) };
  }
  if (Array.isArray(card.options) && typeof card.correctIndex === 'number') {
    const order = shuffle(card.options.map((_, i) => i));
    return { ...card, options: order.map((i) => card.options[i]), correctIndex: order.indexOf(card.correctIndex) };
  }
  return card;
}

function QuestionImage({ image, imageAlt }) {
  if (!image) return null;
  return (
    <div className="flex justify-center">
      <img
        src={`${import.meta.env.BASE_URL}images/${image}`}
        alt={imageAlt || ''}
        loading="lazy"
        className="max-w-full max-h-72 sm:max-h-80 w-auto rounded-2xl border border-[#E7E5E0] object-contain"
      />
    </div>
  );
}

function renderHighlighted(sentence, target) {
  if (!target || !sentence) return sentence;
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'");
  const sentenceNorm = norm(sentence);
  // Candidats : cible exacte, cible sans tirets de morphème (spir-, dé-, -ons), puis chaque mot de la cible
  const clean = target.replace(/^-+|-+$/g, '').trim();
  const candidates = [target, clean, ...clean.split(/\s+/)].filter((c) => c && c.length >= 2);
  for (const cand of candidates) {
    const idx = sentenceNorm.indexOf(norm(cand));
    if (idx === -1) continue;
    // Étendre aux lettres du mot entier quand la cible est un morphème interne (spir- dans Respirer)
    let start = idx;
    let end = idx + cand.length;
    if (cand !== target || target.includes('-')) {
      while (start > 0 && /[A-Za-zÀ-ÖØ-öø-ÿ'-]/.test(sentence[start - 1])) start--;
      while (end < sentence.length && /[A-Za-zÀ-ÖØ-öø-ÿ'-]/.test(sentence[end])) end++;
    }
    return (
      <>
        {sentence.slice(0, start)}
        <span className="inline-block px-2 py-0.5 mx-0.5 rounded-lg bg-indigo-100/90 text-indigo-950 font-semibold underline decoration-indigo-400 decoration-2 underline-offset-4">
          {sentence.slice(start, end)}
        </span>
        {sentence.slice(end)}
      </>
    );
  }
  return sentence;
}

function renderEqualHighlighted(sentence) {
  if (!sentence) return null;
  const parts = sentence.split(/(==[^=]+==)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('==') && part.endsWith('==')) {
      return (
        <span
          key={idx}
          className="inline-block px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold"
        >
          {part.slice(2, -2)}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

// Parseur Markdown React propre : aucun astérisque brut (* ou **) ne s'affiche jamais
function renderInlineMarkdown(text) {
  if (!text) return null;
  const tokenRegex = /(\*\*[^*]+\*\*|==[^=]+==|`[^`]+`|\*[^*\n]+\*)/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx} className="font-semibold text-[#1C1917]">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('==') && part.endsWith('==') && part.length > 4) {
      return (
        <span key={idx} className="px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold">
          {part.slice(2, -2)}
        </span>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="px-1.5 py-0.5 rounded bg-stone-200/70 text-indigo-900 font-mono text-[11px]">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx} className="italic">{part.slice(1, -1)}</em>;
    }
    // Nettoie tout astérisque isolé éventuel
    return <span key={idx}>{part.replace(/\*\*/g, '')}</span>;
  });
}


// Convertit la notation LaTeX éventuelle de l'IA ($\\rightarrow$, etc.) en symboles Unicode lisibles
function cleanLatexText(text) {
  if (!text || typeof text !== 'string') return text;
  const symbols = {
    rightarrow: '→', leftarrow: '←', leftrightarrow: '↔',
    Rightarrow: '⇒', Leftarrow: '⇐', Leftrightarrow: '⇔',
    to: '→', gets: '←', mapsto: '↦', longrightarrow: '⟶',
    times: '×', cdot: '·', div: '÷', pm: '±', mp: '∓',
    leq: '≤', le: '≤', geq: '≥', ge: '≥', neq: '≠', ne: '≠',
    approx: '≈', equiv: '≡', sim: '∼', propto: '∝',
    infty: '∞', partial: '∂', nabla: '∇', sqrt: '√',
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε',
    theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', sigma: 'σ', phi: 'φ', omega: 'ω',
    Delta: 'Δ', Sigma: 'Σ', Pi: 'Π', Omega: 'Ω',
    in: '∈', notin: '∉', subset: '⊂', supset: '⊃', cup: '∪', cap: '∩',
    forall: '∀', exists: '∃', emptyset: '∅',
    degree: '°', circ: '°', percent: '%', euro: '€',
    ldots: '…', cdots: '…', dots: '…',
    checkmark: '✓', times_: '✗'
  };
  let out = text;
  // \frac{a}{b} -> a/b ; \text{...}, \textbf{...}, \textit{...} -> contenu
  out = out.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2');
  out = out.replace(/\\(?:text|textbf|textit|mathrm|mathbf|mathit|operatorname|boxed)\{([^{}]*)\}/g, '$1');
  // symboles connus
  out = out.replace(/\\([A-Za-z]+)/g, (m, name) => (name in symbols ? symbols[name] : m));
  // délimiteurs mathématiques
  out = out.replace(/\$\$([\s\S]*?)\$\$/g, '$1');
  out = out.replace(/\$([^$\n]*)\$/g, '$1');
  out = out.replace(/\\\(([\s\S]*?)\\\)/g, '$1');
  out = out.replace(/\\\[([\s\S]*?)\\\]/g, '$1');
  // exposants / indices simples : x^2 -> x², x_1 -> x₁ (chiffres uniquement)
  const sup = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  const sub = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
  out = out.replace(/\^\{?([0-9-]+)\}?/g, (m, d) => d.split('').map((c) => sup[c] || c).join(''));
  out = out.replace(/_\{?([0-9]+)\}?/g, (m, d) => d.split('').map((c) => sub[c] || c).join(''));
  // accolades restantes de regroupement LaTeX
  out = out.replace(/\\([{}%$#&_])/g, '$1');
  return out;
}

function MarkdownText({ text }) {
  if (!text) return null;
  text = cleanLatexText(text);
  text = text.split('\n').filter((l) => !/^\s*\|?[\s:|-]+\|\s*$/.test(l)).map((l) => l.trim().startsWith('|') ? l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()).filter(Boolean).join(' · ') : l).join('\n');
  const lines = text.split('\n');
  const elements = [];
  let listItems = [];
  let listType = null;

  const flushList = (keyPrefix) => {
    if (listItems.length === 0) return;
    if (listType === 'ol') {
      elements.push(
        <ol key={`ol_${keyPrefix}`} className="list-decimal list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ol>
      );
    } else {
      elements.push(
        <ul key={`ul_${keyPrefix}`} className="list-disc list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ul>
      );
    }
    listItems = [];
    listType = null;
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(idx);
      elements.push(<div key={`sp_${idx}`} className="h-1.5" />);
      return;
    }

    const headingMatch = line.match(/^#{1,3}\s+(.*)$/);
    if (headingMatch) {
      flushList(idx);
      elements.push(
        <div key={`h_${idx}`} className="font-bold text-[#1C1917] text-xs mt-1.5 mb-0.5">
          {renderInlineMarkdown(headingMatch[1])}
        </div>
      );
      return;
    }

    const ulMatch = line.match(/^[-•*]\s+(.*)$/);
    if (ulMatch) {
      if (listType === 'ol') flushList(idx);
      listType = 'ul';
      listItems.push(ulMatch[1]);
      return;
    }

    const olMatch = line.match(/^\d+[.)]\s+(.*)$/);
    if (olMatch) {
      if (listType === 'ul') flushList(idx);
      listType = 'ol';
      listItems.push(olMatch[1]);
      return;
    }

    flushList(idx);
    elements.push(
      <p key={`p_${idx}`} className="leading-relaxed">
        {renderInlineMarkdown(line)}
      </p>
    );
  });

  flushList('end');
  return <div className="space-y-1">{elements}</div>;
}

// Parseur de blocs [[QCM]] ... [[/QCM]] générés à la volée par Gemini
function parseAssistantResponse(rawText) {
  rawText = cleanLatexText(rawText || '');
  const segments = [];
  const regex = /\[\[QCM\]\]([\s\S]*?)\[\[\/QCM\]\]/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(rawText)) !== null) {
    const before = rawText.slice(lastIndex, match.index).trim();
    if (before) segments.push({ type: 'text', content: before });

    const block = match[1];
    const getField = (name) => {
      const m = block.match(new RegExp(`${name}\\s*:\\s*([\\s\\S]*?)(?=\\n(?:QUESTION|PHRASE|OPTIONS|REPONSE|NATURE|EXPLICATION)\\s*:|$)`, 'i'));
      return m ? m[1].trim() : '';
    };

    const question = getField('QUESTION');
    const phrase = getField('PHRASE');
    const optionsRaw = getField('OPTIONS');
    const reponseRaw = getField('REPONSE');
    const nature = getField('NATURE');
    const explication = getField('EXPLICATION');

    const options = optionsRaw
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);
    const correctIndex = parseInt(reponseRaw, 10);

    if (question && options.length >= 2 && !Number.isNaN(correctIndex) && correctIndex >= 0 && correctIndex < options.length) {
      segments.push({
        type: 'qcm',
        qcm: shuffleCard({ question, phrase, options, correctIndex, nature: nature || 'Général', explication })
      });
    } else {
      segments.push({ type: 'text', content: block.trim() });
    }
    lastIndex = regex.lastIndex;
  }

  const after = rawText.slice(lastIndex).trim();
  if (after) segments.push({ type: 'text', content: after });

  if (segments.length === 0) {
    segments.push({ type: 'text', content: rawText.trim() });
  }
  return segments;
}



function formatAxesSummary(axes, selection = null) {
  if (!Array.isArray(axes)) return '';
  const labels = [];
  axes.forEach((ax, idx) => {
    const chosenIdx = selection ? selection[idx] : ax.answer;
    if (chosenIdx === undefined) return;
    if (ax.optional && chosenIdx === 0) return;
    const val = ax.options?.[chosenIdx];
    if (val) labels.push(val);
  });
  return labels.length > 0 ? labels.join(' · ') : 'Aucune';
}


function mapNatureNameToId(name, topic = 'natures') {
  if (!name) return 'general';
  const n = name.toLowerCase();
  if (n.includes('laïc') || n.includes('laic') || n.includes('1905') || n.includes('charte') || n.includes('neutralité')) return 'lai_piliers';
  if (n.includes('symbole') || n.includes('drapeau') || n.includes('marianne') || n.includes('marseillaise')) return 'val_symboles';
  if (n.includes('devise') || n.includes('fraternité') || n.includes('liberté') || n.includes('égalité')) return 'val_devise';
  if (n.includes('démocratie') || n.includes('democratie')) return 'val_democratie_def';
  if (n.includes('indivisible') || n.includes('sociale')) return 'val_indivisible_sociale';
  if (n.includes('levier') || n.includes('étayage') || n.includes('consigne')) return 'diff_leviers';
  if (n.includes('profil') || n.includes('portrait')) return 'diff_profils';
  if (n.includes('équité') || n.includes('equite') || n.includes('réussite')) return 'diff_equite';
  if (n.includes('différenciation') || n.includes('perrenoud')) return 'diff_definition';
  return topic === 'phrases' ? 'lai_piliers' : topic === 'musique' ? 'val_symboles' : 'diff_definition';
}



const LEGACY_STORAGE_KEY = 'republiquemaitre_zen_v3';
const STORAGE_KEY = 'republiquemaitre_zen_v4';
const TOPIC_STORAGE_KEY = 'republiquemaitre_topic_v1';

const API_KEY_STORAGE = 'grammamaitre_gemini_api_key_v1';
const P2P_PREFIX = 'grammamaitre-key-v1-';

function loadApiKey() {
  try {
    return localStorage.getItem(API_KEY_STORAGE) || '';
  } catch {
    return '';
  }
}

function saveApiKey(key) {
  try {
    if (key) localStorage.setItem(API_KEY_STORAGE, key.trim());
    else localStorage.removeItem(API_KEY_STORAGE);
  } catch {
    // ignore
  }
}

function generateP2PCode(length = 5) {
  // Alphabet sans caractères ambigus (0/O, 1/I/L)
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let out = '';
  const arr = new Uint32Array(length);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(arr);
    for (let i = 0; i < length; i++) out += chars[arr[i] % chars.length];
  } else {
    for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function detectDeviceLabel() {
  if (typeof navigator === 'undefined') return 'Appareil inconnu';
  const ua = navigator.userAgent || '';
  if (/iPhone/i.test(ua)) return 'iPhone';
  if (/iPad/i.test(ua)) return 'iPad';
  if (/Android/i.test(ua)) return 'Mobile Android';
  if (/Macintosh|Mac OS/i.test(ua)) return 'Mac';
  if (/Windows/i.test(ua)) return 'PC Windows';
  if (/Linux/i.test(ua)) return 'Linux';
  return 'Appareil mobile / web';
}

let peerJsLoaderPromise = null;
function loadPeerJS() {
  if (typeof window === 'undefined') return Promise.reject(new Error('Navigateur requis'));
  if (window.Peer) return Promise.resolve(window.Peer);
  if (peerJsLoaderPromise) return peerJsLoaderPromise;

  const urls = [
    'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js',
    'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'
  ];

  peerJsLoaderPromise = new Promise((resolve, reject) => {
    const tryLoad = (idx) => {
      if (idx >= urls.length) {
        peerJsLoaderPromise = null;
        reject(new Error('Impossible de charger le module P2P (vérifie ta connexion internet).'));
        return;
      }
      const script = document.createElement('script');
      script.src = urls[idx];
      script.async = true;
      script.onload = () => {
        if (window.Peer) resolve(window.Peer);
        else tryLoad(idx + 1);
      };
      script.onerror = () => tryLoad(idx + 1);
      document.head.appendChild(script);
    };
    tryLoad(0);
  });

  return peerJsLoaderPromise;
}

const PEER_CONFIG = {
  debug: 0,
  config: {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' },
      { urls: 'stun:global.stun.twilio.com:3478' }
    ]
  }
};

// --- Double techno : Relais HTTPS/SSE chiffré de bout en bout (AES-GCM via Web Crypto) ---
async function deriveRelayContext(code) {
  const clean = code.trim().toUpperCase();
  const enc = new TextEncoder();
  let topicHash = '';
  let cryptoKey = null;

  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const hashBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-topic-v2-${clean}`));
    topicHash = Array.from(new Uint8Array(hashBuf))
      .slice(0, 12)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    const keyBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-aes-v2-${clean}`));
    cryptoKey = await window.crypto.subtle.importKey('raw', keyBuf, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
  } else {
    // Fallback simple si contexte non-HTTPS
    topicHash = `fallback-${clean.toLowerCase()}`;
  }

  return { topic: `gm-key-${topicHash}`, cryptoKey };
}

async function encryptRelayMessage(cryptoKey, payloadObj) {
  const json = JSON.stringify(payloadObj);
  if (!cryptoKey || !window.crypto?.subtle) {
    return `plain:${btoa(unescape(encodeURIComponent(json)))}`;
  }
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const enc = new TextEncoder().encode(json);
  const cipherBuf = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cryptoKey, enc);
  const combined = new Uint8Array(iv.length + cipherBuf.byteLength);
  combined.set(iv, 0);
  combined.set(new Uint8Array(cipherBuf), iv.length);
  let bin = '';
  for (let i = 0; i < combined.length; i++) bin += String.fromCharCode(combined[i]);
  return `aes:${btoa(bin)}`;
}

async function decryptRelayMessage(cryptoKey, rawStr) {
  if (!rawStr || typeof rawStr !== 'string') return null;
  try {
    if (rawStr.startsWith('plain:')) {
      return JSON.parse(decodeURIComponent(escape(atob(rawStr.slice(6)))));
    }
    if (rawStr.startsWith('aes:') && cryptoKey && window.crypto?.subtle) {
      const bin = atob(rawStr.slice(4));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const iv = bytes.slice(0, 12);
      const data = bytes.slice(12);
      const plainBuf = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, cryptoKey, data);
      return JSON.parse(new TextDecoder().decode(plainBuf));
    }
  } catch {
    return null;
  }
  return null;
}

async function sendRelayMessage(topic, cryptoKey, payloadObj) {
  const body = await encryptRelayMessage(cryptoKey, payloadObj);
  const res = await fetch(`https://ntfy.sh/${topic}`, {
    method: 'POST',
    body
  });
  if (!res.ok) throw new Error(`Relay HTTP ${res.status}`);
}



const DEFAULT_TOPIC_PROGRESS = {
  completedSteps: [],
  bestExamL1: null,
  bestExamL2: null,
  stats: {},
  recentErrors: []
};

const DEFAULT_EVAL_META = {
  attempts: 0,
  bestScore: null,
  lastScore: null,
  seenSentences: []
};

const DEFAULT_ALL_PROGRESS = {
  natures: { ...DEFAULT_TOPIC_PROGRESS },
  phrases: { ...DEFAULT_TOPIC_PROGRESS },
  musique: { ...DEFAULT_TOPIC_PROGRESS },
  evaluations: {
    natures: { ...DEFAULT_EVAL_META },
    phrases: { ...DEFAULT_EVAL_META },
    musique: { ...DEFAULT_EVAL_META },
    general: { ...DEFAULT_EVAL_META }
  }
};

function normalizeTopicProgress(raw) {
  return { ...DEFAULT_TOPIC_PROGRESS, ...(raw || {}) };
}

function normalizeEvalMeta(raw, legacyBest = null, legacyHistory = []) {
  const base = { ...DEFAULT_EVAL_META, ...(raw || {}) };
  if (!Array.isArray(base.seenSentences)) base.seenSentences = [];
  if (base.bestScore === null && typeof legacyBest === 'number') {
    base.bestScore = legacyBest;
  }
  if (base.attempts === 0 && (typeof legacyBest === 'number' || (Array.isArray(legacyHistory) && legacyHistory.length > 0))) {
    base.attempts = Math.max(1, Array.isArray(legacyHistory) ? legacyHistory.length : 0);
  }
  return base;
}

function loadAllProgress() {
  try {
    const rawV4 = localStorage.getItem(STORAGE_KEY);
    if (rawV4) {
      const parsed = JSON.parse(rawV4);
      const nat = normalizeTopicProgress(parsed.natures);
      const phr = normalizeTopicProgress(parsed.phrases);
      const mus = normalizeTopicProgress(parsed.musique);
      const evals = parsed.evaluations || {};
      return {
        natures: nat,
        phrases: phr,
        musique: mus,
        evaluations: {
          natures: normalizeEvalMeta(evals.natures, parsed.natures?.bestExamL2, parsed.natures?.examHistory?.l2),
          phrases: normalizeEvalMeta(evals.phrases, parsed.phrases?.bestExamL2, parsed.phrases?.examHistory?.l2),
          musique: normalizeEvalMeta(evals.musique, parsed.musique?.bestExamL2, parsed.musique?.examHistory?.l2),
          general: normalizeEvalMeta(evals.general)
        }
      };
    }
    const rawV3 = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawV3) {
      const old = JSON.parse(rawV3);
      return {
        natures: normalizeTopicProgress(old),
        phrases: normalizeTopicProgress(null),
        musique: normalizeTopicProgress(null),
        evaluations: {
          natures: normalizeEvalMeta(null, old?.bestExamL2),
          phrases: normalizeEvalMeta(null),
          musique: normalizeEvalMeta(null),
          general: normalizeEvalMeta(null)
        }
      };
    }
    return DEFAULT_ALL_PROGRESS;
  } catch {
    return DEFAULT_ALL_PROGRESS;
  }
}

function loadSavedTopic() {
  try {
    const saved = localStorage.getItem(TOPIC_STORAGE_KEY);
    return saved === 'phrases' || saved === 'musique' ? saved : 'natures';
  } catch {
    return 'natures';
  }
}

function buildLocalEvaluationQuestions(mode, attemptIndex = 0) {
  const banks = {
    natures: [EXAM_BANK_L2, EXAM_BANK_L2_S2],
    phrases: [PHRASES_EXAM_BANK_L2, PHRASES_EXAM_BANK_L2_S2],
    musique: [MUSIQUE_EXAM_BANK_L2, MUSIQUE_EXAM_BANK_L2_S2]
  };
  if (banks[mode]) {
    const [b1, b2] = banks[mode];
    if (attemptIndex === 0) return shuffle(b1).slice(0, 20);
    if (attemptIndex === 1) return shuffle(b2).slice(0, 20);
    return shuffle([...b2, ...b1]).slice(0, 20);
  }
  // mode === 'general' : arts plastiques + histoire des arts + musique mélangés
  const pick = (modeKey, n) => {
    const [b1, b2] = banks[modeKey];
    const pool = attemptIndex === 0 ? b1 : attemptIndex === 1 ? b2 : [...b2, ...b1];
    return shuffle(pool).slice(0, n);
  };
  return shuffle([...pick('natures', 7), ...pick('phrases', 6), ...pick('musique', 7)]);
}


async function callGroq(systemInstruction, messages, apiKey, maxTokens = 900) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 45000);
  let response;
  try {
    response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        messages: [
          { role: 'system', content: systemInstruction + " N'utilise jamais de notation LaTeX : écris les symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." },
          ...messages.map((m) => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.rawText || m.text || '' }))
        ],
        max_tokens: maxTokens,
        temperature: 0.4
      }),
      signal: controller.signal
    });
  } finally { clearTimeout(timer); }
  if (!response.ok) {
    throw new Error(response.status === 429 ? 'Quota IA gratuit atteint pour le moment, réessaie dans quelques minutes.' : 'Clé API refusée, vérifie ta clé.');
  }
  const data = await response.json();
  const text = data?.choices?.[0]?.message?.content?.trim();
  if (text) return text;
  throw new Error('Réponse vide');
}

async function callGeminiWithBackoff(systemInstruction, messages, apiKey) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }
  if (cleanKey.startsWith('gsk_')) return callGroq(systemInstruction, messages, cleanKey);
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${encodeURIComponent(cleanKey)}`;

  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.rawText || m.text || '' }]
  }));

  const payload = {
    contents,
    generationConfig: { maxOutputTokens: 2048, temperature: 0.7 },
    systemInstruction: {
      parts: [{ text: systemInstruction + " N'utilise jamais de notation LaTeX (pas de $...$, pas de \\rightarrow) : écris les flèches et symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." }]
    }
  };

  const delays = [1000, 2000, 4000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 45000);
      let response;
      try {
        response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal
        });
      } finally { clearTimeout(timer); }
      if (!response.ok) {
        if ([400, 401, 403, 429].includes(response.status)) {
          throw new Error(response.status === 429 ? 'Quota IA gratuit atteint pour le moment, réessaie dans quelques minutes.' : 'Clé API refusée, vérifie ta clé.');
        }
        if (attempt < delays.length) {
          await new Promise((r) => setTimeout(r, delays[attempt]));
          continue;
        }
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      const text = (data?.candidates?.[0]?.content?.parts || []).filter((part) => part.text && !part.thought).map((part) => part.text).join('\n').trim();
      if (text) return text;
      throw new Error('Réponse vide');
    } catch (err) {
      if (/Quota IA|Clé API refusée/.test(err.message || '')) throw err;
      if (attempt < delays.length) {
        await new Promise((r) => setTimeout(r, delays[attempt]));
      } else {
        throw err;
      }
    }
  }
}




async function generateAdaptiveExam({ mode, allProgress, evalMeta, apiKey, signal }) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }

  const naturesStats = allProgress.natures?.stats || {};
  const phrasesStats = allProgress.phrases?.stats || {};
  const musiqueStats = allProgress.musique?.stats || {};
  const combinedStats =
    mode === 'natures'
      ? naturesStats
      : mode === 'phrases'
      ? phrasesStats
      : mode === 'musique'
      ? musiqueStats
      : { ...naturesStats, ...phrasesStats, ...musiqueStats };

  const combinedErrors =
    mode === 'natures'
      ? allProgress.natures?.recentErrors || []
      : mode === 'phrases'
      ? allProgress.phrases?.recentErrors || []
      : mode === 'musique'
      ? allProgress.musique?.recentErrors || []
      : [...(allProgress.natures?.recentErrors || []), ...(allProgress.phrases?.recentErrors || []), ...(allProgress.musique?.recentErrors || [])].slice(0, 10);

  const validSheets =
    mode === 'natures'
      ? NATURES_SHEETS
      : mode === 'phrases'
      ? PHRASES_SHEETS
      : mode === 'musique'
      ? MUSIQUE_SHEETS
      : ALL_SHEETS;
  const validNatureIds = validSheets.map((s) => s.id);

  const refScore = typeof evalMeta?.lastScore === 'number' ? evalMeta.lastScore : evalMeta?.bestScore;
  let adaptiveDirective = 'Niveau d\'évaluation complet et rigoureux (précision des notions et pièges classiques).';
  if (typeof refScore === 'number') {
    if (refScore < 12) {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : consolide les fondamentaux avec des phrases claires tout en gardant le niveau d'exigence de l'évaluation, en ciblant prioritairement les notions ratées.`;
    } else if (refScore < 17) {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : bon niveau intermédiaire — mélange un tiers de révision ciblée sur les erreurs récentes et deux tiers de pièges précis.`;
    } else {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : excellent niveau — augmente subtilement la richesse des phrases, les homonymes délicats et les cumuls avancés.`;
    }
  }

  const weakStats = Object.entries(combinedStats)
    .map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, rate, wrong: s.wrong };
    })
    .filter((x) => x.wrong > 0 && validNatureIds.includes(x.id))
    .sort((a, b) => a.rate - b.rate)
    .slice(0, 5);

  const weakSummary = weakStats.length
    ? weakStats.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
    : 'Aucune lacune particulière détectée.';

  const recentErrorsSummary = combinedErrors
    .slice(0, 8)
    .map((e) => `- "${e.sentence}" (cible: ${e.target}) : répondu "${e.chosen}" au lieu de "${e.correct}"`)
    .join('\n') || 'Aucune erreur récente.';

  const avoidList = (evalMeta?.seenSentences || []).slice(-40).join(' | ');

  const naturesSpec = `DIFFÉRENCIATION SCOLAIRE (cours UE3, ISFEC Bretagne) :
- Définition de Perrenoud, refus de la leçon identique pour tous, objectifs communs, réussite de tous, équité contre uniformité.
- Sept leviers : contenu, support, organisation/modalité/rythme, outils, consigne, étayage, évaluations/productions.
- Profils d'élèves : attention, manipulation, abstraction, langage d'évocation, métacognition, automatisation.
- "target" EXACTEMENT dans "sentence", "prompt" explicite et court.`;

  const phrasesSpec = `LAÏCITÉ (cours UE3) :
- Loi du 9 décembre 1905, articles 1 et 2, liberté de conscience, séparation des Églises et de l'État, neutralité des agents publics, usagers libres dans les limites de la loi.
- Charte de la laïcité, loi du 15 mars 2004 sur les signes religieux ostensibles, journée du 9 décembre, cas pratiques d'école.
- QCM et 3 à 4 questions "axes" de classement.
- Format EXACT "axes" : {"label":"Qui ?","options":["Agent","Usager"],"answer":0}
- Pour "axes", "target": "" et situation dans "sentence".`;

  const musiqueSpec = `VALEURS ET PRINCIPES DE LA RÉPUBLIQUE (cours UE3) :
- Symboles : drapeau, Marseillaise, Marianne, 14 juillet, sceau, devise liberté égalité fraternité.
- Démocratie, institutions de la Ve République, République indivisible et sociale, place de la République à l'école, affichages, compétence P3.
- QCM et 3 à 4 questions "axes".
- Format EXACT "axes" : {"label":"Principe","options":["Indivisible","Sociale"],"answer":0}
- Pour "axes", "target": "" et situation dans "sentence".`;

  const modeRules =
    mode === 'natures'
      ? `SUJET DEMANDÉ : 20 questions QCM exclusivement sur LA DIFFÉRENCIATION.\n${naturesSpec}`
      : mode === 'phrases'
      ? `SUJET DEMANDÉ : 20 questions exclusivement sur LA LAÏCITÉ (dont 4 questions de type "axes" et 16 QCM).\n${phrasesSpec}`
      : mode === 'musique'
      ? `SUJET DEMANDÉ : 20 questions exclusivement sur LES VALEURS DE LA RÉPUBLIQUE (dont 4 questions de type "axes" et 16 QCM).\n${musiqueSpec}`
      : `SUJET DEMANDÉ : ÉVALUATION GÉNÉRALE MÉLANGÉE — 7 questions différenciation + 6 questions laïcité + 7 questions valeurs (dont 2 à 3 questions de type "axes").\n\n${naturesSpec}\n\n${phrasesSpec}\n\n${musiqueSpec}`;

  const systemInstruction = `Tu es un enseignant expert des valeurs de la République, de la laïcité et de la différenciation. Tu crées un sujet d'évaluation inédit de EXACTEMENT 20 questions en français.

${modeRules}

ADAPTATION AU PROFIL :
- Calibrage : ${adaptiveDirective}
- Points faibles à retravailler en priorité : ${weakSummary}
- Erreurs récentes :
${recentErrorsSummary}
- Phrases déjà vues à NE PAS réutiliser : ${avoidList || 'aucune'}

CONTRAINTES ABSOLUES DE FIABILITÉ :
0. QUESTIONS COURTES ET DU COURS UNIQUEMENT : énoncé bref (une phrase courte), options très courtes (1 à 4 mots, jamais de phrases complètes ni d'explications dans les options), uniquement les notions et exemples du cours décrits ci-dessus, rien qui n'y figure pas. L'élève doit pouvoir répondre d'un clic, sans long texte à lire.
1. Retourne UNIQUEMENT un tableau JSON valide de 20 objets (aucun texte avant ou après).
2. Pour un QCM classique, chaque objet contient :
   - "natureId" : une des valeurs exactes suivantes : ${validNatureIds.join(', ')}
   - "sentence" : phrase française naturelle, inédite et sans faute
   - "target" : mot ou groupe exact présent dans sentence ou "" (pour les questions axes)
   - "prompt" : consigne OBLIGATOIRE, explicite et courte, qui nomme l'élément visé et demande exactement ce que les options permettent de trancher (ex. si les options sont « pluriel fautif / pluriel correct », le prompt demande si le pluriel est correct). INTERDITS : les libellés génériques « quelle est la nature précise ou le groupe ? », « quelle est la bonne réponse ? » ou tout énoncé qui ne correspond pas aux options.
   - "options" : tableau de EXACTEMENT 4 choix TOUS DIFFÉRENTS les uns des autres (jamais deux options exactement identiques, jamais deux options qui disent la même chose avec d'autres mots ; des options proches mais réellement différentes restent possibles), courts et parallèles dans leur formulation, sans ambiguïté grammaticale, une seule réponse défendable. Pour une question d'orthographe ou de pluriel, propose 4 graphies différentes et demande laquelle est correcte, plutôt que des phrases « oui car… / non on devrait écrire… ». Évite les cas où deux graphies sont admises (rectifications de 1990, pluriels de composés discutés comme abat-jour/abat-jours) : choisis un exemple sans ambiguïté.
   - "answer" : entier 0, 1, 2 ou 3
   - "hint", "expRight", "expWrong", "testTip"
3. Pour une question "axes" (histoire des arts ou musique), chaque objet contient :
   - "type": "axes"
   - "natureId": "hida_oeuvres" ou "mu_oeuvres" selon la matière
   - "sentence", "target": "", "prompt", "axes" (2 ou 3 axes binaires d'analyse)
   - "hint", "expRight", "expWrong", "testTip"`;

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${encodeURIComponent(cleanKey)}`;
  const payload = {
    contents: [{ role: 'user', parts: [{ text: 'Génère maintenant le tableau JSON de 20 questions inédites.' }] }],
    systemInstruction: { parts: [{ text: systemInstruction + " N'utilise jamais de notation LaTeX (pas de $...$, pas de \\rightarrow) : écris les flèches et symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." }] },
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.75
    }
  };

  let rawText = '';
  if (cleanKey.startsWith('gsk_')) {
    rawText = await callGroq(systemInstruction, [{ role: 'user', text: 'Génère maintenant le tableau JSON de 20 questions inédites.' }], cleanKey, 6000);
  } else {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    rawText = (data?.candidates?.[0]?.content?.parts || []).filter((part) => part.text && !part.thought).map((part) => part.text).join('\n');
  }
  const cleaned = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

  let parsed = JSON.parse(cleaned);
  if (!Array.isArray(parsed) && Array.isArray(parsed?.questions)) {
    parsed = parsed.questions;
  }
  if (!Array.isArray(parsed)) {
    throw new Error('Format de sujet invalide');
  }

  const validated = [];
  for (const item of parsed) {
    if (!item || typeof item !== 'object') continue;
    const sentence = String(item.sentence || '').trim();
    if (!sentence) continue;

    // Cas question interactive "axes" (4 couples d'opposés + Emphatique)
    if (item.type === 'axes' && Array.isArray(item.axes) && item.axes.length >= 2 && mode !== 'natures') {
      const cleanAxes = [];
      let allAxesValid = true;
      for (const ax of item.axes) {
        const opts = Array.isArray(ax?.options) ? ax.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
        const ans = Number(ax?.answer);
        if (opts.length < 2 || opts.length > 3 || !Number.isInteger(ans) || ans < 0 || ans >= opts.length) {
          allAxesValid = false;
          break;
        }
        cleanAxes.push({
          label: String(ax.label || `Couple ${cleanAxes.length + 1}`).trim(),
          options: opts,
          answer: ans,
          optional: Boolean(ax.optional || opts[0]?.toLowerCase() === 'absente')
        });
      }
      if (allAxesValid && cleanAxes.length >= 2) {
        validated.push({
          type: 'axes',
          natureId: mode === 'musique' ? 'mu_oeuvres' : 'hida_oeuvres',
          sentence,
          target: '',
          prompt: String(item.prompt || 'Analyse sur chaque axe :').trim(),
          axes: cleanAxes,
          hint: String(item.hint || 'Décompose le mot en préfixe, radical et suffixe.').trim(),
          expRight: String(item.expRight || formatAxesSummary(cleanAxes)).trim(),
          expWrong: String(item.expWrong || 'Relis chaque axe de l\'analyse un par un.').trim(),
          testTip: String(item.testTip || 'Replacer l\'œuvre dans sa période et son domaine.').trim()
        });
      }
      continue;
    }

    const rawPrompt = String(item.prompt || '').trim();
    if (!rawPrompt || /nature précise|bonne réponse/i.test(rawPrompt)) continue;
    const options = Array.isArray(item.options) ? item.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
    const answer = Number(item.answer);
    if (options.length !== 4 || !Number.isInteger(answer) || answer < 0 || answer > 3) continue;
    if (new Set(options.map((o) => o.toLowerCase().trim())).size !== 4) continue;

    let natureId = validNatureIds.includes(item.natureId) ? item.natureId : '';
    if (!natureId) {
      const guessTopic = mode === 'phrases' || mode === 'musique' ? mode : 'natures';
      const mapped = mapNatureNameToId(item.natureId || options[answer], guessTopic);
      natureId = validNatureIds.includes(mapped) ? mapped : validNatureIds[0];
    }

    const isPhraseQuestion = PHRASES_SHEET_IDS.has(natureId);
    let target = String(item.target || '').trim();
    if (isPhraseQuestion) {
      target = '';
    } else if (target && !sentence.toLowerCase().includes(target.toLowerCase())) {
      continue;
    }

    validated.push({
      natureId,
      sentence,
      target,
      prompt: String(
        item.prompt || 'Choisis la bonne réponse :'
      ).trim(),
      options,
      answer,
      hint: String(item.hint || 'Décompose le mot en préfixe, radical et suffixe.').trim(),
      expRight: String(item.expRight || `La bonne réponse est bien « ${options[answer]} ».`).trim(),
      expWrong: String(item.expWrong || 'Relis bien la question et les indices du cours.').trim(),
      testTip: String(item.testTip || 'Vérifie toujours avec la règle de la fiche liée.').trim()
    });
  }

  if (validated.length < 12) {
    throw new Error('Sujet incomplet');
  }

  if (validated.length < 20) {
    const fallbackPool = buildLocalEvaluationQuestions(mode, 1);
    const existingSentences = new Set(validated.map((q) => q.sentence.toLowerCase()));
    for (const fb of fallbackPool) {
      if (validated.length >= 20) break;
      if (!existingSentences.has(fb.sentence.toLowerCase())) {
        validated.push(fb);
        existingSentences.add(fb.sentence.toLowerCase());
      }
    }
  }

  return validated.slice(0, 20);
}


// ============================================================================
// 6. COMPOSANT PRINCIPAL
// ============================================================================

const EVAL_CATALOG = [
  {
    id: 'natures',
    title: 'Différenciation',
    subtitle: 'Réussite de tous, leviers, profils d\'élèves et situations de classe.'
  },
  {
    id: 'phrases',
    title: 'Laïcité',
    subtitle: 'Loi de 1905, charte, neutralité et cas pratiques d\'école.'
  },
  {
    id: 'musique',
    title: 'Valeurs de la République',
    subtitle: 'Symboles, devise, démocratie, indivisible et sociale, école.'
  },
  {
    id: 'general',
    title: 'Évaluation générale',
    subtitle: 'Différenciation, laïcité et valeurs mélangés, comme le jour J.'
  }
];


export default function App() {
  const [topic, setTopic] = useState(loadSavedTopic); // 'natures' | 'phrases'
  const [tab, setTab] = useState('parcours'); // 'parcours' | 'fiches' | 'examen'
  const [allProgress, setAllProgress] = useState(loadAllProgress);
  const [activeStepId, setActiveStepId] = useState(null);
  const [examConfig, setExamConfig] = useState(null);
  const [examLoading, setExamLoading] = useState(null); // { mode, title, done } | null
  const [confirmReset, setConfirmReset] = useState(false);
  const [apiKey, setApiKey] = useState(loadApiKey);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const examAbortRef = useRef(null);

  const activeSteps = topic === 'natures' ? STEPS_DATA : topic === 'phrases' ? PHRASES_STEPS_DATA : MUSIQUE_STEPS_DATA;
  const progress = allProgress[topic] || DEFAULT_TOPIC_PROGRESS;

  const handleSelectTopic = useCallback((nextTopic) => {
    setTopic(nextTopic);
    setConfirmReset(false);
    try {
      localStorage.setItem(TOPIC_STORAGE_KEY, nextTopic);
    } catch {
      // ignore
    }
  }, []);

  const handleUpdateApiKey = useCallback((newKey) => {
    const trimmed = (newKey || '').trim();
    setApiKey(trimmed);
    saveApiKey(trimmed);
  }, []);

  const [liveContext, setLiveContext] = useState({
    screen: 'Parcours (accueil)',
    exercise: null
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allProgress));
    } catch {
      // ignore
    }
  }, [allProgress]);

  const recordResult = useCallback(
    (natureId, isCorrect, errorMeta = null) => {
      setAllProgress((prevAll) => {
        const targetTopic = NATURES_SHEET_IDS.has(natureId)
          ? 'natures'
          : PHRASES_SHEET_IDS.has(natureId)
          ? 'phrases'
          : MUSIQUE_SHEET_IDS.has(natureId)
          ? 'musique'
          : topic;
        const prev = prevAll[targetTopic] || DEFAULT_TOPIC_PROGRESS;
        const key = natureId || 'general';
        const current = prev.stats[key] || { right: 0, wrong: 0 };
        const updatedStats = {
          ...prev.stats,
          [key]: {
            right: current.right + (isCorrect ? 1 : 0),
            wrong: current.wrong + (isCorrect ? 0 : 1)
          }
        };
        let updatedErrors = prev.recentErrors;
        if (!isCorrect && errorMeta) {
          updatedErrors = [errorMeta, ...prev.recentErrors].slice(0, 10);
        }
        return {
          ...prevAll,
          [targetTopic]: { ...prev, stats: updatedStats, recentErrors: updatedErrors }
        };
      });
    },
    [topic]
  );

  const markStepDone = useCallback(
    (stepId) => {
      setAllProgress((prevAll) => {
        const prev = prevAll[topic] || DEFAULT_TOPIC_PROGRESS;
        return {
          ...prevAll,
          [topic]: {
            ...prev,
            completedSteps: prev.completedSteps.includes(stepId)
              ? prev.completedSteps
              : [...prev.completedSteps, stepId]
          }
        };
      });
    },
    [topic]
  );

  const saveEvaluationResult = useCallback((mode, score, questions) => {
    setAllProgress((prevAll) => {
      const prevMeta = prevAll.evaluations?.[mode] || { ...DEFAULT_EVAL_META };
      const newSentences = (questions || []).map((q) => q?.sentence).filter(Boolean);
      const mergedSeen = Array.from(new Set([...(prevMeta.seenSentences || []), ...newSentences])).slice(-60);
      const updatedMeta = {
        attempts: (prevMeta.attempts || 0) + 1,
        bestScore: prevMeta.bestScore === null ? score : Math.max(prevMeta.bestScore, score),
        lastScore: score,
        seenSentences: mergedSeen
      };

      const nextAll = {
        ...prevAll,
        evaluations: {
          ...prevAll.evaluations,
          [mode]: updatedMeta
        }
      };

      if (mode === 'natures' || mode === 'phrases' || mode === 'musique') {
        const tProg = prevAll[mode] || DEFAULT_TOPIC_PROGRESS;
        nextAll[mode] = {
          ...tProg,
          bestExamL2: tProg.bestExamL2 === null ? score : Math.max(tProg.bestExamL2, score)
        };
      }

      return nextAll;
    });
  }, []);

  const handleStartEvaluation = useCallback(
    async (mode) => {
      const meta = allProgress.evaluations?.[mode] || DEFAULT_EVAL_META;
      const item = EVAL_CATALOG.find((e) => e.id === mode) || EVAL_CATALOG[0];
      const attempts = meta.attempts || 0;

      // 1re fois : toujours le sujet fixe déjà prêt (fonctionne immédiatement sans clé API)
      if (attempts === 0) {
        const questions = buildLocalEvaluationQuestions(mode, 0);
        setExamConfig({
          mode,
          title: item.title,
          questions,
          isRetryErrors: false
        });
        return;
      }

      // 2e fois et suivantes : si clé API configurée, barre de chargement + création d'un nouveau sujet adapté
      if (apiKey) {
        if (examAbortRef.current) {
          try {
            examAbortRef.current.abort();
          } catch {
            // ignore
          }
        }
        const controller = new AbortController();
        examAbortRef.current = controller;

        setExamLoading({ mode, title: item.title, done: false });

        try {
          const generated = await generateAdaptiveExam({
            mode,
            allProgress,
            evalMeta: meta,
            apiKey,
            signal: controller.signal
          });

          if (controller.signal.aborted) return;
          setExamLoading({ mode, title: item.title, done: true });
          await new Promise((r) => setTimeout(r, 260));
          if (controller.signal.aborted) return;

          setExamLoading(null);
          setExamConfig({
            mode,
            title: item.title,
            questions: generated,
            isRetryErrors: false
          });
          return;
        } catch (err) {
          if (err?.name === 'AbortError') return;
          // Secours silencieux sur la 2e banque locale si erreur réseau/API
          setExamLoading(null);
        }
      }

      // Sans clé API (ou secours réseau) : lance une nouvelle série locale variée
      const fallbackQuestions = buildLocalEvaluationQuestions(mode, attempts);
      setExamConfig({
        mode,
        title: item.title,
        questions: fallbackQuestions,
        isRetryErrors: false
      });
    },
    [allProgress, apiKey]
  );

  const handleCancelExamLoading = useCallback(() => {
    if (examAbortRef.current) {
      try {
        examAbortRef.current.abort();
      } catch {
        // ignore
      }
    }
    setExamLoading(null);
  }, []);

  const handleReset = () => {
    setAllProgress((prevAll) => ({
      ...prevAll,
      [topic]: normalizeTopicProgress(null),
      evaluations: {
        ...prevAll.evaluations,
        [topic]: { ...DEFAULT_EVAL_META }
      }
    }));
    setConfirmReset(false);
  };

  useEffect(() => {
    if (activeStepId === null && examConfig === null && examLoading === null) {
      const topicLabel = topic === 'natures' ? 'Différenciation' : topic === 'phrases' ? 'Laïcité' : 'Valeurs de la République';
      const labels = {
        parcours: `${topicLabel} — Parcours (${activeSteps.length} étapes)`,
        fiches: `${topicLabel} — Fiches de révision`,
        examen: 'Évaluations /20'
      };
      setLiveContext({ screen: labels[tab] || 'Accueil', exercise: null });
    }
  }, [tab, topic, activeStepId, examConfig, examLoading, activeSteps.length]);

  const nextStep = activeSteps.find((s) => !progress.completedSteps.includes(s.id)) || activeSteps[0];

  const assistantProgress = useMemo(() => {
    if (examConfig?.mode === 'general' || tab === 'examen') {
      return {
        ...progress,
        stats: { ...(allProgress.natures?.stats || {}), ...(allProgress.phrases?.stats || {}), ...(allProgress.musique?.stats || {}) },
        recentErrors: [
          ...(allProgress.natures?.recentErrors || []),
          ...(allProgress.phrases?.recentErrors || []),
          ...(allProgress.musique?.recentErrors || [])
        ].slice(0, 10)
      };
    }
    return progress;
  }, [allProgress, progress, examConfig, tab]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {activeStepId !== null ? (
        <StepPlayer
          step={activeSteps.find((s) => s.id === activeStepId)}
          totalSteps={activeSteps.length}
          onClose={() => setActiveStepId(null)}
          onComplete={() => markStepDone(activeStepId)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onNextStep={
            activeStepId < activeSteps.length
              ? () => setActiveStepId(activeStepId + 1)
              : () => {
                  setActiveStepId(null);
                  setTab('examen');
                }
          }
        />
      ) : examLoading !== null ? (
        <ExamLoadingScreen
          title={examLoading.title}
          done={examLoading.done}
          onCancel={handleCancelExamLoading}
        />
      ) : examConfig !== null ? (
        <ExamPlayer
          mode={examConfig.mode}
          examTitle={examConfig.title}
          initialQuestions={examConfig.questions}
          isRetryErrors={Boolean(examConfig.isRetryErrors)}
          onClose={() => setExamConfig(null)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onFinish={(score) => {
            if (!examConfig.isRetryErrors) {
              saveEvaluationResult(examConfig.mode, score, examConfig.questions);
            }
          }}
          onRetryErrors={(wrongQs) =>
            setExamConfig({
              ...examConfig,
              questions: wrongQs,
              isRetryErrors: true
            })
          }
          onNewEvaluation={() => {
            const m = examConfig.mode;
            setExamConfig(null);
            handleStartEvaluation(m);
          }}
        />
      ) : (
        <>
          <header className="sticky top-0 z-20 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E7E5E0]">
            <div className="max-w-2xl mx-auto px-4 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-2">
              <button
                onClick={() => setTab('parcours')}
                className="font-bold text-base sm:text-lg tracking-tight text-[#1C1917] shrink-0"
              >
                Républimètre
              </button>

              <nav className="hidden sm:flex items-center gap-1">
                {[
                  { id: 'parcours', label: 'Parcours' },
                  { id: 'fiches', label: 'Fiches' },
                  { id: 'examen', label: 'Examen' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setTab(item.id)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition shrink-0 ${
                      tab === item.id
                        ? 'bg-[#1C1917] text-white'
                        : 'text-stone-500 hover:text-[#1C1917] hover:bg-stone-200/60'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-0.5 shrink-0">
                <UpdateDot />
                <a
                  href="https://valouche-22.github.io/Les-Maitres/"
                  className="p-2 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
                  title="Les Maîtres"
                  aria-label="Retour au menu des Maîtres"
                >
                  <LayoutGrid className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setShowKeyModal(true)}
                  className="p-2 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
                  title="Clé API"
                  aria-label="Paramètres clé API"
                >
                  <Key className="w-4 h-4" />
                </button>
              </div>
            </div>
          </header>

          <main className="max-w-2xl mx-auto px-4 sm:px-5 py-5 sm:py-8 pb-36 sm:pb-24 space-y-6">
            {/* SÉLECTEUR DE CHAPITRE (UNIQUEMENT SUR PARCOURS ET FICHES) */}
            {tab !== 'examen' && (
              <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-stone-200/60 border border-[#E7E5E0]">
                <button
                  type="button"
                  onClick={() => handleSelectTopic('natures')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'natures'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Différenciation</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'natures' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.natures.completedSteps.length}/{STEPS_DATA.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTopic('phrases')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'phrases'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Laïcité</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'phrases' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.phrases.completedSteps.length}/{PHRASES_STEPS_DATA.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTopic('musique')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'musique'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Valeurs</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'musique' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.musique.completedSteps.length}/{MUSIQUE_STEPS_DATA.length}
                  </span>
                </button>
              </div>
            )}

            {tab === 'parcours' && (
              <div className="space-y-6 sm:space-y-8">
                <div className="space-y-3">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">
                      {topic === 'natures' ? 'Parcours : Différenciation' : topic === 'phrases' ? 'Parcours : Laïcité' : 'Parcours : Valeurs de la République'}
                    </h1>
                    <p className="text-xs sm:text-sm text-stone-500 mt-1">
                      {topic === 'natures'
                        ? 'Réussite de tous, leviers de différenciation, profils et situations de classe.'
                        : topic === 'phrases'
                        ? 'Loi de 1905, charte de la laïcité, neutralité et cas pratiques.'
                        : 'Symboles, devise, démocratie, République indivisible et sociale.'}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-sm text-stone-500">
                    <span>{progress.completedSteps.length} / {activeSteps.length} étapes terminées</span>
                    <span>{Math.round((progress.completedSteps.length / activeSteps.length) * 100)}%</span>
                  </div>
                  <div className="w-full h-2 bg-stone-200/80 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                      style={{ width: `${(progress.completedSteps.length / activeSteps.length) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  {activeSteps.map((s) => {
                    const done = progress.completedSteps.includes(s.id);
                    const isCurrent = s.id === nextStep.id;
                    const exoCount = s.cards.filter((c) => c.type !== 'memo').length;
                    return (
                      <div
                        key={s.id}
                        className={`p-4 sm:p-5 rounded-3xl border transition duration-200 ${
                          isCurrent
                            ? 'bg-white border-indigo-200 shadow-xs'
                            : 'bg-white/80 border-[#E7E5E0] hover:bg-white'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                          <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
                                done
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : isCurrent
                                  ? 'bg-indigo-100 text-indigo-700'
                                  : 'bg-stone-100 text-stone-500'
                              }`}
                            >
                              {done ? <Check className="w-4 h-4" /> : s.id}
                            </div>
                            <div className="min-w-0">
                              <div className="font-semibold text-[#1C1917] text-sm sm:text-base">{s.title}</div>
                              <div className="text-xs text-stone-500 mt-0.5 leading-relaxed">
                                {s.subtitle} · {exoCount} exercices
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => setActiveStepId(s.id)}
                            className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${
                              isCurrent
                                ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                                : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                            }`}
                          >
                            {done ? 'Refaire' : isCurrent && progress.completedSteps.length > 0 ? 'Reprendre' : 'Commencer'}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 text-center">
                  {!confirmReset ? (
                    <button
                      onClick={() => setConfirmReset(true)}
                      className="text-xs text-stone-400 hover:text-stone-600 transition py-2"
                    >
                      Réinitialiser ma progression ({topic === 'natures' ? 'Différenciation' : topic === 'phrases' ? 'Laïcité' : 'Valeurs'})
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-3 bg-white px-4 py-2.5 rounded-2xl border border-[#E7E5E0] text-xs">
                      <span className="text-stone-600">Remettre à zéro ce chapitre ?</span>
                      <button onClick={handleReset} className="font-semibold text-rose-600 hover:underline">
                        Oui
                      </button>
                      <button onClick={() => setConfirmReset(false)} className="text-stone-400 hover:text-stone-600">
                        Annuler
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {tab === 'fiches' && <SheetsView topic={topic} />}

            {tab === 'examen' && (
              <ExamIntroView
                evaluations={allProgress.evaluations}
                onStart={handleStartEvaluation}
              />
            )}
          </main>

          {/* BARRE DE NAVIGATION MOBILE FIXE EN BAS (3 ONGLETS) */}
          <nav
            className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E7E5E0] px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
            aria-label="Navigation mobile"
          >
            <div className="grid grid-cols-3 gap-1 max-w-md mx-auto">
              {[
                { id: 'parcours', label: 'Parcours', Icon: Map },
                { id: 'fiches', label: 'Fiches', Icon: BookOpen },
                { id: 'examen', label: 'Examen', Icon: GraduationCap }
              ].map(({ id, label, Icon }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    onClick={() => setTab(id)}
                    className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl transition active:scale-95 ${
                      active ? 'text-indigo-600 bg-indigo-50/70 font-semibold' : 'text-stone-500'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-[11px] leading-tight">{label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </>
      )}

      {/* MODAL CLÉ API & PARTAGE P2P */}
      {showKeyModal && (
        <ApiKeyP2PModal
          apiKey={apiKey}
          onSaveKey={handleUpdateApiKey}
          onClose={() => setShowKeyModal(false)}
        />
      )}

      {/* ASSISTANT DISCRET */}
      <FloatingAssistant
        topic={examConfig?.mode === 'phrases' || examConfig?.mode === 'musique' || examConfig?.mode === 'natures' ? examConfig.mode : topic}
        liveContext={liveContext}
        progress={assistantProgress}
        onRecordResult={recordResult}
        apiKey={apiKey}
        onOpenKeyModal={() => setShowKeyModal(true)}
      />
    </div>
  );
}


// ============================================================================
// 7. BLOC DE CORRECTION PÉDAGOGIQUE + FICHE INTÉGRÉE
// ============================================================================

function InlineSheetDrawer({ natureId }) {
  const [open, setOpen] = useState(false);
  const sheet = ALL_SHEETS.find((s) => s.id === natureId);
  if (!sheet) return null;

  const categoryLabels = {
    variable: 'Différenciation',
    invariable: 'Différenciation',
    type: 'Laïcité',
    forme: 'Laïcité'
  };

  return (
    <div className="pt-2 border-t border-black/5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 transition"
      >
        <BookOpen className="w-3.5 h-3.5" />
        {open ? 'Masquer la fiche liée' : `Voir la fiche liée (${sheet.name})`}
        {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
      </button>

      {open && (
        <div className="mt-3 p-4 rounded-2xl bg-white border border-[#E7E5E0] space-y-3 text-left">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              {categoryLabels[sheet.category] || 'Fiche'} — {sheet.name}
            </div>
            <p className="text-xs text-stone-600 mt-1">{sheet.summary}</p>
          </div>
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {sheet.items.map((it, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                <div className="font-semibold text-[#1C1917]">
                  {it.title} <span className="font-normal text-stone-500">— {it.desc}</span>
                </div>
                <div className="font-mono text-[11px] text-stone-700">{it.words}</div>
                <div className="italic text-stone-500">Ex : {it.example}</div>
              </div>
            ))}
          </div>
          {sheet.pitfalls && (
            <div className="text-xs text-amber-900 bg-amber-50/80 border border-amber-200/70 p-2.5 rounded-xl">
              <strong>Piège à éviter :</strong> {sheet.pitfalls}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function FeedbackBlock({ isCorrect, correctLabel, explanationRight, explanationWrong, testTip, natureId, onContinue, continueLabel = 'Continuer (Entrée)' }) {
  return (
    <div
      className={`rounded-3xl p-5 border space-y-3.5 ${
        isCorrect ? 'bg-emerald-50/80 border-emerald-200' : 'bg-amber-50/80 border-amber-200'
      }`}
    >
      <div className="flex items-start gap-3">
        {isCorrect ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        ) : (
          <XCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        )}
        <div className="text-sm space-y-1.5 flex-1">
          <div className={`font-bold ${isCorrect ? 'text-emerald-900' : 'text-amber-950'}`}>
            {isCorrect ? 'Bonne réponse ! Pourquoi tu as eu bon :' : `Pas tout à fait — Bonne réponse : ${correctLabel}`}
          </div>
          {isCorrect ? (
            <p className="text-stone-700 leading-relaxed">{explanationRight}</p>
          ) : (
            <div className="space-y-1.5 text-stone-700 leading-relaxed">
              <p>{explanationWrong}</p>
              <p className="text-stone-800"><strong>Pourquoi « {correctLabel} » :</strong> {explanationRight}</p>
            </div>
          )}
          {testTip && (
            <div className="text-xs font-medium text-stone-700 bg-white/80 px-3 py-2 rounded-xl border border-black/5">
              💡 <strong>Test infaillible :</strong> {testTip}
            </div>
          )}
        </div>
      </div>

      <InlineSheetDrawer natureId={natureId} />

      <button
        onClick={onContinue}
        className={`w-full py-3.5 sm:py-3 rounded-2xl font-semibold text-sm text-white transition active:scale-[0.98] ${
          isCorrect ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-[#1C1917] hover:bg-stone-800'
        }`}
      >
        {continueLabel === 'Continuer (Entrée)' ? (
          <>
            Continuer <span className="hidden sm:inline">(Entrée)</span>
          </>
        ) : (
          continueLabel
        )}
      </button>
    </div>
  );
}



// ============================================================================
// 8. LECTEUR D'ÉTAPE (MODE FOCUS + COUPLES D'OPPOSÉS + ARDOISE + BOUCLE ERREURS)
// ============================================================================

function StepPlayer({ step, totalSteps, onClose, onComplete, onRecordResult, onContextChange, onNextStep }) {
  const [queue, setQueue] = useState(() => step.cards.map((c, i) => ({ ...shuffleCard(c), _uid: `${step.id}_${i}`, _isRetry: false })));
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [axesSelection, setAxesSelection] = useState({});
  const [axesSubmitted, setAxesSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [ardoiseRevealed, setArdoiseRevealed] = useState(false);
  const [ardoiseChecked, setArdoiseChecked] = useState({});
  const [ardoiseTimerOn, setArdoiseTimerOn] = useState(false);
  const [ardoiseSeconds, setArdoiseSeconds] = useState(0);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [seenIds, setSeenIds] = useState({});

  useEffect(() => {
    setQueue(step.cards.map((c, i) => ({ ...shuffleCard(c), _uid: `${step.id}_${i}`, _isRetry: false })));
    setIndex(0);
    setFinished(false);
    setSelectedOpt(null);
    setAxesSelection({});
    setAxesSubmitted(false);
    setShowHint(false);
    setArdoiseRevealed(false);
    setArdoiseChecked({});
    setArdoiseTimerOn(false);
    setArdoiseSeconds(0);
    setFirstTryCorrect(0);
    setSeenIds({});
  }, [step]);

  const card = queue[index];
  const interactiveTotal = useMemo(() => step.cards.filter((c) => c.type !== 'memo').length, [step.cards]);

  useEffect(() => {
    if (!ardoiseTimerOn || ardoiseRevealed || card?.type !== 'ardoise') return;
    const id = setInterval(() => setArdoiseSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [ardoiseTimerOn, ardoiseRevealed, card]);

  useEffect(() => {
    if (finished || !card) {
      onContextChange({ screen: `Étape ${step.id} terminée (${step.title})`, exercise: null });
      return;
    }
    if (card.type === 'memo') {
      onContextChange({ screen: `Étape ${step.id} : ${step.title} (Mémo)`, exercise: { type: 'memo', sentence: card.title || step.title, target: step.title, prompt: 'Mémo affiché à l\'écran', options: [], userChoice: null, correctAnswer: card.body || card.text || '' } });
      return;
    }
    if (card.type === 'ardoise') {
      onContextChange({
        screen: `Étape ${step.id} : ${step.title} (Exercice sur ardoise)`,
        exercise: { type: 'ardoise', sentence: card.prompt, target: card.title, prompt: card.prompt, options: card.checklist, userChoice: null, correctAnswer: card.checklist.join(' ; ') }
      });
      return;
    }
    if (card.type === 'axes') {
      const expectedStr = formatAxesSummary(card.axes);
      const userStr = axesSubmitted
        ? formatAxesSummary(card.axes, axesSelection)
        : null;
      onContextChange({
        screen: `Étape ${step.id} : ${step.title}`,
        exercise: {
          type: 'axes',
          sentence: card.sentence || '',
          target: '',
          prompt: card.prompt,
          options: card.axes.map((a) => a.options.join(' / ')),
          userChoice: userStr,
          correctAnswer: expectedStr,
          explanation: card.explanationRight
        }
      });
      return;
    }
    const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
    const optionsList = card.type === 'clickword' ? card.tokens : card.options;
    onContextChange({
      screen: `Étape ${step.id} : ${step.title}`,
      exercise: {
        type: card.type,
        sentence: card.type === 'duel' ? `A : ${card.sentenceA} | B : ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || '',
        target: card.target || card.word || '',
        prompt: card.prompt,
        options: optionsList,
        userChoice: selectedOpt !== null ? optionsList[selectedOpt] : null,
        correctAnswer: optionsList[correctIdx],
        explanation: card.explanationRight
      }
    });
  }, [step, card, finished, selectedOpt, axesSubmitted, axesSelection, onContextChange]);

  const goNext = useCallback(
    (shouldRepeat = false) => {
      let nextQueue = queue;
      if (shouldRepeat && card) {
        nextQueue = [...queue, { ...card, _uid: `${card._uid}_r${queue.length}`, _isRetry: true }];
        setQueue(nextQueue);
      }
      if (index + 1 >= nextQueue.length) {
        setFinished(true);
        onComplete();
      } else {
        setIndex((i) => i + 1);
        setSelectedOpt(null);
        setAxesSelection({});
        setAxesSubmitted(false);
        setShowHint(false);
        setArdoiseRevealed(false);
        setArdoiseChecked({});
        setArdoiseTimerOn(false);
        setArdoiseSeconds(0);
      }
    },
    [queue, card, index, onComplete]
  );

  const handleArdoiseDecision = useCallback(
    (isMastered) => {
      if (!card) return;
      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isMastered) setFirstTryCorrect((n) => n + 1);
      }
      onRecordResult(
        card.natureId,
        isMastered,
        !isMastered
          ? {
              sentence: card.prompt,
              target: card.title,
              chosen: 'À revoir sur ardoise',
              correct: card.checklist[0] || card.title,
              natureId: card.natureId
            }
          : null
      );
      goNext(!isMastered);
    },
    [card, seenIds, onRecordResult, goNext]
  );

  const handleAnswer = useCallback(
    (choiceIdx) => {
      if (selectedOpt !== null || !card) return;
      setSelectedOpt(choiceIdx);
      const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
      const isRight = choiceIdx === correctIdx;
      const optionsList = card.type === 'clickword' ? card.tokens : card.options;

      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isRight) setFirstTryCorrect((n) => n + 1);
      }

      onRecordResult(
        card.natureId,
        isRight,
        !isRight
          ? {
              sentence: card.type === 'duel' ? `${card.sentenceA} / ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || card.prompt,
              target: card.target || card.word || '',
              chosen: optionsList[choiceIdx],
              correct: optionsList[correctIdx],
              natureId: card.natureId
            }
          : null
      );
    },
    [selectedOpt, card, seenIds, onRecordResult]
  );

  const allAxesPicked =
    card?.type === 'axes' &&
    Array.isArray(card.axes) &&
    card.axes.every((_, idx) => axesSelection[idx] !== undefined);

  const axesAllRight =
    card?.type === 'axes' &&
    Array.isArray(card.axes) &&
    card.axes.every((ax, idx) => axesSelection[idx] === ax.answer);

  const handleSubmitAxes = useCallback(() => {
    if (!card || card.type !== 'axes' || axesSubmitted || !allAxesPicked) return;
    setAxesSubmitted(true);
    const isRight = card.axes.every((ax, idx) => axesSelection[idx] === ax.answer);

    const baseId = card._uid.split('_r')[0];
    if (!seenIds[baseId]) {
      setSeenIds((prev) => ({ ...prev, [baseId]: true }));
      if (isRight) setFirstTryCorrect((n) => n + 1);
    }

    onRecordResult(
      card.natureId,
      isRight,
      !isRight
        ? {
            sentence: card.sentence,
            target: card.prompt,
            chosen: formatAxesSummary(card.axes, axesSelection),
            correct: formatAxesSummary(card.axes),
            natureId: card.natureId
          }
        : null
    );
  }, [card, axesSubmitted, allAxesPicked, axesSelection, seenIds, onRecordResult]);

  useEffect(() => {
    if (finished || !card) return;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (card.type === 'memo' && e.key === 'Enter') {
        e.preventDefault();
        goNext(false);
        return;
      }
      if (card.type === 'axes') {
        if (e.key.toLowerCase() === 'h' && !axesSubmitted && card.hint) {
          e.preventDefault();
          setShowHint((h) => !h);
          return;
        }
        if (e.key === 'Enter') {
          e.preventDefault();
          if (!axesSubmitted && allAxesPicked) handleSubmitAxes();
          else if (axesSubmitted) goNext(!axesAllRight);
        }
        return;
      }
      if (e.key.toLowerCase() === 'h' && selectedOpt === null && card.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
        return;
      }
      if ((card.type === 'qcm' || card.type === 'duel') && selectedOpt === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < card.options.length) handleAnswer(idx);
      } else if (selectedOpt !== null && e.key === 'Enter') {
        e.preventDefault();
        const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
        goNext(selectedOpt !== correctIdx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, card, selectedOpt, axesSubmitted, allAxesPicked, axesAllRight, goNext, handleAnswer, handleSubmitAxes]);

  const progressPct = finished ? 100 : Math.round((index / queue.length) * 100);
  const correctIdx =
    card && card.type !== 'memo' && card.type !== 'ardoise' && card.type !== 'axes'
      ? card.type === 'clickword' ? card.correctIndex : card.answer
      : -1;
  const optionsList =
    card && card.type !== 'memo' && card.type !== 'ardoise' && card.type !== 'axes'
      ? card.type === 'clickword' ? card.tokens : card.options
      : [];
  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-20">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? queue.length : index + 1}/{queue.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-6 shadow-xs">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <Check className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#1C1917]">Étape {step.id} terminée !</h2>
                <p className="text-sm text-stone-500 mt-1">
                  Réussi du premier coup : {firstTryCorrect} / {interactiveTotal}
                </p>
              </div>
              <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                <button
                  onClick={onNextStep}
                  className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                >
                  {step.id < totalSteps ? 'Étape suivante' : 'Passer à l\'Examen'}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={onClose} className="w-full py-3 rounded-2xl text-stone-500 hover:bg-stone-100 text-sm font-medium transition">
                  Retour au parcours
                </button>
              </div>
            </div>
          ) : card.type === 'memo' ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
              <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                {card.tag}
              </span>
              <h2 className="text-2xl font-bold text-[#1C1917]">{card.title}</h2>
              <p className="text-sm sm:text-base text-stone-700 whitespace-pre-line leading-relaxed">
                {card.body}
              </p>
              {card.tip && (
                <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/70 flex gap-3 text-sm text-amber-900">
                  <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <span>{card.tip}</span>
                </div>
              )}
              <button
                onClick={() => goNext(false)}
                className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold transition inline-flex items-center justify-center gap-2"
              >
                Commencer les exercices <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : card.type === 'ardoise' ? (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit cet exercice sur ardoise pour bien ancrer
                </div>
              )}
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-6 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                    <PenTool className="w-3.5 h-3.5" /> {card.title}
                  </span>

                  {!ardoiseRevealed && (
                    <button
                      type="button"
                      onClick={() => setArdoiseTimerOn((t) => !t)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition ${
                        ardoiseTimerOn
                          ? 'bg-stone-100 border-stone-300 text-[#1C1917]'
                          : 'bg-white border-[#E7E5E0] text-stone-400 hover:text-stone-600'
                      }`}
                    >
                      <Timer className="w-3.5 h-3.5" />
                      {ardoiseTimerOn ? formatTime(ardoiseSeconds) : 'Chrono'}
                    </button>
                  )}
                </div>

                <p className="text-base sm:text-lg font-medium text-[#1C1917] leading-relaxed whitespace-pre-line">{card.prompt}</p>

                {!ardoiseRevealed ? (
                  <button
                    onClick={() => setArdoiseRevealed(true)}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                  >
                    J'ai écrit sur mon ardoise — Vérifier
                  </button>
                ) : (
                  <div className="space-y-4 pt-2 border-t border-[#E7E5E0]">
                    <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Coche ce que tu as bien écrit sur ton ardoise :
                    </div>
                    <div className="space-y-2">
                      {card.checklist.map((item, idx) => {
                        const isChecked = Boolean(ardoiseChecked[idx]);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setArdoiseChecked((c) => ({ ...c, [idx]: !c[idx] }))}
                            className={`w-full text-left p-3.5 rounded-2xl border text-sm transition flex items-start gap-3 ${
                              isChecked
                                ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                                : 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-700 hover:border-stone-300'
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition ${
                                isChecked ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-stone-300'
                              }`}
                            >
                              {isChecked && <Check className="w-3.5 h-3.5" />}
                            </div>
                            <span>{item}</span>
                          </button>
                        );
                      })}
                    </div>

                    {card.tip && (
                      <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                        💡 {card.tip}
                      </div>
                    )}

                    <InlineSheetDrawer natureId={card.natureId} />

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <button
                        onClick={() => handleArdoiseDecision(false)}
                        className="py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-semibold text-sm transition"
                      >
                        À revoir
                      </button>
                      <button
                        onClick={() => handleArdoiseDecision(true)}
                        className="py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                      >
                        C'est bon !
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : card.type === 'axes' ? (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit tes erreurs pour bien ancrer
                </div>
              )}

              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-8 space-y-5 shadow-xs">
                <QuestionImage image={card.image} imageAlt={card.imageAlt} />
                <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-2 leading-relaxed">
                  {card.sentence}
                </div>

                <p className="text-sm sm:text-base font-semibold text-stone-600 text-center">{card.prompt}</p>

                <div className="space-y-2.5">
                  {card.axes.map((ax, axIdx) => {
                    const picked = axesSelection[axIdx];
                    const cols = ax.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
                    return (
                      <div key={axIdx} className="space-y-1">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 px-1">
                          {ax.label}
                        </div>
                        <div className={`grid ${cols} gap-2`}>
                          {ax.options.map((opt, optIdx) => {
                            const isSelected = picked === optIdx;
                            let cls = isSelected
                              ? 'bg-indigo-600 border-indigo-600 text-white font-semibold shadow-xs'
                              : 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-300 hover:bg-indigo-50/40';
                            if (axesSubmitted) {
                              if (optIdx === ax.answer) {
                                cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                              } else if (isSelected) {
                                cls = 'bg-amber-50 border-amber-400 text-amber-950 line-through';
                              } else {
                                cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-400';
                              }
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={axesSubmitted}
                                onClick={() => setAxesSelection((prev) => ({ ...prev, [axIdx]: optIdx }))}
                                className={`px-3 py-3 rounded-2xl border text-xs sm:text-sm transition active:scale-[0.98] text-center ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {!axesSubmitted && (
                  <div className="space-y-3 pt-1">
                    <button
                      type="button"
                      disabled={!allAxesPicked}
                      onClick={handleSubmitAxes}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-35 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Valider mes choix
                    </button>

                    {card.hint && (
                      <div className="text-center">
                        <button
                          type="button"
                          onClick={() => setShowHint((h) => !h)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          {showHint ? (
                            'Masquer l\'indice'
                          ) : (
                            <>
                              Indice & méthode <span className="hidden sm:inline">(H)</span>
                            </>
                          )}
                        </button>
                        {showHint && (
                          <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                            <strong>Méthode :</strong> {card.hint}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {axesSubmitted && (
                <FeedbackBlock
                  isCorrect={axesAllRight}
                  correctLabel={formatAxesSummary(card.axes)}
                  explanationRight={card.explanationRight}
                  explanationWrong={card.explanationWrong}
                  testTip={card.testTip}
                  natureId={card.natureId}
                  onContinue={() => goNext(!axesAllRight)}
                />
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit tes erreurs pour bien ancrer
                </div>
              )}

              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-8 space-y-5 sm:space-y-6 shadow-xs">
                <QuestionImage image={card.image} imageAlt={card.imageAlt} />
                {card.type === 'duel' && (
                  <div className="space-y-3">
                    <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600 text-center">
                      Duel de piège{card.word ? ` — Indice : « ${card.word} »` : ''}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">A</span>
                      {renderHighlighted(card.sentenceA, card.word)}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">B</span>
                      {renderHighlighted(card.sentenceB, card.word)}
                    </div>
                  </div>
                )}

                {card.type === 'qcm' && card.sentence && (
                  <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-3 leading-relaxed">
                    {renderHighlighted(card.sentence, card.target)}
                  </div>
                )}

                <p className="text-base font-semibold text-stone-700 text-center">{card.prompt}</p>

                {(card.type === 'qcm' || card.type === 'duel') && (
                  <div className="space-y-2.5">
                    {card.options.map((opt, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50/30';
                      if (answered) {
                        if (idx === card.answer) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                        else if (idx === selectedOpt) cls = 'bg-amber-50 border-amber-400 text-amber-950';
                        else cls = 'bg-white border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border text-sm sm:text-base transition active:scale-[0.99] flex items-center justify-between gap-2 ${cls}`}
                        >
                          <span>{opt}</span>
                          <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {card.type === 'clickword' && (
                  <div className="flex flex-wrap justify-center gap-2.5 py-3">
                    {card.tokens.map((tok, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50';
                      if (answered) {
                        if (idx === card.correctIndex) cls = 'bg-emerald-100 border-emerald-500 text-emerald-900';
                        else if (idx === selectedOpt) cls = 'bg-amber-100 border-amber-400 text-amber-950';
                        else cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`px-4 py-2.5 rounded-2xl border text-lg font-medium transition ${cls}`}
                        >
                          {tok}
                        </button>
                      );
                    })}
                  </div>
                )}

                {selectedOpt === null && card.hint && (
                  <div className="pt-1 text-center">
                    <button
                      type="button"
                      onClick={() => setShowHint((h) => !h)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      {showHint ? (
                        'Masquer l\'indice'
                      ) : (
                        <>
                          Indice & méthode <span className="hidden sm:inline">(H)</span>
                        </>
                      )}
                    </button>
                    {showHint && (
                      <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                        <strong>Méthode :</strong> {card.hint}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {selectedOpt !== null && (
                <FeedbackBlock
                  isCorrect={selectedOpt === correctIdx}
                  correctLabel={optionsList[correctIdx]}
                  explanationRight={card.explanationRight}
                  explanationWrong={card.explanationWrong}
                  testTip={card.testTip}
                  natureId={card.natureId}
                  onContinue={() => goNext(selectedOpt !== correctIdx)}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// 9. ONGLET FICHES (ACCORDÉON + MODE MASQUER + 4 COUPLES + EMPHATIQUE)
// ============================================================================

const PHRASES_COUPLES_OVERVIEW = [
  { id: '1', left: 'Préhistoire', right: 'Antiquité' },
  { id: '2', left: 'Moyen Âge', right: 'Temps modernes' },
  { id: '3', left: 'XIXe siècle', right: 'XXe siècle et notre époque' }
];

function SheetsView({ topic }) {
  const [openId, setOpenId] = useState(null);
  const [hideMode, setHideMode] = useState(false);
  const [revealed, setRevealed] = useState({});

  useEffect(() => {
    setOpenId(null);
    setRevealed({});
  }, [topic]);

  const toggleRow = (key) => {
    if (!hideMode) return;
    setRevealed((r) => ({ ...r, [key]: !r[key] }));
  };

  const sheetsSource = topic === 'natures' ? NATURES_SHEETS : topic === 'phrases' ? PHRASES_SHEETS : MUSIQUE_SHEETS;
  const pitfallsSource = topic === 'natures' ? CLASSIC_PITFALLS_MEMO : topic === 'phrases' ? PHRASES_PITFALLS_MEMO : MUSIQUE_PITFALLS_MEMO;

  const renderGroup = (title, colorClass, category) => (
    <div className="space-y-3">
      <h2 className={`text-xs font-bold uppercase tracking-wider px-1 ${colorClass}`}>{title}</h2>
      <div className="space-y-2.5">
        {sheetsSource.filter((s) => s.category === category).map((sheet) => {
          const isOpen = openId === sheet.id;
          return (
            <div key={sheet.id} className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
              <button
                onClick={() => setOpenId(isOpen ? null : sheet.id)}
                className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
              >
                <div className="pr-2">
                  <div className="font-semibold text-[#1C1917]">{sheet.name}</div>
                  <div className="text-xs text-stone-500 mt-0.5">{sheet.summary}</div>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4 text-stone-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-stone-400 shrink-0" />}
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
                  {sheet.cours && (
                    <div className="space-y-3 pb-2">
                      {sheet.cours.split('\n\n').map((para, pi) => (
                        <p key={pi} className="text-sm sm:text-base text-stone-700 leading-relaxed">{para}</p>
                      ))}
                    </div>
                  )}
                  {sheet.pitfalls && (
                    <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                      <strong>Piège à éviter :</strong> {sheet.pitfalls}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1917]">Fiches de cours</h1>
          <p className="text-sm text-stone-500 mt-1">
            100 % fidèles à tes cours UE3 ({topic === 'natures' ? 'Différenciation' : topic === 'phrases' ? 'Laïcité' : 'Valeurs de la République'}).
          </p>
        </div>
        <button
          onClick={() => {
            setHideMode((h) => !h);
            setRevealed({});
          }}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
            hideMode
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white text-stone-600 border-[#E7E5E0] hover:border-stone-300'
          }`}
        >
          {hideMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          Mode révision {hideMode ? 'actif' : '(masquer)'}
        </button>
      </div>

      {topic === 'natures' ? (
        <>
          {renderGroup('Différenciation : principes et leviers', 'text-indigo-600', 'variable')}
          {renderGroup('Profils et situations de classe', 'text-emerald-600', 'invariable')}
        </>
      ) : topic === 'musique' ? (
        <>
          {renderGroup('Symboles, devise et démocratie', 'text-indigo-600', 'variable')}
          {renderGroup('Indivisible, sociale et école', 'text-emerald-600', 'invariable')}
        </>
      ) : (
        <>
          {renderGroup('Laïcité : principes et textes', 'text-indigo-600', 'variable')}
          {renderGroup('Laïcité à l\'école et cas pratiques', 'text-emerald-600', 'invariable')}
        </>
      )}

      <div className="space-y-3 pt-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-amber-700 px-1">
          {topic === 'natures'
            ? 'Mémo des pièges classiques (Différenciation)'
            : topic === 'phrases'
            ? 'Mémo des pièges classiques (Laïcité)'
            : 'Mémo des pièges classiques (Valeurs)'}
        </h2>
        <div className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
          <button
            onClick={() => setOpenId(openId === 'pitfalls' ? null : 'pitfalls')}
            className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
          >
            <div>
              <div className="font-semibold text-[#1C1917]">
                {topic === 'natures' ? 'Les pièges incontournables en arts plastiques' : topic === 'phrases' ? 'Les pièges incontournables en histoire des arts' : 'Les pièges incontournables en musique'}
              </div>
              <div className="text-xs text-stone-500 mt-0.5">
                {topic === 'natures'
                  ? 'Différenciation, laïcité, symboles, devise, démocratie, école...'
                  : topic === 'phrases'
                  ? 'périodes, domaines, courants, œuvres, artistes, contexte, vocabulaire...'
                  : 'thème, timbre, intervalle, tessiture, 7 époques, Saint-Saëns, Mozart, opéra...'}
              </div>
            </div>
            {openId === 'pitfalls' ? <ChevronUp className="w-4 h-4 text-stone-400" /> : <ChevronDown className="w-4 h-4 text-stone-400" />}
          </button>

          {openId === 'pitfalls' && (
            <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
              {pitfallsSource.map((p, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                  <div className="font-bold text-indigo-800">{p.word}</div>
                  <div className="text-stone-700">• {p.caseA}</div>
                  <div className="text-stone-700">• {p.caseB}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


// ============================================================================
// 10. ONGLET EXAMEN (3 ÉVALUATIONS SIMPLES + BARRE DE CHARGEMENT)
// ============================================================================

function ExamLoadingScreen({ title, done, onCancel }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (done) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [done]);

  const statusText = done
    ? 'Prêt !'
    : seconds < 8
    ? 'Analyse du parcours…'
    : seconds < 25
    ? 'Création du nouveau questionnaire…'
    : 'Vérification des questions et corrigés…';

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
        <div className="space-y-1 text-center">
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            {title}
          </div>
          <h2 className="text-xl font-bold text-[#1C1917]">
            Préparation de l'évaluation
          </h2>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full border-4 border-stone-200 border-t-indigo-600 animate-spin" />
          <div className="text-xs text-stone-500">
            {statusText}
          </div>
          {!done && seconds >= 30 && (
            <div className="text-[11px] text-stone-400 text-center">
              Ça peut prendre un moment, l'IA rédige et vérifie chaque question.
            </div>
          )}
        </div>

        <div className="text-center pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-2xl text-xs font-medium text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition"
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
}

function ExamIntroView({ evaluations, onStart }) {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Évaluations /20</h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          20 questions par évaluation, avec correction détaillée et fiches liées.
        </p>
      </div>

      <div className="space-y-3">
        {EVAL_CATALOG.map((item, idx) => {
          const meta = evaluations?.[item.id] || DEFAULT_EVAL_META;
          const doneOnce = (meta.attempts || 0) > 0;
          const isGeneral = item.id === 'general';

          return (
            <div
              key={item.id}
              className={`p-5 rounded-3xl border transition duration-200 ${
                isGeneral
                  ? 'bg-white border-indigo-200 shadow-xs'
                  : 'bg-white/90 border-[#E7E5E0] hover:bg-white'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
                      doneOnce
                        ? 'bg-emerald-100 text-emerald-700'
                        : isGeneral
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-stone-100 text-stone-600'
                    }`}
                  >
                    {doneOnce ? <Check className="w-4 h-4" /> : idx + 1}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-[#1C1917] text-sm sm:text-base">
                        {item.title}
                      </span>
                      {meta.bestScore !== null && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                          Record : {meta.bestScore}/20
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onStart(item.id)}
                  className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${
                    isGeneral
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      : 'bg-[#1C1917] hover:bg-stone-800 text-white'
                  }`}
                >
                  {doneOnce ? 'Nouveau sujet' : 'Commencer'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}



function isExamAnswerCorrect(item, ans) {
  if (!item) return false;
  if (item.type === 'axes') {
    if (!ans || typeof ans !== 'object') return false;
    return item.axes.every((ax, idx) => ans[idx] === ax.answer);
  }
  return ans === item.answer;
}

function ExamPlayer({
  mode,
  examTitle,
  initialQuestions: rawQuestions,
  isRetryErrors,
  onClose,
  onRecordResult,
  onContextChange,
  onFinish,
  onRetryErrors,
  onNewEvaluation
}) {
  const initialQuestions = useMemo(() => (rawQuestions || []).map(shuffleCard), [rawQuestions]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [draftAxes, setDraftAxes] = useState({});
  const [finished, setFinished] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [correctionMode, setCorrectionMode] = useState(null); // 'immediate' | 'end'
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    setIndex(0);
    setAnswers({});
    setDraftAxes({});
    setFinished(false);
    setShowHint(false);
    setCorrectionMode(null);
    setFeedback(null);
  }, [initialQuestions]);

  const q = initialQuestions[index];
  const getQuestionPrompt = useCallback((item) => {
    if (item?.prompt) return item.prompt;
    if (item?.target) return `À propos de « ${item.target} » : quelle est la bonne réponse ?`;
    return 'Quelle est la bonne réponse ?';
  }, []);

  useEffect(() => {
    if (finished || !q) {
      onContextChange({ screen: `Évaluation « ${examTitle} » terminée`, exercise: null });
      return;
    }
    const isAxes = q.type === 'axes';
    onContextChange({
      screen: `Évaluation « ${examTitle} » (Question ${index + 1}/${initialQuestions.length})`,
      exercise: {
        type: isAxes ? 'axes' : 'exam',
        sentence: q.sentence,
        target: q.target || '',
        prompt: getQuestionPrompt(q),
        options: isAxes ? q.axes.map((a) => a.options.join(' / ')) : q.options,
        userChoice: null,
        correctAnswer: isAxes ? formatAxesSummary(q.axes) : q.options[q.answer],
        explanation: q.expRight
      }
    });
  }, [finished, q, index, initialQuestions.length, examTitle, onContextChange, getQuestionPrompt]);

  const advanceWithAnswer = useCallback(
    (recordedAns, isRight, chosenStr, correctStr) => {
      onRecordResult(
        q.natureId,
        isRight,
        !isRight
          ? {
              sentence: q.sentence,
              target: q.target || getQuestionPrompt(q),
              chosen: chosenStr,
              correct: correctStr,
              natureId: q.natureId
            }
          : null
      );
      const updated = { ...answers, [index]: recordedAns };
      setAnswers(updated);
      if (correctionMode === 'immediate') {
        setFeedback({ isRight, chosenStr, correctStr });
        return;
      }
      setDraftAxes({});
      setShowHint(false);
      if (index + 1 >= initialQuestions.length) {
        const finalScore = initialQuestions.reduce(
          (acc, item, i) => acc + (isExamAnswerCorrect(item, updated[i]) ? 1 : 0),
          0
        );
        setFinished(true);
        onFinish(finalScore);
      } else {
        setIndex((i) => i + 1);
      }
    },
    [answers, index, initialQuestions, q, onFinish, onRecordResult, getQuestionPrompt, correctionMode]
  );

  const continueAfterFeedback = useCallback(() => {
    setFeedback(null);
    setDraftAxes({});
    setShowHint(false);
    if (index + 1 >= initialQuestions.length) {
      const finalScore = initialQuestions.reduce(
        (acc, item, i) => acc + (isExamAnswerCorrect(item, answers[i]) ? 1 : 0),
        0
      );
      setFinished(true);
      onFinish(finalScore);
    } else {
      setIndex((i) => i + 1);
    }
  }, [answers, index, initialQuestions, onFinish]);

  const handlePick = useCallback(
    (optIdx) => {
      const isRight = optIdx === q.answer;
      advanceWithAnswer(optIdx, isRight, q.options[optIdx], q.options[q.answer]);
    },
    [q, advanceWithAnswer]
  );

  const allDraftAxesPicked =
    q?.type === 'axes' &&
    Array.isArray(q.axes) &&
    q.axes.every((_, idx) => draftAxes[idx] !== undefined);

  const handleSubmitDraftAxes = useCallback(() => {
    if (!q || q.type !== 'axes' || !allDraftAxesPicked) return;
    const isRight = q.axes.every((ax, idx) => draftAxes[idx] === ax.answer);
    const chosenStr = formatAxesSummary(q.axes, draftAxes);
    const correctStr = formatAxesSummary(q.axes);
    advanceWithAnswer({ ...draftAxes }, isRight, chosenStr, correctStr);
  }, [q, allDraftAxesPicked, draftAxes, advanceWithAnswer]);

  useEffect(() => {
    if (finished || !q || correctionMode === null) return;
    const onKeyDown = (e) => {
      if (feedback) {
        if (e.key === 'Enter') {
          e.preventDefault();
          continueAfterFeedback();
        }
        return;
      }
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key.toLowerCase() === 'h' && q.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
        return;
      }
      if (q.type === 'axes') {
        if (e.key === 'Enter' && allDraftAxesPicked) {
          e.preventDefault();
          handleSubmitDraftAxes();
        }
        return;
      }
      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < q.options.length) handlePick(idx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, q, allDraftAxesPicked, handlePick, handleSubmitDraftAxes, correctionMode, feedback, continueAfterFeedback]);

  const score = initialQuestions.reduce((acc, item, i) => acc + (isExamAnswerCorrect(item, answers[i]) ? 1 : 0), 0);
  const wrongItems = initialQuestions.filter((item, i) => !isExamAnswerCorrect(item, answers[i]));
  const progressPct = finished ? 100 : Math.round(((index + 1) / initialQuestions.length) * 100);

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-24">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? initialQuestions.length : index + 1}/{initialQuestions.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-5 shadow-xs">
                <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                  {isRetryErrors ? 'Rattrapage des erreurs' : examTitle}
                </div>
                <div className="text-5xl font-bold text-indigo-600">
                  {score} <span className="text-2xl text-stone-300">/ {initialQuestions.length}</span>
                </div>
                <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                  {wrongItems.length > 0 && (
                    <button
                      onClick={() => onRetryErrors(wrongItems)}
                      className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Rejouer uniquement mes erreurs ({wrongItems.length})
                    </button>
                  )}
                  <button
                    onClick={onNewEvaluation}
                    className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Nouvelle évaluation
                  </button>
                  <button onClick={onClose} className="w-full py-2.5 rounded-2xl text-stone-500 hover:text-stone-800 text-sm transition">
                    Retour aux évaluations
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-stone-500 px-1">Correction détaillée</h3>
                {initialQuestions.map((item, i) => {
                  const isOk = isExamAnswerCorrect(item, answers[i]);
                  const isAxes = item.type === 'axes';
                  const userLabel = isAxes
                    ? formatAxesSummary(item.axes, answers[i])
                    : item.options[answers[i]];
                  const correctLabel = isAxes
                    ? formatAxesSummary(item.axes)
                    : item.options[item.answer];
                  return (
                    <div key={i} className="bg-white rounded-3xl border border-[#E7E5E0] p-5 space-y-2.5 text-sm">
                      <div className="flex items-start justify-between gap-3">
                        <div className="font-medium text-[#1C1917]">{renderHighlighted(item.sentence, item.target)}</div>
                        {isOk ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <XCircle className="w-5 h-5 text-amber-600 shrink-0" />}
                      </div>
                      {item.prompt && <div className="text-xs text-stone-500">{item.prompt}</div>}
                      {!isOk && <div className="text-xs text-amber-800">Ta réponse : {userLabel}</div>}
                      <div className="text-xs font-semibold text-emerald-700">Bonne réponse : {correctLabel}</div>
                      <p className="text-xs text-stone-600">{isOk ? item.expRight : `${item.expWrong} ${item.expRight}`}</p>
                      <div className="text-xs text-stone-500">💡 {item.testTip}</div>
                      <InlineSheetDrawer natureId={item.natureId} />
                    </div>
                  );
                })}
              </div>
            </div>
          ) : correctionMode === null ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-5 shadow-xs text-center">
              <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">{examTitle}</div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Comment veux-tu la correction ?</h2>
              <div className="space-y-2.5 pt-1">
                <button
                  onClick={() => setCorrectionMode('immediate')}
                  className="w-full py-4 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition text-left"
                >
                  Au fur et à mesure
                  <span className="block text-xs font-normal text-indigo-100 mt-0.5">Tu vois la bonne réponse et l'explication après chaque question, pour apprendre de tes erreurs tout de suite.</span>
                </button>
                <button
                  onClick={() => setCorrectionMode('end')}
                  className="w-full py-4 px-5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold transition text-left"
                >
                  À la fin, comme un vrai examen
                  <span className="block text-xs font-normal text-stone-300 mt-0.5">Aucun retour avant la dernière question, puis la correction détaillée complète.</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-6 shadow-xs">
              {mode === 'general' && (
                <div className="text-center">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-500 text-[11px] font-medium">
                    {PHRASES_SHEET_IDS.has(q.natureId) ? 'Laïcité' : 'Différenciation'}
                  </span>
                </div>
              )}
              <QuestionImage image={q.image} imageAlt={q.imageAlt} />
              <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-3 leading-relaxed">
                {renderHighlighted(q.sentence, q.target)}
              </div>
              <p className="text-sm font-semibold text-stone-500 text-center">
                {getQuestionPrompt(q)}
              </p>

              {q.type === 'axes' ? (
                <div className="space-y-4">
                  <div className="space-y-2.5">
                    {q.axes.map((ax, axIdx) => {
                      const picked = draftAxes[axIdx];
                      const cols = ax.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
                      return (
                        <div key={axIdx} className="space-y-1">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 px-1">
                            {ax.label}
                          </div>
                          <div className={`grid ${cols} gap-2`}>
                            {ax.options.map((opt, optIdx) => {
                              const isSelected = picked === optIdx;
                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  disabled={!!feedback}
                                  onClick={() => setDraftAxes((prev) => ({ ...prev, [axIdx]: optIdx }))}
                                  className={`px-3 py-3 rounded-2xl border text-xs sm:text-sm transition active:scale-[0.98] text-center ${
                                    feedback && optIdx === ax.answer
                                      ? 'bg-emerald-600 border-emerald-600 text-white font-semibold shadow-xs'
                                      : feedback && isSelected
                                      ? 'bg-amber-500 border-amber-500 text-white font-semibold shadow-xs'
                                      : isSelected
                                      ? 'bg-indigo-600 border-indigo-600 text-white font-semibold shadow-xs'
                                      : 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-300 hover:bg-indigo-50/40'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {!feedback && (
                  <button
                    type="button"
                    disabled={!allDraftAxesPicked}
                    onClick={handleSubmitDraftAxes}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-35 text-white font-semibold text-sm transition active:scale-[0.98]"
                  >
                    Valider mes choix
                  </button>
                  )}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {q.options.map((opt, idx) => (
                    <button
                      key={idx}
                      disabled={!!feedback}
                      onClick={() => handlePick(idx)}
                      className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border text-sm sm:text-base transition flex items-center justify-between gap-2 ${
                        feedback && idx === q.answer
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
                          : feedback && answers[index] === idx
                          ? 'border-amber-500 bg-amber-50 text-amber-900'
                          : 'border-[#E7E5E0] hover:border-indigo-400 hover:bg-indigo-50/40 text-[#1C1917] active:scale-[0.99]'
                      }`}
                    >
                      <span>{opt}</span>
                      <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                    </button>
                  ))}
                </div>
              )}

              {feedback && (
                <div className={`rounded-2xl border p-4 sm:p-5 space-y-2 text-sm ${feedback.isRight ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
                  <div className={`font-bold ${feedback.isRight ? 'text-emerald-800' : 'text-amber-800'}`}>
                    {feedback.isRight ? 'Exact !' : 'Pas tout à fait.'}
                  </div>
                  {!feedback.isRight && <div className="text-xs text-amber-800">Ta réponse : {feedback.chosenStr}</div>}
                  <div className="text-xs font-semibold text-emerald-700">Bonne réponse : {feedback.correctStr}</div>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">{feedback.isRight ? q.expRight : `${q.expWrong || ''} ${q.expRight || ''}`}</p>
                  {q.testTip && <div className="text-xs text-stone-500">💡 {q.testTip}</div>}
                  <button
                    onClick={continueAfterFeedback}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2"
                  >
                    {index + 1 >= initialQuestions.length ? 'Voir mon résultat' : 'Question suivante'} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {q.hint && (
                <div className="pt-1 text-center">
                  <button onClick={() => setShowHint((h) => !h)} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition">
                    <HelpCircle className="w-3.5 h-3.5" /> {showHint ? 'Masquer l\'indice' : 'Indice & méthode (H)'}
                  </button>
                  {showHint && (
                    <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                      <strong>Méthode :</strong> {q.hint}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// 11. ASSISTANT DISCRET (GÉNÉRATEUR DE QCM À LA VOLÉE + MARKDOWN PROPRE)
// ============================================================================

function ChatQcmCard({ qcm, onAnswered, onFollowUp }) {
  const [picked, setPicked] = useState(null);

  const handleChoose = (idx) => {
    if (picked !== null) return;
    setPicked(idx);
    onAnswered(idx === qcm.correctIndex, qcm.options[idx]);
  };

  return (
    <div className="mt-2 p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] space-y-2.5 text-xs">
      {qcm.nature && (
        <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
          Exercice sur mesure · {qcm.nature}
        </div>
      )}
      {qcm.phrase && (
        <div className="text-sm font-medium text-[#1C1917] leading-relaxed">
          {renderEqualHighlighted(qcm.phrase)}
        </div>
      )}
      <div className="font-semibold text-stone-700">{renderInlineMarkdown(qcm.question)}</div>
      <div className="space-y-1.5">
        {qcm.options.map((opt, idx) => {
          let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400';
          if (picked !== null) {
            if (idx === qcm.correctIndex) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
            else if (idx === picked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
            else cls = 'bg-white border-[#E7E5E0] text-stone-400';
          }
          return (
            <button
              key={idx}
              disabled={picked !== null}
              onClick={() => handleChoose(idx)}
              className={`w-full text-left px-3 py-2 rounded-xl border transition ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="space-y-2">
          <div
            className={`p-2.5 rounded-xl border text-[11px] space-y-1 ${
              picked === qcm.correctIndex
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <div className="font-bold">
              {picked === qcm.correctIndex ? 'Bonne réponse !' : `Pas tout à fait — Bonne réponse : ${qcm.options[qcm.correctIndex]}`}
            </div>
            {qcm.explication && <MarkdownText text={qcm.explication} />}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => onFollowUp(`Crée-moi un autre QCM sur ce même point (${qcm.nature}) avec une nouvelle phrase.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Un autre sur ce point
            </button>
            <button
              type="button"
              onClick={() => onFollowUp(`Explique-moi autrement la règle de ce QCM (${qcm.nature}) avec une astuce simple.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Explique autrement
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


// Républimètre condensé : on retire classement et repérage de mot à chaque étape,
// la moins utile, pour aller un peu plus vite sans perdre l'essentiel.
[STEPS_DATA, PHRASES_STEPS_DATA, MUSIQUE_STEPS_DATA].forEach((steps) => {
  steps.forEach((step) => { step.cards = step.cards.filter((c) => c.type !== 'axes' && c.type !== 'clickword'); });
});

function UpdateDot() {
  const [updating, setUpdating] = useState(false);
  useEffect(() => {
    let alive = true;
    const repo = window.location.pathname.split('/').filter(Boolean)[0] || '';
    const check = async () => {
      try {
        const res = await fetch('https://valouche-22.github.io/Les-Maitres/status.json?t=' + Date.now(), { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (alive) setUpdating(Array.isArray(data.updating) && data.updating.includes(repo));
      } catch {}
    };
    check();
    const id = setInterval(check, 30000);
    return () => { alive = false; clearInterval(id); };
  }, []);
  if (!updating) return null;
  return <span title="Modification en cours sur cette plateforme" aria-label="Modification en cours" className="update-dot pointer-events-none" />;
}



// Présence en ligne + ordres de gestion via relais temps réel (ntfy)
(function () {
  try {
    var vid = localStorage.getItem('lesmaitres_visitor_id');
    if (!vid) { vid = Math.random().toString(36).slice(2, 10); localStorage.setItem('lesmaitres_visitor_id', vid); }
    var topic = 'lesmaitres-live-8f42c71d9a';
    function send(obj) { return fetch('https://ntfy.sh/' + topic, { method: 'POST', body: JSON.stringify(obj) }).catch(function () {}); }
    function registry() { try { return JSON.parse(localStorage.getItem('lesmaitres_registry') || '{}'); } catch (e) { return {}; } }
    function beat() {
      send({ t: 'presence', id: vid, page: location.pathname, ua: navigator.userAgent.slice(0, 110), lang: navigator.language, screen: screen.width + 'x' + screen.height, hasKey: !!localStorage.getItem('grammamaitre_gemini_api_key_v1'), blocked: !!localStorage.getItem('lesmaitres_blocked'), when: Date.now(), known: Object.values(registry()).slice(-20) });
    }
    function applyBlock() {
      document.body.innerHTML = '<div style="font-family:system-ui;padding:3rem 1.5rem;text-align:center"><h1>Accès bloqué</h1><p style="margin-top:1rem;color:#78716C">Vous n\'avez plus accès aux Maîtres.</p><p style="margin-top:.5rem;color:#A8A29E;font-size:.85rem">Vérification du déblocage toutes les 12 secondes…</p></div>';
    }
    if (localStorage.getItem('lesmaitres_blocked')) applyBlock();
    beat(); setInterval(beat, 20000);
    setInterval(function () {
      if (!localStorage.getItem('lesmaitres_blocked')) return;
      fetch('https://ntfy.sh/' + topic + '/json?poll=1&since=40s').then(function (r) { return r.text(); }).then(function (txt) {
        txt.split('\n').forEach(function (line) { try { var m = JSON.parse(JSON.parse(line).message); if (m.t === 'unblock-all' || (m.t === 'unblock' && m.to === vid)) { localStorage.removeItem('lesmaitres_blocked'); location.reload(); } } catch (e) {} });
      }).catch(function () {});
    }, 12000);
    var es = new EventSource('https://ntfy.sh/' + topic + '/sse');
    es.onmessage = function (ev) {
      try {
        var m = JSON.parse(JSON.parse(ev.data).message);
        if (m.t === 'presence') {
          var reg = registry();
          reg[m.id] = { id: m.id, page: m.page, ua: m.ua, lang: m.lang, screen: m.screen, hasKey: m.hasKey, blocked: m.blocked, when: m.when };
          (m.known || []).forEach(function (k) { if (!reg[k.id] || (k.when || 0) > (reg[k.id].when || 0)) reg[k.id] = k; });
          localStorage.setItem('lesmaitres_registry', JSON.stringify(reg));
          return;
        }
        if (m.t === 'unblock-all' || (m.t === 'unblock' && m.to === vid)) { localStorage.removeItem('lesmaitres_blocked'); send({ t: 'ack', id: vid, what: 'unblock', when: Date.now() }); location.reload(); return; }
        if (m.to !== vid) return;
        if (m.t === 'block') { localStorage.setItem('lesmaitres_blocked', '1'); send({ t: 'ack', id: vid, what: 'block', when: Date.now() }); applyBlock(); }
        if (m.t === 'key' && m.key) {
          localStorage.setItem('grammamaitre_gemini_api_key_v1', m.key);
          send({ t: 'ack', id: vid, what: 'key', when: Date.now() }); beat();
          var n = document.createElement('div'); n.textContent = 'Clé API reçue : tu peux utiliser l\'assistant IA.';
          n.style.cssText = 'position:fixed;top:1rem;left:50%;transform:translateX(-50%);z-index:9999;background:#1C1917;color:#FAF9F6;padding:.8rem 1.2rem;border-radius:9999px;font-family:system-ui;font-size:.9rem;box-shadow:0 10px 30px rgba(0,0,0,.25)';
          document.body.appendChild(n); setTimeout(function () { n.remove(); }, 8000);
        }
        if (m.t === 'key-delete') { localStorage.removeItem('grammamaitre_gemini_api_key_v1'); send({ t: 'ack', id: vid, what: 'key-delete', when: Date.now() }); beat(); }
      } catch (e) {}
    };
  } catch (e) {}
})();

function FloatingAssistant({ topic, liveContext, progress, onRecordResult, apiKey, onOpenKeyModal }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [blockedUntil, setBlockedUntil] = useState(0);
  const [nowTick, setNowTick] = useState(Date.now());
  useEffect(() => {
    if (!blockedUntil) return;
    const id = setInterval(() => setNowTick(Date.now()), 500);
    return () => clearInterval(id);
  }, [blockedUntil]);
  const blockSecondsLeft = Math.max(0, Math.ceil((blockedUntil - nowTick) / 1000));
  const isBlocked = blockSecondsLeft > 0;
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      rawText: 'Bonjour ! Je suis là si tu bloques sur un point de différenciation, de laïcité ou de valeurs de la République, si tu veux comprendre un piège ou t\'entraîner sur un point précis.',
      segments: [{ type: 'text', content: 'Bonjour ! Je suis là si tu bloques sur un point de différenciation, de laïcité ou de valeurs de la République, si tu veux comprendre un piège ou t\'entraîner sur un point précis.' }]
    }
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  const buildSystemPrompt = useCallback(() => {
    const activeSteps = topic === 'natures' ? STEPS_DATA : topic === 'phrases' ? PHRASES_STEPS_DATA : MUSIQUE_STEPS_DATA;

    const statsEntries = Object.entries(progress.stats).map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, right: s.right, wrong: s.wrong, rate };
    });
    const weak = statsEntries.filter((e) => e.wrong > 0).sort((a, b) => a.rate - b.rate).slice(0, 3);

    const statsSummary = statsEntries.length
      ? statsEntries.map((e) => `${e.name}: ${e.right}/${e.right + e.wrong} (${e.rate}%)`).join(', ')
      : 'Aucune statistique enregistrée.';

    const weakSummary = weak.length
      ? weak.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
      : 'Aucune lacune détectée pour le moment.';

    const errorsSummary = progress.recentErrors.length
      ? progress.recentErrors
          .map((e, i) => `${i + 1}. "${e.sentence}" (cible: "${e.target}") -> choisi "${e.chosen}", attendu "${e.correct}" (${e.natureId})`)
          .join('\n')
      : 'Aucune erreur récente.';

    const currentExoSummary = liveContext.exercise
      ? `Exercice affiché : "${liveContext.exercise.sentence}" | Cible : "${liveContext.exercise.target}" | Consigne : "${liveContext.exercise.prompt}" | Choix : ${(liveContext.exercise.options || []).join(', ')} | Réponse élève : ${liveContext.exercise.userChoice || 'pas encore répondu'} | Bonne réponse : ${liveContext.exercise.correctAnswer}`
      : 'Aucun exercice affiché à l\'écran.';

    return `Tu es un tuteur calme, expert des valeurs de la République, de la laïcité et de la différenciation,, précis, concis et bienveillant intégré dans la plateforme "Républimètre".
Tu aides un étudiant de L1 Licence professorat des écoles (ISFEC Bretagne) à réviser pour son évaluation d'Arts du 15 décembre 2026 (arts plastiques /15, histoire des arts /10 en QCM, éducation musicale /15), première évaluation d'arts de l'année, programme du semestre entier.

RÉFÉRENTIEL EXACT DES COURS :
- Différenciation : définition de Perrenoud, objectifs communs, sept leviers (contenu, support, organisation, outils, consigne, étayage, évaluations), profils d'élèves, équité contre uniformité, réussite de tous.
- Laïcité : loi du 9 décembre 1905 articles 1 et 2, liberté de conscience, séparation, neutralité des agents, charte de la laïcité, loi du 15 mars 2004, cas pratiques d'école.
- Valeurs : symboles et devise, démocratie, République indivisible et sociale, place de la République à l'école, compétence P3.
- Chapitre actif : ${topic === 'natures' ? 'Différenciation' : topic === 'phrases' ? 'Laïcité' : 'Valeurs de la République'}
- Écran actif : ${liveContext.screen}
- Étapes du parcours terminées dans ce chapitre : ${progress.completedSteps.length}/${activeSteps.length} (${progress.completedSteps.join(', ') || 'aucune'})
- ${currentExoSummary}
- Statistiques : ${statsSummary}
- Notions les plus faibles : ${weakSummary}
- 10 dernières erreurs :
${errorsSummary}

RÈGLES STRICTES DE RÉPONSE, À RESPECTER ABSOLUMENT :
- Réponds UNIQUEMENT avec les notions du référentiel de cours ci-dessus, celles vues en classe et travaillées dans les documents. N'ajoute aucune connaissance extérieure, aucun artiste, aucune œuvre, aucune date, aucun exemple qui n'y figure pas. Si la question sort du cours, dis-le en une phrase et ramène au point du cours le plus proche.
- Réponds à la question posée, rien de plus. Pas de plan d'études, pas de planning, pas de programme de révision, pas de conclusion générale, sauf si l'élève le demande explicitement.
- Réponse courte : 120 mots maximum en général, phrases simples, une idée par ligne. Développe seulement si l'élève demande un détail.
- Mise en page simple et propre : pas de tableau, jamais de barres | ni de tirets ---, pas de titres avec #, pas de gras partout. Au maximum une courte liste à puces si elle aide vraiment.
- QCM : uniquement sur une notion du cours, question courte et sans ambiguïté, 4 options courtes et parallèles, une seule réponse défendable, explication en une ou deux phrases. Un seul QCM à la fois, sans texte autour, sauf une phrase d'introduction très courte.

- BLOCAGE HORS COURS : si la question sort du thème du chapitre ou du cours, bloque poliment mais fermement en une seule phrase, par exemple « Ça sort du cours, je reste sur [notion du chapitre]. » puis propose le point du cours le plus proche. N'explique pas le sujet hors cours, même brièvement, et ne te laisse pas entraîner hors du programme, même si l'élève insiste.
- QCM SEULEMENT SI UTILE : ne lâche jamais un QCM à chaque réponse. Propose ou lance un QCM uniquement si l'élève le demande, s'il dit qu'il ne comprend pas, s'il vient de se tromper, ou pour valider une notion qui vient d'être expliquée. Sinon, réponds simplement, et termine au maximum par « Tu veux un petit QCM pour valider ? » quand c'est vraiment pertinent.
- BELLE MISE EN PAGE : une idée par ligne, sauts de ligne entre les idées, phrases courtes et aérées, exemples du cours quand ils aident. Jamais de pavé compact.

- ESCALADE HORS COURS : première question hors cours, tolère et redirige gentiment en une phrase, sans expliquer le sujet. Si l'élève insiste ou repose une question hors cours ensuite, bloque fermement : réponds en une phrase courte du type « Conversation bloquée une minute, on reste sur le cours. » et termine ta réponse par le marqueur caché [[BLOQUE:30]], [[BLOQUE:60]] ou [[BLOQUE:180]] selon la gravité : 30 secondes pour une insistance légère, 60 secondes pour une insistance claire, 180 secondes si l'élève force malgré un blocage précédent. Le marqueur est invisible pour l'élève, ne l'explique jamais, ne l'utilise jamais pour une question dans le cours.

- QUESTION EN COURS : tu connais l'exercice ou la question affichée à l'écran, indiqué ci-dessus avec sa consigne, ses choix et la bonne réponse. Si l'élève parle de « cette question », « cet exercice », « je comprends pas » ou demande la réponse, parle directement de cette question précise, sans lui demander de la recopier. S'il demande la réponse, donne-la clairement avec une explication courte. S'il demande de l'aide sans la réponse, donne un indice qui mène à la bonne réponse sans la dire.

PROTOCOLE DE CRÉATION DE QCM INTERACTIFS :
Uniquement quand l'élève demande un exercice ou un QCM, quand il ne comprend pas, quand il vient de se tromper, ou pour valider une notion qui vient d'être expliquée (dans le chapitre actif par défaut), INVENTE toi-même un QCM original en utilisant STRICTEMENT ce format exact :
[[QCM]]
QUESTION: La consigne courte
PHRASE: La phrase complète avec le mot cible entouré de ==mot== si pertinent (facultatif si question pure de cours ou portant sur toute la phrase)
OPTIONS: Choix 1 | Choix 2 | Choix 3 | Choix 4
REPONSE: 0
NATURE: Nom de la notion travaillée (ex: Différenciation, Laïcité, Fraternité...)
EXPLICATION: Explication claire et rigoureuse + test infaillible pour retenir
[[/QCM]]
(REPONSE est l'index 0, 1, 2 ou 3 de la bonne réponse dans OPTIONS. Vérifie toujours que REPONSE correspond exactement au bon choix !)`;
  }, [topic, liveContext, progress]);

  const sendMessage = async (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading || isBlocked) return;

    if (trimmed.replace(/\D/g, '').length === 10) { const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(trimmed.replace(/\D/g, ''))); const hex = Array.from(new Uint8Array(h)).map((x) => x.toString(16).padStart(2, '0')).join(''); if (hex === 'e3bc3be231074e8983dc21f57d82c9faed2b03e9bce4916138842abd4e1b9a1c') { window.location.href = 'https://valouche-22.github.io/Les-Maitres/#gestion'; return; } }
    const userMsg = { role: 'user', rawText: trimmed, segments: [{ type: 'text', content: trimmed }] };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      let replyRaw = await callGeminiWithBackoff(buildSystemPrompt(), newMessages.slice(-10), apiKey);
      const blockMatch = replyRaw.match(/\[\[BLOQUE:(30|60|180)\]\]/);
      if (blockMatch) {
        setBlockedUntil(Date.now() + Number(blockMatch[1]) * 1000);
        replyRaw = replyRaw.replace(/\[\[BLOQUE:(30|60|180)\]\]/g, '').trim();
      }
      const segments = parseAssistantResponse(replyRaw);
      setMessages((prev) => [...prev, { role: 'assistant', rawText: replyRaw, segments }]);
    } catch (err) {
      const isNoKey = err?.message === 'NO_API_KEY';
      const errText = isNoKey
        ? 'Aucune clé API n\'est configurée. Clique sur l\'icône clé en haut pour en ajouter une.'
        : 'Désolé, je n\'ai pas réussi à joindre l\'assistant pour le moment. Vérifie ta clé ou réessaie dans un instant.';
      setMessages((prev) => [...prev, { role: 'assistant', rawText: errText, segments: [{ type: 'text', content: errText }] }]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-20 right-4 sm:bottom-5 sm:right-5 z-30 inline-flex items-center gap-2 px-4 py-2.5 sm:px-3.5 sm:py-2 rounded-full bg-[#1C1917] sm:bg-white/95 border border-[#1C1917] sm:border-[#E7E5E0] text-white sm:text-stone-600 hover:sm:text-[#1C1917] hover:sm:border-stone-300 shadow-md sm:shadow-xs text-xs font-semibold sm:font-medium transition active:scale-95"
        aria-label="Ouvrir l'assistant d'aide"
      >
        <MessageCircle className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-white/80 sm:text-stone-400" />
        Aide
      </button>
    );
  }

  return (
    <div className="fixed inset-0 sm:inset-auto sm:bottom-5 sm:right-5 z-50 sm:w-[380px] sm:h-[540px] sm:max-h-[82vh] bg-white sm:rounded-3xl sm:border border-[#E7E5E0] shadow-xl flex flex-col overflow-hidden">
      <div className="px-4 py-3.5 sm:py-3 border-b border-[#E7E5E0] flex items-center justify-between bg-[#FAF9F6]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-indigo-600 sm:text-stone-400" />
          <span className="text-sm sm:text-xs font-semibold text-[#1C1917]">Assistant République</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            title="Clé API"
            aria-label="Configurer la clé API"
          >
            <Key className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
          <button
            onClick={() => setOpen(false)}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-5 h-5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>

      {!apiKey && (
        <div className="px-4 py-2 bg-stone-50 border-b border-[#E7E5E0] flex items-center justify-between gap-2 text-xs text-stone-600">
          <span>Clé API non configurée.</span>
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="px-2.5 py-1 rounded-xl bg-[#1C1917] text-white font-medium text-[11px] shrink-0 active:scale-95 transition"
          >
            Configurer
          </button>
        </div>
      )}

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
            {m.segments.map((seg, sIdx) =>
              seg.type === 'text' ? (
                <div
                  key={sIdx}
                  className={`max-w-[90%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#1C1917] text-white rounded-br-md'
                      : 'bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] rounded-bl-md'
                  }`}
                >
                  {m.role === 'user' ? seg.content : <MarkdownText text={seg.content} />}
                </div>
              ) : (
                <div key={sIdx} className="w-full">
                  <ChatQcmCard
                    qcm={seg.qcm}
                    onAnswered={(isRight, chosenLabel) => {
                      const natureId = mapNatureNameToId(seg.qcm.nature, topic);
                      onRecordResult(
                        natureId,
                        isRight,
                        !isRight
                          ? {
                              sentence: seg.qcm.phrase || seg.qcm.question,
                              target: seg.qcm.nature,
                              chosen: chosenLabel,
                              correct: seg.qcm.options[seg.qcm.correctIndex],
                              natureId
                            }
                          : null
                      );
                    }}
                    onFollowUp={(msg) => sendMessage(msg)}
                  />
                </div>
              )
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-xs text-stone-400 px-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Réflexion...
          </div>
        )}
      </div>

      <div className="p-3 border-t border-[#E7E5E0] bg-[#FAF9F6]/70 space-y-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                liveContext.exercise
                  ? 'Aide-moi sur l\'exercice affiché sans me donner tout de suite la réponse.'
                  : 'Par quoi me conseilles-tu de commencer dans ce chapitre ?'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            {liveContext.exercise ? 'Aide sur cet exo' : 'Conseil révision'}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => sendMessage('Quelles sont mes lacunes actuelles d\'après mes erreurs ?')}
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Mes lacunes
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                topic === 'natures'
                  ? 'Crée-moi un QCM sur mesure sur les arts plastiques (mes lacunes ou un piège classique).'
                  : topic === 'musique' ? 'Crée-moi un QCM sur mesure sur la musique (mes lacunes ou un piège classique).' : 'Crée-moi un QCM sur mesure sur l\'histoire des arts (mes lacunes ou un piège classique).'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Crée-moi un QCM
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={isBlocked ? `Conversation bloquée, encore ${blockSecondsLeft} s...` : "Pose une question ou demande un exercice..."} disabled={isBlocked}
            className="flex-1 bg-white border border-[#E7E5E0] rounded-2xl px-3.5 py-2 text-xs text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-400"
          />
          <button
            type="submit"
            disabled={loading || isBlocked || !input.trim()}
            className="p-2.5 sm:p-2 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white transition"
            aria-label="Envoyer"
          >
            <Send className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}





// ============================================================================
// 13. GESTION CLÉ API + PARTAGE DOUBLE TECHNO (WEBRTC P2P + RELAIS HTTPS E2EE)
// ============================================================================

function ApiKeyP2PModal({ apiKey, onSaveKey, onClose }) {
  const [mode, setMode] = useState('manual'); // 'manual' | 'receive' | 'share'

  // --- État Partage (Host) ---
  const [shareCode, setShareCode] = useState('');
  const [hostStatus, setHostStatus] = useState('idle'); // 'idle' | 'starting' | 'waiting' | 'error'
  const [hostError, setHostError] = useState('');
  const [copied, setCopied] = useState(false);
  const [pendingReq, setPendingReq] = useState(null); // { reqId, deviceName, conn?, via }
  const [sentCount, setSentCount] = useState(0);
  const hostPeerRef = useRef(null);
  const hostEsRef = useRef(null);
  const hostRelayRef = useRef(null); // { topic, cryptoKey, senderId }
  const seenReqIdsRef = useRef(new Set());

  // --- État Réception (Client) ---
  const [codeInput, setCodeInput] = useState('');
  const [clientStatus, setClientStatus] = useState('idle'); // 'idle' | 'connecting' | 'waiting_approval' | 'success' | 'error'
  const [clientMessage, setClientMessage] = useState('');
  const clientPeerRef = useRef(null);
  const clientEsRef = useRef(null);
  const clientTimeoutRef = useRef(null);
  const clientDoneRef = useRef(false);

  // --- État Manuel ---
  const [manualKey, setManualKey] = useState(apiKey || '');
  const [manualSaved, setManualSaved] = useState(false);

  const cleanupHost = useCallback(() => {
    if (hostPeerRef.current) {
      try {
        hostPeerRef.current.destroy();
      } catch {
        // ignore
      }
      hostPeerRef.current = null;
    }
    if (hostEsRef.current) {
      try {
        hostEsRef.current.close();
      } catch {
        // ignore
      }
      hostEsRef.current = null;
    }
    hostRelayRef.current = null;
    seenReqIdsRef.current.clear();
    setPendingReq(null);
    setHostStatus('idle');
    setShareCode('');
  }, []);

  const cleanupClient = useCallback(() => {
    if (clientTimeoutRef.current) {
      clearTimeout(clientTimeoutRef.current);
      clientTimeoutRef.current = null;
    }
    if (clientPeerRef.current) {
      try {
        clientPeerRef.current.destroy();
      } catch {
        // ignore
      }
      clientPeerRef.current = null;
    }
    if (clientEsRef.current) {
      try {
        clientEsRef.current.close();
      } catch {
        // ignore
      }
      clientEsRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cleanupHost();
      cleanupClient();
    };
  }, [cleanupHost, cleanupClient]);

  const switchMode = (nextMode) => {
    if (nextMode !== 'share') cleanupHost();
    if (nextMode !== 'receive') {
      cleanupClient();
      setClientStatus('idle');
      setClientMessage('');
    }
    setMode(nextMode);
  };

  // --- Démarrer le partage (Double techno : WebRTC + Relais HTTPS/SSE E2EE) ---
  const startSharing = async () => {
    if (!apiKey) {
      setHostError('Ajoute d\'abord ta clé API dans l\'onglet « Ma clé ».');
      setHostStatus('error');
      return;
    }
    cleanupHost();
    setHostError('');
    setHostStatus('starting');

    try {
      const code = generateP2PCode(5);
      const senderId = `host_${Math.random().toString(36).slice(2, 10)}`;
      const { topic, cryptoKey } = await deriveRelayContext(code);
      hostRelayRef.current = { topic, cryptoKey, senderId };

      const handleIncomingRequest = (reqId, deviceName, conn = null) => {
        const key = reqId || `${deviceName}_${Date.now()}`;
        if (seenReqIdsRef.current.has(key)) {
          // Si on reçoit la même demande sur le 2e canal, on attache juste la connexion WebRTC si dispo
          if (conn) {
            setPendingReq((curr) => (curr && curr.reqId === key ? { ...curr, conn } : curr));
          }
          return;
        }
        seenReqIdsRef.current.add(key);
        setPendingReq({
          reqId: key,
          deviceName: typeof deviceName === 'string' ? deviceName : 'Un appareil',
          conn
        });
      };

      // Techno 1 : Relais HTTPS/SSE chiffré de bout en bout (fonctionne sur tous les mobiles 4G/5G/iOS/Android)
      const es = new EventSource(`https://ntfy.sh/${topic}/sse`);
      hostEsRef.current = es;

      es.addEventListener('message', async (ev) => {
        try {
          const parsed = JSON.parse(ev.data);
          if (!parsed?.message) return;
          const payload = await decryptRelayMessage(cryptoKey, parsed.message);
          if (!payload || payload.senderId === senderId) return;
          if (payload.type === 'REQUEST_KEY') {
            handleIncomingRequest(payload.reqId, payload.deviceName, null);
          }
        } catch {
          // ignore
        }
      });

      // Dès que le canal HTTPS est prêt, on affiche immédiatement le code (pas besoin d'attendre WebRTC)
      setShareCode(code);
      setHostStatus('waiting');

      // Techno 2 : WebRTC P2P direct (en parallèle, silencieux si bloqué par un réseau mobile/pare-feu)
      loadPeerJS()
        .then((Peer) => {
          if (!hostRelayRef.current || hostRelayRef.current.senderId !== senderId) return;
          const peer = new Peer(`${P2P_PREFIX}${code}`, PEER_CONFIG);
          hostPeerRef.current = peer;
          peer.on('connection', (conn) => {
            conn.on('data', (data) => {
              if (data && data.type === 'REQUEST_KEY') {
                handleIncomingRequest(data.reqId, data.deviceName, conn);
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE reste actif
          });
        })
        .catch(() => {
          // Silencieux : le relais HTTPS E2EE reste actif
        });
    } catch (err) {
      setHostError(err?.message || 'Impossible d\'ouvrir le partage.');
      setHostStatus('error');
    }
  };

  const handleApproveRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);
    let sent = false;

    // Envoi via WebRTC si connecté
    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'API_KEY', reqId: req.reqId, apiKey });
        sent = true;
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 1200);
      } catch {
        // fallback sur relais
      }
    }

    // Envoi via Relais HTTPS E2EE (garantit la réception sur mobile)
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'API_KEY',
          reqId: req.reqId,
          senderId,
          apiKey
        });
        sent = true;
      } catch {
        // ignore si WebRTC a déjà envoyé
      }
    }

    if (sent) {
      setSentCount((c) => c + 1);
    } else {
      setHostError('Échec de l\'envoi. Demande à l\'autre appareil de réessayer.');
    }
  };

  const handleRejectRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);

    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'REJECTED', reqId: req.reqId });
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 400);
      } catch {
        // ignore
      }
    }
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'REJECTED',
          reqId: req.reqId,
          senderId
        });
      } catch {
        // ignore
      }
    }
  };

  const handleCopyCode = async () => {
    if (!shareCode) return;
    try {
      await navigator.clipboard.writeText(shareCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  // --- Demander la clé via code (Double techno : Relais HTTPS/SSE E2EE + WebRTC P2P) ---
  const requestKeyByCode = async (e) => {
    if (e) e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (cleaned.length < 4 || cleaned.length > 5) {
      setClientStatus('error');
      setClientMessage('Entre le code de 4 ou 5 caractères affiché sur l\'autre écran.');
      return;
    }

    cleanupClient();
    clientDoneRef.current = false;
    setClientStatus('connecting');
    setClientMessage('Envoi de la demande...');

    const reqId = `req_${Math.random().toString(36).slice(2, 10)}`;
    const senderId = `client_${Math.random().toString(36).slice(2, 10)}`;
    const deviceName = detectDeviceLabel();

    const finishSuccess = (receivedKey) => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      onSaveKey(receivedKey.trim());
      setManualKey(receivedKey.trim());
      cleanupClient();
      setClientStatus('success');
      setClientMessage('Clé API reçue et enregistrée sur cet appareil.');
    };

    const finishRejected = () => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('La demande a été refusée par l\'autre appareil.');
    };

    clientTimeoutRef.current = setTimeout(() => {
      if (clientDoneRef.current) return;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('Aucune réponse : vérifie que le code est exact et que l\'autre écran est ouvert sur « Partager ».');
    }, 30000);

    try {
      const { topic, cryptoKey } = await deriveRelayContext(cleaned);

      // Techno 1 : Relais HTTPS/SSE E2EE (écoute d'abord, puis POST de la demande)
      const es = new EventSource(`https://ntfy.sh/${topic}/sse`);
      clientEsRef.current = es;

      es.addEventListener('message', async (ev) => {
        try {
          const parsed = JSON.parse(ev.data);
          if (!parsed?.message) return;
          const payload = await decryptRelayMessage(cryptoKey, parsed.message);
          if (!payload || payload.senderId === senderId) return;
          if (payload.reqId && payload.reqId !== reqId) return;
          if (payload.type === 'API_KEY' && typeof payload.apiKey === 'string' && payload.apiKey.trim()) {
            finishSuccess(payload.apiKey);
          } else if (payload.type === 'REJECTED') {
            finishRejected();
          }
        } catch {
          // ignore
        }
      });

      // Envoie la demande chiffrée sur le relais HTTPS
      await sendRelayMessage(topic, cryptoKey, {
        type: 'REQUEST_KEY',
        reqId,
        senderId,
        deviceName
      });

      if (!clientDoneRef.current) {
        setClientStatus('waiting_approval');
        setClientMessage('Demande envoyée — valide sur l\'autre écran pour recevoir la clé.');
      }

      // Techno 2 : WebRTC P2P en parallèle (silencieux si bloqué sur mobile)
      loadPeerJS()
        .then((Peer) => {
          if (clientDoneRef.current) return;
          const peer = new Peer(PEER_CONFIG);
          clientPeerRef.current = peer;
          peer.on('open', () => {
            if (clientDoneRef.current) return;
            const conn = peer.connect(`${P2P_PREFIX}${cleaned}`, { reliable: true });
            conn.on('open', () => {
              conn.send({ type: 'REQUEST_KEY', reqId, deviceName });
            });
            conn.on('data', (data) => {
              if (data && data.type === 'API_KEY' && typeof data.apiKey === 'string' && data.apiKey.trim()) {
                finishSuccess(data.apiKey);
              } else if (data && data.type === 'REJECTED') {
                finishRejected();
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE gère la transmission
          });
        })
        .catch(() => {
          // Silencieux
        });
    } catch {
      if (!clientDoneRef.current) {
        cleanupClient();
        setClientStatus('error');
        setClientMessage('Impossible d\'envoyer la demande. Vérifie ta connexion internet.');
      }
    }
  };

  const maskedKey = apiKey
    ? `${apiKey.slice(0, 6)}••••••••${apiKey.slice(-4)}`
    : '';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl border border-[#E7E5E0] shadow-xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E7E5E0] bg-[#FAF9F6] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Key className="w-4 h-4 text-stone-500" />
            <h2 className="font-bold text-sm sm:text-base text-[#1C1917]">Clé API</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Onglets */}
        <div className="px-4 pt-3 pb-1 bg-white">
          <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-stone-100 text-xs font-semibold">
            <button
              type="button"
              onClick={() => switchMode('manual')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'manual' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Key className="w-3.5 h-3.5" />
              Ma clé
            </button>
            <button
              type="button"
              onClick={() => switchMode('receive')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'receive' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              Recevoir
            </button>
            <button
              type="button"
              onClick={() => switchMode('share')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'share' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              Partager
            </button>
          </div>
        </div>

        {/* Contenu */}
        <div className="p-5 overflow-y-auto space-y-4">
          {/* ONGLET MA CLÉ (PAR DÉFAUT) */}
          {mode === 'manual' && (
            <div className="space-y-4">
              {apiKey && (
                <div className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-mono text-emerald-900 truncate">{maskedKey}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSaveKey('');
                      setManualKey('');
                    }}
                    className="p-1.5 rounded-xl text-rose-600 hover:bg-rose-100 transition shrink-0"
                    title="Supprimer la clé"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-stone-700">Clé API IA gratuite (Groq gsk_… ou Gemini AIza…)</label>
                <input
                  type="password"
                  value={manualKey}
                  onChange={(e) => {
                    setManualKey(e.target.value);
                    setManualSaved(false);
                  }}
                  placeholder="gsk_... ou AIzaSy..."
                  className="w-full px-3.5 py-3 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-sm font-mono text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-500"
                />
                <p className="text-[11px] text-stone-500 leading-relaxed">
                  Stockée uniquement dans ton navigateur (localStorage).
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onSaveKey(manualKey);
                  setManualSaved(true);
                  setTimeout(() => setManualSaved(false), 2000);
                }}
                disabled={!manualKey.trim()}
                className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition"
              >
                {manualSaved ? 'Clé enregistrée !' : 'Enregistrer'}
              </button>
            </div>
          )}

          {/* ONGLET RECEVOIR */}
          {mode === 'receive' && (
            <div className="space-y-4">
              <div className="text-xs text-stone-600 leading-relaxed">
                Entre le code à 5 caractères affiché sur un autre appareil connecté pour lui demander sa clé.
              </div>

              <form onSubmit={requestKeyByCode} className="space-y-3">
                <input
                  type="text"
                  inputMode="text"
                  autoCapitalize="characters"
                  autoCorrect="off"
                  spellCheck={false}
                  maxLength={5}
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                  placeholder="EX: K7M9P"
                  disabled={clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full text-center font-mono text-2xl sm:text-3xl font-bold tracking-[0.25em] py-3.5 px-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] placeholder:text-stone-300 focus:outline-none focus:border-indigo-500 uppercase"
                />

                <button
                  type="submit"
                  disabled={codeInput.trim().length < 4 || clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition active:scale-[0.98] inline-flex items-center justify-center gap-2"
                >
                  {clientStatus === 'connecting' || clientStatus === 'waiting_approval' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {clientStatus === 'connecting' ? 'Envoi...' : 'En attente de validation...'}
                    </>
                  ) : (
                    'Demander la clé'
                  )}
                </button>
              </form>

              {clientMessage && (
                <div
                  className={`p-3.5 rounded-2xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                    clientStatus === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : clientStatus === 'error'
                      ? 'bg-rose-50 border-rose-200 text-rose-900'
                      : 'bg-indigo-50 border-indigo-200 text-indigo-900'
                  }`}
                >
                  {clientStatus === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : clientStatus === 'error' ? (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  ) : (
                    <Loader2 className="w-4 h-4 text-indigo-600 animate-spin shrink-0 mt-0.5" />
                  )}
                  <span>{clientMessage}</span>
                </div>
              )}

              {clientStatus === 'success' && (
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                >
                  Fermer
                </button>
              )}
            </div>
          )}

          {/* ONGLET PARTAGER */}
          {mode === 'share' && (
            <div className="space-y-4">
              {!apiKey ? (
                <div className="p-4 rounded-2xl bg-stone-50 border border-[#E7E5E0] text-xs text-stone-600 space-y-2.5">
                  <p>Ajoute d'abord ta clé dans l'onglet <strong>Ma clé</strong> pour pouvoir la partager.</p>
                  <button
                    type="button"
                    onClick={() => switchMode('manual')}
                    className="px-3 py-1.5 rounded-xl bg-[#1C1917] text-white font-semibold text-xs"
                  >
                    Aller à Ma clé
                  </button>
                </div>
              ) : (
                <>
                  <div className="text-xs text-stone-600 leading-relaxed">
                    Affiche un code temporaire pour transmettre ta clé de manière chiffrée à un autre appareil (mobile ou PC).
                  </div>

                  {hostStatus === 'idle' || hostStatus === 'error' ? (
                    <button
                      type="button"
                      onClick={startSharing}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Générer un code
                    </button>
                  ) : hostStatus === 'starting' ? (
                    <div className="py-6 flex flex-col items-center gap-2 text-xs text-stone-500">
                      <Loader2 className="w-5 h-5 animate-spin text-stone-500" />
                      Préparation...
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-[#E7E5E0] text-center space-y-2.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                          Code à saisir sur l'autre appareil
                        </div>
                        <div className="font-mono text-3xl sm:text-4xl font-bold tracking-[0.28em] text-[#1C1917] select-all pl-2">
                          {shareCode}
                        </div>
                        <div className="flex items-center justify-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={handleCopyCode}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-xs font-medium text-stone-600 transition"
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                            {copied ? 'Copié' : 'Copier'}
                          </button>
                          <button
                            type="button"
                            onClick={cleanupHost}
                            className="px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-rose-200 text-xs font-medium text-stone-500 hover:text-rose-600 transition"
                          >
                            Arrêter
                          </button>
                        </div>
                      </div>

                      {pendingReq ? (
                        <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 space-y-3">
                          <div className="flex items-start gap-2.5">
                            <Smartphone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                            <div className="text-xs text-indigo-950">
                              <div className="font-bold">Demande reçue</div>
                              <p className="mt-0.5">
                                <strong>{pendingReq.deviceName}</strong> demande ta clé API.
                              </p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={handleRejectRequest}
                              className="py-2.5 rounded-xl bg-white border border-stone-200 text-stone-700 font-semibold text-xs hover:bg-stone-50 transition"
                            >
                              Refuser
                            </button>
                            <button
                              type="button"
                              onClick={handleApproveRequest}
                              className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition"
                            >
                              Accepter et envoyer
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-2 text-xs text-stone-500 py-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          En attente d'une demande...
                        </div>
                      )}

                      {sentCount > 0 && (
                        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          Clé transmise ({sentCount} appareil{sentCount > 1 ? 's' : ''}).
                        </div>
                      )}
                    </div>
                  )}

                  {hostError && (
                    <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
                      {hostError}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const softwareImg = '/images/project_software_engineering_1797469660769.jpg';
const cyberImg = '/images/project_cybersecurity_system_1797469658381.jpg';
const aiImg = '/images/project_ai_automation_1797469658501.jpg';
const marketingImg = '/images/project_digital_marketing_1797469658660.jpg';
import type {
  ExpertiseArea,
  ProfileConfig,
  ProjectItem,
  TechCategory,
  TimelineEntry,
  ValuePillar,
} from '../types/portfolio';

export const PROFILE_CONFIG: ProfileConfig = {
  fullName: 'Lando Loic',
  // Set your real photograph URL or imported local asset here when ready:
  portraitImageUrl: '',
  availability: {
    en: 'Open to software engineering, security & digital growth collaborations',
    fr: 'Disponible pour collaborations en génie logiciel, sécurité & marketing digital',
    de: 'Offen für Kooperationen in Software Engineering, Sicherheit & Digital Growth',
  },
  email: 'contact@landoloic.dev',
  linkedinUrl: 'https://www.linkedin.com/in/lando-loic-placeholder',
  githubUrl: 'https://github.com/Louis2109',
  whatsappLabel: '+237 6XX XXX XXX',
  whatsappUrl: 'https://wa.me/237600000000',
  location: {
    en: 'Cameroon · Available Internationally',
    fr: 'Cameroun · Disponible à l’international',
    de: 'Kamerun · International verfügbar',
  },
};

export const EXPERTISE_AREAS: ExpertiseArea[] = [
  {
    id: 'software',
    index: '01',
    title: {
      en: 'Software Engineering',
      fr: 'Génie Logiciel',
      de: 'Software Engineering',
    },
    description: {
      en: 'Designing and developing functional, maintainable and scalable digital products.',
      fr: 'Concevoir et développer des produits numériques fonctionnels, maintenables et évolutifs.',
      de: 'Entwurf und Entwicklung funktionaler, wartbarer und skalierbarer digitaler Produkte.',
    },
    skills: [
      {
        en: 'Frontend Development',
        fr: 'Développement Frontend',
        de: 'Frontend-Entwicklung',
      },
      {
        en: 'Backend Development',
        fr: 'Développement Backend',
        de: 'Backend-Entwicklung',
      },
      {
        en: 'Web Application Development',
        fr: 'Développement d’applications web',
        de: 'Webanwendungsentwicklung',
      },
      {
        en: 'API Integration',
        fr: 'Intégration d’API',
        de: 'API-Integration',
      },
      {
        en: 'Database Management',
        fr: 'Gestion de bases de données',
        de: 'Datenbankmanagement',
      },
      {
        en: 'Software Architecture',
        fr: 'Architecture logicielle',
        de: 'Softwarearchitektur',
      },
      {
        en: 'AI Integration',
        fr: 'Intégration d’IA',
        de: 'KI-Integration',
      },
      {
        en: 'Automation',
        fr: 'Automatisation',
        de: 'Automatisierung',
      },
    ],
  },
  {
    id: 'marketing',
    index: '02',
    title: {
      en: 'Digital Marketing',
      fr: 'Marketing Digital',
      de: 'Digital Marketing',
    },
    description: {
      en: 'Using digital channels, data and technology to improve visibility, acquire customers and support business growth.',
      fr: 'Utiliser les canaux numériques, la donnée et la technologie pour accroître la visibilité, acquérir des clients et soutenir la croissance.',
      de: 'Einsatz digitaler Kanäle, Daten und Technologien zur Steigerung von Sichtbarkeit, Kundengewinnung und Geschäftswachstum.',
    },
    skills: [
      {
        en: 'Digital Marketing Strategy',
        fr: 'Stratégie de marketing digital',
        de: 'Digitale Marketingstrategie',
      },
      {
        en: 'Social Media Marketing',
        fr: 'Marketing des réseaux sociaux',
        de: 'Social-Media-Marketing',
      },
      {
        en: 'Content Strategy',
        fr: 'Stratégie de contenu',
        de: 'Content-Strategie',
      },
      {
        en: 'SEO Fundamentals',
        fr: 'Fondamentaux SEO',
        de: 'SEO-Grundlagen',
      },
      {
        en: 'Customer Acquisition',
        fr: 'Acquisition client',
        de: 'Kundenakquise',
      },
      {
        en: 'Paid Advertising',
        fr: 'Publicité payante',
        de: 'Bezahlte Werbung',
      },
      {
        en: 'Marketing Analytics',
        fr: 'Analyse marketing',
        de: 'Marketing-Analyse',
      },
      {
        en: 'Conversion Optimization',
        fr: 'Optimisation de la conversion',
        de: 'Conversion-Optimierung',
      },
    ],
  },
  {
    id: 'cybersecurity',
    index: '03',
    title: {
      en: 'Cybersecurity',
      fr: 'Cybersécurité',
      de: 'Cybersicherheit',
    },
    description: {
      en: 'Understanding, assessing and improving the security of digital systems and infrastructure.',
      fr: 'Comprendre, évaluer et renforcer la sécurité des systèmes numériques et des infrastructures.',
      de: 'Verstehen, Bewerten und Verbessern der Sicherheit digitaler Systeme und Infrastrukturen.',
    },
    skills: [
      {
        en: 'Information Security',
        fr: 'Sécurité de l’information',
        de: 'Informationssicherheit',
      },
      {
        en: 'Network Security',
        fr: 'Sécurité réseau',
        de: 'Netzwerksicherheit',
      },
      {
        en: 'Vulnerability Assessment',
        fr: 'Évaluation des vulnérabilités',
        de: 'Schwachstellenanalyse',
      },
      {
        en: 'Security Fundamentals',
        fr: 'Fondamentaux de la sécurité',
        de: 'Sicherheitsgrundlagen',
      },
      {
        en: 'Linux',
        fr: 'Linux',
        de: 'Linux',
      },
      {
        en: 'Security Monitoring',
        fr: 'Surveillance de sécurité',
        de: 'Sicherheitsmonitoring',
      },
      {
        en: 'Risk Assessment',
        fr: 'Analyse des risques',
        de: 'Risikobewertung',
      },
      {
        en: 'Secure Software Development',
        fr: 'Développement logiciel sécurisé',
        de: 'Sichere Softwareentwicklung',
      },
    ],
  },
];

export const TECH_STACK_CATEGORIES: TechCategory[] = [
  {
    id: 'languages',
    title: {
      en: 'Programming Languages',
      fr: 'Langages de programmation',
      de: 'Programmiersprachen',
    },
    items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL', 'Bash'],
  },
  {
    id: 'frontend',
    title: {
      en: 'Frontend',
      fr: 'Frontend',
      de: 'Frontend',
    },
    items: ['React', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    title: {
      en: 'Backend',
      fr: 'Backend',
      de: 'Backend',
    },
    items: ['Node.js', 'Express', 'REST APIs', 'FastAPI'],
  },
  {
    id: 'databases',
    title: {
      en: 'Databases',
      fr: 'Bases de données',
      de: 'Datenbanken',
    },
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'],
  },
  {
    id: 'cloud',
    title: {
      en: 'Cloud & DevOps',
      fr: 'Cloud & DevOps',
      de: 'Cloud & DevOps',
    },
    items: ['Git', 'GitHub', 'Docker', 'Linux', 'CI/CD'],
  },
  {
    id: 'security',
    title: {
      en: 'Cybersecurity Tools',
      fr: 'Outils de cybersécurité',
      de: 'Cybersicherheits-Tools',
    },
    items: ['Wireshark', 'Nmap', 'Burp Suite', 'OWASP ZAP', 'Kali Linux'],
  },
  {
    id: 'ai',
    title: {
      en: 'AI & Automation',
      fr: 'IA & Automatisation',
      de: 'KI & Automatisierung',
    },
    items: [
      'Gemini API',
      'OpenAI API',
      'Prompt Engineering',
      'Python Scripting',
      'Workflow Automation',
    ],
  },
  {
    id: 'marketing',
    title: {
      en: 'Marketing Platforms',
      fr: 'Plateformes marketing',
      de: 'Marketing-Plattformen',
    },
    items: [
      'Google Analytics',
      'Google Search Console',
      'Google Ads',
      'Meta Ads Manager',
      'Email Automation',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'demo-web-platform',
    title: {
      en: 'Modular Service & Client Portal',
      fr: 'Portail modulaire services & clients',
      de: 'Modulares Service- & Kundenportal',
    },
    shortDescription: {
      en: 'Demonstration web application architecture featuring typed REST endpoints, structured authentication patterns, and responsive operational views.',
      fr: 'Architecture d’application web de démonstration intégrant API REST typées, gestion structurée des accès et interface opérationnelle responsive.',
      de: 'Demonstrations-Webanwendungsarchitektur mit typisierten REST-Endpunkten, strukturierter Zugriffskontrolle und responsiver Oberfläche.',
    },
    fullDescription: {
      en: 'This demonstration entry illustrates a clean full-stack web architecture designed for maintainability, role-based access structure, and predictable API integration. Replace this sample with one of your deployed software engineering projects.',
      fr: 'Cette entrée de démonstration illustre une architecture web full-stack conçue pour la maintenabilité, la gestion des rôles et l’intégration d’API fiables. Remplacez cet exemple par l’un de vos projets logiciels réels.',
      de: 'Dieser Demonstrationseintrag zeigt eine wartbare Full-Stack-Webarchitektur mit klarer Rollenstruktur und sauberer API-Integration. Ersetzen Sie dieses Beispiel durch eines Ihrer eigenen Softwareprojekte.',
    },
    category: 'software',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    imageUrl: softwareImg,
    imageAlt: {
      en: 'Minimalist dark software architecture interface demonstration',
      fr: 'Démonstration d’interface d’architecture logicielle sombre minimaliste',
      de: 'Minimalistische dunkle Softwarearchitektur-Oberfläche',
    },
    isDemo: true,
    githubUrl: 'https://github.com/Louis2109',
    highlights: [
      {
        en: 'Component-driven frontend with strict TypeScript data contracts',
        fr: 'Frontend modulaire basé sur des contrats de données TypeScript stricts',
        de: 'Komponentenbasiertes Frontend mit strikten TypeScript-Datenmodellen',
      },
      {
        en: 'Input validation and modular backend service layering',
        fr: 'Validation des entrées et séparation claire des couches serveur',
        de: 'Eingabevalidierung und klar getrennte Backend-Schichten',
      },
      {
        en: 'Accessible responsive layout tested across desktop and mobile',
        fr: 'Mise en page accessible et responsive sur ordinateur et mobile',
        de: 'Barrierefreies responsives Layout für Desktop und Mobilgeräte',
      },
    ],
  },
  {
    id: 'demo-security-toolkit',
    title: {
      en: 'Security Audit & Risk Checklist Workspace',
      fr: 'Espace d’audit sécurité & analyse de risques',
      de: 'Workspace für Sicherheitsaudits & Risikoanalyse',
    },
    shortDescription: {
      en: 'Demonstration cybersecurity assessment blueprint focused on web surface hardening, Linux baseline checks, and structured risk documentation.',
      fr: 'Modèle de démonstration dédié à l’évaluation de surface web, aux vérifications Linux de base et à la documentation structurée des risques.',
      de: 'Demonstrationskonzept für Web-Sicherheitsprüfungen, Linux-Basischecks und strukturierte Risikodokumentation.',
    },
    fullDescription: {
      en: 'A demonstration framework representing vulnerability assessment workflows, network perimeter review checklists, and secure development verification steps. Ready to be swapped for an authentic security write-up or tool.',
      fr: 'Un cadre de démonstration illustrant le suivi des vulnérabilités, la revue de périmètre réseau et les points de contrôle de développement sécurisé. Prêt à être remplacé par une étude ou un outil réel.',
      de: 'Ein Demonstrations-Framework für Schwachstellenbewertungen, Netzwerk-Reviews und Prüfschritte für sichere Softwareentwicklung. Bereit zum Austausch durch eigene Sicherheitsprojekte.',
    },
    category: 'cybersecurity',
    technologies: ['Python', 'Linux', 'Nmap', 'OWASP Checklist', 'Bash'],
    imageUrl: cyberImg,
    imageAlt: {
      en: 'Isometric dark network security perimeter visualization',
      fr: 'Visualisation isométrique sombre d’un périmètre de sécurité réseau',
      de: 'Isometrische dunkle Visualisierung eines Netzwerksicherheitsperimeters',
    },
    isDemo: true,
    githubUrl: 'https://github.com/Louis2109',
    highlights: [
      {
        en: 'Structured vulnerability triage organized by severity and exposure',
        fr: 'Qualification des vulnérabilités selon la criticité et l’exposition',
        de: 'Strukturierte Schwachstellenbewertung nach Kritikalität und Exposition',
      },
      {
        en: 'HTTP security header and TLS posture inspection checklist',
        fr: 'Liste de contrôle des en-têtes HTTP de sécurité et de la configuration TLS',
        de: 'Prüfliste für HTTP-Sicherheitsheader und TLS-Konfiguration',
      },
      {
        en: 'Clear remediation guidance aligned with secure SDLC practices',
        fr: 'Recommandations de remédiation alignées sur un cycle de développement sécurisé',
        de: 'Klare Handlungsempfehlungen für sichere Entwicklungsprozesse',
      },
    ],
  },
  {
    id: 'demo-ai-automation',
    title: {
      en: 'AI-Assisted Lead & Content Workflow',
      fr: 'Workflow d’automatisation IA & qualification',
      de: 'KI-gestützter Workflow für Inhalte & Qualifizierung',
    },
    shortDescription: {
      en: 'Demonstration automation pipeline connecting API webhooks, structured AI summarization, and repeatable team notifications.',
      fr: 'Pipeline d’automatisation de démonstration reliant webhooks API, synthèse IA structurée et notifications d’équipe.',
      de: 'Demonstrations-Automatisierungspipeline zur Verknüpfung von Webhooks, strukturierter KI-Zusammenfassung und Benachrichtigungen.',
    },
    fullDescription: {
      en: 'This demonstration concept highlights how AI APIs and lightweight backend scripting can eliminate repetitive triage tasks and accelerate operational workflows. Replace with your own automation build.',
      fr: 'Ce concept de démonstration montre comment les API d’IA et des scripts ciblés réduisent les tâches répétitives et accélèrent les opérations. À remplacer par vos propres réalisations.',
      de: 'Dieses Demonstrationskonzept zeigt, wie KI-APIs und gezielte Automatisierung wiederkehrende Aufgaben reduzieren und Arbeitsabläufe beschleunigen.',
    },
    category: 'ai',
    technologies: ['Python', 'TypeScript', 'Gemini API', 'REST APIs', 'Webhooks'],
    imageUrl: aiImg,
    imageAlt: {
      en: 'Minimalist black and red AI workflow architecture visual',
      fr: 'Visuel minimaliste noir et rouge d’architecture de workflow IA',
      de: 'Minimalistische schwarz-rote Visualisierung einer KI-Workflow-Architektur',
    },
    isDemo: true,
    githubUrl: 'https://github.com/Louis2109',
    highlights: [
      {
        en: 'Schema-validated structured outputs to ensure reliable downstream processing',
        fr: 'Sorties structurées et validées par schéma pour un traitement fiable',
        de: 'Schema-validierte strukturierte Ausgaben für verlässliche Weiterverarbeitung',
      },
      {
        en: 'Human-in-the-loop review step before external publishing',
        fr: 'Étape de validation humaine avant toute diffusion externe',
        de: 'Menschlicher Prüfschritt vor externer Veröffentlichung',
      },
      {
        en: 'Designed with API key isolation and rate-limit safeguards',
        fr: 'Conception avec isolation des clés API et gestion des quotas',
        de: 'Konzipiert mit API-Key-Isolierung und Ratenbegrenzung',
      },
    ],
  },
  {
    id: 'demo-digital-marketing',
    title: {
      en: 'Acquisition Funnel & SEO Blueprint',
      fr: 'Architecture de tunnel d’acquisition & SEO',
      de: 'Akquise-Funnel & SEO-Wachstumskonzept',
    },
    shortDescription: {
      en: 'Demonstration digital marketing framework combining technical SEO audits, conversion-focused landing architecture, and analytics tracking.',
      fr: 'Modèle de démonstration combinant audit SEO technique, structure de page orientée conversion et suivi analytique.',
      de: 'Demonstrationskonzept aus technischem SEO-Audit, conversion-orientierter Seitenstruktur und Analytics-Tracking.',
    },
    fullDescription: {
      en: 'Demonstrates how engineering precision supports digital marketing: clean page speed, structured metadata, clear funnel messaging, and measurable event tracking. Replace with your own campaign or growth case study.',
      fr: 'Illustre comment la rigueur technique soutient le marketing digital : performance web, métadonnées structurées, clarté du message et suivi des événements de conversion.',
      de: 'Zeigt, wie technische Präzision digitales Marketing unterstützt: schnelle Ladezeiten, saubere Metadaten, klare Nutzerführung und präzises Event-Tracking.',
    },
    category: 'marketing',
    technologies: [
      'Google Analytics',
      'Search Console',
      'Technical SEO',
      'Landing Optimization',
      'Meta Ads',
    ],
    imageUrl: marketingImg,
    imageAlt: {
      en: 'Minimalist red and white stepped analytics trajectory on black surface',
      fr: 'Trajectoire analytique minimaliste rouge et blanche sur fond noir',
      de: 'Minimalistische rot-weiße Wachstumsgrafik auf schwarzem Hintergrund',
    },
    isDemo: true,
    highlights: [
      {
        en: 'Technical SEO hygiene: semantic headings, metadata, and crawlable structure',
        fr: 'Hygiène SEO technique : balisage sémantique, métadonnées et indexabilité',
        de: 'Technisches SEO: semantische Überschriften, Metadaten und saubere Struktur',
      },
      {
        en: 'Conversion tracking plan covering key lead and engagement events',
        fr: 'Plan de marquage couvrant les événements clés de conversion',
        de: 'Tracking-Konzept für zentrale Lead- und Interaktionsereignisse',
      },
      {
        en: 'Aligned messaging across organic content and paid acquisition channels',
        fr: 'Cohérence éditoriale entre acquisition organique et campagnes payantes',
        de: 'Abgestimmte Botschaften über organische und bezahlte Kanäle hinweg',
      },
    ],
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'edu-masters-security',
    type: 'education',
    title: {
      en: "Master's-level Studies in Computer Security",
      fr: 'Études de niveau Master en Sécurité Informatique',
      de: 'Masterstudium in Computersicherheit',
    },
    organization: {
      en: 'University of Yaoundé I',
      fr: 'Université de Yaoundé I',
      de: 'Universität Yaoundé I',
    },
    periodOrYear: {
      en: 'Graduate Studies',
      fr: 'Cycle Master',
      de: 'Masterstudium',
    },
    description: {
      en: 'Advanced academic focus on computer security, network defense principles, information assurance, and risk management.',
      fr: 'Approfondissement académique en sécurité informatique, défense des réseaux, sécurité de l’information et gestion des risques.',
      de: 'Vertiefte akademische Schwerpunkte in Computersicherheit, Netzwerkschutz, Informationssicherheit und Risikomanagement.',
    },
  },
  {
    id: 'edu-bachelor-cs',
    type: 'education',
    title: {
      en: "Bachelor's Degree in Computer Science",
      fr: 'Licence en Informatique',
      de: 'Bachelor-Abschluss in Informatik',
    },
    organization: {
      en: 'University of Dschang',
      fr: 'Université de Dschang',
      de: 'Universität Dschang',
    },
    periodOrYear: {
      en: 'Undergraduate Degree',
      fr: 'Cycle Licence',
      de: 'Bachelor-Studium',
    },
    description: {
      en: 'Core computer science foundation covering algorithms, software engineering, databases, operating systems, and computer networks.',
      fr: 'Formation fondamentale en informatique : algorithmique, génie logiciel, bases de données, systèmes d’exploitation et réseaux.',
      de: 'Informatik-Grundlagen in Algorithmen, Softwaretechnik, Datenbanken, Betriebssystemen und Rechnernetzen.',
    },
  },
  {
    id: 'cert-google-ai',
    type: 'certification',
    title: {
      en: 'Google AI Professional Certificate',
      fr: 'Google AI Professional Certificate',
      de: 'Google AI Professional Certificate',
    },
    organization: {
      en: 'Coursera',
      fr: 'Coursera',
      de: 'Coursera',
    },
    periodOrYear: {
      en: '2026',
      fr: '2026',
      de: '2026',
    },
    description: {
      en: 'Practical application of artificial intelligence workflows, prompt engineering, and AI-assisted productivity across technical and business tasks.',
      fr: 'Application pratique des workflows d’intelligence artificielle, du prompt engineering et de l’automatisation assistée par l’IA.',
      de: 'Praxisnahe Anwendung von KI-Workflows, Prompt Engineering und KI-gestützter Produktivität in Technik und Business.',
    },
  },
  {
    id: 'cert-hackerrank-swe',
    type: 'certification',
    title: {
      en: 'HackerRank Software Engineer Certification',
      fr: 'Certification HackerRank Software Engineer',
      de: 'HackerRank Software Engineer Zertifizierung',
    },
    organization: {
      en: 'HackerRank',
      fr: 'HackerRank',
      de: 'HackerRank',
    },
    periodOrYear: {
      en: '2025',
      fr: '2025',
      de: '2025',
    },
    description: {
      en: 'Verified problem-solving assessment across data structures, algorithms, REST APIs, and SQL.',
      fr: 'Évaluation pratique en résolution de problèmes, structures de données, algorithmes, API REST et SQL.',
      de: 'Verifizierte Leistungsprüfung in Problemlösung, Datenstrukturen, Algorithmen, REST-APIs und SQL.',
    },
  },
  {
    id: 'cert-graphic-design',
    type: 'certification',
    title: {
      en: 'Graphic Design Certificate',
      fr: 'Certificat en Design Graphique',
      de: 'Zertifikat für Grafikdesign',
    },
    organization: {
      en: 'Coursera',
      fr: 'Coursera',
      de: 'Coursera',
    },
    periodOrYear: {
      en: 'Verified Certificate',
      fr: 'Certificat vérifié',
      de: 'Verifiziertes Zertifikat',
    },
    description: {
      en: 'Visual hierarchy, typography, brand identity, and composition principles applied to digital products and marketing assets.',
      fr: 'Hiérarchie visuelle, typographie, identité de marque et principes de composition appliqués aux produits numériques et supports marketing.',
      de: 'Visuelle Hierarchie, Typografie, Markenidentität und Gestaltungsprinzipien für digitale Produkte und Marketingmaterialien.',
    },
  },
  {
    id: 'exp-placeholder',
    type: 'experience',
    title: {
      en: 'Software Engineering & Digital Marketing Projects (Editable Slot)',
      fr: 'Expériences en Génie Logiciel & Marketing Digital (À compléter)',
      de: 'Projekte in Software Engineering & Digital Marketing (Editierbar)',
    },
    organization: {
      en: 'Your Organization / Freelance Practice',
      fr: 'Votre organisation / Activité indépendante',
      de: 'Ihr Unternehmen / Freiberufliche Tätigkeit',
    },
    periodOrYear: {
      en: 'Editable Dates',
      fr: 'Période à préciser',
      de: 'Zeitraum editierbar',
    },
    description: {
      en: 'Add your verified roles, freelance engagements, internships, and concrete deliverables here in src/data/portfolio.ts.',
      fr: 'Ajoutez ici vos expériences vérifiées, missions freelance, stages et réalisations concrètes dans src/data/portfolio.ts.',
      de: 'Ergänzen Sie hier Ihre bestätigten Positionen, freiberuflichen Mandate, Praktika und Ergebnisse in src/data/portfolio.ts.',
    },
    isEditablePlaceholder: true,
  },
  {
    id: 'training-placeholder',
    type: 'training',
    title: {
      en: 'Continuous Technical & Security Labs (Editable Slot)',
      fr: 'Ateliers Techniques & Laboratoires Sécurité (À compléter)',
      de: 'Technische Weiterbildungen & Sicherheits-Labs (Editierbar)',
    },
    organization: {
      en: 'Self-Directed Labs & Workshops',
      fr: 'Laboratoires pratiques & ateliers',
      de: 'Praxis-Labs & Workshops',
    },
    periodOrYear: {
      en: 'Ongoing',
      fr: 'En continu',
      de: 'Fortlaufend',
    },
    description: {
      en: 'Space reserved for hands-on security labs, cloud workshops, and specialized digital marketing training.',
      fr: 'Espace réservé aux laboratoires pratiques de cybersécurité, ateliers cloud et formations spécialisées en marketing digital.',
      de: 'Platzhalter für praxisorientierte Sicherheits-Labs, Cloud-Workshops und spezialisierte Digital-Marketing-Trainings.',
    },
    isEditablePlaceholder: true,
  },
];

export const VALUE_PILLARS: ValuePillar[] = [
  {
    id: 'build',
    index: '01',
    title: {
      en: 'Turning Ideas into Functional Digital Products',
      fr: 'Transformer les idées en produits numériques fonctionnels',
      de: 'Ideen in funktionale digitale Produkte verwandeln',
    },
    description: {
      en: 'Translating concepts into structured interfaces, clean codebases, and usable web applications built for longevity.',
      fr: 'Concrétiser des concepts en interfaces structurées, bases de code propres et applications web durables.',
      de: 'Konzepte in strukturierte Oberflächen, sauberen Code und langfristig nutzbare Webanwendungen überführen.',
    },
  },
  {
    id: 'bridge',
    index: '02',
    title: {
      en: 'Understanding Both Technical and Business Requirements',
      fr: 'Comprendre les enjeux techniques et les objectifs business',
      de: 'Technische Anforderungen und Geschäftsziele verbinden',
    },
    description: {
      en: 'Aligning architecture and product decisions with real user needs, operational constraints, and commercial priorities.',
      fr: 'Aligner les choix techniques avec les besoins utilisateurs, les contraintes opérationnelles et les priorités commerciales.',
      de: 'Architektur- und Produktentscheidungen konsequent auf Nutzerbedürfnisse und wirtschaftliche Prioritäten ausrichten.',
    },
  },
  {
    id: 'security',
    index: '03',
    title: {
      en: 'Identifying Digital Risks and Security Considerations',
      fr: 'Identifier les risques numériques et enjeux de sécurité',
      de: 'Digitale Risiken und Sicherheitsaspekte früh erkennen',
    },
    description: {
      en: 'Evaluating data exposure, access controls, and system vulnerabilities early rather than treating security as an afterthought.',
      fr: 'Évaluer l’exposition des données, les contrôles d’accès et les vulnérabilités dès la conception.',
      de: 'Datenexposition, Zugriffskontrollen und Schwachstellen von Anfang an in die Entwicklung einbeziehen.',
    },
  },
  {
    id: 'ai',
    index: '04',
    title: {
      en: 'Using AI to Accelerate Workflows and Development',
      fr: 'Exploiter l’IA pour accélérer les workflows et le développement',
      de: 'KI gezielt zur Beschleunigung von Workflows und Entwicklung nutzen',
    },
    description: {
      en: 'Applying practical AI tooling and automation to speed up prototyping, research, content workflows, and testing.',
      fr: 'Mobiliser les outils d’IA et l’automatisation pour accélérer le prototypage, l’analyse et la production.',
      de: 'Praxisnahe KI-Werkzeuge und Automatisierung für schnelleres Prototyping, Analyse und Umsetzung einsetzen.',
    },
  },
  {
    id: 'growth',
    index: '05',
    title: {
      en: 'Connecting Technology with Customer Acquisition',
      fr: 'Relier la technologie à l’acquisition client et à la croissance',
      de: 'Technologie mit Kundengewinnung und Geschäftszielen verknüpfen',
    },
    description: {
      en: 'Combining technical execution with SEO, analytics, and digital marketing so products reach and convert their audience.',
      fr: 'Associer exécution technique, SEO, analytique et marketing digital pour permettre aux produits de toucher et convertir leur audience.',
      de: 'Technische Umsetzung mit SEO, Analytics und digitalem Marketing kombinieren, damit Produkte ihre Zielgruppe erreichen.',
    },
  },
];

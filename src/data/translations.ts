import type { Language } from '../types/portfolio';

export interface TranslationDictionary {
  nav: {
    home: string;
    about: string;
    expertise: string;
    projects: string;
    experience: string;
    contact: string;
    letsTalk: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    positioning: string[];
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    portraitTitle: string;
    portraitHint: string;
    portraitRoleLine: string;
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    bodyOne: string;
    bodyTwo: string;
    philosophyLabel: string;
    philosophyQuote: string;
    focusAreasLabel: string;
    focusAreas: string[];
  };
  expertise: {
    kicker: string;
    title: string;
    subtitle: string;
    coreCapabilities: string;
  };
  stack: {
    kicker: string;
    title: string;
    subtitle: string;
    editableNote: string;
  };
  projects: {
    kicker: string;
    title: string;
    subtitle: string;
    demoBanner: string;
    demoBadge: string;
    filters: {
      all: string;
      software: string;
      cybersecurity: string;
      ai: string;
      marketing: string;
    };
    viewProject: string;
    github: string;
    liveDemo: string;
    closeModal: string;
    overviewLabel: string;
    highlightsLabel: string;
    technologiesLabel: string;
    linksNotice: string;
  };
  timeline: {
    kicker: string;
    title: string;
    subtitle: string;
    tabs: {
      all: string;
      education: string;
      certification: string;
      experience: string;
      training: string;
    };
    typeLabels: {
      education: string;
      certification: string;
      experience: string;
      training: string;
    };
    editableBadge: string;
  };
  value: {
    kicker: string;
    title: string;
    subtitle: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    directChannelsTitle: string;
    editableNotice: string;
    emailLabel: string;
    linkedinLabel: string;
    githubLabel: string;
    whatsappLabel: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      submitting: string;
      validationName: string;
      validationEmail: string;
      validationSubject: string;
      validationMessage: string;
      integrationTitle: string;
      integrationBody: string;
      mailtoFallback: string;
      resetForm: string;
    };
  };
  footer: {
    positioning: string;
    navigationTitle: string;
    connectTitle: string;
    rightsReserved: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      expertise: 'Expertise',
      projects: 'Projects',
      experience: 'Experience',
      contact: 'Contact',
      letsTalk: "Let's Talk",
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Select language',
    },
    hero: {
      positioning: [
        'Software Engineer',
        'Digital Marketing Specialist',
        'Cybersecurity Engineer',
      ],
      headline: 'Building Digital Solutions. Securing Systems. Driving Growth.',
      subtitle:
        'I combine software engineering, cybersecurity, and digital marketing to build practical solutions and create meaningful digital impact.',
      primaryCta: 'Explore My Work',
      secondaryCta: "Let's Connect",
      portraitTitle: 'Lando Loic',
      portraitHint:
        'Replace portraitImageUrl in src/data/portfolio.ts with your photograph.',
      portraitRoleLine: 'Software Engineering · Digital Marketing · Cybersecurity',
    },
    about: {
      kicker: 'Profile',
      title: 'A Little About Me',
      lead: 'I am a technology professional passionate about building intelligent software solutions, securing digital environments, and developing digital strategies that create measurable business impact.',
      bodyOne:
        'My work sits at the intersection of technology, security, and business. I combine engineering principles, analytical thinking, and digital execution to transform ideas into practical solutions.',
      bodyTwo:
        'From designing maintainable web applications and evaluating system security to structuring digital acquisition strategies, I approach every challenge with technical rigor and clear commercial awareness.',
      philosophyLabel: 'Personal Philosophy',
      philosophyQuote:
        'I believe technology creates its greatest value when engineering excellence meets real-world problems.',
      focusAreasLabel: 'Core Disciplines',
      focusAreas: [
        'Software Development',
        'Cybersecurity',
        'Artificial Intelligence',
        'Digital Strategy',
        'Business-Oriented Problem Solving',
      ],
    },
    expertise: {
      kicker: 'Capabilities',
      title: 'Core Areas of Expertise',
      subtitle:
        'A multidisciplinary approach uniting product engineering, security foundations, and digital growth execution.',
      coreCapabilities: 'Key Capabilities',
    },
    stack: {
      kicker: 'Tools & Stack',
      title: 'Technology Stack',
      subtitle:
        'Technologies, frameworks, security utilities, and marketing platforms organized by discipline.',
      editableNote:
        'Curated technology list structured for straightforward updates as projects evolve.',
    },
    projects: {
      kicker: 'Portfolio',
      title: 'Selected Projects',
      subtitle:
        'Explore work across software engineering, cybersecurity, AI automation, and digital marketing.',
      demoBanner:
        'Demonstration samples below serve as structured placeholders ready to be replaced with your live case studies.',
      demoBadge: 'Demonstration Sample',
      filters: {
        all: 'All',
        software: 'Software Engineering',
        cybersecurity: 'Cybersecurity',
        ai: 'AI & Automation',
        marketing: 'Digital Marketing',
      },
      viewProject: 'View Project',
      github: 'GitHub',
      liveDemo: 'Live Demo',
      closeModal: 'Close project details',
      overviewLabel: 'Project Overview',
      highlightsLabel: 'Scope & Architecture',
      technologiesLabel: 'Technologies Used',
      linksNotice: 'Repository and live links can be updated in src/data/portfolio.ts.',
    },
    timeline: {
      kicker: 'Background',
      title: 'Experience & Education',
      subtitle:
        'Academic background in computer science and computer security, verified certifications, and editable career milestones.',
      tabs: {
        all: 'All',
        education: 'Education',
        certification: 'Certifications',
        experience: 'Experience',
        training: 'Training',
      },
      typeLabels: {
        education: 'Education',
        certification: 'Certification',
        experience: 'Experience',
        training: 'Training',
      },
      editableBadge: 'Editable Template Entry',
    },
    value: {
      kicker: 'Value Proposition',
      title: 'What I Bring',
      subtitle:
        'Bridging engineering execution, security awareness, and digital growth without unnecessary complexity.',
    },
    contact: {
      kicker: 'Contact',
      title: 'Have a Project in Mind?',
      subtitle:
        "Whether you're looking for a technology professional, exploring a collaboration, or building something ambitious, I'd be glad to connect.",
      directChannelsTitle: 'Direct Channels',
      editableNotice:
        'Contact handles below are editable placeholders configured in src/data/portfolio.ts.',
      emailLabel: 'Email',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      whatsappLabel: 'WhatsApp',
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'Your full name',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@company.com',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'Project inquiry, engineering role, or collaboration',
        messageLabel: 'Message',
        messagePlaceholder: 'Share context, objectives, or timeline...',
        submitButton: 'Validate & Prepare Message',
        submitting: 'Validating...',
        validationName: 'Please enter your full name (at least 2 characters).',
        validationEmail: 'Please enter a valid email address.',
        validationSubject: 'Please provide a subject (at least 3 characters).',
        validationMessage: 'Please enter a message of at least 10 characters.',
        integrationTitle: 'Form Validated — Backend Integration Required',
        integrationBody:
          'Your input passed validation, but no email delivery backend is connected in Version 1.0 yet. Connect a service (such as Formspree, Resend, or an API route) to enable direct sending, or open your email client below.',
        mailtoFallback: 'Open in Email Client',
        resetForm: 'Clear Form',
      },
    },
    footer: {
      positioning:
        'Software Engineer · Cybersecurity Engineer · Digital Marketing Specialist',
      navigationTitle: 'Navigation',
      connectTitle: 'Connect',
      rightsReserved: 'All rights reserved.',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À propos',
      expertise: 'Expertise',
      projects: 'Projets',
      experience: 'Parcours',
      contact: 'Contact',
      letsTalk: 'Discutons',
      openMenu: 'Ouvrir le menu de navigation',
      closeMenu: 'Fermer le menu de navigation',
      languageLabel: 'Choisir la langue',
    },
    hero: {
      positioning: [
        'Ingénieur Logiciel',
        'Ingénieur Cybersécurité',
        'Spécialiste Marketing Digital',
      ],
      headline:
        'Concevoir des solutions digitales. Sécuriser les systèmes. Accélérer la croissance.',
      subtitle:
        "J'allie génie logiciel, cybersécurité et marketing digital pour bâtir des solutions concrètes et générer un impact mesurable.",
      primaryCta: 'Découvrir mes projets',
      secondaryCta: 'Me contacter',
      portraitTitle: 'Emplacement Portrait',
      portraitHint:
        'Remplacez portraitImageUrl dans src/data/portfolio.ts par votre photo professionnelle.',
      portraitRoleLine: 'Génie Logiciel · Cybersécurité · Marketing Digital',
    },
    about: {
      kicker: 'Profil',
      title: 'À propos de moi',
      lead: "Je suis un professionnel des technologies passionné par la création de solutions logicielles intelligentes, la sécurisation des environnements numériques et le développement de stratégies digitales à fort impact.",
      bodyOne:
        "Mon travail se situe à la croisée de la technologie, de la sécurité et du business. J'associe rigueur d'ingénierie, esprit d'analyse et exécution digitale pour transformer des idées en solutions opérationnelles.",
      bodyTwo:
        "De la conception d'applications web maintenables à l'évaluation de la sécurité des systèmes et à la structuration de campagnes d'acquisition, j'aborde chaque projet avec méthode et sens des objectifs.",
      philosophyLabel: 'Philosophie personnelle',
      philosophyQuote:
        'Je crois que la technologie crée sa plus grande valeur lorsque l’excellence technique répond à des problèmes concrets.',
      focusAreasLabel: 'Domaines clés',
      focusAreas: [
        'Développement logiciel',
        'Cybersécurité',
        'Intelligence artificielle',
        'Stratégie digitale',
        'Résolution orientée business',
      ],
    },
    expertise: {
      kicker: 'Compétences',
      title: "Domaines d'expertise",
      subtitle:
        'Une approche pluridisciplinaire réunissant ingénierie produit, fondamentaux de sécurité et croissance digitale.',
      coreCapabilities: 'Compétences principales',
    },
    stack: {
      kicker: 'Outils & Stack',
      title: 'Stack Technique',
      subtitle:
        'Langages, frameworks, outils de cybersécurité et plateformes marketing organisés par discipline.',
      editableNote:
        'Liste technologique structurée pour être facilement mise à jour selon vos projets.',
    },
    projects: {
      kicker: 'Portfolio',
      title: 'Projets sélectionnés',
      subtitle:
        'Découvrez des travaux couvrant le génie logiciel, la cybersécurité, l’automatisation IA et le marketing digital.',
      demoBanner:
        'Les entrées ci-dessous sont des exemples de démonstration structurés, prêts à être remplacés par vos projets réels.',
      demoBadge: 'Exemple de démonstration',
      filters: {
        all: 'Tous',
        software: 'Génie Logiciel',
        cybersecurity: 'Cybersécurité',
        ai: 'IA & Automatisation',
        marketing: 'Marketing Digital',
      },
      viewProject: 'Voir le projet',
      github: 'GitHub',
      liveDemo: 'Démo',
      closeModal: 'Fermer les détails du projet',
      overviewLabel: 'Présentation du projet',
      highlightsLabel: 'Périmètre & Architecture',
      technologiesLabel: 'Technologies utilisées',
      linksNotice:
        'Les liens GitHub et démo peuvent être modifiés dans src/data/portfolio.ts.',
    },
    timeline: {
      kicker: 'Parcours',
      title: 'Expérience & Formation',
      subtitle:
        'Parcours universitaire en informatique et sécurité informatique, certifications vérifiées et rubriques éditables.',
      tabs: {
        all: 'Tout',
        education: 'Formation',
        certification: 'Certifications',
        experience: 'Expérience',
        training: 'Formations complémentaires',
      },
      typeLabels: {
        education: 'Formation',
        certification: 'Certification',
        experience: 'Expérience',
        training: 'Formation continue',
      },
      editableBadge: 'Entrée éditable',
    },
    value: {
      kicker: 'Proposition de valeur',
      title: 'Ce que j’apporte',
      subtitle:
        'Relier exécution technique, vigilance sécurité et objectifs commerciaux sans complexité superflue.',
    },
    contact: {
      kicker: 'Contact',
      title: 'Un projet en tête ?',
      subtitle:
        'Que vous recherchiez un profil technique, envisagiez une collaboration ou lanciez un projet ambitieux, échangeons.',
      directChannelsTitle: 'Canaux directs',
      editableNotice:
        'Les coordonnées ci-dessous sont des modèles éditables dans src/data/portfolio.ts.',
      emailLabel: 'E-mail',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      whatsappLabel: 'WhatsApp',
      form: {
        nameLabel: 'Nom complet',
        namePlaceholder: 'Votre nom complet',
        emailLabel: 'Adresse e-mail',
        emailPlaceholder: 'vous@entreprise.com',
        subjectLabel: 'Objet',
        subjectPlaceholder: 'Projet, recrutement ou collaboration',
        messageLabel: 'Message',
        messagePlaceholder: 'Décrivez votre besoin, vos objectifs ou vos délais...',
        submitButton: 'Valider et préparer le message',
        submitting: 'Validation...',
        validationName: 'Veuillez saisir votre nom complet (au moins 2 caractères).',
        validationEmail: 'Veuillez saisir une adresse e-mail valide.',
        validationSubject: 'Veuillez indiquer un objet (au moins 3 caractères).',
        validationMessage:
          'Veuillez rédiger un message d’au moins 10 caractères.',
        integrationTitle: 'Formulaire validé — Intégration requise',
        integrationBody:
          "Vos champs sont valides, mais aucun service d'envoi d'e-mails n'est encore connecté dans cette Version 1.0. Branchez un backend (Formspree, Resend ou route API) pour l'envoi direct, ou utilisez votre messagerie ci-dessous.",
        mailtoFallback: 'Ouvrir dans la messagerie',
        resetForm: 'Réinitialiser',
      },
    },
    footer: {
      positioning:
        'Ingénieur Logiciel · Ingénieur Cybersécurité · Spécialiste Marketing Digital',
      navigationTitle: 'Navigation',
      connectTitle: 'Réseaux',
      rightsReserved: 'Tous droits réservés.',
    },
  },
  de: {
    nav: {
      home: 'Start',
      about: 'Über mich',
      expertise: 'Expertise',
      projects: 'Projekte',
      experience: 'Werdegang',
      contact: 'Kontakt',
      letsTalk: 'Kontaktieren',
      openMenu: 'Navigationsmenü öffnen',
      closeMenu: 'Navigationsmenü schließen',
      languageLabel: 'Sprache wählen',
    },
    hero: {
      positioning: [
        'Software Engineer',
        'Cybersecurity Engineer',
        'Digital Marketing Spezialist',
      ],
      headline:
        'Digitale Lösungen entwickeln. Systeme absichern. Wachstum vorantreiben.',
      subtitle:
        'Ich verbinde Software Engineering, Cybersicherheit und digitales Marketing, um praxisnahe Lösungen mit messbarer Wirkung zu schaffen.',
      primaryCta: 'Projekte ansehen',
      secondaryCta: 'Vernetzen',
      portraitTitle: 'Porträt-Platzhalter',
      portraitHint:
        'Ersetzen Sie portraitImageUrl in src/data/portfolio.ts durch Ihr eigenes Foto.',
      portraitRoleLine: 'Software Engineering · Cybersicherheit · Digital Marketing',
    },
    about: {
      kicker: 'Profil',
      title: 'Über mich',
      lead: 'Ich bin ein Technologie-Experte mit Leidenschaft für intelligente Softwarelösungen, die Absicherung digitaler Systeme und digitale Wachstumsstrategien mit messbarem Geschäftsnutzen.',
      bodyOne:
        'Meine Arbeit liegt an der Schnittstelle von Technologie, Sicherheit und Business. Ich verbinde Ingenieursprinzipien, analytisches Denken und digitale Umsetzung, um Ideen in tragfähige Lösungen zu überführen.',
      bodyTwo:
        'Von wartbaren Webanwendungen über Sicherheitsbewertungen bis hin zu datengestützter Kundenakquise bearbeite ich jedes Vorhaben mit technischer Präzision und wirtschaftlichem Verständnis.',
      philosophyLabel: 'Persönliche Philosophie',
      philosophyQuote:
        'Ich bin überzeugt, dass Technologie ihren größten Wert entfaltet, wenn technische Exzellenz auf reale Problemstellungen trifft.',
      focusAreasLabel: 'Kernbereiche',
      focusAreas: [
        'Softwareentwicklung',
        'Cybersicherheit',
        'Künstliche Intelligenz',
        'Digitale Strategie',
        'Geschäftsorientierte Problemlösung',
      ],
    },
    expertise: {
      kicker: 'Kompetenzen',
      title: 'Kernkompetenzen',
      subtitle:
        'Ein interdisziplinärer Ansatz aus Softwareentwicklung, Sicherheitsgrundlagen und digitaler Wachstumsstrategie.',
      coreCapabilities: 'Schwerpunkte',
    },
    stack: {
      kicker: 'Technologien',
      title: 'Technologie-Stack',
      subtitle:
        'Programmiersprachen, Frameworks, Sicherheitstools und Marketing-Plattformen nach Fachbereich gegliedert.',
      editableNote:
        'Übersichtlich strukturierte Technologieliste für schnelle Anpassungen.',
    },
    projects: {
      kicker: 'Portfolio',
      title: 'Ausgewählte Projekte',
      subtitle:
        'Beispiele aus Software Engineering, Cybersicherheit, KI-Automatisierung und Digital Marketing.',
      demoBanner:
        'Die folgenden Einträge sind klar gekennzeichnete Demonstrationsbeispiele und können jederzeit durch eigene Projekte ersetzt werden.',
      demoBadge: 'Demonstrationsprojekt',
      filters: {
        all: 'Alle',
        software: 'Software Engineering',
        cybersecurity: 'Cybersicherheit',
        ai: 'KI & Automatisierung',
        marketing: 'Digital Marketing',
      },
      viewProject: 'Projekt ansehen',
      github: 'GitHub',
      liveDemo: 'Live-Demo',
      closeModal: 'Projektdetails schließen',
      overviewLabel: 'Projektübersicht',
      highlightsLabel: 'Umfang & Architektur',
      technologiesLabel: 'Eingesetzte Technologien',
      linksNotice:
        'Repository- und Demo-Links lassen sich in src/data/portfolio.ts anpassen.',
    },
    timeline: {
      kicker: 'Werdegang',
      title: 'Erfahrung & Ausbildung',
      subtitle:
        'Akademische Laufbahn in Informatik und IT-Sicherheit, verifizierte Zertifikate und editierbare Stationen.',
      tabs: {
        all: 'Alle',
        education: 'Ausbildung',
        certification: 'Zertifikate',
        experience: 'Berufserfahrung',
        training: 'Weiterbildung',
      },
      typeLabels: {
        education: 'Ausbildung',
        certification: 'Zertifikat',
        experience: 'Berufserfahrung',
        training: 'Weiterbildung',
      },
      editableBadge: 'Editierbarer Eintrag',
    },
    value: {
      kicker: 'Mehrwert',
      title: 'Was ich einbringe',
      subtitle:
        'Verbindung von Software-Umsetzung, Sicherheitsbewusstsein und Unternehmenszielen ohne unnötige Komplexität.',
    },
    contact: {
      kicker: 'Kontakt',
      title: 'Haben Sie ein Projekt im Sinn?',
      subtitle:
        'Ob Sie Unterstützung in der Technik suchen, eine Zusammenarbeit prüfen oder ein ambitioniertes Projekt starten möchten – ich freue mich auf den Austausch.',
      directChannelsTitle: 'Direkte Kanäle',
      editableNotice:
        'Die folgenden Kontaktdaten sind editierbare Platzhalter in src/data/portfolio.ts.',
      emailLabel: 'E-Mail',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      whatsappLabel: 'WhatsApp',
      form: {
        nameLabel: 'Vollständiger Name',
        namePlaceholder: 'Ihr vollständiger Name',
        emailLabel: 'E-Mail-Adresse',
        emailPlaceholder: 'sie@unternehmen.de',
        subjectLabel: 'Betreff',
        subjectPlaceholder: 'Projektanfrage, Position oder Kooperation',
        messageLabel: 'Nachricht',
        messagePlaceholder: 'Beschreiben Sie Ihr Anliegen, Ihre Ziele oder den Zeitrahmen...',
        submitButton: 'Prüfen & Nachricht vorbereiten',
        submitting: 'Wird geprüft...',
        validationName: 'Bitte geben Sie Ihren Namen ein (mindestens 2 Zeichen).',
        validationEmail: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
        validationSubject: 'Bitte geben Sie einen Betreff ein (mindestens 3 Zeichen).',
        validationMessage:
          'Bitte verfassen Sie eine Nachricht mit mindestens 10 Zeichen.',
        integrationTitle: 'Formular geprüft — Backend-Anbindung erforderlich',
        integrationBody:
          'Ihre Eingaben sind gültig, jedoch ist in Version 1.0 noch kein E-Mail-Versanddienst angebunden. Verbinden Sie einen Dienst (z. B. Formspree, Resend oder eine API-Route) oder nutzen Sie direkt Ihr E-Mail-Programm.',
        mailtoFallback: 'Im E-Mail-Programm öffnen',
        resetForm: 'Formular leeren',
      },
    },
    footer: {
      positioning:
        'Software Engineer · Cybersecurity Engineer · Digital Marketing Spezialist',
      navigationTitle: 'Navigation',
      connectTitle: 'Vernetzen',
      rightsReserved: 'Alle Rechte vorbehalten.',
    },
  },
};

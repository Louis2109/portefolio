export type Language = 'en' | 'fr' | 'de';

export type LocalizedText = Record<Language, string>;

export type ProjectCategory =
  | 'all'
  | 'software'
  | 'cybersecurity'
  | 'ai'
  | 'marketing';

export type ExpertiseId = 'software' | 'cybersecurity' | 'marketing';

export type TimelineCategory =
  | 'education'
  | 'certification'
  | 'experience'
  | 'training';

export interface ExpertiseArea {
  id: ExpertiseId;
  index: string;
  title: LocalizedText;
  description: LocalizedText;
  skills: LocalizedText[];
}

export interface TechCategory {
  id: string;
  title: LocalizedText;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  category: Exclude<ProjectCategory, 'all'>;
  technologies: string[];
  imageUrl: string;
  imageAlt: LocalizedText;
  isDemo: boolean;
  githubUrl?: string;
  liveDemoUrl?: string;
  highlights: LocalizedText[];
}

export interface TimelineEntry {
  id: string;
  type: TimelineCategory;
  title: LocalizedText;
  organization: LocalizedText;
  periodOrYear: LocalizedText;
  description: LocalizedText;
  isEditablePlaceholder?: boolean;
}

export interface ValuePillar {
  id: string;
  index: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ProfileConfig {
  fullName: string;
  portraitImageUrl: string;
  availability: LocalizedText;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  whatsappLabel: string;
  whatsappUrl: string;
  location: LocalizedText;
}

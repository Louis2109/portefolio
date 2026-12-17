'use client';

import { useEffect, useState } from 'react';
import { SidebarHeader } from '@/components/SidebarHeader';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { ExpertiseAndStackSection } from '@/components/ExpertiseAndStackSection';
import { ResumeSection } from '@/components/ResumeSection';
import { PortfolioSection } from '@/components/PortfolioSection';
import { ServicesValueSection } from '@/components/ServicesValueSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import {
  EXPERTISE_AREAS,
  PROFILE_CONFIG,
  PROJECTS,
  TECH_STACK_CATEGORIES,
  TIMELINE_ENTRIES,
  VALUE_PILLARS,
} from '@/data/portfolio';
import { TRANSLATIONS } from '@/data/translations';
import type { Language } from '@/types/portfolio';

const STORAGE_KEY = 'lando_loic_portfolio_lang';

export default function HomePage() {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'fr' || saved === 'de') {
        setLanguage(saved);
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage write errors
    }
  }, [language]);

  const t = TRANSLATIONS[language];

  return (
    <div className="min-h-screen bg-[#0b0b0d] text-white">
      <SidebarHeader
        language={language}
        onLanguageChange={setLanguage}
        profile={PROFILE_CONFIG}
        t={t.nav}
        valueNavLabel={t.value.title}
      />

      <main className="xl:ml-[300px]">
        <HeroSection
          language={language}
          profile={PROFILE_CONFIG}
          t={t.hero}
        />

        <AboutSection
          language={language}
          profile={PROFILE_CONFIG}
          t={t.about}
          heroCta={t.hero}
        />

        <ExpertiseAndStackSection
          language={language}
          areas={EXPERTISE_AREAS}
          categories={TECH_STACK_CATEGORIES}
          expertiseT={t.expertise}
          stackT={t.stack}
        />

        <ResumeSection
          language={language}
          profile={PROFILE_CONFIG}
          entries={TIMELINE_ENTRIES}
          t={t.timeline}
          aboutLead={t.about.lead}
        />

        <PortfolioSection
          language={language}
          projects={PROJECTS}
          t={t.projects}
        />

        <ServicesValueSection
          language={language}
          pillars={VALUE_PILLARS}
          t={t.value}
          ctaLabel={t.nav.letsTalk}
        />

        <ContactSection profile={PROFILE_CONFIG} t={t.contact} />
      </main>

      <Footer
        profile={PROFILE_CONFIG}
        navT={t.nav}
        footerT={t.footer}
      />
    </div>
  );
}

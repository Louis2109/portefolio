'use client';

import {
  Bot,
  Check,
  Cloud,
  Code,
  Code2,
  Database,
  Layout,
  Megaphone,
  Server,
  Shield,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { RevealSection } from './RevealSection';
import type {
  ExpertiseArea,
  ExpertiseId,
  Language,
  TechCategory,
} from '../types/portfolio';
import type { TranslationDictionary } from '../data/translations';

interface ExpertiseAndStackSectionProps {
  language: Language;
  areas: ExpertiseArea[];
  categories: TechCategory[];
  expertiseT: TranslationDictionary['expertise'];
  stackT: TranslationDictionary['stack'];
}

function getExpertiseIcon(id: ExpertiseId) {
  switch (id) {
    case 'software':
      return <Code2 className="h-6 w-6 text-[#dc2626]" />;
    case 'marketing':
      return <TrendingUp className="h-6 w-6 text-[#dc2626]" />;
    case 'cybersecurity':
      return <ShieldCheck className="h-6 w-6 text-[#dc2626]" />;
  }
}

function getStackIcon(id: string) {
  switch (id) {
    case 'languages':
      return <Code className="h-5 w-5 text-[#dc2626]" />;
    case 'frontend':
      return <Layout className="h-5 w-5 text-[#dc2626]" />;
    case 'backend':
      return <Server className="h-5 w-5 text-[#dc2626]" />;
    case 'databases':
      return <Database className="h-5 w-5 text-[#dc2626]" />;
    case 'cloud':
      return <Cloud className="h-5 w-5 text-[#dc2626]" />;
    case 'security':
      return <Shield className="h-5 w-5 text-[#dc2626]" />;
    case 'ai':
      return <Bot className="h-5 w-5 text-[#dc2626]" />;
    case 'marketing':
      return <Megaphone className="h-5 w-5 text-[#dc2626]" />;
    default:
      return <Code className="h-5 w-5 text-[#dc2626]" />;
  }
}

export function ExpertiseAndStackSection({
  language,
  areas,
  categories,
  expertiseT,
  stackT,
}: ExpertiseAndStackSectionProps) {
  return (
    <RevealSection
      id="skills"
      className="border-t border-white/10 bg-[#0b0b0d] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Centered SnapFolio Section Title */}
        <div className="snap-section-title">
          <h2>{expertiseT.title}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#b4b8c2] sm:text-base">
            {expertiseT.subtitle}
          </p>
        </div>

        {/* 3 Expertise Category Cards (.skills-category style) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {areas.map((area) => (
            <article
              key={area.id}
              className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#141418] p-7 transition-transform duration-300 hover:-translate-y-1.5 hover:border-[#dc2626]/40"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#dc2626]/12">
                    {getExpertiseIcon(area.id)}
                  </div>
                  <span className="font-mono text-xs text-white/50">
                    {area.index}
                  </span>
                </div>

                <h3 className="relative pb-3.5 font-display text-xl font-bold text-white">
                  {area.title[language]}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[2px] w-12 bg-[#dc2626]"
                  />
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#b4b8c2]">
                  {area.description[language]}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/60">
                  {expertiseT.coreCapabilities}
                </p>
                <ul className="space-y-2.5">
                  {area.skills.map((skill) => (
                    <li
                      key={skill.en}
                      className="flex items-center gap-2.5 text-sm text-white/90"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#dc2626]" />
                      <span>{skill[language]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Technology Stack Grid (.skill-box style) */}
        <div className="mt-20">
          <div className="snap-section-title">
            <h2>{stackT.title}</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-[#b4b8c2] sm:text-base">
              {stackT.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <div
                key={category.id}
                className="rounded-lg border border-white/10 bg-[#141418] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#dc2626]/40"
              >
                <div className="mb-4 flex items-center gap-2.5 border-b border-white/10 pb-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#dc2626]/12">
                    {getStackIcon(category.id)}
                  </div>
                  <h3 className="font-display text-sm font-bold text-white">
                    {category.title[language]}
                  </h3>
                </div>

                <ul className="space-y-2">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-[#b4b8c2]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#dc2626]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-white/50">
            {stackT.editableNote}
          </p>
        </div>
      </div>
    </RevealSection>
  );
}

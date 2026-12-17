'use client';

import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Briefcase,
  Code2,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import { RevealSection } from './RevealSection';
import type { Language, ValuePillar } from '../types/portfolio';
import type { TranslationDictionary } from '../data/translations';

interface ServicesValueSectionProps {
  language: Language;
  pillars: ValuePillar[];
  t: TranslationDictionary['value'];
  ctaLabel: string;
}

function getPillarIcon(id: string) {
  switch (id) {
    case 'build':
      return <Code2 className="h-7 w-7 text-[#dc2626]" />;
    case 'bridge':
      return <Briefcase className="h-7 w-7 text-[#dc2626]" />;
    case 'security':
      return <ShieldAlert className="h-7 w-7 text-[#dc2626]" />;
    case 'ai':
      return <Bot className="h-7 w-7 text-[#dc2626]" />;
    case 'growth':
      return <TrendingUp className="h-7 w-7 text-[#dc2626]" />;
    default:
      return <Code2 className="h-7 w-7 text-[#dc2626]" />;
  }
}

export function ServicesValueSection({
  language,
  pillars,
  t,
  ctaLabel,
}: ServicesValueSectionProps) {
  const headerSplit = {
    en: {
      line1: 'Engineering, security',
      line2: '& measurable growth',
    },
    fr: {
      line1: 'Ingénierie, sécurité',
      line2: '& croissance digitale',
    },
    de: {
      line1: 'Engineering, Sicherheit',
      line2: '& digitales Wachstum',
    },
  }[language];

  return (
    <RevealSection
      id="services"
      className="border-t border-white/10 bg-[#101014] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <div className="snap-section-title">
          <h2>{t.title}</h2>
        </div>

        {/* SnapFolio .service-header Split */}
        <div className="mb-14 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[42px]">
              <span className="block">{headerSplit.line1}</span>
              <span className="block text-[#dc2626]">{headerSplit.line2}</span>
            </h3>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#b4b8c2]">
              {t.subtitle}
            </p>
            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-2 rounded bg-[#dc2626] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#b91c1c]"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* SnapFolio .service-card Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.id}
              className="snap-service-card group rounded-sm p-8 sm:p-9"
            >
              {/* Top-Right Hover Corner Action Box */}
              <a
                href="#contact"
                aria-label={pillar.title[language]}
                className="absolute top-0 right-0 flex h-16 w-16 items-center justify-center bg-[#dc2626] text-white opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
              >
                <ArrowUpRight className="h-6 w-6 transition-transform duration-200 group-hover:rotate-45" />
              </a>

              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-[10px] bg-[#dc2626]/12">
                {getPillarIcon(pillar.id)}
              </div>

              <span className="font-mono text-xs text-white/50">
                {pillar.index}
              </span>

              <h4 className="mt-2 font-display text-xl font-bold leading-snug text-white transition-colors group-hover:text-[#dc2626]">
                {pillar.title[language]}
              </h4>

              <p className="mt-3 text-sm leading-relaxed text-[#b4b8c2]">
                {pillar.description[language]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

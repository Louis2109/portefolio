'use client';

import { useState } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  GraduationCap,
  Mail,
  MapPin,
  MessageSquare,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { RevealSection } from './RevealSection';
import type {
  Language,
  ProfileConfig,
  TimelineCategory,
  TimelineEntry,
} from '../types/portfolio';
import type { TranslationDictionary } from '../data/translations';

interface ResumeSectionProps {
  language: Language;
  profile: ProfileConfig;
  entries: TimelineEntry[];
  t: TranslationDictionary['timeline'];
  aboutLead: string;
}

type ResumeFilter = 'all' | TimelineCategory;

function getSectionIcon(type: TimelineCategory) {
  switch (type) {
    case 'education':
      return <GraduationCap className="h-5 w-5 text-[#dc2626]" />;
    case 'certification':
      return <Award className="h-5 w-5 text-[#dc2626]" />;
    case 'experience':
      return <Briefcase className="h-5 w-5 text-[#dc2626]" />;
    case 'training':
      return <BookOpen className="h-5 w-5 text-[#dc2626]" />;
  }
}

export function ResumeSection({
  language,
  profile,
  entries,
  t,
  aboutLead,
}: ResumeSectionProps) {
  const [activeTab, setActiveTab] = useState<ResumeFilter>('all');
  const [imageFailed, setImageFailed] = useState(false);
  const showCustomPortrait = Boolean(profile.portraitImageUrl) && !imageFailed;

  const sideLabels = {
    en: {
      summary: 'Professional Summary',
      contact: 'Contact Information',
      profiles: 'Active Profiles',
      list: ['Software Engineering', 'Digital Marketing', 'Cybersecurity Foundations'],
    },
    fr: {
      summary: 'Synthèse Professionnelle',
      contact: 'Coordonnées',
      profiles: 'Profils Actifs',
      list: ['Génie Logiciel', 'Marketing Digital', 'Fondamentaux Cybersécurité'],
    },
    de: {
      summary: 'Kurzprofil',
      contact: 'Kontaktinformationen',
      profiles: 'Aktive Schwerpunkte',
      list: ['Software Engineering', 'Digital Marketing', 'IT-Sicherheitsgrundlagen'],
    },
  }[language];

  const tabs: { key: ResumeFilter; label: string }[] = [
    { key: 'all', label: t.tabs.all },
    { key: 'education', label: t.tabs.education },
    { key: 'certification', label: t.tabs.certification },
    { key: 'experience', label: t.tabs.experience },
    { key: 'training', label: t.tabs.training },
  ];

  const filteredEntries =
    activeTab === 'all'
      ? entries
      : entries.filter((entry) => entry.type === activeTab);

  return (
    <RevealSection
      id="resume"
      className="border-t border-white/10 bg-[#101014] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <div className="snap-section-title">
          <h2>{t.title}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#b4b8c2] sm:text-base">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left SnapFolio Resume Side Card */}
          <div className="lg:col-span-4">
            <div className="h-full rounded-[10px] border border-white/10 bg-[#141418] p-7 shadow-xl">
              <div className="mb-6 flex justify-center">
                <div className="flex h-40 w-40 items-center justify-center overflow-hidden rounded-full border-4 border-[#dc2626]/30 bg-[#0b0b0d]">
                  {showCustomPortrait ? (
                    <img
                      src={profile.portraitImageUrl}
                      alt={profile.fullName}
                      onError={() => setImageFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="font-display text-3xl font-extrabold text-white">
                      L<span className="text-[#dc2626]">L</span>
                    </span>
                  )}
                </div>
              </div>

              <h3 className="font-display text-xl font-bold text-white">
                {sideLabels.summary}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#b4b8c2]">
                {aboutLead}
              </p>

              <h3 className="mt-7 font-display text-xl font-bold text-white">
                {sideLabels.contact}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-white/90">
                <li className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#dc2626]" />
                  <span>{profile.location[language]}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#dc2626]" />
                  <span className="truncate">{profile.email}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <MessageSquare className="h-4 w-4 shrink-0 text-[#dc2626]" />
                  <span>{profile.whatsappLabel}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <LinkedInIcon className="h-4 w-4 shrink-0 text-[#dc2626]" />
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="truncate hover:text-[#dc2626] transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <GitHubIcon className="h-4 w-4 shrink-0 text-[#dc2626]" />
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="truncate hover:text-[#dc2626] transition-colors"
                  >
                    github.com/Louis2109
                  </a>
                </li>
              </ul>

              <h3 className="mt-7 font-display text-xl font-bold text-white">
                {sideLabels.profiles}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#b4b8c2]">
                {sideLabels.list.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#dc2626]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right SnapFolio Timeline Column */}
          <div className="lg:col-span-8 lg:pl-4">
            {/* Filter Buttons */}
            <div
              role="group"
              aria-label={t.title}
              className="mb-8 flex flex-wrap gap-2"
            >
              {tabs.map((tab) => {
                const active = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    aria-pressed={active}
                    className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#dc2626] text-white'
                        : 'border border-white/15 bg-[#141418] text-[#b4b8c2] hover:border-[#dc2626] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="space-y-8">
              {filteredEntries.map((entry) => (
                <div key={entry.id} className="snap-resume-item pb-2">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
                    {getSectionIcon(entry.type)}
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#dc2626]">
                      {t.typeLabels[entry.type]}
                    </span>
                    {entry.isEditablePlaceholder && (
                      <span className="rounded-full border border-[#dc2626]/40 bg-[#dc2626]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#dc2626]">
                        {t.editableBadge}
                      </span>
                    )}
                  </div>

                  <h4 className="font-display text-xl font-bold text-white">
                    {entry.title[language]}
                  </h4>

                  <div className="mt-1 flex flex-wrap items-center gap-3 text-sm">
                    <span className="inline-flex items-center gap-1.5 text-[#b4b8c2]">
                      <Building2 className="h-3.5 w-3.5 text-[#dc2626]" />
                      {entry.organization[language]}
                    </span>
                    <span className="rounded bg-white/10 px-2.5 py-0.5 font-mono text-xs text-white">
                      {entry.periodOrYear[language]}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#b4b8c2]">
                    {entry.description[language]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

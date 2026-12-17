'use client';

import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageSquare } from 'lucide-react';
import { RevealSection } from './RevealSection';
import type { Language, ProfileConfig } from '../types/portfolio';
import type { TranslationDictionary } from '../data/translations';

interface AboutSectionProps {
  language: Language;
  profile: ProfileConfig;
  t: TranslationDictionary['about'];
  heroCta: TranslationDictionary['hero'];
}

export function AboutSection({
  language,
  profile,
  t,
  heroCta,
}: AboutSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showCustomPortrait = Boolean(profile.portraitImageUrl) && !imageFailed;

  const detailLabels = {
    en: {
      focus: 'Core Profiles',
      focusValue: 'Software Engineering & Digital Marketing',
      security: 'Security Foundation',
      securityValue: 'Computer Security & Risk Analysis',
      languages: 'Working Languages',
      languagesValue: 'English · Français · Deutsch',
      availability: 'Status',
    },
    fr: {
      focus: 'Profils Principaux',
      focusValue: 'Génie Logiciel & Marketing Digital',
      security: 'Base Sécurité',
      securityValue: 'Sécurité Informatique & Risques',
      languages: 'Langues de travail',
      languagesValue: 'Français · English · Deutsch',
      availability: 'Disponibilité',
    },
    de: {
      focus: 'Kernprofile',
      focusValue: 'Software Engineering & Digital Marketing',
      security: 'Sicherheitsbasis',
      securityValue: 'Computersicherheit & Risikoanalyse',
      languages: 'Arbeitssprachen',
      languagesValue: 'Deutsch · English · Français',
      availability: 'Status',
    },
  }[language];

  return (
    <RevealSection
      id="about"
      className="border-t border-white/10 bg-[#101014] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left SnapFolio Profile Card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#dc2626]/20 bg-[#141418] p-8 text-center shadow-2xl sm:p-10">
              {/* Top Red Gradient Bar */}
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-[#dc2626] to-white"
              />

              {/* Circular Portrait */}
              <div className="relative mx-auto mb-6 h-40 w-40">
                <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full border-4 border-[#dc2626] bg-[#0b0b0d] shadow-lg">
                  {showCustomPortrait ? (
                    <img
                      src={profile.portraitImageUrl}
                      alt={profile.fullName}
                      onError={() => setImageFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="font-display text-4xl font-extrabold text-white">
                      L<span className="text-[#dc2626]">L</span>
                    </span>
                  )}
                </div>
                <div
                  aria-hidden="true"
                  className="absolute right-2 bottom-2 flex h-8 w-8 items-center justify-center rounded-full border-[3px] border-[#141418] bg-[#dc2626] text-white"
                >
                  <CheckCircle2 className="h-4 w-4" />
                </div>
              </div>

              <h3 className="font-display text-2xl font-bold text-white">
                {profile.fullName}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#dc2626]">
                Software Engineer · Digital Marketing · Cybersecurity
              </p>

              {/* SnapFolio Contact Pill Links */}
              <div className="mt-7 space-y-3 text-left">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0b0b0d] px-4 py-3 text-sm text-white transition-colors hover:border-[#dc2626]/60 hover:text-[#dc2626]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#dc2626]" />
                  <span className="truncate">{profile.email}</span>
                </a>
                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0b0b0d] px-4 py-3 text-sm text-white transition-colors hover:border-[#dc2626]/60 hover:text-[#dc2626]"
                >
                  <MessageSquare className="h-4 w-4 shrink-0 text-[#dc2626]" />
                  <span>{profile.whatsappLabel}</span>
                </a>
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0b0b0d] px-4 py-3 text-sm text-[#b4b8c2]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#dc2626]" />
                  <span>{profile.location[language]}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right SnapFolio About Content */}
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-[#dc2626]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#dc2626]">
              {t.kicker}
            </span>

            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.title}
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#b4b8c2]">
              <p className="text-white/95 font-medium">{t.lead}</p>
              <p>{t.bodyOne}</p>
              <p>{t.bodyTwo}</p>
            </div>

            {/* Personal Philosophy */}
            <blockquote className="mt-6 rounded-xl border border-white/10 bg-[#141418] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#dc2626]">
                {t.philosophyLabel}
              </p>
              <p className="mt-1.5 font-display text-base font-medium text-white">
                “{t.philosophyQuote}”
              </p>
            </blockquote>

            {/* SnapFolio 2x2 Details Grid */}
            <div className="mt-7 grid grid-cols-1 gap-5 rounded-xl border border-white/10 bg-[#141418] p-6 sm:grid-cols-2">
              <div>
                <span className="block text-xs font-medium text-white/55">
                  {detailLabels.focus}
                </span>
                <span className="mt-1 block text-sm font-semibold text-white">
                  {detailLabels.focusValue}
                </span>
              </div>
              <div>
                <span className="block text-xs font-medium text-white/55">
                  {detailLabels.security}
                </span>
                <span className="mt-1 block text-sm font-semibold text-white">
                  {detailLabels.securityValue}
                </span>
              </div>
              <div>
                <span className="block text-xs font-medium text-white/55">
                  {detailLabels.languages}
                </span>
                <span className="mt-1 block text-sm font-semibold text-white">
                  {detailLabels.languagesValue}
                </span>
              </div>
              <div>
                <span className="block text-xs font-medium text-white/55">
                  {detailLabels.availability}
                </span>
                <span className="mt-1 block text-sm font-semibold text-[#dc2626]">
                  {profile.availability[language]}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="#portfolio"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#dc2626] px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#b91c1c]"
              >
                {heroCta.primaryCta}
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border-2 border-white/25 px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-[#dc2626]"
              >
                {heroCta.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { Code2, Mail, MessageSquare, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import type { Language, ProfileConfig } from '../types/portfolio';
import type { TranslationDictionary } from '../data/translations';

interface HeroSectionProps {
  language: Language;
  profile: ProfileConfig;
  t: TranslationDictionary['hero'];
}

export function HeroSection({ language, profile, t }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = t.positioning;
  const currentRole = roles[roleIndex % roles.length] ?? '';

  useEffect(() => {
    setRoleIndex(0);
    setCharCount(0);
    setIsDeleting(false);
  }, [language]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setCharCount(currentRole.length);
      return;
    }

    let timeout: ReturnType<typeof setTimeout>;
    if (!isDeleting && charCount < currentRole.length) {
      timeout = setTimeout(() => setCharCount((c) => c + 1), 65);
    } else if (!isDeleting && charCount === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1900);
    } else if (isDeleting && charCount > 0) {
      timeout = setTimeout(() => setCharCount((c) => c - 1), 38);
    } else {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [charCount, isDeleting, currentRole, roles.length]);

  const showCustomPortrait = Boolean(profile.portraitImageUrl) && !imageFailed;
  const nameParts = profile.fullName.split(' ');
  const firstName = nameParts[0] ?? 'Lando';
  const lastName = nameParts.slice(1).join(' ') || 'Loic';

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0b0b0d] py-16 sm:py-20"
    >
      {/* SnapFolio Floating Background Circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="snap-bg-circle absolute top-[10%] right-[8%] h-[200px] w-[200px] rounded-full sm:h-[300px] sm:w-[300px]"
          style={{
            background:
              'linear-gradient(45deg, rgba(220,38,38,0.14), rgba(220,38,38,0.04))',
          }}
        />
        <div
          className="snap-bg-circle absolute bottom-[14%] left-[5%] h-[150px] w-[150px] rounded-full sm:h-[220px] sm:w-[220px]"
          style={{
            animationDelay: '2s',
            background:
              'linear-gradient(45deg, rgba(220,38,38,0.12), rgba(255,255,255,0.03))',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Hero Typography, Typed Roles, CTAs, Socials */}
          <div className="text-center lg:col-span-6 lg:text-left">
            {/* Editable Availability Tag */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#141418] px-3.5 py-1.5 text-xs font-medium text-white/90">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#dc2626]"
              />
              <span>{profile.availability[language]}</span>
            </div>

            <h1 className="font-display text-5xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl xl:text-[68px]">
              {firstName}{' '}
              <span className="relative inline-block text-[#dc2626]">
                {lastName}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-[3px] w-full bg-gradient-to-r from-[#dc2626] to-[#dc2626]/40"
                />
              </span>
            </h1>

            <h2 className="mt-4 text-balance font-display text-xl font-semibold text-white sm:text-2xl">
              {t.headline}
            </h2>

            {/* SnapFolio Typed Subtitle */}
            <p className="mt-4 text-lg text-white/90 sm:text-2xl">
              <span className="border-b-2 border-[#dc2626] pb-0.5 font-semibold text-[#dc2626]">
                {currentRole.slice(0, charCount)}
              </span>
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-5 w-[2px] translate-y-0.5 bg-white"
              />
            </p>

            <p className="mx-auto mt-5 max-w-[520px] text-base leading-relaxed text-[#b4b8c2] sm:text-lg lg:mx-0">
              {t.subtitle}
            </p>

            {/* Pill-Shaped Hero Action Buttons (SnapFolio Signature) */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a
                href="#portfolio"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border-2 border-[#dc2626] bg-[#dc2626] px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#b91c1c] hover:shadow-[0_8px_25px_rgba(220,38,38,0.35)] whitespace-nowrap shrink-0"
              >
                {t.primaryCta}
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border-2 border-[#dc2626] bg-transparent px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#dc2626] whitespace-nowrap shrink-0"
              >
                {t.secondaryCta}
              </a>
            </div>

            {/* Circular Hero Social Links */}
            <div className="mt-8 flex items-center justify-center gap-4 lg:justify-start">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-[#141418] text-white/75 border border-white/10 transition-all duration-200 hover:-translate-y-1 hover:bg-[#dc2626] hover:text-white"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-[#141418] text-white/75 border border-white/10 transition-all duration-200 hover:-translate-y-1 hover:bg-[#dc2626] hover:text-white"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-[#141418] text-white/75 border border-white/10 transition-all duration-200 hover:-translate-y-1 hover:bg-[#dc2626] hover:text-white"
              >
                <MessageSquare className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-[#141418] text-white/75 border border-white/10 transition-all duration-200 hover:-translate-y-1 hover:bg-[#dc2626] hover:text-white"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Right Column: SnapFolio Offset Portrait Container + Floating Icons */}
          <div className="flex items-center justify-center lg:col-span-6">
            <div className="relative h-[300px] w-[300px] sm:h-[360px] sm:w-[360px] xl:h-[400px] xl:w-[400px]">
              {/* Offset Red Gradient Background Frame */}
              <div
                aria-hidden="true"
                className="absolute top-5 left-5 z-[1] h-full w-full rounded-[30px] bg-gradient-to-br from-[#dc2626] to-[#450a0a]"
              />

              {/* Main Portrait Container (Replaceable) */}
              <div className="relative z-[2] flex h-full w-full flex-col justify-between overflow-hidden rounded-[30px] border border-white/15 bg-[#141418] p-7 shadow-2xl">
                {showCustomPortrait ? (
                  <>
                    <img
                      src={profile.portraitImageUrl}
                      alt={profile.fullName}
                      onError={() => setImageFailed(true)}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                    />
                  </>
                ) : (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(220,38,38,0.18),transparent_60%)]"
                    />
                    <div className="relative z-10 flex items-center justify-between text-xs font-mono text-white/60">
                      <span>LANDO LOIC</span>
                      <span className="text-[#dc2626]">01 // 02</span>
                    </div>

                    <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center">
                      <div className="flex h-28 w-28 items-center justify-center rounded-2xl border border-white/15 bg-[#0b0b0d]">
                        <span className="font-display text-4xl font-extrabold tracking-tight text-white">
                          L<span className="text-[#dc2626]">L</span>
                        </span>
                      </div>
                      <p className="mt-5 max-w-[230px] text-xs leading-relaxed text-[#b4b8c2]">
                        {t.portraitHint}
                      </p>
                    </div>
                  </>
                )}

                <div className="relative z-10 border-t border-white/10 pt-3 text-center">
                  <p className="text-xs font-medium text-white/85">
                    {t.portraitRoleLine}
                  </p>
                </div>
              </div>

              {/* 4 Floating Circular Icons (SnapFolio Signature) */}
              <div
                aria-hidden="true"
                className="snap-floating-icon absolute -top-3 right-10 z-[3] flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#141418] text-[#dc2626] shadow-xl sm:h-14 sm:w-14"
              >
                <Code2 className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <div
                aria-hidden="true"
                style={{ animationDelay: '1s' }}
                className="snap-floating-icon absolute bottom-16 -right-4 z-[3] flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#141418] text-[#dc2626] shadow-xl sm:h-14 sm:w-14"
              >
                <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <div
                aria-hidden="true"
                style={{ animationDelay: '2s' }}
                className="snap-floating-icon absolute -bottom-3 left-10 z-[3] flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#141418] text-[#dc2626] shadow-xl sm:h-14 sm:w-14"
              >
                <ShieldCheck className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <div
                aria-hidden="true"
                style={{ animationDelay: '3s' }}
                className="snap-floating-icon absolute top-20 -left-4 z-[3] flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#141418] text-[#dc2626] shadow-xl sm:h-14 sm:w-14"
              >
                <Sparkles className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

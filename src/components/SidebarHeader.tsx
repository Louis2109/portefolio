'use client';

import { useEffect, useState } from 'react';
import {
  Briefcase,
  Cpu,
  FolderKanban,
  Home,
  Layers,
  Mail,
  Menu,
  MessageSquare,
  User,
  X,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import type { Language, ProfileConfig } from '../types/portfolio';
import type { TranslationDictionary } from '../data/translations';

interface SidebarHeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  profile: ProfileConfig;
  t: TranslationDictionary['nav'];
  valueNavLabel: string;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
  { code: 'de', label: 'DE' },
];

export function SidebarHeader({
  language,
  onLanguageChange,
  profile,
  t,
  valueNavLabel,
}: SidebarHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('hero');

  const navItems = [
    { id: 'hero', href: '#hero', label: t.home, icon: Home },
    { id: 'about', href: '#about', label: t.about, icon: User },
    { id: 'skills', href: '#skills', label: t.expertise, icon: Cpu },
    { id: 'resume', href: '#resume', label: t.experience, icon: Briefcase },
    { id: 'portfolio', href: '#portfolio', label: t.projects, icon: FolderKanban },
    { id: 'services', href: '#services', label: valueNavLabel, icon: Layers },
    { id: 'contact', href: '#contact', label: t.contact, icon: Mail },
  ];

  useEffect(() => {
    const handleScrollspy = () => {
      const scrollPos = window.scrollY + 220;
      let current = 'hero';
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            current = item.id;
            break;
          }
        }
      }
      setActiveId(current);
    };

    handleScrollspy();
    window.addEventListener('scroll', handleScrollspy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollspy);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Circular Toggle Button (SnapFolio Style) */}
      <button
        type="button"
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-expanded={mobileOpen}
        aria-label={mobileOpen ? t.closeMenu : t.openMenu}
        className="fixed top-4 right-4 z-[9999] flex h-11 w-11 items-center justify-center rounded-full bg-[#dc2626] text-white shadow-lg transition-colors hover:bg-[#b91c1c] xl:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-[996] bg-black/70 backdrop-blur-xs xl:hidden"
        />
      )}

      {/* Fixed Left SnapFolio Sidebar */}
      <header
        id="header"
        className={`fixed top-0 bottom-0 z-[997] flex w-[300px] flex-col justify-center overflow-y-auto px-4 py-4 transition-all duration-300 ease-in-out ${
          mobileOpen ? 'left-0' : '-left-full xl:left-0'
        }`}
      >
        <div className="flex flex-col justify-between rounded-[20px] border border-white/15 bg-[#121216] p-5 shadow-2xl">
          {/* Brand + Language Selector */}
          <div className="mb-4 flex items-center justify-between gap-2 border-b border-white/10 pb-4">
            <a
              href="#hero"
              onClick={handleLinkClick}
              className="flex items-center gap-2 font-display text-sm font-bold tracking-wide text-white whitespace-nowrap shrink-0"
            >
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 rounded-xs bg-[#dc2626]"
              />
              <span>LANDO LOIC</span>
            </a>

            <div
              role="group"
              aria-label={t.languageLabel}
              className="flex items-center rounded-md border border-white/15 bg-[#0b0b0d] p-0.5"
            >
              {LANGUAGES.map((lang) => {
                const active = language === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => onLanguageChange(lang.code)}
                    aria-pressed={active}
                    className={`rounded px-1.5 py-0.5 text-[11px] font-mono font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#dc2626] text-white'
                        : 'text-[#b4b8c2] hover:text-white'
                    }`}
                  >
                    {lang.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Vertical Navigation Menu */}
          <nav aria-label="Primary Navigation" className="w-full">
            <ul className="space-y-1 pb-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={handleLinkClick}
                      className={`group flex w-full items-center rounded-lg px-2.5 py-2.5 text-[15px] font-medium transition-colors duration-200 whitespace-nowrap ${
                        isActive
                          ? 'text-[#dc2626] bg-white/5'
                          : 'text-white/85 hover:text-[#dc2626] hover:bg-white/[0.03]'
                      }`}
                    >
                      <Icon
                        className={`mr-3 h-[18px] w-[18px] shrink-0 transition-colors ${
                          isActive
                            ? 'text-[#dc2626]'
                            : 'text-white/70 group-hover:text-[#dc2626]'
                        }`}
                      />
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Let's Talk CTA */}
          <a
            href="#contact"
            onClick={handleLinkClick}
            className="mb-4 flex w-full items-center justify-center rounded-full bg-[#dc2626] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#b91c1c] whitespace-nowrap shrink-0"
          >
            {t.letsTalk}
          </a>

          {/* Circular Social Links */}
          <div className="flex items-center justify-center gap-2 pt-1">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#dc2626]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#dc2626]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#dc2626]"
            >
              <MessageSquare className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#dc2626]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>
    </>
  );
}

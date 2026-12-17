'use client';

import { useEffect, useState } from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import type { ProfileConfig } from '../types/portfolio';
import type { TranslationDictionary } from '../data/translations';

interface FooterProps {
  profile: ProfileConfig;
  navT: TranslationDictionary['nav'];
  footerT: TranslationDictionary['footer'];
}

export function Footer({ profile, navT, footerT }: FooterProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 140);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#hero', label: navT.home },
    { href: '#about', label: navT.about },
    { href: '#skills', label: navT.expertise },
    { href: '#resume', label: navT.experience },
    { href: '#portfolio', label: navT.projects },
    { href: '#contact', label: navT.contact },
  ];

  return (
    <>
      <footer
        id="footer"
        className="border-t border-white/10 bg-[#0b0b0d] py-10 xl:ml-[300px]"
      >
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-10">
          <p className="font-display text-lg font-bold text-white">
            {profile.fullName}
          </p>
          <p className="mt-1 text-xs text-[#b4b8c2]">{footerT.positioning}</p>

          <nav
            aria-label={footerT.navigationTitle}
            className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-white/75 transition-colors hover:text-[#dc2626]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 flex items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#141418] text-white/80 transition-colors hover:bg-[#dc2626] hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#141418] text-white/80 transition-colors hover:bg-[#dc2626] hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#141418] text-white/80 transition-colors hover:bg-[#dc2626] hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          </div>

          <p className="mt-6 border-t border-white/10 pt-5 text-xs text-white/55 tabular-nums">
            © {currentYear} {profile.fullName}. {footerT.rightsReserved}
          </p>
        </div>
      </footer>

      {/* SnapFolio Scroll-to-Top Circular Red Button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className={`fixed right-4 z-[999] flex h-11 w-11 items-center justify-center rounded-full bg-[#dc2626] text-white shadow-lg transition-all duration-300 hover:bg-[#b91c1c] cursor-pointer ${
          showScrollTop
            ? 'bottom-4 opacity-100 visible'
            : '-bottom-12 opacity-0 invisible'
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </>
  );
}

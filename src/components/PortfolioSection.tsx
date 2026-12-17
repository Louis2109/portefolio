'use client';

import { useEffect, useState } from 'react';
import { ExternalLink, Info, Layers, Plus, X } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { RevealSection } from './RevealSection';
import type { Language, ProjectCategory, ProjectItem } from '../types/portfolio';
import type { TranslationDictionary } from '../data/translations';

interface PortfolioSectionProps {
  language: Language;
  projects: ProjectItem[];
  t: TranslationDictionary['projects'];
}

export function PortfolioSection({
  language,
  projects,
  t,
}: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filterOptions: { key: ProjectCategory; label: string }[] = [
    { key: 'all', label: t.filters.all },
    { key: 'software', label: t.filters.software },
    { key: 'cybersecurity', label: t.filters.cybersecurity },
    { key: 'ai', label: t.filters.ai },
    { key: 'marketing', label: t.filters.marketing },
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <RevealSection
      id="portfolio"
      className="border-t border-white/10 bg-[#0b0b0d] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <div className="snap-section-title">
          <h2>{t.title}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#b4b8c2] sm:text-base">
            {t.subtitle}
          </p>
        </div>

        {/* Demonstration Banner */}
        <div className="mb-8 flex items-center gap-3 rounded-xl border border-white/10 bg-[#141418] px-4 py-3 text-xs text-[#b4b8c2]">
          <Info className="h-4 w-4 shrink-0 text-[#dc2626]" />
          <span>{t.demoBanner}</span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* SnapFolio Left Filter Sidebar */}
          <div className="lg:col-span-3">
            <div className="rounded-[10px] border border-white/10 bg-[#141418] p-5 sm:p-6">
              <ul className="flex flex-row flex-wrap justify-center gap-2 lg:flex-col lg:justify-start">
                {filterOptions.map((option) => {
                  const active = activeFilter === option.key;
                  return (
                    <li key={option.key} className="lg:w-full">
                      <button
                        type="button"
                        onClick={() => setActiveFilter(option.key)}
                        aria-pressed={active}
                        className={`w-full rounded-md border-l-[3px] px-4 py-3 text-left text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                          active
                            ? 'border-l-[#dc2626] bg-[#dc2626]/12 font-semibold text-[#dc2626]'
                            : 'border-l-transparent text-white/85 hover:border-l-[#dc2626]/50 hover:bg-[#dc2626]/8 hover:text-[#dc2626]'
                        }`}
                      >
                        {option.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Right 2-Column SnapFolio Portfolio Grid */}
          <div className="lg:col-span-9">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredProjects.map((project) => {
                const categoryLabel = t.filters[project.category];
                const showFallback =
                  failedImages[project.id] || !project.imageUrl;

                return (
                  <article
                    key={project.id}
                    className="group relative flex h-[360px] flex-col justify-end overflow-hidden rounded-[12px] border border-white/12 bg-[#141418] shadow-lg transition-transform duration-300 hover:-translate-y-1.5"
                  >
                    {showFallback ? (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#141418] via-[#0b0b0d] to-[#280909] p-6 text-center">
                        <Layers className="h-9 w-9 text-[#dc2626]" />
                        <span className="mt-3 font-display text-base font-semibold text-white">
                          {project.title[language]}
                        </span>
                      </div>
                    ) : (
                      <img
                        src={project.imageUrl}
                        alt={project.imageAlt[language]}
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [project.id]: true,
                          }))
                        }
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}

                    {/* Dark Scrim + SnapFolio Portfolio Info Overlay */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/15 transition-opacity duration-300"
                    />

                    <div className="relative z-10 p-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider">
                        <span className="text-[#dc2626]">{categoryLabel}</span>
                        {project.isDemo && (
                          <>
                            <span className="text-white/40" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-white/75">
                              {t.demoBadge}
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                        {project.title[language]}
                      </h3>

                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/80">
                        {project.shortDescription[language]}
                      </p>

                      <p className="mt-2 font-mono text-[11px] text-white/65">
                        {project.technologies.join(' · ')}
                      </p>

                      {/* SnapFolio Round Action Links */}
                      <div className="mt-4 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          aria-label={`${t.viewProject}: ${project.title[language]}`}
                          className="inline-flex h-10 items-center gap-2 rounded-full bg-[#dc2626] px-4 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#b91c1c] cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <Plus className="h-4 w-4" />
                          <span>{t.viewProject}</span>
                        </button>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${t.github} - ${project.title[language]}`}
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-all hover:-translate-y-0.5 hover:bg-[#dc2626]"
                          >
                            <GitHubIcon className="h-4 w-4" />
                          </a>
                        )}

                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${t.liveDemo} - ${project.title[language]}`}
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-all hover:-translate-y-0.5 hover:bg-[#dc2626]"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* SnapFolio Lightbox / Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#141418] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider">
                  <span className="text-[#dc2626]">
                    {t.filters[selectedProject.category]}
                  </span>
                  {selectedProject.isDemo && (
                    <>
                      <span className="text-white/35" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-white/75">{t.demoBadge}</span>
                    </>
                  )}
                </div>
                <h3
                  id="portfolio-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-white"
                >
                  {selectedProject.title[language]}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={t.closeModal}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#dc2626] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0d]">
              {failedImages[selectedProject.id] || !selectedProject.imageUrl ? (
                <div className="flex h-full w-full items-center justify-center">
                  <Layers className="h-10 w-10 text-[#dc2626]" />
                </div>
              ) : (
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.imageAlt[language]}
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-white/55">
                  {t.overviewLabel}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#b4b8c2]">
                  {selectedProject.fullDescription[language]}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-white/55">
                  {t.highlightsLabel}
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item.en}
                      className="flex items-start gap-2.5 text-sm text-white/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#dc2626]"
                      />
                      <span>{item[language]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-white/55">
                  {t.technologiesLabel}
                </h4>
                <p className="mt-1.5 font-mono text-xs text-white">
                  {selectedProject.technologies.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <span className="text-xs text-white/55">{t.linksNotice}</span>
                <div className="flex items-center gap-3">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#dc2626] hover:text-[#dc2626]"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>{t.github}</span>
                    </a>
                  )}
                  {selectedProject.liveDemoUrl && (
                    <a
                      href={selectedProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#dc2626] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#b91c1c]"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>{t.liveDemo}</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </RevealSection>
  );
}

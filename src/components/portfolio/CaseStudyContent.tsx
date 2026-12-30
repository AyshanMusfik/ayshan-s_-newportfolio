import React, { useState } from 'react';
import { Maximize2, Layers, Activity, Code2, Github, ExternalLink } from 'lucide-react';
import type { Project } from '../../types/project';
import { Lightbox } from './Lightbox';

interface CaseStudyContentProps {
  readonly project: Project;
}

const SectionLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-xs font-bold tracking-widest uppercase text-accent">{children}</h2>
);

const statusStyles: Record<Project['status'], string> = {
  'LIVE IN PRODUCTION': 'border-accent bg-accent/15 text-accent',
  Completed: 'border-accent/40 bg-accent/10 text-accent',
  'In Progress': 'border-white/25 bg-white/5 text-text-primary',
  Concept: 'border-white/15 bg-transparent text-text-secondary',
  'Academic Project': 'border-white/15 bg-transparent text-text-secondary',
};

/**
 * CaseStudyContent — shared body of a project case study.
 * Used by both the gallery modal and the /work/:slug page so the two
 * never drift apart.
 */
export const CaseStudyContent: React.FC<CaseStudyContentProps> = ({ project }) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const features = project.features.length > 0 ? project.features : project.highlights;

  // Detail-page copy is richer than the short card copy, so prefer it and avoid showing the same block twice.
  const sections = project.sections ?? [];
  const overviewSection = sections.find((s) => s.label === 'Project Overview');
  const overviewText = overviewSection?.copy ?? project.overview;
  const narrativeSections = sections.filter((s) => s !== overviewSection);
  const hasRoleSections = narrativeSections.some(
    (s) => s.label === 'My Role' || s.label === 'Development Process'
  );

  return (
    <div className="space-y-16">
      {/* ── Header ── */}
      <div className="space-y-8 border-b border-white/10 pb-12">
        <div className="case-hero-reveal flex flex-wrap items-center gap-4">
          <span className="inline-block border border-accent/40 bg-accent/10 px-3 py-1 text-[11px] font-bold tracking-widest uppercase text-accent">
            {project.category}
          </span>
          <span
            className={`inline-flex items-center gap-2 border px-3 py-1 text-[11px] font-bold tracking-widest uppercase ${
              statusStyles[project.status]
            }`}
          >
            {project.status === 'LIVE IN PRODUCTION' && (
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
            )}
            <span>{project.status}</span>
          </span>
        </div>

        <h1 className="case-hero-reveal font-display text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white leading-none">
          {project.title}
        </h1>

        <p className="case-hero-reveal max-w-3xl text-lg sm:text-xl text-text-secondary font-light leading-relaxed">
          {project.tagline}
        </p>

        <div className="case-hero-reveal grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-white/5 text-xs">
          <div className="space-y-1">
            <span className="flex items-center gap-1.5 text-text-muted uppercase tracking-wider text-[10px]">
              <Layers size={12} className="text-accent" /> Project Type
            </span>
            <p className="font-semibold text-text-primary uppercase tracking-wide">
              {project.projectType}
            </p>
          </div>

          <div className="space-y-1">
            <span className="flex items-center gap-1.5 text-text-muted uppercase tracking-wider text-[10px]">
              <Activity size={12} className="text-accent" /> Status
            </span>
            <p className="font-semibold text-text-primary uppercase tracking-wide">
              {project.status}
            </p>
          </div>

          <div className="space-y-1 col-span-2 sm:col-span-1">
            <span className="flex items-center gap-1.5 text-text-muted uppercase tracking-wider text-[10px]">
              <Code2 size={12} className="text-accent" /> Tech Stack
            </span>
            <p className="font-semibold text-text-primary uppercase tracking-wide">
              {project.tech.join(' • ')}
            </p>
          </div>
        </div>

        {project.externalLinks && project.externalLinks.length > 0 && (
          <div className="case-hero-reveal flex flex-wrap gap-3 pt-2">
            {project.externalLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 px-4 py-2 text-xs font-semibold tracking-widest uppercase text-text-primary hover:border-accent hover:text-accent transition-colors"
              >
                {link.type === 'github' ? <Github size={13} /> : <ExternalLink size={13} />}
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        )}
      </div>

      {/* ── Overview / Role / Process ── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
        <div className="md:col-span-3 case-reveal">
          <SectionLabel>Overview</SectionLabel>
        </div>
        <div className="md:col-span-9 space-y-10">
          <p className="case-reveal max-w-3xl text-base sm:text-lg text-text-secondary leading-relaxed">
            {overviewText}
          </p>

          {!hasRoleSections && (
          <div className="case-reveal grid grid-cols-1 sm:grid-cols-2 gap-px border border-white/10 bg-white/10">
            <div className="bg-black p-6 space-y-2">
              <span className="text-[10px] font-bold tracking-widest uppercase text-text-muted">
                My Role
              </span>
              <p className="text-sm text-text-secondary leading-relaxed">{project.role}</p>
            </div>
            <div className="bg-black p-6 space-y-2">
              <span className="text-[10px] font-bold tracking-widest uppercase text-text-muted">
                Development Process
              </span>
              <p className="text-sm text-text-secondary leading-relaxed">{project.process}</p>
            </div>
          </div>
          )}
        </div>
      </div>

      {/* ── Features ── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 border-t border-white/10 pt-12">
        <div className="md:col-span-3 case-reveal">
          <SectionLabel>Key Features</SectionLabel>
        </div>
        <div className="md:col-span-9 case-reveal">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-px border border-white/10 bg-white/10">
            {features.map((feature) => (
              <li
                key={feature}
                className="bg-black p-5 flex items-start gap-3 text-sm text-text-primary hover:bg-surface-secondary transition-colors"
              >
                <span className="text-accent mt-1.5 shrink-0 text-[8px]">■</span>
                <span className="leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Narrative sections (requirement, challenges, outcome ...) ── */}
      {narrativeSections.length > 0 && (
        <div className="border-t border-white/10">
          {narrativeSections.map((section) => (
            <div
              key={section.label}
              className="case-reveal grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-16 py-10 border-b border-white/10"
            >
              <div className="md:col-span-3">
                <SectionLabel>{section.label}</SectionLabel>
              </div>
              <div className="md:col-span-9 max-w-3xl space-y-3">
                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white">
                  {section.title}
                </h3>
                <p className="text-base text-text-secondary leading-relaxed">{section.copy}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── User flows ── */}
      {project.flows && project.flows.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-3 case-reveal">
            <SectionLabel>User Flow</SectionLabel>
            <p className="text-xs text-text-muted mt-2">Customer, admin, and rider journeys</p>
          </div>
          <div className="md:col-span-9 space-y-6">
            {project.flows.map((flow) => (
              <div key={flow.role} className="case-reveal border border-white/10 bg-surface-secondary p-6">
                <p className="font-display text-sm font-bold uppercase tracking-tight text-white mb-4">
                  {flow.role}
                </p>
                <ol className="flex flex-wrap items-center gap-2">
                  {flow.steps.map((step, i) => (
                    <li key={step} className="flex items-center gap-2">
                      <span className="border border-white/15 px-3 py-1.5 text-xs text-text-primary">
                        {step}
                      </span>
                      {i < flow.steps.length - 1 && (
                        <span className="text-accent text-xs" aria-hidden="true">
                          /
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Planning & solutions ── */}
      {[
        { label: 'Challenges & Planning', items: project.plans },
        { label: 'Solutions', items: project.solutions },
      ].map(
        ({ label, items }) =>
          items &&
          items.length > 0 && (
            <div key={label} className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
              <div className="md:col-span-3 case-reveal">
                <SectionLabel>{label}</SectionLabel>
              </div>
              <div className="md:col-span-9 case-reveal grid grid-cols-1 sm:grid-cols-2 gap-px border border-white/10 bg-white/10">
                {items.map((item) => (
                  <div key={item.title} className="bg-black p-6 space-y-2">
                    <h3 className="font-display text-base font-bold uppercase tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">{item.copy}</p>
                  </div>
                ))}
              </div>
            </div>
          )
      )}

      {/* ── Technologies ── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 border-t border-white/10 pt-12">
        <div className="md:col-span-3 case-reveal">
          <SectionLabel>Technologies Used</SectionLabel>
        </div>
        <div className="md:col-span-9 flex flex-wrap gap-3">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="case-reveal-fast inline-flex items-center border border-white/15 bg-surface-secondary px-5 py-3 font-display text-sm font-semibold uppercase tracking-tight text-white"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* ── Improvements ── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 border-t border-white/10 pt-12">
        <div className="md:col-span-3 case-reveal">
          <SectionLabel>Next Improvements</SectionLabel>
        </div>
        <div className="md:col-span-9">
          <ul className="space-y-3">
            {project.improvements.map((item) => (
              <li key={item} className="case-reveal-fast flex items-start gap-3 text-sm text-text-secondary">
                <span className="text-accent mt-1 shrink-0 text-xs">+</span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Screenshots (only when real screenshots exist) ── */}
      {project.gallery.length > 0 && (
        <div className="space-y-8 border-t border-white/10 pt-12">
          <div className="case-reveal flex items-end justify-between border-b border-white/10 pb-4">
            <SectionLabel>Screenshots</SectionLabel>
            <span className="text-[11px] text-text-muted uppercase tracking-wider hidden sm:block">
              Click to expand
            </span>
          </div>

          <div className="case-reveal grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {project.gallery.map((media, idx) => (
              <figure
                key={media.id}
                onClick={() => setLightboxIndex(idx)}
                className="group relative cursor-pointer border border-white/10 bg-surface-secondary overflow-hidden transition-all duration-300 hover:border-accent"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/60 flex items-center justify-center p-3">
                  <img
                    src={media.url}
                    alt={media.alt}
                    className="max-h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="inline-flex items-center gap-2 border border-accent bg-black/80 px-4 py-2 text-xs font-bold tracking-widest uppercase text-accent">
                      <Maximize2 size={13} />
                      <span>View Fullscreen</span>
                    </span>
                  </div>
                </div>
                {media.caption && (
                  <figcaption className="border-t border-white/10 px-4 py-3 text-[11px] uppercase tracking-wider text-text-primary">
                    {media.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>

          {lightboxIndex !== null && (
            <Lightbox
              items={project.gallery}
              activeIndex={lightboxIndex}
              onClose={() => setLightboxIndex(null)}
              onIndexChange={setLightboxIndex}
            />
          )}
        </div>
      )}
    </div>
  );
};

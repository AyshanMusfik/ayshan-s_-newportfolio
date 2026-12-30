import React from 'react';
import type { Project } from '../../types/project';

interface ProjectCoverProps {
  readonly project: Project;
  /** Highlights the cover (used for hover state in the gallery) */
  readonly active?: boolean;
  readonly className?: string;
  readonly eager?: boolean;
  /** Lift the tech chips to clear floating gallery controls at the bottom of the screen */
  readonly reserveBottom?: boolean;
}

/**
 * ProjectCover — shows the project's real cover image when one exists,
 * otherwise a generated typographic cover so every project still has a
 * strong visual in the gallery. Add `coverImage` to a project in
 * data/projects.ts and this component switches to the image automatically.
 */
export const ProjectCover: React.FC<ProjectCoverProps> = ({
  project,
  active = false,
  className = '',
  eager = false,
  reserveBottom = false,
}) => {
  if (project.coverImage) {
    return (
      <img
        src={project.coverImage.src}
        alt={project.coverImage.alt}
        className={`h-full w-full object-cover transition-all duration-700 ease-out ${
          active ? 'scale-105 brightness-110' : 'scale-100 brightness-95'
        } ${className}`}
        loading={eager ? 'eager' : 'lazy'}
      />
    );
  }

  const mark = project.coverMark ?? project.title.slice(0, 2).toUpperCase();

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#050505] ${className}`}
      style={{ containerType: 'size' }}
      role="img"
      aria-label={`${project.title} — ${project.projectType}`}
    >
      {/* Blueprint grid */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: active ? 1 : 0.6,
          backgroundImage:
            'linear-gradient(rgba(198,255,0,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(198,255,0,0.07) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
        aria-hidden="true"
      />

      {/* Oversized mark */}
      <div
        className="absolute inset-0 flex items-center justify-center select-none"
        aria-hidden="true"
      >
        <span
          className="font-display font-black uppercase leading-none transition-all duration-500"
          style={{
            fontSize: `clamp(2.5rem, ${mark.length > 3 ? 30 : 46}cqmin, 11rem)`,
            letterSpacing: '-0.04em',
            color: active ? 'rgba(198,255,0,0.16)' : 'transparent',
            WebkitTextStroke: active
              ? '1.5px rgba(198,255,0,0.9)'
              : '1.5px rgba(255,255,255,0.28)',
          }}
        >
          {mark}
        </span>
      </div>

      {/* Status — top left */}
      <div className="absolute left-5 top-5 flex items-center gap-2 pt-12 lg:pt-14">
        <span
          className={`h-1.5 w-1.5 rounded-full bg-accent ${
            project.status === 'LIVE IN PRODUCTION' ? 'animate-pulse' : ''
          }`}
        />
        <span
          className={`text-[10px] font-semibold uppercase tracking-widest ${
            project.status === 'LIVE IN PRODUCTION' ? 'text-accent' : 'text-text-secondary'
          }`}
        >
          {project.status}
        </span>
      </div>

      {/* Tech — bottom left */}
      <div
        className={`absolute left-5 right-5 flex flex-wrap gap-1.5 ${
          reserveBottom ? 'bottom-16' : 'bottom-5'
        }`}
      >
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="border border-white/15 bg-black/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-text-secondary"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};

import React, { useEffect, useRef } from 'react';
import { X, ArrowLeft, ArrowRight } from 'lucide-react';
import type { Project } from '../../types/project';
import { CaseStudyContent } from './CaseStudyContent';
import { useCaseStudyReveal } from '../../hooks/useCaseStudyReveal';

interface ProjectDetailModalProps {
  readonly project: Project;
  readonly allProjects: readonly Project[];
  readonly onClose: () => void;
  readonly onSelectProject: (project: Project) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  allProjects,
  onClose,
  onSelectProject,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : allProjects[allProjects.length - 1];
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : allProjects[0];

  // Lock body scroll while modal is active
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // Smoothly scroll modal back to top when switching projects
  useEffect(() => {
    const container = modalRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    container.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, [project.slug]);

  useCaseStudyReveal({
    containerRef: contentRef,
    scrollerRef: modalRef,
    dependencyKey: project.slug,
  });

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.querySelector('[data-lightbox]')) return; // Lightbox handles its own keys
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && prevProject) onSelectProject(prevProject);
      if (e.key === 'ArrowRight' && nextProject) onSelectProject(nextProject);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextProject, onClose, onSelectProject, prevProject]);

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} — Case Study`}
      className="fixed inset-0 z-50 overflow-y-auto bg-black text-text-primary animate-fadeIn"
      data-lenis-prevent
    >
      {/* Sticky Editorial Navigation Bar */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-white/10 bg-black/90 backdrop-blur-md px-6 py-4 md:px-12">
        <button
          type="button"
          onClick={onClose}
          className="group flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-text-secondary hover:text-accent transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
          aria-label="Return to project gallery"
        >
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
          <span>Back to Projects</span>
        </button>

        {/* Project Index */}
        <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase">
          <span className="text-accent font-bold">
            {String(project.order || currentIndex + 1).padStart(2, '0')}
          </span>
          <span className="text-text-muted">/</span>
          <span className="text-text-muted">{String(allProjects.length).padStart(2, '0')}</span>
        </div>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="group flex h-9 w-9 items-center justify-center border border-white/15 bg-white/5 text-text-secondary hover:border-accent hover:text-accent hover:bg-accent/10 transition-all focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
          aria-label="Close project view"
        >
          <X size={16} className="transition-transform group-hover:rotate-90" />
        </button>
      </header>

      {/* Main Content Container */}
      <div
        ref={contentRef}
        className="mx-auto max-w-6xl px-6 py-12 md:px-12 md:py-16 space-y-16"
      >
        <CaseStudyContent key={project.slug} project={project} />

        {/* Previous / Next Project Switcher Footer */}
        <nav
          aria-label="Project switcher"
          className="case-reveal border-t border-white/10 pt-12 grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {prevProject && (
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="group flex flex-col items-start border border-white/10 bg-surface-secondary p-6 text-left transition-all duration-300 hover:border-accent hover:bg-surface-elevated"
            >
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase text-text-muted group-hover:text-accent mb-2">
                <ArrowLeft size={12} className="transition-transform group-hover:-translate-x-1" />
                <span>Previous Project</span>
              </span>
              <span className="font-display text-lg sm:text-xl font-bold uppercase text-white group-hover:text-accent transition-colors">
                {prevProject.title}
              </span>
              <span className="text-xs text-text-muted uppercase tracking-wider mt-1">
                {prevProject.category}
              </span>
            </button>
          )}

          {nextProject && (
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="group flex flex-col items-end border border-white/10 bg-surface-secondary p-6 text-right transition-all duration-300 hover:border-accent hover:bg-surface-elevated sm:col-start-2"
            >
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase text-text-muted group-hover:text-accent mb-2">
                <span>Next Project</span>
                <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
              </span>
              <span className="font-display text-lg sm:text-xl font-bold uppercase text-white group-hover:text-accent transition-colors">
                {nextProject.title}
              </span>
              <span className="text-xs text-text-muted uppercase tracking-wider mt-1">
                {nextProject.category}
              </span>
            </button>
          )}
        </nav>
      </div>
    </div>
  );
};

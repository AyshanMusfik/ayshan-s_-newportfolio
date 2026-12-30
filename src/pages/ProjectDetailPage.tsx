import React, { useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { projects, getProjectBySlug } from '../data/projects';
import { CaseStudyContent } from '../components/portfolio/CaseStudyContent';
import { useCaseStudyReveal } from '../hooks/useCaseStudyReveal';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const containerRef = useRef<HTMLDivElement>(null);
  const project = slug ? getProjectBySlug(slug) : undefined;

  useCaseStudyReveal({
    containerRef,
    dependencyKey: slug ?? '',
  });

  if (!project) {
    return (
      <div className="site-container pt-40 pb-32 text-center space-y-6">
        <h1 className="font-display text-3xl font-bold uppercase text-text-primary">
          Project Not Found
        </h1>
        <p className="text-text-secondary text-sm">
          The requested project "{slug}" could not be found.
        </p>
        <Link
          to="/work"
          className="inline-flex items-center gap-2 border border-accent bg-accent px-6 py-3 text-xs font-bold uppercase tracking-wider text-black hover:bg-accent-hover transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to All Projects</span>
        </Link>
      </div>
    );
  }

  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1];
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : projects[0];

  return (
    <div className="w-full pt-28 pb-24 min-h-screen bg-black text-text-primary">
      <div ref={containerRef} className="site-container space-y-16 max-w-6xl">
        {/* Breadcrumb / Back Link */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6">
          <Link
            to="/work"
            className="group inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-text-secondary hover:text-accent transition-colors"
          >
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
            <span>Back to All Projects</span>
          </Link>

          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-text-muted uppercase">
            <span className="text-accent font-bold">
              {String(project.order || currentIndex + 1).padStart(2, '0')}
            </span>
            <span>/</span>
            <span>{String(projects.length).padStart(2, '0')}</span>
          </div>
        </div>

        <CaseStudyContent key={project.slug} project={project} />

        {/* Previous / Next Project Switcher Footer */}
        <nav
          aria-label="Project switcher"
          className="case-reveal border-t border-white/10 pt-12 grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {prevProject && (
            <Link
              to={`/work/${prevProject.slug}`}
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
            </Link>
          )}

          {nextProject && (
            <Link
              to={`/work/${nextProject.slug}`}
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
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
};

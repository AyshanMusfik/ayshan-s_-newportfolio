import type React from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface UseCaseStudyRevealOptions {
  readonly containerRef: React.RefObject<HTMLDivElement | null>;
  /** Custom overflow scroll container (used inside ProjectDetailModal). Defaults to window. */
  readonly scrollerRef?: React.RefObject<HTMLDivElement | null>;
  /** Re-runs and reverts animations when the active project changes. */
  readonly dependencyKey: string;
}

/**
 * Applies subtle bottom-to-top GSAP reveal animations matching AboutPage's
 * `about-reveal` pattern, scoped to a case study container and optional custom scroller.
 */
export const useCaseStudyReveal = ({
  containerRef,
  scrollerRef,
  dependencyKey,
}: UseCaseStudyRevealOptions) => {
  useGSAP(
    (_context, contextSafe) => {
      const container = containerRef.current;
      if (!container) return;

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) {
        gsap.set(['.case-hero-reveal', '.case-reveal', '.case-reveal-fast'], {
          opacity: 1,
          y: 0,
          clearProps: 'all',
        });
        return;
      }

      gsap.set('.case-hero-reveal', { opacity: 0, y: 24 });
      gsap.set('.case-reveal', { opacity: 0, y: 32 });
      gsap.set('.case-reveal-fast', { opacity: 0, y: 20 });

      // Hero header reveals immediately on open / project switch
      gsap.to('.case-hero-reveal', {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.06,
        ease: 'power3.out',
        delay: 0.05,
      });

      const scroller = scrollerRef?.current ?? undefined;
      let triggersCreated = false;

      const setupScrollReveals = contextSafe?.(() => {
        if (triggersCreated || !containerRef.current) return;
        triggersCreated = true;

        gsap.utils.toArray<Element>('.case-reveal', containerRef.current).forEach((el) => {
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              scroller,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          });
        });

        gsap.utils.toArray<Element>('.case-reveal-fast', containerRef.current).forEach((el) => {
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              scroller,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          });
        });

        ScrollTrigger.refresh();
      });

      // Wait for smooth scroll-to-top inside the modal before attaching ScrollTriggers
      // so lower sections don't fire prematurely while scrolling back up.
      if (scroller && scroller.scrollTop > 2) {
        let fallbackTimer: number | undefined;

        const finishAndAttach = () => {
          scroller.removeEventListener('scroll', onScroll);
          scroller.removeEventListener('scrollend', onScrollEnd);
          if (fallbackTimer !== undefined) {
            window.clearTimeout(fallbackTimer);
          }
          setupScrollReveals?.();
        };

        const onScroll = () => {
          if (scroller.scrollTop <= 2) {
            finishAndAttach();
          }
        };

        const onScrollEnd = () => {
          finishAndAttach();
        };

        scroller.addEventListener('scroll', onScroll, { passive: true });
        scroller.addEventListener('scrollend', onScrollEnd, { passive: true });
        fallbackTimer = window.setTimeout(finishAndAttach, 650);

        return () => {
          scroller.removeEventListener('scroll', onScroll);
          scroller.removeEventListener('scrollend', onScrollEnd);
          if (fallbackTimer !== undefined) {
            window.clearTimeout(fallbackTimer);
          }
        };
      }

      setupScrollReveals?.();
      return undefined;
    },
    { scope: containerRef, dependencies: [dependencyKey], revertOnUpdate: true }
  );
};

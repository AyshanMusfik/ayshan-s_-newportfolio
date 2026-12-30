import React, { useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollToTop } from '../../hooks/useSmoothScroll';

gsap.registerPlugin(ScrollTrigger);

export const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  // Reset scroll before child route components run their layout/GSAP setup
  useLayoutEffect(() => {
    scrollToTop();
  }, [pathname]);

  // Refresh ScrollTrigger after the new route paints
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(rafId);
  }, [pathname]);

  return null;
};

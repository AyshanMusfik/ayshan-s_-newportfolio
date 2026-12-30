import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Mail, Phone, Check } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { profileData } from '../data/profile';
import { SocialLinks } from '../components/ui/SocialLinks';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const AboutPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // ── GSAP scroll-triggered reveals ──────────────────────────────────────────
  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) {
        gsap.set('.about-reveal', { opacity: 1, y: 0, clearProps: 'all' });
        return;
      }

      // Initial hidden states
      gsap.set('.about-headline-word', { yPercent: 110, opacity: 0 });
      gsap.set('.about-portrait', { opacity: 0, scale: 1.04 });
      gsap.set('.about-reveal', { opacity: 0, y: 32 });
      gsap.set('.about-reveal-fast', { opacity: 0, y: 20 });

      // Hero headline entrance
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.to('.about-headline-word', {
        yPercent: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.08,
        delay: 0.15,
      }).to(
        '.about-portrait',
        { opacity: 1, scale: 1, duration: 1.0, ease: 'power3.out' },
        '-=0.6'
      );

      // Scroll-triggered reveals
      gsap.utils.toArray<Element>('.about-reveal').forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        });
      });

      gsap.utils.toArray<Element>('.about-reveal-fast').forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="bg-black text-text-primary">

      {/* ═══════════════════════════════════════════════════════════════════════
          HERO — Oversized headline + portrait composition
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex flex-col justify-end pb-16 pt-32 overflow-hidden">
        {/* Background portrait — right-side composition */}
        <div
          className="about-portrait absolute inset-0 pointer-events-none select-none"
          aria-hidden="true"
        >
          <img
            src={profileData.profilePhotoPath}
            alt={`${profileData.fullName} — ${profileData.roleTitle}`}
            className="absolute right-0 top-0 h-full w-full sm:w-[70%] lg:w-[58%] object-cover object-top opacity-80 sm:opacity-95"
            loading="eager"
          />
          {/* Left gradient — text readability */}
          <div
            className="absolute inset-y-0 left-0 w-full"
            style={{
              background:
                'linear-gradient(to right, #000000 35%, rgba(0,0,0,0.80) 60%, rgba(0,0,0,0.20) 85%, transparent 100%)',
            }}
          />
          {/* Bottom fade */}
          <div
            className="absolute inset-x-0 bottom-0"
            style={{
              height: '14rem',
              background:
                'linear-gradient(to top, #000000 20%, rgba(0,0,0,0.6) 60%, transparent 100%)',
            }}
          />
          {/* Top fade under nav */}
          <div
            className="absolute inset-x-0 top-0"
            style={{
              height: '8rem',
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, transparent 100%)',
            }}
          />
        </div>

        {/* Foreground text */}
        <div className="relative z-10 site-container">
          {/* Availability badge */}
          <div className="about-reveal-fast flex items-center gap-2.5 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span className="text-[11px] font-semibold tracking-widest text-text-secondary uppercase">
              {profileData.availability.message}
            </span>
          </div>

          {/* Oversized headline */}
          <div aria-label={profileData.bioHeadline}>
            {profileData.bioHeadline.split(' ').map((word, i) => (
              <div key={i} className="overflow-hidden" style={{ paddingBottom: '0.04em' }}>
                <span
                  className="about-headline-word block font-display font-black uppercase text-text-primary"
                  style={{
                    fontSize: 'clamp(2.8rem, 6.5vw, 7rem)',
                    lineHeight: '0.93',
                    letterSpacing: '-0.03em',
                  }}
                >
                  {word}
                </span>
              </div>
            ))}
          </div>

          {/* Name + Title */}
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <div>
              <p className="text-xs font-mono tracking-widest uppercase text-text-muted mb-1">
                {profileData.roleTitle}
              </p>
              <p className="font-display text-xl font-bold uppercase text-white">
                {profileData.fullName}
              </p>
            </div>
            <div className="h-8 w-px bg-white/15 hidden sm:block" />
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <MapPin size={14} className="text-accent shrink-0" />
              <span>{profileData.location}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          BIO — Introduction + quick facts
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 border-t border-white/10">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
            <div className="md:col-span-3">
              <span className="about-reveal text-[11px] font-bold tracking-widest uppercase text-accent block">
                About
              </span>
            </div>
            <div className="md:col-span-9 space-y-10">
              {profileData.bioIntro.split('\n\n').map((para, i) => (
                <p
                  key={i}
                  className="about-reveal text-base sm:text-lg text-text-secondary leading-relaxed font-normal"
                >
                  {para}
                </p>
              ))}

              <dl className="about-reveal grid grid-cols-2 gap-px border border-white/10 bg-white/10">
                {[
                  { label: 'Name', value: profileData.fullName },
                  { label: 'Role', value: profileData.roleTitle },
                  { label: 'Location', value: profileData.location },
                  { label: 'Specialization', value: profileData.specialization },
                ].map((fact) => (
                  <div key={fact.label} className="bg-black p-5">
                    <dt className="text-[10px] font-bold tracking-widest uppercase text-text-muted mb-2">
                      {fact.label}
                    </dt>
                    <dd className="text-sm font-semibold text-text-primary">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          STATS
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="border-t border-white/10 bg-[#030303]">
        <div className="site-container">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {profileData.stats.map((stat) => (
              <div
                key={stat.label}
                className="about-reveal-fast border-white/10 py-12 pr-6 md:pl-8 md:first:pl-0 md:border-r last:border-r-0"
              >
                <p
                  className="font-display font-black text-white"
                  style={{ fontSize: 'clamp(2.25rem, 4.5vw, 4rem)', letterSpacing: '-0.03em', lineHeight: 1 }}
                >
                  {stat.value}
                </p>
                <p className="mt-3 text-[11px] font-semibold tracking-widest uppercase text-text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          TECH STACK
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 border-t border-white/10">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-12">
            <div className="md:col-span-3">
              <span className="about-reveal text-[11px] font-bold tracking-widest uppercase text-accent block">
                Tech Stack
              </span>
            </div>
            <div className="md:col-span-9">
              <p className="about-reveal text-sm text-text-muted leading-relaxed max-w-lg">
                A focused toolkit for building modern web applications, responsive interfaces, and
                business systems.
              </p>
            </div>
          </div>

          <div>
            {profileData.skillCategories.map((category) => (
              <div key={category.id} className="about-reveal border-t border-white/10 last:border-b">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-8 hover:bg-white/[0.02] transition-colors duration-300">
                  <div className="md:col-span-3">
                    <h3 className="font-display text-xl font-bold uppercase tracking-tight text-white">
                      {category.title}
                    </h3>
                  </div>
                  <div className="md:col-span-4">
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                  <div className="md:col-span-5 flex flex-wrap gap-3">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="group inline-flex items-center gap-2.5 border border-white/10 bg-[#080808] px-4 py-2.5 transition-colors duration-300 hover:border-accent/40"
                      >
                        <img
                          src={skill.icon}
                          alt=""
                          width={18}
                          height={18}
                          loading="lazy"
                          className={`h-[18px] w-[18px] ${skill.name === 'GitHub' ? 'invert' : ''}`}
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                        <span className="font-display text-xs font-semibold uppercase tracking-tight text-white group-hover:text-accent transition-colors">
                          {skill.name}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SERVICES
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 border-t border-white/10 bg-[#030303]">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-12">
            <div className="md:col-span-3">
              <span className="about-reveal text-[11px] font-bold tracking-widest uppercase text-accent block">
                Services
              </span>
            </div>
            <div className="md:col-span-9">
              <p className="about-reveal text-sm text-text-muted leading-relaxed max-w-lg">
                Digital services for teams and growing businesses.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px border border-white/10 bg-white/10 overflow-hidden">
            {profileData.services.map((service) => (
              <div
                key={service.id}
                className="about-reveal group bg-black hover:bg-[#0A0A0A] transition-colors duration-300 p-8"
              >
                <span className="text-accent text-[10px] font-mono tracking-widest block mb-3 opacity-70">
                  ✦
                </span>
                <h3 className="font-display text-lg font-semibold uppercase tracking-tight text-white group-hover:text-accent transition-colors mb-3">
                  {service.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">{service.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          JOURNEY — timeline
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 border-t border-white/10">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-14">
            <div className="md:col-span-3">
              <span className="about-reveal text-[11px] font-bold tracking-widest uppercase text-accent block">
                Experience
              </span>
            </div>
            <div className="md:col-span-9">
              <p className="about-reveal text-sm text-text-muted">
                Education, startup building, client work, and full-stack development focus.
              </p>
            </div>
          </div>

          <div>
            {profileData.timeline.map((item, idx) => (
              <div
                key={item.id}
                className="about-reveal group border-t border-white/10 last:border-b last:border-white/10"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-8 md:py-10 hover:bg-white/[0.02] transition-colors duration-300 cursor-default">
                  <div className="md:col-span-3 flex md:flex-col gap-4 md:gap-2">
                    <span className="text-[10px] font-mono text-accent font-bold tracking-widest">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[11px] text-text-muted tracking-wide font-mono">
                      {item.year}
                    </span>
                  </div>
                  <div className="md:col-span-5">
                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <div className="md:col-span-4">
                    <p className="text-sm text-text-secondary leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          ACHIEVEMENTS
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 border-t border-white/10 bg-[#030303]">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-12">
            <div className="md:col-span-3">
              <span className="about-reveal text-[11px] font-bold tracking-widest uppercase text-accent block">
                Achievements
              </span>
            </div>
            <div className="md:col-span-9">
              <p className="about-reveal text-sm text-text-muted leading-relaxed max-w-lg">
                Key milestones from my software engineering and development journey.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px border border-white/10 bg-white/10 overflow-hidden">
            {profileData.achievements.map((item) => (
              <div
                key={item.id}
                className="about-reveal group bg-black hover:bg-[#0A0A0A] transition-colors duration-300 p-7"
              >
                <h3 className="font-display text-base font-semibold uppercase tracking-tight text-white group-hover:text-accent transition-colors mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          AVAILABLE FOR
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 border-t border-white/10">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-10">
            <div className="md:col-span-3">
              <span className="about-reveal text-[11px] font-bold tracking-widest uppercase text-accent block">
                Available For
              </span>
            </div>
            <div className="md:col-span-9" />
          </div>
          <div className="flex flex-wrap gap-3">
            {profileData.availableFor.map((item) => (
              <span
                key={item}
                className="about-reveal-fast inline-flex items-center gap-2.5 border border-white/12 bg-black hover:border-accent/50 hover:bg-accent/5 px-5 py-3 text-xs font-semibold tracking-widest uppercase text-text-secondary hover:text-accent transition-all duration-300 cursor-default"
              >
                <Check size={13} className="text-accent" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          CTA — Let's build something
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-24 border-t border-white/10 bg-[#030303]">
        <div className="site-container text-center space-y-8">
          <div className="overflow-hidden">
            <p
              className="about-reveal font-display font-black uppercase text-text-primary"
              style={{
                fontSize: 'clamp(2rem, 5vw, 5.5rem)',
                lineHeight: '0.95',
                letterSpacing: '-0.03em',
              }}
            >
              LET&rsquo;S BUILD SOMETHING USEFUL.
            </p>
          </div>
          <p className="about-reveal text-sm text-text-secondary max-w-md mx-auto leading-relaxed">
            Reach out for POS systems, ERP workflows, Laravel &amp; Next.js web applications, or
            long-term technical support.
          </p>
          <div className="about-reveal flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase transition-all duration-250 active:scale-[0.98]"
              style={{
                backgroundColor: '#C6FF00',
                color: '#000000',
                padding: '0.85rem 2rem',
                letterSpacing: '0.12em',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = '#d4ff26';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = '#C6FF00';
              }}
            >
              <span>GET IN TOUCH</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 border border-white/20 bg-transparent text-xs font-semibold tracking-widest uppercase text-text-primary hover:border-white/40 hover:bg-white/5 transition-all duration-250"
              style={{ padding: '0.85rem 2rem' }}
            >
              <span>VIEW PROJECTS</span>
            </Link>
            {profileData.cvFilePath && (
              <a
                href={profileData.cvFilePath}
                download={profileData.cvDownloadName}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 bg-transparent text-xs font-semibold tracking-widest uppercase text-text-primary hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-250"
                style={{ padding: '0.85rem 2rem' }}
                aria-label="Download CV PDF"
              >
                <span>DOWNLOAD CV</span>
              </a>
            )}
          </div>

          <div className="about-reveal flex flex-wrap items-center justify-center gap-6 pt-4">
            <a
              href={`mailto:${profileData.email}`}
              className="inline-flex items-center gap-2 text-xs text-text-secondary hover:text-accent transition-colors"
            >
              <Mail size={13} className="text-accent" />
              <span>{profileData.email}</span>
            </a>
            <a
              href={`tel:${profileData.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 text-xs text-text-secondary hover:text-accent transition-colors"
            >
              <Phone size={13} className="text-accent" />
              <span>{profileData.phone}</span>
            </a>
          </div>

          <div className="about-reveal flex justify-center pt-2">
            <SocialLinks size="lg" showLabels />
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;

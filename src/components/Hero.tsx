import React, { Suspense, useEffect, useRef, useState } from 'react';
import { animate, createTimeline, stagger, svg } from 'animejs';
import { ArrowRight, Droplets, Github, Mail, MapPin, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

const FluidHeroBackdrop = React.lazy(() =>
  import('./FluidHeroBackdrop').then((m) => ({ default: m.FluidHeroBackdrop }))
);

const ROLES = [
  'CTO @ Sednium Technologies',
  'Full-Stack & Systems Engineer',
  'Android & Rust Builder',
  'Zero-Knowledge Protocol Author',
];

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const underlineRef = useRef<SVGPathElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [fluidEnabled, setFluidEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReduced && heroRef.current) {
      const items = heroRef.current.querySelectorAll('.hero-stagger');
      const tl = createTimeline({
        defaults: { ease: 'outExpo', duration: 750 },
      });

      tl.add(items, {
        translateY: [18, 0],
        opacity: [0, 1],
        delay: stagger(75),
      });

      if (underlineRef.current) {
        const drawable = svg.createDrawable(underlineRef.current);
        animate(drawable, {
          draw: ['0 0', '0 1'],
          duration: 950,
          delay: 350,
          ease: 'outQuint',
        });
      }
    }

    const roleTimer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3200);

    return () => window.clearInterval(roleTimer);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      className="pt-16 sm:pt-24 md:pt-28 pb-6 sm:pb-8 relative w-full rounded-3xl overflow-hidden"
    >
      {/* Subtle Interactive WebGL Fluid Backdrop */}
      <Suspense fallback={null}>
        <FluidHeroBackdrop enabled={fluidEnabled} />
      </Suspense>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-start gap-4 sm:gap-5 pointer-events-none">
        {/* [1] Status Badge & Fluid Toggle */}
        <div className="hero-stagger w-full flex flex-wrap items-center justify-between gap-2 pointer-events-auto">
          <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-mono font-medium border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm text-slate-700 dark:text-slate-300">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <span className="truncate">~/loid.sednium.com • online</span>
          </div>

          <button
            type="button"
            onClick={() => setFluidEnabled((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-medium border backdrop-blur-sm transition-colors cursor-pointer ${
              fluidEnabled
                ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/20'
                : 'border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
            title="Toggle WebGL fluid background"
          >
            <Droplets className="w-3.5 h-3.5 shrink-0" />
            <span>Fluid: {fluidEnabled ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        {/* [2] Main Heading with Hand-Drawn SVG Underline */}
        <div className="hero-stagger w-full relative group pointer-events-auto">
          <div className="absolute -inset-x-2 -inset-y-1 rounded-2xl bg-gradient-to-r from-blue-600/15 via-cyan-500/15 to-blue-600/15 blur-xl opacity-40 group-hover:opacity-75 transition-opacity duration-500 pointer-events-none" />

          <h1 className="relative text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.15] text-slate-900 dark:text-white">
            <span className="relative inline-block">
              <span className="inline-block bg-gradient-to-r from-slate-900 via-blue-600 via-sky-500 to-slate-900 dark:from-white dark:via-blue-300 dark:via-cyan-300 dark:to-white bg-[length:200%_auto] animate-gradient bg-clip-text text-transparent">
                {PORTFOLIO_DATA.personal.name}
              </span>
              <svg
                viewBox="0 0 320 18"
                fill="none"
                aria-hidden="true"
                className="w-full h-3 sm:h-4 mt-0.5 text-blue-500 dark:text-cyan-400"
                preserveAspectRatio="none"
              >
                <path
                  ref={underlineRef}
                  d="M 4 12 Q 110 2, 220 9 T 316 6"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="ml-3 text-lg sm:text-2xl md:text-3xl font-mono font-semibold text-slate-500 dark:text-slate-400 align-middle">
              (Loid)
            </span>
          </h1>
        </div>

        {/* [3] Rotating Role Strip */}
        <div className="hero-stagger w-full flex flex-wrap items-center gap-2.5 pointer-events-auto">
          <span className="text-sm sm:text-base font-mono text-slate-500 dark:text-slate-400">
            Building as
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-lg text-sm sm:text-base font-semibold bg-blue-500/10 dark:bg-blue-500/15 text-blue-700 dark:text-cyan-300 border border-blue-500/25">
            {ROLES[roleIndex]}
          </span>
        </div>

        {/* [4] Manualized Human Bio */}
        <div className="hero-stagger w-full pointer-events-auto">
          <p className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {PORTFOLIO_DATA.personal.bio}
          </p>
        </div>

        {/* [5] CTA Buttons */}
        <div className="hero-stagger w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2 pointer-events-auto">
          <MagneticButton
            onClick={() => scrollTo('projects')}
            maxDistance={14}
            pullFactor={0.3}
            className="group relative overflow-hidden inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-sm shadow-md hover:shadow-xl hover:shadow-blue-500/20 dark:hover:shadow-blue-500/10 transition-shadow min-h-[48px] w-full sm:w-auto"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 dark:via-slate-900/15 to-transparent" />
            <span className="relative z-10">Explore Work</span>
            <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-1.5" />
          </MagneticButton>

          <MagneticButton
            onClick={() => scrollTo('contact')}
            maxDistance={12}
            pullFactor={0.25}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-100/90 dark:hover:bg-slate-800/90 font-medium text-sm transition-colors shadow-sm min-h-[48px] w-full sm:w-auto"
          >
            <span>Get in Touch</span>
          </MagneticButton>
        </div>

        {/* [6] Direct Links & Location Metadata Strip */}
        <div className="hero-stagger w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 sm:pt-6 border-t border-slate-200/80 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400 mt-2 sm:mt-4 pointer-events-auto">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 shrink-0 text-slate-400" />
              <span>{PORTFOLIO_DATA.personal.location}</span>
            </span>
            <span aria-hidden="true" className="text-slate-400">•</span>
            <span>S.H.I.E.L.D. Co-Author</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-6">
            <a
              href={PORTFOLIO_DATA.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm hover:text-slate-900 dark:hover:text-white transition-colors min-h-[38px]"
            >
              <Github className="w-4 h-4 text-slate-600 dark:text-slate-300 shrink-0" />
              <span>GitHub</span>
            </a>

            <a
              href={PORTFOLIO_DATA.personal.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm hover:text-slate-900 dark:hover:text-white transition-colors min-h-[38px]"
            >
              <Send className="w-4 h-4 text-sky-500 shrink-0" />
              <span>Telegram</span>
            </a>

            <a
              href={PORTFOLIO_DATA.personal.emailLink}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm hover:text-slate-900 dark:hover:text-white transition-colors min-h-[38px]"
            >
              <Mail className="w-4 h-4 text-blue-500 shrink-0" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

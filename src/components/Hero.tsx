import React, { useEffect, useRef, useState } from 'react';
import { animate, svg } from 'animejs';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Github, Mail, MapPin, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

const ROLES = [
  'CTO @ Sednium Technologies',
  'Android & Rust Builder',
  'Kotlin & Jetpack Compose Architect',
  'Zero-Knowledge Protocol Author',
  'Full-Stack & Systems Engineer',
];

const LOID_ASCII_ART = [
  '██╗      ██████╗ ██╗██████╗ ',
  '██║     ██╔═══██╗██║██╔══██╗',
  '██║     ██║   ██║██║██║  ██║',
  '██║     ██║   ██║██║██║  ██║',
  '███████╗╚██████╔╝██║██████╔╝',
  '╚══════╝ ╚═════╝ ╚═╝╚═════╝ ',
].join('\n');

const heroItemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: (step: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.36,
      delay: step * 0.04,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export const Hero: React.FC = () => {
  const underlineRef = useRef<SVGPathElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!shouldReduceMotion && underlineRef.current) {
      const drawable = svg.createDrawable(underlineRef.current);
      animate(drawable, {
        draw: ['0 0', '0 1'],
        duration: 820,
        delay: 220,
        ease: 'outQuint',
      });
    }

    const roleTimer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3200);

    return () => window.clearInterval(roleTimer);
  }, [shouldReduceMotion]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = el.getBoundingClientRect().top + window.pageYOffset - 70;
      window.scrollTo({ top: offset, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  const initialVariant = shouldReduceMotion ? false : 'hidden';

  return (
    <section className="pt-12 sm:pt-16 pb-4 sm:pb-8 relative w-full flex flex-col justify-center items-start text-left">
      <div className="relative z-10 w-full flex flex-col items-start gap-4 sm:gap-5">

        {/* [1] Unboxed LOID ASCII Wordmark (centered on mobile, grid-aligned left on sm+ desktop) */}
        <motion.div
          custom={0}
          initial={initialVariant}
          animate="visible"
          variants={heroItemVariants}
          className="w-full flex justify-center sm:justify-start py-1 sm:py-2"
        >
          <pre
            role="img"
            aria-label="Loid — Ankush Das developer wordmark"
            style={{ lineHeight: 1.05 }}
            className="font-ascii ascii-shine-text text-[13.5px] sm:text-[18px] md:text-[21px] font-bold tracking-normal whitespace-pre select-none m-0 text-left"
          >
            {LOID_ASCII_ART}
          </pre>
        </motion.div>

        {/* [2] Main Heading: Ankush Das (Loid) with Hand-Drawn SVG Underline */}
        <motion.div
          custom={1}
          initial={initialVariant}
          animate="visible"
          variants={heroItemVariants}
          className="w-full relative group"
        >
          <h1 className="relative text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.12] text-slate-900 dark:text-white pb-1">
            <span className="relative inline-block pb-2 sm:pb-3">
              <span className="inline-block bg-gradient-to-r from-[#0b1120] via-blue-700 to-cyan-600 dark:from-white dark:via-sky-300 dark:to-cyan-400 bg-clip-text text-transparent">
                {PORTFOLIO_DATA.personal.name}
              </span>
              <svg
                viewBox="0 0 320 18"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute left-0 bottom-0 w-full h-2.5 sm:h-3 text-blue-600 dark:text-cyan-400"
                preserveAspectRatio="none"
              >
                <path
                  ref={underlineRef}
                  d="M 4 12 Q 110 2, 220 9 T 316 6"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  vectorEffect="non-scaling-stroke"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="ml-2.5 sm:ml-3.5 font-mono text-xl sm:text-2xl md:text-3xl font-normal text-slate-400 dark:text-slate-500 align-baseline whitespace-nowrap">
              (Loid)
            </span>
          </h1>
        </motion.div>

        {/* [3] Rotating Role Strip */}
        <motion.div
          custom={2}
          initial={initialVariant}
          animate="visible"
          variants={heroItemVariants}
          className="w-full flex items-center justify-start gap-2.5 sm:gap-3 min-h-[2rem]"
        >
          <span className="text-xs sm:text-base font-mono text-slate-500 dark:text-slate-400 shrink-0">
            Building as
          </span>
          <span
            aria-hidden="true"
            className="h-4 w-px bg-slate-300 dark:bg-slate-700 shrink-0"
          />
          <div className="relative h-7 sm:h-8 overflow-hidden flex items-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={ROLES[roleIndex]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="block text-[13px] sm:text-base font-semibold text-blue-600 dark:text-cyan-400 whitespace-nowrap truncate"
              >
                {ROLES[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* [4] Bio */}
        <motion.div
          custom={3}
          initial={initialVariant}
          animate="visible"
          variants={heroItemVariants}
          className="w-full"
        >
          <p className="text-[15px] sm:text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            Started writing and compiling code on a phone in Termux. Now I build fast web apps, Android tools, and backend systems at Sednium — keeping things lean and close to the metal.
          </p>
        </motion.div>

        {/* [5] Action Buttons: Stacked full-width on mobile, clean horizontal row on sm+ */}
        <motion.div
          custom={4}
          initial={initialVariant}
          animate="visible"
          variants={heroItemVariants}
          className="w-full sm:w-auto flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2"
        >
          <MagneticButton
            onClick={() => scrollTo('projects')}
            maxDistance={4}
            pullFactor={0.12}
            className="group relative overflow-hidden inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-[#0b1120] hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 font-semibold text-sm sm:text-base shadow-md hover:shadow-xl hover:shadow-slate-900/15 dark:hover:shadow-white/10 transition-all min-h-[54px] w-full sm:w-auto sm:min-w-[200px] whitespace-nowrap"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/20 dark:via-slate-900/10 to-transparent" />
            <span className="relative z-10">Explore Work</span>
            <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-1 shrink-0" />
          </MagneticButton>

          <MagneticButton
            onClick={() => scrollTo('contact')}
            maxDistance={4}
            pullFactor={0.1}
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white dark:bg-[#0f121a] text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 hover:border-blue-400/60 dark:hover:border-cyan-400/50 hover:bg-slate-50 dark:hover:bg-slate-900 font-semibold text-sm sm:text-base transition-colors shadow-sm min-h-[54px] w-full sm:w-auto sm:min-w-[180px] whitespace-nowrap"
          >
            <span>Get in Touch</span>
          </MagneticButton>
        </motion.div>

        {/* [6] Location & Direct Links Strip */}
        <motion.div
          custom={5}
          initial={initialVariant}
          animate="visible"
          variants={heroItemVariants}
          className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-5 sm:pt-6 border-t border-slate-200/80 dark:border-slate-800/80 text-sm text-slate-600 dark:text-slate-400 mt-1 sm:mt-2"
        >
          <div className="flex flex-wrap items-center justify-start gap-2.5 text-xs font-mono text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 shrink-0 text-slate-400 dark:text-slate-500" />
              <span>West Bengal, India</span>
            </span>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">•</span>
            <span>S.H.I.E.L.D. Co-Author</span>
          </div>

          <div className="flex flex-wrap items-center justify-start sm:justify-end gap-4 sm:gap-6">
            <a
              href={PORTFOLIO_DATA.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors min-h-[36px]"
            >
              <Github className="w-4 h-4 text-slate-700 dark:text-slate-300 shrink-0" />
              <span>GitHub</span>
            </a>

            <a
              href={PORTFOLIO_DATA.personal.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors min-h-[36px]"
            >
              <Send className="w-4 h-4 text-sky-500 shrink-0" />
              <span>Telegram</span>
            </a>

            <a
              href={PORTFOLIO_DATA.personal.emailLink}
              className="inline-flex items-center gap-2 py-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors min-h-[36px]"
            >
              <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <span>Email</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

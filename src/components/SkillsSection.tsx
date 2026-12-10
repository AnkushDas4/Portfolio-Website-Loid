import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Code2, Layout, Server, Terminal, Sparkles, Check } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { sound } from '../utils/audio';
import { getSkillProficiency } from '../utils/skillProficiency';

// Category Icon Mapping
const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Languages: <Code2 className="w-4 h-4 text-blue-500" />,
  Frontend: <Layout className="w-4 h-4 text-cyan-500" />,
  'Backend & Systems': <Server className="w-4 h-4 text-indigo-500" />,
  'DevOps & Tooling': <Terminal className="w-4 h-4 text-emerald-500" />,
};

interface CategoryTheme {
  ring: string;
  hoverShadow: string;
  topEdge: string;
  glow: string;
  activePill: string;
  hoverDot: string;
  barContainer: string;
  barTrack: string;
  barFill: string;
  percentBadge: string;
}

// Category Theme Accent Styles — pill click color, hover glow & bar match each card's section color
const CATEGORY_THEMES: Record<string, CategoryTheme> = {
  Languages: {
    ring: 'hover:border-blue-500/50 dark:hover:border-blue-400/50',
    hoverShadow: 'hover:shadow-[0_10px_24px_rgba(37,99,235,0.1)] dark:hover:shadow-[0_10px_24px_rgba(59,130,246,0.16)]',
    topEdge: 'via-blue-400/70 dark:via-blue-400/60',
    glow: 'from-blue-500/15 via-sky-500/5 to-transparent dark:from-blue-500/15 dark:via-indigo-500/5',
    activePill: 'bg-blue-600 text-white shadow-sm border-blue-500',
    hoverDot: 'group-hover/pill:bg-blue-500',
    barContainer: 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-200/70 dark:border-blue-800/50',
    barTrack: 'bg-blue-100 dark:bg-blue-950/70',
    barFill: 'bg-gradient-to-r from-blue-600 to-sky-500',
    percentBadge: 'bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 border-blue-200/80 dark:border-blue-700/60',
  },
  Frontend: {
    ring: 'hover:border-cyan-500/50 dark:hover:border-cyan-400/50',
    hoverShadow: 'hover:shadow-[0_10px_24px_rgba(8,145,178,0.1)] dark:hover:shadow-[0_10px_24px_rgba(34,211,238,0.16)]',
    topEdge: 'via-cyan-400/70 dark:via-cyan-400/60',
    glow: 'from-cyan-500/15 via-teal-500/5 to-transparent dark:from-cyan-400/15 dark:via-blue-500/5',
    activePill: 'bg-cyan-600 text-white shadow-sm border-cyan-500',
    hoverDot: 'group-hover/pill:bg-cyan-500',
    barContainer: 'bg-cyan-50/80 dark:bg-cyan-950/40 border-cyan-200/70 dark:border-cyan-800/50',
    barTrack: 'bg-cyan-100 dark:bg-cyan-950/70',
    barFill: 'bg-gradient-to-r from-cyan-600 to-teal-400',
    percentBadge: 'bg-cyan-100 dark:bg-cyan-900/60 text-cyan-700 dark:text-cyan-300 border-cyan-200/80 dark:border-cyan-700/60',
  },
  'Backend & Systems': {
    ring: 'hover:border-indigo-500/50 dark:hover:border-indigo-400/50',
    hoverShadow: 'hover:shadow-[0_10px_24px_rgba(79,70,229,0.1)] dark:hover:shadow-[0_10px_24px_rgba(129,140,248,0.16)]',
    topEdge: 'via-indigo-400/70 dark:via-indigo-400/60',
    glow: 'from-indigo-500/15 via-violet-500/5 to-transparent dark:from-indigo-500/15 dark:via-purple-500/5',
    activePill: 'bg-indigo-600 text-white shadow-sm border-indigo-500',
    hoverDot: 'group-hover/pill:bg-indigo-500',
    barContainer: 'bg-indigo-50/80 dark:bg-indigo-950/40 border-indigo-200/70 dark:border-indigo-800/50',
    barTrack: 'bg-indigo-100 dark:bg-indigo-950/70',
    barFill: 'bg-gradient-to-r from-indigo-600 to-violet-500',
    percentBadge: 'bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-700/60',
  },
  'DevOps & Tooling': {
    ring: 'hover:border-emerald-500/50 dark:hover:border-emerald-400/50',
    hoverShadow: 'hover:shadow-[0_10px_24px_rgba(5,150,105,0.1)] dark:hover:shadow-[0_10px_24px_rgba(52,211,153,0.16)]',
    topEdge: 'via-emerald-400/70 dark:via-emerald-400/60',
    glow: 'from-emerald-500/15 via-teal-500/5 to-transparent dark:from-emerald-500/15 dark:via-teal-500/5',
    activePill: 'bg-emerald-600 text-white shadow-sm border-emerald-500',
    hoverDot: 'group-hover/pill:bg-emerald-500',
    barContainer: 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-200/70 dark:border-emerald-800/50',
    barTrack: 'bg-emerald-100 dark:bg-emerald-950/70',
    barFill: 'bg-gradient-to-r from-emerald-600 to-teal-400',
    percentBadge: 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-700/60',
  },
};

const DEFAULT_THEME: CategoryTheme = CATEGORY_THEMES.Languages;

const BackspaceRewriteText: React.FC<{
  text: string;
  className?: string;
  showCaret?: boolean;
}> = ({ text, className = '', showCaret = false }) => {
  const [displayed, setDisplayed] = useState<string>('');
  const [fadingOut, setFadingOut] = useState<boolean>(false);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const currentRef = useRef<string>('');

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      currentRef.current = text;
      setDisplayed(text);
      setFadingOut(false);
      setIsAnimating(false);
      return;
    }

    if (currentRef.current === text) return;

    let cancelled = false;
    let timerId = 0;

    const existing = currentRef.current;
    const typeNewText = () => {
      if (cancelled) return;
      setFadingOut(false);
      let idx = 0;
      const stepMs = Math.max(14, Math.min(28, Math.round(170 / Math.max(1, text.length))));

      const writeNext = () => {
        if (cancelled) return;
        idx += 1;
        const nextSlice = text.slice(0, idx);
        currentRef.current = nextSlice;
        setDisplayed(nextSlice);
        if (idx < text.length) {
          timerId = window.setTimeout(writeNext, stepMs);
        } else {
          setIsAnimating(false);
        }
      };

      timerId = window.setTimeout(writeNext, 20);
    };

    setIsAnimating(true);

    if (existing.length > 0) {
      setFadingOut(true);
      let len = existing.length;
      const charsPerTick = existing.length > 10 ? 2 : 1;
      const stepMs = Math.max(12, Math.min(24, Math.round(115 / Math.max(1, Math.ceil(existing.length / charsPerTick)))));

      const eraseNext = () => {
        if (cancelled) return;
        len = Math.max(0, len - charsPerTick);
        const nextSlice = existing.slice(0, len);
        currentRef.current = nextSlice;
        setDisplayed(nextSlice);
        if (len > 0) {
          timerId = window.setTimeout(eraseNext, stepMs);
        } else {
          typeNewText();
        }
      };

      timerId = window.setTimeout(eraseNext, stepMs);
    } else {
      typeNewText();
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [text]);

  return (
    <span
      className={`inline-flex items-center transition-opacity duration-150 ${
        fadingOut ? 'opacity-30' : 'opacity-100'
      } ${className}`}
    >
      <span>{displayed || '\u00A0'}</span>
      {showCaret && isAnimating && (
        <span
          aria-hidden="true"
          className="inline-block w-[1.5px] h-[0.95em] ml-0.5 bg-current opacity-70 animate-pulse"
        />
      )}
    </span>
  );
};

export const SkillsSection: React.FC = () => {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const handleSkillTouch = (categoryTitle: string, skill: string) => {
    const key = `${categoryTitle}::${skill}`;
    setActiveKey((prev) => (prev === key ? null : key));
    sound.playClickSound();
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(10);
      } catch {
        // Ignore vibration API restrictions
      }
    }
  };

  return (
    <section id="skills" className="pt-10 sm:pt-12 pb-4 sm:pb-6 relative w-full border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="w-full max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Skills & Stack
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm md:text-base mt-1">
            Languages, frameworks, and distributed systems tooling. Tap or click any skill to view proficiency.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 items-start">
          {PORTFOLIO_DATA.skills.map((category) => {
            const theme = CATEGORY_THEMES[category.title] || DEFAULT_THEME;
            const icon = CATEGORY_ICONS[category.title] || <Sparkles className="w-4 h-4 text-blue-500" />;

            const selectedInCard =
              activeKey && activeKey.startsWith(`${category.title}::`)
                ? activeKey.slice(category.title.length + 2)
                : null;
            const selectedInfo = selectedInCard ? getSkillProficiency(selectedInCard) : null;

            return (
              <motion.div
                key={category.title}
                layout="position"
                whileHover={{ y: -4 }}
                transition={{
                  y: { type: 'spring', stiffness: 360, damping: 26 },
                  layout: { type: 'spring', stiffness: 320, damping: 28 },
                }}
                className={`group relative overflow-hidden p-5 sm:p-6 md:p-7 rounded-2xl bg-white dark:bg-[#0f121a] border border-slate-200/90 dark:border-slate-800/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_2px_8px_rgba(0,0,0,0.28)] transition-[border-color,box-shadow,background-color] duration-300 flex flex-col justify-between ${theme.ring} ${theme.hoverShadow}`}
              >
                {/* Top-edge specular highlight on hover */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent ${theme.topEdge} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />

                {/* Dynamic Ambient Background Glow on Hover / Focus */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br ${theme.glow}`}
                />

                <div>
                  {/* Header */}
                  <div className="relative z-10 flex items-center justify-between pb-3 mb-4 sm:mb-5 border-b border-slate-200/70 dark:border-slate-800/70">
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <div className="p-1.5 sm:p-2 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/50 shrink-0">
                        {icon}
                      </div>
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white tracking-tight">
                          {category.title}
                        </h3>
                        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          {category.skills.length} core proficiencies
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Skill Pills */}
                  <div className="relative z-10 flex flex-wrap gap-1.5 sm:gap-2">
                    {category.skills.map((skill) => {
                      const key = `${category.title}::${skill}`;
                      const isSelected = activeKey === key;

                      return (
                        <motion.button
                          key={skill}
                          type="button"
                          onClick={() => handleSkillTouch(category.title, skill)}
                          aria-pressed={isSelected}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                          className={`group/pill relative overflow-hidden px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-[background-color,border-color,box-shadow,color] duration-200 flex items-center gap-1.5 sm:gap-2 cursor-pointer select-none border min-h-[34px] ${
                            isSelected
                              ? theme.activePill
                              : 'bg-slate-50/80 dark:bg-slate-800/75 text-slate-700 dark:text-slate-200 border-slate-200/80 dark:border-slate-700/60 hover:bg-white dark:hover:bg-slate-700/90 hover:border-slate-300 dark:hover:border-slate-600 hover:text-slate-950 dark:hover:text-white hover:shadow-sm'
                          }`}
                        >
                          {/* Hover Light Sweep */}
                          <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover/pill:translate-x-full transition-transform duration-500 ease-out bg-gradient-to-r from-transparent via-white/20 dark:via-white/10 to-transparent" />

                          {/* Fixed-width Status Icon Container */}
                          <span className="w-3.5 h-3.5 flex items-center justify-center shrink-0">
                            {isSelected ? (
                              <Check className="w-3.5 h-3.5 text-white" />
                            ) : (
                              <span
                                className={`w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 transition-colors ${theme.hoverDot}`}
                              />
                            )}
                          </span>

                          <span className="relative z-10">{skill}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Selected Skill Proficiency Meter */}
                <AnimatePresence initial={false}>
                  {selectedInCard && selectedInfo !== null && (
                    <motion.div
                      key="proficiency-panel"
                      initial={{ opacity: 0, height: 0, marginTop: 0, y: -6 }}
                      animate={{ opacity: 1, height: 'auto', marginTop: 16, y: 0 }}
                      exit={{ opacity: 0, height: 0, marginTop: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      aria-live="polite"
                      className="relative z-20 overflow-hidden"
                    >
                      <div className={`p-3 rounded-xl border ${theme.barContainer} space-y-2.5`}>
                        <div className="flex items-center justify-between gap-2 text-xs min-h-[36px]">
                          <div className="min-w-0 flex-1 overflow-hidden">
                            <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 truncate">
                              Proficiency · {selectedInfo.level}
                            </span>
                            <span className="block font-bold text-slate-900 dark:text-white truncate">
                              <BackspaceRewriteText text={selectedInCard} showCaret />
                            </span>
                          </div>

                          <span
                            className={`font-mono text-xs font-bold tabular-nums px-2 py-0.5 rounded-md border shrink-0 min-w-[44px] text-center ${theme.percentBadge}`}
                          >
                            <BackspaceRewriteText text={`${selectedInfo.percentage}%`} />
                          </span>
                        </div>

                        <div className={`relative h-2 w-full rounded-full overflow-hidden ${theme.barTrack}`}>
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${selectedInfo.percentage}%` }}
                            transition={{ type: 'spring', stiffness: 170, damping: 24, mass: 0.85 }}
                            className={`h-full rounded-full ${theme.barFill}`}
                          />
                        </div>

                        <AnimatePresence mode="wait" initial={false}>
                          <motion.p
                            key={`detail-${selectedInCard}`}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                            className="text-[11px] leading-snug text-slate-600 dark:text-slate-300"
                          >
                            {selectedInfo.detail}
                          </motion.p>
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

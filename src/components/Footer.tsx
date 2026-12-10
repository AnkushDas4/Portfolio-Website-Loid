import React from 'react';
import { ArrowUp, ArrowUpRight, Github, Globe, Mail, MapPin, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { CopyButton } from './CopyButton';
import { sound } from '../utils/audio';

const FOOTER_NAV_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const SEDNIUM_ASCII_ART = [
  '███████╗███████╗██████╗ ███╗   ██╗██╗██╗   ██╗███╗   ███╗',
  '██╔════╝██╔════╝██╔══██╗████╗  ██║██║██║   ██║████╗ ████║',
  '███████╗█████╗  ██║  ██║██╔██╗ ██║██║██║   ██║██╔████╔██║',
  '╚════██║██╔══╝  ██║  ██║██║╚██╗██║██║██║   ██║██║╚██╔╝██║',
  '███████║███████╗██████╔╝██║ ╚████║██║╚██████╔╝██║ ╚═╝ ██║',
  '╚══════╝╚══════╝╚═════╝ ╚═╝  ╚═══╝╚═╝ ╚═════╝ ╚═╝     ╚═╝',
].join('\n');

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    sound.playClickSound();
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    sound.playClickSound();
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      const offset = el.getBoundingClientRect().top + window.pageYOffset - 70;
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: offset, behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <footer
      role="contentinfo"
      aria-label="Site footer"
      className="relative z-10 mt-14 sm:mt-20 border-t border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#0b0d13] text-slate-600 dark:text-slate-400"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-10 sm:py-12 space-y-8 sm:space-y-10">
        {/* Top Sednium Technologies Logo + Compact Orange ASCII Banner */}
        <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0f121a] p-1.5 shadow-sm flex items-center justify-center shrink-0">
            <img
              src="/sednium-logo.png"
              alt="Sednium Technologies logo"
              className="w-full h-full object-contain select-none"
              draggable={false}
            />
          </div>

          <div className="min-w-0 flex flex-col items-start">
            <pre
              role="img"
              aria-label="Sednium Technologies"
              style={{ lineHeight: 1.05 }}
              className="font-ascii ascii-sednium-orange text-[6.5px] sm:text-[8.5px] md:text-[10px] font-bold tracking-normal whitespace-pre select-none m-0 overflow-hidden"
            >
              {SEDNIUM_ASCII_ART}
            </pre>
            <div className="font-mono text-[9px] sm:text-[10px] font-medium tracking-[0.34em] text-slate-500 dark:text-slate-400 mt-1 uppercase select-none">
              TECHNOLOGIES
            </div>
          </div>
        </div>

        {/* Multi-Section Structured Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* [1] Ankush Das (Loid) Bio & Social Circles */}
          <div className="md:col-span-5 space-y-4">
            <div className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Ankush Das{' '}
              <span className="font-mono font-normal text-base sm:text-lg text-slate-400 dark:text-slate-500">
                (Loid)
              </span>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400 max-w-md">
              Co-Founder &amp; CTO at{' '}
              <a
                href={PORTFOLIO_DATA.personal.sedniumWeb}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
              >
                Sednium Technologies
              </a>
              . Started writing and compiling code inside Termux — now building lean web apps, native Android tools, and zero-knowledge privacy systems.
            </p>

            {/* Social Circles */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClickSound()}
                aria-label="Loid (Ankush Das) on GitHub"
                title="GitHub — github.com/AnkushDas4"
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f121a] text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-cyan-400 hover:border-blue-400/60 dark:hover:border-cyan-400/60 hover:-translate-y-0.5 transition-[transform,color,border-color] duration-200 flex items-center justify-center shadow-sm"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={PORTFOLIO_DATA.personal.telegram}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClickSound()}
                aria-label="Loid (Ankush Das) on Telegram"
                title="Telegram — t.me/ankushdas4"
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f121a] text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-cyan-400 hover:border-blue-400/60 dark:hover:border-cyan-400/60 hover:-translate-y-0.5 transition-[transform,color,border-color] duration-200 flex items-center justify-center shadow-sm"
              >
                <Send className="w-4 h-4" />
              </a>


              <a
                href={PORTFOLIO_DATA.personal.emailLink}
                onClick={() => sound.playClickSound()}
                aria-label="Email Loid (Ankush Das)"
                title="Email — loid@sednium.com"
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f121a] text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-cyan-400 hover:border-blue-400/60 dark:hover:border-cyan-400/60 hover:-translate-y-0.5 transition-[transform,color,border-color] duration-200 flex items-center justify-center shadow-sm"
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                href={PORTFOLIO_DATA.personal.sedniumWeb}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClickSound()}
                aria-label="Sednium Technologies Official Website"
                title="Website — sednium.com"
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f121a] text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-cyan-400 hover:border-blue-400/60 dark:hover:border-cyan-400/60 hover:-translate-y-0.5 transition-[transform,color,border-color] duration-200 flex items-center justify-center shadow-sm"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* [2] // NAVIGATION Tree Section */}
          <div className="md:col-span-3 space-y-3.5">
            <div className="font-mono text-xs font-semibold tracking-wider text-blue-600 dark:text-cyan-400">
              // NAVIGATION
            </div>

            <nav aria-label="Footer navigation" className="flex flex-col space-y-1.5 text-sm font-mono">
              {FOOTER_NAV_LINKS.map((item, idx) => {
                const isLast = idx === FOOTER_NAV_LINKS.length - 1;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    onMouseEnter={() => sound.playHoverBlip()}
                    className="group inline-flex items-center gap-2.5 py-1 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap"
                  >
                    <span
                      aria-hidden="true"
                      className="text-slate-400 dark:text-slate-600 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors"
                    >
                      {isLast ? '└─' : '├─'}
                    </span>
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          {/* [3] // DIRECT CONTACT & CONNECT ASCII Box */}
          <div className="md:col-span-4 space-y-3.5">
            <div className="font-mono text-xs font-semibold tracking-wider text-blue-600 dark:text-cyan-400">
              // DIRECT CONTACT &amp; CONNECT
            </div>

            <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/80 dark:bg-[#0f121a]/85 p-4 sm:p-5 font-mono text-xs space-y-3">
              {/* Email */}
              <div className="flex items-center justify-between gap-2">
                <a
                  href={PORTFOLIO_DATA.personal.emailLink}
                  onClick={() => sound.playClickSound()}
                  className="inline-flex items-center gap-2 text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors min-w-0 truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400 shrink-0" />
                  <span className="truncate">{PORTFOLIO_DATA.personal.email}</span>
                </a>
                <CopyButton
                  text={PORTFOLIO_DATA.personal.email}
                  className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-800 shrink-0"
                />
              </div>

              {/* Company */}
              <div className="flex items-center justify-between gap-2">
                <a
                  href={PORTFOLIO_DATA.personal.sedniumWeb}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClickSound()}
                  className="inline-flex items-center gap-2 text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors min-w-0 truncate"
                >
                  <Globe className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400 shrink-0" />
                  <span className="truncate">sednium.com</span>
                </a>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
              </div>

              {/* GitHub */}
              <div className="flex items-center justify-between gap-2">
                <a
                  href={PORTFOLIO_DATA.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClickSound()}
                  className="inline-flex items-center gap-2 text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors min-w-0 truncate"
                >
                  <Github className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300 shrink-0" />
                  <span className="truncate">github.com/AnkushDas4</span>
                </a>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
              </div>

              {/* Location */}
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 pt-1 border-t border-dashed border-slate-300/80 dark:border-slate-800">
                <MapPin className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                <span className="truncate">Burdwan, West Bengal, IN · IST</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Smooth Tap-to-Top Button */}
        <div className="pt-6 border-t border-slate-200/90 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-500">
          <div className="font-mono text-center sm:text-left">
            © 2026 Loid (Ankush Das) · Sednium Technologies
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0f121a] text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-cyan-400 hover:border-blue-400/60 dark:hover:border-cyan-400/50 transition-colors cursor-pointer min-h-[40px] whitespace-nowrap shrink-0 shadow-sm"
            aria-label="Tap to scroll smoothly to top"
          >
            <span>Tap to Top</span>
            <ArrowUp className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </div>
    </footer>
  );
};

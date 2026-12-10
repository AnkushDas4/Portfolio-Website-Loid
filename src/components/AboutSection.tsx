import React from 'react';
import { User, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="pt-10 sm:pt-12 pb-4 sm:pb-6 relative w-full border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="w-full max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-blue-600 dark:text-cyan-400 mb-2">
            <User className="w-3.5 h-3.5" />
            <span>// 05. Background</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            About Me
          </h2>
        </div>

        {/* Narrative & Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          {/* Paragraphs */}
          <div className="lg:col-span-8 space-y-4 sm:space-y-5 text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            {PORTFOLIO_DATA.about.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Quick Info & Company Card */}
          <div className="lg:col-span-4 p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0f121a] border border-slate-200/90 dark:border-slate-800/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_2px_8px_rgba(0,0,0,0.28)] flex flex-col justify-between gap-5 sm:gap-6">
            <div>
              <div className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 mb-1">
                Organization
              </div>
              <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                Sednium Technologies
              </div>
              <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mt-0.5">
                Co-Founded January 20, 2024
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                Engineering native Android tools, offline-first Rust systems, and post-quantum P2P infrastructure from Burdwan, West Bengal, India.
              </p>
            </div>

            <a
              href={PORTFOLIO_DATA.personal.sedniumWeb}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-[#0b0d13] border border-slate-200/80 dark:border-slate-800 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors min-h-[44px]"
            >
              <span>Visit sednium.com</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

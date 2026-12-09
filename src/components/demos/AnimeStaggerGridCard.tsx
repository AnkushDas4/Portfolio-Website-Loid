import React, { useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { Grid3X3, Waves } from 'lucide-react';

const COLS = 8;
const ROWS = 5;
const TOTAL = COLS * ROWS;

export const AnimeStaggerGridCard: React.FC = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const [lastOrigin, setLastOrigin] = useState<string>('center');

  const triggerRipple = (from: number | 'center') => {
    if (!gridRef.current) return;
    const cells = gridRef.current.querySelectorAll('.anime-grid-cell');
    setLastOrigin(from === 'center' ? 'center' : `node #${from + 1}`);

    animate(cells, {
      scale: [
        { to: 0.35, ease: 'inQuad', duration: 180 },
        { to: 1.15, ease: 'outBack', duration: 320 },
        { to: 1, ease: 'outQuad', duration: 300 },
      ],
      rotate: [
        { to: 45, duration: 220, ease: 'outQuad' },
        { to: 0, duration: 500, ease: 'outElastic(1, 0.6)' },
      ],
      backgroundColor: [
        { to: '#38bdf8', duration: 200 },
        { to: '#6366f1', duration: 300 },
        { to: 'rgba(59, 130, 246, 0.16)', duration: 400 },
      ],
      delay: stagger(42, {
        grid: [COLS, ROWS],
        from,
      }),
    });
  };

  return (
    <div className="h-full flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f121a] p-5 sm:p-6 shadow-sm">
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
            <Grid3X3 className="w-3.5 h-3.5" />
            <span>Anime.js v5 Stagger</span>
          </span>
          <span className="px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/40">
            8×5 Matrix
          </span>
        </div>

        <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
          Kinetic Grid Ripple
        </h4>
        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
          Click any node to dispatch a radial <code className="font-mono text-indigo-500">stagger()</code> wave across the coordinate grid.
        </p>

        {/* Interactive 8x5 Matrix */}
        <div
          ref={gridRef}
          className="grid grid-cols-8 gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800/80 mb-4"
        >
          {Array.from({ length: TOTAL }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => triggerRipple(idx)}
              aria-label={`Trigger wave from node ${idx + 1}`}
              className="anime-grid-cell aspect-square rounded-md bg-blue-500/15 border border-blue-500/30 hover:border-cyan-400 transition-colors cursor-pointer"
            />
          ))}
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2 text-xs">
        <span className="font-mono text-slate-500 dark:text-slate-400">
          Origin: <strong className="text-indigo-600 dark:text-indigo-400">{lastOrigin}</strong>
        </span>
        <button
          type="button"
          onClick={() => triggerRipple('center')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 font-semibold transition-colors cursor-pointer"
        >
          <Waves className="w-3.5 h-3.5" />
          <span>Center Wave</span>
        </button>
      </div>
    </div>
  );
};

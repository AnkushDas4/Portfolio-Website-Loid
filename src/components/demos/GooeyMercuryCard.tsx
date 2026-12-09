import React, { useEffect, useRef } from 'react';
import { Atom } from 'lucide-react';

export const GooeyMercuryCard: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);
  const blob3Ref = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: 140, y: 88 });

  useEffect(() => {
    let rafId: number;
    const b1 = { x: 140, y: 88 };
    const b2 = { x: 110, y: 88 };
    const b3 = { x: 170, y: 88 };

    const lerp = (start: number, end: number, f: number) => start + (end - start) * f;

    const tick = () => {
      b1.x = lerp(b1.x, targetRef.current.x, 0.16);
      b1.y = lerp(b1.y, targetRef.current.y, 0.16);

      b2.x = lerp(b2.x, b1.x, 0.08);
      b2.y = lerp(b2.y, b1.y, 0.08);

      b3.x = lerp(b3.x, b2.x, 0.05);
      b3.y = lerp(b3.y, b2.y, 0.05);

      if (blob1Ref.current) {
        blob1Ref.current.style.transform = `translate3d(${b1.x - 32}px, ${b1.y - 32}px, 0)`;
      }
      if (blob2Ref.current) {
        blob2Ref.current.style.transform = `translate3d(${b2.x - 24}px, ${b2.y - 24}px, 0)`;
      }
      if (blob3Ref.current) {
        blob3Ref.current.style.transform = `translate3d(${b3.x - 18}px, ${b3.y - 18}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    targetRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  return (
    <div className="h-full flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f121a] p-5 sm:p-6 shadow-sm">
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
            <Atom className="w-3.5 h-3.5" />
            <span>SVG Gooey Physics</span>
          </span>
          <span className="px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/40">
            feColorMatrix
          </span>
        </div>

        <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
          Liquid Mercury Metaballs
        </h4>
        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
          Gaussian blur + alpha contrast matrix fuses chasing droplets into seamless liquid mercury.
        </p>

        {/* Hidden SVG Filter Definition */}
        <svg className="hidden" width="0" height="0" aria-hidden="true">
          <defs>
            <filter id="gooey-mercury-filter">
              <feGaussianBlur in="SourceGraphic" stdDeviation="11" result="blur" />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -9"
                result="goo"
              />
              <feBlend in="SourceGraphic" in2="goo" />
            </filter>
          </defs>
        </svg>

        {/* Interactive Gooey Stage */}
        <div
          ref={stageRef}
          onPointerMove={handlePointerMove}
          className="relative h-44 rounded-xl bg-slate-950 border border-slate-800 overflow-hidden touch-none mb-4"
        >
          <div
            className="absolute inset-0"
            style={{ filter: 'url(#gooey-mercury-filter)' }}
          >
            {/* Static Center Anchor Droplet */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-400 to-emerald-400" />
            {/* Chasing Mercury Droplets */}
            <div
              ref={blob1Ref}
              className="absolute left-0 top-0 w-16 h-16 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-400 will-change-transform"
            />
            <div
              ref={blob2Ref}
              className="absolute left-0 top-0 w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-blue-400 will-change-transform"
            />
            <div
              ref={blob3Ref}
              className="absolute left-0 top-0 w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-300 will-change-transform"
            />
          </div>

          <span className="pointer-events-none absolute bottom-2.5 right-3 text-[11px] font-mono text-slate-400">
            Hover / drag inside box
          </span>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-emerald-600 dark:text-emerald-400 font-medium">
        <span>Zero-dependency SVG filter</span>
        <span className="font-mono text-[11px]">60 FPS Lerp</span>
      </div>
    </div>
  );
};

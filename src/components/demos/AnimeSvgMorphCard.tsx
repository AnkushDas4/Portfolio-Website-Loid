import React, { useEffect, useRef, useState } from 'react';
import { animate, svg } from 'animejs';
import { PenTool, RefreshCw } from 'lucide-react';

const BLOB_SHAPES = [
  'M 120 28 C 165 25, 200 55, 205 95 C 210 140, 175 182, 120 180 C 68 178, 30 145, 32 98 C 34 52, 75 31, 120 28 Z',
  'M 122 20 C 178 36, 212 72, 196 122 C 180 172, 145 186, 102 178 C 56 170, 22 132, 36 82 C 50 32, 82 10, 122 20 Z',
  'M 118 32 C 155 18, 204 42, 208 92 C 212 138, 162 178, 125 182 C 78 186, 26 154, 28 104 C 30 56, 78 46, 118 32 Z',
];

export const AnimeSvgMorphCard: React.FC = () => {
  const morphPathRef = useRef<SVGPathElement>(null);
  const targetPathRef = useRef<SVGPathElement>(null);
  const circuitRef = useRef<SVGPathElement>(null);
  const [shapeIdx, setShapeIdx] = useState(0);

  const runMorphAndDraw = (nextIdx: number) => {
    if (!morphPathRef.current || !targetPathRef.current) return;

    targetPathRef.current.setAttribute('d', BLOB_SHAPES[nextIdx]);

    animate(morphPathRef.current, {
      d: svg.morphTo(targetPathRef.current, 0.35),
      duration: 900,
      ease: 'inOutQuint',
    });

    if (circuitRef.current) {
      const drawable = svg.createDrawable(circuitRef.current);
      animate(drawable, {
        draw: ['0 0', '0 1', '1 1'],
        duration: 1400,
        ease: 'inOutQuad',
      });
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setShapeIdx((prev) => {
        const next = (prev + 1) % BLOB_SHAPES.length;
        runMorphAndDraw(next);
        return next;
      });
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const handleManualMorph = () => {
    const next = (shapeIdx + 1) % BLOB_SHAPES.length;
    setShapeIdx(next);
    runMorphAndDraw(next);
  };

  return (
    <div className="h-full flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f121a] p-5 sm:p-6 shadow-sm">
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-fuchsia-600 dark:text-fuchsia-400 uppercase tracking-wider flex items-center gap-1.5">
            <PenTool className="w-3.5 h-3.5" />
            <span>Anime.js v5 SVG</span>
          </span>
          <span className="px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-fuchsia-50 dark:bg-fuchsia-950/50 text-fuchsia-700 dark:text-fuchsia-300 border border-fuchsia-200/60 dark:border-fuchsia-800/40">
            morphTo + Drawable
          </span>
        </div>

        <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
          Liquid Vector Morphing
        </h4>
        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
          Continuous organic path morphing paired with <code className="font-mono text-fuchsia-500">createDrawable()</code> stroke sweeps.
        </p>

        {/* SVG Stage */}
        <div
          onClick={handleManualMorph}
          className="relative h-44 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center overflow-hidden cursor-pointer mb-4"
        >
          <svg viewBox="0 0 240 200" className="w-full h-full max-w-[240px]">
            <defs>
              <linearGradient id="morph-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#a855f7" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#ec4899" stopOpacity="0.85" />
              </linearGradient>
            </defs>

            {/* Hidden target path used by svg.morphTo */}
            <path ref={targetPathRef} d={BLOB_SHAPES[0]} fill="none" stroke="none" className="hidden" />

            {/* Animated Morphed Blob */}
            <path
              ref={morphPathRef}
              d={BLOB_SHAPES[0]}
              fill="url(#morph-grad)"
              className="drop-shadow-[0_0_18px_rgba(168,85,247,0.45)]"
            />

            {/* Animated Drawable Circuit Overlay */}
            <path
              ref={circuitRef}
              d="M 20 100 L 65 100 L 85 70 L 135 70 L 155 125 L 220 125"
              fill="none"
              stroke="#e0f2fe"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
        <span className="font-mono text-slate-500 dark:text-slate-400">
          State #{shapeIdx + 1} / {BLOB_SHAPES.length}
        </span>
        <button
          type="button"
          onClick={handleManualMorph}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-fuchsia-50 dark:bg-fuchsia-950/50 text-fuchsia-700 dark:text-fuchsia-300 hover:bg-fuchsia-100 dark:hover:bg-fuchsia-900/50 font-semibold transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Morph Now</span>
        </button>
      </div>
    </div>
  );
};

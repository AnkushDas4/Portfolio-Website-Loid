import React, { useEffect, useRef, useState } from 'react';
import WebGLFluidEnhanced from 'webgl-fluid-enhanced';
import { Droplets, Pause, Play, Sparkles } from 'lucide-react';

type PaletteKey = 'cyber' | 'plasma' | 'emerald';

const PALETTES: Record<PaletteKey, { label: string; colors: string[] }> = {
  cyber: {
    label: 'Cyber Cyan',
    colors: ['#0ea5e9', '#38bdf8', '#6366f1', '#22d3ee'],
  },
  plasma: {
    label: 'Neon Plasma',
    colors: ['#ec4899', '#8b5cf6', '#f43f5e', '#3b82f6'],
  },
  emerald: {
    label: 'Emerald Matrix',
    colors: ['#10b981', '#06b6d4', '#34d399', '#059669'],
  },
};

export const FluidSimulationCard: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const fluidRef = useRef<WebGLFluidEnhanced | null>(null);
  const [palette, setPalette] = useState<PaletteKey>('cyber');
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const simulation = new WebGLFluidEnhanced(el);
    simulation.setConfig({
      simResolution: 128,
      dyeResolution: 512,
      densityDissipation: 0.97,
      velocityDissipation: 0.985,
      pressure: 0.8,
      pressureIterations: 20,
      curl: 28,
      splatRadius: 0.28,
      splatForce: 6000,
      shading: true,
      colorful: true,
      colorUpdateSpeed: 8,
      colorPalette: PALETTES[palette].colors,
      hover: true,
      backgroundColor: '#070a12',
      transparent: false,
      brightness: 0.55,
      bloom: true,
      bloomIterations: 6,
      bloomResolution: 256,
      bloomIntensity: 0.65,
      bloomThreshold: 0.55,
      sunrays: false,
    });

    simulation.start();
    if (!prefersReduced) {
      setTimeout(() => simulation.multipleSplats(4), 150);
    } else {
      simulation.togglePause(false);
      setPaused(true);
    }

    fluidRef.current = simulation;

    return () => {
      simulation.stop();
      fluidRef.current = null;
    };
  }, []);

  const handlePaletteChange = (key: PaletteKey) => {
    setPalette(key);
    if (fluidRef.current) {
      fluidRef.current.setConfig({
        colorPalette: PALETTES[key].colors,
      });
      fluidRef.current.multipleSplats(3);
    }
  };

  const handleBurst = () => {
    fluidRef.current?.multipleSplats(7);
  };

  const handleTogglePause = () => {
    if (!fluidRef.current) return;
    const isNowPaused = fluidRef.current.togglePause(true);
    setPaused(isNowPaused);
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f121a] overflow-hidden shadow-sm">
      {/* Interactive WebGL Canvas Viewport */}
      <div className="relative h-64 sm:h-72 w-full bg-[#070a12] overflow-hidden">
        <div
          ref={containerRef}
          className="absolute inset-0 w-full h-full cursor-crosshair"
          aria-label="Interactive WebGL Fluid Simulation Canvas"
        />

        {/* Overlay HUD */}
        <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-slate-950/75 text-cyan-300 border border-cyan-500/30 backdrop-blur-md">
            <Droplets className="w-3 h-3" />
            <span>Navier-Stokes WebGL</span>
          </span>
          <span className="text-[11px] font-mono text-slate-300/90 bg-slate-950/70 px-2.5 py-1 rounded-full border border-white/10 backdrop-blur-md">
            Move cursor or drag
          </span>
        </div>
      </div>

      {/* Controls Footer */}
      <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800/80">
        <div className="flex flex-wrap items-center gap-1.5">
          {(Object.keys(PALETTES) as PaletteKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => handlePaletteChange(key)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                palette === key
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {PALETTES[key].label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleBurst}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-50 dark:bg-cyan-950/50 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800/60 hover:bg-cyan-100 dark:hover:bg-cyan-900/50 text-xs font-semibold transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Burst</span>
          </button>

          <button
            type="button"
            onClick={handleTogglePause}
            aria-label={paused ? 'Resume fluid simulation' : 'Pause fluid simulation'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold transition-colors cursor-pointer"
          >
            {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{paused ? 'Play' : 'Pause'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

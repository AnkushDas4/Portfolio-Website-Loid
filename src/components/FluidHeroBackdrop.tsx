import React, { useEffect, useRef } from 'react';
import WebGLFluidEnhanced from 'webgl-fluid-enhanced';

interface FluidHeroBackdropProps {
  enabled: boolean;
}

export const FluidHeroBackdrop: React.FC<FluidHeroBackdropProps> = ({ enabled }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const fluid = new WebGLFluidEnhanced(el);
    fluid.setConfig({
      simResolution: 128,
      dyeResolution: 512,
      densityDissipation: 0.96,
      velocityDissipation: 0.985,
      pressure: 0.8,
      pressureIterations: 18,
      curl: 22,
      splatRadius: 0.24,
      splatForce: 4500,
      shading: true,
      colorful: true,
      colorUpdateSpeed: 6,
      colorPalette: ['#0284c7', '#2563eb', '#06b6d4', '#4f46e5'],
      hover: true,
      transparent: true,
      brightness: 0.42,
      bloom: false,
      sunrays: false,
    });

    fluid.start();
    const timer = window.setTimeout(() => {
      fluid.multipleSplats(3);
    }, 180);

    return () => {
      window.clearTimeout(timer);
      fluid.stop();
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 -z-0 overflow-hidden rounded-3xl opacity-25 dark:opacity-35 pointer-events-auto [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_85%)]"
    />
  );
};

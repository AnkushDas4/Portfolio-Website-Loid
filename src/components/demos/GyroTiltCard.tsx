import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface GyroTiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export const GyroTiltCard: React.FC<GyroTiltCardProps> = ({
  children,
  className = '',
  maxTilt = 4,
}) => {
  const rafRef = useRef<number | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const rawBeta = useMotionValue(0);
  const rawGamma = useMotionValue(0);

  const springBeta = useSpring(rawBeta, { stiffness: 200, damping: 26 });
  const springGamma = useSpring(rawGamma, { stiffness: 200, damping: 26 });

  const rotateX = useTransform(springBeta, [-45, 45], [maxTilt, -maxTilt]);
  const rotateY = useTransform(springGamma, [-45, 45], [-maxTilt, maxTilt]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    const target = e.currentTarget;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      const rect = target.getBoundingClientRect();
      const localX = clientX - rect.left;
      const localY = clientY - rect.top;
      const xPct = localX / rect.width - 0.5;
      const yPct = localY / rect.height - 0.5;

      rawGamma.set(xPct * 45);
      rawBeta.set(-yPct * 45);

      if (cardRef.current) {
        cardRef.current.style.setProperty('--glow-x', `${localX}px`);
        cardRef.current.style.setProperty('--glow-y', `${localY}px`);
      }
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    rawBeta.set(0);
    rawGamma.set(0);
  };

  return (
    <div
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-full h-full"
    >
      <motion.div
        ref={cardRef}
        style={{
          rotateX,
          rotateY,
        }}
        className={`group/tilt relative select-none rounded-2xl border bg-white dark:bg-[#0f121a] border-slate-200/90 dark:border-slate-800/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_2px_8px_rgba(0,0,0,0.28)] hover:border-blue-500/45 dark:hover:border-cyan-400/45 hover:shadow-[0_4px_12px_rgba(37,99,235,0.08)] dark:hover:shadow-[0_4px_12px_rgba(34,211,238,0.1)] transition-[border-color,box-shadow,background-color] duration-300 h-full flex flex-col justify-between ${className}`}
      >
        {/* Subtle glass surface sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/70 via-transparent to-blue-50/20 dark:from-white/[0.04] dark:via-transparent dark:to-cyan-400/[0.03]"
        />

        {/* Cursor-tracking hover radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover/tilt:opacity-100 transition-opacity duration-300 bg-[radial-gradient(420px_circle_at_var(--glow-x,50%)_var(--glow-y,50%),rgba(37,99,235,0.10),transparent_70%)] dark:bg-[radial-gradient(420px_circle_at_var(--glow-x,50%)_var(--glow-y,50%),rgba(34,211,238,0.12),transparent_70%)]"
        />

        {/* Top-edge specular highlight on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/60 dark:via-cyan-400/60 to-transparent opacity-0 group-hover/tilt:opacity-100 transition-opacity duration-300"
        />

        {/* Card Content */}
        <div className="relative z-10 w-full h-full flex flex-col justify-between">
          {children}
        </div>
      </motion.div>
    </div>
  );
};

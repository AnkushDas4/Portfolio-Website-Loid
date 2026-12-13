import React, { useId, useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';
import { buildAsciiArtLayout } from '../utils/asciiArtGeometry';

export type AsciiWordmarkVariant = 'loid' | 'sednium';

interface AsciiArtWordmarkProps {
  lines: readonly string[];
  label: string;
  variant: AsciiWordmarkVariant;
  className?: string;
}

export const AsciiArtWordmark: React.FC<AsciiArtWordmarkProps> = ({
  lines,
  label,
  variant,
  className = '',
}) => {
  const rawId = useId();
  const shouldReduceMotion = useReducedMotion();
  const gradientId = `ascii-grad-${variant}-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const layout = useMemo(() => buildAsciiArtLayout(lines), [lines]);
  const isLoid = variant === 'loid';

  // For LOID, span 3x the wordmark width in userSpaceOnUse with a ~110deg
  // diagonal bank angle so the smooth shine sweeps cleanly across all letters.
  const sweepSpan = layout.width * 3;
  const sweepSlopeY = Math.round(sweepSpan * 0.42);
  const startOffset = -Math.round(layout.width * 2.38);
  const endOffset = Math.round(layout.width * 0.14);

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      className={`block shrink-0 ${
        isLoid ? 'ascii-wordmark-loid' : 'ascii-wordmark-sednium'
      } ${className}`}
      shapeRendering="geometricPrecision"
    >
      <defs>
        {isLoid ? (
          <linearGradient
            id={gradientId}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2={sweepSpan}
            y2={sweepSlopeY}
            gradientTransform={
              shouldReduceMotion ? `translate(${-layout.width}, 0)` : `translate(${startOffset}, 0)`
            }
          >
            <stop offset="0%" style={{ stopColor: 'var(--ascii-base)' }} />
            <stop offset="36%" style={{ stopColor: 'var(--ascii-base)' }} />
            <stop offset="44%" style={{ stopColor: 'var(--ascii-mid)' }} />
            <stop offset="48.5%" style={{ stopColor: 'var(--ascii-highlight)' }} />
            <stop offset="50%" style={{ stopColor: 'var(--ascii-peak)' }} />
            <stop offset="51.5%" style={{ stopColor: 'var(--ascii-highlight)' }} />
            <stop offset="56%" style={{ stopColor: 'var(--ascii-mid)' }} />
            <stop offset="64%" style={{ stopColor: 'var(--ascii-base)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--ascii-base)' }} />
            {!shouldReduceMotion && (
              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                from={`${startOffset} 0`}
                to={`${endOffset} 0`}
                dur="3.8s"
                repeatCount="indefinite"
              />
            )}
          </linearGradient>
        ) : (
          <linearGradient
            id={gradientId}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2={layout.width}
            y2="0"
          >
            <stop offset="0%" style={{ stopColor: 'var(--ascii-grad-start)' }} />
            <stop offset="55%" style={{ stopColor: 'var(--ascii-grad-mid)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--ascii-grad-end)' }} />
          </linearGradient>
        )}
      </defs>
      <path d={layout.pathData} fill={`url(#${gradientId})`} fillRule="nonzero" />
    </svg>
  );
};

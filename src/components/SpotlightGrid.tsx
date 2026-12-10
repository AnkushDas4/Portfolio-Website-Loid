import React from 'react';

interface SpotlightGridProps {
  children: React.ReactNode;
  className?: string;
  gridSize?: number;
}

export const SpotlightGrid: React.FC<SpotlightGridProps> = ({
  children,
  className = '',
  gridSize = 24,
}) => {
  return (
    <div
      style={
        {
          '--grid-size': `${gridSize}px`,
        } as React.CSSProperties
      }
      className={`relative min-h-screen w-full overflow-x-clip ${className}`}
    >
      {/* Centered 24px Blueprint Grid Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-blueprint-grid"
        style={{
          backgroundSize: `var(--grid-size) var(--grid-size)`,
          backgroundPosition: 'center top',
        }}
      />

      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
};

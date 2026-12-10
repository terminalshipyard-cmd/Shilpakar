import type { ReactNode } from 'react';

interface PageShellProps {
  children: ReactNode;
  /** Optional max-width container toggle; defaults to the 1248px device-style frame */
  framed?: boolean;
}

export function PageShell({ children, framed = true }: PageShellProps) {
  return (
    <div
      className={[
        'relative w-full min-h-screen sm:min-h-[768px] overflow-hidden flex flex-col justify-between',
        framed
          ? 'max-w-[1248px] sm:rounded-md sm:border sm:border-outline/50'
          : 'max-w-full',
      ].join(' ')}
      style={{
        background: 'var(--gradient-stage)',
      }}
    >
      {/* Tiled Film-Grain Overlay (128x128 pattern avoids full-page CPU filter rasterization) */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.04] z-40"
        aria-hidden="true"
      >
        <defs>
          <filter id="ivory-grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="2"
              stitchTiles="stitch"
            />
          </filter>
          <pattern
            id="ivory-grain-tile"
            width="128"
            height="128"
            patternUnits="userSpaceOnUse"
          >
            <rect width="128" height="128" filter="url(#ivory-grain)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ivory-grain-tile)" />
      </svg>
      {children}
    </div>
  );
}

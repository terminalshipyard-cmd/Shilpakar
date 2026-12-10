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
        background:
          'radial-gradient(circle at 52% 48%, #FAF6F0 28%, #F6F0E6 70%, #EDE5D8 100%)',
      }}
    >
      {/* Subtle Film-Grain Texture Overlay */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.04] z-40"
        aria-hidden="true"
      >
        <filter id="ivory-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#ivory-grain)" />
      </svg>
      {children}
    </div>
  );
}

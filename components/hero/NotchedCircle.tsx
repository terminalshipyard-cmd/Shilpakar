'use client';

interface NotchedCircleProps {
  gradientFrom: string;
  gradientTo: string;
  parallaxX?: number;
  parallaxY?: number;
  reducedMotion?: boolean;
}

export function NotchedCircle({
  gradientFrom,
  gradientTo,
  parallaxX = 0,
  parallaxY = 0,
  reducedMotion = false,
}: NotchedCircleProps) {
  return (
    <svg
      className="w-[270px] h-[270px] sm:w-[350px] sm:h-[350px] lg:w-[410px] lg:h-[410px] mb-8 sm:mb-10 lg:mb-12 transition-transform duration-300 ease-out will-change-transform"
      style={{
        transform: reducedMotion
          ? undefined
          : `translate3d(${parallaxX.toFixed(2)}px, ${parallaxY.toFixed(2)}px, 0)`,
      }}
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brandCircleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop
            offset="0%"
            stopColor={gradientFrom}
            style={{
              transition: reducedMotion ? 'none' : 'stop-color 450ms ease-out',
            }}
          />
          <stop
            offset="100%"
            stopColor={gradientTo}
            style={{
              transition: reducedMotion ? 'none' : 'stop-color 450ms ease-out',
            }}
          />
        </linearGradient>
      </defs>
      <path
        d="M 200 200 L 200 20 A 180 180 0 1 0 380 200 Z"
        fill="url(#brandCircleGrad)"
        opacity="0.72"
      />
      <path
        d="M 200 200 L 200 20 A 180 180 0 1 0 380 200 Z"
        stroke="#B08D57"
        strokeWidth="1"
        opacity="0.8"
      />
    </svg>
  );
}

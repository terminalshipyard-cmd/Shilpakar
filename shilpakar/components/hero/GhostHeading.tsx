import { HERO_COPY } from '@/data/site';

export function GhostHeading() {
  const line2Full = `${HERO_COPY.headlineLine2Prefix}${HERO_COPY.headlineLine2Accent}`;

  return (
    <h1 className="relative flex flex-col gap-1">
      <span className="relative inline-block">
        <span
          aria-hidden="true"
          className="font-display text-display-lg-mobile md:text-display-lg lg:text-[48px] xl:text-[52px] lg:leading-[58px] text-on-surface/5 absolute -top-1.5 -left-1.5 sm:-top-2 sm:-left-2 select-none pointer-events-none"
        >
          {HERO_COPY.headlineLine1}
        </span>
        <span className="relative font-display text-display-lg-mobile md:text-display-lg lg:text-[48px] xl:text-[52px] lg:leading-[58px] text-on-surface">
          {HERO_COPY.headlineLine1}
        </span>
      </span>

      <span className="relative inline-block">
        <span
          aria-hidden="true"
          className="font-display text-display-lg-mobile md:text-display-lg lg:text-[48px] xl:text-[52px] lg:leading-[58px] text-on-surface/5 absolute -top-1.5 -left-1.5 sm:-top-2 sm:-left-2 select-none pointer-events-none"
        >
          {line2Full}
        </span>
        <span className="relative font-display text-display-lg-mobile md:text-display-lg lg:text-[48px] xl:text-[52px] lg:leading-[58px] text-on-surface">
          {HERO_COPY.headlineLine2Prefix}
          <span className="text-primary">{HERO_COPY.headlineLine2Accent}</span>
        </span>
      </span>
    </h1>
  );
}

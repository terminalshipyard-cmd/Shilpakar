'use client';

import { useRef, type KeyboardEvent } from 'react';
import type { ResolvedSlide } from '@/lib/assets';

interface HeroSlidesProps {
  slides: ResolvedSlide[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function HeroSlides({
  slides,
  activeIndex,
  onSelect,
}: HeroSlidesProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % slides.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + slides.length) % slides.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = slides.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      onSelect(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div
      className="flex flex-row lg:flex-col items-center lg:items-end justify-center gap-6 lg:gap-4 lg:pr-2 py-2 lg:py-0"
      role="tablist"
      aria-label="Featured craft disciplines"
    >
      {slides.map((slide, index) => {
        const isSelected = index === activeIndex;

        return (
          <button
            key={slide.id}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            type="button"
            role="tab"
            id={`slide-tab-${slide.id}`}
            aria-label={slide.ariaLabel}
            aria-selected={isSelected}
            aria-controls={`slide-panel-${slide.id}`}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onSelect(index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className="group flex items-center gap-2 rounded-xs px-1.5 py-1 focus-visible:outline-primary"
          >
            <span
              className={
                isSelected
                  ? 'font-label text-label-md text-on-surface transition-colors duration-state-change'
                  : 'font-label text-label-md text-on-surface-muted group-hover:text-on-surface transition-colors duration-state-change'
              }
            >
              {slide.label}
            </span>
            <span
              aria-hidden="true"
              className={
                isSelected
                  ? 'w-2.5 h-2.5 rounded-full bg-primary ring-2 ring-outline ring-offset-2 ring-offset-surface transition-all duration-state-change'
                  : 'w-2 h-2 rounded-full bg-on-surface-muted/50 group-hover:bg-on-surface transition-all duration-state-change'
              }
            />
          </button>
        );
      })}
    </div>
  );
}

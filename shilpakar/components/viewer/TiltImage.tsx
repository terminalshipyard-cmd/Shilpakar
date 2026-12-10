'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import type { ResolvedSlide } from '@/lib/assets';

interface TiltImageProps {
  slide: ResolvedSlide;
  isFirstSlide: boolean;
  tiltX: number;
  tiltY: number;
  isTiltActive: boolean;
  reducedMotion: boolean;
}

export function TiltImage({
  slide,
  isFirstSlide,
  tiltX,
  tiltY,
  isTiltActive,
  reducedMotion,
}: TiltImageProps) {
  const active = isTiltActive && !reducedMotion;
  const hasTiltOffset = active && (tiltX !== 0 || tiltY !== 0);

  // Keep motion subtle and respectful: max ~5deg rotation, gentle translation
  const rotateY = active ? tiltX * 5.5 : 0;
  const rotateX = active ? -tiltY * 4.5 : 0;
  const translateX = active ? tiltX * 10 : 0;
  const translateY = active ? tiltY * 6 : 0;

  const shadowX = active ? -tiltX * 12 : 0;
  const shadowScale = active ? 1 - Math.abs(tiltY) * 0.04 : 1;

  return (
    <div
      className={[
        'relative w-[300px] sm:w-[380px] lg:w-[460px] flex justify-center items-end pointer-events-none select-none transition-transform duration-300 ease-out',
        // Apply mix-blend-multiply on the outer sculpture container so it blends directly with NotchedCircle and Warm Ivory
        slide.isTransparentCutout ? '' : 'mix-blend-multiply',
      ].join(' ')}
      style={
        hasTiltOffset
          ? {
              transform: `perspective(950px) translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`,
            }
          : undefined
      }
    >
      {/* Sculpture layer */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={slide.id}
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { duration: 0.28, ease: [0.2, 0, 0, 1] }
          }
          className="w-full flex justify-center items-end"
        >
          <Image
            src={slide.resolvedImagePath}
            alt={slide.alt}
            width={slide.imageWidth}
            height={slide.imageHeight}
            priority={isFirstSlide}
            sizes="(max-width: 640px) 300px, (max-width: 1024px) 380px, 460px"
            className="w-[300px] h-[340px] sm:w-[380px] sm:h-[420px] lg:w-[460px] lg:h-[480px] object-contain object-bottom"
          />
        </motion.div>
      </AnimatePresence>

      {/* Soft floor shadow anchored at the bottom base */}
      <div
        aria-hidden="true"
        className="absolute bottom-1 inset-x-0 mx-auto w-[170px] sm:w-[210px] lg:w-[240px] h-4 rounded-full bg-charcoal/20 blur-md -z-10 transition-transform duration-300 ease-out"
        style={{
          transform: hasTiltOffset
            ? `translate3d(${shadowX.toFixed(2)}px, 0, 0) scale(${shadowScale.toFixed(3)})`
            : undefined,
          opacity: active ? 0.24 : 0.16,
        }}
      />
    </div>
  );
}

'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';

interface TiltImageProps {
  itemKey: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  isTransparentCutout: boolean;
  priority?: boolean;
  tiltX: number;
  tiltY: number;
  isTiltActive: boolean;
  reducedMotion: boolean;
  zoom?: number;
  sizeVariant?: 'hero' | 'detail';
}

export function TiltImage({
  itemKey,
  src,
  alt,
  width,
  height,
  isTransparentCutout,
  priority = false,
  tiltX,
  tiltY,
  isTiltActive,
  reducedMotion,
  zoom = 1,
  sizeVariant = 'hero',
}: TiltImageProps) {
  const active = isTiltActive && !reducedMotion;
  const hasTransform = active && (tiltX !== 0 || tiltY !== 0 || zoom !== 1);

  // Subtle motion only: max ~5.5deg rotation, gentle translation
  const rotateY = active ? tiltX * 5.5 : 0;
  const rotateX = active ? -tiltY * 4.5 : 0;
  const translateX = active ? tiltX * 10 : 0;
  const translateY = active ? tiltY * 6 : 0;

  const shadowX = active ? -tiltX * 12 : 0;
  const shadowScale = active ? 1 - Math.abs(tiltY) * 0.04 : 1;

  const containerSize =
    sizeVariant === 'detail'
      ? 'w-[250px] sm:w-[300px] lg:w-[330px]'
      : 'w-[300px] sm:w-[380px] lg:w-[460px]';

  const imageSize =
    sizeVariant === 'detail'
      ? 'w-[250px] h-[290px] sm:w-[300px] sm:h-[330px] lg:w-[330px] lg:h-[360px]'
      : 'w-[300px] h-[340px] sm:w-[380px] sm:h-[420px] lg:w-[460px] lg:h-[480px]';

  const sizesAttr =
    sizeVariant === 'detail'
      ? '(max-width: 640px) 250px, (max-width: 1024px) 300px, 330px'
      : '(max-width: 640px) 300px, (max-width: 1024px) 380px, 460px';

  return (
    <div
      className={[
        'relative flex justify-center items-end pointer-events-none select-none transition-transform duration-300 ease-out',
        containerSize,
        isTransparentCutout ? '' : 'mix-blend-multiply',
      ].join(' ')}
      style={
        hasTransform || zoom !== 1
          ? {
              transform: `perspective(950px) translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(${zoom.toFixed(2)})`,
            }
          : undefined
      }
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={itemKey}
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
          transition={
            reducedMotion ? { duration: 0 } : { duration: 0.28, ease: [0.2, 0, 0, 1] }
          }
          className="w-full flex justify-center items-end"
        >
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority={priority}
            sizes={sizesAttr}
            className={`${imageSize} object-contain object-bottom`}
          />
        </motion.div>
      </AnimatePresence>

      {/* Soft floor shadow anchored at the bottom base */}
      <div
        aria-hidden="true"
        className="absolute bottom-1 inset-x-0 mx-auto w-[170px] sm:w-[210px] lg:w-[240px] h-4 rounded-full bg-charcoal/20 blur-md -z-10 transition-transform duration-300 ease-out"
        style={{
          transform:
            active && (tiltX !== 0 || tiltY !== 0)
              ? `translate3d(${shadowX.toFixed(2)}px, 0, 0) scale(${shadowScale.toFixed(3)})`
              : undefined,
          opacity: active ? 0.24 : 0.16,
        }}
      />
    </div>
  );
}

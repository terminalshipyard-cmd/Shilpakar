'use client';

import { useCallback, useEffect, useState, type PointerEvent } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Move3d, Play, Rotate3d, X } from 'lucide-react';
import { HERO_COPY } from '@/data/site';
import type { ResolvedSlide } from '@/lib/assets';
import { useFocusTrap } from '@/lib/useFocusTrap';
import { GhostHeading } from './GhostHeading';
import { NotchedCircle } from './NotchedCircle';
import { GeometricAccents } from './GeometricAccents';
import { HeroSlides } from './HeroSlides';
import { TiltImage } from '../viewer/TiltImage';

// Lazy-load Three.js / React Three Fiber only when user activates the 3D viewer on a slide with a .glb model.
const DynamicSculptureViewer = dynamic(
  () => import('../viewer/SculptureViewer'),
  { ssr: false },
);

interface HeroProps {
  slides: ResolvedSlide[];
}

export function Hero({ slides }: HeroProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const [is3DMode, setIs3DMode] = useState(false);
  const [isTiltEnabled, setIsTiltEnabled] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [playModalOpen, setPlayModalOpen] = useState(false);

  const activeSlide = slides[activeIndex] ?? slides[0];
  const canShow3D = Boolean(activeSlide?.hasModel && activeSlide?.modelPath);

  const closePlayModal = useCallback(() => {
    setPlayModalOpen(false);
  }, []);

  const playModalRef = useFocusTrap(playModalOpen, closePlayModal);

  // Reset 3D mode when switching to a slide without a .glb model
  useEffect(() => {
    if (!canShow3D && is3DMode) {
      setIs3DMode(false);
    }
  }, [canShow3D, is3DMode]);

  // Optional mobile device orientation tilt when tilt is enabled and motion is allowed
  useEffect(() => {
    if (prefersReducedMotion || !isTiltEnabled || is3DMode) return;
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      return;
    }

    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.gamma === null || event.beta === null) return;
      const nx = Math.max(-1, Math.min(1, event.gamma / 25));
      const ny = Math.max(-1, Math.min(1, (event.beta - 45) / 25));
      setTilt({ x: nx, y: ny });
    };

    window.addEventListener('deviceorientation', handleOrientation);
    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [prefersReducedMotion, isTiltEnabled, is3DMode]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !isTiltEnabled || is3DMode) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const handleChipClick = async () => {
    if (canShow3D) {
      setIs3DMode((prev) => !prev);
      return;
    }

    // Request iOS 13+ DeviceOrientation permission when user taps "Move to tilt"
    if (
      typeof window !== 'undefined' &&
      'DeviceOrientationEvent' in window &&
      typeof (
        DeviceOrientationEvent as unknown as {
          requestPermission?: () => Promise<'granted' | 'denied'>;
        }
      ).requestPermission === 'function'
    ) {
      try {
        const permission = await (
          DeviceOrientationEvent as unknown as {
            requestPermission: () => Promise<'granted' | 'denied'>;
          }
        ).requestPermission();
        if (permission === 'granted') {
          setIsTiltEnabled(true);
          return;
        }
      } catch {
        // Fall through to standard toggle
      }
    }

    setIsTiltEnabled((prev) => {
      const next = !prev;
      if (!next) setTilt({ x: 0, y: 0 });
      return next;
    });
  };

  const stillPhotoFallback = (
    <TiltImage
      slide={activeSlide}
      isFirstSlide={activeIndex === 0}
      tiltX={tilt.x}
      tiltY={tilt.y}
      isTiltActive={isTiltEnabled}
      reducedMotion={prefersReducedMotion}
    />
  );

  const chipLabel = canShow3D
    ? is3DMode
      ? HERO_COPY.chipLabelBackToPhoto
      : HERO_COPY.chipLabel3D
    : HERO_COPY.chipLabelTilt;

  return (
    <>
      <main
        id="main-content"
        className="relative z-10 flex-1 grid grid-cols-12 items-center px-5 sm:px-8 pt-6 pb-2 lg:pb-0 gap-y-6 lg:gap-y-0 overflow-hidden"
      >
        {/* Left Side: Headline with Ghost Echo, Play Control, Description, CTAs */}
        <div className="col-span-12 lg:col-span-6 flex flex-col gap-4 sm:gap-5 pb-2 lg:pb-10 lg:pr-4">
          <GhostHeading />

          {/* Round Terracotta Play Button */}
          <div className="flex items-center gap-3.5 pt-1">
            <button
              type="button"
              aria-label={HERO_COPY.playLabel}
              aria-haspopup="dialog"
              onClick={() => setPlayModalOpen(true)}
              className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center transition-transform duration-state-change hover:scale-105 hover:bg-primary-hover shrink-0"
            >
              <Play
                className="w-[18px] h-[18px] fill-current translate-x-[1px]"
                aria-hidden="true"
              />
            </button>
            <span className="font-label text-label-md uppercase tracking-widest text-on-surface">
              {HERO_COPY.playLabel}
            </span>
          </div>

          {/* Info Line */}
          <p className="font-label text-label-md uppercase tracking-wider text-on-surface-muted pt-1">
            {HERO_COPY.infoLine}
          </p>

          {/* Two-Line Description linked to active slide tab */}
          <div
            role="tabpanel"
            id={`slide-panel-${activeSlide.id}`}
            aria-labelledby={`slide-tab-${activeSlide.id}`}
            className="min-h-[4.5rem] max-w-md"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={activeSlide.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                transition={
                  prefersReducedMotion ? { duration: 0 } : { duration: 0.22 }
                }
                className="font-body text-body-md text-on-surface-muted text-pretty"
              >
                {activeSlide.description}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Actions: Terracotta-to-Wood Gradient Button + Quiet Outline Button */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
            <Link
              href={HERO_COPY.primaryCtaHref}
              className="inline-flex items-center justify-center px-6 py-3 rounded-sm text-on-primary font-label text-label-lg uppercase tracking-widest transition-opacity duration-state-change hover:opacity-90"
              style={{
                background: 'linear-gradient(90deg, #A8492E 0%, #8B6B4A 100%)',
              }}
            >
              {HERO_COPY.primaryCtaLabel}
            </Link>
            <Link
              href={HERO_COPY.secondaryCtaHref}
              className="inline-flex items-center justify-center px-5 py-3 rounded-sm border border-outline text-on-surface hover:bg-surface-container transition-colors duration-state-change font-label text-label-lg"
            >
              {HERO_COPY.secondaryCtaLabel}
            </Link>
          </div>
        </div>

        {/* Center/Right: Notched Circle + Cut-Out Sculpture / Lazy 3D Viewer + Accents */}
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="col-span-12 lg:col-span-5 relative flex flex-col items-center justify-end self-stretch"
        >
          <div className="relative w-full flex items-end justify-center min-h-[330px] sm:min-h-[410px] lg:min-h-[500px]">
            <NotchedCircle
              gradientFrom={activeSlide.gradientFrom}
              gradientTo={activeSlide.gradientTo}
              parallaxX={isTiltEnabled && !is3DMode ? -tilt.x * 8 : 0}
              parallaxY={isTiltEnabled && !is3DMode ? -tilt.y * 6 : 0}
              reducedMotion={prefersReducedMotion}
            />

            <GeometricAccents />

            {/* Sculpture Stage: Always shows still photo first; 3D R3F Canvas lazy-loaded only on chip activation when .glb exists */}
            <div className="absolute inset-x-0 bottom-0 flex justify-center items-end pointer-events-none">
              {is3DMode && canShow3D && activeSlide.modelPath ? (
                <div className="pointer-events-auto">
                  <DynamicSculptureViewer
                    modelPath={activeSlide.modelPath}
                    ariaLabel={`${activeSlide.alt} interactive 3D view`}
                    fallback={stillPhotoFallback}
                  />
                </div>
              ) : (
                stillPhotoFallback
              )}
            </div>
          </div>

          {/* Interactive 2.5D Tilt / 3D Viewer Activation Chip */}
          <div className="relative lg:static w-full flex flex-col items-center lg:items-start gap-1.5 mt-3 lg:mt-0 z-20">
            <button
              type="button"
              onClick={handleChipClick}
              aria-pressed={canShow3D ? is3DMode : isTiltEnabled}
              className="lg:absolute lg:bottom-11 lg:left-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-low/95 border border-outline/60 text-on-surface hover:border-primary transition-colors duration-state-change shadow-sm"
            >
              {canShow3D ? (
                <Rotate3d className="w-4 h-4 text-primary" aria-hidden="true" />
              ) : (
                <Move3d className="w-4 h-4 text-primary" aria-hidden="true" />
              )}
              <span className="font-label text-label-md">{chipLabel}</span>
            </button>

            <p className="lg:absolute lg:bottom-2 lg:left-2 bg-surface-container-low/90 px-2 py-0.5 rounded-xs font-body text-label-sm text-on-surface-muted text-center lg:text-left">
              {HERO_COPY.viewerCaption}
            </p>
          </div>
        </div>

        {/* Right Edge (Desktop) / Horizontal Row (Mobile & Tablet): Craft Discipline Pagination */}
        <div className="col-span-12 lg:col-span-1 flex justify-center lg:justify-end">
          <HeroSlides
            slides={slides}
            activeIndex={activeIndex}
            onSelect={setActiveIndex}
          />
        </div>
      </main>

      {/* Workshop Video Preview Modal */}
      {playModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-charcoal/40 backdrop-blur-[1px]"
            aria-hidden="true"
            onClick={closePlayModal}
          />
          <div
            ref={playModalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="play-modal-title"
            tabIndex={-1}
            className="relative z-10 w-full max-w-md bg-surface-container-low border border-outline/60 rounded-md p-6 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-outline/40">
              <h2
                id="play-modal-title"
                className="font-display text-headline-md text-on-surface"
              >
                {HERO_COPY.playModalTitle}
              </h2>
              <button
                type="button"
                aria-label="Close workshop film dialog"
                onClick={closePlayModal}
                className="w-9 h-9 rounded-xs border border-outline/50 flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-colors duration-state-change shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-4 font-body text-body-md text-on-surface-muted">
              {HERO_COPY.playModalBody}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

'use client';

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  Maximize2,
  Move3d,
  Rotate3d,
  RotateCcw,
  Ruler,
  ZoomIn,
} from 'lucide-react';
import { DETAIL_COPY } from '@/data/site';
import type { ResolvedProduct } from '@/lib/assets';
import { TiltImage } from '../viewer/TiltImage';

const DynamicSculptureViewer = dynamic(() => import('../viewer/SculptureViewer'), {
  ssr: false,
});

interface ProductViewerProps {
  product: ResolvedProduct;
}

type ViewerTab = 'photos' | '3d';

export function ProductViewer({ product }: ProductViewerProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const stageRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // Always show a still photo first on initial render
  const [activeTab, setActiveTab] = useState<ViewerTab>('photos');
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [isTiltEnabled, setIsTiltEnabled] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [showScale, setShowScale] = useState(false);

  const images = product.resolvedImages;
  const activeImage = images[selectedImageIdx] ?? images[0];
  const canShow3D = Boolean(product.hasModel && product.modelPath);

  useEffect(() => {
    if (prefersReducedMotion || !isTiltEnabled || activeTab !== '3d' || canShow3D) {
      return;
    }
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
  }, [prefersReducedMotion, isTiltEnabled, activeTab, canShow3D]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !isTiltEnabled || activeTab !== '3d' || canShow3D) {
      return;
    }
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

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const order: ViewerTab[] = ['photos', '3d'];
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % order.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + order.length) % order.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = order.length - 1;
    }
    if (nextIndex !== null) {
      event.preventDefault();
      setActiveTab(order[nextIndex]);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const handleZoom = () => {
    setZoom((prev) => (prev >= 1.24 ? 1 : Number((prev + 0.12).toFixed(2))));
  };

  const handleReset = () => {
    setZoom(1);
    setTilt({ x: 0, y: 0 });
  };

  const handleFullscreen = () => {
    const el = stageRef.current;
    if (!el) return;
    if (!document.fullscreenElement && el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  };

  const stillPhotoStage = (
    <TiltImage
      itemKey={`${product.slug}-${activeImage.src}`}
      src={activeImage.src}
      alt={activeImage.alt}
      width={activeImage.width}
      height={activeImage.height}
      isTransparentCutout={activeImage.isTransparentCutout}
      priority
      tiltX={tilt.x}
      tiltY={tilt.y}
      isTiltActive={activeTab === '3d' && isTiltEnabled && !canShow3D}
      reducedMotion={prefersReducedMotion}
      zoom={zoom}
      sizeVariant="detail"
    />
  );

  const stageBadgeText =
    activeTab === 'photos'
      ? DETAIL_COPY.stageBadgePhotos
      : canShow3D
        ? DETAIL_COPY.stageBadge3D
        : DETAIL_COPY.stageBadgeTilt;

  const chipLabel = canShow3D ? DETAIL_COPY.chipLabel3D : DETAIL_COPY.chipLabelTilt;

  return (
    <section
      className="col-span-12 lg:col-span-6 flex flex-col gap-4"
      aria-label="Piece viewer and gallery"
    >
      {/* Top Row: Back Link + Photos | 3D view Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/catalogue"
          className="inline-flex items-center gap-1.5 text-on-surface-muted hover:text-primary transition-colors duration-state-change py-1"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span className="font-label text-label-md uppercase tracking-wider">
            {DETAIL_COPY.backToCatalogue}
          </span>
        </Link>

        <div
          className="inline-flex items-center p-1 rounded-sm bg-surface-container border border-outline/40"
          role="tablist"
          aria-label="Viewer mode"
        >
          <button
            ref={(el) => {
              tabRefs.current[0] = el;
            }}
            type="button"
            id="tab-photos"
            role="tab"
            aria-selected={activeTab === 'photos'}
            aria-controls="panel-photos"
            tabIndex={activeTab === 'photos' ? 0 : -1}
            onClick={() => setActiveTab('photos')}
            onKeyDown={(e) => handleTabKeyDown(e, 0)}
            className={
              activeTab === 'photos'
                ? 'px-3.5 py-1.5 rounded-xs font-label text-label-md uppercase tracking-wider bg-primary text-on-primary transition-colors duration-state-change'
                : 'px-3.5 py-1.5 rounded-xs font-label text-label-md uppercase tracking-wider text-on-surface-muted hover:text-on-surface transition-colors duration-state-change'
            }
          >
            {DETAIL_COPY.photosTab}
          </button>
          <button
            ref={(el) => {
              tabRefs.current[1] = el;
            }}
            type="button"
            id="tab-3d"
            role="tab"
            aria-selected={activeTab === '3d'}
            aria-controls="panel-3d"
            tabIndex={activeTab === '3d' ? 0 : -1}
            onClick={() => setActiveTab('3d')}
            onKeyDown={(e) => handleTabKeyDown(e, 1)}
            className={
              activeTab === '3d'
                ? 'px-3.5 py-1.5 rounded-xs font-label text-label-md uppercase tracking-wider bg-primary text-on-primary transition-colors duration-state-change'
                : 'px-3.5 py-1.5 rounded-xs font-label text-label-md uppercase tracking-wider text-on-surface-muted hover:text-on-surface transition-colors duration-state-change'
            }
          >
            {DETAIL_COPY.threeDTab}
          </button>
        </div>
      </div>

      {/* Large Viewer Panel */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-full min-h-[380px] sm:min-h-[460px] rounded-sm border border-outline/40 bg-surface-container-low/80 overflow-hidden flex flex-col justify-between p-4 sm:p-5"
      >
        {/* Top Status & Scale Indicator */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <span className="font-label text-label-sm uppercase tracking-widest px-2.5 py-1 rounded-xs bg-surface-container border border-outline/40 text-on-surface-muted">
            {stageBadgeText}
          </span>

          {showScale && (
            <span className="font-label text-label-sm uppercase tracking-wider px-2.5 py-1 rounded-xs bg-surface-container border border-primary/50 text-primary tabular-nums">
              {product.dimensions}
            </span>
          )}
        </div>

        {/* Photos Panel (Initial default) */}
        <div
          id="panel-photos"
          role="tabpanel"
          aria-labelledby="tab-photos"
          hidden={activeTab !== 'photos'}
          className={
            activeTab === 'photos'
              ? 'relative flex-1 flex flex-col items-center justify-center py-4'
              : 'hidden'
          }
        >
          <div
            className="transition-transform duration-state-change ease-out"
            style={zoom !== 1 ? { transform: `scale(${zoom.toFixed(2)})` } : undefined}
          >
            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              width={activeImage.width}
              height={activeImage.height}
              priority
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 80vw, 520px"
              className={
                activeImage.isTransparentCutout
                  ? 'w-[260px] h-[300px] sm:w-[320px] sm:h-[360px] object-contain mx-auto'
                  : 'w-full max-w-[440px] h-[300px] sm:h-[360px] object-cover rounded-xs border border-outline/30 mx-auto'
              }
            />
          </div>

          {/* Honest interaction chip switching to 3D / tilt stage */}
          <button
            type="button"
            onClick={() => setActiveTab('3d')}
            className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-low/95 border border-outline/60 text-on-surface hover:border-primary transition-colors duration-state-change shadow-sm"
          >
            {canShow3D ? (
              <Rotate3d className="w-4 h-4 text-primary" aria-hidden="true" />
            ) : (
              <Move3d className="w-4 h-4 text-primary" aria-hidden="true" />
            )}
            <span className="font-label text-label-md">{chipLabel}</span>
          </button>
        </div>

        {/* 3D / Tilt Panel */}
        <div
          id="panel-3d"
          role="tabpanel"
          aria-labelledby="tab-3d"
          hidden={activeTab !== '3d'}
          className={
            activeTab === '3d'
              ? 'relative flex-1 flex flex-col items-center justify-center py-4'
              : 'hidden'
          }
        >
          {activeTab === '3d' && canShow3D && product.modelPath ? (
            <DynamicSculptureViewer
              modelPath={product.modelPath}
              ariaLabel={`${product.name} interactive 3D view`}
              fallback={stillPhotoStage}
            />
          ) : (
            stillPhotoStage
          )}

          {!canShow3D && (
            <button
              type="button"
              onClick={() => setIsTiltEnabled((prev) => !prev)}
              aria-pressed={isTiltEnabled}
              className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-low/95 border border-outline/60 text-on-surface hover:border-primary transition-colors duration-state-change shadow-sm"
            >
              <Move3d className="w-4 h-4 text-primary" aria-hidden="true" />
              <span className="font-label text-label-md">{chipLabel}</span>
            </button>
          )}
        </div>

        {/* Control Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-outline/30">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleZoom}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xs border border-outline/40 bg-surface hover:border-primary text-on-surface transition-colors duration-state-change"
            >
              <ZoomIn className="w-4 h-4 text-primary" aria-hidden="true" />
              <span className="font-label text-label-sm">
                {DETAIL_COPY.zoomControlLabel}
              </span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xs border border-outline/40 bg-surface hover:border-primary text-on-surface transition-colors duration-state-change"
            >
              <RotateCcw className="w-4 h-4 text-on-surface-muted" aria-hidden="true" />
              <span className="font-label text-label-sm">
                {DETAIL_COPY.resetControlLabel}
              </span>
            </button>

            <button
              type="button"
              onClick={handleFullscreen}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xs border border-outline/40 bg-surface hover:border-primary text-on-surface transition-colors duration-state-change"
            >
              <Maximize2 className="w-4 h-4 text-on-surface-muted" aria-hidden="true" />
              <span className="font-label text-label-sm">
                {DETAIL_COPY.fullscreenControlLabel}
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowScale((prev) => !prev)}
            aria-pressed={showScale}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xs border border-outline/50 bg-surface hover:border-primary text-on-surface transition-colors duration-state-change"
          >
            <Ruler className="w-4 h-4 text-primary" aria-hidden="true" />
            <span className="font-label text-label-sm">
              {DETAIL_COPY.actualSizeLabel}
            </span>
          </button>
        </div>
      </div>

      {/* Required 3D representation caption */}
      <p className="font-body text-body-sm text-on-surface-muted">
        {DETAIL_COPY.viewerCaption}
      </p>

      {/* Thumbnails */}
      <div
        className="grid grid-cols-4 gap-2.5 sm:gap-3"
        role="group"
        aria-label="Piece thumbnails"
      >
        {images.map((img, index) => {
          const isSelected = activeTab === 'photos' && selectedImageIdx === index;
          return (
            <button
              key={`${img.src}-${index}`}
              type="button"
              onClick={() => {
                setSelectedImageIdx(index);
                setActiveTab('photos');
              }}
              aria-label={img.label ?? `View photo ${index + 1}`}
              aria-pressed={isSelected}
              className={[
                'relative h-20 rounded-xs bg-surface-container-low overflow-hidden transition-colors duration-state-change',
                isSelected
                  ? 'border-2 border-primary'
                  : 'border border-outline/40 hover:border-primary',
              ].join(' ')}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="120px"
                className={
                  img.isTransparentCutout
                    ? 'h-full w-full object-contain p-1.5'
                    : 'h-full w-full object-cover'
                }
              />
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setActiveTab('3d')}
          aria-label={canShow3D ? 'Open 3D view' : 'Open tilt view'}
          aria-pressed={activeTab === '3d'}
          className={[
            'relative h-20 rounded-xs bg-surface-container-low p-1.5 flex items-center justify-center overflow-hidden transition-colors duration-state-change',
            activeTab === '3d'
              ? 'border-2 border-primary'
              : 'border border-outline/40 hover:border-primary',
          ].join(' ')}
        >
          <Image
            src={images[0].src}
            alt={`${product.name} interactive view thumbnail`}
            width={images[0].width}
            height={images[0].height}
            sizes="120px"
            className="h-full w-full object-contain opacity-90"
          />
          <span className="font-label text-label-sm uppercase tracking-wider absolute top-1 right-1 px-1.5 py-0.5 rounded-xs bg-primary text-on-primary">
            {canShow3D ? '3D' : 'Tilt'}
          </span>
        </button>
      </div>
    </section>
  );
}

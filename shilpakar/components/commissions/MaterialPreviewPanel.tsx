'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FORMS_COPY } from '@/data/site';

interface MaterialStudy {
  key: 'bronze' | 'copper' | 'wood' | 'stone';
  label: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  isCutout: boolean;
  haloColor: string;
}

const MATERIAL_STUDIES: MaterialStudy[] = [
  {
    key: 'bronze',
    label: 'Gilt Metal',
    src: '/images/manjushri-cutout.webp',
    alt: 'Illustrative material preview — cast metal finish',
    width: 974,
    height: 969,
    isCutout: true,
    haloColor: '#B08D57',
  },
  {
    key: 'copper',
    label: 'Copper',
    src: '/images/placeholder-copper-vessel.svg',
    alt: 'Illustrative material preview — hammered copper',
    width: 380,
    height: 480,
    isCutout: true,
    haloColor: '#A8492E',
  },
  {
    key: 'wood',
    label: 'Sal Wood',
    src: '/images/sal-wood-column.webp',
    alt: 'Illustrative material preview — carved seasoned timber',
    width: 840,
    height: 1125,
    isCutout: false,
    haloColor: '#8B6B4A',
  },
  {
    key: 'stone',
    label: 'Stone',
    src: '/images/placeholder-stone-sculpture.svg',
    alt: 'Illustrative material preview — hand-chiselled stone',
    width: 380,
    height: 480,
    isCutout: true,
    haloColor: '#B08D57',
  },
];

export function MaterialPreviewPanel() {
  const [activeKey, setActiveKey] = useState<MaterialStudy['key']>('bronze');
  const current =
    MATERIAL_STUDIES.find((item) => item.key === activeKey) ?? MATERIAL_STUDIES[0];

  return (
    <div className="rounded-sm border border-outline/50 bg-surface-container-low/80 p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-label text-label-md uppercase tracking-wider text-on-surface">
          {FORMS_COPY.commission.previewTitle}
        </span>
        <span className="font-label text-label-sm uppercase tracking-wider text-primary">
          {FORMS_COPY.commission.previewTag}
        </span>
      </div>

      <div className="relative h-48 rounded-xs border border-outline/30 bg-surface flex items-center justify-center overflow-hidden p-3">
        <svg className="w-36 h-36" viewBox="0 0 200 200" fill="none" aria-hidden="true">
          <circle cx="100" cy="100" r="84" fill={current.haloColor} opacity="0.55" />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center p-3">
          <Image
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            sizes="160px"
            className={
              current.isCutout
                ? 'h-40 w-36 object-contain'
                : 'h-40 w-32 object-cover rounded-xs border border-outline/30'
            }
          />
        </div>
      </div>

      <div
        className="grid grid-cols-2 sm:grid-cols-4 gap-2"
        role="group"
        aria-label="Preview material"
      >
        {MATERIAL_STUDIES.map((study) => {
          const active = study.key === activeKey;
          return (
            <button
              key={study.key}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveKey(study.key)}
              className={
                active
                  ? 'py-1.5 px-2 rounded-xs border border-primary bg-surface-container font-label text-label-sm text-on-surface transition-colors duration-state-change'
                  : 'py-1.5 px-2 rounded-xs border border-outline/40 bg-surface font-label text-label-sm text-on-surface-muted hover:border-outline transition-colors duration-state-change'
              }
            >
              {study.label}
            </button>
          );
        })}
      </div>

      <p className="font-body text-body-sm text-on-surface-muted">
        {FORMS_COPY.commission.previewCaption}
      </p>
    </div>
  );
}

import { DETAIL_COPY, FOOTER_COPY } from '@/data/site';
import type { ProvenanceStatus } from '@/data/products';

interface ProvenanceBadgeProps {
  provenance: ProvenanceStatus;
  isSamplePreview: boolean;
}

export function ProvenanceBadge({ provenance, isSamplePreview }: ProvenanceBadgeProps) {
  const isVerified = provenance === 'verified';

  return (
    <div className="rounded-sm border border-outline/50 bg-surface-container-low/80 p-4 flex flex-col gap-2">
      <div className="flex items-center justify-between gap-3">
        <span className="font-label text-label-lg uppercase tracking-wider text-on-surface">
          {DETAIL_COPY.provenanceTitle}
        </span>
        <span
          className={
            isVerified
              ? 'font-label text-label-sm uppercase tracking-wider px-2.5 py-0.5 rounded-xs bg-surface-container border border-primary/50 text-primary'
              : 'font-label text-label-sm uppercase tracking-wider px-2.5 py-0.5 rounded-xs bg-surface-container border border-outline/60 text-on-surface'
          }
        >
          {isVerified
            ? DETAIL_COPY.provenanceVerifiedBadge
            : DETAIL_COPY.provenanceToConfirmBadge}
        </span>
      </div>

      <p className="font-body text-body-sm text-on-surface-muted text-pretty">
        {isVerified
          ? DETAIL_COPY.provenanceVerifiedText
          : DETAIL_COPY.provenanceToConfirmText}
      </p>

      {isSamplePreview && (
        <p className="font-label text-label-sm uppercase tracking-wider text-on-surface-muted pt-1 border-t border-outline/30">
          {FOOTER_COPY.sampleNote}
        </p>
      )}
    </div>
  );
}

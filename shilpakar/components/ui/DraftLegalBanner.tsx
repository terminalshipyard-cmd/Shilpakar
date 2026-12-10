import { FileWarning } from 'lucide-react';
import { DRAFT_LEGAL_BANNER } from '@/data/pages';

export function DraftLegalBanner() {
  return (
    <div
      role="note"
      className="rounded-sm border border-primary/50 bg-surface-container px-4 py-3 flex items-start gap-3"
    >
      <FileWarning className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
      <p className="font-body text-body-sm text-on-surface">{DRAFT_LEGAL_BANNER}</p>
    </div>
  );
}

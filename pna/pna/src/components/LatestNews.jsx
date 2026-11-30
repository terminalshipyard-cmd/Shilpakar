import NewsletterSubscribe from './NewsletterSubscribe';

const newsItems = [
  {
    id: 'budget-finance-bill-2083-84',
    type: 'newsletter',
    title: 'Highlights on Budget & Finance Bill Amendments — FY 2083/84',
    description:
      'A comparative 25-page guide summarizing key changes in the Finance Bill, 2083 — covering revised individual income tax slabs, IT sector sweat equity exemptions, transfer pricing & Safe Harbour rules, securities and land/building capital gains rates, VAT Act amendments, and penalty waivers for non-compliers.',
    date: 'FY 2083/84 (2026)',
    headerLabel: 'Budget & Finance Bill',
    badgeBg: 'bg-primary',
    badgeText: 'text-on-primary',
    accentColor: 'bg-secondary-container',
    headerIcon: 'analytics',
    footerTag: 'Newsletter · 25 Pages',
    footerTagColor: 'text-secondary',
    fileSize: '382 KB',
    downloadHref: '/newsletters/budget-finance-bill-highlights-fy-2083-84.pdf',
    downloadFilename: 'Highlights-on-Budget-and-Finance-Bill-Amendments-FY-2083-84.pdf',
    downloadLabel: 'Download PDF',
  },
];

// ── Thumbnail sub-components ──────────────────────────────────────────────────
function NewsletterThumbnail({ item }) {
  return (
    <div className="w-full sm:w-72 md:w-80 shrink-0 aspect-[1/0.78] bg-surface-container-lowest rounded-lg border border-outline-variant/30 p-space-md shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between pb-1 border-b border-outline-variant/20">
        <span className="font-headline-sm text-[11px] font-bold text-primary italic tracking-tight">
          {item.headerLabel}
        </span>
        <div className={`w-4 h-4 rounded ${item.badgeBg} flex items-center justify-center`}>
          <span className={`text-[8px] font-bold ${item.badgeText}`}>PA</span>
        </div>
      </div>
      {/* Skeleton body */}
      <div className="grid grid-cols-2 gap-2 my-2">
        <div className="space-y-1">
          <div className={`h-1.5 w-16 ${item.accentColor} rounded`} />
          <div className="h-1 w-full bg-outline-variant/30 rounded" />
          <div className="h-1 w-5/6 bg-outline-variant/30 rounded" />
          <div className="h-1 w-4/6 bg-outline-variant/30 rounded" />
          <div className="h-1.5 w-12 bg-outline-variant/40 rounded mt-1.5" />
          <div className="h-1 w-full bg-outline-variant/20 rounded" />
        </div>
        <div className="space-y-1 bg-surface-container-low p-1 rounded">
          <div className="h-1.5 w-14 bg-secondary-container/40 rounded" />
          <div className="h-6 w-full bg-surface-container-high rounded flex items-center justify-center">
            {item.headerIcon && (
              <span className="material-symbols-outlined text-[14px] text-outline">{item.headerIcon}</span>
            )}
          </div>
          <div className="h-1 w-full bg-outline-variant/20 rounded" />
        </div>
      </div>
      {/* Footer */}
      <div className="flex items-center justify-between pt-1 border-t border-outline-variant/20 text-on-surface-variant font-label-md text-[10px]">
        <span className={`font-medium ${item.footerTagColor}`}>{item.footerTag}</span>
        <span className="flex items-center gap-0.5 text-primary font-semibold">
          <span className="material-symbols-outlined text-[12px]">picture_as_pdf</span>
          {item.fileSize}
        </span>
      </div>
    </div>
  );
}

function FlashAlertThumbnail({ item }) {
  return (
    <div className="w-full sm:w-72 md:w-80 shrink-0 aspect-[1/0.78] bg-surface-container-lowest rounded-lg border border-outline-variant/30 p-space-md shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between pb-1 border-b border-outline-variant/20">
        <div className="flex flex-col">
          <span className="font-label-md text-[9px] font-bold text-error uppercase tracking-wider">
            {item.headerLabel}
          </span>
          <span className="text-[9px] text-on-surface-variant">{item.headerDate}</span>
        </div>
        <div className="w-4 h-4 rounded bg-primary flex items-center justify-center">
          <span className="text-[8px] font-bold text-on-primary">PA</span>
        </div>
      </div>
      {/* Icon + skeleton */}
      <div className="flex gap-2 my-2 items-center">
        <div className={`w-12 h-10 ${item.previewIconBg} rounded flex items-center justify-center shrink-0`}>
          <span className={`material-symbols-outlined text-[18px] ${item.previewIconColor}`}>
            {item.previewIcon}
          </span>
        </div>
        <div className="space-y-1 flex-1">
          <div className="font-headline-sm text-[10px] font-bold text-primary leading-tight">
            {item.previewTitle}
          </div>
          <div className="h-1 w-full bg-outline-variant/30 rounded" />
          <div className="h-1 w-4/5 bg-outline-variant/20 rounded" />
        </div>
      </div>
      {/* Footer */}
      <div className="flex items-center justify-between pt-1 border-t border-outline-variant/20 text-on-surface-variant font-label-md text-[10px]">
        <span className={`font-medium ${item.footerTagColor}`}>{item.footerTag}</span>
        <span className="flex items-center gap-0.5 text-primary font-semibold">
          <span className="material-symbols-outlined text-[12px]">picture_as_pdf</span>
          {item.fileSize}
        </span>
      </div>
    </div>
  );
}

// ── NewsRow component ─────────────────────────────────────────────────────────
function NewsRow({ item }) {
  return (
    <div className="py-space-xl flex flex-col md:flex-row items-start md:items-center gap-gutter-lg border-b border-outline-variant/30 group">
      {/* Thumbnail */}
      {item.type === 'newsletter' ? (
        <NewsletterThumbnail item={item} />
      ) : (
        <FlashAlertThumbnail item={item} />
      )}

      {/* Text Content */}
      <div className="flex flex-col justify-center flex-1">
        <h3 className="font-headline-lg text-[28px] lg:text-[34px] font-medium text-[#0284c7] group-hover:text-primary transition-colors leading-tight mb-space-xs">
          {item.title}
        </h3>
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-space-sm">
          {item.description}
        </p>
        <div className="flex flex-wrap items-center gap-space-md text-body-sm text-on-surface-variant">
          <span className="flex items-center gap-1 font-medium">
            <span className="material-symbols-outlined text-[16px] text-secondary">calendar_today</span>
            {item.date}
          </span>
          <a
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-secondary-container/15 text-secondary hover:bg-secondary-container hover:text-on-primary font-semibold transition-colors"
            href={item.downloadHref}
            download={item.downloadFilename || true}
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            <span>{item.downloadLabel}</span>
          </a>
          <a
            className="inline-flex items-center gap-1 font-medium text-primary hover:text-secondary transition-colors"
            href={item.downloadHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="material-symbols-outlined text-[18px]">open_in_new</span>
            <span>View PDF</span>
          </a>
        </div>
      </div>
    </div>
  );
}

// ── Section ───────────────────────────────────────────────────────────────────
export default function LatestNews() {
  return (
    <section className="w-full py-space-xl lg:py-24" id="latest-news">
      <div className="w-full max-w-[1380px] mx-auto px-margin-sm md:px-margin lg:px-margin-lg">
        {/* Heading */}
        <div className="mb-space-xl">
          <h2 className="font-headline-xl text-[32px] lg:text-[40px] text-primary font-bold tracking-tight mb-space-sm">
            Latest News
          </h2>
          <div className="w-full h-[2px] bg-primary/15" />
        </div>

        {/* Rows or empty state */}
        {newsItems.length > 0 ? (
          <div className="flex flex-col">
            {newsItems.map((item) => (
              <NewsRow key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="glass-panel rounded-3xl flex flex-col items-center justify-center py-16 px-6 text-center">
            <div className="w-16 h-16 rounded-2xl bg-primary/8 flex items-center justify-center mb-space-md">
              <span className="material-symbols-outlined text-[36px] text-primary/60">
                newspaper
              </span>
            </div>
            <h3 className="font-headline-lg text-[24px] text-primary font-medium mb-space-xs">
              No news yet
            </h3>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">
              We'll post newsletters, circulars, and flash alerts here as they become available.
            </p>
          </div>
        )}

        {/* Newsletter Subscription Card (newsletter-1 reference) */}
        <NewsletterSubscribe />
      </div>
    </section>
  );
}

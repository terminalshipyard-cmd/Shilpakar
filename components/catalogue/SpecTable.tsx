import { DETAIL_COPY } from '@/data/site';

interface SpecTableProps {
  material: string;
  dimensions: string;
  weight: string;
  leadTime: string;
  careNotes: string;
}

export function SpecTable({
  material,
  dimensions,
  weight,
  leadTime,
  careNotes,
}: SpecTableProps) {
  const rows = [
    { label: DETAIL_COPY.specLabels.material, value: material, tabular: false },
    { label: DETAIL_COPY.specLabels.dimensions, value: dimensions, tabular: true },
    { label: DETAIL_COPY.specLabels.weight, value: weight, tabular: true },
    { label: DETAIL_COPY.specLabels.leadTime, value: leadTime, tabular: false },
    { label: DETAIL_COPY.specLabels.care, value: careNotes, tabular: false },
  ];

  return (
    <div className="border-t border-outline/40">
      <dl className="divide-y divide-outline/30">
        {rows.map((row, index) => (
          <div
            key={row.label}
            className={[
              'py-3 grid grid-cols-12 gap-3 sm:gap-4 items-baseline',
              index === rows.length - 1 ? 'border-b border-outline/40' : '',
            ].join(' ')}
          >
            <dt className="col-span-4 font-label text-label-md uppercase tracking-wider text-on-surface-muted">
              {row.label}
            </dt>
            <dd
              className={[
                'col-span-8 font-body text-body-md text-on-surface',
                row.tabular ? 'tabular-nums' : '',
              ].join(' ')}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

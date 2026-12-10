export interface TimelineStep {
  num: string;
  title: string;
  description: string;
}

interface TimelineStepsProps {
  id?: string;
  heading: string;
  steps: readonly TimelineStep[];
}

export function TimelineSteps({ id, heading, steps }: TimelineStepsProps) {
  return (
    <div id={id} className="flex flex-col gap-4 scroll-mt-6">
      <h2 className="font-label text-label-lg uppercase tracking-widest text-on-surface pb-2 border-b border-outline/40">
        {heading}
      </h2>

      <ol className="flex flex-col">
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          return (
            <li
              key={step.num}
              className={[
                'flex gap-4 ml-3 pl-5 relative',
                isLast ? '' : 'pb-5 border-l border-outline/50',
              ].join(' ')}
            >
              <span className="font-label text-label-sm tabular-nums text-primary bg-surface border border-outline/60 w-6 h-6 rounded-full flex items-center justify-center absolute -left-3 top-0">
                {step.num}
              </span>
              <div className="flex flex-col gap-0.5">
                <h3 className="font-title text-title-md text-on-surface">{step.title}</h3>
                <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                  {step.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

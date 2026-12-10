'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface AccordionItemData {
  id: string;
  title: string;
  content: string;
}

interface AccordionProps {
  items: AccordionItemData[];
}

export function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-outline/40 border-y border-outline/40">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-1">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`accordion-panel-${item.id}`}
                id={`accordion-btn-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full py-4 flex items-center justify-between gap-4 text-left text-on-surface hover:text-primary transition-colors duration-state-change"
              >
                <span className="font-title text-title-lg">{item.title}</span>
                <ChevronDown
                  className={[
                    'w-5 h-5 text-primary shrink-0 transition-transform duration-state-change',
                    isOpen ? 'rotate-180' : '',
                  ].join(' ')}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={`accordion-panel-${item.id}`}
              role="region"
              aria-labelledby={`accordion-btn-${item.id}`}
              hidden={!isOpen}
              className="pb-4 pr-6"
            >
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                {item.content}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

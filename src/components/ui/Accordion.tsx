import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Faq } from '@/types';
import { cn } from '@/utils/cn';

/** Accessible FAQ accordion (one item open at a time). */
export function Accordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="divide-y divide-mist-200 border-y border-mist-200">
      {items.map((item, i) => {
        const isOpen = open === i;
        const buttonId = `${baseId}-btn-${i}`;
        const panelId = `${baseId}-panel-${i}`;
        return (
          <div key={item.question}>
            <h3 className="text-base">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-5 text-start font-display text-[17px] font-bold text-brand-950 transition-colors hover:text-brand-700"
              >
                {item.question}
                <ChevronDown
                  className={cn(
                    'h-5 w-5 shrink-0 text-brand-600 transition-transform',
                    isOpen && 'rotate-180',
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>

            <div
              aria-hidden={!isOpen}
              id={panelId}
              role="region"
              aria-labelledby={buttonId}

              className="disclosure"
            >
              <div>
                <p className="pb-5 leading-8 text-muted">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

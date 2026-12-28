import React from 'react';
import { ExternalLink, MessageCircle } from 'lucide-react';
import { CURRENCY_SYMBOL } from '../../data/gearMock';
import { GearLang } from '../../i18n/gearUi';
import { SupportersUiStrings } from '../../i18n/supportersUi';
import {
  buildHighPriorityMessage,
  buildWhatsAppUrl,
} from '../../lib/gearWhatsapp';
import { HighPriorityItem } from '../../lib/supportersSync';

interface HighPrioritySectionProps {
  items: HighPriorityItem[];
  lang: GearLang;
  t: SupportersUiStrings;
}

function formatSquadSummary(squads: string[]): string {
  if (squads.length === 0) return '';
  if (squads.length <= 2) return squads.join(' · ');
  return `${squads[0]} +${squads.length - 1}`;
}

export default function HighPrioritySection({
  items,
  lang,
  t,
}: HighPrioritySectionProps) {
  if (items.length === 0) return null;

  return (
    <section className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-bold tracking-[0.15em] text-[#e8b84b] uppercase">
          {t.highPriorityTitle}
        </span>
        <span className="font-mono text-[10px] font-bold tracking-wider text-[#8f9287] uppercase tabular-nums">
          {items.length} {t.itemsShort}
        </span>
      </div>

      <div className="space-y-2">
        {items.map((item) => {
          const title = lang === 'ru' ? item.labelRu : item.label;
          const squadSummary = formatSquadSummary(item.squads);
          const waUrl = buildWhatsAppUrl(buildHighPriorityMessage(item));
          const hasPrice = item.unitPrice > 0;

          return (
            <div
              key={item.itemId}
              className="space-y-2 border border-[#e8b84b]/55 bg-[#1c1912] px-3 py-2.5"
            >
              {/* Row 1: Short human-readable title + quantity badge */}
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0 truncate font-display text-sm font-bold tracking-wide text-[#e5e2e1] uppercase">
                  {title}
                </div>
                {item.quantity > 1 && (
                  <span className="shrink-0 border border-[#e8b84b]/70 bg-[#e8b84b]/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#e8b84b] tabular-nums">
                    ×{item.quantity}
                  </span>
                )}
              </div>

              {/* Row 2: Tag + squad on left, product link + unit-price sponsor button on right */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-1.5 font-mono text-[10px] tracking-wider uppercase">
                  <span className="shrink-0 border border-[#4a4e52]/60 bg-[#121212] px-1.5 py-0.5 text-[#c2c9bc]">
                    {item.category}
                  </span>
                  {squadSummary && (
                    <span className="truncate text-[#8f9287]">
                      {squadSummary}
                    </span>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  {item.productUrl && (
                    <a
                      href={item.productUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${title} product link`}
                      className="flex h-8 w-8 items-center justify-center border border-[#4a4e52]/60 bg-[#121212] text-[#c2c9bc] transition-colors hover:border-[#e8b84b] hover:text-[#e8b84b]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center gap-1.5 border border-[#e8b84b] bg-[#e8b84b] px-2.5 font-mono text-[10px] font-bold tracking-wider text-[#121212] uppercase tabular-nums transition-colors hover:bg-[#f2ca6b]"
                  >
                    <MessageCircle className="h-3 w-3 shrink-0" />
                    <span>
                      {hasPrice
                        ? `${CURRENCY_SYMBOL}${item.unitPrice.toLocaleString('en-US')}${t.eachShort}`
                        : t.sponsorBtn}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

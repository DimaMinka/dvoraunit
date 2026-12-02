import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';
import { CURRENCY_SYMBOL } from '../../data/gearMock';
import { SupportersUiStrings } from '../../i18n/supportersUi';
import {
  buildSponsorRequestMessage,
  buildWhatsAppUrl,
} from '../../lib/gearWhatsapp';
import { ActiveGearRequest } from '../../lib/supportersSync';

interface ActiveRequestsSectionProps {
  requests: ActiveGearRequest[];
  t: SupportersUiStrings;
}

export default function ActiveRequestsSection({
  requests,
  t,
}: ActiveRequestsSectionProps) {
  const [expandedKey, setExpandedKey] = useState<string | null>(() => {
    if (requests.length === 0) return null;
    const first = requests[0];
    return `${first.squadId}-${first.slot}`;
  });

  if (requests.length === 0) return null;

  const totalAllIls = requests.reduce((sum, req) => sum + req.totalIls, 0);

  return (
    <section className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-bold tracking-[0.15em] text-[#ff8a80] uppercase">
          {t.activeRequestsTitle}
        </span>
        <span className="font-mono text-[10px] font-bold tracking-wider text-[#8f9287] uppercase tabular-nums">
          {requests.length} {t.operatorsUnit} · {CURRENCY_SYMBOL}{' '}
          {totalAllIls.toLocaleString('en-US')}
        </span>
      </div>

      <div className="space-y-2">
        {requests.map((req) => {
          const key = `${req.squadId}-${req.slot}`;
          const isExpanded = expandedKey === key;
          const slotStr = String(req.slot).padStart(2, '0');
          const fullWaUrl = buildWhatsAppUrl(buildSponsorRequestMessage(req));

          return (
            <div
              key={key}
              className="border border-[#d32f2f]/50 bg-[#1a1414]"
            >
              {/* Collapsed Header */}
              <button
                type="button"
                onClick={() =>
                  setExpandedKey((prev) => (prev === key ? null : key))
                }
                className="flex min-h-[54px] w-full items-center justify-between gap-2 px-3 py-2.5 text-left transition-colors hover:bg-[#231919]"
              >
                <div className="min-w-0">
                  <div className="font-mono text-xs font-bold tracking-wider text-[#e5e2e1]">
                    {req.squadId} · #{slotStr} {req.callsign}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] tracking-wider text-[#ff8a80] uppercase tabular-nums">
                    {req.items.length} {t.itemsShort}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span className="font-mono text-sm font-bold text-[#bccca1] tabular-nums">
                    {CURRENCY_SYMBOL} {req.totalIls.toLocaleString('en-US')}
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4 text-[#bccca1]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#8f9287]" />
                  )}
                </div>
              </button>

              {/* Expanded Items List */}
              {isExpanded && (
                <div className="space-y-2 border-t border-[#d32f2f]/30 bg-[#121212] px-3 py-3">
                  <div className="space-y-1.5">
                    {req.items.map((item) => {
                      const itemWaUrl = buildWhatsAppUrl(
                        buildSponsorRequestMessage(req, item),
                      );
                      return (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-2 border border-[#4a4e52]/40 bg-[#171717] px-2.5 py-2"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="truncate font-mono text-[11px] font-bold text-[#e5e2e1] uppercase">
                              {item.title}
                            </div>
                            <div className="mt-0.5 font-mono text-[10px] font-bold text-[#bccca1] tabular-nums">
                              {CURRENCY_SYMBOL}{' '}
                              {item.unitPrice.toLocaleString('en-US')}
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-1.5">
                            {item.productLinks[0] && (
                              <a
                                href={item.productLinks[0].url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${item.title} product link`}
                                className="flex h-8 w-8 items-center justify-center border border-[#4a4e52]/60 bg-[#121212] text-[#c2c9bc] transition-colors hover:border-[#bccca1] hover:text-[#bccca1]"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            )}
                            <a
                              href={itemWaUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-8 items-center gap-1 border border-[#bccca1]/70 bg-[#1e241b] px-2.5 font-mono text-[10px] font-bold tracking-wider text-[#bccca1] uppercase transition-colors hover:bg-[#bccca1] hover:text-[#121212]"
                            >
                              <MessageCircle className="h-3 w-3" />
                              <span>{t.sponsorBtn}</span>
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Full Request Button */}
                  <a
                    href={fullWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[40px] w-full items-center justify-center gap-2 border border-[#bccca1] bg-[#bccca1] px-3 font-mono text-[11px] font-bold tracking-[0.12em] text-[#121212] uppercase transition-colors hover:bg-[#d8e8bb]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>
                      {req.items.length > 1
                        ? `${t.sponsorFullKit} · ${CURRENCY_SYMBOL}${req.totalIls.toLocaleString('en-US')}`
                        : `${t.sponsorBtn} · ${CURRENCY_SYMBOL}${req.totalIls.toLocaleString('en-US')}`}
                    </span>
                  </a>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

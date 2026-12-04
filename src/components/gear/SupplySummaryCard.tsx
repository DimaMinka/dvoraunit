import React from 'react';
import { ExternalLink, HeartHandshake, Images } from 'lucide-react';
import { CURRENCY_SYMBOL, MockGearItem } from '../../data/gearMock';
import { GearUiStrings } from '../../i18n/gearUi';
import {
  FighterRecord,
  getDeficitSummary,
  getItemStats,
} from '../../lib/gearInventory';

interface SupplySummaryCardProps {
  item: MockGearItem;
  fighters: FighterRecord[];
  t: GearUiStrings;
  onOpenGallery: () => void;
}

export default function SupplySummaryCard({
  item,
  fighters,
  t,
  onOpenGallery,
}: SupplySummaryCardProps) {
  const isSized = item.type === 'sized';
  const summary = getDeficitSummary(fighters, item);
  const stats = getItemStats(fighters, item.id);

  const issuedValue = stats.issuedCount * item.unitPrice;
  const effectiveRaised = Math.max(item.raisedAmount, issuedValue);
  const totalScope = effectiveRaised + summary.neededAmount;
  const effectiveProgressPct =
    totalScope > 0
      ? Math.min(100, Math.round((effectiveRaised / totalScope) * 100))
      : summary.progressPct;

  const unitLabel = isSized ? t.kitLabel : t.unitLabel;
  const countLabel = isSized ? t.kitsUnit : t.patchesUnit;

  return (
    <section className="space-y-3 border border-[#4a4e52]/50 bg-[#171717] p-3.5">
      {/* Deficit Header */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#8f9287] uppercase">
          {t.statusLabel}
        </span>
        <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider uppercase tabular-nums">
          <span className="text-[#bccca1]">
            {t.filterIssued}: {stats.issuedCount}
          </span>
          <span className="text-[#4a4e52]">|</span>
          <span
            className={
              summary.missingCount > 0 ? 'text-[#ff8a80]' : 'text-[#8f9287]'
            }
          >
            {summary.missingCount > 0
              ? `${t.missingPrefix} ${summary.missingCount} ${countLabel}`
              : t.noDeficit}
          </span>
        </div>
      </div>

      {/* Breakdown Chips */}
      {summary.missingCount > 0 && (
        <div className="space-y-1.5">
          {isSized ? (
            <div className="divide-y divide-[#4a4e52]/30 border border-[#4a4e52]/40 bg-[#121212]/70">
              <div className="flex items-stretch">
                <span className="flex w-14 shrink-0 items-center border-r border-[#4a4e52]/30 px-2 py-1.5 font-mono text-[10px] font-bold text-[#8f9287] uppercase">
                  TOP
                </span>
                <div className="flex flex-wrap items-center gap-1.5 px-2 py-1.5">
                  {summary.sizeBreakdown.map((entry) => (
                    <span
                      key={`top-${entry.label}`}
                      className="border border-[#d32f2f]/50 bg-[#d32f2f]/10 px-2 py-0.5 font-mono text-[11px] font-bold text-[#ffdad6] tabular-nums"
                    >
                      {entry.label}×{entry.count}
                    </span>
                  ))}
                  {summary.unknownSizeCount > 0 && (
                    <span className="border border-[#8f9287]/60 bg-[#262626] px-2 py-0.5 font-mono text-[11px] font-bold text-[#c2c9bc] tabular-nums">
                      TBD×{summary.unknownSizeCount}
                    </span>
                  )}
                </div>
              </div>
              {summary.pantsBreakdown.length > 0 && (
                <div className="flex items-stretch">
                  <span className="flex w-14 shrink-0 items-center border-r border-[#4a4e52]/30 px-2 py-1.5 font-mono text-[10px] font-bold text-[#8f9287] uppercase">
                    PANTS
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5 px-2 py-1.5">
                    {summary.pantsBreakdown.map((entry) => (
                      <span
                        key={`pants-${entry.label}`}
                        className="border border-[#d32f2f]/50 bg-[#d32f2f]/10 px-2 py-0.5 font-mono text-[11px] font-bold text-[#ffdad6] tabular-nums"
                      >
                        {entry.label}×{entry.count}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {summary.missingSlots.map((slot) => (
                <span
                  key={slot}
                  className="border border-[#d32f2f]/50 bg-[#d32f2f]/10 px-2 py-0.5 font-mono text-[11px] font-bold text-[#ffdad6] tabular-nums"
                >
                  #{String(slot).padStart(2, '0')}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Cost Allocation */}
      <div className="flex items-center justify-between border-t border-[#4a4e52]/30 pt-2.5 font-mono text-xs tabular-nums">
        <span className="text-[#8f9287]">
          {unitLabel}{' '}
          <strong className="text-[#e5e2e1]">
            {item.unitPrice > 0
              ? `${CURRENCY_SYMBOL}${item.unitPrice.toLocaleString('en-US')}`
              : t.tbdLabel}
          </strong>
        </span>
        <span className="text-[#8f9287]">
          {t.neededLabel}{' '}
          <strong className="text-[#bccca1]">
            {CURRENCY_SYMBOL}
            {summary.neededAmount.toLocaleString('en-US')}
          </strong>
        </span>
      </div>

      {/* Product Links + Gallery Trigger */}
      <div className="flex flex-wrap gap-1.5">
        {item.productLinks.map((link) => (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#4a4e52]/60 bg-[#121212] px-2.5 py-1.5 font-mono text-[11px] font-bold tracking-wider text-[#c2c9bc] uppercase transition-colors hover:border-[#bccca1] hover:text-[#bccca1]"
          >
            <ExternalLink className="h-3 w-3" />
            <span>{link.label}</span>
          </a>
        ))}

        {item.gallery.some((slide) => Boolean(slide.imageUrl)) && (
          <button
            type="button"
            onClick={onOpenGallery}
            aria-label={t.galleryBtn}
            title={t.galleryBtn}
            className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center border border-[#bccca1]/60 bg-[#2e342b] p-2 text-[#bccca1] transition-colors hover:bg-[#54623f] hover:text-[#e5e2e1]"
          >
            <Images className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Fundraising Progress & Donate */}
      <div className="space-y-2 border-t border-[#4a4e52]/30 pt-2.5">
        <div className="flex items-center justify-between font-mono text-[11px] tabular-nums">
          <span className="text-[#8f9287] uppercase">{t.raisedLabel}</span>
          <span className="font-bold text-[#e5e2e1]">
            {CURRENCY_SYMBOL}
            {effectiveRaised.toLocaleString('en-US')} / {CURRENCY_SYMBOL}
            {totalScope.toLocaleString('en-US')}{' '}
            <span className="text-[#bccca1]">({effectiveProgressPct}%)</span>
          </span>
        </div>

        <div className="h-2 w-full overflow-hidden bg-[#2e342b]">
          <div
            className="h-full bg-[#bccca1] transition-all duration-300"
            style={{ width: `${effectiveProgressPct}%` }}
          />
        </div>

        <a
          href={item.donateUrl}
          className="flex min-h-[42px] w-full items-center justify-center gap-2 border border-[#bccca1]/70 bg-[#1e241b] px-3 font-mono text-xs font-bold tracking-[0.14em] text-[#bccca1] uppercase transition-colors hover:bg-[#bccca1] hover:text-[#121212]"
        >
          <HeartHandshake className="h-4 w-4" />
          <span>{t.donateBtn}</span>
        </a>
      </div>
    </section>
  );
}

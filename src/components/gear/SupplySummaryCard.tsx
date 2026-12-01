import React from 'react';
import { Camera, ExternalLink, HeartHandshake } from 'lucide-react';
import {
  CURRENCY_SYMBOL,
  MockFighter,
  MockGearItem,
  SHIRT_SIZES,
} from '../../data/gearMock';

interface SupplySummaryCardProps {
  item: MockGearItem;
  fighters: MockFighter[];
  onOpenGallery: () => void;
}

export default function SupplySummaryCard({
  item,
  fighters,
  onOpenGallery,
}: SupplySummaryCardProps) {
  const isSized = item.type === 'sized';
  const missingFighters = fighters.filter((f) =>
    isSized ? f.uniformStatus === 'MISSING' : f.patchStatus === 'MISSING',
  );
  const missingCount = missingFighters.length;
  const neededAmount = missingCount * item.unitPrice;
  const progressPct =
    neededAmount > 0
      ? Math.min(100, Math.round((item.raisedAmount / neededAmount) * 100))
      : 100;

  const sizeBreakdown = isSized
    ? SHIRT_SIZES.map((size) => ({
        label: size,
        count: missingFighters.filter((f) => f.shirtSize === size).length,
      })).filter((entry) => entry.count > 0)
    : [];

  const unitLabel = isSized ? 'KIT' : 'UNIT';
  const countLabel = isSized ? 'KITS' : 'PATCHES';

  return (
    <section className="space-y-3 border border-[#4a4e52]/50 bg-[#171717] p-3.5">
      {/* Deficit Header */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#8f9287] uppercase">
          STATUS:
        </span>
        <span
          className={`font-mono text-xs font-bold tracking-wider uppercase ${
            missingCount > 0 ? 'text-[#ff8a80]' : 'text-[#bccca1]'
          }`}
        >
          {missingCount > 0
            ? `MISSING: ${missingCount} ${countLabel}`
            : `ALL ISSUED // 0 DEFICIT`}
        </span>
      </div>

      {/* Breakdown Chips */}
      {missingCount > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {isSized
            ? sizeBreakdown.map((entry) => (
                <span
                  key={entry.label}
                  className="border border-[#d32f2f]/50 bg-[#d32f2f]/10 px-2 py-0.5 font-mono text-[11px] font-bold text-[#ffdad6] tabular-nums"
                >
                  {entry.label}×{entry.count}
                </span>
              ))
            : missingFighters.map((fighter) => (
                <span
                  key={fighter.slot}
                  className="border border-[#d32f2f]/50 bg-[#d32f2f]/10 px-2 py-0.5 font-mono text-[11px] font-bold text-[#ffdad6] tabular-nums"
                >
                  #{String(fighter.slot).padStart(2, '0')}
                </span>
              ))}
        </div>
      )}

      {/* Cost Allocation */}
      <div className="flex items-center justify-between border-t border-[#4a4e52]/30 pt-2.5 font-mono text-xs tabular-nums">
        <span className="text-[#8f9287]">
          {unitLabel}:{' '}
          <strong className="text-[#e5e2e1]">
            {CURRENCY_SYMBOL}
            {item.unitPrice.toLocaleString('en-US')}
          </strong>
        </span>
        <span className="text-[#8f9287]">
          NEEDED:{' '}
          <strong className="text-[#bccca1]">
            {CURRENCY_SYMBOL}
            {neededAmount.toLocaleString('en-US')}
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

        <button
          type="button"
          onClick={onOpenGallery}
          className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#bccca1]/60 bg-[#2e342b] px-2.5 py-1.5 font-mono text-[11px] font-bold tracking-wider text-[#bccca1] uppercase transition-colors hover:bg-[#54623f] hover:text-[#e5e2e1]"
        >
          <Camera className="h-3.5 w-3.5" />
          <span>GALLERY · {item.gallery.length}</span>
        </button>
      </div>

      {/* Fundraising Progress & Donate */}
      <div className="space-y-2 border-t border-[#4a4e52]/30 pt-2.5">
        <div className="flex items-center justify-between font-mono text-[11px] tabular-nums">
          <span className="text-[#8f9287] uppercase">RAISED:</span>
          <span className="font-bold text-[#e5e2e1]">
            {CURRENCY_SYMBOL}
            {item.raisedAmount.toLocaleString('en-US')} / {CURRENCY_SYMBOL}
            {neededAmount.toLocaleString('en-US')}{' '}
            <span className="text-[#bccca1]">({progressPct}%)</span>
          </span>
        </div>

        <div className="h-2 w-full overflow-hidden bg-[#2e342b]">
          <div
            className="h-full bg-[#bccca1] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <a
          href={item.donateUrl}
          className="flex min-h-[42px] w-full items-center justify-center gap-2 border border-[#bccca1]/70 bg-[#1e241b] px-3 font-mono text-xs font-bold tracking-[0.14em] text-[#bccca1] uppercase transition-colors hover:bg-[#bccca1] hover:text-[#121212]"
        >
          <HeartHandshake className="h-4 w-4" />
          <span>DONATE // SPONSOR</span>
        </a>
      </div>
    </section>
  );
}

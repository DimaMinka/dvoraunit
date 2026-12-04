import React from 'react';
import { Check, ChevronDown, ChevronUp, MessageCircle, Minus, X } from 'lucide-react';
import {
  MockGearItem,
  PANTS_INSEAMS,
  PANTS_WAISTS,
  PantsInseam,
  PantsWaist,
  RF2_PANTS_SIZES,
  RF2_SHIRT_SIZES,
  Rf2PantsSize,
  Rf2ShirtSize,
  SHIRT_SIZES,
  ShirtSize,
  SquadId,
} from '../../data/gearMock';
import { GearUiStrings } from '../../i18n/gearUi';
import {
  FighterRecord,
  FighterStatus,
  formatFighterSizeLabel,
  getFixedItemStatus,
} from '../../lib/gearInventory';
import {
  buildFighterSelfReport,
  buildWhatsAppUrl,
} from '../../lib/gearWhatsapp';

interface FighterRowProps {
  squadId: SquadId;
  item: MockGearItem;
  fighter: FighterRecord;
  status: FighterStatus;
  t: GearUiStrings;
  isExpanded: boolean;
  isClaimMode?: boolean;
  isSelectedForClaim?: boolean;
  isClaimedRemote?: boolean;
  onToggleExpand: () => void;
  onToggleStatus: () => void;
  onChangeShirtSize: (size: ShirtSize | null) => void;
  onChangePantsWaist: (waist: PantsWaist | null) => void;
  onChangePantsInseam: (inseam: PantsInseam | null) => void;
  onChangeRf2ShirtSize?: (size: Rf2ShirtSize | null) => void;
  onChangeRf2PantsSize?: (size: Rf2PantsSize | null) => void;
}

export default function FighterRow({
  squadId,
  item,
  fighter,
  status,
  t,
  isExpanded,
  isClaimMode = false,
  isSelectedForClaim = false,
  isClaimedRemote = false,
  onToggleExpand,
  onToggleStatus,
  onChangeShirtSize,
  onChangePantsWaist,
  onChangePantsInseam,
  onChangeRf2ShirtSize,
  onChangeRf2PantsSize,
}: FighterRowProps) {
  const isSized = item.type === 'sized';
  const isRf2 = item.id === 'combatex-rf2-uniform';
  const isFixed = getFixedItemStatus(squadId, fighter.slot, item.id) !== null || isClaimedRemote;
  const isMissing = status === 'MISSING';
  const isIssued = status === 'ISSUED' || isClaimedRemote;
  const slotLabel = String(fighter.slot).padStart(2, '0');
  const sizeLabel = formatFighterSizeLabel(fighter);
  const hasAnySize =
    fighter.shirtSize !== null ||
    fighter.pantsWaist !== null ||
    fighter.pantsInseam !== null;

  const selfReportUrl = buildWhatsAppUrl(
    buildFighterSelfReport(squadId, fighter, item),
  );

  const handleRowClick = () => {
    if (isSized) {
      onToggleExpand();
    } else {
      onToggleStatus();
    }
  };

  return (
    <div
      className={`border transition-colors ${
        isSelectedForClaim
          ? 'border-[#bccca1] bg-[#22281d] ring-1 ring-[#bccca1]/50'
          : isMissing
            ? 'border-[#d32f2f]/60 bg-[#1a1414]'
            : isIssued
              ? 'border-[#54623f]/60 bg-[#171a15]'
              : 'border-[#4a4e52]/40 bg-[#171717]'
      }`}
    >
      {/* Collapsed Row */}
      <div className="flex min-h-[50px] items-center justify-between gap-1.5 pr-2">
        <div className="flex min-w-0 flex-1 items-center">
          {/* Status Toggle Button: TBD -> MISSING -> ISSUED -> MISSING */}
          <button
            type="button"
            disabled={isFixed}
            onClick={(e) => {
              e.stopPropagation();
              if (!isFixed) onToggleStatus();
            }}
            aria-label={`Toggle status for ${fighter.callsign}`}
            className={`flex h-[50px] w-[46px] shrink-0 items-center justify-center border-r border-[#4a4e52]/30 transition-colors ${
              isFixed
                ? 'cursor-default opacity-80'
                : 'hover:bg-[#242424] active:bg-[#2e342b]'
            }`}
          >
            {isMissing ? (
              <span className="flex h-6 w-6 items-center justify-center border border-[#d32f2f] bg-[#d32f2f]/20 text-[#ff6b6b]">
                <X className="h-3.5 w-3.5 stroke-[2.5]" />
              </span>
            ) : isIssued || isSelectedForClaim ? (
              <span
                className={`flex h-6 w-6 items-center justify-center border ${
                  isSelectedForClaim
                    ? 'border-[#bccca1] bg-[#bccca1] text-[#121212]'
                    : 'border-[#bccca1] bg-[#bccca1]/15 text-[#bccca1]'
                }`}
              >
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
              </span>
            ) : (
              <span className="flex h-6 w-6 items-center justify-center border border-[#4a4e52]/70 bg-[#121212] text-[#8f9287]">
                <Minus className="h-3.5 w-3.5 stroke-[2.2]" />
              </span>
            )}
          </button>

          {/* Main Row Click Area */}
          <button
            type="button"
            disabled={!isSized && isFixed}
            onClick={handleRowClick}
            className={`flex min-h-[50px] min-w-0 flex-1 items-center justify-between gap-2 pl-2.5 text-left ${
              !isSized && isFixed ? 'cursor-default' : ''
            }`}
          >
            <div className="flex min-w-0 items-center gap-2">
              <span className="truncate font-mono text-xs font-bold tracking-wider text-[#e5e2e1]">
                {slotLabel} · {fighter.callsign}
              </span>
              {isMissing && (
                <span className="shrink-0 border border-[#d32f2f]/70 bg-[#d32f2f]/15 px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-widest text-[#ff8a80] uppercase">
                  {t.deficitBadge}
                </span>
              )}
            </div>

            {isSized ? (
              <div className="flex shrink-0 items-center gap-1.5">
                <span
                  className={`font-mono text-[11px] font-medium tabular-nums ${
                    (
                      isRf2
                        ? Boolean(fighter.rf2ShirtSize || fighter.rf2PantsSize)
                        : hasAnySize
                    )
                      ? 'text-[#c2c9bc]'
                      : 'text-[#8f9287]'
                  }`}
                >
                  {isRf2
                    ? fighter.rf2ShirtSize || fighter.rf2PantsSize
                      ? `${fighter.rf2ShirtSize ?? 'TBD'} · ${fighter.rf2PantsSize ?? 'TBD'}`
                      : t.sizeTbd
                    : hasAnySize
                      ? sizeLabel
                      : t.sizeTbd}
                </span>
                {isExpanded ? (
                  <ChevronUp className="h-4 w-4 text-[#bccca1]" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-[#8f9287]" />
                )}
              </div>
            ) : (
              <span className="shrink-0 font-mono text-xs font-bold text-[#bccca1] tabular-nums">
                #{slotLabel}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Expandable Size Picker + Self-Report for Sized Gear */}
      {isSized && isExpanded && (
        <div className="space-y-3 border-t border-[#4a4e52]/30 bg-[#121212] px-3 py-3">
          {isRf2 ? (
            <>
              {/* RF2 Shirt Size (S..4E) */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-mono text-[10px] tracking-wider uppercase">
                  <span className="text-[#8f9287]">{t.shirtSizeLabel}</span>
                  <span className="font-bold text-[#bccca1]">
                    [{t.selectedLabel}: {fighter.rf2ShirtSize ?? t.tbdLabel}]
                  </span>
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {RF2_SHIRT_SIZES.map((size) => {
                    const active = fighter.rf2ShirtSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => onChangeRf2ShirtSize?.(active ? null : size)}
                        className={`min-h-[38px] border font-mono text-xs font-bold transition-colors ${
                          active
                            ? 'border-[#bccca1] bg-[#bccca1] text-[#121212]'
                            : 'border-[#4a4e52]/50 bg-[#1a1a1a] text-[#c2c9bc] hover:border-[#bccca1]/60'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* RF2 Pants Size (S..3E) */}
              <div className="space-y-1.5 border-t border-[#4a4e52]/25 pt-2.5">
                <div className="flex items-center justify-between font-mono text-[10px] tracking-wider uppercase">
                  <span className="text-[#8f9287]">{t.pantsSizeLabel}</span>
                  <span className="font-bold text-[#bccca1]">
                    [{t.selectedLabel}: {fighter.rf2PantsSize ?? t.tbdLabel}]
                  </span>
                </div>
                <div className="grid grid-cols-6 gap-1.5">
                  {RF2_PANTS_SIZES.map((size) => {
                    const active = fighter.rf2PantsSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => onChangeRf2PantsSize?.(active ? null : size)}
                        className={`min-h-[38px] border font-mono text-xs font-bold transition-colors ${
                          active
                            ? 'border-[#bccca1] bg-[#bccca1] text-[#121212]'
                            : 'border-[#4a4e52]/50 bg-[#1a1a1a] text-[#c2c9bc] hover:border-[#bccca1]/60'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* 5.11 Shirt Size */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-wider uppercase">
              <span className="text-[#8f9287]">{t.shirtSizeLabel}</span>
              <span className="font-bold text-[#bccca1]">
                [{t.selectedLabel}: {fighter.shirtSize ?? t.tbdLabel}]
              </span>
            </div>
            <div className="grid grid-cols-6 gap-1.5">
              {SHIRT_SIZES.map((size) => {
                const active = fighter.shirtSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => onChangeShirtSize(active ? null : size)}
                    className={`min-h-[38px] border font-mono text-xs font-bold transition-colors ${
                      active
                        ? 'border-[#bccca1] bg-[#bccca1] text-[#121212]'
                        : 'border-[#4a4e52]/50 bg-[#1a1a1a] text-[#c2c9bc] hover:border-[#bccca1]/60'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pants Size */}
          <div className="space-y-2 border-t border-[#4a4e52]/25 pt-2.5">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-wider uppercase">
              <span className="text-[#8f9287]">{t.pantsSizeLabel}</span>
              <span className="font-bold text-[#bccca1] tabular-nums">
                [
                {fighter.pantsWaist !== null || fighter.pantsInseam !== null
                  ? `${fighter.pantsWaist ?? '??'}W × ${fighter.pantsInseam ?? '??'}L`
                  : t.tbdLabel}
                ]
              </span>
            </div>

            {/* Waist */}
            <div className="flex items-center gap-1.5">
              <span className="w-6 shrink-0 font-mono text-[10px] font-bold text-[#8f9287]">
                W:
              </span>
              <div className="grid flex-1 grid-cols-6 gap-1">
                {PANTS_WAISTS.map((waist) => {
                  const active = fighter.pantsWaist === waist;
                  return (
                    <button
                      key={waist}
                      type="button"
                      onClick={() => onChangePantsWaist(active ? null : waist)}
                      className={`min-h-[36px] border font-mono text-xs font-bold tabular-nums transition-colors ${
                        active
                          ? 'border-[#bccca1] bg-[#bccca1] text-[#121212]'
                          : 'border-[#4a4e52]/50 bg-[#1a1a1a] text-[#c2c9bc] hover:border-[#bccca1]/60'
                      }`}
                    >
                      {waist}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Inseam */}
            <div className="flex items-center gap-1.5">
              <span className="w-6 shrink-0 font-mono text-[10px] font-bold text-[#8f9287]">
                IN:
              </span>
              <div className="grid flex-1 grid-cols-3 gap-1.5">
                {PANTS_INSEAMS.map((inseam) => {
                  const active = fighter.pantsInseam === inseam;
                  return (
                    <button
                      key={inseam}
                      type="button"
                      onClick={() => onChangePantsInseam(active ? null : inseam)}
                      className={`min-h-[36px] border font-mono text-xs font-bold tabular-nums transition-colors ${
                        active
                          ? 'border-[#bccca1] bg-[#bccca1] text-[#121212]'
                          : 'border-[#4a4e52]/50 bg-[#1a1a1a] text-[#c2c9bc] hover:border-[#bccca1]/60'
                      }`}
                    >
                      {inseam}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
            </>
          )}

          {/* 1-tap Fighter Self-Report via WhatsApp */}
          <div className="border-t border-[#4a4e52]/25 pt-2.5">
            <a
              href={selfReportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[40px] w-full items-center justify-center gap-2 border border-[#bccca1]/60 bg-[#1e241b] px-3 font-mono text-[11px] font-bold tracking-[0.12em] text-[#bccca1] uppercase transition-colors hover:bg-[#bccca1] hover:text-[#121212]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{t.sendMyStatus}</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

import React from 'react';
import { Check, ChevronDown, ChevronUp, X } from 'lucide-react';
import {
  GearItemType,
  MockFighter,
  PANTS_INSEAMS,
  PANTS_WAISTS,
  PantsInseam,
  PantsWaist,
  SHIRT_SIZES,
  ShirtSize,
} from '../../data/gearMock';

interface FighterRowProps {
  fighter: MockFighter;
  itemType: Exclude<GearItemType, 'placeholder'>;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onToggleStatus: () => void;
  onChangeShirtSize: (size: ShirtSize) => void;
  onChangePantsWaist: (waist: PantsWaist) => void;
  onChangePantsInseam: (inseam: PantsInseam) => void;
}

export default function FighterRow({
  fighter,
  itemType,
  isExpanded,
  onToggleExpand,
  onToggleStatus,
  onChangeShirtSize,
  onChangePantsWaist,
  onChangePantsInseam,
}: FighterRowProps) {
  const status = itemType === 'sized' ? fighter.uniformStatus : fighter.patchStatus;
  const isMissing = status === 'MISSING';
  const slotLabel = String(fighter.slot).padStart(2, '0');

  const handleRowClick = () => {
    if (itemType === 'sized') {
      onToggleExpand();
    } else {
      onToggleStatus();
    }
  };

  return (
    <div
      className={`border transition-colors ${
        isMissing
          ? 'border-[#d32f2f]/60 bg-[#1a1414]'
          : 'border-[#4a4e52]/40 bg-[#171717]'
      }`}
    >
      {/* Collapsed Row */}
      <div className="flex min-h-[50px] items-center justify-between gap-2 pr-2.5">
        <div className="flex min-w-0 flex-1 items-center">
          {/* Status Toggle Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleStatus();
            }}
            aria-label={`Toggle status for ${fighter.callsign}`}
            className="flex h-[50px] w-[46px] shrink-0 items-center justify-center border-r border-[#4a4e52]/30 transition-colors hover:bg-[#242424] active:bg-[#2e342b]"
          >
            {isMissing ? (
              <span className="flex h-6 w-6 items-center justify-center border border-[#d32f2f] bg-[#d32f2f]/20 text-[#ff6b6b]">
                <X className="h-3.5 w-3.5 stroke-[2.5]" />
              </span>
            ) : (
              <span className="flex h-6 w-6 items-center justify-center border border-[#bccca1] bg-[#bccca1]/15 text-[#bccca1]">
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
              </span>
            )}
          </button>

          {/* Main Row Click Area */}
          <button
            type="button"
            onClick={handleRowClick}
            className="flex min-h-[50px] min-w-0 flex-1 items-center justify-between gap-2 pl-2.5 text-left"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span className="truncate font-mono text-xs font-bold tracking-wider text-[#e5e2e1]">
                {slotLabel} · {fighter.callsign}
              </span>
              {isMissing && (
                <span className="shrink-0 border border-[#d32f2f]/70 bg-[#d32f2f]/15 px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-widest text-[#ff8a80] uppercase">
                  DEFICIT
                </span>
              )}
            </div>

            {itemType === 'sized' ? (
              <div className="flex shrink-0 items-center gap-1.5">
                <span className="font-mono text-[11px] font-medium text-[#c2c9bc] tabular-nums">
                  {fighter.shirtSize} · {fighter.pantsWaist}×{fighter.pantsInseam}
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

      {/* Expandable Size Picker for 5.11 Uniform */}
      {itemType === 'sized' && isExpanded && (
        <div className="space-y-3 border-t border-[#4a4e52]/30 bg-[#121212] px-3 py-3">
          {/* Shirt Size */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-wider uppercase">
              <span className="text-[#8f9287]">5.11 COMBAT SHIRT:</span>
              <span className="font-bold text-[#bccca1]">
                [SELECTED: {fighter.shirtSize}]
              </span>
            </div>
            <div className="grid grid-cols-6 gap-1.5">
              {SHIRT_SIZES.map((size) => {
                const active = fighter.shirtSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => onChangeShirtSize(size)}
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
              <span className="text-[#8f9287]">5.11 STRYKE PANTS:</span>
              <span className="font-bold text-[#bccca1] tabular-nums">
                [{fighter.pantsWaist}W × {fighter.pantsInseam}L]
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
                      onClick={() => onChangePantsWaist(waist)}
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
                      onClick={() => onChangePantsInseam(inseam)}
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
        </div>
      )}
    </div>
  );
}

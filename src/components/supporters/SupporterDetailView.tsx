import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  MapPin,
  Share2,
  ShieldCheck,
} from 'lucide-react';
import { MockGearItem } from '../../data/gearMock';
import { SupporterRecord } from '../../data/supportersMock';
import { isLangToggleEnabled } from '../../lib/gearStorage';
import { GearLang } from '../../i18n/gearUi';
import { SupportersUiStrings } from '../../i18n/supportersUi';
import { AllSquadsState } from '../../lib/gearInventory';
import { getIssuedFightersForSupporterItem } from '../../lib/supportersSync';

interface SupporterDetailViewProps {
  supporter: SupporterRecord;
  gearItems: MockGearItem[];
  allSquadsState: AllSquadsState;
  lang: GearLang;
  t: SupportersUiStrings;
  linkCopied: boolean;
  onCopyLink: () => void;
  onChangeLang: (lang: GearLang) => void;
  onBack: () => void;
}

export default function SupporterDetailView({
  supporter,
  gearItems,
  allSquadsState,
  lang,
  t,
  linkCopied,
  onCopyLink,
  onChangeLang,
  onBack,
}: SupporterDetailViewProps) {
  const [expandedItemId, setExpandedItemId] = useState<string | null>(
    gearItems[0]?.id ?? null,
  );

  const displayName = lang === 'ru' ? supporter.nameRu : supporter.name;
  const displayLocation =
    lang === 'ru' ? supporter.locationRu : supporter.location;

  return (
    <div
      dir={t.dir}
      className="scanlines grid-backdrop min-h-screen bg-[#121212] text-[#e5e2e1] selection:bg-[#bccca1] selection:text-[#121212]"
    >
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[430px] flex-col">
        {/* Sticky Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#4a4e52]/40 bg-[#121212]/95 px-3 py-2.5 backdrop-blur-sm">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to supporters"
            className="flex h-10 min-w-[44px] items-center justify-center border border-[#4a4e52]/50 bg-[#1a1a1a] px-2.5 font-mono text-xs font-bold text-[#c2c9bc] transition-colors hover:border-[#bccca1] hover:text-[#bccca1] active:bg-[#2e342b]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <h1 className="truncate px-2 font-mono text-xs font-bold tracking-[0.12em] text-[#e5e2e1] uppercase">
            {t.detailPrefix} {displayName}
          </h1>

          {isLangToggleEnabled() ? (
            <div
              className="flex h-10 items-center border border-[#4a4e52]/50 bg-[#1a1a1a] font-mono text-[11px] font-bold"
              role="group"
              aria-label="Language switch"
            >
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`h-full px-2.5 transition-colors ${
                  lang === 'en'
                    ? 'bg-[#bccca1] text-[#121212]'
                    : 'text-[#8f9287] hover:text-[#e5e2e1]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('ru')}
                className={`h-full px-2.5 transition-colors ${
                  lang === 'ru'
                    ? 'bg-[#bccca1] text-[#121212]'
                    : 'text-[#8f9287] hover:text-[#e5e2e1]'
                }`}
              >
                RU
              </button>
            </div>
          ) : (
            <div className="w-10 shrink-0" />
          )}
        </header>

        {/* Main Content */}
        <main className="flex-1 space-y-4 px-3 pt-4 pb-12">
          {/* Supporter Summary Card */}
          <section className="space-y-2.5 border border-[#54623f]/60 bg-[#181c15] p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="font-display text-xl font-bold tracking-wide text-[#e5e2e1] uppercase">
                  {displayName}
                </div>
                <div className="mt-1 flex items-center gap-1 font-mono text-xs text-[#c2c9bc]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#bccca1]" />
                  <span>{displayLocation}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={onCopyLink}
                className="inline-flex shrink-0 items-center gap-1 border border-[#4a4e52]/60 bg-[#121212] px-2.5 py-1.5 font-mono text-[10px] font-bold tracking-wider text-[#c2c9bc] uppercase transition-colors hover:border-[#bccca1] hover:text-[#bccca1]"
              >
                {linkCopied ? (
                  <>
                    <Check className="h-3 w-3 text-[#bccca1]" />
                    <span className="text-[#bccca1]">{t.linkCopied}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3 w-3" />
                    <span>{t.copyProfileLink}</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-baseline justify-between border-t border-[#54623f]/40 pt-2.5">
              <span className="font-mono text-[11px] font-bold tracking-wider text-[#8f9287] uppercase">
                {t.colAmount}
              </span>
              <span className="font-mono text-lg font-bold text-[#bccca1] tabular-nums">
                {supporter.amountDisplay}
              </span>
            </div>
          </section>

          {/* Supplied Gear List */}
          <section className="space-y-2">
            <div className="font-mono text-[11px] font-bold tracking-[0.15em] text-[#bccca1] uppercase">
              {t.suppliedGearTitle}
            </div>

            <div className="space-y-2">
              {(() => {
                const issuedItems = gearItems
                  .map((item) => ({
                    item,
                    issuedFighters: getIssuedFightersForSupporterItem(
                      item.id,
                      allSquadsState,
                      supporter.id,
                    ),
                  }))
                  .filter(({ issuedFighters }) => issuedFighters.length > 0);

                if (
                  issuedItems.length === 0 &&
                  (supporter.cashContributionIls ?? 0) > 0
                ) {
                  return (
                    <div className="border border-[#54623f]/60 bg-[#181c15] p-3.5">
                      <div className="font-mono text-xs font-bold tracking-wider text-[#bccca1] uppercase">
                        {t.directFundingTitle}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#c2c9bc]">
                        {t.directFundingDesc}
                      </p>
                    </div>
                  );
                }

                return issuedItems.map(({ item, issuedFighters }) => {
                  const isExpanded = expandedItemId === item.id;

                  return (
                  <div
                    key={item.id}
                    className="border border-[#4a4e52]/50 bg-[#171717]"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedItemId((prev) =>
                          prev === item.id ? null : item.id,
                        )
                      }
                      className="flex min-h-[58px] w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left transition-colors hover:bg-[#1e231a]"
                    >
                      <div className="min-w-0 pr-2">
                        <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] uppercase">
                          <span className="text-[#bccca1]">[{item.category}]</span>
                          <span
                            className={`border px-1 py-0.2 ${
                              item.active
                                ? 'border-[#bccca1]/50 text-[#bccca1]'
                                : 'border-[#4a4e52]/50 text-[#8f9287]'
                            }`}
                          >
                            {item.active ? t.activeBadge : t.soonBadge}
                          </span>
                        </div>
                        <div className="mt-0.5 truncate font-display text-sm font-bold tracking-wide text-[#e5e2e1] uppercase">
                          {item.title}
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <span className="border border-[#4a4e52]/50 bg-[#121212] px-2 py-0.5 font-mono text-[10px] font-bold text-[#c2c9bc] tabular-nums">
                          {t.issuedToLabel}: {issuedFighters.length}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4 text-[#bccca1]" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-[#8f9287]" />
                        )}
                      </div>
                    </button>

                    {/* Expanded Issued Operators List */}
                    {isExpanded && (
                      <div className="space-y-2.5 border-t border-[#4a4e52]/30 bg-[#121212] px-3.5 py-3">
                        {issuedFighters.length === 0 ? (
                          <div className="font-mono text-[11px] text-[#8f9287] uppercase">
                            {t.noOperatorsAssigned}
                          </div>
                        ) : (
                          <div className="space-y-1.5">
                            {issuedFighters.map((ref) => (
                              <div
                                key={`${ref.squadId}-${ref.slot}`}
                                className="flex items-center justify-between border border-[#54623f]/50 bg-[#171a15] px-2.5 py-2 font-mono text-xs"
                              >
                                <div className="flex items-center gap-2">
                                  <ShieldCheck className="h-3.5 w-3.5 text-[#bccca1]" />
                                  <span className="font-bold text-[#e5e2e1]">
                                    {ref.squadId} · #
                                    {String(ref.slot).padStart(2, '0')}{' '}
                                    {ref.callsign}
                                  </span>
                                </div>
                                <span className="text-[10px] font-bold text-[#bccca1] uppercase">
                                  ISSUED
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
                });
              })()}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

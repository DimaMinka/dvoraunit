import React from 'react';
import { ArrowLeft, ArrowRight, Award, Mail, MapPin } from 'lucide-react';
import { SUPPORT_EMAIL } from '../../data/gearMock';
import { SupporterRecord } from '../../data/supportersMock';
import { isLangToggleEnabled } from '../../lib/gearStorage';
import { GearLang } from '../../i18n/gearUi';
import { SupportersUiStrings } from '../../i18n/supportersUi';
import { ActiveGearRequest, HighPriorityItem } from '../../lib/supportersSync';
import ActiveRequestsSection from './ActiveRequestsSection';
import HighPrioritySection from './HighPrioritySection';

interface SupportersHubViewProps {
  supporters: SupporterRecord[];
  highPriorityItems: HighPriorityItem[];
  activeRequests: ActiveGearRequest[];
  lang: GearLang;
  t: SupportersUiStrings;
  onChangeLang: (lang: GearLang) => void;
  onSelectSupporter: (id: string) => void;
  onBackToMain: () => void;
  onOpenGear: () => void;
}

export default function SupportersHubView({
  supporters,
  highPriorityItems,
  activeRequests,
  lang,
  t,
  onChangeLang,
  onSelectSupporter,
  onBackToMain,
  onOpenGear,
}: SupportersHubViewProps) {
  const top1 = supporters[0];
  const top2 = supporters[1];
  const top3 = supporters[2];

  const getName = (s: SupporterRecord) => (lang === 'ru' ? s.nameRu : s.name);
  const getLocation = (s: SupporterRecord) =>
    lang === 'ru' ? s.locationRu : s.location;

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
            onClick={onBackToMain}
            aria-label="Back to main"
            className="flex h-10 min-w-[44px] items-center justify-center border border-[#4a4e52]/50 bg-[#1a1a1a] px-2.5 font-mono text-xs font-bold text-[#c2c9bc] transition-colors hover:border-[#bccca1] hover:text-[#bccca1] active:bg-[#2e342b]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <h1 className="truncate px-2 font-mono text-xs font-bold tracking-[0.14em] text-[#e5e2e1] uppercase">
            {t.hubTitle}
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
        <main className="flex-1 space-y-5 px-3 pt-4 pb-28">
          {/* Top 3 Supporters */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold tracking-[0.15em] text-[#bccca1] uppercase">
                {t.top3Title}
              </span>
              <button
                type="button"
                onClick={onOpenGear}
                className="font-mono text-[10px] font-bold tracking-wider text-[#8f9287] uppercase transition-colors hover:text-[#bccca1]"
              >
                {t.backToGear}
              </button>
            </div>

            {/* #1 Card */}
            {top1 && (
              <button
                type="button"
                onClick={() => onSelectSupporter(top1.id)}
                className="group flex w-full flex-col gap-2 border border-[#bccca1]/70 bg-[#1a2016] p-3.5 text-left transition-colors hover:border-[#bccca1] hover:bg-[#222a1c]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 border border-[#bccca1] bg-[#bccca1] px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest text-[#121212]">
                    <Award className="h-3 w-3" />
                    #01
                  </span>
                  <span className="font-mono text-base font-bold text-[#bccca1] tabular-nums">
                    {top1.amountDisplay}
                  </span>
                </div>
                <div className="flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <div className="truncate font-display text-lg font-bold tracking-wide text-[#e5e2e1] uppercase">
                      {getName(top1)}
                    </div>
                    <div className="mt-0.5 flex items-center gap-1 font-mono text-[11px] text-[#8f9287]">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span className="truncate">{getLocation(top1)}</span>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] font-bold tracking-wider text-[#bccca1] uppercase">
                    {top1.issuedItemsCount ?? top1.gearItemIds.length} {t.itemsCountLabel} →
                  </span>
                </div>
              </button>
            )}

            {/* #2 and #3 Cards */}
            {(top2 || top3) && (
              <div className="grid grid-cols-2 gap-2">
                {[top2, top3].map((supporter, idx) => {
                  if (!supporter) return null;
                  const rank = idx + 2;
                  return (
                    <button
                      key={supporter.id}
                      type="button"
                      onClick={() => onSelectSupporter(supporter.id)}
                      className="flex flex-col justify-between gap-2 border border-[#4a4e52]/60 bg-[#171717] p-3 text-left transition-colors hover:border-[#bccca1] hover:bg-[#1e231a]"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="border border-[#4a4e52]/60 bg-[#121212] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#c2c9bc]">
                          #0{rank}
                        </span>
                        <span className="font-mono text-xs font-bold text-[#bccca1] tabular-nums">
                          {supporter.amountDisplay}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <div className="truncate font-display text-sm font-bold tracking-wide text-[#e5e2e1] uppercase">
                          {getName(supporter)}
                        </div>
                        <div className="mt-0.5 truncate font-mono text-[10px] text-[#8f9287]">
                          {getLocation(supporter)}
                        </div>
                      </div>
                      <div className="font-mono text-[10px] font-bold tracking-wider text-[#8f9287] uppercase">
                        {supporter.issuedItemsCount ?? supporter.gearItemIds.length} {t.itemsCountLabel} →
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* High Priority Items */}
          <HighPrioritySection items={highPriorityItems} lang={lang} t={t} />

          {/* Active Fighter Requests */}
          <ActiveRequestsSection requests={activeRequests} t={t} />

          {/* All Supporters Table */}
          <section className="space-y-2">
            <div className="font-mono text-[11px] font-bold tracking-[0.15em] text-[#bccca1] uppercase">
              {t.allSupportersTitle}
            </div>

            <div className="border border-[#4a4e52]/50 bg-[#151515]">
              {/* Table Header */}
              <div className="grid grid-cols-[32px_1fr_auto_28px] items-center gap-2 border-b border-[#4a4e52]/40 bg-[#1a1a1a] px-3 py-2 font-mono text-[10px] font-bold tracking-wider text-[#8f9287] uppercase">
                <span>#</span>
                <span>{t.colSupporter}</span>
                <span className="text-right">{t.colAmount}</span>
                <span />
              </div>

              {/* Rows */}
              <div className="divide-y divide-[#4a4e52]/30">
                {supporters.map((supporter, index) => (
                  <button
                    key={supporter.id}
                    type="button"
                    onClick={() => onSelectSupporter(supporter.id)}
                    className="grid min-h-[54px] w-full grid-cols-[32px_1fr_auto_28px] items-center gap-2 px-3 py-2.5 text-left transition-colors hover:bg-[#1e231a] active:bg-[#2e342b]"
                  >
                    <span className="font-mono text-xs font-bold text-[#8f9287] tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate font-display text-sm font-bold tracking-wide text-[#e5e2e1] uppercase">
                        {getName(supporter)}
                      </div>
                      <div className="truncate font-mono text-[10px] text-[#8f9287]">
                        {getLocation(supporter)}
                      </div>
                    </div>
                    <span className="font-mono text-xs font-bold text-[#bccca1] tabular-nums">
                      {supporter.amountDisplay}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 justify-self-end text-[#8f9287]" />
                  </button>
                ))}
              </div>
            </div>
          </section>
        </main>

        {/* Fixed Bottom Footer */}
        <footer className="fixed right-0 bottom-0 left-0 z-30 border-t border-[#4a4e52]/40 bg-[#121212]/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-sm">
          <div className="mx-auto w-full max-w-[406px]">
            <a
              href={`mailto:${SUPPORT_EMAIL}?subject=DVORA%20UNIT%20Support`}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 border border-[#bccca1] bg-[#bccca1] px-4 font-mono text-xs font-bold tracking-[0.14em] text-[#121212] uppercase transition-colors hover:bg-[#d8e8bb] active:bg-[#54623f] active:text-[#e5e2e1]"
            >
              <Mail className="h-4 w-4" />
              <span>{t.emailSupport}</span>
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Mail, Minus, Plus, Share2 } from 'lucide-react';
import {
  CURRENCY_SYMBOL,
  GEAR_CATEGORIES,
  GearCategory,
  MAX_SQUAD_SIZE,
  MIN_SQUAD_SIZE,
  MockGearItem,
  SQUADS,
  SUPPORT_EMAIL,
  SquadId,
  TOTAL_RAISED_MOCK,
} from '../../data/gearMock';
import { GearLang, GearUiStrings } from '../../i18n/gearUi';

interface GearHubViewProps {
  selectedSquad: SquadId;
  onSelectSquad: (squad: SquadId) => void;
  squadSize: number;
  onChangeSquadSize: (nextSize: number) => void;
  catalog: MockGearItem[];
  onSelectItem: (itemId: string) => void;
  onBackToMain: () => void;
  lang: GearLang;
  t: GearUiStrings;
  linkCopied: boolean;
  onCopyShareLink: () => void;
  onChangeLang: (lang: GearLang) => void;
}

export default function GearHubView({
  selectedSquad,
  onSelectSquad,
  squadSize,
  onChangeSquadSize,
  catalog,
  onSelectItem,
  onBackToMain,
  lang,
  t,
  linkCopied,
  onCopyShareLink,
  onChangeLang,
}: GearHubViewProps) {
  const [activeCategory, setActiveCategory] = useState<GearCategory>('ALL');

  const filteredCatalog =
    activeCategory === 'ALL'
      ? catalog
      : catalog.filter((item) => item.category === activeCategory);

  const handleDecrement = () => {
    if (squadSize > MIN_SQUAD_SIZE) {
      onChangeSquadSize(squadSize - 1);
    }
  };

  const handleIncrement = () => {
    if (squadSize < MAX_SQUAD_SIZE) {
      onChangeSquadSize(squadSize + 1);
    }
  };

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
        </header>

        {/* Main Content */}
        <main className="flex-1 space-y-5 px-3 pt-4 pb-28">
          {/* Unit Configuration */}
          <section className="space-y-3 border border-[#4a4e52]/40 bg-[#171717] p-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold tracking-[0.15em] text-[#bccca1] uppercase">
                {t.unitConfig}
              </span>
              <button
                type="button"
                onClick={onCopyShareLink}
                className="inline-flex items-center gap-1 border border-[#4a4e52]/60 bg-[#121212] px-2 py-1 font-mono text-[10px] font-bold tracking-wider text-[#c2c9bc] uppercase transition-colors hover:border-[#bccca1] hover:text-[#bccca1]"
              >
                {linkCopied ? (
                  <>
                    <Check className="h-3 w-3 text-[#bccca1]" />
                    <span className="text-[#bccca1]">{t.linkCopied}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3 w-3" />
                    <span>{t.copyLink}</span>
                  </>
                )}
              </button>
            </div>

            {/* Squad Selector SQ-01..SQ-07 */}
            <div className="grid grid-cols-4 gap-1.5">
              {SQUADS.map((squad) => {
                const isSelected = squad === selectedSquad;
                return (
                  <button
                    key={squad}
                    type="button"
                    onClick={() => onSelectSquad(squad)}
                    className={`min-h-[40px] border px-2 py-1.5 font-mono text-xs font-bold tracking-wider transition-colors ${
                      isSelected
                        ? 'border-[#bccca1] bg-[#bccca1] text-[#121212]'
                        : 'border-[#4a4e52]/50 bg-[#1e1e1e] text-[#c2c9bc] hover:border-[#bccca1]/60'
                    }`}
                  >
                    {squad}
                  </button>
                );
              })}
            </div>

            {/* Operators Count Stepper (1-30) */}
            <div className="flex items-center justify-between border-t border-[#4a4e52]/30 pt-3">
              <div>
                <div className="font-mono text-xs font-bold tracking-wider text-[#e5e2e1] uppercase">
                  {t.operatorsCount}
                </div>
                <div className="font-mono text-[10px] tracking-wider text-[#8f9287] uppercase">
                  {t.activeRosterSize}
                </div>
              </div>

              <div className="flex items-center border border-[#4a4e52]/60 bg-[#121212]">
                <button
                  type="button"
                  onClick={handleDecrement}
                  disabled={squadSize <= MIN_SQUAD_SIZE}
                  aria-label="Decrease operators count"
                  className="flex h-11 w-11 items-center justify-center text-[#c2c9bc] transition-colors hover:bg-[#2e342b] hover:text-[#bccca1] disabled:opacity-35 disabled:hover:bg-transparent"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-[44px] text-center font-mono text-base font-bold text-[#bccca1] tabular-nums">
                  {squadSize}
                </span>
                <button
                  type="button"
                  onClick={handleIncrement}
                  disabled={squadSize >= MAX_SQUAD_SIZE}
                  aria-label="Increase operators count"
                  className="flex h-11 w-11 items-center justify-center text-[#c2c9bc] transition-colors hover:bg-[#2e342b] hover:text-[#bccca1] disabled:opacity-35 disabled:hover:bg-transparent"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </section>

          {/* Category Tabs */}
          <nav
            aria-label="Gear categories"
            className="-mx-3 flex gap-1.5 overflow-x-auto px-3 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {GEAR_CATEGORIES.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] shrink-0 border px-3 py-1.5 font-mono text-[11px] font-bold tracking-[0.12em] uppercase transition-colors ${
                    isActive
                      ? 'border-[#bccca1] bg-[#2e342b] text-[#bccca1]'
                      : 'border-[#4a4e52]/40 bg-[#171717] text-[#8f9287] hover:border-[#4a4e52] hover:text-[#e5e2e1]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </nav>

          {/* Clean Equipment List */}
          <section className="space-y-2" aria-label="Equipment catalog">
            {filteredCatalog.map((item) => {
              if (!item.active) {
                return (
                  <div
                    key={item.id}
                    className="flex min-h-[60px] items-center justify-between border border-[#4a4e52]/30 bg-[#161616]/70 px-3.5 py-3 opacity-60"
                  >
                    <div className="min-w-0 pr-3">
                      <div className="font-mono text-[10px] tracking-[0.14em] text-[#8f9287] uppercase">
                        [{item.category}]
                      </div>
                      <div className="truncate font-display text-sm font-semibold tracking-wide text-[#c2c9bc] uppercase">
                        {item.title}
                      </div>
                    </div>
                    <span className="shrink-0 border border-[#4a4e52]/40 px-2 py-0.5 font-mono text-[10px] tracking-widest text-[#8f9287] uppercase">
                      {t.soonBadge}
                    </span>
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectItem(item.id)}
                  className="group flex min-h-[64px] w-full items-center justify-between border border-[#4a4e52]/50 bg-[#1a1a1a] px-3.5 py-3 text-left transition-colors hover:border-[#bccca1] hover:bg-[#22261e] active:bg-[#2e342b]"
                >
                  <div className="min-w-0 pr-3">
                    <div className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#bccca1] uppercase">
                      [{item.category}]
                    </div>
                    <div className="truncate font-display text-base font-bold tracking-wide text-[#e5e2e1] uppercase">
                      {item.title}
                    </div>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#4a4e52]/50 bg-[#121212] font-mono text-sm text-[#bccca1] transition-colors group-hover:border-[#bccca1] group-hover:bg-[#bccca1] group-hover:text-[#121212]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>
              );
            })}
          </section>

          {/* Total Raised Card */}
          <section className="border border-[#54623f]/60 bg-[#181c15] p-4">
            <div className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#bccca1]/80 uppercase">
              {t.projectImpact}
            </div>
            <div className="mt-1.5 flex items-baseline justify-between gap-2">
              <span className="font-mono text-xs font-bold tracking-wider text-[#c2c9bc] uppercase">
                {t.totalRaised}
              </span>
              <span className="font-mono text-xl font-bold text-[#bccca1] tabular-nums">
                {CURRENCY_SYMBOL} {TOTAL_RAISED_MOCK.toLocaleString('en-US')}+
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#8f9287]">
              {t.impactDesc}
            </p>
          </section>

          {/* Gratitude / Credits */}
          <section className="border border-[#4a4e52]/40 bg-[#151515] p-3.5">
            <div className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#bccca1]/80 uppercase">
              {t.creditsTitle}
            </div>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#c2c9bc]">
              {lang === 'ru' ? (
                <>
                  <li>• <strong className="text-[#e5e2e1]">Алексу (Германия)</strong> — за форму 5.11, весты, очки</li>
                  <li>• <strong className="text-[#e5e2e1]">Сослуживцу Косте (США)</strong> — за помощь с ботинками 5.11</li>
                  <li>• <strong className="text-[#e5e2e1]">Илье (Петах-Тиква)</strong> — за помощь с формой, вестами, очками, ботинками, ремнём для винтовки, кепкой 5.11</li>
                  <li>• <strong className="text-[#e5e2e1]">Дейву (Нью-Йорк)</strong> — за помощь с покупкой формы</li>
                </>
              ) : (
                <>
                  <li>• <strong className="text-[#e5e2e1]">Alex (Germany)</strong> — 5.11 uniforms, vests, eyewear</li>
                  <li>• <strong className="text-[#e5e2e1]">Kosta (USA)</strong> — fellow operator, 5.11 boots</li>
                  <li>• <strong className="text-[#e5e2e1]">Ilya (Petah Tikva)</strong> — uniforms, vests, eyewear, boots, rifle sling, 5.11 cap</li>
                  <li>• <strong className="text-[#e5e2e1]">Dave (New York)</strong> — uniform purchase support</li>
                </>
              )}
            </ul>
            <p className="mt-2.5 border-t border-[#4a4e52]/30 pt-2 text-[11px] leading-relaxed text-[#8f9287]">
              {t.creditsOutro}
            </p>
          </section>
        </main>

        {/* Fixed Bottom Footer */}
        <footer className="fixed right-0 bottom-0 left-0 z-30 border-t border-[#4a4e52]/40 bg-[#121212]/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-sm">
          <div className="mx-auto w-full max-w-[406px]">
            <a
              href={`mailto:${SUPPORT_EMAIL}?subject=DVORA%20UNIT%20Gear%20Support`}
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

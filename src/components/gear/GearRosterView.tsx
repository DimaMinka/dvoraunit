import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, MessageCircle, Share2 } from 'lucide-react';
import {
  MockGearItem,
  PantsInseam,
  PantsWaist,
  Rf2PantsSize,
  Rf2ShirtSize,
  ShirtSize,
  SquadId,
} from '../../data/gearMock';
import { SupporterRecord } from '../../data/supportersMock';
import { isLangToggleEnabled } from '../../lib/gearStorage';
import { GearLang, GearUiStrings } from '../../i18n/gearUi';
import {
  claimSlotInSupabase,
  fetchClaimedSlots,
  loadLocalClaim,
  saveLocalClaim,
} from '../../lib/gearClaims';
import {
  FighterRecord,
  getItemStats,
  getItemStatus,
} from '../../lib/gearInventory';
import {
  buildPatchClaimMessage,
  buildSquadSummaryReport,
  buildWhatsAppUrl,
} from '../../lib/gearWhatsapp';
import FighterRow from './FighterRow';
import GearGalleryModal from './GearGalleryModal';
import SupplySummaryCard from './SupplySummaryCard';

type RosterFilter = 'ALL' | 'MISSING' | 'ISSUED';

interface GearRosterViewProps {
  selectedSquad: SquadId;
  item: MockGearItem;
  fighters: FighterRecord[];
  lang: GearLang;
  t: GearUiStrings;
  linkCopied: boolean;
  topSupporters?: SupporterRecord[];
  onOpenSupporters?: (supporterId?: string) => void;
  onCopyShareLink: () => void;
  onChangeLang: (lang: GearLang) => void;
  onBackToHub: () => void;
  onToggleStatus: (slot: number) => void;
  onChangeShirtSize: (slot: number, size: ShirtSize | null) => void;
  onChangePantsWaist: (slot: number, waist: PantsWaist | null) => void;
  onChangePantsInseam: (slot: number, inseam: PantsInseam | null) => void;
  onChangeRf2ShirtSize: (slot: number, size: Rf2ShirtSize | null) => void;
  onChangeRf2PantsSize: (slot: number, size: Rf2PantsSize | null) => void;
}

export default function GearRosterView({
  selectedSquad,
  item,
  fighters,
  lang,
  t,
  linkCopied,
  topSupporters = [],
  onOpenSupporters,
  onCopyShareLink,
  onChangeLang,
  onBackToHub,
  onToggleStatus,
  onChangeShirtSize,
  onChangePantsWaist,
  onChangePantsInseam,
  onChangeRf2ShirtSize,
  onChangeRf2PantsSize,
}: GearRosterViewProps) {
  const [filter, setFilter] = useState<RosterFilter>('ALL');
  const [expandedSlot, setExpandedSlot] = useState<number | null>(null);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  const isClaimMode = false;
  const [remoteClaimedSlots, setRemoteClaimedSlots] = useState<number[]>([]);
  const [pendingSlot, setPendingSlot] = useState<number | null>(null);
  const [confirmedSlot, setConfirmedSlot] = useState<number | null>(() =>
    isClaimMode ? loadLocalClaim(selectedSquad, item.id) : null,
  );
  const [isClaiming, setIsClaiming] = useState(false);
  const [claimError, setClaimError] = useState<string | null>(null);

  useEffect(() => {
    if (!isClaimMode) return;
    setConfirmedSlot(loadLocalClaim(selectedSquad, item.id));
    setPendingSlot(null);
    setClaimError(null);

    let cancelled = false;
    fetchClaimedSlots(selectedSquad, item.id).then((slots) => {
      if (!cancelled) {
        setRemoteClaimedSlots(slots);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [isClaimMode, selectedSquad, item.id]);

  const isSized = item.type === 'sized';
  const stats = getItemStats(fighters, item.id);

  const filteredFighters = fighters.filter((fighter) => {
    if (filter === 'ALL') return true;
    return getItemStatus(fighter, item.id) === filter;
  });

  const squadReportUrl = buildWhatsAppUrl(
    buildSquadSummaryReport(selectedSquad, fighters, item),
  );

  const handleSelectClaimSlot = (slot: number) => {
    if (!isClaimMode || confirmedSlot !== null) return;
    if (remoteClaimedSlots.includes(slot)) return;
    setClaimError(null);
    setPendingSlot((prev) => (prev === slot ? null : slot));
  };

  const handleConfirmClaim = async () => {
    if (!isClaimMode || pendingSlot === null || isClaiming) return;
    const fighter = fighters.find((f) => f.slot === pendingSlot);
    if (!fighter) return;

    setIsClaiming(true);
    setClaimError(null);

    const result = await claimSlotInSupabase(
      selectedSquad,
      item.id,
      pendingSlot,
      fighter.callsign,
    );

    if (result.ok === false && result.reason === 'already_claimed') {
      setClaimError(t.alreadyClaimedError);
      setPendingSlot(null);
      const updated = await fetchClaimedSlots(selectedSquad, item.id);
      setRemoteClaimedSlots(updated);
      setIsClaiming(false);
      return;
    }

    saveLocalClaim(selectedSquad, item.id, pendingSlot);
    setConfirmedSlot(pendingSlot);
    setRemoteClaimedSlots((prev) =>
      prev.includes(pendingSlot) ? prev : [...prev, pendingSlot],
    );
    setPendingSlot(null);
    setIsClaiming(false);

    const msg = buildPatchClaimMessage(selectedSquad, pendingSlot, fighter.callsign);
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  const confirmedFighter =
    confirmedSlot !== null
      ? fighters.find((f) => f.slot === confirmedSlot)
      : undefined;

  return (
    <div
      dir={t.dir}
      className="scanlines grid-backdrop min-h-screen bg-[#121212] text-[#e5e2e1] selection:bg-[#bccca1] selection:text-[#121212]"
    >
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[430px] flex-col">
        {/* Sticky Header (no duplicate squad label) */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#4a4e52]/40 bg-[#121212]/95 px-3 py-2.5 backdrop-blur-sm">
          <button
            type="button"
            onClick={onBackToHub}
            aria-label="Back to gear hub"
            className="flex h-10 min-w-[44px] items-center justify-center border border-[#4a4e52]/50 bg-[#1a1a1a] px-2.5 font-mono text-xs font-bold text-[#c2c9bc] transition-colors hover:border-[#bccca1] hover:text-[#bccca1] active:bg-[#2e342b]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <h1 className="truncate px-2 font-mono text-xs font-bold tracking-[0.12em] text-[#e5e2e1] uppercase">
            {selectedSquad} // {item.shortHeaderTitle}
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
        <main className="flex-1 space-y-3 px-3 pt-3 pb-28">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold tracking-[0.12em] text-[#8f9287] uppercase">
                {selectedSquad} // {t.activeRosterSize}
              </span>
              <button
                type="button"
                onClick={onCopyShareLink}
                className="inline-flex items-center gap-1 border border-[#4a4e52]/60 bg-[#171717] px-2 py-1 font-mono text-[10px] font-bold tracking-wider text-[#c2c9bc] uppercase transition-colors hover:border-[#bccca1] hover:text-[#bccca1]"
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

            {/* Filter Tabs */}
            <div className="grid grid-cols-3 gap-1.5" role="tablist" aria-label="Roster filter">
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'ALL'}
                onClick={() => setFilter('ALL')}
                className={`min-h-[40px] border px-2 font-mono text-[11px] font-bold tracking-wider uppercase tabular-nums transition-colors ${
                  filter === 'ALL'
                    ? 'border-[#bccca1] bg-[#2e342b] text-[#bccca1]'
                    : 'border-[#4a4e52]/40 bg-[#171717] text-[#8f9287] hover:text-[#e5e2e1]'
                }`}
              >
                {t.filterAll} ({stats.total})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'MISSING'}
                onClick={() => setFilter('MISSING')}
                className={`min-h-[40px] border px-2 font-mono text-[11px] font-bold tracking-wider uppercase tabular-nums transition-colors ${
                  filter === 'MISSING'
                    ? 'border-[#d32f2f] bg-[#d32f2f]/20 text-[#ff8a80]'
                    : 'border-[#4a4e52]/40 bg-[#171717] text-[#8f9287] hover:text-[#e5e2e1]'
                }`}
              >
                {t.filterMissing} ({stats.missingCount})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'ISSUED'}
                onClick={() => setFilter('ISSUED')}
                className={`min-h-[40px] border px-2 font-mono text-[11px] font-bold tracking-wider uppercase tabular-nums transition-colors ${
                  filter === 'ISSUED'
                    ? 'border-[#bccca1] bg-[#2e342b] text-[#bccca1]'
                    : 'border-[#4a4e52]/40 bg-[#171717] text-[#8f9287] hover:text-[#e5e2e1]'
                }`}
              >
                {t.filterIssued} ({stats.issuedCount})
              </button>
            </div>

          {/* Claim Mode Info Notice (EN/RU + HE) */}
          {isClaimMode && (
            <div className="space-y-2.5 border border-[#54623f]/60 bg-[#181c15] p-3">
              <div>
                <div className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#bccca1] uppercase">
                  {t.claimNoticeTitle}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#c2c9bc]">
                  {t.claimNoticeBody}
                </p>
              </div>
              <div
                dir="rtl"
                style={{ fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif' }}
                className="border-t border-[#54623f]/40 pt-2 text-right"
              >
                <div className="text-xs font-bold text-[#bccca1]">
                  בחירת מספר להזמנת פאצ׳ים
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[#c2c9bc]">
                  בחרו מספר פנוי אהוב להזמנת הפאצ׳ים. השמות כאן בדויים לאווירה בלבד — שום מידע אישי לא נשמר. פשוט תבחרו מספר פנוי ולחצו על הכפתור למטה לשליחה.
                </p>
              </div>
            </div>
          )}

          {/* Claim Mode Status / Error Banner */}
          {isClaimMode && confirmedSlot !== null && (
            <div className="border border-[#bccca1]/70 bg-[#1e241b] px-3 py-2 font-mono text-xs font-bold tracking-wider text-[#bccca1] uppercase">
              {t.confirmedBadge}: #{String(confirmedSlot).padStart(2, '0')}
            </div>
          )}
          {isClaimMode && claimError && (
            <div className="border border-[#d32f2f] bg-[#d32f2f]/15 px-3 py-2 font-mono text-xs font-bold tracking-wider text-[#ff8a80] uppercase">
              {claimError}
            </div>
          )}

          {/* Fighter List */}
          <section className="space-y-1.5" aria-label="Squad roster">
            {filteredFighters.length === 0 ? (
              <div className="border border-[#4a4e52]/40 bg-[#171717] px-4 py-6 text-center font-mono text-xs tracking-wider text-[#8f9287] uppercase">
                {t.emptyFilter} [{filter}]
              </div>
            ) : (
              filteredFighters.map((fighter) => (
                <React.Fragment key={fighter.slot}>
                  <FighterRow
                    squadId={selectedSquad}
                    item={item}
                    fighter={fighter}
                    status={getItemStatus(fighter, item.id)}
                    t={t}
                    isExpanded={isSized && expandedSlot === fighter.slot}
                    isClaimMode={isClaimMode}
                    isSelectedForClaim={isClaimMode && pendingSlot === fighter.slot}
                    isClaimedRemote={isClaimMode && remoteClaimedSlots.includes(fighter.slot)}
                    onToggleExpand={() =>
                      setExpandedSlot((prev) =>
                        prev === fighter.slot ? null : fighter.slot,
                      )
                    }
                    onToggleStatus={() =>
                      isClaimMode
                        ? handleSelectClaimSlot(fighter.slot)
                        : onToggleStatus(fighter.slot)
                    }
                    onChangeShirtSize={(size) => onChangeShirtSize(fighter.slot, size)}
                    onChangePantsWaist={(waist) => onChangePantsWaist(fighter.slot, waist)}
                    onChangePantsInseam={(inseam) => onChangePantsInseam(fighter.slot, inseam)}
                    onChangeRf2ShirtSize={(size) => onChangeRf2ShirtSize(fighter.slot, size)}
                    onChangeRf2PantsSize={(size) => onChangeRf2PantsSize(fighter.slot, size)}
                  />
                </React.Fragment>
              ))
            )}
          </section>

          {/* Supply Summary Card (hidden in Quick Claim mode) */}
          {!isClaimMode && (
            <SupplySummaryCard
              item={item}
              fighters={fighters}
              t={t}
              onOpenGallery={() => setIsGalleryOpen(true)}
            />
          )}

          {/* Top 3 Supporters */}
          {topSupporters.length > 0 && (
            <section className="border border-[#4a4e52]/40 bg-[#151515] p-3.5">
              <div className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#bccca1]/80 uppercase">
                {t.creditsTitle}
              </div>
              <div className="mt-2.5 space-y-1.5">
                {topSupporters.map((supporter, idx) => (
                  <button
                    key={supporter.id}
                    type="button"
                    onClick={() => onOpenSupporters?.(supporter.id)}
                    className="flex w-full items-center justify-between border border-[#4a4e52]/30 bg-[#1a1a1a] px-2.5 py-2 text-left font-mono text-xs transition-colors hover:border-[#bccca1] hover:bg-[#22261e]"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="text-[10px] font-bold text-[#bccca1]">
                        #0{idx + 1}
                      </span>
                      <span className="truncate font-bold text-[#e5e2e1] uppercase">
                        {lang === 'ru' ? supporter.nameRu : supporter.name}
                      </span>
                      <span className="truncate text-[10px] text-[#8f9287]">
                        · {lang === 'ru' ? supporter.locationRu : supporter.location}
                      </span>
                    </div>
                    <span className="shrink-0 font-bold text-[#bccca1] tabular-nums">
                      {supporter.amountDisplay} →
                    </span>
                  </button>
                ))}
              </div>
              {onOpenSupporters && (
                <button
                  type="button"
                  onClick={() => onOpenSupporters()}
                  className="mt-3 flex min-h-[38px] w-full items-center justify-center gap-1.5 border border-[#bccca1]/60 bg-[#1e241b] px-3 font-mono text-[11px] font-bold tracking-wider text-[#bccca1] uppercase transition-colors hover:bg-[#bccca1] hover:text-[#121212]"
                >
                  <span>
                    {lang === 'ru'
                      ? 'ВСЕ САППОРТЕРЫ И ТОП-3 →'
                      : 'VIEW TOP 3 & ALL SUPPORTERS →'}
                  </span>
                </button>
              )}
            </section>
          )}
        </main>

        {/* Fixed Bottom Footer */}
        <footer className="fixed right-0 bottom-0 left-0 z-30 border-t border-[#4a4e52]/40 bg-[#121212]/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-sm">
          <div className="mx-auto w-full max-w-[406px]">
            {isClaimMode ? (
              confirmedSlot !== null ? (
                <button
                  type="button"
                  disabled
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 border border-[#54623f]/60 bg-[#181c15] px-4 font-mono text-xs font-bold tracking-[0.14em] text-[#bccca1] uppercase"
                >
                  <Check className="h-4 w-4" />
                  <span>
                    {t.confirmedBadge} (#{String(confirmedSlot).padStart(2, '0')}
                    {confirmedFighter ? ` · ${confirmedFighter.callsign}` : ''})
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={pendingSlot === null || isClaiming}
                  onClick={handleConfirmClaim}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 border border-[#bccca1] bg-[#bccca1] px-4 font-mono text-xs font-bold tracking-[0.14em] text-[#121212] uppercase transition-colors hover:bg-[#d8e8bb] active:bg-[#54623f] active:text-[#e5e2e1] disabled:border-[#4a4e52]/50 disabled:bg-[#1a1a1a] disabled:text-[#8f9287]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>
                    {isClaiming
                      ? t.claimingText
                      : pendingSlot !== null
                        ? `${t.confirmAndSendWa} (#${String(pendingSlot).padStart(2, '0')})`
                        : t.selectYourNumber}
                  </span>
                </button>
              )
            ) : (
              <a
                href={squadReportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] w-full items-center justify-center gap-2 border border-[#bccca1] bg-[#bccca1] px-4 font-mono text-xs font-bold tracking-[0.14em] text-[#121212] uppercase transition-colors hover:bg-[#d8e8bb] active:bg-[#54623f] active:text-[#e5e2e1]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.sendSquadReport}</span>
              </a>
            )}
          </div>
        </footer>

        {/* Gallery Modal */}
        <GearGalleryModal
          isOpen={isGalleryOpen}
          itemTitle={item.title}
          slides={item.gallery}
          t={t}
          onClose={() => setIsGalleryOpen(false)}
        />
      </div>
    </div>
  );
}

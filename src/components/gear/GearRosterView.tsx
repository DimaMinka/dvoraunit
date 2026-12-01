import React, { useState } from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import {
  MockFighter,
  MockGearItem,
  PantsInseam,
  PantsWaist,
  ShirtSize,
  SquadId,
} from '../../data/gearMock';
import FighterRow from './FighterRow';
import GearGalleryModal from './GearGalleryModal';
import SupplySummaryCard from './SupplySummaryCard';

type RosterFilter = 'ALL' | 'MISSING' | 'ISSUED';

interface GearRosterViewProps {
  selectedSquad: SquadId;
  item: MockGearItem;
  fighters: MockFighter[];
  lang: 'en' | 'ru';
  onChangeLang: (lang: 'en' | 'ru') => void;
  onBackToHub: () => void;
  onToggleStatus: (slot: number) => void;
  onChangeShirtSize: (slot: number, size: ShirtSize) => void;
  onChangePantsWaist: (slot: number, waist: PantsWaist) => void;
  onChangePantsInseam: (slot: number, inseam: PantsInseam) => void;
}

export default function GearRosterView({
  selectedSquad,
  item,
  fighters,
  lang,
  onChangeLang,
  onBackToHub,
  onToggleStatus,
  onChangeShirtSize,
  onChangePantsWaist,
  onChangePantsInseam,
}: GearRosterViewProps) {
  const [filter, setFilter] = useState<RosterFilter>('ALL');
  const [expandedSlot, setExpandedSlot] = useState<number | null>(null);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [reportToast, setReportToast] = useState(false);

  const isSized = item.type === 'sized';
  const itemType = isSized ? 'sized' : 'numbered';

  const getStatus = (fighter: MockFighter) =>
    isSized ? fighter.uniformStatus : fighter.patchStatus;

  const missingCount = fighters.filter((f) => getStatus(f) === 'MISSING').length;
  const issuedCount = fighters.length - missingCount;

  const filteredFighters = fighters.filter((fighter) => {
    if (filter === 'ALL') return true;
    return getStatus(fighter) === filter;
  });

  const handleSendReport = () => {
    setReportToast(true);
    window.setTimeout(() => setReportToast(false), 2200);
  };

  return (
    <div className="scanlines grid-backdrop min-h-screen bg-[#121212] text-[#e5e2e1] selection:bg-[#bccca1] selection:text-[#121212]">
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
        <main className="flex-1 space-y-3 px-3 pt-3 pb-28">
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
              ALL ({fighters.length})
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
              MISSING ({missingCount})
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
              ISSUED ({issuedCount})
            </button>
          </div>

          {/* Fighter List */}
          <section className="space-y-1.5" aria-label="Squad roster">
            {filteredFighters.length === 0 ? (
              <div className="border border-[#4a4e52]/40 bg-[#171717] px-4 py-6 text-center font-mono text-xs tracking-wider text-[#8f9287] uppercase">
                NO OPERATORS IN [{filter}] FILTER
              </div>
            ) : (
              filteredFighters.map((fighter) => (
                <React.Fragment key={fighter.slot}>
                  <FighterRow
                    fighter={fighter}
                    itemType={itemType}
                    isExpanded={isSized && expandedSlot === fighter.slot}
                    onToggleExpand={() =>
                      setExpandedSlot((prev) =>
                        prev === fighter.slot ? null : fighter.slot,
                      )
                    }
                    onToggleStatus={() => onToggleStatus(fighter.slot)}
                    onChangeShirtSize={(size) => onChangeShirtSize(fighter.slot, size)}
                    onChangePantsWaist={(waist) => onChangePantsWaist(fighter.slot, waist)}
                    onChangePantsInseam={(inseam) => onChangePantsInseam(fighter.slot, inseam)}
                  />
                </React.Fragment>
              ))
            )}
          </section>

          {/* Supply Summary Card */}
          <SupplySummaryCard
            item={item}
            fighters={fighters}
            onOpenGallery={() => setIsGalleryOpen(true)}
          />
        </main>

        {/* Prototype Toast */}
        {reportToast && (
          <div className="fixed right-3 bottom-20 left-3 z-40 mx-auto max-w-[406px] border border-[#bccca1] bg-[#1e241b] px-3 py-2 text-center font-mono text-[11px] font-bold tracking-wider text-[#bccca1] uppercase shadow-lg">
            [PROTOTYPE] WHATSAPP REPORT READY FOR {selectedSquad}
          </div>
        )}

        {/* Fixed Bottom Footer */}
        <footer className="fixed right-0 bottom-0 left-0 z-30 border-t border-[#4a4e52]/40 bg-[#121212]/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-sm">
          <div className="mx-auto w-full max-w-[406px]">
            <button
              type="button"
              onClick={handleSendReport}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 border border-[#bccca1] bg-[#bccca1] px-4 font-mono text-xs font-bold tracking-[0.14em] text-[#121212] uppercase transition-colors hover:bg-[#d8e8bb] active:bg-[#54623f] active:text-[#e5e2e1]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WHATSAPP // SEND REPORT →</span>
            </button>
          </div>
        </footer>

        {/* Gallery Modal */}
        <GearGalleryModal
          isOpen={isGalleryOpen}
          itemTitle={item.title}
          slides={item.gallery}
          onClose={() => setIsGalleryOpen(false)}
        />
      </div>
    </div>
  );
}

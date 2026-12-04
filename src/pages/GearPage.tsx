import React, { useEffect, useState } from 'react';
import GearHubView from '../components/gear/GearHubView';
import GearRosterView from '../components/gear/GearRosterView';
import {
  DEFAULT_SQUAD_SIZE,
  MOCK_GEAR_CATALOG,
  PantsInseam,
  PantsWaist,
  Rf2PantsSize,
  Rf2ShirtSize,
  ShirtSize,
  SquadId,
} from '../data/gearMock';
import { SUPPORTERS_LIST } from '../data/supportersMock';
import {
  getTotalSupportersImpactIls,
  resolveSupportersWithDynamicTotals,
} from '../lib/supportersSync';
import { GEAR_UI_TEXT, GearLang } from '../i18n/gearUi';
import {
  AllSquadsState,
  getActiveFighters,
  setPantsInseam,
  setPantsWaist,
  setRf2PantsSize,
  setRf2ShirtSize,
  setShirtSize,
  setSquadSize,
  toggleItemStatus,
} from '../lib/gearInventory';
import {
  buildGearShareUrl,
  decodeSquadShareState,
  loadAllSquadsState,
  loadGearLang,
  parseGearQueryParams,
  saveAllSquadsState,
  saveGearLang,
} from '../lib/gearStorage';

interface GearPageProps {
  onBackToMain: () => void;
  onOpenSupporters?: (supporterId?: string) => void;
}

export default function GearPage({
  onBackToMain,
  onOpenSupporters,
}: GearPageProps) {
  const [initialParams] = useState(() =>
    typeof window !== 'undefined' ? parseGearQueryParams(window.location.search) : {},
  );

  const [selectedSquad, setSelectedSquad] = useState<SquadId | null>(
    () => initialParams.squadId ?? null,
  );

  const [allSquads, setAllSquads] = useState<AllSquadsState>(() => {
    const stored = loadAllSquadsState();
    const targetSquad = initialParams.squadId;
    if (targetSquad && initialParams.encodedState) {
      const decoded = decodeSquadShareState(initialParams.encodedState, targetSquad);
      if (decoded) {
        return {
          ...stored,
          [targetSquad]: decoded,
        };
      }
    }
    if (targetSquad && initialParams.itemId && stored[targetSquad].activeCount === 0) {
      return {
        ...stored,
        [targetSquad]: {
          ...stored[targetSquad],
          activeCount: DEFAULT_SQUAD_SIZE,
        },
      };
    }
    return stored;
  });

  const [activeItemId, setActiveItemId] = useState<string | null>(() => {
    if (!initialParams.itemId) return null;
    const exists = MOCK_GEAR_CATALOG.some(
      (item) => item.id === initialParams.itemId && item.active,
    );
    return exists ? initialParams.itemId : null;
  });

  const [lang, setLang] = useState<GearLang>(() => loadGearLang());
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    saveAllSquadsState(allSquads);
  }, [allSquads]);

  useEffect(() => {
    saveGearLang(lang);
  }, [lang]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeItemId]);

  const currentSquadState = selectedSquad ? allSquads[selectedSquad] : null;
  const t = GEAR_UI_TEXT[lang];

  const activeItem =
    selectedSquad !== null && activeItemId !== null
      ? MOCK_GEAR_CATALOG.find((item) => item.id === activeItemId && item.active) ??
        null
      : null;

  const activeFighters = currentSquadState
    ? getActiveFighters(currentSquadState)
    : [];

  const resolvedSupporters = resolveSupportersWithDynamicTotals(
    SUPPORTERS_LIST,
    allSquads,
    MOCK_GEAR_CATALOG,
  );
  const top3Supporters = resolvedSupporters.slice(0, 3);
  const totalRaisedIls = getTotalSupportersImpactIls(
    SUPPORTERS_LIST,
    allSquads,
    MOCK_GEAR_CATALOG,
  );

  const updateCurrentSquad = (
    updater: (squad: NonNullable<typeof currentSquadState>) => NonNullable<typeof currentSquadState>,
  ) => {
    if (!selectedSquad) return;
    setAllSquads((prev) => ({
      ...prev,
      [selectedSquad]: updater(prev[selectedSquad]),
    }));
  };

  const handleChangeSquadSize = (nextSize: number) => {
    updateCurrentSquad((squad) => setSquadSize(squad, nextSize));
  };

  const handleToggleStatus = (slot: number) => {
    if (!activeItem) return;
    updateCurrentSquad((squad) => toggleItemStatus(squad, slot, activeItem.id));
  };

  const handleChangeShirtSize = (slot: number, size: ShirtSize | null) => {
    updateCurrentSquad((squad) => setShirtSize(squad, slot, size));
  };

  const handleChangePantsWaist = (slot: number, waist: PantsWaist | null) => {
    updateCurrentSquad((squad) => setPantsWaist(squad, slot, waist));
  };

  const handleChangePantsInseam = (
    slot: number,
    inseam: PantsInseam | null,
  ) => {
    updateCurrentSquad((squad) => setPantsInseam(squad, slot, inseam));
  };

  const handleChangeRf2ShirtSize = (
    slot: number,
    size: Rf2ShirtSize | null,
  ) => {
    updateCurrentSquad((squad) => setRf2ShirtSize(squad, slot, size));
  };

  const handleChangeRf2PantsSize = (
    slot: number,
    size: Rf2PantsSize | null,
  ) => {
    updateCurrentSquad((squad) => setRf2PantsSize(squad, slot, size));
  };

  const handleCopyShareLink = async () => {
    if (typeof window === 'undefined' || !currentSquadState) return;
    const url = buildGearShareUrl(
      window.location.origin,
      window.location.pathname,
      currentSquadState,
      activeItemId,
    );
    try {
      await navigator.clipboard.writeText(url);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      window.prompt('Copy link:', url);
    }
  };

  if (activeItem && selectedSquad) {
    return (
      <GearRosterView
        selectedSquad={selectedSquad}
        item={activeItem}
        fighters={activeFighters}
        lang={lang}
        t={t}
        linkCopied={linkCopied}
        topSupporters={top3Supporters}
        onOpenSupporters={onOpenSupporters}
        onCopyShareLink={handleCopyShareLink}
        onChangeLang={setLang}
        onBackToHub={() => setActiveItemId(null)}
        onToggleStatus={handleToggleStatus}
        onChangeShirtSize={handleChangeShirtSize}
        onChangePantsWaist={handleChangePantsWaist}
        onChangePantsInseam={handleChangePantsInseam}
        onChangeRf2ShirtSize={handleChangeRf2ShirtSize}
        onChangeRf2PantsSize={handleChangeRf2PantsSize}
      />
    );
  }

  return (
    <GearHubView
      selectedSquad={selectedSquad}
      onSelectSquad={setSelectedSquad}
      squadSize={currentSquadState?.activeCount ?? DEFAULT_SQUAD_SIZE}
      onChangeSquadSize={handleChangeSquadSize}
      catalog={MOCK_GEAR_CATALOG}
      totalRaisedIls={totalRaisedIls}
      topSupporters={top3Supporters}
      onSelectItem={(itemId) => {
        if (!selectedSquad) return;
        setActiveItemId(itemId);
      }}
      onBackToMain={onBackToMain}
      onOpenSupporters={onOpenSupporters}
      lang={lang}
      t={t}
      linkCopied={linkCopied}
      onCopyShareLink={handleCopyShareLink}
      onChangeLang={setLang}
    />
  );
}

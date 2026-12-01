import React, { useEffect, useState } from 'react';
import GearHubView from '../components/gear/GearHubView';
import GearRosterView from '../components/gear/GearRosterView';
import {
  DEFAULT_SQUAD,
  MOCK_GEAR_CATALOG,
  PantsInseam,
  PantsWaist,
  ShirtSize,
  SquadId,
} from '../data/gearMock';
import { GEAR_UI_TEXT, GearLang } from '../i18n/gearUi';
import {
  AllSquadsState,
  getActiveFighters,
  setPantsInseam,
  setPantsWaist,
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
}

export default function GearPage({ onBackToMain }: GearPageProps) {
  const [initialParams] = useState(() =>
    typeof window !== 'undefined' ? parseGearQueryParams(window.location.search) : {},
  );

  const [selectedSquad, setSelectedSquad] = useState<SquadId>(
    () => initialParams.squadId ?? DEFAULT_SQUAD,
  );

  const [allSquads, setAllSquads] = useState<AllSquadsState>(() => {
    const stored = loadAllSquadsState();
    const targetSquad = initialParams.squadId ?? DEFAULT_SQUAD;
    if (initialParams.encodedState) {
      const decoded = decodeSquadShareState(initialParams.encodedState, targetSquad);
      if (decoded) {
        return {
          ...stored,
          [targetSquad]: decoded,
        };
      }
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

  const currentSquadState = allSquads[selectedSquad];
  const t = GEAR_UI_TEXT[lang];

  const activeItem =
    activeItemId !== null
      ? MOCK_GEAR_CATALOG.find((item) => item.id === activeItemId && item.active) ??
        null
      : null;

  const activeFighters = getActiveFighters(currentSquadState);

  const updateCurrentSquad = (
    updater: (squad: typeof currentSquadState) => typeof currentSquadState,
  ) => {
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

  const handleCopyShareLink = async () => {
    if (typeof window === 'undefined') return;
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

  if (activeItem) {
    return (
      <GearRosterView
        selectedSquad={selectedSquad}
        item={activeItem}
        fighters={activeFighters}
        lang={lang}
        t={t}
        linkCopied={linkCopied}
        onCopyShareLink={handleCopyShareLink}
        onChangeLang={setLang}
        onBackToHub={() => setActiveItemId(null)}
        onToggleStatus={handleToggleStatus}
        onChangeShirtSize={handleChangeShirtSize}
        onChangePantsWaist={handleChangePantsWaist}
        onChangePantsInseam={handleChangePantsInseam}
      />
    );
  }

  return (
    <GearHubView
      selectedSquad={selectedSquad}
      onSelectSquad={setSelectedSquad}
      squadSize={currentSquadState.activeCount}
      onChangeSquadSize={handleChangeSquadSize}
      catalog={MOCK_GEAR_CATALOG}
      onSelectItem={setActiveItemId}
      onBackToMain={onBackToMain}
      lang={lang}
      t={t}
      linkCopied={linkCopied}
      onCopyShareLink={handleCopyShareLink}
      onChangeLang={setLang}
    />
  );
}

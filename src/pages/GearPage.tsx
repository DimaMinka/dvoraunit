import React, { useEffect, useState } from 'react';
import GearHubView from '../components/gear/GearHubView';
import GearRosterView from '../components/gear/GearRosterView';
import {
  DEFAULT_SQUAD,
  DEFAULT_SQUAD_SIZE,
  INITIAL_MOCK_FIGHTERS,
  MOCK_GEAR_CATALOG,
  MockFighter,
  PantsInseam,
  PantsWaist,
  ShirtSize,
  SquadId,
} from '../data/gearMock';

interface GearPageProps {
  onBackToMain: () => void;
}

export default function GearPage({ onBackToMain }: GearPageProps) {
  const [selectedSquad, setSelectedSquad] = useState<SquadId>(DEFAULT_SQUAD);
  const [squadSize, setSquadSize] = useState<number>(DEFAULT_SQUAD_SIZE);
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const [lang, setLang] = useState<'en' | 'ru'>('en');
  const [fighters, setFighters] = useState<MockFighter[]>(INITIAL_MOCK_FIGHTERS);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeItemId]);

  const activeItem =
    activeItemId !== null
      ? MOCK_GEAR_CATALOG.find((item) => item.id === activeItemId && item.active) ??
        null
      : null;

  const visibleFighters = fighters.slice(0, squadSize);

  const handleToggleStatus = (slot: number) => {
    if (!activeItem) return;
    const isSized = activeItem.type === 'sized';

    setFighters((prev) =>
      prev.map((fighter) => {
        if (fighter.slot !== slot) return fighter;
        if (isSized) {
          return {
            ...fighter,
            uniformStatus:
              fighter.uniformStatus === 'ISSUED' ? 'MISSING' : 'ISSUED',
          };
        }
        return {
          ...fighter,
          patchStatus: fighter.patchStatus === 'ISSUED' ? 'MISSING' : 'ISSUED',
        };
      }),
    );
  };

  const handleChangeShirtSize = (slot: number, size: ShirtSize) => {
    setFighters((prev) =>
      prev.map((fighter) =>
        fighter.slot === slot ? { ...fighter, shirtSize: size } : fighter,
      ),
    );
  };

  const handleChangePantsWaist = (slot: number, waist: PantsWaist) => {
    setFighters((prev) =>
      prev.map((fighter) =>
        fighter.slot === slot ? { ...fighter, pantsWaist: waist } : fighter,
      ),
    );
  };

  const handleChangePantsInseam = (slot: number, inseam: PantsInseam) => {
    setFighters((prev) =>
      prev.map((fighter) =>
        fighter.slot === slot ? { ...fighter, pantsInseam: inseam } : fighter,
      ),
    );
  };

  if (activeItem) {
    return (
      <GearRosterView
        selectedSquad={selectedSquad}
        item={activeItem}
        fighters={visibleFighters}
        lang={lang}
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
      squadSize={squadSize}
      onChangeSquadSize={setSquadSize}
      catalog={MOCK_GEAR_CATALOG}
      onSelectItem={setActiveItemId}
      onBackToMain={onBackToMain}
      lang={lang}
      onChangeLang={setLang}
    />
  );
}

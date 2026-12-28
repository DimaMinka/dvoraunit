import React, { useEffect, useState } from 'react';
import SupporterDetailView from '../components/supporters/SupporterDetailView';
import SupportersHubView from '../components/supporters/SupportersHubView';
import { MOCK_GEAR_CATALOG } from '../data/gearMock';
import { HIGH_PRIORITY_ITEMS, SUPPORTERS_LIST } from '../data/supportersMock';
import { GearLang } from '../i18n/gearUi';
import { SUPPORTERS_UI_TEXT } from '../i18n/supportersUi';
import { AllSquadsState } from '../lib/gearInventory';
import {
  loadAllSquadsState,
  loadGearLang,
  saveGearLang,
} from '../lib/gearStorage';
import {
  getActiveGearRequests,
  getHighPriorityItems,
  getSupporterGearItems,
  resolveSupportersWithDynamicTotals,
} from '../lib/supportersSync';

interface SupportersPageProps {
  onBackToMain: () => void;
  onNavigateToGear: (query?: string) => void;
}

export default function SupportersPage({
  onBackToMain,
  onNavigateToGear,
}: SupportersPageProps) {
  const [cameFromGear] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('from') === 'gear';
  });

  const [selectedId, setSelectedId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id')?.trim();
    if (id && SUPPORTERS_LIST.some((s) => s.id === id)) {
      return id;
    }
    return null;
  });

  const [allSquadsState] = useState<AllSquadsState>(() => loadAllSquadsState());
  const [lang, setLang] = useState<GearLang>(() => loadGearLang());
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    saveGearLang(lang);
  }, [lang]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedId]);

  const t = SUPPORTERS_UI_TEXT[lang];
  const sortedSupporters = resolveSupportersWithDynamicTotals(
    SUPPORTERS_LIST,
    allSquadsState,
    MOCK_GEAR_CATALOG,
  );
  const highPriorityItems = getHighPriorityItems(
    HIGH_PRIORITY_ITEMS,
    MOCK_GEAR_CATALOG,
  );
  const activeRequests = getActiveGearRequests(MOCK_GEAR_CATALOG);
  const selectedSupporter = selectedId
    ? sortedSupporters.find((s) => s.id === selectedId) ?? null
    : null;

  const handleCopyProfileLink = async () => {
    if (!selectedSupporter || typeof window === 'undefined') return;
    const url = `${window.location.origin}/supporters?id=${selectedSupporter.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      window.prompt('Copy link:', url);
    }
  };

  if (selectedSupporter) {
    const gearItems = getSupporterGearItems(
      selectedSupporter,
      MOCK_GEAR_CATALOG,
    );
    return (
      <SupporterDetailView
        supporter={selectedSupporter}
        gearItems={gearItems}
        allSquadsState={allSquadsState}
        lang={lang}
        t={t}
        linkCopied={linkCopied}
        onCopyLink={handleCopyProfileLink}
        onChangeLang={setLang}
        onBack={() => {
          if (cameFromGear) {
            onNavigateToGear();
          } else {
            setSelectedId(null);
          }
        }}
      />
    );
  }

  return (
    <SupportersHubView
      supporters={sortedSupporters}
      highPriorityItems={highPriorityItems}
      activeRequests={activeRequests}
      lang={lang}
      t={t}
      onChangeLang={setLang}
      onSelectSupporter={setSelectedId}
      onBackToMain={onBackToMain}
      onOpenGear={() => onNavigateToGear()}
    />
  );
}

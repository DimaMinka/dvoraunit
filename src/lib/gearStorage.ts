import LZString from 'lz-string';
import {
  FIXED_CALLSIGNS,
  PantsInseam,
  PantsWaist,
  SQUADS,
  ShirtSize,
  SquadId,
} from '../data/gearMock';
import { GearLang } from '../i18n/gearUi';
import {
  AllSquadsState,
  FighterRecord,
  FighterStatus,
  SquadState,
  clampSquadSize,
  createFighterRecord,
  createInitialAllSquadsState,
  createInitialSquadState,
} from './gearInventory';

const STORAGE_KEY = 'dvora_gear_state_v1';
const LANG_STORAGE_KEY = 'dvora_gear_lang_v1';
const LANG_UNLOCK_KEY = 'dvora_i18n_unlocked_v1';

interface CompactFighterPayload {
  i: number;
  sh?: ShirtSize | null;
  pw?: PantsWaist | null;
  pi?: PantsInseam | null;
  st?: Record<string, FighterStatus>;
}

interface CompactSquadPayload {
  c: number;
  f: CompactFighterPayload[];
}

export function isLangToggleEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    const langParam = params.get('lang');
    const ruParam = params.get('ru');

    if (langParam === 'ru' || ruParam === '1') {
      window.localStorage.setItem(LANG_UNLOCK_KEY, '1');
      window.localStorage.setItem(LANG_STORAGE_KEY, 'ru');
      return true;
    }

    if (langParam === 'en' || ruParam === '0') {
      window.localStorage.removeItem(LANG_UNLOCK_KEY);
      window.localStorage.setItem(LANG_STORAGE_KEY, 'en');
      return false;
    }

    return window.localStorage.getItem(LANG_UNLOCK_KEY) === '1';
  } catch {
    return false;
  }
}

export function loadGearLang(): GearLang {
  if (typeof window === 'undefined') return 'en';
  if (!isLangToggleEnabled()) return 'en';
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'ru' ? 'ru' : 'en';
  } catch {
    return 'en';
  }
}

export function saveGearLang(lang: GearLang): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage quota / private mode errors
  }
}

export function loadAllSquadsState(): AllSquadsState {
  const fallback = createInitialAllSquadsState();
  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<Record<SquadId, Partial<SquadState>>>;
    if (!parsed || typeof parsed !== 'object') return fallback;

    const merged = { ...fallback };
    for (const squadId of SQUADS) {
      const savedSquad = parsed[squadId];
      if (!savedSquad || typeof savedSquad !== 'object') continue;

      const baseSquad = fallback[squadId];
      const nextFighters: Record<number, FighterRecord> = { ...baseSquad.fighters };

      if (savedSquad.fighters && typeof savedSquad.fighters === 'object') {
        for (const [slotKey, rec] of Object.entries(savedSquad.fighters)) {
          const slot = Number(slotKey);
          if (!Number.isInteger(slot) || slot < 1 || slot > 30 || !rec) continue;
          const baseRec = baseSquad.fighters[slot] ?? createFighterRecord(squadId, slot);
          const fixedCallsign = FIXED_CALLSIGNS[squadId]?.[slot];
          nextFighters[slot] = {
            slot,
            callsign:
              fixedCallsign ??
              (typeof rec.callsign === 'string' && rec.callsign.trim()
                ? rec.callsign
                : baseRec.callsign),
            shirtSize: rec.shirtSize ?? baseRec.shirtSize,
            pantsWaist: rec.pantsWaist ?? baseRec.pantsWaist,
            pantsInseam: rec.pantsInseam ?? baseRec.pantsInseam,
            rf2ShirtSize: rec.rf2ShirtSize ?? baseRec.rf2ShirtSize ?? null,
            rf2PantsSize: rec.rf2PantsSize ?? baseRec.rf2PantsSize ?? null,
            itemStatus:
              rec.itemStatus && typeof rec.itemStatus === 'object'
                ? { ...rec.itemStatus, ...baseRec.itemStatus }
                : { ...baseRec.itemStatus },
          };
        }
      }

      merged[squadId] = {
        squadId,
        activeCount:
          typeof savedSquad.activeCount === 'number'
            ? clampSquadSize(savedSquad.activeCount)
            : baseSquad.activeCount,
        fighters: nextFighters,
      };
    }

    return merged;
  } catch {
    return fallback;
  }
}

export function saveAllSquadsState(state: AllSquadsState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

export function encodeSquadShareState(squad: SquadState): string {
  const compactFighters: CompactFighterPayload[] = [];

  for (const [slotKey, rec] of Object.entries(squad.fighters)) {
    const slot = Number(slotKey);
    const hasStatus = Object.keys(rec.itemStatus).length > 0;
    const hasSizes =
      rec.shirtSize !== null ||
      rec.pantsWaist !== null ||
      rec.pantsInseam !== null;

    if (!hasStatus && !hasSizes) continue;

    const entry: CompactFighterPayload = { i: slot };
    if (rec.shirtSize !== null) entry.sh = rec.shirtSize;
    if (rec.pantsWaist !== null) entry.pw = rec.pantsWaist;
    if (rec.pantsInseam !== null) entry.pi = rec.pantsInseam;
    if (hasStatus) entry.st = rec.itemStatus;
    compactFighters.push(entry);
  }

  const payload: CompactSquadPayload = {
    c: squad.activeCount,
    f: compactFighters,
  };

  return LZString.compressToEncodedURIComponent(JSON.stringify(payload));
}

export function decodeSquadShareState(
  encoded: string,
  squadId: SquadId,
): SquadState | null {
  if (!encoded || encoded.trim().length === 0) return null;
  try {
    const json = LZString.decompressFromEncodedURIComponent(encoded);
    if (!json) return null;
    const parsed = JSON.parse(json) as Partial<CompactSquadPayload>;
    if (!parsed || typeof parsed.c !== 'number' || !Array.isArray(parsed.f)) {
      return null;
    }

    const base = createInitialSquadState(squadId, parsed.c);
    const nextFighters = { ...base.fighters };

    for (const entry of parsed.f) {
      if (!entry || !Number.isInteger(entry.i) || entry.i < 1 || entry.i > 30) {
        continue;
      }
      const existing = nextFighters[entry.i] ?? createFighterRecord(squadId, entry.i);
      nextFighters[entry.i] = {
        ...existing,
        shirtSize: entry.sh ?? null,
        pantsWaist: entry.pw ?? null,
        pantsInseam: entry.pi ?? null,
        itemStatus:
          entry.st && typeof entry.st === 'object'
            ? { ...entry.st, ...existing.itemStatus }
            : { ...existing.itemStatus },
      };
    }

    return {
      squadId,
      activeCount: clampSquadSize(parsed.c),
      fighters: nextFighters,
    };
  } catch {
    return null;
  }
}

export function parseSquadParam(raw: string | null): SquadId | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim().toUpperCase();
  if (SQUADS.includes(trimmed as SquadId)) {
    return trimmed as SquadId;
  }
  const num = Number(trimmed);
  if (Number.isInteger(num) && num >= 1 && num <= 7) {
    return `SQ-0${num}` as SquadId;
  }
  return undefined;
}

export function parseGearQueryParams(search: string): {
  squadId?: SquadId;
  itemId?: string;
  encodedState?: string;
} {
  try {
    const params = new URLSearchParams(search);
    const squadId = parseSquadParam(params.get('sq'));
    const itemId = params.get('item')?.trim() || undefined;
    const encodedState = params.get('g')?.trim() || undefined;
    return { squadId, itemId, encodedState };
  } catch {
    return {};
  }
}

export function buildGearShareUrl(
  origin: string,
  pathname: string,
  squad: SquadState,
  itemId?: string | null,
): string {
  const params = new URLSearchParams();
  const sqNum = squad.squadId.replace('SQ-0', '');
  params.set('sq', sqNum);
  if (itemId) {
    params.set('item', itemId);
  }
  params.set('g', encodeSquadShareState(squad));

  const cleanPath = pathname.includes('/gear') ? pathname : '/gear';
  return `${origin}${cleanPath}?${params.toString()}`;
}

import { getSquadCallsign } from '../data/gearCallsigns';
import {
  DEFAULT_SQUAD_SIZE,
  FIXED_GEAR_STATUS,
  FIXED_SIZES,
  FixedGearEntry,
  MAX_SQUAD_SIZE,
  MIN_SQUAD_SIZE,
  MockGearItem,
  PantsInseam,
  PantsWaist,
  RF2_PANTS_SIZES,
  RF2_SHIRT_SIZES,
  Rf2PantsSize,
  Rf2ShirtSize,
  SHIRT_SIZES,
  SQUADS,
  ShirtSize,
  SquadId,
} from '../data/gearMock';

export type FighterStatus = 'ISSUED' | 'MISSING' | null;

export interface FighterRecord {
  slot: number;
  callsign: string;
  shirtSize: ShirtSize | null;
  pantsWaist: PantsWaist | null;
  pantsInseam: PantsInseam | null;
  rf2ShirtSize?: Rf2ShirtSize | null;
  rf2PantsSize?: Rf2PantsSize | null;
  itemStatus: Record<string, FighterStatus>;
}

export interface SquadState {
  squadId: SquadId;
  activeCount: number;
  fighters: Record<number, FighterRecord>;
}

export type AllSquadsState = Record<SquadId, SquadState>;

export interface ItemStats {
  total: number;
  issuedCount: number;
  missingCount: number;
  tbdCount: number;
}

export interface SizeBreakdownEntry {
  label: string;
  count: number;
}

export interface DeficitSummary {
  missingCount: number;
  neededAmount: number;
  progressPct: number;
  sizeBreakdown: SizeBreakdownEntry[];
  pantsBreakdown: SizeBreakdownEntry[];
  unknownSizeCount: number;
  missingSlots: number[];
}

export function clampSquadSize(count: number): number {
  if (!Number.isFinite(count)) return DEFAULT_SQUAD_SIZE;
  return Math.min(MAX_SQUAD_SIZE, Math.max(MIN_SQUAD_SIZE, Math.round(count)));
}

function resolveEntryStatus(entry: FixedGearEntry | undefined): FighterStatus {
  if (!entry) return null;
  return typeof entry === 'string' ? entry : entry.status;
}

export function createFighterRecord(squadId: SquadId, slot: number): FighterRecord {
  const fixedEntries = FIXED_GEAR_STATUS[squadId]?.[slot];
  const fixedSizes = FIXED_SIZES[squadId]?.[slot];
  const itemStatus: Record<string, FighterStatus> = {};
  if (fixedEntries) {
    for (const [itemId, entry] of Object.entries(fixedEntries)) {
      const status = resolveEntryStatus(entry);
      if (status) itemStatus[itemId] = status;
    }
  }
  return {
    slot,
    callsign: getSquadCallsign(squadId, slot),
    shirtSize: fixedSizes?.shirtSize ?? null,
    pantsWaist: fixedSizes?.pantsWaist ?? null,
    pantsInseam: fixedSizes?.pantsInseam ?? null,
    rf2ShirtSize: fixedSizes?.rf2ShirtSize ?? null,
    rf2PantsSize: fixedSizes?.rf2PantsSize ?? null,
    itemStatus,
  };
}

export function createInitialSquadState(
  squadId: SquadId,
  activeCount: number = DEFAULT_SQUAD_SIZE,
): SquadState {
  const fighters: Record<number, FighterRecord> = {};
  for (let slot = 1; slot <= MAX_SQUAD_SIZE; slot += 1) {
    fighters[slot] = createFighterRecord(squadId, slot);
  }
  return {
    squadId,
    activeCount: clampSquadSize(activeCount),
    fighters,
  };
}

export function createInitialAllSquadsState(): AllSquadsState {
  const result = {} as AllSquadsState;
  for (const squadId of SQUADS) {
    result[squadId] = createInitialSquadState(squadId, DEFAULT_SQUAD_SIZE);
  }
  return result;
}

/**
 * Non-destructive squad size change (1..30).
 * Shrinking activeCount keeps existing records intact in fighters map.
 */
export function setSquadSize(state: SquadState, nextCount: number): SquadState {
  const clamped = clampSquadSize(nextCount);
  if (clamped === state.activeCount) return state;

  let nextFighters = state.fighters;
  for (let slot = 1; slot <= clamped; slot += 1) {
    if (!nextFighters[slot]) {
      if (nextFighters === state.fighters) {
        nextFighters = { ...state.fighters };
      }
      nextFighters[slot] = createFighterRecord(state.squadId, slot);
    }
  }

  return {
    ...state,
    activeCount: clamped,
    fighters: nextFighters,
  };
}

export function getActiveFighters(state: SquadState): FighterRecord[] {
  const list: FighterRecord[] = [];
  for (let slot = 1; slot <= state.activeCount; slot += 1) {
    const record = state.fighters[slot] ?? createFighterRecord(state.squadId, slot);
    list.push(record);
  }
  return list;
}

export function getFixedItemStatus(
  squadId: SquadId,
  slot: number,
  itemId: string,
): FighterStatus {
  return resolveEntryStatus(FIXED_GEAR_STATUS[squadId]?.[slot]?.[itemId]);
}

export function getFixedItemSupporter(
  squadId: SquadId,
  slot: number,
  itemId: string,
): string | undefined {
  const entry = FIXED_GEAR_STATUS[squadId]?.[slot]?.[itemId];
  if (!entry || typeof entry === 'string') return undefined;
  return entry.supporterId;
}

export function getItemStatus(
  fighter: FighterRecord,
  itemId: string,
): FighterStatus {
  return fighter.itemStatus[itemId] ?? null;
}

/**
 * Cycles item status: null (TBD) -> MISSING -> ISSUED -> null
 * No-op if the slot/item is locked in FIXED_GEAR_STATUS.
 */
export function toggleItemStatus(
  state: SquadState,
  slot: number,
  itemId: string,
): SquadState {
  if (getFixedItemStatus(state.squadId, slot, itemId) !== null) {
    return state;
  }
  const current = state.fighters[slot] ?? createFighterRecord(state.squadId, slot);
  const currentStatus = getItemStatus(current, itemId);
  const nextStatus: FighterStatus =
    currentStatus === null
      ? 'MISSING'
      : currentStatus === 'MISSING'
        ? 'ISSUED'
        : null;

  return {
    ...state,
    fighters: {
      ...state.fighters,
      [slot]: {
        ...current,
        itemStatus: {
          ...current.itemStatus,
          [itemId]: nextStatus,
        },
      },
    },
  };
}

export function setItemStatus(
  state: SquadState,
  slot: number,
  itemId: string,
  status: FighterStatus,
): SquadState {
  if (getFixedItemStatus(state.squadId, slot, itemId) !== null) {
    return state;
  }
  const current = state.fighters[slot] ?? createFighterRecord(state.squadId, slot);
  return {
    ...state,
    fighters: {
      ...state.fighters,
      [slot]: {
        ...current,
        itemStatus: {
          ...current.itemStatus,
          [itemId]: status,
        },
      },
    },
  };
}

export function setShirtSize(
  state: SquadState,
  slot: number,
  shirtSize: ShirtSize | null,
): SquadState {
  const current = state.fighters[slot] ?? createFighterRecord(state.squadId, slot);
  return {
    ...state,
    fighters: {
      ...state.fighters,
      [slot]: {
        ...current,
        shirtSize,
      },
    },
  };
}

export function setPantsWaist(
  state: SquadState,
  slot: number,
  pantsWaist: PantsWaist | null,
): SquadState {
  const current = state.fighters[slot] ?? createFighterRecord(state.squadId, slot);
  return {
    ...state,
    fighters: {
      ...state.fighters,
      [slot]: {
        ...current,
        pantsWaist,
      },
    },
  };
}

export function setPantsInseam(
  state: SquadState,
  slot: number,
  pantsInseam: PantsInseam | null,
): SquadState {
  const current = state.fighters[slot] ?? createFighterRecord(state.squadId, slot);
  return {
    ...state,
    fighters: {
      ...state.fighters,
      [slot]: {
        ...current,
        pantsInseam,
      },
    },
  };
}

export function setRf2ShirtSize(
  state: SquadState,
  slot: number,
  rf2ShirtSize: Rf2ShirtSize | null,
): SquadState {
  const current = state.fighters[slot] ?? createFighterRecord(state.squadId, slot);
  return {
    ...state,
    fighters: {
      ...state.fighters,
      [slot]: {
        ...current,
        rf2ShirtSize,
      },
    },
  };
}

export function setRf2PantsSize(
  state: SquadState,
  slot: number,
  rf2PantsSize: Rf2PantsSize | null,
): SquadState {
  const current = state.fighters[slot] ?? createFighterRecord(state.squadId, slot);
  return {
    ...state,
    fighters: {
      ...state.fighters,
      [slot]: {
        ...current,
        rf2PantsSize,
      },
    },
  };
}

export function formatFighterSizeLabel(fighter: FighterRecord): string {
  const hasShirt = fighter.shirtSize !== null;
  const hasWaist = fighter.pantsWaist !== null;
  const hasInseam = fighter.pantsInseam !== null;

  if (!hasShirt && !hasWaist && !hasInseam) {
    return 'SIZE: TBD';
  }

  const shirtPart = fighter.shirtSize ?? 'TBD';
  const pantsPart =
    hasWaist || hasInseam
      ? `${fighter.pantsWaist ?? '??'}×${fighter.pantsInseam ?? '??'}`
      : 'TBD';

  return `${shirtPart} · ${pantsPart}`;
}

export function getItemStats(
  fighters: FighterRecord[],
  itemId: string,
): ItemStats {
  let issuedCount = 0;
  let missingCount = 0;
  let tbdCount = 0;

  for (const fighter of fighters) {
    const status = getItemStatus(fighter, itemId);
    if (status === 'ISSUED') issuedCount += 1;
    else if (status === 'MISSING') missingCount += 1;
    else tbdCount += 1;
  }

  return {
    total: fighters.length,
    issuedCount,
    missingCount,
    tbdCount,
  };
}

export function getDeficitSummary(
  fighters: FighterRecord[],
  item: MockGearItem,
): DeficitSummary {
  const isSized = item.type === 'sized';
  const missingFighters = fighters.filter(
    (f) => getItemStatus(f, item.id) === 'MISSING',
  );
  const missingCount = missingFighters.length;
  const neededAmount = missingCount * item.unitPrice;
  const progressPct =
    neededAmount > 0
      ? Math.min(100, Math.round((item.raisedAmount / neededAmount) * 100))
      : item.raisedAmount > 0
        ? 100
        : 0;

  let unknownSizeCount = 0;
  const sizeBreakdown: SizeBreakdownEntry[] = [];
  const pantsBreakdown: SizeBreakdownEntry[] = [];

  if (isSized) {
    if (item.id === 'combatex-rf2-uniform') {
      for (const size of RF2_SHIRT_SIZES) {
        const count = missingFighters.filter((f) => f.rf2ShirtSize === size).length;
        if (count > 0) {
          sizeBreakdown.push({ label: size, count });
        }
      }
      for (const size of RF2_PANTS_SIZES) {
        const count = missingFighters.filter((f) => f.rf2PantsSize === size).length;
        if (count > 0) {
          pantsBreakdown.push({ label: size, count });
        }
      }
      unknownSizeCount = missingFighters.filter(
        (f) => !f.rf2ShirtSize || !f.rf2PantsSize,
      ).length;
    } else {
      for (const size of SHIRT_SIZES) {
        const count = missingFighters.filter((f) => f.shirtSize === size).length;
        if (count > 0) {
          sizeBreakdown.push({ label: size, count });
        }
      }
      const pantsCounts = new Map<string, number>();
      for (const f of missingFighters) {
        if (f.pantsWaist !== null && f.pantsInseam !== null) {
          const key = `${f.pantsWaist}×${f.pantsInseam}`;
          pantsCounts.set(key, (pantsCounts.get(key) ?? 0) + 1);
        }
      }
      for (const [label, count] of pantsCounts.entries()) {
        pantsBreakdown.push({ label, count });
      }
      unknownSizeCount = missingFighters.filter(
        (f) =>
          f.shirtSize === null ||
          f.pantsWaist === null ||
          f.pantsInseam === null,
      ).length;
    }
  }

  const missingSlots = missingFighters.map((f) => f.slot);

  return {
    missingCount,
    neededAmount,
    progressPct,
    sizeBreakdown,
    pantsBreakdown,
    unknownSizeCount,
    missingSlots,
  };
}

export function getTotalRaised(
  catalog: MockGearItem[],
  baseRaised: number = 0,
): number {
  const itemsSum = catalog.reduce((acc, item) => acc + item.raisedAmount, 0);
  return Math.max(baseRaised, itemsSum);
}

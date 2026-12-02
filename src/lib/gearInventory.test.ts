import { describe, expect, it } from 'vitest';
import { SQUAD_CALLSIGNS } from '../data/gearCallsigns';
import { MOCK_GEAR_CATALOG } from '../data/gearMock';
import { SUPPORTERS_LIST } from '../data/supportersMock';
import {
  createInitialAllSquadsState,
  createInitialSquadState,
  getActiveFighters,
  getDeficitSummary,
  getFixedItemSupporter,
  getItemStats,
  setPantsInseam,
  setPantsWaist,
  setShirtSize,
  setSquadSize,
  toggleItemStatus,
} from './gearInventory';
import {
  getActiveGearRequests,
  getIssuedFightersForSupporterItem,
  getSupporterGearItems,
  resolveSupportersWithDynamicTotals,
} from './supportersSync';
import {
  decodeSquadShareState,
  encodeSquadShareState,
  parseGearQueryParams,
} from './gearStorage';
import {
  buildFighterSelfReport,
  buildSquadSummaryReport,
} from './gearWhatsapp';

describe('gearCallsigns', () => {
  it('provides 210 globally unique callsigns across 7 squads', () => {
    const all = Object.values(SQUAD_CALLSIGNS).flat();
    expect(all).toHaveLength(210);
    expect(new Set(all).size).toBe(210);
  });
});

describe('gearInventory', () => {
  it('starts with explicit null (TBD) sizes and statuses', () => {
    const state = createInitialSquadState('SQ-07', 16);
    const fighters = getActiveFighters(state);
    expect(fighters).toHaveLength(16);
    expect(fighters[1].shirtSize).toBeNull();
    expect(fighters[1].pantsWaist).toBeNull();
    expect(fighters[1].pantsInseam).toBeNull();
    expect(fighters[1].itemStatus).toEqual({});
    expect(fighters[0].itemStatus['patches-numbered']).toBe('ISSUED');
    expect(fighters[8].callsign).toBe('HAWK');
    expect(fighters[8].itemStatus['patches-numbered']).toBe('ISSUED');
  });

  it('changes squad size non-destructively (1..30)', () => {
    let state = createInitialSquadState('SQ-03', 10);
    state = toggleItemStatus(state, 9, 'uniform-511');
    state = setShirtSize(state, 9, 'XL');

    // Shrink to 5
    state = setSquadSize(state, 5);
    expect(getActiveFighters(state)).toHaveLength(5);

    // Grow back to 12 — slot 9 data must still be intact
    state = setSquadSize(state, 12);
    const fighters = getActiveFighters(state);
    expect(fighters).toHaveLength(12);
    expect(fighters[8].shirtSize).toBe('XL');
    expect(fighters[8].itemStatus['uniform-511']).toBe('MISSING');

    // Clamps to 0..30
    expect(setSquadSize(state, -5).activeCount).toBe(0);
    expect(setSquadSize(state, 99).activeCount).toBe(30);
  });

  it('cycles status null -> MISSING -> ISSUED -> null', () => {
    let state = createInitialSquadState('SQ-01', 4);
    expect(state.fighters[1].itemStatus['patches-numbered']).toBeUndefined();

    state = toggleItemStatus(state, 1, 'patches-numbered');
    expect(state.fighters[1].itemStatus['patches-numbered']).toBe('MISSING');

    state = toggleItemStatus(state, 1, 'patches-numbered');
    expect(state.fighters[1].itemStatus['patches-numbered']).toBe('ISSUED');

    state = toggleItemStatus(state, 1, 'patches-numbered');
    expect(state.fighters[1].itemStatus['patches-numbered']).toBeNull();
  });

  it('computes deficit summary and separates unknown-size MISSING fighters', () => {
    const uniformItem = MOCK_GEAR_CATALOG.find((i) => i.id === 'uniform-511')!;
    let state = createInitialSquadState('SQ-07', 3);

    // Slot 1: MISSING with full size L / 34x32
    state = toggleItemStatus(state, 1, uniformItem.id);
    state = setShirtSize(state, 1, 'L');
    state = setPantsWaist(state, 1, 34);
    state = setPantsInseam(state, 1, 32);

    // Slot 2: MISSING with no size (TBD)
    state = toggleItemStatus(state, 2, uniformItem.id);

    // Slot 3: ISSUED
    state = toggleItemStatus(state, 3, uniformItem.id);
    state = toggleItemStatus(state, 3, uniformItem.id);

    const fighters = getActiveFighters(state);
    const stats = getItemStats(fighters, uniformItem.id);
    expect(stats).toEqual({
      total: 3,
      issuedCount: 1,
      missingCount: 2,
      tbdCount: 0,
    });

    const summary = getDeficitSummary(fighters, uniformItem);
    expect(summary.missingCount).toBe(2);
    expect(summary.neededAmount).toBe(2 * uniformItem.unitPrice);
    expect(summary.sizeBreakdown).toEqual([{ label: 'L', count: 1 }]);
    expect(summary.unknownSizeCount).toBe(1);
  });
});

describe('gearWhatsapp', () => {
  it('formats 1-tap fighter self-report and squad summary', () => {
    const uniformItem = MOCK_GEAR_CATALOG.find((i) => i.id === 'uniform-511')!;
    let state = createInitialSquadState('SQ-07', 2);
    state = toggleItemStatus(state, 1, uniformItem.id);
    state = setShirtSize(state, 1, 'M');
    state = setPantsWaist(state, 1, 32);
    state = setPantsInseam(state, 1, 30);

    const fighters = getActiveFighters(state);
    const line = buildFighterSelfReport('SQ-07', fighters[0], uniformItem);
    expect(line).toBe(`SQ-07 | #01 ${fighters[0].callsign} | 5.11 UNIFORM: MISSING | M / 32×30`);

    const report = buildSquadSummaryReport('SQ-07', fighters, uniformItem);
    expect(report).toContain('DVORA // SQ-07');
    expect(report).toContain('MISSING: 1');
    expect(report).toContain('M×1');
  });
});

describe('gearStorage', () => {
  it('round-trips squad state via lz-string deep link', () => {
    let state = createInitialSquadState('SQ-05', 14);
    state = toggleItemStatus(state, 4, 'patches-numbered');
    state = setShirtSize(state, 4, 'L');
    state = setPantsWaist(state, 4, 34);
    state = setPantsInseam(state, 4, 32);

    const encoded = encodeSquadShareState(state);
    const decoded = decodeSquadShareState(encoded, 'SQ-05');

    expect(decoded).not.toBeNull();
    expect(decoded!.activeCount).toBe(14);
    expect(decoded!.fighters[4].shirtSize).toBe('L');
    expect(decoded!.fighters[4].pantsWaist).toBe(34);
    expect(decoded!.fighters[4].pantsInseam).toBe(32);
    expect(decoded!.fighters[4].itemStatus['patches-numbered']).toBe('MISSING');
  });

  it('parses query params cleanly', () => {
    const parsed = parseGearQueryParams('?sq=7&item=uniform-511&g=abc123');
    expect(parsed).toEqual({
      squadId: 'SQ-07',
      itemId: 'uniform-511',
      encodedState: 'abc123',
    });
  });
});

describe('supportersSync', () => {
  it('syncs fixed issued gear to supporter item operator list', () => {
    const allState = createInitialAllSquadsState();
    expect(getFixedItemSupporter('SQ-07', 9, 'uniform-511')).toBe('alex');

    const alexIssued = getIssuedFightersForSupporterItem(
      'uniform-511',
      allState,
      'alex',
    );
    expect(alexIssued).toContainEqual({
      squadId: 'SQ-07',
      slot: 9,
      callsign: 'HAWK',
    });
    expect(alexIssued).toContainEqual({
      squadId: 'SQ-05',
      slot: 5,
      callsign: 'KODIAK',
    });
  });

  it('sorts supporters for Top 3 and resolves valid catalog items', () => {
    const allState = createInitialAllSquadsState();
    const sorted = resolveSupportersWithDynamicTotals(
      SUPPORTERS_LIST,
      allState,
      MOCK_GEAR_CATALOG,
    );
    expect(sorted.length).toBeGreaterThanOrEqual(3);
    expect(sorted[0].sortWeightIls).toBeGreaterThanOrEqual(sorted[1].sortWeightIls);

    const alex = sorted.find((s) => s.id === 'alex')!;
    const items = getSupporterGearItems(alex, MOCK_GEAR_CATALOG);
    expect(items.length).toBe(alex.gearItemIds.length);
    expect(alex.sortWeightIls).toBeGreaterThanOrEqual(5200);
  });

  it('collects active MISSING requests from FIXED_GEAR_STATUS', () => {
    const requests = getActiveGearRequests(MOCK_GEAR_CATALOG);
    const req5 = requests.find((r) => r.squadId === 'SQ-07' && r.slot === 5);
    const req10 = requests.find((r) => r.squadId === 'SQ-07' && r.slot === 10);

    expect(req5).toBeDefined();
    expect(req5!.totalIls).toBe(2400);

    expect(req10).toBeDefined();
    expect(req10!.items).toHaveLength(5);
    expect(req10!.totalIls).toBe(3810);
  });
});

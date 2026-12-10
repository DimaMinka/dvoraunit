import { describe, expect, it } from 'vitest';
import { MOCK_GEAR_CATALOG } from '../data/gearMock';
import { getActiveGearRequests } from './supportersSync';
import { summarizeActiveGearRequests } from './unitBriefingSummary';

describe('summarizeActiveGearRequests', () => {
  it('aggregates live active requests without exposing prices', () => {
    const requests = getActiveGearRequests(MOCK_GEAR_CATALOG);
    const summary = summarizeActiveGearRequests(requests, 5);

    expect(summary.activeFightersCount).toBe(requests.length);
    expect(summary.totalRequestedItems).toBeGreaterThan(0);
    expect(summary.squadsWithNeedsCount).toBeGreaterThan(0);
    expect(summary.topItems.length).toBeGreaterThan(0);
    expect(summary.topItems.length).toBeLessThanOrEqual(5);

    for (const item of summary.topItems) {
      expect(item.count).toBeGreaterThan(0);
      expect(item.category).not.toBe('WEAPONS');
      expect(item.title.length).toBeGreaterThan(0);
      expect(item.titleRu.length).toBeGreaterThan(0);
    }
  });

  it('returns zeroed summary for empty requests', () => {
    const summary = summarizeActiveGearRequests([]);
    expect(summary).toEqual({
      activeFightersCount: 0,
      totalRequestedItems: 0,
      squadsWithNeedsCount: 0,
      topItems: [],
      categories: [],
    });
  });
});

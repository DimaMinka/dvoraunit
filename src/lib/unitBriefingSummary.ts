import { GearCategory, MockGearItem } from '../data/gearMock';
import { ActiveGearRequest } from './supportersSync';

export interface TopRequestedGearItem {
  id: string;
  title: string;
  titleRu: string;
  category: GearCategory;
  count: number;
}

export interface CategoryNeedSummary {
  category: Exclude<GearCategory, 'ALL'>;
  count: number;
}

export interface UnitBriefingNeedsSummary {
  activeFightersCount: number;
  totalRequestedItems: number;
  squadsWithNeedsCount: number;
  topItems: TopRequestedGearItem[];
  categories: CategoryNeedSummary[];
}

/**
 * Aggregates live active gear requests for the public briefing page.
 * Intentionally omits all currency/price totals.
 */
export function summarizeActiveGearRequests(
  requests: ActiveGearRequest[],
  topLimit = 6,
): UnitBriefingNeedsSummary {
  const itemCounts = new Map<
    string,
    { item: MockGearItem; count: number }
  >();
  const categoryCounts = new Map<Exclude<GearCategory, 'ALL'>, number>();
  const squads = new Set<string>();
  let totalRequestedItems = 0;

  for (const req of requests) {
    let hasNonWeaponItem = false;
    for (const item of req.items) {
      if (item.category === 'WEAPONS') continue;
      hasNonWeaponItem = true;
      totalRequestedItems += 1;

      const existing = itemCounts.get(item.id);
      if (existing) {
        existing.count += 1;
      } else {
        itemCounts.set(item.id, { item, count: 1 });
      }

      if (item.category !== ('ALL' as GearCategory)) {
        categoryCounts.set(
          item.category,
          (categoryCounts.get(item.category) ?? 0) + 1,
        );
      }
    }
    if (hasNonWeaponItem) {
      squads.add(req.squadId);
    }
  }

  const topItems: TopRequestedGearItem[] = Array.from(itemCounts.values())
    .sort((a, b) => b.count - a.count || a.item.title.localeCompare(b.item.title))
    .slice(0, topLimit)
    .map(({ item, count }) => ({
      id: item.id,
      title: item.shortHeaderTitle || item.title,
      titleRu: item.shortHeaderTitle || item.title,
      category: item.category,
      count,
    }));

  const categories: CategoryNeedSummary[] = Array.from(categoryCounts.entries())
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count);

  return {
    activeFightersCount: requests.length,
    totalRequestedItems,
    squadsWithNeedsCount: squads.size,
    topItems,
    categories,
  };
}

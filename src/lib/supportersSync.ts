import {
  CURRENCY_SYMBOL,
  MockGearItem,
  SQUADS,
  SquadId,
} from '../data/gearMock';
import { SupporterRecord } from '../data/supportersMock';
import {
  AllSquadsState,
  getFixedItemSupporter,
  getItemStatus,
} from './gearInventory';

export interface IssuedFighterRef {
  squadId: SquadId;
  slot: number;
  callsign: string;
}

export function getSupporterDynamicTotalIls(
  supporter: SupporterRecord,
  allSquadsState: AllSquadsState,
  catalog: MockGearItem[],
): number {
  const byId = new Map(catalog.map((item) => [item.id, item]));
  let total = 0;

  for (const itemId of supporter.gearItemIds) {
    const item = byId.get(itemId);
    if (!item || item.unitPrice <= 0) continue;
    const issuedCount = getIssuedFightersForSupporterItem(
      itemId,
      allSquadsState,
      supporter.id,
    ).length;
    total += issuedCount * item.unitPrice;
  }

  return total;
}

export function resolveSupportersWithDynamicTotals(
  supporters: SupporterRecord[],
  allSquadsState: AllSquadsState,
  catalog: MockGearItem[],
): SupporterRecord[] {
  return supporters
    .map((supporter) => {
      const dynamicIls =
        getSupporterDynamicTotalIls(supporter, allSquadsState, catalog) +
        (supporter.cashContributionIls ?? 0);
      const issuedItemsCount = supporter.gearItemIds.filter(
        (itemId) =>
          getIssuedFightersForSupporterItem(
            itemId,
            allSquadsState,
            supporter.id,
          ).length > 0,
      ).length;
      return {
        ...supporter,
        sortWeightIls: dynamicIls,
        issuedItemsCount,
        amountDisplay: `${CURRENCY_SYMBOL} ${dynamicIls.toLocaleString('en-US')}+`,
      };
    })
    .sort((a, b) => b.sortWeightIls - a.sortWeightIls);
}

export function getTotalSupportersImpactIls(
  supporters: SupporterRecord[],
  allSquadsState: AllSquadsState,
  catalog: MockGearItem[],
): number {
  const resolved = resolveSupportersWithDynamicTotals(
    supporters,
    allSquadsState,
    catalog,
  );
  return resolved.reduce((sum, s) => sum + s.sortWeightIls, 0);
}

export function getSupporterGearItems(
  supporter: SupporterRecord,
  catalog: MockGearItem[],
): MockGearItem[] {
  const byId = new Map(catalog.map((item) => [item.id, item]));
  return supporter.gearItemIds
    .map((id) => byId.get(id))
    .filter((item): item is MockGearItem => Boolean(item));
}

export function getIssuedFightersForSupporterItem(
  itemId: string,
  allSquadsState: AllSquadsState,
  supporterId?: string,
): IssuedFighterRef[] {
  const result: IssuedFighterRef[] = [];

  for (const squadId of SQUADS) {
    const squadState = allSquadsState[squadId];
    if (!squadState) continue;

    const allFighters = Object.values(squadState.fighters);
    for (const fighter of allFighters) {
      if (getItemStatus(fighter, itemId) !== 'ISSUED') continue;

      const fixedSupporter = getFixedItemSupporter(
        squadId,
        fighter.slot,
        itemId,
      );
      if (supporterId && fixedSupporter !== supporterId) {
        continue;
      }

      result.push({
        squadId,
        slot: fighter.slot,
        callsign: fighter.callsign,
      });
    }
  }

  return result;
}

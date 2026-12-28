import { getSquadCallsign } from '../data/gearCallsigns';
import {
  CURRENCY_SYMBOL,
  FIXED_GEAR_STATUS,
  GearCategory,
  MockGearItem,
  SQUADS,
  SquadId,
} from '../data/gearMock';
import { HighPriorityConfig, SupporterRecord } from '../data/supportersMock';
import {
  AllSquadsState,
  getFixedItemStatus,
  getFixedItemSupporter,
  getItemStatus,
} from './gearInventory';

export interface ActiveGearRequest {
  squadId: SquadId;
  slot: number;
  callsign: string;
  items: MockGearItem[];
  totalIls: number;
}

export interface HighPriorityItem {
  itemId: string;
  label: string;
  labelRu: string;
  category: GearCategory;
  quantity: number;
  squads: SquadId[];
  unitPrice: number;
  productUrl?: string;
}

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

export function getActiveGearRequests(
  catalog: MockGearItem[],
): ActiveGearRequest[] {
  const byId = new Map(catalog.map((item) => [item.id, item]));
  const requests: ActiveGearRequest[] = [];

  for (const squadId of SQUADS) {
    const squadFixed = FIXED_GEAR_STATUS[squadId];
    if (!squadFixed) continue;

    const slots = Object.keys(squadFixed)
      .map(Number)
      .filter((s) => Number.isInteger(s))
      .sort((a, b) => a - b);

    for (const slot of slots) {
      const slotEntries = squadFixed[slot];
      if (!slotEntries) continue;

      const items: MockGearItem[] = [];
      for (const itemId of Object.keys(slotEntries)) {
        if (getFixedItemStatus(squadId, slot, itemId) !== 'MISSING') continue;
        const item = byId.get(itemId);
        if (item) items.push(item);
      }

      if (items.length === 0) continue;

      const totalIls = items.reduce((sum, item) => sum + item.unitPrice, 0);
      requests.push({
        squadId,
        slot,
        callsign: getSquadCallsign(squadId, slot),
        items,
        totalIls,
      });
    }
  }

  return requests;
}

export function getHighPriorityItems(
  configs: HighPriorityConfig[],
  catalog: MockGearItem[],
): HighPriorityItem[] {
  const byId = new Map(catalog.map((item) => [item.id, item]));
  const results: HighPriorityItem[] = [];

  for (const config of configs) {
    const item = byId.get(config.itemId);
    if (!item) continue;

    const targetSquads = config.squads?.length ? config.squads : SQUADS;
    let quantity = 0;
    const squadsWithMissing: SquadId[] = [];

    for (const squadId of targetSquads) {
      const squadFixed = FIXED_GEAR_STATUS[squadId];
      if (!squadFixed) continue;

      let squadHasMissing = false;
      for (const slotKey of Object.keys(squadFixed)) {
        const slot = Number(slotKey);
        if (!Number.isInteger(slot)) continue;
        if (getFixedItemStatus(squadId, slot, config.itemId) === 'MISSING') {
          quantity += 1;
          squadHasMissing = true;
        }
      }

      if (squadHasMissing && !squadsWithMissing.includes(squadId)) {
        squadsWithMissing.push(squadId);
      }
    }

    if (quantity === 0) continue;

    results.push({
      itemId: item.id,
      label: config.label?.trim() || item.shortHeaderTitle || item.title,
      labelRu: config.labelRu?.trim() || config.label?.trim() || item.shortHeaderTitle || item.title,
      category: item.category,
      quantity,
      squads: squadsWithMissing,
      unitPrice: item.unitPrice,
      productUrl: item.productLinks[0]?.url,
    });
  }

  return results;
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

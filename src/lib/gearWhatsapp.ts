import { CURRENCY_SYMBOL, MockGearItem, SquadId } from '../data/gearMock';
import {
  FighterRecord,
  getDeficitSummary,
  getItemStats,
  getItemStatus,
} from './gearInventory';
import { WHATSAPP_NUMBER } from './patchOrder';
import { ActiveGearRequest, HighPriorityItem } from './supportersSync';

/**
 * Single-fighter self-report line for 1-tap WhatsApp send.
 * Example: SQ-07 | #05 GHOST | 5.11 UNIFORM: MISSING | L / 34×32
 */
export function buildFighterSelfReport(
  squadId: SquadId,
  fighter: FighterRecord,
  item: MockGearItem,
): string {
  const slotStr = `#${String(fighter.slot).padStart(2, '0')}`;
  const status = getItemStatus(fighter, item.id) ?? 'TBD';

  if (item.type === 'sized') {
    const shirt = fighter.shirtSize ?? 'TBD';
    const pants =
      fighter.pantsWaist !== null || fighter.pantsInseam !== null
        ? `${fighter.pantsWaist ?? '??'}×${fighter.pantsInseam ?? '??'}`
        : 'TBD';
    return `${squadId} | ${slotStr} ${fighter.callsign} | ${item.shortHeaderTitle}: ${status} | ${shirt} / ${pants}`;
  }

  return `${squadId} | ${slotStr} ${fighter.callsign} | ${item.shortHeaderTitle}: ${status}`;
}

/**
 * Full squad summary report for commander / logistics WhatsApp send.
 */
export function buildSquadSummaryReport(
  squadId: SquadId,
  fighters: FighterRecord[],
  item: MockGearItem,
): string {
  const stats = getItemStats(fighters, item.id);
  const summary = getDeficitSummary(fighters, item);

  const lines: string[] = [
    `DVORA // ${squadId} — ${item.title}`,
    `ROSTER: ${stats.total} | ISSUED: ${stats.issuedCount} | MISSING: ${stats.missingCount} | TBD: ${stats.tbdCount}`,
  ];

  if (summary.missingCount > 0) {
    if (item.type === 'sized') {
      const parts = summary.sizeBreakdown.map((s) => `${s.label}×${s.count}`);
      if (summary.unknownSizeCount > 0) {
        parts.push(`TBD×${summary.unknownSizeCount}`);
      }
      if (parts.length > 0) {
        lines.push(`SIZES NEEDED: ${parts.join(', ')}`);
      }
      const missingDetails = fighters
        .filter((f) => getItemStatus(f, item.id) === 'MISSING')
        .map((f) => {
          const slotStr = `#${String(f.slot).padStart(2, '0')}`;
          const shirt = f.shirtSize ?? 'TBD';
          const pants =
            f.pantsWaist !== null || f.pantsInseam !== null
              ? `${f.pantsWaist ?? '??'}×${f.pantsInseam ?? '??'}`
              : 'TBD';
          return `- ${slotStr} ${f.callsign}: ${shirt} / ${pants}`;
        });
      lines.push(...missingDetails);
    } else {
      const slotsStr = summary.missingSlots
        .map((s) => `#${String(s).padStart(2, '0')}`)
        .join(', ');
      lines.push(`MISSING SLOTS: ${slotsStr}`);
    }

    if (item.unitPrice > 0) {
      lines.push(
        `NEEDED: ${CURRENCY_SYMBOL}${summary.neededAmount.toLocaleString('en-US')} (${summary.missingCount} × ${CURRENCY_SYMBOL}${item.unitPrice})`,
      );
    }
  } else {
    lines.push('DEFICIT: NONE');
  }

  return lines.join('\n');
}

export function buildPatchClaimMessage(
  squadId: SquadId,
  slot: number,
  callsign: string,
): string {
  const slotStr = `#${String(slot).padStart(2, '0')}`;
  return `${squadId} | ${slotStr} ${callsign} | PATCH ${slotStr}: CONFIRMED`;
}

export function buildSponsorRequestMessage(
  request: ActiveGearRequest,
  singleItem?: MockGearItem,
): string {
  const slotStr = `#${String(request.slot).padStart(2, '0')}`;
  if (singleItem) {
    const pricePart =
      singleItem.unitPrice > 0
        ? ` (${CURRENCY_SYMBOL}${singleItem.unitPrice.toLocaleString('en-US')})`
        : '';
    return `DVORA // SPONSOR REQUEST\n${request.squadId} · ${slotStr} ${request.callsign}\nITEM: ${singleItem.title}${pricePart}`;
  }

  const itemNames = request.items.map((item) => `- ${item.title} (${CURRENCY_SYMBOL}${item.unitPrice.toLocaleString('en-US')})`);
  return [
    `DVORA // SPONSOR FULL REQUEST`,
    `${request.squadId} · ${slotStr} ${request.callsign}`,
    ...itemNames,
    `TOTAL: ${CURRENCY_SYMBOL}${request.totalIls.toLocaleString('en-US')}`,
  ].join('\n');
}

export function buildHighPriorityMessage(entry: HighPriorityItem): string {
  const pricePart =
    entry.unitPrice > 0
      ? `, ${CURRENCY_SYMBOL}${entry.unitPrice.toLocaleString('en-US')}/unit`
      : '';
  const lines = [
    `DVORA // HIGH PRIORITY`,
    `ITEM: ${entry.label} (1+ of ${entry.quantity} needed${pricePart})`,
  ];
  if (entry.squads.length > 0) {
    lines.push(`SQUADS: ${entry.squads.join(', ')}`);
  }
  return lines.join('\n');
}

export function buildWhatsAppUrl(
  message: string,
  phone: string = WHATSAPP_NUMBER,
): string {
  const encoded = encodeURIComponent(message);
  if (phone && phone.trim().length > 0) {
    const cleanPhone = phone.replace(/[^\d]/g, '');
    return `https://wa.me/${cleanPhone}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

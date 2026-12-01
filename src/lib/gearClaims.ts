import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { SquadId } from '../data/gearMock';

const LOCAL_CLAIMS_KEY = 'dvora_gear_claims_v1';

let cachedClient: SupabaseClient | null = null;

function getSupabaseClient(): SupabaseClient | null {
  if (cachedClient) return cachedClient;

  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  const url = env?.VITE_SUPABASE_URL;
  const key = env?.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return null;

  cachedClient = createClient(url, key);
  return cachedClient;
}

export async function fetchClaimedSlots(
  squadId: SquadId,
  itemId: string,
): Promise<number[]> {
  const client = getSupabaseClient();
  if (!client) return [];

  const { data, error } = await client
    .from('gear_claims')
    .select('slot')
    .eq('squad_id', squadId)
    .eq('item_id', itemId);

  if (error || !data) return [];
  return data
    .map((row) => Number(row.slot))
    .filter((slot) => Number.isInteger(slot) && slot >= 1 && slot <= 30);
}

export type ClaimResult =
  | { ok: true }
  | { ok: false; reason: 'already_claimed' | 'no_client' | 'error'; message?: string };

export async function claimSlotInSupabase(
  squadId: SquadId,
  itemId: string,
  slot: number,
  callsign: string,
): Promise<ClaimResult> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, reason: 'no_client', message: 'Supabase is not configured' };
  }

  const { error } = await client.from('gear_claims').insert({
    squad_id: squadId,
    item_id: itemId,
    slot,
    callsign,
  });

  if (!error) {
    return { ok: true };
  }

  // Postgres unique_violation
  if (error.code === '23505') {
    return { ok: false, reason: 'already_claimed', message: error.message };
  }

  return { ok: false, reason: 'error', message: error.message };
}

function getClaimStorageKey(squadId: SquadId, itemId: string): string {
  return `${squadId}:${itemId}`;
}

export function loadLocalClaim(squadId: SquadId, itemId: string): number | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(LOCAL_CLAIMS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, number>;
    const val = parsed[getClaimStorageKey(squadId, itemId)];
    return typeof val === 'number' && Number.isInteger(val) ? val : null;
  } catch {
    return null;
  }
}

export function saveLocalClaim(
  squadId: SquadId,
  itemId: string,
  slot: number,
): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(LOCAL_CLAIMS_KEY);
    const parsed = raw ? (JSON.parse(raw) as Record<string, number>) : {};
    parsed[getClaimStorageKey(squadId, itemId)] = slot;
    window.localStorage.setItem(LOCAL_CLAIMS_KEY, JSON.stringify(parsed));
  } catch {
    // Ignore storage errors
  }
}

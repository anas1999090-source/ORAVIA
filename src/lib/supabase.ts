import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export interface OrderInsertPayload {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  packName: string;
  quantity: number;
  unitPriceMAD: number;
  totalMAD: number;
}

export interface PublishedReview {
  id: string;
  customer_name: string;
  city: string;
  comment: string;
  rating: number;
  created_at: string;
}

function normalizeSupabaseUrl(rawUrl: string | undefined): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim().replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

const supabaseUrl = normalizeSupabaseUrl(import.meta.env.VITE_SUPABASE_URL);
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || null;

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

export async function saveOrderToSupabase(
  payload: OrderInsertPayload
): Promise<{ saved: boolean }> {
  if (!supabase) {
    return { saved: false };
  }

  const quantity = Math.max(1, Math.min(10, Math.floor(payload.quantity)));
  const unitPriceMAD = Math.max(1, Math.floor(payload.unitPriceMAD));
  const totalMAD = quantity * unitPriceMAD;

  try {
    const insertPromise = supabase.from('orders').insert({
      full_name: payload.fullName.trim(),
      phone: payload.phone.trim(),
      city: payload.city.trim(),
      address: payload.address.trim(),
      pack_name: payload.packName.trim(),
      quantity,
      unit_price_mad: unitPriceMAD,
      total_mad: totalMAD,
      status: 'new',
      source: 'website_whatsapp',
    });

    const timeoutPromise = new Promise<{ error: Error }>((resolve) => {
      window.setTimeout(() => resolve({ error: new Error('timeout') }), 2500);
    });

    const result = await Promise.race([insertPromise, timeoutPromise]);
    if (result.error) {
      return { saved: false };
    }
    return { saved: true };
  } catch {
    return { saved: false };
  }
}

export async function fetchPublishedReviews(): Promise<PublishedReview[]> {
  if (!supabase) {
    return [];
  }

  try {
    const { data, error } = await supabase
      .from('reviews')
      .select('id, customer_name, city, comment, rating, created_at')
      .eq('is_published', true)
      .order('created_at', { ascending: false })
      .limit(6);

    if (error || !Array.isArray(data)) {
      return [];
    }

    return data as PublishedReview[];
  } catch {
    return [];
  }
}

import { z } from 'zod';
const schema = z.object({
  cart: z.array(z.object({ productId: z.string(), qty: z.number().int().positive() })).default([]),
  wishlist: z.array(z.string()).default([]),
  fulfillment: z.enum(['delivery', 'pickup']).default('delivery'),
  pickupStore: z.string().default('Downtown Boutique — 142 Rose Ave'),
});
export type StoreState = z.infer<typeof schema>;
export const initialState: StoreState = schema.parse({});
const KEY = 'eg_store_state_v1';
export function loadStore(): StoreState {
  try { return schema.parse(JSON.parse(localStorage.getItem(KEY) ?? '{}')); } catch { return initialState; }
}
export function saveStore(state: StoreState) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* Restricted browser storage. */ }
}

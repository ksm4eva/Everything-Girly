import { beforeEach, describe, expect, it } from 'vitest';
import { initialState, loadStore, saveStore } from '@/lib/store-storage';
describe('Imported storefront browser persistence', () => {
 beforeEach(() => localStorage.clear());
 it('round trips cart, wishlist and pickup preferences in the original storage key', () => {
  const state = {...initialState,cart:[{productId:'p1',qty:2}],wishlist:['p1'],fulfillment:'pickup' as const,pickupStore:'Westside Studio — 88 Bloom Street'};
  saveStore(state);
  expect(loadStore()).toEqual(state);
 });
 it('ignores corrupt saved state rather than crashing the storefront', () => {
  localStorage.setItem('eg_store_state_v1','not json');
  expect(loadStore()).toEqual(initialState);
 });
 it('rejects invalid cart quantities from browser storage', () => {
  localStorage.setItem('eg_store_state_v1',JSON.stringify({...initialState,cart:[{productId:'p1',qty:-2}]}));
  expect(loadStore().cart).toEqual([]);
 });
});

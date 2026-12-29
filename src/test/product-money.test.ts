import { describe, expect, it } from 'vitest';
import { cartTotals, productMoney } from '@/lib/product-money';
import { catalog } from '@/lib/catalog';
describe('Reference fashion prices', () => {
 it.each([['fashion-sabrina',220],['fashion-brielle',205],['fashion-naomi',235]])('uses the reference price for %s', (id,price) => {
  const product=catalog.products.find(p=>p.id===id);
  expect(product?.price).toBe(price);
  expect(product?.currency).toBe('GHS');
 });
 it('calculates quantities in cedis',()=>expect(cartTotals([{productId:'fashion-sabrina',qty:2},{productId:'fashion-brielle',qty:1}])).toEqual([{currency:'GHS',amount:645}]));
 it('never adds dollars and cedis together',()=>expect(cartTotals([{productId:'fashion-naomi',qty:1},{productId:'p1',qty:1}])).toEqual([{currency:'GHS',amount:235},{currency:'USD',amount:58}]));
 it('labels reference prices in cedis',()=>expect(productMoney(catalog.products.find(p=>p.id==='fashion-naomi')!)).toBe('GH₵ 235.00'));
});

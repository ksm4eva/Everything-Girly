import { catalog, type Product } from './catalog';
export function productMoney(product: Product, amount = product.price) {
 return product.currency === 'GHS' ? `GH₵ ${amount.toFixed(2)}` : `$${amount.toFixed(2)}`;
}
export function cartTotals(cart: { productId: string; qty: number }[]) {
 const totals = new Map<string, number>();
 for (const item of cart) {
  const product = catalog.products.find(p => p.id === item.productId);
  if (!product) continue;
  const currency = product.currency ?? 'USD';
  totals.set(currency, (totals.get(currency) ?? 0) + product.price * item.qty);
 }
 return Array.from(totals, ([currency, amount]) => ({ currency, amount }));
}

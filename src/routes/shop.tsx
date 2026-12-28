import { createFileRoute } from '@tanstack/react-router';
import { ShopContent } from '@/components/storefront/content';
import { pageHead } from '@/lib/page-head';
export const Route = createFileRoute('/shop')({
 validateSearch: (s: Record<string,unknown>): {q?: string; category?: string} => ({...(typeof s['q'] === 'string' ? {q:s['q']} : {}), ...(typeof s['category'] === 'string' ? {category:s['category']} : {})}),
 head: () => pageHead('Shop Trending — Everything Girly','Shop our curated fashion, beauty, jewelry and lifestyle favorites.'),
 component: Shop,
});
function Shop() { return <ShopContent {...Route.useSearch()}/>; }

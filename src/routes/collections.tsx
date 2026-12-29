import { createFileRoute } from '@tanstack/react-router';
import { CollectionDisplay } from '@/components/storefront/collection-display';
import { pageHead } from '@/lib/page-head';
export const Route = createFileRoute('/collections')({
 validateSearch: (s: Record<string,unknown>): {category?:string} => ({...(typeof s['category']==='string'?{category:s['category']}:{})}),
 head: () => pageHead('Collections — Everything Girly', 'Discover Fashion, Care Pack and Decor collections and their products.'),
 component: Collections,
});
function Collections() { return <CollectionDisplay {...Route.useSearch()}/>; }

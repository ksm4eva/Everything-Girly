import { createFileRoute } from '@tanstack/react-router';
import { CollectionDisplay } from '@/components/storefront/collection-display';
import { pageHead } from '@/lib/page-head';
export const Route = createFileRoute('/categories')({
 validateSearch: (s: Record<string,unknown>): {category?:string} => ({...(typeof s['category']==='string'?{category:s['category']}:{})}),
 head: () => pageHead('Collections — Everything Girly', 'Discover Fashion, Care Pack and Decor collections and their products.'),
 component: Categories,
});
function Categories() { return <CollectionDisplay {...Route.useSearch()}/>; }

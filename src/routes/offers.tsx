import { createFileRoute } from '@tanstack/react-router';
import { OffersContent } from '@/components/storefront/content';
import { pageHead } from '@/lib/page-head';
export const Route = createFileRoute('/offers')({ head: () => pageHead('Special Offers & Bundles — Everything Girly', 'Explore our favorite paired sets and gift-ready collections.'), component: OffersContent });

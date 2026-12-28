import { createFileRoute } from '@tanstack/react-router';
import { TrackContent } from '@/components/storefront/content';
import { pageHead } from '@/lib/page-head';
export const Route = createFileRoute('/track')({ head: () => pageHead('Track Your Order — Everything Girly', 'Preview delivery and pickup progress with example orders.'), component: TrackContent });

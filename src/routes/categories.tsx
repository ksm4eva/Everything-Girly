import { createFileRoute } from '@tanstack/react-router';
import { CategoriesContent } from '@/components/storefront/content';
import { pageHead } from '@/lib/page-head';
export const Route = createFileRoute('/categories')({ head: () => pageHead('Shop by Category — Everything Girly', 'Explore fashion, beauty, jewelry, bags, skincare and lifestyle collections.'), component: CategoriesContent });

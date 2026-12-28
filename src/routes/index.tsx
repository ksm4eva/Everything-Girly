import { createFileRoute } from '@tanstack/react-router';
import { HomeContent } from '@/components/storefront/content';
import { pageHead } from '@/lib/page-head';
export const Route = createFileRoute('/')({ head: () => pageHead('Everything Girly — Curated Style, Beauty & Lifestyle', 'Curated fashion, beauty, jewelry, accessories, and lifestyle essentials.'), component: HomeContent });

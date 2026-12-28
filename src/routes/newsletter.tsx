import { createFileRoute } from '@tanstack/react-router';
import { NewsletterContent } from '@/components/storefront/content';
import { pageHead } from '@/lib/page-head';
export const Route = createFileRoute('/newsletter')({ head: () => pageHead('Join the Club — Everything Girly', 'Discover early access to new drops and Everything Girly club perks.'), component: NewsletterContent });

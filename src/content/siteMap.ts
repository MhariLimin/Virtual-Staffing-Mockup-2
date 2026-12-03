/* Page map for Layout 2: the same pages as Layout 1 so the two can be compared page by page.
   Labels are working names, not approved copy. */
export type PageEntry = { path: string; label: string };

export const pages: PageEntry[] = [
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/ai-integration', label: 'AI & Tools' },
  { path: '/how-it-works', label: 'How It Works' },
  { path: '/insights', label: 'Insights' },
];

export const contactPage: PageEntry = { path: '/contact', label: 'Contact' };

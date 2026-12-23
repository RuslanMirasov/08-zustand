import type { Metadata } from 'next';

export const SITE_NAME = 'NoteHub';
export const SITE_URL = 'https://08-zustand-beryl-psi.vercel.app';

export const sharedOpenGraph = {
  siteName: SITE_NAME,
  type: 'website',
  images: [
    {
      url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
      width: 1536,
      height: 1024,
      alt: 'NoteHub — app for managing personal notes',
    },
  ],
} satisfies Metadata['openGraph'];

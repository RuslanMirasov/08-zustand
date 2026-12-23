import type { Metadata } from 'next';
import { sharedOpenGraph } from '@/lib/metadata';
import css from './NotFound.module.css';

const title = '404 - Page not found | NoteHub';
const description = 'Sorry, the page you are looking for does not exist in NoteHub.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    ...sharedOpenGraph,
    title,
    description,
    url: '/not-found',
  },
};

const NotFound = () => {
  return (
    <main>
      <h1 className={css.title}>404 - Page not found</h1>
      <p className={css.description}>Sorry, the page you are looking for does not exist.</p>
    </main>
  );
};

export default NotFound;

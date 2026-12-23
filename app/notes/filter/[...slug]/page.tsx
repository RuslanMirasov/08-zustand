import type { Metadata } from 'next';
import { SITE_NAME, sharedOpenGraph } from '@/lib/metadata';
import { notFound } from 'next/navigation';
import { QueryClient, HydrationBoundary, dehydrate } from '@tanstack/react-query';
import { fetchNotes, PER_PAGE } from '@/lib/api';
import { NOTE_TAGS, type NoteTag } from '@/types/note';
import NotesClient from './Notes.client';

export const dynamic = 'force-dynamic';

const isNoteTag = (value: string): value is NoteTag =>
  (NOTE_TAGS as readonly string[]).includes(value);

const getTag = (slug: string[]): NoteTag | undefined => {
  if (slug.length > 1) notFound();

  const [value] = slug;
  if (value === 'all') return undefined;
  if (isNoteTag(value)) return value;

  notFound();
};

export const generateMetadata = async ({
  params,
}: PageProps<'/notes/filter/[...slug]'>): Promise<Metadata> => {
  const { slug } = await params;
  const tag = getTag(slug);

  const title = `${tag ?? 'All'} notes | ${SITE_NAME}`;
  const description = tag
    ? `Browse your notes filtered by the "${tag}" tag in ${SITE_NAME}.`
    : `Browse all your notes in ${SITE_NAME}.`;

  return {
    title,
    description,
    openGraph: {
      ...sharedOpenGraph,
      title,
      description,
      url: `/notes/filter/${tag ?? 'all'}`,
    },
  };
};

const NotesByTagPage = async ({ params }: PageProps<'/notes/filter/[...slug]'>) => {
  const { slug } = await params;
  const tag = getTag(slug);

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['notes', tag, 1, ''],
    queryFn: () => fetchNotes({ page: 1, perPage: PER_PAGE, search: undefined, tag }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={tag} />
    </HydrationBoundary>
  );
};

export default NotesByTagPage;

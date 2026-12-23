import { cache } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isAxiosError } from 'axios';
import { QueryClient, HydrationBoundary, dehydrate } from '@tanstack/react-query';
import { fetchNoteById } from '@/lib/api';
import { SITE_NAME, sharedOpenGraph } from '@/lib/metadata';
import NoteDetailsClient from './NoteDetails.client';

const DESCRIPTION_LENGTH = 150;

const getNote = cache(async (id: string) => {
  try {
    return await fetchNoteById(id);
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 404) notFound();
    throw error;
  }
});

export const generateMetadata = async ({ params }: PageProps<'/notes/[id]'>): Promise<Metadata> => {
  const { id } = await params;
  const note = await getNote(id);

  const title = `${note.title} | ${SITE_NAME}`;
  const description =
    note.content.slice(0, DESCRIPTION_LENGTH) || `Note "${note.title}" in ${SITE_NAME}.`;

  return {
    title,
    description,
    openGraph: {
      ...sharedOpenGraph,
      title,
      description,
      url: `/notes/${id}`,
    },
  };
};

const NoteDetails = async ({ params }: PageProps<'/notes/[id]'>) => {
  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.fetchQuery({
    queryKey: ['note', id],
    queryFn: () => getNote(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NoteDetailsClient />
    </HydrationBoundary>
  );
};

export default NoteDetails;

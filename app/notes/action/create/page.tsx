import type { Metadata } from 'next';
import { SITE_NAME, sharedOpenGraph } from '@/lib/metadata';
import NoteForm from '@/components/NoteForm/NoteForm';
import css from './CreateNote.module.css';

const title = `Create note | ${SITE_NAME}`;
const description = `Create a new note in ${SITE_NAME}: add a title, text and tag.`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    ...sharedOpenGraph,
    title,
    description,
    url: '/notes/action/create',
  },
};

const CreateNote = () => {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  );
};

export default CreateNote;

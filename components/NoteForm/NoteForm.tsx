'use client';

import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNoteStore } from '@/lib/store/noteStore';
import toast from 'react-hot-toast';
import { createNote } from '@/lib/api';
import { NOTE_TAGS } from '@/types/note';
import css from './NoteForm.module.css';

const getTag = (value: string) => NOTE_TAGS.find(tag => tag === value) ?? 'Todo';

export default function NoteForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const draft = useNoteStore(state => state.draft);
  const setDraft = useNoteStore(state => state.setDraft);
  const clearDraft = useNoteStore(state => state.clearDraft);

  const { mutate, status, isPending, isError } = useMutation({
    mutationFn: createNote,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['notes'] });
      toast.success('Note created');
    },
  });

  const handleClose = () => router.back();

  const handleSubmit = () => {
    mutate(draft, {
      onSuccess: () => {
        clearDraft();
        handleClose();
      },
    });
  };

  return (
    <form className={css.form}>
      <div className={css.formGroup}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          name="title"
          className={css.input}
          required
          pattern=".{3,}"
          maxLength={50}
          title="At least 3 characters"
          value={draft.title}
          onChange={event => setDraft({ title: event.target.value })}
        />
      </div>

      <div className={css.formGroup}>
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          rows={8}
          className={css.textarea}
          maxLength={500}
          value={draft.content}
          onChange={event => setDraft({ content: event.target.value })}
        />
      </div>

      <div className={css.formGroup}>
        <label htmlFor="tag">Tag</label>
        <select
          key={status}
          id="tag"
          name="tag"
          className={css.select}
          value={draft.tag}
          onChange={event => setDraft({ tag: getTag(event.target.value) })}
        >
          {NOTE_TAGS.map(tag => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>

      {isError && <p className={css.error}>Failed to create note. Please try again.</p>}

      <div className={css.actions}>
        <button type="button" className={css.cancelButton} onClick={handleClose}>
          Cancel
        </button>
        <button
          type="submit"
          className={css.submitButton}
          formAction={handleSubmit}
          disabled={isPending}
        >
          {isPending ? 'Creating...' : 'Create note'}
        </button>
      </div>
    </form>
  );
}

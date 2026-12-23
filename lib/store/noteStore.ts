import { create } from 'zustand';
import type { NewNote } from '@/types/note';

interface NoteStore {
  draft: NewNote;
  setDraft: (note: Partial<NewNote>) => void;
  clearDraft: () => void;
}

const initialDraft: NewNote = {
  title: '',
  content: '',
  tag: 'Todo',
};

export const useNoteStore = create<NoteStore>()(set => ({
  draft: initialDraft,
  setDraft: note => set(state => ({ draft: { ...state.draft, ...note } })),
  clearDraft: () => set({ draft: initialDraft }),
}));

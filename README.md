# NoteHub

A Next.js (App Router) + TypeScript app for personal notes: a list with pagination, search, create
and delete, filtering by tag, note details in a modal, a saved draft of a new note, SEO metadata
with Open Graph, and a 404 page. Data comes from the
[NoteHub API](https://notehub-public.goit.study/api/docs) via TanStack Query. Pages prefetch data on
the server (SSR) and hydrate the client cache.

## Routes

| URL                    | What it shows                                                                                   |
| ---------------------- | ----------------------------------------------------------------------------------------------- |
| `/`                    | home page                                                                                       |
| `/notes/filter/all`    | all notes                                                                                       |
| `/notes/filter/{tag}`  | notes with one tag (`Todo`, `Work`, `Personal`, `Meeting`, `Shopping`)                          |
| `/notes/{id}`          | note details: a modal over the list on in-app navigation, a full page on direct visit or reload |
| `/notes/action/create` | form for a new note                                                                             |
| any other URL          | 404 page                                                                                        |

- **Filtering** uses a catch-all route and parallel routes: the `@sidebar` slot with the tag menu
  stays in place, only the list changes. `all` is not sent to the API.
- **Modal** uses an intercepting route in the root `@modal` slot; closing it goes back to the page
  it was opened from (`router.back()`).
- **Draft** of a new note lives in a Zustand store and is saved to `localStorage` (`persist`). It is
  cleared only after the note is created; Cancel keeps it.

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

## API token

Get a personal token in the [API docs](https://notehub-public.goit.study/api/docs) (`POST /auth`
with your email) and put it in `.env.local`:

```dotenv
NEXT_PUBLIC_NOTEHUB_TOKEN=your_token
```

For a Vercel deploy, add the same variable in Project Settings → Environment Variables.

## Project structure

```text
app/
├── layout.tsx                      # Roboto, metadata, Header, Footer, Toaster, TanStackProvider, {children} + {modal}
├── globals.css                     # global styles
├── page.tsx                        # home page
├── Home.module.css
├── not-found.tsx                   # 404 page
├── NotFound.module.css
├── loading.tsx                     # loader for all routes
├── favicon.ico
├── @modal/                         # modal slot
│   ├── default.tsx                 # no modal → null
│   ├── [...slug]/page.tsx          # null: closes the modal on other routes
│   └── (.)notes/[id]/              # intercepts /notes/[id]
│       ├── page.tsx                # SSR: prefetch one note
│       ├── NotePreview.client.tsx  # note in Modal, closes with router.back()
│       └── NotePreview.module.css
└── notes/
    ├── loading.tsx                 # loader for notes routes
    ├── action/create/
    │   ├── page.tsx                # new note page with NoteForm
    │   └── CreateNote.module.css
    ├── filter/
    │   ├── layout.tsx              # {sidebar} + {children}
    │   ├── LayoutNotes.module.css
    │   ├── loading.tsx             # loader when switching tags
    │   ├── @sidebar/
    │   │   ├── default.tsx         # renders SidebarNotes
    │   │   ├── SidebarNotes.tsx    # tag menu
    │   │   └── SidebarNotes.module.css
    │   └── [...slug]/
    │       ├── page.tsx            # SSR: tag from URL (all → no tag, unknown → 404), prefetch list
    │       ├── Notes.client.tsx    # list, search, pagination, link to the create page
    │       ├── NotesPage.module.css
    │       └── error.tsx           # list error (sidebar stays visible)
    └── [id]/
        ├── page.tsx                # SSR: metadata and prefetch of one note, unknown id → 404
        ├── NoteDetails.client.tsx  # note details (useParams + useQuery)
        ├── NoteDetails.module.css
        └── error.tsx               # note details error
components/                         # each: Name.tsx + Name.module.css
├── Header/                         # navigation
├── Footer/                         # developer contacts
├── TanStackProvider/               # QueryClientProvider (no styles)
├── NoteList/                       # notes list, delete mutation
├── NoteForm/                       # create form (native form + formAction), draft, create mutation
├── Modal/                          # portal modal
├── Pagination/                     # react-paginate wrapper
├── SearchBox/                      # search input
├── Loader/                         # spinner
├── ErrorMessage/                   # error message
└── EmptyState/                     # "No notes found"
lib/
├── api.ts                          # axios instance, fetchNotes, fetchNoteById, createNote, deleteNote, PER_PAGE
├── metadata.ts                     # site name, URL, shared Open Graph fields
└── store/
    └── noteStore.ts                # Zustand store: note draft, saved to localStorage
types/
└── note.ts                         # NOTE_TAGS, NoteTag, Note, NewNote
```

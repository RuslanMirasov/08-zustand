import css from './LayoutNotes.module.css';

const NotesFilterLayout = ({ children, sidebar }: LayoutProps<'/notes/filter'>) => {
  return (
    <section className={css.container}>
      <aside className={css.sidebar}>{sidebar}</aside>
      <div className={css.notesWrapper}>{children}</div>
    </section>
  );
};

export default NotesFilterLayout;

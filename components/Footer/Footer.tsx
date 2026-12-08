import css from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={css.footer}>
      <div className={css.content}>
        <p>&copy; {new Date().getFullYear()} NoteHub. All rights reserved.</p>
        <div className={css.wrap}>
          <p>Developer: Ruslan Mirasov</p>
          <p>
            Contact us:&nbsp;
            <a href="mailto:ruslan@mirasov.dev">ruslan@mirasov.dev</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import css from './Loader.module.css';

export default function Loader() {
  return <span className={css.spinner} role="status" aria-label="Loading, please wait..." />;
}

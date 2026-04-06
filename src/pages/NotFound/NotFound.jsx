import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

function NotFound() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>404</h1>
      <p className={styles.text}>Essa música não foi encontrada...</p>

      <Link to="/" className={styles.link}>
        Voltar pra Home
      </Link>
    </div>
  );
}

export default NotFound;
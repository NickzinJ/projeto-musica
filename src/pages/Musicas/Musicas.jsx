import styles from './Musicas.module.css';

function Musicas() {
  return (
    <div className={styles.container}>
      <h1>Músicas 🎧</h1>

      <div className={styles.grid}>
        <div className={styles.card}>🎵 Música 1</div>
        <div className={styles.card}>🎵 Música 2</div>
        <div className={styles.card}>🎵 Música 3</div>
      </div>
    </div>
  );
}

export default Musicas;


import styles from '../Minesweeper.module.css';

export default function GameStatus({ remainingFlags }) {
  const formattedFlags = String(Math.max(0, remainingFlags)).padStart(3, '0');

  return (
    <div className={styles.statusBox}>
      <span className={styles.label}>Прапорці:</span>
      <span className={styles.counter}>{formattedFlags}</span>
    </div>
  );
}

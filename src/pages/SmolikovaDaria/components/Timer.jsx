import { useEffect } from 'react';
import styles from '../Minesweeper.module.css';

export default function Timer({ seconds, isRunning, onTick }) {
  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      onTick();
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning, onTick]);

  const formattedTime = String(Math.min(999, seconds)).padStart(3, '0');

  return (
    <div className={styles.statusBox}>
      <span className={styles.label}>Час:</span>
      <span className={styles.counter}>{formattedTime}</span>
    </div>
  );
}

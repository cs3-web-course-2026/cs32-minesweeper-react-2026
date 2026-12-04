import { formatCounterValue } from '../utils/gameLogic';
import styles from './LcdCounter.module.css';

export function FlagsCounter({ remainingFlags }) {
  return (
    <div
      className={styles.counter}
      role="status"
      aria-live="polite"
      aria-label={`Залишилось прапорців: ${remainingFlags}`}
    >
      {formatCounterValue(remainingFlags)}
    </div>
  );
}
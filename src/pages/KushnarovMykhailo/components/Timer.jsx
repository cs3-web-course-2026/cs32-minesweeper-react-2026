import { formatCounterValue } from '../utils/gameLogic';
import styles from './LcdCounter.module.css';

export function Timer({ seconds }) {
  return (
    <div
      className={styles.counter}
      aria-label={`Час гри у секундах: ${seconds}`}
    >
      {formatCounterValue(seconds)}
    </div>
  );
}
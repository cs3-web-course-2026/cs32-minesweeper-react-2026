import { formatCounter } from '../utils/board';

import styles from './Timer.module.css';


function Timer({ elapsedSeconds }) {
  return (
    <div className={styles.display} aria-label="Час гри">
      {formatCounter(elapsedSeconds)}
    </div>
  );
}

export default Timer;
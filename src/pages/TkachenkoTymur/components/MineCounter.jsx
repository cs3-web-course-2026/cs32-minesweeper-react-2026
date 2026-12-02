import { formatCounter } from '../utils/board';

import styles from './MineCounter.module.css';


function MineCounter({ minesRemaining }) {
  return (
    <div className={styles.display} aria-label="Залишилось прапорців">
      {formatCounter(minesRemaining)}
    </div>
  );
}

export default MineCounter;
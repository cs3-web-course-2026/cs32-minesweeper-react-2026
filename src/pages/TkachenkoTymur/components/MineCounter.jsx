import { formatCounter } from '../utils/board';

import styles from './MineCounter.module.css';


function MineCounter({ minesRemaining }) {
  return (
    <div className={styles.display} role="status">
      <span className={styles.srOnly}>Залишилось прапорців: </span>
      {formatCounter(minesRemaining)}
    </div>
  );
}

export default MineCounter;
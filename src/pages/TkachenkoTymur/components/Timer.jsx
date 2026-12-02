import { formatCounter } from '../utils/board';

import styles from './Timer.module.css';


function Timer({ elapsedSeconds }) {
  return (
    <div className={styles.display}>
      <span className={styles.srOnly}>Час гри: </span>
      {formatCounter(elapsedSeconds)}
    </div>
  );
}

export default Timer;
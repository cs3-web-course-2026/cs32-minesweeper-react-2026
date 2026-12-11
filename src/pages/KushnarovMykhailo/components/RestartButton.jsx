import { GAME_STATUS } from '../utils/gameLogic';
import styles from './RestartButton.module.css';

export function RestartButton({ status, onRestart }) {
  let face = '🙂';
  let ariaLabel = 'Почати нову гру';

  if (status === GAME_STATUS.WIN) {
    face = '😎';
    ariaLabel = 'Перемога! Почати нову гру';
  } else if (status === GAME_STATUS.LOSE) {
    face = '😵';
    ariaLabel = 'Поразка! Почати нову гру';
  }

  return (
    <button
      type="button"
      className={styles.button}
      onClick={onRestart}
      aria-label={ariaLabel}
      title="Нова гра"
    >
      {face}
    </button>
  );
}
import { GAME_STATUS } from '../utils/gameLogic';
import styles from './GameStatus.module.css';

export function GameStatus({ status, gameTime }) {
  let message = '';
  let statusClass = '';

  if (status === GAME_STATUS.WIN) {
    message = `Перемога! Час гри: ${gameTime} с.`;
    statusClass = styles.win;
  } else if (status === GAME_STATUS.LOSE) {
    message = 'Ви натрапили на міну! Спробуйте ще раз.';
    statusClass = styles.lose;
  }

  return (
    <div
      className={message ? `${styles.banner} ${statusClass}` : undefined}
      role="status"
      aria-live="polite"
    >
      {message}
    </div>
  );
}
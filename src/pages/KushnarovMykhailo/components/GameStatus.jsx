import { GAME_STATUS } from '../utils/gameLogic';
import styles from './GameStatus.module.css';

export function GameStatus({ status, gameTime }) {
  if (status === GAME_STATUS.PROCESS) {
    return null;
  }

  const isWin = status === GAME_STATUS.WIN;
  const className = `${styles.status} ${isWin ? styles.win : styles.lose}`;
  const message = isWin
    ? `Перемога! Усі міни знайдено за ${gameTime} с.`
    : 'Гру закінчено! Ви натрапили на міну.';

  return (
    <div className={className} role="status" aria-live="polite">
      {message}
    </div>
  );
}
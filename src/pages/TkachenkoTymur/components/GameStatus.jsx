import { GAME_STATUS } from '../constants/game';

import styles from './GameStatus.module.css';


const STATUS_MESSAGES = {
  [GAME_STATUS.IDLE]: 'Натисніть на будь-яку клітинку, щоб почати',
  [GAME_STATUS.PLAYING]: 'Гра триває',
  [GAME_STATUS.WON]: 'Перемога, усі безпечні клітинки відкрито!',
  [GAME_STATUS.LOST]: 'Поразка, ви натрапили на міну!',
};


function GameStatus({ gameStatus }) {
  const statusClass = [
    styles.status,
    gameStatus === GAME_STATUS.WON ? styles.win : '',
    gameStatus === GAME_STATUS.LOST ? styles.lose : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <p className={statusClass} role="status" aria-live="polite">
      {STATUS_MESSAGES[gameStatus]}
    </p>
  );
}

export default GameStatus;
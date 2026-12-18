import { GAME_STATUS } from '../constants';

export default function GameStatus({ status, time }) {
  let message = '';

  if (status === GAME_STATUS.WIN) {
    message = `You won in ${time} seconds!`;
  } else if (status === GAME_STATUS.LOSE) {
    message = 'Game Over! You hit a mine.';
  }

  return (
    <div role="status" aria-live="polite">
      {message && <h2>{message}</h2>}
    </div>
  );
}

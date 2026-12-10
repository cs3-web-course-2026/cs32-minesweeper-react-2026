import styles from '../Minesweeper.module.css';

export default function RestartButton({ gameOver, gameWon, onRestart }) {
  let face = '🙂';
  if (gameWon) face = '😎';
  else if (gameOver) face = '😵';

  return (
    <button
      type="button"
      className={styles.resetButton}
      aria-label="Почати нову гру"
      onClick={onRestart}
    >
      {face}
    </button>
  );
}

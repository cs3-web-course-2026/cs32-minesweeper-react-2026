import styles from './RestartButton.module.css';


function RestartButton({ onRestart }) {
  return (
    <button
      type="button"
      className={styles.button}
      onClick={onRestart}
      aria-label="Рестарт гри"
    >
      Restart
    </button>
  );
}

export default RestartButton;
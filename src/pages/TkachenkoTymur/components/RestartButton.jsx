import styles from './RestartButton.module.css';


function RestartButton({ onRestart }) {
  return (
    <button
      type="button"
      className={styles.button}
      onClick={onRestart}
    >
      Рестарт гри
    </button>
  );
}

export default RestartButton;
import { useCallback } from 'react';

import { GAME_STATUS } from './constants/game';
import { useGameState } from './hooks/useGameState';
import { useTimer } from './hooks/useTimer';
import Board from './components/Board';
import GameStatus from './components/GameStatus';
import MineCounter from './components/MineCounter';
import RestartButton from './components/RestartButton';
import Timer from './components/Timer';

import styles from './Game.module.css';


function TkachenkoTymurGame() {
  const {
    board,
    gameStatus,
    config,
    minesRemaining,
    handleRevealCell,
    handleToggleFlag,
    handleRestart,
  } = useGameState();

  const isTimerRunning = gameStatus === GAME_STATUS.PLAYING;
  const { elapsedSeconds, resetTimer } = useTimer(isTimerRunning);

  const handleRestartGame = useCallback(() => {
    handleRestart();
    resetTimer();
  }, [handleRestart, resetTimer]);

  return (
    <main className={styles.page}>
      <section className={styles.gameWrapper} aria-label="Гра Сапер">
        <header className={styles.gameHeader}>
          <Timer elapsedSeconds={elapsedSeconds} />
          <RestartButton onRestart={handleRestartGame} />
          <MineCounter minesRemaining={minesRemaining} />
        </header>

        <GameStatus gameStatus={gameStatus} />

        <Board
          board={board}
          cols={config.cols}
          gameStatus={gameStatus}
          onReveal={handleRevealCell}
          onFlag={handleToggleFlag}
        />
      </section>
    </main>
  );
}

export default TkachenkoTymurGame;
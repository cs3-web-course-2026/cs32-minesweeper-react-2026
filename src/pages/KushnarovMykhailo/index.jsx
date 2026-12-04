import { useEffect, useState } from 'react';
import { Board } from './components/Board';
import { FlagsCounter } from './components/FlagsCounter';
import { GameStatus } from './components/GameStatus';
import { RestartButton } from './components/RestartButton';
import { Timer } from './components/Timer';
import {
  CELL_STATE,
  DEFAULT_COLS,
  DEFAULT_MINES,
  DEFAULT_ROWS,
  GAME_STATUS,
  countFlaggedCells,
  createBoard,
  revealCell,
  toggleCellFlag,
} from './utils/gameLogic';
import styles from './Game.module.css';

export function KushnarovMykhailo() {
  const [board, setBoard] = useState(() =>
    createBoard(DEFAULT_ROWS, DEFAULT_COLS, DEFAULT_MINES)
  );
  const [status, setStatus] = useState(GAME_STATUS.PROCESS);
  const [gameTime, setGameTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning || status !== GAME_STATUS.PROCESS) {
      return undefined;
    }

    const intervalId = setInterval(() => {
      setGameTime((prevTime) => prevTime + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning, status]);

  function handleCellOpen(row, col) {
    if (status !== GAME_STATUS.PROCESS) {
      return;
    }

    const targetCell = board[row]?.[col];
    if (!targetCell || targetCell.state !== CELL_STATE.CLOSED) {
      return;
    }

    const { nextBoard, nextStatus } = revealCell(
      board,
      row,
      col,
      DEFAULT_MINES
    );

    setBoard(nextBoard);
    setStatus(nextStatus);
    setIsRunning(nextStatus === GAME_STATUS.PROCESS);
  }

  function handleCellFlag(row, col) {
    if (status !== GAME_STATUS.PROCESS) {
      return;
    }

    const targetCell = board[row]?.[col];
    if (!targetCell || targetCell.state === CELL_STATE.OPENED) {
      return;
    }

    setBoard((prevBoard) => toggleCellFlag(prevBoard, row, col));
    setIsRunning(true);
  }

  function handleRestart() {
    setBoard(createBoard(DEFAULT_ROWS, DEFAULT_COLS, DEFAULT_MINES));
    setStatus(GAME_STATUS.PROCESS);
    setGameTime(0);
    setIsRunning(false);
  }

  const remainingFlags = DEFAULT_MINES - countFlaggedCells(board);

  return (
    <div className={styles.container}>
      <div
        className={styles.window}
        role="region"
        aria-labelledby="kushnarov-game-title"
      >
        <div className={styles.titleBar}>
          <h1 className={styles.titleText} id="kushnarov-game-title">
            Сапер
          </h1>
          <div className={styles.titleControls} aria-hidden="true">
            <span className={styles.titleBtn}>_</span>
            <span className={styles.titleBtn}>□</span>
            <span className={styles.titleBtn}>×</span>
          </div>
        </div>

        <div className={styles.body}>
          <header className={styles.header}>
            <FlagsCounter remainingFlags={remainingFlags} />
            <RestartButton status={status} onRestart={handleRestart} />
            <Timer seconds={gameTime} />
          </header>

          <GameStatus status={status} gameTime={gameTime} />

          <Board
            board={board}
            gameStatus={status}
            onCellOpen={handleCellOpen}
            onCellFlag={handleCellFlag}
          />
        </div>
      </div>
    </div>
  );
}

export default KushnarovMykhailo;
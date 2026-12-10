import { useCallback, useState } from 'react';
import Board from './components/Board';
import GameStatus from './components/GameStatus';
import RestartButton from './components/RestartButton';
import Timer from './components/Timer';
import styles from './Minesweeper.module.css';

const DEFAULT_ROWS = 10;
const DEFAULT_COLS = 10;
const DEFAULT_MINES = 15;

function createEmptyBoard(rows, cols) {
  return Array.from({ length: rows }, (_, row) =>
    Array.from({ length: cols }, (_, col) => ({
      row,
      col,
      type: 'empty',
      neighborMines: 0,
      isRevealed: false,
      isFlagged: false,
    }))
  );
}

function generateBoardWithMines(rows, cols, totalMines, initialRow, initialCol) {
  const nextBoard = createEmptyBoard(rows, cols);
  let placed = 0;

  while (placed < totalMines) {
    const r = Math.floor(Math.random() * rows);
    const c = Math.floor(Math.random() * cols);
    const isInitialArea = Math.abs(r - initialRow) <= 1 && Math.abs(c - initialCol) <= 1;

    if (nextBoard[r][c].type !== 'mine' && !isInitialArea) {
      nextBoard[r][c].type = 'mine';
      placed++;
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (nextBoard[r][c].type === 'mine') continue;

      let count = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && nextBoard[nr][nc].type === 'mine') {
            count++;
          }
        }
      }
      nextBoard[r][c].neighborMines = count;
    }
  }

  return nextBoard;
}

function revealCellsRecursive(grid, r, c, rows, cols) {
  if (r < 0 || r >= rows || c < 0 || c >= cols) return;
  const cell = grid[r][c];
  if (cell.isRevealed || cell.isFlagged || cell.type === 'mine') return;

  cell.isRevealed = true;

  if (cell.neighborMines === 0) {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr !== 0 || dc !== 0) {
          revealCellsRecursive(grid, r + dr, c + dc, rows, cols);
        }
      }
    }
  }
}

function revealAllMines(grid) {
  return grid.map((row) =>
    row.map((cell) => (cell.type === 'mine' ? { ...cell, isRevealed: true } : cell))
  );
}

function hasWonGame(grid) {
  for (const row of grid) {
    for (const cell of row) {
      if (cell.type !== 'mine' && !cell.isRevealed) {
        return false;
      }
    }
  }
  return true;
}

export default function SmolikovaDariaGame() {
  const [rows] = useState(DEFAULT_ROWS);
  const [cols] = useState(DEFAULT_COLS);
  const [totalMines] = useState(DEFAULT_MINES);
  const [board, setBoard] = useState(() => createEmptyBoard(DEFAULT_ROWS, DEFAULT_COLS));
  const [flagsPlaced, setFlagsPlaced] = useState(0);
  const [firstClick, setFirstClick] = useState(true);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const handleRestart = useCallback(() => {
    setBoard(createEmptyBoard(rows, cols));
    setFlagsPlaced(0);
    setFirstClick(true);
    setGameOver(false);
    setGameWon(false);
    setSeconds(0);
  }, [rows, cols]);

  const handleTick = useCallback(() => {
    setSeconds((prev) => (prev < 999 ? prev + 1 : 999));
  }, []);

  const handleCellClick = (r, c) => {
    if (gameOver || gameWon) return;

    let currentBoard = board.map((row) => row.map((cell) => ({ ...cell })));

    if (firstClick) {
      currentBoard = generateBoardWithMines(rows, cols, totalMines, r, c);
      setFirstClick(false);
    }

    const targetCell = currentBoard[r][c];
    if (targetCell.isRevealed || targetCell.isFlagged) return;

    if (targetCell.type === 'mine') {
      targetCell.isRevealed = true;
      setBoard(revealAllMines(currentBoard));
      setGameOver(true);
      return;
    }

    revealCellsRecursive(currentBoard, r, c, rows, cols);

    if (hasWonGame(currentBoard)) {
      setBoard(revealAllMines(currentBoard));
      setGameWon(true);
      return;
    }

    setBoard(currentBoard);
  };

  const handleCellRightClick = (r, c) => {
    if (gameOver || gameWon) return;

    const currentBoard = board.map((row) => row.map((cell) => ({ ...cell })));
    const targetCell = currentBoard[r][c];
    if (targetCell.isRevealed) return;

    if (targetCell.isFlagged) {
      targetCell.isFlagged = false;
      setFlagsPlaced((prev) => prev - 1);
      setBoard(currentBoard);
    } else if (flagsPlaced < totalMines) {
      targetCell.isFlagged = true;
      setFlagsPlaced((prev) => prev + 1);
      setBoard(currentBoard);
    }
  };

  const isTimerRunning = !firstClick && !gameOver && !gameWon;
  const remainingFlags = totalMines - flagsPlaced;

  return (
    <div className={styles.gameContainer}>
      <header className={styles.gameHeader}>
        <GameStatus remainingFlags={remainingFlags} />
        <RestartButton
          gameOver={gameOver}
          gameWon={gameWon}
          onRestart={handleRestart}
        />
        <Timer
          seconds={seconds}
          isRunning={isTimerRunning}
          onTick={handleTick}
        />
      </header>

      <Board
        board={board}
        rows={rows}
        cols={cols}
        onCellClick={handleCellClick}
        onCellRightClick={handleCellRightClick}
      />

      {(gameOver || gameWon) && (
        <p className={styles.gameStatus} aria-live="polite">
          {gameWon ? 'Вітаємо! Ви виграли!' : 'Поразка! Ви натрапили на міну.'}
        </p>
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';

import Board from './components/Board';
import Header from './components/Header';
import GameStatus from './components/GameStatus';
import { GAME_STATUS } from './constants';

import styles from './Game.module.css';
import {
  COLS,
  ROWS,
  checkWinCondition,
  createBoard,
  fillNumbers,
  generateMinePositions,
  revealCell,
} from './utils';

const MINES = 10;

function buildNewBoard() {
  const minePositions = generateMinePositions(MINES, ROWS, COLS);
  return fillNumbers(createBoard(minePositions, ROWS, COLS));
}

export default function PavlovaSofiia() {
  const [board, setBoard] = useState(() => buildNewBoard());
  const [gameStatus, setGameStatus] = useState(GAME_STATUS.PROCESS);
  const [time, setTime] = useState(0);
  const [started, setStarted] = useState(false);

  const initGame = () => {
    setStarted(false);
    setBoard(buildNewBoard());
    setTime(0);
    setGameStatus(GAME_STATUS.PROCESS);
  };

  useEffect(() => {
    if (!started) return;
    if (gameStatus !== GAME_STATUS.PROCESS) return;

    const timer = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [started, gameStatus]);

  const openCell = (row, col) => {
    if (gameStatus !== GAME_STATUS.PROCESS) return;

    if (!started) {
      setStarted(true);
    }

    const boardCopy = structuredClone(board);
    const cell = boardCopy[row][col];

    if (cell.state === 'flagged') return;

    if (cell.type === 'mine') {
      cell.state = 'opened';
      cell.exploded = true;

      boardCopy.forEach((boardRow) =>
        boardRow.forEach((boardCell) => {
          if (boardCell.type === 'mine') {
            boardCell.state = 'opened';
          }
        }),
      );

      setBoard(boardCopy);
      setGameStatus(GAME_STATUS.LOSE);
      return;
    }

    const revealedBoard = revealCell(boardCopy, row, col);

    setBoard(revealedBoard);
    if (checkWinCondition(revealedBoard)) setGameStatus(GAME_STATUS.WIN);
  };

  const toggleFlag = (row, col) => {
    if (gameStatus !== GAME_STATUS.PROCESS) return;

    const boardCopy = structuredClone(board);
    const cell = boardCopy[row][col];

    if (cell.state === 'opened') return;

    cell.state = cell.state === 'flagged' ? 'closed' : 'flagged';

    setBoard(boardCopy);
  };

  const flagsCount = board
    .flat()
    .filter((cell) => cell.state === 'flagged').length;

  return (
    <div className={styles.game}>
      <Header time={time} flags={MINES - flagsCount} onRestart={initGame} />

      <GameStatus status={gameStatus} time={time} />

      <Board board={board} onOpen={openCell} onFlag={toggleFlag} />
    </div>
  );
}

import { useEffect, useState } from 'react';

import Board from './components/Board';
import Header from './components/Header';
import GameStatus from './components/GameStatus';
import { GAME_STATUS } from './constants';

import styles from './Game.module.css';
import {
  COLS,
  checkWinCondition,
  getNeighbors,
  ROWS,
  revealCell,
} from './utils';

const MINES = 10;

function createBoard() {
  const board = [];

  for (let r = 0; r < ROWS; r++) {
    const row = [];

    for (let c = 0; c < COLS; c++) {
      row.push({
        type: 'empty',
        neighborMines: 0,
        state: 'closed',
        exploded: false,
      });
    }

    board.push(row);
  }

  let minesPlaced = 0;

  while (minesPlaced < MINES) {
    const row = Math.floor(Math.random() * ROWS);
    const col = Math.floor(Math.random() * COLS);

    if (board[row][col].type !== 'mine') {
      board[row][col].type = 'mine';
      minesPlaced++;
    }
  }

  return board;
}

function fillNumbers(board) {
  const newBoard = structuredClone(board);

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (newBoard[r][c].type === 'mine') continue;

      let count = 0;

      getNeighbors(r, c).forEach(({ row, col }) => {
        if (newBoard[row][col].type === 'mine') {
          count++;
        }
      });

      newBoard[r][c].neighborMines = count;
    }
  }

  return newBoard;
}

export default function PavlovaSofiia() {
  const [board, setBoard] = useState([]);
  const [gameStatus, setGameStatus] = useState(GAME_STATUS.PROCESS);
  const [time, setTime] = useState(0);
  const [started, setStarted] = useState(false);

  const initGame = () => {
    const generatedBoard = fillNumbers(createBoard());

    setStarted(false);
    setBoard(generatedBoard);
    setTime(0);
    setGameStatus(GAME_STATUS.PROCESS);
  };

  useEffect(() => {
    initGame();
  }, []);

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

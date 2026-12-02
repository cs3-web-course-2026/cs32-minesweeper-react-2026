import {
  CELL_CONTENT,
  CELL_STATE,
  DIRECTIONS,
  MAX_COUNTER_VALUE,
} from '../constants/game';

const LCG_MULTIPLIER = 1664525;
const LCG_INCREMENT = 1013904223;
export const SEED_MODULUS = 4294967296;


function getNextSeed(seed) {
  return (seed * LCG_MULTIPLIER + LCG_INCREMENT) % SEED_MODULUS;
}


export function isInBounds(row, col, rows, cols) {
  return row >= 0 && row < rows && col >= 0 && col < cols;
}


export function createBoard(rows, cols) {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({
      content: CELL_CONTENT.EMPTY,
      state: CELL_STATE.CLOSED,
      adjacentMines: 0,
      exploded: false,
    })),
  );
}


export function cloneBoard(board) {
  return board.map((boardRow) => boardRow.map((cell) => ({ ...cell })));
}


export function countAdjacentMines(board) {
  const rows = board.length;
  const cols = rows > 0 ? board[0].length : 0;

  return board.map((boardRow, row) =>
    boardRow.map((cell, col) => {
      if (cell.content === CELL_CONTENT.MINE) {
        return { ...cell };
      }

      let adjacentCount = 0;

      for (const [directionalRow, directionalCol] of DIRECTIONS) {
        const neighbourRow = row + directionalRow;
        const neighbourCol = col + directionalCol;

        if (
          isInBounds(neighbourRow, neighbourCol, rows, cols) &&
          board[neighbourRow][neighbourCol].content === CELL_CONTENT.MINE
        ) {
          adjacentCount += 1;
        }
      }

      return { ...cell, adjacentMines: adjacentCount };
    }),
  );
}


export function placeMines(board, mineCount, safeRow, safeCol, seed = 1) {
  const rows = board.length;
  const cols = rows > 0 ? board[0].length : 0;
  const nextBoard = cloneBoard(board);
  const candidates = [];

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      if (row !== safeRow || col !== safeCol) {
        candidates.push([row, col]);
      }
    }
  }

  let currentSeed = Math.abs(Math.floor(seed)) % SEED_MODULUS;

  for (let index = candidates.length - 1; index > 0; index -= 1) {
    currentSeed = getNextSeed(currentSeed);
    const swapIndex = Math.floor((currentSeed / SEED_MODULUS) * (index + 1));
    const temporaryCell = candidates[index];
    candidates[index] = candidates[swapIndex];
    candidates[swapIndex] = temporaryCell;
  }

  const maxMines = Math.min(mineCount, candidates.length);

  for (let index = 0; index < maxMines; index += 1) {
    const [mineRow, mineCol] = candidates[index];
    nextBoard[mineRow][mineCol].content = CELL_CONTENT.MINE;
  }

  return countAdjacentMines(nextBoard);
}


export function revealAllMines(board) {
  return board.map((boardRow) =>
    boardRow.map((cell) => {
      if (cell.content === CELL_CONTENT.MINE && cell.state !== CELL_STATE.FLAGGED) {
        return { ...cell, state: CELL_STATE.OPEN };
      }

      return { ...cell };
    }),
  );
}


export function revealCell(board, targetRow, targetCol) {
  const rows = board.length;
  const cols = rows > 0 ? board[0].length : 0;

  if (!isInBounds(targetRow, targetCol, rows, cols)) {
    return { board, hitMine: false };
  }

  const targetCell = board[targetRow][targetCol];

  if (
    targetCell.state === CELL_STATE.OPEN ||
    targetCell.state === CELL_STATE.FLAGGED
  ) {
    return { board, hitMine: false };
  }

  const nextBoard = cloneBoard(board);

  if (nextBoard[targetRow][targetCol].content === CELL_CONTENT.MINE) {
    nextBoard[targetRow][targetCol].state = CELL_STATE.OPEN;
    nextBoard[targetRow][targetCol].exploded = true;

    return { board: revealAllMines(nextBoard), hitMine: true };
  }

  const queue = [[targetRow, targetCol]];

  while (queue.length > 0) {
    const [currentRow, currentCol] = queue.shift();
    const currentCell = nextBoard[currentRow][currentCol];

    if (
      currentCell.state === CELL_STATE.OPEN ||
      currentCell.state === CELL_STATE.FLAGGED
    ) {
      continue;
    }

    currentCell.state = CELL_STATE.OPEN;

    if (currentCell.adjacentMines === 0) {
      for (const [directionalRow, directionalCol] of DIRECTIONS) {
        const neighbourRow = currentRow + directionalRow;
        const neighbourCol = currentCol + directionalCol;

        if (
          isInBounds(neighbourRow, neighbourCol, rows, cols) &&
          nextBoard[neighbourRow][neighbourCol].state === CELL_STATE.CLOSED
        ) {
          queue.push([neighbourRow, neighbourCol]);
        }
      }
    }
  }

  return { board: nextBoard, hitMine: false };
}


export function toggleFlag(board, targetRow, targetCol, mineCount) {
  const rows = board.length;
  const cols = rows > 0 ? board[0].length : 0;

  if (!isInBounds(targetRow, targetCol, rows, cols)) {
    return board;
  }

  const targetCell = board[targetRow][targetCol];

  if (targetCell.state === CELL_STATE.OPEN) {
    return board;
  }

  const currentFlags = countFlags(board);

  if (targetCell.state === CELL_STATE.CLOSED && currentFlags >= mineCount) {
    return board;
  }

  const nextState =
    targetCell.state === CELL_STATE.FLAGGED ? CELL_STATE.CLOSED : CELL_STATE.FLAGGED;

  return board.map((boardRow, row) =>
    boardRow.map((cell, col) => {
      if (row === targetRow && col === targetCol) {
        return { ...cell, state: nextState };
      }

      return cell;
    }),
  );
}


export function countFlags(board) {
  let flagCount = 0;

  for (const boardRow of board) {
    for (const cell of boardRow) {
      if (cell.state === CELL_STATE.FLAGGED) {
        flagCount += 1;
      }
    }
  }

  return flagCount;
}


export function checkWinCondition(board) {
  for (const boardRow of board) {
    for (const cell of boardRow) {
      if (cell.content === CELL_CONTENT.EMPTY && cell.state !== CELL_STATE.OPEN) {
        return false;
      }
    }
  }

  return true;
}


export function formatCounter(value) {
  const clampedValue = Math.max(0, Math.min(MAX_COUNTER_VALUE, value));

  return String(clampedValue).padStart(3, '0');
}
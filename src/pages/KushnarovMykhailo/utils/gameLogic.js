export const DEFAULT_ROWS = 9;
export const DEFAULT_COLS = 9;
export const DEFAULT_MINES = 10;
export const MAX_DISPLAY_VALUE = 999;
export const MAX_NEGATIVE_DISPLAY_ABS = 99;

export const CELL_TYPE = Object.freeze({
  EMPTY: 'empty',
  MINE: 'mine',
});

export const CELL_STATE = Object.freeze({
  CLOSED: 'closed',
  OPENED: 'opened',
  FLAGGED: 'flagged',
});

export const GAME_STATUS = Object.freeze({
  PROCESS: 'process',
  WIN: 'win',
  LOSE: 'lose',
});

const NEIGHBOUR_OFFSETS = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
];

function isInsideBoard(row, col, rows, cols) {
  return row >= 0 && row < rows && col >= 0 && col < cols;
}

function cloneBoard(board) {
  return board.map((row) => row.map((cell) => ({ ...cell })));
}

export function createBoard(rows, cols, minesCount) {
  const newBoard = Array.from({ length: rows }, (_, row) =>
    Array.from({ length: cols }, (__, col) => ({
      row,
      col,
      type: CELL_TYPE.EMPTY,
      neighborMines: 0,
      state: CELL_STATE.CLOSED,
      exploded: false,
    }))
  );

  const totalCells = rows * cols;
  const targetMines = Math.max(0, Math.min(minesCount, totalCells));
  let placedMines = 0;

  while (placedMines < targetMines) {
    const randomRow = Math.floor(Math.random() * rows);
    const randomCol = Math.floor(Math.random() * cols);

    if (newBoard[randomRow][randomCol].type !== CELL_TYPE.MINE) {
      newBoard[randomRow][randomCol].type = CELL_TYPE.MINE;
      placedMines += 1;
    }
  }

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      if (newBoard[row][col].type === CELL_TYPE.MINE) {
        continue;
      }

      let minesAround = 0;

      for (const [dRow, dCol] of NEIGHBOUR_OFFSETS) {
        const nextRow = row + dRow;
        const nextCol = col + dCol;

        if (
          isInsideBoard(nextRow, nextCol, rows, cols) &&
          newBoard[nextRow][nextCol].type === CELL_TYPE.MINE
        ) {
          minesAround += 1;
        }
      }

      newBoard[row][col].neighborMines = minesAround;
    }
  }

  return newBoard;
}

function floodFill(board, row, col) {
  const rows = board.length;
  const cols = rows > 0 ? board[0].length : 0;

  if (!isInsideBoard(row, col, rows, cols)) {
    return;
  }

  const cell = board[row][col];

  if (
    cell.state !== CELL_STATE.CLOSED ||
    cell.type === CELL_TYPE.MINE
  ) {
    return;
  }

  cell.state = CELL_STATE.OPENED;

  if (cell.neighborMines === 0) {
    for (const [dRow, dCol] of NEIGHBOUR_OFFSETS) {
      floodFill(board, row + dRow, col + dCol);
    }
  }
}

function hasWon(board, minesCount) {
  const rows = board.length;
  const cols = rows > 0 ? board[0].length : 0;
  const safeCellsTotal = rows * cols - minesCount;
  let openedSafeCells = 0;

  for (const row of board) {
    for (const cell of row) {
      if (
        cell.type === CELL_TYPE.EMPTY &&
        cell.state === CELL_STATE.OPENED
      ) {
        openedSafeCells += 1;
      }
    }
  }

  return openedSafeCells === safeCellsTotal;
}

export function revealCell(board, row, col, minesCount) {
  const rows = board.length;
  const cols = rows > 0 ? board[0].length : 0;

  if (!isInsideBoard(row, col, rows, cols)) {
    return { nextBoard: board, nextStatus: GAME_STATUS.PROCESS };
  }

  const currentCell = board[row][col];

  if (currentCell.state !== CELL_STATE.CLOSED) {
    return { nextBoard: board, nextStatus: GAME_STATUS.PROCESS };
  }

  const nextBoard = cloneBoard(board);
  const targetCell = nextBoard[row][col];

  if (targetCell.type === CELL_TYPE.MINE) {
    targetCell.state = CELL_STATE.OPENED;
    targetCell.exploded = true;

    for (const boardRow of nextBoard) {
      for (const cell of boardRow) {
        if (
          cell.type === CELL_TYPE.MINE &&
          cell.state === CELL_STATE.CLOSED
        ) {
          cell.state = CELL_STATE.OPENED;
        }
      }
    }

    return { nextBoard, nextStatus: GAME_STATUS.LOSE };
  }

  floodFill(nextBoard, row, col);

  if (hasWon(nextBoard, minesCount)) {
    for (const boardRow of nextBoard) {
      for (const cell of boardRow) {
        if (
          cell.type === CELL_TYPE.MINE &&
          cell.state === CELL_STATE.CLOSED
        ) {
          cell.state = CELL_STATE.FLAGGED;
        }
      }
    }

    return { nextBoard, nextStatus: GAME_STATUS.WIN };
  }

  return { nextBoard, nextStatus: GAME_STATUS.PROCESS };
}

export function toggleCellFlag(board, row, col) {
  const rows = board.length;
  const cols = rows > 0 ? board[0].length : 0;

  if (!isInsideBoard(row, col, rows, cols)) {
    return board;
  }

  if (board[row][col].state === CELL_STATE.OPENED) {
    return board;
  }

  const nextBoard = cloneBoard(board);
  const targetCell = nextBoard[row][col];

  targetCell.state =
    targetCell.state === CELL_STATE.CLOSED
      ? CELL_STATE.FLAGGED
      : CELL_STATE.CLOSED;

  return nextBoard;
}

export function countFlaggedCells(board) {
  let flags = 0;

  for (const row of board) {
    for (const cell of row) {
      if (cell.state === CELL_STATE.FLAGGED) {
        flags += 1;
      }
    }
  }

  return flags;
}

export function formatCounterValue(value) {
  if (value < 0) {
    const absText = String(
      Math.min(Math.abs(value), MAX_NEGATIVE_DISPLAY_ABS)
    ).padStart(2, '0');
    return `-${absText}`;
  }

  return String(Math.min(value, MAX_DISPLAY_VALUE)).padStart(3, '0');
}
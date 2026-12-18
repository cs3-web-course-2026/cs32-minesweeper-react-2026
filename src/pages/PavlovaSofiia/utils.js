import { CELL_STATE, CELL_TYPE } from './constants';

export const ROWS = 8;
export const COLS = 8;

export function getNeighbors(row, col) {
  const neighbors = [];

  for (let rowOffset = -1; rowOffset <= 1; rowOffset++) {
    for (let colOffset = -1; colOffset <= 1; colOffset++) {
      if (rowOffset === 0 && colOffset === 0) continue;

      const neighborRow = row + rowOffset;
      const neighborCol = col + colOffset;

      if (
        neighborRow >= 0 &&
        neighborRow < ROWS &&
        neighborCol >= 0 &&
        neighborCol < COLS
      ) {
        neighbors.push({ row: neighborRow, col: neighborCol });
      }
    }
  }

  return neighbors;
}

export function generateMinePositions(
  minesCount,
  rows = ROWS,
  cols = COLS,
  randomFn = Math.random,
) {
  const totalCells = rows * cols;
  const safeMinesCount = Math.min(Math.max(0, minesCount), totalCells);
  const positions = [];
  const used = new Set();

  while (positions.length < safeMinesCount) {
    const row = Math.floor(randomFn() * rows);
    const col = Math.floor(randomFn() * cols);
    const key = `${row}:${col}`;

    if (!used.has(key)) {
      used.add(key);
      positions.push({ row, col });
    }
  }

  return positions;
}

export function createBoard(minePositions = [], rows = ROWS, cols = COLS) {
  const board = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({
      type: CELL_TYPE.EMPTY,
      neighborMines: 0,
      state: CELL_STATE.CLOSED,
      exploded: false,
    })),
  );

  for (const { row, col } of minePositions) {
    if (
      row >= 0 &&
      row < rows &&
      col >= 0 &&
      col < cols &&
      board[row][col].type !== CELL_TYPE.MINE
    ) {
      board[row][col].type = CELL_TYPE.MINE;
    }
  }

  return board;
}

export function fillNumbers(board) {
  const rowsCount = board.length;
  const colsCount = board[0]?.length ?? 0;

  return board.map((boardRow, rowIndex) =>
    boardRow.map((cell, colIndex) => {
      if (cell.type === CELL_TYPE.MINE) {
        return { ...cell };
      }

      let adjacentMinesCount = 0;

      getNeighbors(rowIndex, colIndex).forEach(({ row, col }) => {
        if (
          row >= 0 &&
          row < rowsCount &&
          col >= 0 &&
          col < colsCount &&
          board[row][col].type === CELL_TYPE.MINE
        ) {
          adjacentMinesCount++;
        }
      });

      return {
        ...cell,
        neighborMines: adjacentMinesCount,
      };
    }),
  );
}

export function revealCell(board, row, col) {
  const nextBoard = structuredClone(board);
  const pendingCells = [{ row, col }];

  while (pendingCells.length > 0) {
    const current = pendingCells.pop();
    const cell = nextBoard[current.row][current.col];

    if (cell.state !== CELL_STATE.CLOSED) continue;

    cell.state = CELL_STATE.OPENED;

    if (cell.neighborMines === 0) {
      pendingCells.push(...getNeighbors(current.row, current.col));
    }
  }

  return nextBoard;
}

export function checkWinCondition(board) {
  return board.every((row) =>
    row.every(
      (cell) =>
        cell.type === CELL_TYPE.MINE || cell.state === CELL_STATE.OPENED,
    ),
  );
}

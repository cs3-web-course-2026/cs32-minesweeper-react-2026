export const ROWS = 8;
export const COLS = 8;

export function getNeighbors(row, col) {
  const neighbors = [];

  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;

      const nr = row + dr;
      const nc = col + dc;

      if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS) {
        neighbors.push({ row: nr, col: nc });
      }
    }
  }

  return neighbors;
}

export function revealCell(board, row, col) {
  const nextBoard = structuredClone(board);
  const pendingCells = [{ row, col }];

  while (pendingCells.length > 0) {
    const current = pendingCells.pop();
    const cell = nextBoard[current.row][current.col];

    if (cell.state !== 'closed') continue;

    cell.state = 'opened';

    if (cell.neighborMines === 0) {
      pendingCells.push(...getNeighbors(current.row, current.col));
    }
  }

  return nextBoard;
}

export function checkWinCondition(board) {
  return board.every((row) =>
    row.every((cell) => cell.type === 'mine' || cell.state === 'opened'),
  );
}

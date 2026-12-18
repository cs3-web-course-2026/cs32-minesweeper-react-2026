import { CELL_STATE, CELL_TYPE } from '../constants';

import styles from './Cell.module.css';

export default function Cell({ cell, row, col, onOpen, onFlag }) {
  const handleContextMenu = (event) => {
    event.preventDefault();
    onFlag(row, col);
  };

  let content = '';

  if (cell.state === CELL_STATE.FLAGGED) {
    content = '🚩';
  }

  if (cell.state === CELL_STATE.OPENED && cell.type === CELL_TYPE.MINE) {
    content = cell.exploded ? '💥' : '💣';
  }

  if (
    cell.state === CELL_STATE.OPENED &&
    cell.type !== CELL_TYPE.MINE &&
    cell.neighborMines > 0
  ) {
    content = cell.neighborMines;
  }

  const getAriaLabel = () => {
    const parts = [`Row ${row + 1}`, `Column ${col + 1}`, cell.state];

    if (cell.state === CELL_STATE.OPENED) {
      if (cell.type === CELL_TYPE.MINE) {
        parts.push(cell.exploded ? 'exploded mine' : 'mine');
      } else if (cell.neighborMines > 0) {
        parts.push(
          `${cell.neighborMines} adjacent ${
            cell.neighborMines === 1 ? 'mine' : 'mines'
          }`,
        );
      }
    }

    return parts.join(', ');
  };

  return (
    <button
      type="button"
      className={`
        ${styles.cell}
        ${cell.state === CELL_STATE.OPENED ? styles.opened : ''}
        ${cell.exploded ? styles.exploded : ''}
      `}
      aria-label={getAriaLabel()}
      onClick={() => onOpen(row, col)}
      onContextMenu={handleContextMenu}
    >
      {content}
    </button>
  );
}

import styles from './Cell.module.css';

export default function Cell({ cell, row, col, onOpen, onFlag }) {
  const handleContextMenu = (e) => {
    e.preventDefault();
    onFlag(row, col);
  };

  let content = '';

  if (cell.state === 'flagged') {
    content = '🚩';
  }

  if (cell.state === 'opened' && cell.type === 'mine') {
    content = cell.exploded ? '💥' : '💣';
  }

  if (
    cell.state === 'opened' &&
    cell.type !== 'mine' &&
    cell.neighborMines > 0
  ) {
    content = cell.neighborMines;
  }

  const getAriaLabel = () => {
    const parts = [`Row ${row + 1}`, `Column ${col + 1}`, cell.state];

    if (cell.state === 'opened') {
      if (cell.type === 'mine') {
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
        ${cell.state === 'opened' ? styles.opened : ''}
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

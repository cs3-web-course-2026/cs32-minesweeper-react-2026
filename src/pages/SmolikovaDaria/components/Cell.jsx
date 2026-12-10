import styles from '../Minesweeper.module.css';

export default function Cell({ cell, onCellClick, onCellRightClick }) {
  const { row, col, type, neighborMines, isRevealed, isFlagged } = cell;

  let content = '';
  const classNames = [styles.cell];

  if (isRevealed) {
    classNames.push(styles.revealed);
    if (type === 'mine') {
      content = '💣';
      classNames.push(styles.mineExploded);
    } else if (neighborMines > 0) {
      content = neighborMines;
      classNames.push(styles[`num${neighborMines}`]);
    }
  } else if (isFlagged) {
    content = '🚩';
  }

  return (
    <div
      className={classNames.join(' ')}
      onClick={() => onCellClick(row, col)}
      onContextMenu={(e) => {
        e.preventDefault();
        onCellRightClick(row, col);
      }}
    >
      {content}
    </div>
  );
}

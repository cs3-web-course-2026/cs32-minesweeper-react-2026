import { CELL_CONTENT, CELL_STATE, GAME_STATUS } from '../constants/game';

import styles from './CellButton.module.css';


const NUMBER_CLASSES = {
  1: styles.num1,
  2: styles.num2,
  3: styles.num3,
  4: styles.num4,
  5: styles.num5,
  6: styles.num6,
  7: styles.num7,
  8: styles.num8,
};


function getCellAriaLabel(cell, row, col, gameStatus) {
  const position = `Рядок ${row + 1}, колонка ${col + 1}`;

  if (cell.state === CELL_STATE.FLAGGED) {
    if (gameStatus === GAME_STATUS.LOST && cell.content !== CELL_CONTENT.MINE) {
      return `${position}, хибний прапорець`;
    }

    return `${position}, прапорець`;
  }

  if (cell.state === CELL_STATE.CLOSED) {
    return `${position}, закрита клітинка`;
  }

  if (cell.content === CELL_CONTENT.MINE) {
    return cell.exploded
      ? `${position}, міна, що вибухнула`
      : `${position}, відкрита міна`;
  }

  if (cell.adjacentMines > 0) {
    return `${position}, відкрита клітинка, мін навколо: ${cell.adjacentMines}`;
  }

  return `${position}, відкрита порожня клітинка`;
}


function CellButton({ cell, row, col, gameStatus, onReveal, onFlag }) {
  const isOpen = cell.state === CELL_STATE.OPEN;
  const isFlagged = cell.state === CELL_STATE.FLAGGED;
  const isMine = cell.content === CELL_CONTENT.MINE;
  const isFalseFlag =
    gameStatus === GAME_STATUS.LOST && isFlagged && !isMine;

  const className = [
    styles.cell,
    isOpen ? styles.open : '',
    isOpen && isMine ? styles.mine : '',
    cell.exploded ? styles.exploded : '',
    isOpen && !isMine && cell.adjacentMines > 0
      ? NUMBER_CLASSES[cell.adjacentMines]
      : '',
    isFlagged && !isFalseFlag ? styles.flag : '',
    isFalseFlag ? styles.falseFlag : '',
  ]
    .filter(Boolean)
    .join(' ');

  const handleClick = () => {
    onReveal(row, col);
  };

  const handleContextMenu = (event) => {
    event.preventDefault();
    onFlag(row, col);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'f' || event.key === 'F') {
      event.preventDefault();
      onFlag(row, col);
    }
  };

  const visibleContent =
    isOpen && !isMine && cell.adjacentMines > 0 ? String(cell.adjacentMines) : '';

  return (
    <button
      type="button"
      className={className}
      aria-label={getCellAriaLabel(cell, row, col, gameStatus)}
      onClick={handleClick}
      onContextMenu={handleContextMenu}
      onKeyDown={handleKeyDown}
    >
      {visibleContent}
    </button>
  );
}

export default CellButton;
import { CELL_STATE, CELL_TYPE, GAME_STATUS } from '../utils/gameLogic';
import styles from './Cell.module.css';

export function Cell({ cell, gameStatus, onOpen, onToggleFlag }) {
  const { row, col, type, state, neighborMines, exploded } = cell;
  const positionLabel = `Рядок ${row + 1}, стовпець ${col + 1}`;
  const isLost = gameStatus === GAME_STATUS.LOSE;

  const classNames = [styles.cell];
  let content = '';
  let ariaLabel = `${positionLabel}: закрита клітинка`;

  if (state === CELL_STATE.FLAGGED) {
    if (isLost && type !== CELL_TYPE.MINE) {
      classNames.push(styles.wrongFlag);
      content = '✕';
      ariaLabel = `${positionLabel}: помилковий прапорець`;
    } else {
      classNames.push(styles.flagged);
      content = '🚩';
      ariaLabel = `${positionLabel}: прапорець`;
    }
  } else if (state === CELL_STATE.OPENED) {
    if (type === CELL_TYPE.MINE) {
      if (isLost && exploded) {
        classNames.push(styles.exploded);
        content = '💥';
        ariaLabel = `${positionLabel}: підірвана міна`;
      } else {
        classNames.push(styles.mine);
        content = '💣';
        ariaLabel = `${positionLabel}: міна`;
      }
    } else {
      classNames.push(styles.open);

      if (neighborMines > 0) {
        classNames.push(styles[`n${neighborMines}`]);
        content = String(neighborMines);
        ariaLabel = `${positionLabel}: мін навколо ${neighborMines}`;
      } else {
        ariaLabel = `${positionLabel}: порожня клітинка`;
      }
    }
  }

  function handleContextMenu(event) {
    event.preventDefault();
    onToggleFlag(row, col);
  }

  return (
    <button
      type="button"
      className={classNames.join(' ')}
      onClick={() => onOpen(row, col)}
      onContextMenu={handleContextMenu}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
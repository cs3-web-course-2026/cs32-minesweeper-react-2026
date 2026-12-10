import Cell from './Cell';
import styles from '../Minesweeper.module.css';

export default function Board({ board, rows, cols, onCellClick, onCellRightClick }) {
  return (
    <section
      className={styles.gameBoard}
      aria-label="Ігрове поле"
      style={{
        '--board-rows': rows,
        '--board-cols': cols,
      }}
    >
      {board.map((boardRow) =>
        boardRow.map((cell) => (
          <Cell
            key={`${cell.row}-${cell.col}`}
            cell={cell}
            onCellClick={onCellClick}
            onCellRightClick={onCellRightClick}
          />
        ))
      )}
    </section>
  );
}

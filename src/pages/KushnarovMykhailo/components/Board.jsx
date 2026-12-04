import { Cell } from './Cell';
import styles from './Board.module.css';

export function Board({ board, gameStatus, onCellOpen, onCellFlag }) {
  const rows = board.length;
  const cols = rows > 0 ? board[0].length : 0;

  return (
    <section
      className={styles.board}
      style={{ '--rows': rows, '--cols': cols }}
      aria-label="Ігрове поле Сапер"
    >
      {board.map((boardRow) =>
        boardRow.map((cell) => (
          <Cell
            key={`${cell.row}-${cell.col}`}
            cell={cell}
            gameStatus={gameStatus}
            onOpen={onCellOpen}
            onToggleFlag={onCellFlag}
          />
        ))
      )}
    </section>
  );
}
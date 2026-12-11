import { useReducer, useCallback } from 'react';

import {
  CELL_STATE,
  DEFAULT_CONFIG,
  GAME_ACTIONS,
  GAME_STATUS,
} from '../constants/game';
import {
  SEED_MODULUS,
  checkWinCondition,
  countFlags,
  createBoard,
  placeMines,
  revealCell,
  toggleFlag,
} from '../utils/board';


function createInitialState(config = DEFAULT_CONFIG) {
  return {
    board: createBoard(config.rows, config.cols),
    gameStatus: GAME_STATUS.IDLE,
    config,
  };
}


function gameReducer(state, action) {
  switch (action.type) {
    case GAME_ACTIONS.RESTART:
      return createInitialState(state.config);

    case GAME_ACTIONS.REVEAL_CELL: {
      if (
        state.gameStatus === GAME_STATUS.WON ||
        state.gameStatus === GAME_STATUS.LOST
      ) {
        return state;
      }

      const { row, col, seed } = action.payload;
      const targetCell = state.board[row]?.[col];

      if (
        !targetCell ||
        targetCell.state === CELL_STATE.OPEN ||
        targetCell.state === CELL_STATE.FLAGGED
      ) {
        return state;
      }

      const preparedBoard =
        state.gameStatus === GAME_STATUS.IDLE
          ? placeMines(state.board, state.config.mineCount, row, col, seed)
          : state.board;

      const { board: nextBoard, hitMine } = revealCell(preparedBoard, row, col);

      if (hitMine) {
        return {
          ...state,
          board: nextBoard,
          gameStatus: GAME_STATUS.LOST,
        };
      }

      const hasWon = checkWinCondition(nextBoard);

      return {
        ...state,
        board: nextBoard,
        gameStatus: hasWon ? GAME_STATUS.WON : GAME_STATUS.PLAYING,
      };
    }

    case GAME_ACTIONS.TOGGLE_FLAG: {
      if (
        state.gameStatus === GAME_STATUS.WON ||
        state.gameStatus === GAME_STATUS.LOST
      ) {
        return state;
      }

      const { row, col } = action.payload;
      const nextBoard = toggleFlag(state.board, row, col, state.config.mineCount);

      return {
        ...state,
        board: nextBoard,
      };
    }

    default:
      return state;
  }
}


export function useGameState() {
  const [state, dispatch] = useReducer(gameReducer, undefined, createInitialState);

  const handleRevealCell = useCallback((row, col) => {
    const seed = Math.floor(Math.random() * SEED_MODULUS);

    dispatch({
      type: GAME_ACTIONS.REVEAL_CELL,
      payload: { row, col, seed },
    });
  }, []);

  const handleToggleFlag = useCallback((row, col) => {
    dispatch({ type: GAME_ACTIONS.TOGGLE_FLAG, payload: { row, col } });
  }, []);

  const handleRestart = useCallback(() => {
    dispatch({ type: GAME_ACTIONS.RESTART });
  }, []);

  const flagsPlaced = countFlags(state.board);
  const minesRemaining = state.config.mineCount - flagsPlaced;

  return {
    board: state.board,
    gameStatus: state.gameStatus,
    config: state.config,
    minesRemaining,
    handleRevealCell,
    handleToggleFlag,
    handleRestart,
  };
}
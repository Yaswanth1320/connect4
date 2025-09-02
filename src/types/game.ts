export type Player = 1 | 2;
export type Cell = Player | null;
export type Board = Cell[][];

export interface GameState {
  board: Board;
  currentPlayer: Player;
  winner: Player | null;
  winningPieces: [number, number][];
  isDraw: boolean;
  gameOver: boolean;
}

export const ROWS = 6;
export const COLS = 7;

export const PLAYER_COLORS = {
  1: 'bg-red-500',
  2: 'bg-yellow-500',
} as const;

export const PLAYER_NAMES = {
  1: 'Black',
  2: 'White',
} as const;

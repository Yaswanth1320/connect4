import { Board, Player, ROWS, COLS } from '@/types/game';

export function createEmptyBoard(): Board {
  return Array(ROWS).fill(null).map(() => Array(COLS).fill(null));
}

export function isValidMove(board: Board, col: number): boolean {
  return col >= 0 && col < COLS && board[0][col] === null;
}

export function makeMove(board: Board, col: number, player: Player): Board {
  const newBoard = board.map(row => [...row]);
  
  for (let row = ROWS - 1; row >= 0; row--) {
    if (newBoard[row][col] === null) {
      newBoard[row][col] = player;
      break;
    }
  }
  
  return newBoard;
}

export function checkWinner(board: Board): { winner: Player | null; winningPieces: [number, number][] } {
  // Check horizontal
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS - 3; col++) {
      const player = board[row][col];
      if (player && 
          board[row][col + 1] === player &&
          board[row][col + 2] === player &&
          board[row][col + 3] === player) {
        return {
          winner: player,
          winningPieces: [
            [row, col],
            [row, col + 1],
            [row, col + 2],
            [row, col + 3]
          ]
        };
      }
    }
  }

  // Check vertical
  for (let row = 0; row < ROWS - 3; row++) {
    for (let col = 0; col < COLS; col++) {
      const player = board[row][col];
      if (player && 
          board[row + 1][col] === player &&
          board[row + 2][col] === player &&
          board[row + 3][col] === player) {
        return {
          winner: player,
          winningPieces: [
            [row, col],
            [row + 1, col],
            [row + 2, col],
            [row + 3, col]
          ]
        };
      }
    }
  }

  // Check diagonal (top-left to bottom-right)
  for (let row = 0; row < ROWS - 3; row++) {
    for (let col = 0; col < COLS - 3; col++) {
      const player = board[row][col];
      if (player && 
          board[row + 1][col + 1] === player &&
          board[row + 2][col + 2] === player &&
          board[row + 3][col + 3] === player) {
        return {
          winner: player,
          winningPieces: [
            [row, col],
            [row + 1, col + 1],
            [row + 2, col + 2],
            [row + 3, col + 3]
          ]
        };
      }
    }
  }

  // Check diagonal (top-right to bottom-left)
  for (let row = 0; row < ROWS - 3; row++) {
    for (let col = 3; col < COLS; col++) {
      const player = board[row][col];
      if (player && 
          board[row + 1][col - 1] === player &&
          board[row + 2][col - 2] === player &&
          board[row + 3][col - 3] === player) {
        return {
          winner: player,
          winningPieces: [
            [row, col],
            [row + 1, col - 1],
            [row + 2, col - 2],
            [row + 3, col - 3]
          ]
        };
      }
    }
  }

  return { winner: null, winningPieces: [] };
}

export function isBoardFull(board: Board): boolean {
  return board[0].every(cell => cell !== null);
}

export function getNextPlayer(currentPlayer: Player): Player {
  return currentPlayer === 1 ? 2 : 1;
}

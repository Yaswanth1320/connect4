import { Board, Player, ROWS } from '@/types/game';
import { isValidMove } from '@/utils/gameLogic';
import Cell from './Cell';
import { useState } from 'react';

interface GameBoardProps {
  board: Board;
  onCellClick: (col: number) => void;
  gameOver: boolean;
  winningPieces: [number, number][];
  currentPlayer: Player;
}

export default function GameBoard({ board, onCellClick, gameOver, winningPieces, currentPlayer }: GameBoardProps) {
  const [hoveredColumn, setHoveredColumn] = useState<number | null>(null);
  
  const isWinningPiece = (row: number, col: number) => {
    return winningPieces.some(([winRow, winCol]) => winRow === row && winCol === col);
  };

  const getDropRow = (col: number) => {
    for (let row = ROWS - 1; row >= 0; row--) {
      if (board[row][col] === null) {
        return row;
      }
    }
    return -1;
  };

  const isPreviewPiece = (row: number, col: number) => {
    return hoveredColumn === col && 
           !gameOver && 
           isValidMove(board, col) && 
           getDropRow(col) === row;
  };

  return (
    <div className="bg-gray-900 p-3 rounded-lg border border-gray-800 max-w-md mx-auto">
      {/* Keyboard number indicators */}
      <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-2">
        {Array.from({ length: 7 }).map((_, colIndex) => (
          <div
            key={`num-${colIndex}`}
            className="text-center text-xs font-bold text-gray-400"
            style={{ fontFamily: 'Orbitron, monospace' }}
          >
            {colIndex + 1}
          </div>
        ))}
      </div>
      
      {/* Column hover indicators */}
      <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-1">
        {Array.from({ length: 7 }).map((_, colIndex) => (
          <div
            key={`col-${colIndex}`}
            className={`
              h-1 rounded-full transition-all duration-200
              ${
                hoveredColumn === colIndex && !gameOver && isValidMove(board, colIndex)
                  ? 'bg-gray-400'
                  : 'bg-transparent'
              }
            `}
          />
        ))}
      </div>
      
      <div 
        className="grid grid-cols-7 gap-1 sm:gap-2"
        onMouseLeave={() => setHoveredColumn(null)}
      >
        {board.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <div
              key={`${rowIndex}-${colIndex}`}
              onMouseEnter={() => !gameOver && setHoveredColumn(colIndex)}
            >
              <Cell
                value={cell}
                onClick={() => !gameOver && onCellClick(colIndex)}
                isDroppable={!gameOver && isValidMove(board, colIndex)}
                isWinningPiece={isWinningPiece(rowIndex, colIndex)}
                isPreview={isPreviewPiece(rowIndex, colIndex)}
                previewPlayer={currentPlayer}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

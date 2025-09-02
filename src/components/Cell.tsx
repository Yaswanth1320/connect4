import { Cell as CellType, Player } from '@/types/game';
import { useEffect, useState } from 'react';

interface CellProps {
  value: CellType;
  onClick: () => void;
  isDroppable: boolean;
  isWinningPiece?: boolean;
  isPreview?: boolean;
  previewPlayer?: Player;
}

export default function Cell({ value, onClick, isDroppable, isWinningPiece, isPreview, previewPlayer }: CellProps) {
  const [isNewPiece, setIsNewPiece] = useState(false);

  useEffect(() => {
    if (value) {
      setIsNewPiece(true);
      const timer = setTimeout(() => setIsNewPiece(false), 400);
      return () => clearTimeout(timer);
    }
  }, [value]);

  return (
    <div 
      className={`
        w-10 h-10 sm:w-12 sm:h-12 border-2 border-gray-300 
        rounded-full flex items-center justify-center cursor-pointer 
        transition-all duration-200 bg-white
        ${
          isDroppable 
            ? 'hover:border-gray-600 hover:shadow-md' 
            : ''
        }
      `}
      onClick={onClick}
    >
      {/* Actual game piece */}
      {value && (
        <div 
          className={`
            w-8 h-8 sm:w-10 sm:h-10 rounded-full transition-all duration-200
            ${
              isWinningPiece 
                ? 'ring-2 ring-gray-400' 
                : ''
            }
            ${
              value === 1 
                ? 'bg-black' 
                : 'bg-white border-2 border-gray-800'
            }
            ${isNewPiece ? 'drop-animation' : ''}
          `}
        />
      )}
      
      {/* Preview piece */}
      {!value && isPreview && previewPlayer && (
        <div 
          className={`
            w-8 h-8 sm:w-10 sm:h-10 rounded-full transition-all duration-200
            opacity-40 border-2 border-dashed
            ${
              previewPlayer === 1 
                ? 'bg-gray-800 border-gray-600' 
                : 'bg-gray-100 border-gray-500'
            }
          `}
        />
      )}
    </div>
  );
}

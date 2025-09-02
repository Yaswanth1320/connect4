import { Player, PLAYER_NAMES } from '@/types/game';

interface GameStatusProps {
  currentPlayer: Player;
  winner: Player | null;
  isDraw: boolean;
  onReset: () => void;
}

export default function GameStatus({ currentPlayer, winner, isDraw, onReset }: GameStatusProps) {
  const getStatusMessage = () => {
    if (winner) {
      return (
        <div className="flex items-center justify-center gap-3 fade-in">
          <div className={`
            w-6 h-6 rounded-full 
            ${winner === 1 ? 'bg-black' : 'bg-white border-2 border-gray-800'}
          `} />
          <span className="text-2xl sm:text-3xl font-bold text-gray-900">
            {PLAYER_NAMES[winner]} Wins!
          </span>
        </div>
      );
    }
    
    if (isDraw) {
      return (
        <div className="fade-in">
          <span className="text-2xl sm:text-3xl font-bold text-gray-700">
            It&apos;s a Draw!
          </span>
        </div>
      );
    }
    
    return (
      <div className="flex items-center justify-center gap-3">
        <div className={`
          w-5 h-5 sm:w-6 sm:h-6 rounded-full 
          ${currentPlayer === 1 ? 'bg-black' : 'bg-white border-2 border-gray-800'}
        `} />
        <span className="text-xl sm:text-2xl font-semibold text-gray-800">
          {PLAYER_NAMES[currentPlayer]}&apos;s Turn
        </span>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center gap-4 mb-6">
      <div className="text-center">
        {getStatusMessage()}
      </div>
      
      {(winner || isDraw) && (
        <button
          onClick={onReset}
          className="
            px-6 py-3 bg-black text-white font-semibold rounded-lg
            hover:bg-gray-800 transition-all duration-200 
            focus:outline-none focus:ring-2 focus:ring-gray-400
          "
        >
          Play Again
        </button>
      )}
    </div>
  );
}

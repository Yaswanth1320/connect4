import { Player, PLAYER_NAMES } from '@/types/game';

interface ScoreBoardProps {
  blackWins: number;
  whiteWins: number;
  totalGames: number;
}

export default function ScoreBoard({ blackWins, whiteWins, totalGames }: ScoreBoardProps) {
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-3 text-center" style={{ fontFamily: 'Orbitron, monospace' }}>SCOREBOARD</h3>
      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="flex flex-col items-center">
          <div className="w-4 h-4 bg-black rounded-full mb-1" />
          <span className="text-sm font-medium text-gray-700">Black</span>
          <span className="text-xl font-bold text-gray-900">{blackWins}</span>
        </div>
        
        <div className="flex flex-col items-center border-x border-gray-200 px-2">
          <span className="text-sm font-medium text-gray-700 mb-1">Games</span>
          <span className="text-lg font-semibold text-gray-800">{totalGames}</span>
        </div>
        
        <div className="flex flex-col items-center">
          <div className="w-4 h-4 bg-white border-2 border-gray-800 rounded-full mb-1" />
          <span className="text-sm font-medium text-gray-700">White</span>
          <span className="text-xl font-bold text-gray-900">{whiteWins}</span>
        </div>
      </div>
    </div>
  );
}

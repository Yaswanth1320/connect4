'use client';

import { useState, useCallback, useEffect } from 'react';
import { GameState, PLAYER_NAMES } from '@/types/game';
import { 
  createEmptyBoard, 
  isValidMove, 
  makeMove, 
  checkWinner, 
  isBoardFull, 
  getNextPlayer 
} from '@/utils/gameLogic';
import GameBoard from './GameBoard';
import GameStatus from './GameStatus';
import ScoreBoard from './ScoreBoard';
import Credits from './Credits';
import { soundManager } from '@/utils/sounds';

export default function Connect4Game() {
  const [gameState, setGameState] = useState<GameState>(() => ({
    board: createEmptyBoard(),
    currentPlayer: 1,
    winner: null,
    winningPieces: [],
    isDraw: false,
    gameOver: false,
  }));
  
  // Score tracking
  const [blackWins, setBlackWins] = useState(0);
  const [whiteWins, setWhiteWins] = useState(0);
  const [totalGames, setTotalGames] = useState(0);
  const [moveCount, setMoveCount] = useState(0);
  const [showKeyboardHints, setShowKeyboardHints] = useState(false);

  // Load scores from localStorage on mount
  useEffect(() => {
    const savedBlackWins = localStorage.getItem('connect4-black-wins');
    const savedWhiteWins = localStorage.getItem('connect4-white-wins');
    const savedTotalGames = localStorage.getItem('connect4-total-games');
    
    if (savedBlackWins) setBlackWins(parseInt(savedBlackWins));
    if (savedWhiteWins) setWhiteWins(parseInt(savedWhiteWins));
    if (savedTotalGames) setTotalGames(parseInt(savedTotalGames));
  }, []);

  // Save scores to localStorage
  const saveScores = useCallback((newBlackWins: number, newWhiteWins: number, newTotalGames: number) => {
    localStorage.setItem('connect4-black-wins', newBlackWins.toString());
    localStorage.setItem('connect4-white-wins', newWhiteWins.toString());
    localStorage.setItem('connect4-total-games', newTotalGames.toString());
  }, []);

  const handleCellClick = useCallback((col: number) => {
    if (gameState.gameOver) {
      return;
    }
    
    if (!isValidMove(gameState.board, col)) {
      soundManager.playInvalidMove();
      return;
    }

    // Play move sound
    soundManager.playMove();

    const newBoard = makeMove(gameState.board, col, gameState.currentPlayer);
    const { winner, winningPieces } = checkWinner(newBoard);
    const isDraw = !winner && isBoardFull(newBoard);
    const gameOver = winner !== null || isDraw;
    const newMoveCount = moveCount + 1;

    // Play win sound if game is won
    if (winner) {
      setTimeout(() => soundManager.playWin(), 300);
    }

    // Update game statistics if game is over
    if (gameOver) {
      const newTotalGames = totalGames + 1;
      let newBlackWins = blackWins;
      let newWhiteWins = whiteWins;
      
      if (winner === 1) {
        newBlackWins = blackWins + 1;
        setBlackWins(newBlackWins);
      } else if (winner === 2) {
        newWhiteWins = whiteWins + 1;
        setWhiteWins(newWhiteWins);
      }
      
      setTotalGames(newTotalGames);
      saveScores(newBlackWins, newWhiteWins, newTotalGames);
    }

    setGameState({
      board: newBoard,
      currentPlayer: gameOver ? gameState.currentPlayer : getNextPlayer(gameState.currentPlayer),
      winner,
      winningPieces,
      isDraw,
      gameOver,
    });
    
    setMoveCount(newMoveCount);
  }, [gameState, moveCount, blackWins, whiteWins, totalGames, saveScores]);

  const handleReset = useCallback(() => {
    setGameState({
      board: createEmptyBoard(),
      currentPlayer: 1,
      winner: null,
      winningPieces: [],
      isDraw: false,
      gameOver: false,
    });
    setMoveCount(0);
  }, []);

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Handle '?' key (Shift + /)
      if (e.key === '?' || (e.key === '/' && e.shiftKey)) {
        e.preventDefault();
        setShowKeyboardHints(prev => !prev);
        return;
      }

      // Prevent default browser behavior for number keys and 'r'
      if ((e.key >= '1' && e.key <= '7') || e.key.toLowerCase() === 'r') {
        e.preventDefault();
      }

      if (gameState.gameOver) {
        if (e.key.toLowerCase() === 'r') {
          handleReset();
        }
        return;
      }

      const colNumber = parseInt(e.key);
      if (colNumber >= 1 && colNumber <= 7) {
        handleCellClick(colNumber - 1);
      } else if (e.key.toLowerCase() === 'r') {
        handleReset();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameState.gameOver, handleCellClick, handleReset]);

  const resetAllStats = useCallback(() => {
    setBlackWins(0);
    setWhiteWins(0);
    setTotalGames(0);
    saveScores(0, 0, 0);
  }, [saveScores]);

  return (
    <div className="min-h-screen p-4 max-w-7xl mx-auto" style={{ fontFamily: 'Share Tech Mono, monospace' }}>
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-wider" style={{ fontFamily: 'Orbitron, monospace' }}>
          CONNECT FOUR
        </h1>
        <div className="w-12 h-0.5 bg-gray-800 mx-auto mt-1" />
      </div>
      
      {/* Main game layout - side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
        {/* Left sidebar - Game info */}
        <div className="space-y-4">
          {/* Score Board */}
          <ScoreBoard 
            blackWins={blackWins} 
            whiteWins={whiteWins} 
            totalGames={totalGames}
          />
          
          {/* Game Status */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
            <GameStatus
              currentPlayer={gameState.currentPlayer}
              winner={gameState.winner}
              isDraw={gameState.isDraw}
              onReset={handleReset}
            />
          </div>
          
          {/* Game Stats */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-gray-800 mb-2">Game Info</h3>
            <div className="space-y-1 text-sm text-gray-600">
              <div>Moves: {moveCount}</div>
              <div>Current Game: {moveCount > 0 ? 'In Progress' : 'Not Started'}</div>
            </div>
          </div>
          
          {/* Controls */}
          <div className="space-y-2">
            {!gameState.gameOver && (
              <button
                onClick={handleReset}
                className="w-full px-4 py-2 bg-gray-100 text-gray-800 border border-gray-300 rounded font-medium hover:bg-gray-200 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400"
              >
                Reset Game
              </button>
            )}
            
            {totalGames > 0 && (
              <button
                onClick={resetAllStats}
                className="w-full px-3 py-2 text-gray-600 text-sm hover:text-gray-800 transition-colors duration-200 focus:outline-none border border-gray-200 rounded"
                title="Reset all statistics"
              >
                Reset All Stats
              </button>
            )}
          </div>
        </div>
        
        {/* Center - Game Board */}
        <div className="lg:col-span-1 flex items-center justify-center">
          <GameBoard
            board={gameState.board}
            onCellClick={handleCellClick}
            gameOver={gameState.gameOver}
            winningPieces={gameState.winningPieces}
            currentPlayer={gameState.currentPlayer}
          />
        </div>
        
        {/* Right sidebar - Instructions */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-3">How to Play</h3>
            <div className="text-xs text-gray-600 space-y-2">
              <p>• Click on a column to drop your piece</p>
              <p>• Get four pieces in a row to win</p>
              <p>• Can be horizontal, vertical, or diagonal</p>
              <p>• Black pieces go first</p>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-gray-800">Keyboard Shortcuts</h3>
              <button 
                onClick={() => setShowKeyboardHints(prev => !prev)}
                className="text-xs text-gray-500 hover:text-gray-700 transition-colors"
              >
                {showKeyboardHints ? 'Hide' : 'Show'}
              </button>
            </div>
            
            {showKeyboardHints && (
              <div className="text-xs text-gray-600 space-y-1 fade-in">
                <div className="flex justify-between">
                  <span>Drop piece:</span>
                  <kbd className="bg-white px-1 rounded border">1-7</kbd>
                </div>
                <div className="flex justify-between">
                  <span>Reset game:</span>
                  <kbd className="bg-white px-1 rounded border">R</kbd>
                </div>
                <div className="flex justify-between">
                  <span>Toggle help:</span>
                  <kbd className="bg-white px-1 rounded border">?</kbd>
                </div>
              </div>
            )}
          </div>
          
          {gameState.winner && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-green-800 mb-2">🎉 Game Over!</h3>
              <p className="text-xs text-green-600">
                {gameState.winner ? `${PLAYER_NAMES[gameState.winner]} wins!` : 'It\'s a draw!'}
              </p>
              <p className="text-xs text-green-500 mt-1">Press R or click &quot;Play Again&quot; to start a new game.</p>
            </div>
          )}
        </div>
      </div>
      
      {/* Credits at the bottom */}
      <Credits />
    </div>
  );
}

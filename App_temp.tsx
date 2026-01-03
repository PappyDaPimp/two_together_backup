import React, { useState, useEffect, useCallback } from 'react';
import { LevelCompleteModal } from './components/LevelCompleteModal';
import { Instructions } from './components/Instructions';
import { ArenaGame } from './components/ArenaGame';
import { getCoopTip } from './services/localTipService';
import type { PlayerPersistence, PlayerStats } from './types';

interface InstructionsProps {
  onStart: (p1Index: number, p2Index: number | 'ai') => void;
  debugMode?: boolean;
}

const App: React.FC = () => {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'levelComplete'>('start');
  const [gameId, setGameId] = useState(1);
  const [coopTip, setCoopTip] = useState<string>('');
  const [isLoadingTip, setIsLoadingTip] = useState<boolean>(false);
  const [savedPlayers, setSavedPlayers] = useState<PlayerPersistence[] | null>(null);
  const [controllerConfig, setControllerConfig] = useState<{p1: number, p2: number} | null>(null);
  const [lastRoundStats, setLastRoundStats] = useState<{p1: PlayerStats, p2: PlayerStats} | null>(null);
  const [debugMode, setDebugMode] = useState<boolean>(false); // Debug mode off by default

  const startGame = (p1Index: number, p2Index: number | 'ai' = 1) => {
    if (p2Index === 'ai') {
      // Single-player debug mode
      setControllerConfig({ p1: 0, p2: -1 });
      setDebugMode(true);
    } else {
      // Normal two-player mode
      setControllerConfig({ p1: p1Index, p2: p2Index });
      setDebugMode(false);
    }
    setGameState('playing');
  };

  const handleStageComplete = useCallback((p1Data: PlayerPersistence, p2Data: PlayerPersistence, p1Stats: PlayerStats, p2Stats: PlayerStats) => {
    setSavedPlayers([p1Data, debugMode ? { ...p2Data, gamepadIndex: 'ai' } : p2Data]);
    setLastRoundStats({ p1: p1Stats, p2: p2Stats });
    setGameState('levelComplete');
    setCoopTip(debugMode ? "Debug mode: AI companion active!" : "Level complete!");
    setIsLoadingTip(false);
  }, [debugMode]);

  const goToNextLevel = () => {
    setGameId(prevId => prevId + 1);
    setCoopTip(debugMode ? "Debug mode: Continuing to next level with AI" : '');
    setGameState('playing');
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center font-mono overflow-hidden">
      {gameState === 'start' && (
        <div className="w-full max-w-5xl mx-auto p-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-sky-400 mb-2">
            Two Together
          </h1>
          <p className="text-slate-300 mb-6">A game of cooperation and exploration.</p>
          
          {/* Debug Menu */}
          <div className="mt-8 p-6 bg-slate-800 rounded-lg border border-slate-700 max-w-md mx-auto">
            <h3 className="text-xl font-bold text-white mb-4">Select Game Mode</h3>
            
            <div className="space-y-4">
              <button
                onClick={() => startGame(0, 1)}
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-lg font-medium transition-colors"
              >
                Play Two-Player
              </button>
              
              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-600"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-slate-800 text-slate-400">Debug Options</span>
                </div>
              </div>
              
              <button
                onClick={() => startGame(0, 'ai')}
                className="w-full px-6 py-3 bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500 text-white rounded-lg font-medium transition-colors"
              >
                Single-Player with AI (Debug)
              </button>
              
              <p className="text-xs text-slate-400 mt-2">
                Note: AI companion will assist in single-player mode
              </p>
            </div>
          </div>
        </div>
      )}

      {gameState === 'playing' && (
        <ArenaGame 
          key={gameId} 
          gameId={gameId}
          onStageComplete={handleStageComplete} 
          initialPlayers={savedPlayers}
          controllerConfig={controllerConfig}
          singlePlayer={debugMode}
        />
      )}

      {gameState === 'levelComplete' && lastRoundStats && savedPlayers && (
        <LevelCompleteModal 
          isLoading={isLoadingTip}
          tip={coopTip}
          onNextLevel={goToNextLevel}
          stats={lastRoundStats}
          players={savedPlayers}
        />
      )}
    </div>
  );
};

export default App;

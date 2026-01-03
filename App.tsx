import React, { useState, useCallback } from 'react';
import { LevelCompleteModal } from './components/LevelCompleteModal';
import { Instructions } from './components/Instructions';
import { ArenaGame } from './components/ArenaGame';
import { getCoopTip } from './services/localTipService.ts';
import type { PlayerPersistence, PlayerStats } from './types';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'levelComplete'>('start');
  const [gameId, setGameId] = useState(1);
  const [coopTip, setCoopTip] = useState<string>('');
  const [isLoadingTip, setIsLoadingTip] = useState<boolean>(false);
  const [savedPlayers, setSavedPlayers] = useState<PlayerPersistence[] | null>(null);
  const [controllerConfig, setControllerConfig] = useState<{p1: number, p2: number} | null>(null);
  const [lastRoundStats, setLastRoundStats] = useState<{p1: PlayerStats, p2: PlayerStats} | null>(null);
  const [debugMode, setDebugMode] = useState<boolean>(false); // Debug mode off by default

  const startGame = useCallback((p1Index: number, p2Index: number | 'ai' = 1) => {
    if (p2Index === 'ai') {
      // Single-player debug mode
      setControllerConfig({ p1: 0, p2: -1 });
      setDebugMode(true);
    } else {
      // Normal two-player mode
      setControllerConfig({ p1: p1Index, p2: p2Index });
      setDebugMode(false);
    }
    setSavedPlayers(null);
    setLastRoundStats(null);
    setGameState('playing');
  }, []);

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
        <div className="w-full max-w-6xl mx-auto p-6">
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-sky-400 mb-2">
              Two Together
            </h1>
            <p className="text-slate-300">A game of cooperation and exploration.</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] items-start">
            <Instructions onStart={(p1Index, p2Index) => startGame(p1Index, p2Index)} />

            <div className="space-y-4">
              <div className="p-6 bg-slate-800 rounded-xl border border-slate-700 shadow-xl">
                <h3 className="text-xl font-bold text-white mb-4">Quick Launch</h3>
                <p className="text-sm text-slate-300 mb-4">
                  Need to skip the lobby? Jump straight into a run with keyboard controls or the solo debug companion.
                </p>
                <div className="space-y-4">
                  <button
                    onClick={() => startGame(0, 1)}
                    className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-lg font-medium transition-colors"
                  >
                    Keyboard Only (WASD + Arrows)
                  </button>
                  <button
                    onClick={() => startGame(0, 'ai')}
                    className="w-full px-6 py-3 bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500 text-white rounded-lg font-medium transition-colors"
                  >
                    Single-Player with AI Companion
                  </button>
                  <p className="text-xs text-slate-400">
                    Tip: Plug in controllers and ready up in the lobby to track skill points for both players.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-slate-900/70 border border-dashed border-slate-700 rounded-xl text-xs text-slate-400">
                Gamepads not detected? Press any button or reconnect after the page loads. Player one locks in with LEFT + A, player two with RIGHT + A.
              </div>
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

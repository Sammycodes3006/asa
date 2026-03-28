import React, { useState } from 'react';
import { GameProvider } from './context/GameContext';
import { ThemeProvider } from './context/ThemeContext';
import ModeSwitch from './components/ModeSwitch';
import ThemeToggle from './components/ThemeToggle';
import YogaView from './components/YogaView';
import GameView from './components/GameView';
import WelcomeModal from './components/WelcomeModal';
import PixelPetGame from './components/PixelPetGame';

function AppContent() {
  const [mode, setMode] = useState('yoga');
  const [showWelcome, setShowWelcome] = useState(false);
  const [showPixelGame, setShowPixelGame] = useState(false);

  React.useEffect(() => {
    const hasSeenWelcome = localStorage.getItem('yogaquest_welcomed');
    if (!hasSeenWelcome) {
      setShowWelcome(true);
    }
  }, []);

  const handleCloseWelcome = () => {
    setShowWelcome(false);
    localStorage.setItem('yogaquest_welcomed', 'true');
  };

  const handleOpenPixelGame = () => {
    setShowPixelGame(true);
  };

  const handleClosePixelGame = () => {
    setShowPixelGame(false);
  };

  return (
    <div className="min-h-screen bg-background text-white font-body">
      <ThemeToggle />
      <ModeSwitch mode={mode} setMode={setMode} />
      
      {showPixelGame ? (
        <PixelPetGame />
      ) : mode === 'yoga' ? (
        <YogaView onOpenPixelGame={handleOpenPixelGame} />
      ) : (
        <GameView onOpenPixelGame={handleOpenPixelGame} />
      )}

      {showWelcome && <WelcomeModal onClose={handleCloseWelcome} />}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <GameProvider>
        <AppContent />
      </GameProvider>
    </ThemeProvider>
  );
}

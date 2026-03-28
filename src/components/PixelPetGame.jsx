import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useGame } from '../context/GameContext';
import { Sparkles, Heart, Star, Gamepad2, X } from 'lucide-react';

const PIXEL_SIZE = 4;
const GAME_WIDTH = 320;
const GAME_HEIGHT = 200;

const PET_FRAMES = {
  idle: [
    '  ████  ',
    ' ██████ ',
    '██●██●██',
    '████████',
    ' ██████ ',
    '  ████  ',
    ' ██  ██ ',
    '██    ██',
  ],
  happy: [
    '  ████  ',
    ' ██████ ',
    '██♥██♥██',
    '████████',
    ' ██████ ',
    '  ████  ',
    ' ██  ██ ',
    '██    ██',
  ],
};

export default function PixelPetGame() {
  const { theme } = useTheme();
  const { addCoins, addXP } = useGame();
  const isDark = theme === 'dark';
  const gameRef = useRef(null);
  
  const [petX, setPetX] = useState(GAME_WIDTH / 2 - 16);
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState(0);
  const [items, setItems] = useState([]);
  const [gameStarted, setGameStarted] = useState(false);
  const [petMood, setPetMood] = useState(100);
  const [showParticles, setShowParticles] = useState(false);
  const [particleType, setParticleType] = useState(null);
  const [particles, setParticles] = useState([]);
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('pixelGame_highScore') || '0');
  });

  const spawnItem = useCallback(() => {
    const type = Math.random() > 0.5 ? 'heart' : 'star';
    const item = {
      id: Date.now() + Math.random(),
      x: Math.random() * (GAME_WIDTH - 40) + 20,
      y: -30,
      type,
      speed: 1.5 + Math.random() * 1,
    };
    setItems(prev => [...prev, item]);
  }, []);

  const movePet = (direction) => {
    if (!gameStarted) return;
    
    setPetX(prev => {
      const step = 25;
      if (direction === 'left') {
        return Math.max(10, prev - step);
      } else if (direction === 'right') {
        return Math.min(GAME_WIDTH - 42, prev + step);
      }
      return prev;
    });
  };

  const createParticles = (x, y, type) => {
    const newParticles = [];
    for (let i = 0; i < 6; i++) {
      newParticles.push({
        id: Date.now() + i,
        x: x + Math.random() * 20 - 10,
        y: y + Math.random() * 20 - 10,
        type,
        angle: (i / 6) * Math.PI * 2,
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
    }, 600);
  };

  const collectItem = (item) => {
    if (item.type === 'heart') {
      setScore(prev => prev + 10);
      setPetMood(prev => Math.min(100, prev + 8));
      createParticles(item.x, item.y, 'heart');
    } else {
      setScore(prev => prev + 15);
      setCoins(prev => prev + 1);
      setPetMood(prev => Math.min(100, prev + 5));
      createParticles(item.x, item.y, 'star');
    }
    setItems(prev => prev.filter(i => i.id !== item.id));
  };

  useEffect(() => {
    if (!gameStarted) return;
    
    const spawnInterval = setInterval(() => {
      if (items.length < 8) {
        spawnItem();
      }
    }, 1500);

    return () => clearInterval(spawnInterval);
  }, [gameStarted, spawnItem, items.length]);

  useEffect(() => {
    if (!gameStarted) return;
    
    const fallInterval = setInterval(() => {
      setItems(prev => {
        const updated = prev.map(item => ({
          ...item,
          y: item.y + item.speed,
        }));

        const petCenterX = petX + 16;
        const petCenterY = 130;

        updated.forEach(item => {
          const itemCenterX = item.x + 12;
          const itemCenterY = item.y + 12;
          
          const distance = Math.sqrt(
            Math.pow(itemCenterX - petCenterX, 2) + 
            Math.pow(itemCenterY - petCenterY, 2)
          );

          if (distance < 45) {
            collectItem(item);
          }
        });

        return updated.filter(item => item.y < GAME_HEIGHT + 20);
      });
    }, 30);

    return () => clearInterval(fallInterval);
  }, [gameStarted, petX]);

  useEffect(() => {
    if (!gameStarted) return;
    
    const moodInterval = setInterval(() => {
      setPetMood(prev => Math.max(0, prev - 1));
    }, 2000);

    return () => clearInterval(moodInterval);
  }, [gameStarted]);

  useEffect(() => {
    if (!gameStarted) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') {
        movePet('left');
      } else if (e.key === 'ArrowRight' || e.key === 'd') {
        movePet('right');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameStarted]);

  const startGame = () => {
    setGameStarted(true);
    setScore(0);
    setCoins(0);
    setPetMood(100);
    setItems([]);
    setPetX(GAME_WIDTH / 2 - 16);
  };

  const endGame = () => {
    setGameStarted(false);
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('pixelGame_highScore', score.toString());
    }
    addCoins(coins);
    addXP(score);
  };

  const renderPixelArt = (frame) => {
    const colors = isDark ? {
      fill: '#FFB6C1',
      eye: '#FF69B4',
    } : {
      fill: '#FFB6C1',
      eye: '#FF69B4',
    };

    return (
      <div className="relative" style={{ imageRendering: 'pixelated' }}>
        {frame.map((row, y) => (
          <div key={y} className="flex">
            {row.split('').map((char, x) => (
              <div
                key={`${y}-${x}`}
                style={{
                  width: PIXEL_SIZE,
                  height: PIXEL_SIZE,
                  backgroundColor: char === '█' || char === '♥' ? colors.fill : 'transparent',
                  boxShadow: char === '●' ? `0 0 3px ${colors.eye}` : 'none',
                  borderRadius: char === '●' ? '50%' : '0',
                }}
              />
            ))}
          </div>
        ))}
      </div>
    );
  };

  if (!gameStarted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`min-h-screen ${isDark ? 'bg-darkBg' : 'bg-background'} p-4 flex items-center justify-center`}
      >
        <div className="max-w-sm mx-auto w-full">
          <motion.div
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            className={`${isDark ? 'bg-darkSurface' : 'bg-surface'} rounded-3xl p-6 shadow-2xl ${isDark ? 'shadow-pink/20' : 'shadow-pink/10'}`}
          >
            <div className="text-center mb-4">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block mb-3"
              >
                <Gamepad2 className={`w-14 h-14 ${isDark ? 'text-pink' : 'text-pink'}`} />
              </motion.div>
              <h2 className={`text-2xl font-heading font-bold mb-2 ${isDark ? 'text-gradient-pink-green' : 'text-gradient-blossom'}`}>
                Pixel Pet Garden 🌸
              </h2>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                Tap hearts to keep pet happy! Collect stars for coins!
              </p>
            </div>

            <div className={`${isDark ? 'bg-darkSurfaceLight' : 'bg-surfaceLight'} rounded-2xl p-4 mb-4`}>
              <div className="text-center mb-3">
                <div className="inline-block p-3">
                  {renderPixelArt(PET_FRAMES.happy)}
                </div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="inline-block ml-2"
                >
                  <Heart className={`w-6 h-6 ${isDark ? 'text-pink' : 'text-babyPink'}`} />
                </motion.div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-center">
                <div>
                  <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>High Score</p>
                  <p className={`text-xl font-mono font-bold ${isDark ? 'text-yellow-300' : 'text-yellow-400'}`}>{highScore}</p>
                </div>
                <div>
                  <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Your Best</p>
                  <p className={`text-xl font-mono font-bold ${isDark ? 'text-green' : 'text-green'}`}>⭐ {coins}</p>
                </div>
              </div>
            </div>

            <div className={`text-xs text-center ${isDark ? 'text-gray-500' : 'text-gray-400'} mb-3`}>
              Use ← → arrows or tap buttons to move
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={startGame}
              className={`w-full py-3 rounded-2xl font-heading font-bold ${isDark ? 'bg-gradient-to-r from-pink to-blossom' : 'bg-gradient-to-r from-pink to-babyPink'} text-white shadow-lg ${isDark ? 'shadow-pink/40' : 'shadow-pink/30'}`}
            >
              <Sparkles className="inline w-4 h-4 mr-2" />
              Start Playing!
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`min-h-screen ${isDark ? 'bg-darkBg' : 'bg-background'} p-2 flex flex-col`}
      ref={gameRef}
    >
      <div className={`${isDark ? 'bg-darkSurface' : 'bg-surface'} rounded-2xl p-3 shadow-lg ${isDark ? 'shadow-pink/20' : 'shadow-pink/10'} mb-2`}>
        <div className="flex justify-between items-center">
          <button
            onClick={endGame}
            className={`p-2 rounded-xl ${isDark ? 'bg-darkSurfaceLight text-pink' : 'bg-surfaceLight text-pink'}`}
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex gap-4">
            <div className="text-center">
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Score</p>
              <p className={`font-mono font-bold text-sm ${isDark ? 'text-yellow-300' : 'text-yellow-400'}`}>{score}</p>
            </div>
            <div className="text-center">
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Coins</p>
              <p className={`font-mono font-bold text-sm ${isDark ? 'text-yellow-300' : 'text-yellow-400'}`}>⭐{coins}</p>
            </div>
            <div className="text-center">
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Mood</p>
              <div className={`w-14 h-2 ${isDark ? 'bg-darkSurfaceLight' : 'bg-surfaceLight'} rounded-full overflow-hidden`}>
                <div
                  className={`h-full transition-all ${petMood > 50 ? (isDark ? 'bg-green' : 'bg-green') : petMood > 25 ? 'bg-yellow-400' : 'bg-red-400'}`}
                  style={{ width: `${petMood}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={`relative rounded-2xl overflow-hidden flex-1 ${isDark ? 'bg-darkSurfaceLight' : 'bg-surfaceLight'} shadow-xl ${isDark ? 'shadow-pink/30' : 'shadow-pink/20'}`}>
        <div className="relative w-full h-full min-h-64" style={{ height: 'calc(100vh - 200px)', maxHeight: '400px' }}>
          <div
            className="absolute inset-0 rounded-xl overflow-hidden"
            style={{
              backgroundColor: isDark ? '#1E1033' : '#FFF5F7',
            }}
          >
            <div className="absolute inset-0 opacity-10">
              {Array.from({ length: 15 }).map((_, i) => (
                <div
                  key={i}
                  className={`absolute w-1 h-1 rounded-full ${isDark ? 'bg-pink' : 'bg-babyPink'}`}
                  style={{
                    left: `${(i * 19 + i * 7) % 100}%`,
                    top: `${(i * 23 + i * 11) % 100}%`,
                  }}
                />
              ))}
            </div>

            <AnimatePresence>
              {items.map(item => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0, y: -20 }}
                  animate={{ opacity: 1, scale: 1, y: item.y }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="absolute cursor-pointer"
                  style={{ left: item.x, top: item.y }}
                >
                  {item.type === 'heart' ? (
                    <motion.div
                      animate={{ scale: [1, 1.1, 1], y: [0, -3, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <Heart className={`w-8 h-8 ${isDark ? 'text-pink fill-pink' : 'text-babyPink fill-babyPink'}`} />
                    </motion.div>
                  ) : (
                    <motion.div
                      animate={{ scale: [1, 1.15, 1], rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <Star className={`w-8 h-8 ${isDark ? 'text-yellow-300 fill-yellow-300' : 'text-yellow-400 fill-yellow-400'}`} />
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            <motion.div
              className="absolute"
              animate={{ x: petX }}
              transition={{ type: 'spring', stiffness: 500, damping: 35 }}
            >
              <div className="relative">
                {petMood > 60 && (
                  <motion.div
                    animate={{ y: [-8, -12, -8], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                    className="absolute -top-1 left-1/2 -translate-x-1/2"
                  >
                    <Heart className={`w-4 h-4 ${isDark ? 'text-pink' : 'text-babyPink'}`} />
                  </motion.div>
                )}
                {renderPixelArt(PET_FRAMES.idle)}
              </div>
            </motion.div>

            {particles.map(particle => (
              <motion.div
                key={particle.id}
                initial={{ opacity: 1, scale: 1 }}
                animate={{
                  opacity: 0,
                  scale: 0,
                  x: particle.x + Math.cos(particle.angle) * 30,
                  y: particle.y + Math.sin(particle.angle) * 30,
                }}
                transition={{ duration: 0.5 }}
                className="absolute pointer-events-none"
              >
                {particle.type === 'heart' ? (
                  <Heart className={`w-4 h-4 ${isDark ? 'text-pink fill-pink' : 'text-babyPink fill-babyPink'}`} />
                ) : (
                  <Star className={`w-4 h-4 ${isDark ? 'text-yellow-300 fill-yellow-300' : 'text-yellow-400 fill-yellow-400'}`} />
                )}
              </motion.div>
            ))}

            <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        </div>
      </div>

      <div className={`${isDark ? 'bg-darkSurface' : 'bg-surface'} rounded-2xl p-4 mt-2 shadow-lg ${isDark ? 'shadow-pink/20' : 'shadow-pink/10'}`}>
        <div className="flex justify-center gap-3">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onTouchStart={() => movePet('left')}
            onClick={() => movePet('left')}
            className={`w-16 h-16 rounded-2xl ${isDark ? 'bg-darkSurfaceLight' : 'bg-surfaceLight'} shadow-lg flex items-center justify-center ${isDark ? 'shadow-pink/20' : 'shadow-pink/10'}`}
          >
            <span className={`text-2xl font-bold ${isDark ? 'text-pink' : 'text-pink'}`}>←</span>
          </motion.button>
          
          <div className={`w-16 h-16 rounded-2xl ${isDark ? 'bg-pink/30' : 'bg-babyPink/30'} flex items-center justify-center`}>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Heart className={`w-6 h-6 ${isDark ? 'text-pink' : 'text-babyPink'}`} />
            </motion.div>
          </div>
          
          <motion.button
            whileTap={{ scale: 0.9 }}
            onTouchStart={() => movePet('right')}
            onClick={() => movePet('right')}
            className={`w-16 h-16 rounded-2xl ${isDark ? 'bg-darkSurfaceLight' : 'bg-surfaceLight'} shadow-lg flex items-center justify-center ${isDark ? 'shadow-pink/20' : 'shadow-pink/10'}`}
          >
            <span className={`text-2xl font-bold ${isDark ? 'text-pink' : 'text-pink'}`}>→</span>
          </motion.button>
        </div>
        
        <p className={`text-xs text-center mt-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
          Tap arrows to move • Catch hearts & stars!
        </p>
      </div>
    </motion.div>
  );
}

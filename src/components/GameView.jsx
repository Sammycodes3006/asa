import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { useTheme } from '../context/ThemeContext';
import AdventureMap from './AdventureMap';
import PetDisplay from './PetDisplay';
import Profile from './Profile';
import Rewards from './Rewards';
import BottomNav from './BottomNav';
import Celebration from './Celebration';
import Notification from './Notification';
import WelcomeModal from './WelcomeModal';
import { Sparkles, Heart, Star, Map, User, Gamepad2 } from 'lucide-react';

export default function GameView({ onOpenPixelGame }) {
  const [activeTab, setActiveTab] = useState('map');
  const [selectedZone, setSelectedZone] = useState(null);
  const [selectedStage, setSelectedStage] = useState(null);
  const { state } = useGame();
  const { theme } = useTheme();
  const { progress } = state;
  const isDark = theme === 'dark';

  const tabs = [
    { id: 'map', icon: Map, label: 'Adventure' },
    { id: 'pet', icon: Heart, label: 'Pets' },
    { id: 'rewards', icon: Star, label: 'Rewards' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  const handleSelectZone = (zoneIndex, stageIndex = 0) => {
    setSelectedZone(zoneIndex);
    setSelectedStage(stageIndex);
  };

  const handleBackToMap = () => {
    setSelectedZone(null);
    setSelectedStage(null);
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-darkBg' : 'bg-background'} text-white font-body pb-20`}>
      <div className="max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-4 px-4"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className={`w-6 h-6 animate-sparkle ${isDark ? 'text-yellow-300' : 'text-yellow-400'}`} />
            <h1 className={`text-2xl font-heading font-bold ${isDark ? 'text-gradient-pink-green' : 'text-gradient-blossom'}`}>
              YogaQuest
            </h1>
            <Heart className={`w-6 h-6 animate-heartbeat ${isDark ? 'text-pink' : 'text-babyPink'}`} />
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenPixelGame}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-heading font-bold ${isDark ? 'bg-gradient-to-r from-pink to-blossom' : 'bg-gradient-to-r from-pink to-babyPink'} text-white shadow-lg ${isDark ? 'shadow-pink/40' : 'shadow-pink/30'}`}
          >
            <Gamepad2 className="w-5 h-5" />
            Play Pixel Game!
          </motion.button>
        </motion.div>

        <AnimatePresence mode="wait">
          {activeTab === 'map' && (
            <motion.div
              key="map"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <AdventureMap onSelectZone={handleSelectZone} />
            </motion.div>
          )}

          {activeTab === 'pet' && (
            <motion.div
              key="pet"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <PetDisplay />
            </motion.div>
          )}

          {activeTab === 'rewards' && (
            <motion.div
              key="rewards"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <Rewards />
            </motion.div>
          )}

          {activeTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <Profile />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div 
          className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-background via-surface/95 to-transparent backdrop-blur-lg border-t border-babyPink/20 z-50"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="max-w-md mx-auto">
            <div className="flex justify-around py-3">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                const Icon = tab.icon;

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex flex-col items-center px-4 py-2 rounded-2xl transition-all ${
                      isActive ? 'text-babyPink' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <motion.div
                      animate={isActive ? { scale: [1, 1.15, 1], y: [0, -3, 0] } : {}}
                      transition={{ duration: 0.6, repeat: isActive ? Infinity : 0 }}
                      className={`p-2 rounded-xl ${
                        isActive ? 'bg-babyPink/20' : ''
                      }`}
                    >
                      <Icon className={`w-6 h-6 ${isActive ? 'stroke-2' : ''}`} />
                    </motion.div>
                    <span className={`text-xs mt-1 font-medium ${isActive ? 'text-babyPink' : ''}`}>
                      {tab.label}
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="gameTabIndicator"
                        className="absolute -bottom-1 w-12 h-1 bg-gradient-to-r from-babyPink to-softPink rounded-full"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        <Celebration />
        <Notification />
      </div>
    </div>
  );
}

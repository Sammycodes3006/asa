import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { useTheme } from '../context/ThemeContext';
import { ZONES } from '../data/gameData';
import YogaSession from './YogaSession';
import Celebration from './Celebration';
import Notification from './Notification';
import { ArrowLeft, Sparkles, Heart } from 'lucide-react';

export default function YogaView({ onOpenPixelGame }) {
  const { state } = useGame();
  const { theme } = useTheme();
  const { progress } = state;
  const [selectedZone, setSelectedZone] = useState(0);
  const [selectedStage, setSelectedStage] = useState(0);
  const [showSession, setShowSession] = useState(false);

  const currentZone = ZONES[selectedZone];
  const isDark = theme === 'dark';

  const handleZoneSelect = (zoneIndex, stageIndex = 0) => {
    setSelectedZone(zoneIndex);
    setSelectedStage(stageIndex);
    setShowSession(true);
  };

  const handleBackToMap = () => {
    setShowSession(false);
  };

  const handleNextStage = () => {
    if (selectedStage < currentZone.stages.length - 1) {
      setSelectedStage(selectedStage + 1);
    } else if (selectedZone < ZONES.length - 1) {
      setSelectedZone(selectedZone + 1);
      setSelectedStage(0);
    } else {
      setShowSession(false);
    }
  };

  if (showSession) {
    return (
      <>
        <YogaSession
          zoneIndex={selectedZone}
          stageIndex={selectedStage}
          onBack={handleBackToMap}
          onZoneSelect={handleZoneSelect}
        />
        <Celebration />
        <Notification />
      </>
    );
  }

  return (
    <div className={`p-4 min-h-screen ${isDark ? 'bg-darkBg' : 'bg-background'}`}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sparkles className={`w-6 h-6 animate-sparkle ${isDark ? 'text-yellow-300' : 'text-yellow-400'}`} />
          <h1 className={`text-3xl font-heading font-bold ${isDark ? 'text-gradient-pink-green' : 'text-gradient-blossom'}`}>
            Choose Your Practice
          </h1>
          <Heart className={`w-6 h-6 animate-heartbeat ${isDark ? 'text-pink' : 'text-babyPink'}`} />
        </div>
        <p className={isDark ? 'text-gray-400' : 'text-gray-500'}>Pick a zone and start your yoga journey</p>
      </motion.div>

      <div className="space-y-4">
        {ZONES.map((zone, zoneIndex) => {
          const isUnlocked = zoneIndex === 0 || progress.completedZones.includes(ZONES[zoneIndex - 1].id);
          const isComplete = progress.completedZones.includes(zone.id);

          return (
            <motion.div
              key={zone.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: zoneIndex * 0.1 }}
            >
              <button
                onClick={() => isUnlocked && handleZoneSelect(zoneIndex, 0)}
                disabled={!isUnlocked}
                className={`w-full p-6 rounded-3xl transition-all ${
                  !isUnlocked
                    ? `${isDark ? 'bg-darkSurface' : 'bg-surface'}/50 opacity-60 cursor-not-allowed`
                    : isComplete
                      ? `bg-gradient-to-r ${isDark ? 'from-green/40 to-mintGreen/40' : 'from-green/30 to-mintGreen/30'} border-2 ${isDark ? 'border-green/60' : 'border-babyGreen/50'} hover:scale-105`
                      : `bg-gradient-to-r ${isDark ? 'from-darkPink/30 to-blossom/30' : 'from-babyPink/20 to-softPink/20'} border-2 ${isDark ? 'border-pink/60' : 'border-babyPink/50'} hover:scale-105 ${isDark ? 'hover:shadow-pink/30' : 'hover:shadow-babyPink/20'}`
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`text-5xl ${!isUnlocked && 'grayscale opacity-50'}`}>
                      {zone.icon}
                    </div>
                    <div className="text-left">
                      <h3 className={`font-heading font-bold text-xl mb-1 ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>{zone.name}</h3>
                      <div className={`flex items-center gap-2 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        <span>{zone.stages.length} stages</span>
                        {isComplete && (
                          <span className={isDark ? 'text-green' : 'text-babyGreen'}>✓ Completed</span>
                        )}
                        {!isUnlocked && (
                          <span className={isDark ? 'text-gray-600' : 'text-gray-400'}>🔒 Locked</span>
                        )}
                      </div>
                    </div>
                  </div>
                  {isUnlocked && (
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowLeft className={`w-6 h-6 ${isDark ? 'text-pink' : 'text-babyPink'} rotate-180`} />
                    </motion.div>
                  )}
                </div>

                {!isUnlocked && (
                  <div className={`mt-3 flex items-center justify-center gap-2 text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                    <span>Complete {ZONES[zoneIndex - 1].name} to unlock</span>
                  </div>
                )}
              </button>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-center"
      >
        <div className={`${isDark ? 'bg-darkSurface' : 'bg-surface'}/50 rounded-2xl p-4`}>
          <p className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Your Progress</p>
          <div className="flex justify-around">
            <div className="text-center">
              <p className={`text-2xl font-mono font-bold ${isDark ? 'text-green' : 'text-babyGreen'}`}>{progress.completedZones.length}</p>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-400'}`}>Zones</p>
            </div>
            <div className="text-center">
              <p className={`text-2xl font-mono font-bold ${isDark ? 'text-yellow-300' : 'text-yellow-400'}`}>{progress.xp}</p>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-400'}`}>XP</p>
            </div>
            <div className="text-center">
              <p className={`text-2xl font-mono font-bold ${isDark ? 'text-pink' : 'text-babyPink'}`}>{state.stats.streak}</p>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-400'}`}>Streak</p>
            </div>
          </div>
        </div>
      </motion.div>

      <Celebration />
      <Notification />
    </div>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { ZONES, PETS, getEvolutionStage, getEvolutionName } from '../data/gameData';
import { Flame, Star, MapPin, Lock, ChevronRight, Sparkles } from 'lucide-react';
import ProgressBar from './ProgressBar';
import PetAvatar from './PetAvatar';

export default function AdventureMap({ onSelectZone }) {
  const { state } = useGame();
  const { progress, stats, pet, inventory } = state;
  const evolutionStage = getEvolutionStage(progress.xp);
  const evolutionName = getEvolutionName(evolutionStage);

  const unlockedPets = inventory.items.filter(i => i.type === 'pet');
  const currentPet = unlockedPets.find(p => p.id === pet.type) || PETS[0];

  const canAccessZone = (zoneIndex) => {
    if (zoneIndex === 0) return true;
    const prevZone = ZONES[zoneIndex - 1];
    return progress.completedZones.includes(prevZone.id);
  };

  return (
    <div className="p-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-heading font-bold">Welcome back,</h1>
            <p className="text-slate-400">{evolutionName} {currentPet.name} awaits!</p>
          </div>
          <div className="flex items-center gap-2 bg-surface px-3 py-2 rounded-2xl">
            <Flame className="w-5 h-5 text-orange-500" />
            <span className="font-mono font-bold">{stats.streak}</span>
          </div>
        </div>

        <ProgressBar />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mb-6 flex items-center gap-4 bg-surface p-4 rounded-3xl"
      >
        <PetAvatar size="lg" showAnimation />
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h2 className="font-heading font-bold text-lg">{currentPet.name}</h2>
            {pet.accessories.includes('head') && <span className="text-xl">👑</span>}
            {pet.accessories.includes('back') && <span className="text-xl">🪽</span>}
          </div>
          <p className="text-sm text-slate-400 capitalize">{evolutionName} • Level {evolutionStage}</p>
          <div className="flex gap-3 mt-2">
            <div className="flex items-center gap-1 text-xs text-slate-300">
              <Star className="w-3 h-3 text-yellow-500" />
              <span>{progress.xp} XP</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-slate-300">
              <Sparkles className="w-3 h-3 text-yellow-400" />
              <span>{inventory.coins} coins</span>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-heading font-bold text-lg">Your Journey</h2>
        <span className="text-sm text-slate-400">{progress.completedZones.length}/{ZONES.length} zones</span>
      </div>

      <div className="relative">
        <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-accent rounded-full opacity-30" />

        {ZONES.map((zone, zoneIndex) => {
          const isUnlocked = canAccessZone(zoneIndex);
          const isComplete = progress.completedZones.includes(zone.id);
          const isCurrent = !isComplete && isUnlocked;

          return (
            <motion.div
              key={zone.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: zoneIndex * 0.1 }}
              className="mb-4 relative"
            >
              <button
                onClick={() => isUnlocked && onSelectZone(zoneIndex, isComplete ? 0 : progress.currentStage)}
                disabled={!isUnlocked}
                className={`w-full p-4 rounded-2xl transition-all ${
                  isUnlocked
                    ? isComplete
                      ? 'bg-gradient-to-r from-green-500/20 to-green-600/20 border-2 border-green-500/50'
                      : isCurrent
                        ? 'bg-gradient-to-r from-primary/30 to-purple-600/30 border-2 border-primary animate-pulse-glow'
                        : 'bg-surface hover:bg-surfaceLight'
                    : 'bg-surface/50 opacity-60 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl ${
                    isUnlocked ? 'bg-background' : 'bg-background/50'
                  }`}>
                    {!isUnlocked ? <Lock className="w-6 h-6 text-slate-500" /> : zone.icon}
                  </div>

                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2">
                      <h3 className="font-heading font-bold">{zone.name}</h3>
                      {isComplete && (
                        <span className="text-green-400 text-sm">✓ Complete</span>
                      )}
                      {isCurrent && (
                        <span className="bg-primary text-white text-xs px-2 py-0.5 rounded-full">Current</span>
                      )}
                    </div>
                    <p className="text-sm text-slate-400">
                      {isUnlocked ? `${zone.stages.length} stages • ${zone.color === '#22C55E' ? 'Beginner' : zone.color === '#6366F1' ? 'Intermediate' : zone.color === '#06B6D4' ? 'Advanced' : 'Expert'}` : 'Locked'}
                    </p>

                    {isUnlocked && (
                      <div className="flex gap-1 mt-2">
                        {zone.stages.map((stage, stageIndex) => (
                          <div
                            key={stage.id}
                            className={`w-8 h-2 rounded-full ${
                              progress.completedStages.includes(stage.id)
                                ? 'bg-green-500'
                                : isCurrent && stageIndex === progress.currentStage
                                  ? 'bg-primary animate-pulse'
                                  : 'bg-slate-600'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {isUnlocked && (
                    <ChevronRight className={`w-6 h-6 text-slate-400 ${isCurrent ? 'animate-pulse' : ''}`} />
                  )}
                </div>
              </button>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 p-4 bg-gradient-to-r from-accent/20 to-orange-500/20 rounded-2xl border border-accent/30"
      >
        <div className="flex items-center gap-3">
          <div className="text-4xl">🎯</div>
          <div>
            <h3 className="font-heading font-bold">Today's Goal</h3>
            <p className="text-sm text-slate-300">Complete a stage to earn XP and unlock rewards!</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { PETS, getEvolutionStage } from '../data/gameData';

export default function PetAvatar({ size = 'md', showAnimation = false }) {
  const { state } = useGame();
  const { pet, progress } = state;
  const evolutionStage = getEvolutionStage(progress.xp);

  const unlockedPets = state.inventory.items.filter(i => i.type === 'pet');
  const currentPet = unlockedPets.find(p => p.id === pet.type) || PETS[0];

  const sizeClasses = {
    sm: 'w-12 h-12 text-2xl',
    md: 'w-16 h-16 text-3xl',
    lg: 'w-20 h-20 text-4xl',
    xl: 'w-32 h-32 text-6xl',
  };

  return (
    <motion.div
      animate={showAnimation ? { y: [0, -8, 0] } : {}}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      className={`${sizeClasses[size]} relative rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 flex items-center justify-center`}
    >
      <motion.span
        animate={showAnimation ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        {currentPet.emoji}
      </motion.span>

      {pet.accessories.includes('head') && (
        <motion.span
          initial={{ scale: 0, y: -10 }}
          animate={{ scale: 1, y: 0 }}
          className="absolute -top-1 left-1/2 -translate-x-1/2 text-lg"
        >
          👑
        </motion.span>
      )}

      {pet.accessories.includes('back') && (
        <motion.span
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="absolute top-1/2 -right-2 text-lg"
        >
          🪽
        </motion.span>
      )}

      {evolutionStage >= 2 && (
        <div className="absolute -inset-1 rounded-full border-2 border-primary/30 animate-pulse" />
      )}

      {evolutionStage >= 3 && (
        <div className="absolute -inset-2 rounded-full border border-yellow-400/20 animate-spin" style={{ animationDuration: '10s' }}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 text-xs">✨</div>
        </div>
      )}
    </motion.div>
  );
}

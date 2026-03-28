import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { Star, Coins, X, Sparkles } from 'lucide-react';
import Confetti from './Confetti';

export default function Celebration() {
  const { state, hideCelebration } = useGame();
  const { showCelebration, celebrationData } = state;

  return (
    <AnimatePresence>
      {showCelebration && celebrationData && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={hideCelebration}
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="bg-gradient-to-br from-surface to-surfaceLight rounded-3xl p-8 max-w-sm w-full text-center relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={hideCelebration}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', delay: 0.2 }}
              className="text-7xl mb-4"
            >
              {celebrationData.type === 'stage' ? '🎉' :
               celebrationData.type === 'achievement' ? '🏆' :
               celebrationData.type === 'level' ? '⬆️' : '🎊'}
            </motion.div>

            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-2xl font-heading font-bold mb-2"
            >
              {celebrationData.title}
            </motion.h2>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-slate-400 mb-6"
            >
              {celebrationData.message}
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex justify-center gap-4 mb-6"
            >
              {celebrationData.xp && (
                <div className="bg-yellow-500/20 px-6 py-3 rounded-2xl">
                  <p className="text-sm text-slate-400">XP Earned</p>
                  <p className="text-2xl font-mono font-bold text-yellow-400 flex items-center justify-center gap-1">
                    <Star className="w-5 h-5" /> +{celebrationData.xp}
                  </p>
                </div>
              )}
              {celebrationData.coins && (
                <div className="bg-amber-500/20 px-6 py-3 rounded-2xl">
                  <p className="text-sm text-slate-400">Coins Earned</p>
                  <p className="text-2xl font-mono font-bold text-amber-400 flex items-center justify-center gap-1">
                    🪙 +{celebrationData.coins}
                  </p>
                </div>
              )}
            </motion.div>

            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              onClick={hideCelebration}
              className="bg-gradient-to-r from-primary to-purple-600 px-8 py-3 rounded-2xl font-bold w-full"
            >
              Awesome! 🎉
            </motion.button>

            <Confetti />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

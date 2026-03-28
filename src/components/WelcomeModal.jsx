import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Star } from 'lucide-react';

export default function WelcomeModal({ onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="bg-gradient-to-br from-babyPink/20 to-softPink/20 rounded-3xl p-8 max-w-sm w-full text-center border border-babyPink/30"
      >
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-8xl mb-6"
        >
          🌸
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-heading font-bold mb-4 text-gradient-blossom"
        >
          Welcome to YogaQuest!
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-slate-300 mb-6"
        >
          Your beautiful yoga adventure awaits! 🌿 Complete poses, grow your garden, and nurture your spirit companion.
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-3 gap-3 mb-6"
        >
          <div className="bg-surface p-3 rounded-xl">
            <div className="text-2xl mb-1">🧘‍♀️</div>
            <p className="text-xs text-slate-400">Practice Yoga</p>
          </div>
          <div className="bg-surface p-3 rounded-xl">
            <div className="text-2xl mb-1">🌱</div>
            <p className="text-xs text-slate-400">Grow Garden</p>
          </div>
          <div className="bg-surface p-3 rounded-xl">
            <div className="text-2xl mb-1">🌸</div>
            <p className="text-xs text-slate-400">Bloom Pet</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-surface/50 p-4 rounded-xl mb-6"
        >
          <div className="flex items-center justify-center gap-2 text-slate-300 mb-2">
            <Heart className="w-4 h-4 text-babyPink" />
            <span className="text-sm">Build healthy habits with love</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-slate-300">
            <Star className="w-4 h-4 text-sunnyYellow" />
            <span className="text-sm">Unlock achievements & rewards</span>
          </div>
        </motion.div>

        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          onClick={onClose}
          className="w-full bg-gradient-to-r from-babyPink to-softPink py-4 rounded-2xl font-heading font-bold text-lg flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-babyPink/50 transition-shadow"
        >
          <Sparkles className="w-5 h-5" />
          Start Your Journey
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-xs text-slate-500 mt-4"
        >
          Your progress is saved automatically! ✨
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

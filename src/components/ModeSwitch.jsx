import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';

export default function ModeSwitch({ mode, setMode }) {
  return (
    <div className="fixed top-4 right-4 z-50">
      <motion.div 
        className="relative flex items-center gap-1 bg-white shadow-lg p-1.5 rounded-full border-2 border-babyPink/50"
        initial={{ scale: 0.9, opacity: 0, y: -20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        whileTap={{ scale: 0.95 }}
      >
        <button
          onClick={() => setMode('yoga')}
          className={`relative z-10 flex items-center gap-2 px-4 py-2.5 rounded-full transition-all ${
            mode === 'yoga' 
              ? 'text-white' 
              : 'text-pink/60 hover:text-pink'
          }`}
        >
          {mode === 'yoga' && (
            <motion.div
              layoutId="modeIndicator"
              className="absolute inset-0 bg-gradient-to-r from-pink to-babyPink rounded-full shadow-md"
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
          )}
          <span className="relative z-10 flex items-center gap-2">
            {mode === 'yoga' ? (
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
              >
                <Sparkles className="w-4 h-4" />
              </motion.div>
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            <span className="text-sm font-semibold">Yoga</span>
          </span>
        </button>

        <button
          onClick={() => setMode('game')}
          className={`relative z-10 flex items-center gap-2 px-4 py-2.5 rounded-full transition-all ${
            mode === 'game' 
              ? 'text-white' 
              : 'text-pink/60 hover:text-pink'
          }`}
        >
          {mode === 'game' && (
            <motion.div
              layoutId="modeIndicator"
              className="absolute inset-0 bg-gradient-to-r from-pink to-blossom rounded-full shadow-md"
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
          )}
          <span className="relative z-10 flex items-center gap-2">
            {mode === 'game' ? (
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.6 }}
              >
                <Heart className="w-4 h-4 fill-current" />
              </motion.div>
            ) : (
              <Heart className="w-4 h-4" />
            )}
            <span className="text-sm font-semibold">Game</span>
          </span>
        </button>

        <motion.div
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-pink/30 rounded-full"
          animate={{ 
            x: mode === 'yoga' ? -28 : 28,
          }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </motion.div>
    </div>
  );
}

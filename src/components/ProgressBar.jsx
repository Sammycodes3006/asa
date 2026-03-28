import React from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { Star } from 'lucide-react';

export default function ProgressBar() {
  const { state } = useGame();
  const { progress } = state;

  const levels = [0, 100, 250, 450, 700, 1000, 1400, 1900, 2500, 3200];
  const currentLevel = progress.level;
  const currentThreshold = levels[Math.min(currentLevel - 1, levels.length - 1)] || 0;
  const nextThreshold = levels[Math.min(currentLevel, levels.length - 1)] || 3200;
  const xpInLevel = progress.xp - currentThreshold;
  const xpForLevel = nextThreshold - currentThreshold;
  const progressPercent = Math.min((xpInLevel / xpForLevel) * 100, 100);

  return (
    <div className="bg-surface p-4 rounded-2xl">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center">
            <Star className="w-5 h-5 text-white fill-white" />
          </div>
          <div>
            <p className="text-sm font-medium">Level {currentLevel}</p>
            <p className="text-xs text-slate-400">{progress.xp} XP total</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-mono font-bold text-yellow-400">
            {xpInLevel}/{xpForLevel}
          </p>
          <p className="text-xs text-slate-400">to next level</p>
        </div>
      </div>

      <div className="relative h-3 bg-background rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-purple-500 rounded-full"
        />
        <div className="absolute inset-0 flex justify-evenly">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="w-0.5 h-full bg-background/30" />
          ))}
        </div>
      </div>

      <div className="flex justify-between mt-2">
        {levels.slice(0, 5).map((level, idx) => (
          <span
            key={idx}
            className={`text-xs ${
              progress.xp >= level ? 'text-yellow-400' : 'text-slate-500'
            }`}
          >
            L{idx + 1}
          </span>
        ))}
      </div>
    </div>
  );
}

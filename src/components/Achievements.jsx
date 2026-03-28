import React from 'react';
import { motion } from 'framer-motion';
import { ACHIEVEMENTS } from '../data/gameData';
import { ArrowLeft, Lock, Star } from 'lucide-react';

export default function Achievements({ achievements, onBack }) {
  const unlockedIds = achievements.map(a => a.id);

  const categorizedAchievements = ACHIEVEMENTS.reduce((acc, achievement) => {
    const req = achievement.requirement;
    let category = 'General';

    if (req.type === 'streak') category = 'Streaks';
    else if (req.type === 'zone') category = 'Exploration';
    else if (req.type === 'category') category = 'Mastery';
    else if (req.type === 'poses') category = 'Practice';

    if (!acc[category]) acc[category] = [];
    acc[category].push(achievement);
    return acc;
  }, {});

  return (
    <div className="p-4">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl font-heading font-bold">Achievements</h1>
          <p className="text-sm text-slate-400">{unlockedIds.length}/{ACHIEVEMENTS.length} unlocked</p>
        </div>
      </div>

      <div className="space-y-6">
        {Object.entries(categorizedAchievements).map(([category, items]) => (
          <div key={category}>
            <h3 className="font-heading font-bold mb-3 text-slate-300">{category}</h3>
            <div className="grid grid-cols-2 gap-3">
              {items.map((achievement) => {
                const isUnlocked = unlockedIds.includes(achievement.id);

                return (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`p-4 rounded-2xl text-center transition-all ${
                      isUnlocked
                        ? 'bg-gradient-to-br from-amber-500/20 to-orange-500/20 border-2 border-amber-500/50'
                        : 'bg-surface opacity-60'
                    }`}
                  >
                    <div className={`text-4xl mb-2 ${!isUnlocked && 'grayscale'}`}>
                      {isUnlocked ? achievement.icon : '🔒'}
                    </div>
                    <h4 className="font-heading font-bold text-sm mb-1">{achievement.name}</h4>
                    <p className="text-xs text-slate-400 mb-2">{achievement.description}</p>
                    {isUnlocked ? (
                      <span className="text-xs text-amber-400 flex items-center justify-center gap-1">
                        <Star className="w-3 h-3" /> +{achievement.xpReward} XP
                      </span>
                    ) : (
                      <span className="text-xs text-slate-500">Locked</span>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

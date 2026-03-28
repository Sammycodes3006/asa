import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { ACHIEVEMENTS } from '../data/gameData';
import { Flame, Trophy, Clock, Target, Star, Award, RotateCcw } from 'lucide-react';
import ProgressBar from './ProgressBar';
import PetAvatar from './PetAvatar';
import Achievements from './Achievements';

export default function Profile() {
  const { state, resetGame } = useGame();
  const { progress, stats, achievements, pet, inventory } = state;
  const [showAchievements, setShowAchievements] = useState(false);

  const totalMinutes = Math.round(stats.totalPoses * 0.75);

  const statsData = [
    { icon: <Flame className="w-6 h-6" />, label: 'Current Streak', value: stats.streak, suffix: ' days' },
    { icon: <Target className="w-6 h-6" />, label: 'Total Poses', value: stats.totalPoses },
    { icon: <Star className="w-6 h-6" />, label: 'Total XP', value: progress.xp },
    { icon: <Clock className="w-6 h-6" />, label: 'Practice Time', value: totalMinutes, suffix: ' min' },
  ];

  const categoryStats = [
    { name: 'Balance', icon: '🌊', count: stats.categoryStats.balance, color: 'cyan' },
    { name: 'Flexibility', icon: '🔥', count: stats.categoryStats.flexibility, color: 'orange' },
    { name: 'Strength', icon: '⚡', count: stats.categoryStats.strength, color: 'yellow' },
  ];

  if (showAchievements) {
    return (
      <Achievements
        achievements={achievements}
        onBack={() => setShowAchievements(false)}
      />
    );
  }

  return (
    <div className="p-4">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-heading font-bold mb-2">Your Profile</h1>
        <p className="text-slate-400">Track your yoga journey</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-surface rounded-3xl p-6 mb-6"
      >
        <div className="flex items-center gap-4 mb-4">
          <PetAvatar size="lg" />
          <div className="flex-1">
            <h2 className="font-heading font-bold text-xl">{state.user.name}</h2>
            <p className="text-slate-400">Level {progress.level} Yogi</p>
          </div>
          <div className="bg-background px-4 py-2 rounded-xl text-center">
            <p className="text-xs text-slate-400">Streak</p>
            <p className="font-mono font-bold text-orange-400 flex items-center justify-center gap-1">
              <Flame className="w-4 h-4" /> {stats.streak}
            </p>
          </div>
        </div>

        <ProgressBar />
      </motion.div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {statsData.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="bg-surface p-4 rounded-2xl"
          >
            <div className={`w-10 h-10 rounded-xl mb-2 flex items-center justify-center ${
              stat.label.includes('Streak') ? 'bg-orange-500/20 text-orange-400' :
              stat.label.includes('Poses') ? 'bg-green-500/20 text-green-400' :
              stat.label.includes('XP') ? 'bg-yellow-500/20 text-yellow-400' :
              'bg-blue-500/20 text-blue-400'
            }`}>
              {stat.icon}
            </div>
            <p className="text-2xl font-mono font-bold">{stat.value}{stat.suffix || ''}</p>
            <p className="text-xs text-slate-400">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="mb-6">
        <h3 className="font-heading font-bold mb-3">Pose Categories</h3>
        <div className="flex gap-3">
          {categoryStats.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + idx * 0.05 }}
              className={`flex-1 p-3 rounded-xl text-center ${
                cat.color === 'cyan' ? 'bg-cyan-500/20' :
                cat.color === 'orange' ? 'bg-orange-500/20' :
                'bg-yellow-500/20'
              }`}
            >
              <span className="text-2xl">{cat.icon}</span>
              <p className="font-mono font-bold mt-1">{cat.count}</p>
              <p className="text-xs text-slate-400">{cat.name}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        onClick={() => setShowAchievements(true)}
        className="w-full bg-surface p-4 rounded-2xl flex items-center justify-between mb-4"
      >
        <div className="flex items-center gap-3">
          <Award className="w-6 h-6 text-purple-400" />
          <div className="text-left">
            <p className="font-heading font-bold">Achievements</p>
            <p className="text-sm text-slate-400">{achievements.length}/{ACHIEVEMENTS.length} unlocked</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {achievements.slice(0, 3).map((a, i) => (
              <span key={a.id} className="text-xl bg-background rounded-full w-8 h-8 flex items-center justify-center">
                {a.icon}
              </span>
            ))}
          </div>
          <span className="text-slate-400">→</span>
        </div>
      </motion.button>

      <div className="bg-surface p-4 rounded-2xl">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-heading font-bold flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" /> Inventory
          </h3>
        </div>
        <div className="flex gap-4">
          <div className="flex-1 bg-background p-3 rounded-xl text-center">
            <p className="text-2xl font-mono font-bold text-amber-400">{inventory.coins}</p>
            <p className="text-xs text-slate-400">Coins</p>
          </div>
          <div className="flex-1 bg-background p-3 rounded-xl text-center">
            <p className="text-2xl font-mono font-bold text-purple-400">{inventory.items.length}</p>
            <p className="text-xs text-slate-400">Items</p>
          </div>
          <div className="flex-1 bg-background p-3 rounded-xl text-center">
            <p className="text-2xl font-mono font-bold text-green-400">{progress.completedZones.length}</p>
            <p className="text-xs text-slate-400">Zones</p>
          </div>
        </div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        onClick={resetGame}
        className="w-full mt-6 py-3 text-slate-400 text-sm flex items-center justify-center gap-2 hover:text-red-400 transition-colors"
      >
        <RotateCcw className="w-4 h-4" /> Reset Progress
      </motion.button>
    </div>
  );
}

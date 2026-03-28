import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { SHOP_ITEMS, DAILY_REWARDS } from '../data/gameData';
import { Gift, Coins, Sparkles, ShoppingBag, ArrowLeft } from 'lucide-react';

export default function Rewards() {
  const { state, claimDailyReward } = useGame();
  const { inventory, dailyReward } = state;
  const [showShop, setShowShop] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [selectedReward, setSelectedReward] = useState(null);

  const today = new Date().toDateString();
  const canClaim = dailyReward.lastClaimed !== today;
  const dayIndex = dailyReward.streak % 7;

  const handleClaim = () => {
    setSpinning(true);
    setTimeout(() => {
      claimDailyReward();
      setSpinning(false);
      setSelectedReward(DAILY_REWARDS[dayIndex]);
    }, 2000);
  };

  const nextReward = DAILY_REWARDS[(dailyReward.streak + 1) % 7];

  return (
    <div className="p-4">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-heading font-bold mb-2">Rewards</h1>
        <p className="text-slate-400">Claim daily rewards and shop for items</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl p-6 mb-6 border border-purple-500/30"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading font-bold flex items-center gap-2">
            <Gift className="w-5 h-5 text-pink-400" /> Daily Reward
          </h2>
          <span className="text-sm text-slate-400">Day {dailyReward.streak + 1}</span>
        </div>

        {canClaim ? (
          <div className="text-center">
            <motion.div
              animate={spinning ? { rotate: 360 } : {}}
              transition={spinning ? { duration: 2, ease: 'easeOut' } : {}}
              className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-6xl"
            >
              {spinning ? '?' : DAILY_REWARDS[dayIndex].emoji}
            </motion.div>
            <p className="text-slate-300 mb-4">
              Spin to win {DAILY_REWARDS[dayIndex].amount} {DAILY_REWARDS[dayIndex].type}!
            </p>
            <button
              onClick={handleClaim}
              disabled={spinning}
              className="bg-gradient-to-r from-pink-500 to-purple-500 px-8 py-3 rounded-2xl font-bold disabled:opacity-50"
            >
              {spinning ? 'Spinning...' : 'Claim Reward'}
            </button>
          </div>
        ) : (
          <div className="text-center py-4">
            <div className="text-5xl mb-4">🎉</div>
            <p className="text-slate-300 mb-4">Come back tomorrow for more rewards!</p>
            <p className="text-sm text-slate-400">Next reward: {nextReward.emoji} {nextReward.amount} {nextReward.type}</p>
          </div>
        )}

        <div className="flex justify-center gap-2 mt-4">
          {DAILY_REWARDS.map((reward, idx) => (
            <div
              key={idx}
              className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${
                idx === dayIndex && canClaim
                  ? 'bg-yellow-500 ring-2 ring-yellow-300 animate-pulse'
                  : idx < dayIndex || !canClaim
                    ? 'bg-green-500/30'
                    : 'bg-surface'
              }`}
            >
              {idx < dayIndex || (!canClaim && idx === dayIndex) ? '✓' : reward.emoji}
            </div>
          ))}
        </div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={() => setShowShop(!showShop)}
        className="w-full bg-surface p-4 rounded-2xl flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <ShoppingBag className="w-6 h-6 text-amber-400" />
          <div className="text-left">
            <p className="font-heading font-bold">Item Shop</p>
            <p className="text-sm text-slate-400">Spend your coins!</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Coins className="w-5 h-5 text-amber-400" />
          <span className="font-mono font-bold">{inventory.coins}</span>
        </div>
      </motion.button>

      {showShop && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="grid grid-cols-2 gap-3 mt-4"
        >
          {SHOP_ITEMS.map((item) => (
            <div key={item.id} className="bg-surface p-4 rounded-2xl text-center">
              <div className="text-4xl mb-2">{item.emoji}</div>
              <h4 className="font-medium text-sm">{item.name}</h4>
              <p className="text-xs text-slate-400 mb-2">{item.type}</p>
              <button
                disabled={inventory.coins < item.price}
                className={`px-4 py-1 rounded-full text-sm flex items-center justify-center gap-1 mx-auto ${
                  inventory.coins >= item.price
                    ? 'bg-amber-500 text-white'
                    : 'bg-slate-600 text-slate-400 cursor-not-allowed'
                }`}
              >
                <Coins className="w-3 h-3" /> {item.price}
              </button>
            </div>
          ))}
        </motion.div>
      )}

      <div className="mt-6 bg-surface p-4 rounded-2xl">
        <h3 className="font-heading font-bold mb-3 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-yellow-400" /> Bonus Rewards
        </h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-3 bg-background rounded-xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🔥</span>
              <div>
                <p className="font-medium">3-Day Streak Bonus</p>
                <p className="text-xs text-slate-400">+50 XP</p>
              </div>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs ${
              state.stats.streak >= 3 ? 'bg-green-500 text-white' : 'bg-slate-600 text-slate-400'
            }`}>
              {state.stats.streak >= 3 ? 'Claimed!' : 'Locked'}
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-background rounded-xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">⭐</span>
              <div>
                <p className="font-medium">Week Warrior</p>
                <p className="text-xs text-slate-400">+100 XP + Special Pet</p>
              </div>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs ${
              state.stats.streak >= 7 ? 'bg-green-500 text-white' : 'bg-slate-600 text-slate-400'
            }`}>
              {state.stats.streak >= 7 ? 'Claimed!' : 'Locked'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

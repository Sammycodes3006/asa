import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { Star, Coins, Flame, Trophy } from 'lucide-react';

export default function Notification() {
  const { state } = useGame();
  const { notifications } = state;

  useEffect(() => {
    if (notifications.length > 0) {
      const timer = setTimeout(() => {
        // Remove oldest notification after 3 seconds
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [notifications]);

  const getIcon = (type) => {
    switch (type) {
      case 'reward':
        return <Star className="w-4 h-4 text-yellow-400" />;
      case 'streak':
        return <Flame className="w-4 h-4 text-orange-400" />;
      case 'zone':
        return <Trophy className="w-4 h-4 text-purple-400" />;
      case 'achievement':
        return <Trophy className="w-4 h-4 text-amber-400" />;
      case 'daily':
        return <Coins className="w-4 h-4 text-amber-400" />;
      default:
        return <Star className="w-4 h-4" />;
    }
  };

  return (
    <div className="fixed top-4 right-4 left-4 z-40 flex flex-col items-end gap-2 pointer-events-none">
      <AnimatePresence>
        {notifications.slice(-3).map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 100, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="bg-surface/95 backdrop-blur-sm border border-slate-700/50 px-4 py-3 rounded-2xl flex items-center gap-3 shadow-lg pointer-events-auto max-w-xs"
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10">
              {notification.icon}
            </div>
            <p className="text-sm font-medium">{notification.message}</p>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

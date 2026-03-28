import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const COLORS = ['#7C3AED', '#10B981', '#F59E0B', '#EC4899', '#06B6D4', '#F97316'];
const EMOJIS = ['✨', '⭐', '🌟', '💫', '🎉', '🎊'];

export default function Confetti() {
  const particles = useMemo(() => {
    return Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: Math.random() * 1 + 1,
      size: Math.random() * 10 + 5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      rotation: Math.random() * 360,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{ x: `${particle.x}%`, y: -20, rotate: 0, opacity: 1 }}
          animate={{
            y: '100vh',
            rotate: particle.rotation + 720,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            ease: 'linear',
          }}
          className="absolute"
          style={{
            fontSize: particle.size,
            color: particle.color,
          }}
        >
          {particle.emoji}
        </motion.div>
      ))}
    </div>
  );
}

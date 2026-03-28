import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="fixed top-4 left-4 z-50">
      <motion.button
        onClick={toggleTheme}
        className="relative w-16 h-16 rounded-full bg-white shadow-lg border-2 border-babyPink/50 overflow-hidden"
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.05 }}
      >
        <motion.div
          className="absolute inset-0"
          initial={false}
          animate={{
            background: isDark 
              ? ['linear-gradient(135deg, #FF69B4 0%, #C2185B 100%)'] 
              : ['linear-gradient(135deg, #FFFFFF 0%, #FFF5F7 100%)']
          }}
          transition={{ duration: 0.5 }}
        />

        <motion.div
          className="absolute inset-1 rounded-full flex items-center justify-center"
          initial={false}
          animate={{
            background: isDark ? '#1E1033' : '#FFE4EC',
          }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            initial={false}
            animate={{
              scale: isDark ? 1 : 0,
              rotate: isDark ? 180 : 0,
              opacity: isDark ? 1 : 0,
            }}
            transition={{ duration: 0.3 }}
            className="absolute"
          >
            <Moon className="w-6 h-6 text-pink-300" />
          </motion.div>

          <motion.div
            initial={false}
            animate={{
              scale: isDark ? 0 : 1,
              rotate: isDark ? -180 : 0,
              opacity: isDark ? 0 : 1,
            }}
            transition={{ duration: 0.3 }}
            className="absolute"
          >
            <Sun className="w-6 h-6 text-pink-500" />
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-yellow-300 to-pink-300 flex items-center justify-center shadow-md"
          animate={{
            scale: isDark ? 0 : 1,
            opacity: isDark ? 0 : 1,
          }}
          transition={{ duration: 0.3 }}
        >
          <span className="text-xs">✨</span>
        </motion.div>

        <motion.div
          className="absolute -bottom-1 -left-1 w-4 h-4 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center shadow-md"
          animate={{
            scale: isDark ? 1 : 0,
            opacity: isDark ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          <span className="text-xs">⭐</span>
        </motion.div>

        <motion.div
          className="absolute inset-0 rounded-full"
          animate={{
            boxShadow: isDark 
              ? ['0 0 20px rgba(255, 105, 180, 0.5)', '0 0 40px rgba(255, 105, 180, 0.8)'] 
              : ['0 0 10px rgba(255, 105, 180, 0.2)', '0 0 20px rgba(255, 105, 180, 0.4)']
          }}
          transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
        />
      </motion.button>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-2 text-center"
      >
        <p className="text-xs font-medium text-pink-500">
          {isDark ? 'Dark' : 'Light'}
        </p>
      </motion.div>
    </div>
  );
}

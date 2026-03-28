import React from 'react';
import { motion } from 'framer-motion';

export default function AnimatedPose({ poseId, category, isActive = false }) {
  const getPoseAnimation = () => {
    switch (poseId) {
      case 'mountain':
        return <MountainPose isActive={isActive} />;
      case 'tree':
        return <TreePose isActive={isActive} />;
      case 'warrior1':
        return <WarriorPose isActive={isActive} />;
      case 'warrior2':
        return <Warrior2Pose isActive={isActive} />;
      case 'warrior3':
        return <Warrior3Pose isActive={isActive} />;
      case 'chair':
        return <ChairPose isActive={isActive} />;
      case 'triangle':
        return <TrianglePose isActive={isActive} />;
      case 'crow':
        return <CrowPose isActive={isActive} />;
      case 'headstand':
        return <HeadstandPose isActive={isActive} />;
      case 'lotus':
        return <LotusPose isActive={isActive} />;
      case 'downdog':
        return <DownDogPose isActive={isActive} />;
      case 'cobra':
        return <CobraPose isActive={isActive} />;
      default:
        return <DefaultPose isActive={isActive} category={category} />;
    }
  };

  return (
    <div className="w-full h-64 relative flex items-center justify-center">
      {getPoseAnimation()}
    </div>
  );
}

function MountainPose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { y: [0, -5, 0] } : {}}
      transition={{ duration: 3, repeat: Infinity }}
    >
      <svg width="120" height="200" viewBox="0 0 120 200" className="drop-shadow-lg">
        <motion.circle
          cx="60" cy="30" r="20"
          fill="#FCD34D"
          animate={isActive ? { scale: [1, 1.05, 1] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.g
          animate={isActive ? { y: [0, -2, 0] } : {}}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <line x1="60" y1="50" x2="60" y2="120" stroke="#8B5CF6" strokeWidth="8" strokeLinecap="round" />
          <line x1="60" y1="70" x2="30" y2="100" stroke="#8B5CF6" strokeWidth="6" strokeLinecap="round" />
          <line x1="60" y1="70" x2="90" y2="100" stroke="#8B5CF6" strokeWidth="6" strokeLinecap="round" />
          <line x1="60" y1="120" x2="40" y2="180" stroke="#8B5CF6" strokeWidth="6" strokeLinecap="round" />
          <line x1="60" y1="120" x2="80" y2="180" stroke="#8B5CF6" strokeWidth="6" strokeLinecap="round" />
        </motion.g>
        {isActive && (
          <motion.circle
            cx="60" cy="30" r="25"
            fill="none"
            stroke="#FCD34D"
            strokeWidth="2"
            animate={{ opacity: [0, 1, 0], scale: [1, 1.5, 1.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </svg>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-3 bg-gradient-to-t from-purple-500/30 to-transparent rounded-full" />
    </motion.div>
  );
}

function TreePose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { x: [-2, 2, -2] } : {}}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg width="140" height="200" viewBox="0 0 140 200" className="drop-shadow-lg">
        <motion.circle
          cx="70" cy="25" r="18"
          fill="#FCD34D"
          animate={isActive ? { scale: [1, 1.05, 1] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.g animate={isActive ? { rotate: [-1, 1, -1] } : {}} transition={{ duration: 4, repeat: Infinity }}>
          <line x1="70" y1="43" x2="70" y2="120" stroke="#10B981" strokeWidth="8" strokeLinecap="round" />
          <line x1="70" y1="60" x2="40" y2="50" stroke="#10B981" strokeWidth="6" strokeLinecap="round" />
          <line x1="70" y1="60" x2="100" y2="40" stroke="#10B981" strokeWidth="6" strokeLinecap="round" />
          <motion.line
            x1="70" y1="120" x2="70" y2="180"
            stroke="#10B981" strokeWidth="7" strokeLinecap="round"
            animate={isActive ? { x1: [70, 72, 70, 68, 70] } : {}}
          />
          <motion.path
            d="M 70 120 Q 90 100 95 80 Q 100 70 105 75"
            fill="none"
            stroke="#10B981" strokeWidth="6" strokeLinecap="round"
            animate={isActive ? { d: ["M 70 120 Q 90 100 95 80 Q 100 70 105 75", "M 70 120 Q 88 100 93 80 Q 98 70 103 75", "M 70 120 Q 90 100 95 80 Q 100 70 105 75"] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.g>
      </svg>
    </motion.div>
  );
}

function WarriorPose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { y: [-3, 0, -3] } : {}}
      transition={{ duration: 2.5, repeat: Infinity }}
    >
      <svg width="160" height="200" viewBox="0 0 160 200" className="drop-shadow-lg">
        <motion.circle
          cx="80" cy="25" r="18"
          fill="#FCD34D"
          animate={isActive ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <motion.g animate={isActive ? { y: [-2, 2, -2] } : {}} transition={{ duration: 2.5, repeat: Infinity }}>
          <line x1="80" y1="43" x2="80" y2="110" stroke="#EC4899" strokeWidth="8" strokeLinecap="round" />
          <line x1="80" y1="55" x2="50" y2="80" stroke="#EC4899" strokeWidth="6" strokeLinecap="round" />
          <line x1="80" y1="55" x2="110" y2="35" stroke="#EC4899" strokeWidth="6" strokeLinecap="round" />
          <line x1="80" y1="110" x2="50" y2="180" stroke="#EC4899" strokeWidth="7" strokeLinecap="round" />
          <line x1="80" y1="110" x2="130" y2="170" stroke="#EC4899" strokeWidth="7" strokeLinecap="round" />
        </motion.g>
        {isActive && (
          <motion.g
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <circle cx="135" cy="30" r="15" fill="#F59E0B" />
            <circle cx="20" cy="75" r="12" fill="#F59E0B" />
          </motion.g>
        )}
      </svg>
    </motion.div>
  );
}

function Warrior2Pose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { rotate: [-1, 1, -1] } : {}}
      transition={{ duration: 3, repeat: Infinity }}
    >
      <svg width="160" height="200" viewBox="0 0 160 200" className="drop-shadow-lg">
        <motion.circle
          cx="80" cy="25" r="18"
          fill="#FCD34D"
          animate={isActive ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <motion.g animate={isActive ? { y: [-3, 3, -3] } : {}} transition={{ duration: 3, repeat: Infinity }}>
          <line x1="80" y1="43" x2="80" y2="110" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" />
          <line x1="80" y1="55" x2="110" y2="75" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
          <line x1="80" y1="55" x2="50" y2="35" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
          <line x1="80" y1="110" x2="40" y2="175" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" />
          <line x1="80" y1="110" x2="120" y2="175" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" />
        </motion.g>
      </svg>
    </motion.div>
  );
}

function Warrior3Pose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { x: [-5, 5, -5] } : {}}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <svg width="180" height="200" viewBox="0 0 180 200" className="drop-shadow-lg">
        <motion.circle
          cx="90" cy="25" r="18"
          fill="#FCD34D"
          animate={isActive ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <motion.g animate={isActive ? { y: [-4, 4, -4] } : {}} transition={{ duration: 2, repeat: Infinity }}>
          <motion.line
            x1="90" y1="43" x2="90" y2="110"
            stroke="#EF4444" strokeWidth="8" strokeLinecap="round"
            animate={isActive ? { x1: [90, 92, 90, 88, 90] } : {}}
          />
          <line x1="90" y1="60" x2="130" y2="90" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
          <line x1="90" y1="60" x2="130" y2="90" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
          <line x1="90" y1="110" x2="150" y2="130" stroke="#EF4444" strokeWidth="7" strokeLinecap="round" />
          <line x1="90" y1="110" x2="50" y2="175" stroke="#EF4444" strokeWidth="7" strokeLinecap="round" />
        </motion.g>
      </svg>
    </motion.div>
  );
}

function ChairPose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { y: [-8, 0, -8] } : {}}
      transition={{ duration: 3, repeat: Infinity }}
    >
      <svg width="140" height="200" viewBox="0 0 140 200" className="drop-shadow-lg">
        <motion.circle
          cx="70" cy="25" r="18"
          fill="#FCD34D"
          animate={isActive ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <motion.g animate={isActive ? { y: [-5, 5, -5] } : {}} transition={{ duration: 3, repeat: Infinity }}>
          <line x1="70" y1="43" x2="70" y2="100" stroke="#6366F1" strokeWidth="8" strokeLinecap="round" />
          <line x1="70" y1="55" x2="40" y2="75" stroke="#6366F1" strokeWidth="6" strokeLinecap="round" />
          <line x1="70" y1="55" x2="100" y2="75" stroke="#6366F1" strokeWidth="6" strokeLinecap="round" />
          <motion.path
            d="M 70 100 L 70 140 L 50 175"
            fill="none"
            stroke="#6366F1" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"
            animate={isActive ? { d: ["M 70 100 L 70 140 L 50 175", "M 70 100 L 70 142 L 50 175", "M 70 100 L 70 140 L 50 175"] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <line x1="70" y1="140" x2="90" y2="175" stroke="#6366F1" strokeWidth="7" strokeLinecap="round" />
        </motion.g>
      </svg>
    </motion.div>
  );
}

function TrianglePose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { rotate: [-2, 2, -2] } : {}}
      transition={{ duration: 4, repeat: Infinity }}
    >
      <svg width="180" height="200" viewBox="0 0 180 200" className="drop-shadow-lg">
        <motion.circle
          cx="140" cy="50" r="18"
          fill="#FCD34D"
          animate={isActive ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.g animate={isActive ? { y: [-3, 3, -3] } : {}} transition={{ duration: 4, repeat: Infinity }}>
          <line x1="140" y1="68" x2="70" y2="140" stroke="#14B8A6" strokeWidth="8" strokeLinecap="round" />
          <line x1="80" y1="110" x2="30" y2="90" stroke="#14B8A6" strokeWidth="6" strokeLinecap="round" />
          <line x1="110" y1="100" x2="140" y2="50" stroke="#14B8A6" strokeWidth="6" strokeLinecap="round" />
          <line x1="70" y1="140" x2="50" y2="180" stroke="#14B8A6" strokeWidth="7" strokeLinecap="round" />
          <line x1="70" y1="140" x2="120" y2="175" stroke="#14B8A6" strokeWidth="7" strokeLinecap="round" />
        </motion.g>
      </svg>
    </motion.div>
  );
}

function CrowPose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { y: [-5, 5, -5] } : {}}
      transition={{ duration: 1.5, repeat: Infinity }}
    >
      <svg width="120" height="200" viewBox="0 0 120 200" className="drop-shadow-lg">
        <motion.circle
          cx="60" cy="70" r="18"
          fill="#FCD34D"
          animate={isActive ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 1, repeat: Infinity }}
        />
        <motion.g animate={isActive ? { y: [-10, 10, -10] } : {}} transition={{ duration: 1.5, repeat: Infinity }}>
          <line x1="60" y1="88" x2="60" y2="140" stroke="#F97316" strokeWidth="8" strokeLinecap="round" />
          <motion.line
            x1="60" y1="100" x2="40" y2="120"
            stroke="#F97316" strokeWidth="6" strokeLinecap="round"
            animate={isActive ? { x1: [40, 42, 40, 38, 40], y1: [120, 118, 120, 122, 120] } : {}}
          />
          <motion.line
            x1="60" y1="100" x2="80" y2="120"
            stroke="#F97316" strokeWidth="6" strokeLinecap="round"
            animate={isActive ? { x1: [80, 82, 80, 78, 80], y1: [120, 118, 120, 122, 120] } : {}}
          />
          <line x1="60" y1="140" x2="50" y2="160" stroke="#F97316" strokeWidth="6" strokeLinecap="round" />
          <line x1="60" y1="140" x2="70" y2="160" stroke="#F97316" strokeWidth="6" strokeLinecap="round" />
        </motion.g>
        {isActive && (
          <motion.g
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <circle cx="60" cy="150" r="30" fill="none" stroke="#F97316" strokeWidth="3" />
          </motion.g>
        )}
      </svg>
    </motion.div>
  );
}

function HeadstandPose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { y: [-3, 3, -3] } : {}}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <svg width="120" height="200" viewBox="0 0 120 200" className="drop-shadow-lg">
        <motion.circle
          cx="60" cy="160" r="18"
          fill="#FCD34D"
          animate={isActive ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <motion.g animate={isActive ? { y: [-15, 15, -15] } : {}} transition={{ duration: 2, repeat: Infinity }}>
          <line x1="60" y1="142" x2="60" y2="70" stroke="#8B5CF6" strokeWidth="8" strokeLinecap="round" />
          <line x1="60" y1="110" x2="35" y2="140" stroke="#8B5CF6" strokeWidth="6" strokeLinecap="round" />
          <line x1="60" y1="110" x2="85" y2="140" stroke="#8B5CF6" strokeWidth="6" strokeLinecap="round" />
          <line x1="60" y1="70" x2="45" y2="30" stroke="#8B5CF6" strokeWidth="6" strokeLinecap="round" />
          <line x1="60" y1="70" x2="75" y2="30" stroke="#8B5CF6" strokeWidth="6" strokeLinecap="round" />
        </motion.g>
        {isActive && (
          <motion.g
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <circle cx="60" cy="170" r="15" fill="#10B981" />
          </motion.g>
        )}
      </svg>
    </motion.div>
  );
}

function LotusPose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { rotate: [-1, 1, -1] } : {}}
      transition={{ duration: 5, repeat: Infinity }}
    >
      <svg width="160" height="200" viewBox="0 0 160 200" className="drop-shadow-lg">
        <motion.circle
          cx="80" cy="35" r="20"
          fill="#FCD34D"
          animate={isActive ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.g animate={isActive ? { y: [-2, 2, -2] } : {}} transition={{ duration: 5, repeat: Infinity }}>
          <line x1="80" y1="55" x2="80" y2="110" stroke="#EC4899" strokeWidth="8" strokeLinecap="round" />
          <line x1="80" y1="65" x2="50" y2="95" stroke="#EC4899" strokeWidth="6" strokeLinecap="round" />
          <line x1="80" y1="65" x2="110" y2="95" stroke="#EC4899" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="80" cy="140" rx="40" ry="25" fill="none" stroke="#EC4899" strokeWidth="5" />
          <motion.ellipse
            cx="80" cy="145" rx="35" ry="20"
            fill="none" stroke="#EC4899" strokeWidth="4"
            animate={isActive ? { rx: [35, 38, 35], ry: [20, 22, 20] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.g>
        {isActive && (
          <>
            <motion.circle
              cx="80" cy="5" r="12"
              fill="none"
              stroke="#FCD34D"
              strokeWidth="3"
              animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.2, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </>
        )}
      </svg>
    </motion.div>
  );
}

function DownDogPose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { y: [-5, 5, -5] } : {}}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <svg width="160" height="200" viewBox="0 0 160 200" className="drop-shadow-lg">
        <motion.circle
          cx="130" cy="60" r="18"
          fill="#FCD34D"
          animate={isActive ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <motion.g animate={isActive ? { y: [-8, 8, -8] } : {}} transition={{ duration: 2, repeat: Infinity }}>
          <motion.path
            d="M 130 78 Q 100 120 60 150"
            fill="none"
            stroke="#10B981" strokeWidth="8" strokeLinecap="round"
            animate={isActive ? { d: ["M 130 78 Q 100 120 60 150", "M 130 78 Q 98 118 58 148", "M 130 78 Q 100 120 60 150"] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <line x1="95" y1="105" x2="85" y2="165" stroke="#10B981" strokeWidth="6" strokeLinecap="round" />
          <line x1="95" y1="105" x2="110" y2="165" stroke="#10B981" strokeWidth="6" strokeLinecap="round" />
        </motion.g>
      </svg>
    </motion.div>
  );
}

function CobraPose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { y: [-3, 3, -3] } : {}}
      transition={{ duration: 2.5, repeat: Infinity }}
    >
      <svg width="160" height="200" viewBox="0 0 160 200" className="drop-shadow-lg">
        <motion.circle
          cx="130" cy="50" r="18"
          fill="#FCD34D"
          animate={isActive ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <motion.g animate={isActive ? { y: [-5, 5, -5] } : {}} transition={{ duration: 2.5, repeat: Infinity }}>
          <motion.path
            d="M 130 68 Q 100 100 70 150"
            fill="none"
            stroke="#F97316" strokeWidth="8" strokeLinecap="round"
            animate={isActive ? { d: ["M 130 68 Q 100 100 70 150", "M 130 68 Q 98 98 68 148", "M 130 68 Q 100 100 70 150"] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <line x1="100" y1="95" x2="90" y2="160" stroke="#F97316" strokeWidth="6" strokeLinecap="round" />
          <line x1="100" y1="95" x2="115" y2="160" stroke="#F97316" strokeWidth="6" strokeLinecap="round" />
        </motion.g>
        {isActive && (
          <motion.g
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <circle cx="70" cy="160" r="25" fill="#F97316" opacity="0.3" />
          </motion.g>
        )}
      </svg>
    </motion.div>
  );
}

function DefaultPose({ isActive, category }) {
  const colors = {
    balance: '#06B6D4',
    flexibility: '#F97316',
    strength: '#EAB308',
    default: '#8B5CF6'
  };
  const color = colors[category] || colors.default;

  return (
    <motion.div
      className="relative"
      animate={isActive ? { y: [-4, 4, -4] } : {}}
      transition={{ duration: 3, repeat: Infinity }}
    >
      <svg width="120" height="200" viewBox="0 0 120 200" className="drop-shadow-lg">
        <motion.circle
          cx="60" cy="30" r="20"
          fill="#FCD34D"
          animate={isActive ? { scale: [1, 1.05, 1] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.g
          animate={isActive ? { y: [-3, 3, -3] } : {}}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <line x1="60" y1="50" x2="60" y2="120" stroke={color} strokeWidth="8" strokeLinecap="round" />
          <line x1="60" y1="70" x2="35" y2="95" stroke={color} strokeWidth="6" strokeLinecap="round" />
          <line x1="60" y1="70" x2="85" y2="95" stroke={color} strokeWidth="6" strokeLinecap="round" />
          <line x1="60" y1="120" x2="45" y2="175" stroke={color} strokeWidth="6" strokeLinecap="round" />
          <line x1="60" y1="120" x2="75" y2="175" stroke={color} strokeWidth="6" strokeLinecap="round" />
        </motion.g>
        {isActive && (
          <motion.circle
            cx="60" cy="30" r="28"
            fill="none"
            stroke={color}
            strokeWidth="2"
            animate={{ opacity: [0, 1, 0], scale: [0.8, 1.3, 1.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </svg>
    </motion.div>
  );
}

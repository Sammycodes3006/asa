import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function AnimatedYogaPose({ poseId, category, isActive = false }) {
  const getPoseComponent = () => {
    switch (poseId) {
      case 'mountain': return <MountainPose isActive={isActive} />;
      case 'tree': return <TreePose isActive={isActive} />;
      case 'warrior1': return <WarriorPose isActive={isActive} category={category} />;
      case 'warrior2': return <Warrior2Pose isActive={isActive} />;
      case 'warrior3': return <Warrior3Pose isActive={isActive} />;
      case 'chair': return <ChairPose isActive={isActive} />;
      case 'triangle': return <TrianglePose isActive={isActive} />;
      case 'crow': return <CrowPose isActive={isActive} />;
      case 'headstand': return <HeadstandPose isActive={isActive} />;
      case 'lotus': return <LotusPose isActive={isActive} />;
      case 'downdog': return <DownDogPose isActive={isActive} />;
      case 'cobra': return <CobraPose isActive={isActive} />;
      default: return <MountainPose isActive={isActive} />;
    }
  };

  return (
    <motion.div 
      className="relative w-full h-full flex items-center justify-center"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      {getPoseComponent()}
      
      {isActive && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.3, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Sparkles className="absolute top-4 right-4 w-6 h-6 text-pink-300" />
          <Sparkles className="absolute bottom-4 left-4 w-6 h-6 text-yellow-300" />
        </motion.div>
      )}
    </motion.div>
  );
}

function MountainPose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { y: [0, -3, 0] } : {}}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg width="200" height="280" viewBox="0 0 200 280" className="drop-shadow-xl">
        <defs>
          <linearGradient id="skinGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFD1DC" />
            <stop offset="100%" stopColor="#FFB6C1" />
          </linearGradient>
          <linearGradient id="hairGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8B4513" />
            <stop offset="100%" stopColor="#654321" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        <motion.g
          animate={isActive ? { y: [0, -2, 0] } : {}}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <ellipse cx="100" cy="55" rx="30" ry="35" fill="url(#hairGradient)" />
          <circle cx="100" cy="60" r="25" fill="url(#skinGradient)" />
          
          <circle cx="92" cy="55" r="3" fill="#4A4A4A">
            <animate attributeName="opacity" values="1;0.5;1" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="108" cy="55" r="3" fill="#4A4A4A">
            <animate attributeName="opacity" values="1;0.5;1" dur="3s" repeatCount="indefinite" />
          </circle>
          
          <path d="M 96 68 Q 100 72 104 68" stroke="#FF69B4" strokeWidth="2" fill="none" />

          <ellipse cx="100" cy="120" rx="25" ry="35" fill="url(#skinGradient)" />
          
          <motion.line x1="100" y1="85" x2="60" y2="110" stroke="url(#skinGradient)" strokeWidth="12" strokeLinecap="round" />
          <motion.line x1="100" y1="85" x2="140" y2="110" stroke="url(#skinGradient)" strokeWidth="12" strokeLinecap="round" />
          <motion.line x1="100" y1="155" x2="75" y2="230" stroke="url(#skinGradient)" strokeWidth="14" strokeLinecap="round" />
          <motion.line x1="100" y1="155" x2="125" y2="230" stroke="url(#skinGradient)" strokeWidth="14" strokeLinecap="round" />
        </motion.g>

        <ellipse cx="100" cy="255" rx="40" ry="8" fill="rgba(255,105,180,0.2)" />

        {isActive && (
          <motion.g filter="url(#glow)">
            <circle cx="100" cy="60" r="35" fill="none" stroke="#FF69B4" strokeWidth="2" opacity="0.5">
              <animate attributeName="r" values="35;45;35" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.5;0;0.5" dur="2s" repeatCount="indefinite" />
            </circle>
          </motion.g>
        )}
      </svg>
    </motion.div>
  );
}

function TreePose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { 
        rotate: [-1, 1, -1],
        y: [0, -2, 0]
      } : {}}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg width="200" height="280" viewBox="0 0 200 280" className="drop-shadow-xl">
        <defs>
          <linearGradient id="treeSkin" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFD1DC" />
            <stop offset="100%" stopColor="#FFB6C1" />
          </linearGradient>
          <linearGradient id="leafGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#98FB98" />
            <stop offset="100%" stopColor="#90EE90" />
          </linearGradient>
        </defs>

        <motion.g>
          <ellipse cx="100" cy="55" rx="30" ry="35" fill="url(#hairGradient)" />
          <circle cx="100" cy="60" r="25" fill="url(#treeSkin)" />
          
          <circle cx="92" cy="55" r="3" fill="#4A4A4A" />
          <circle cx="108" cy="55" r="3" fill="#4A4A4A" />
          <path d="M 96 68 Q 100 72 104 68" stroke="#FF69B4" strokeWidth="2" fill="none" />

          <ellipse cx="100" cy="120" rx="25" ry="35" fill="url(#treeSkin)" />
          
          <motion.line x1="100" y1="85" x2="50" y2="60" stroke="url(#treeSkin)" strokeWidth="12" strokeLinecap="round" />
          <motion.line x1="100" y1="85" x2="150" y2="40" stroke="url(#treeSkin)" strokeWidth="12" strokeLinecap="round" />
          
          <motion.g>
            <ellipse cx="45" cy="55" rx="20" ry="15" fill="url(#leafGrad)" />
            <ellipse cx="155" cy="35" rx="25" ry="20" fill="url(#leafGrad)" />
          </motion.g>
          
          <line x1="100" y1="155" x2="100" y2="230" stroke="url(#treeSkin)" strokeWidth="14" strokeLinecap="round" />
          <motion.line x1="100" y1="155" x2="80" y2="130" stroke="url(#treeSkin)" strokeWidth="12" strokeLinecap="round" />
        </motion.g>

        <ellipse cx="100" cy="255" rx="35" ry="8" fill="rgba(255,105,180,0.2)" />
      </svg>
    </motion.div>
  );
}

function WarriorPose({ isActive, category }) {
  const color = category === 'balance' ? '#98FB98' : category === 'strength' ? '#FFB6C1' : '#FFE066';
  
  return (
    <motion.div
      className="relative"
      animate={isActive ? { 
        y: [0, -3, 0],
        scale: [1, 1.02, 1]
      } : {}}
      transition={{ duration: 3, repeat: Infinity }}
    >
      <svg width="240" height="280" viewBox="0 0 240 280" className="drop-shadow-xl">
        <defs>
          <linearGradient id="warriorSkin" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFD1DC" />
            <stop offset="100%" stopColor="#FFB6C1" />
          </linearGradient>
          <linearGradient id="warriorAura" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>

        <motion.g>
          <ellipse cx="120" cy="55" rx="30" ry="35" fill="url(#hairGradient)" />
          <circle cx="120" cy="60" r="25" fill="url(#warriorSkin)" />
          
          <circle cx="112" cy="55" r="3" fill="#4A4A4A" />
          <circle cx="128" cy="55" r="3" fill="#4A4A4A" />
          <path d="M 116 68 Q 120 73 124 68" stroke="#FF69B4" strokeWidth="2" fill="none" />

          <ellipse cx="120" cy="120" rx="25" ry="35" fill="url(#warriorSkin)" />
          
          <line x1="120" y1="85" x2="80" y2="70" stroke="url(#warriorSkin)" strokeWidth="12" strokeLinecap="round" />
          <line x1="120" y1="85" x2="160" y2="70" stroke="url(#warriorSkin)" strokeWidth="12" strokeLinecap="round" />
          
          <line x1="120" y1="155" x2="60" y2="230" stroke="url(#warriorSkin)" strokeWidth="14" strokeLinecap="round" />
          <line x1="120" y1="155" x2="180" y2="200" stroke="url(#warriorSkin)" strokeWidth="14" strokeLinecap="round" />
        </motion.g>

        {isActive && (
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <ellipse cx="120" cy="150" rx="80" ry="120" fill="none" stroke={color} strokeWidth="3" opacity="0.3">
              <animate attributeName="rx" values="80;90;80" dur="2s" repeatCount="indefinite" />
            </ellipse>
          </motion.g>
        )}

        <ellipse cx="120" cy="255" rx="50" ry="8" fill="rgba(255,105,180,0.2)" />
      </svg>
    </motion.div>
  );
}

function Warrior2Pose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { 
        rotate: [-2, 2, -2],
        y: [0, -2, 0]
      } : {}}
      transition={{ duration: 3.5, repeat: Infinity }}
    >
      <svg width="240" height="280" viewBox="0 0 240 280" className="drop-shadow-xl">
        <motion.g>
          <ellipse cx="120" cy="55" rx="30" ry="35" fill="url(#hairGradient)" />
          <circle cx="120" cy="60" r="25" fill="url(#warriorSkin)" />
          
          <circle cx="112" cy="55" r="3" fill="#4A4A4A" />
          <circle cx="128" cy="55" r="3" fill="#4A4A4A" />
          <path d="M 116 68 Q 120 73 124 68" stroke="#FF69B4" strokeWidth="2" fill="none" />

          <ellipse cx="120" cy="120" rx="25" ry="35" fill="url(#warriorSkin)" />
          
          <line x1="120" y1="90" x2="60" y2="100" stroke="url(#warriorSkin)" strokeWidth="12" strokeLinecap="round" />
          <line x1="120" y1="90" x2="180" y2="100" stroke="url(#warriorSkin)" strokeWidth="12" strokeLinecap="round" />
          
          <line x1="120" y1="155" x2="50" y2="220" stroke="url(#warriorSkin)" strokeWidth="14" strokeLinecap="round" />
          <line x1="120" y1="155" x2="190" y2="220" stroke="url(#warriorSkin)" strokeWidth="14" strokeLinecap="round" />
        </motion.g>

        <ellipse cx="120" cy="255" rx="55" ry="8" fill="rgba(255,105,180,0.2)" />
      </svg>
    </motion.div>
  );
}

function Warrior3Pose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { 
        rotate: [-5, 5, -5],
        x: [-3, 3, -3]
      } : {}}
      transition={{ duration: 2.5, repeat: Infinity }}
    >
      <svg width="260" height="280" viewBox="0 0 260 280" className="drop-shadow-xl">
        <motion.g rotate={-15}>
          <ellipse cx="180" cy="80" rx="30" ry="35" fill="url(#hairGradient)" />
          <circle cx="180" cy="85" r="25" fill="url(#warriorSkin)" />
          
          <circle cx="172" cy="80" r="3" fill="#4A4A4A" />
          <circle cx="188" cy="80" r="3" fill="#4A4A4A" />
          <path d="M 176 93 Q 180 98 184 93" stroke="#FF69B4" strokeWidth="2" fill="none" />

          <ellipse cx="130" cy="140" rx="25" ry="35" fill="url(#warriorSkin)" />
          
          <line x1="145" y1="110" x2="100" y2="130" stroke="url(#warriorSkin)" strokeWidth="12" strokeLinecap="round" />
          <line x1="145" y1="110" x2="200" y2="90" stroke="url(#warriorSkin)" strokeWidth="12" strokeLinecap="round" />
          
          <line x1="155" y1="175" x2="60" y2="180" stroke="url(#warriorSkin)" strokeWidth="14" strokeLinecap="round" />
          <line x1="105" y1="140" x2="90" y2="170" stroke="url(#warriorSkin)" strokeWidth="14" strokeLinecap="round" />
        </motion.g>

        <ellipse cx="60" cy="200" rx="35" ry="8" fill="rgba(255,105,180,0.2)" />
      </svg>
    </motion.div>
  );
}

function ChairPose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { 
        y: [0, -4, 0],
        scale: [1, 1.03, 1]
      } : {}}
      transition={{ duration: 2.5, repeat: Infinity }}
    >
      <svg width="200" height="280" viewBox="0 0 200 280" className="drop-shadow-xl">
        <motion.g>
          <ellipse cx="100" cy="55" rx="30" ry="35" fill="url(#hairGradient)" />
          <circle cx="100" cy="60" r="25" fill="url(#warriorSkin)" />
          
          <circle cx="92" cy="55" r="3" fill="#4A4A4A" />
          <circle cx="108" cy="55" r="3" fill="#4A4A4A" />
          <path d="M 96 68 Q 100 73 104 68" stroke="#FF69B4" strokeWidth="2" fill="none" />

          <ellipse cx="100" cy="120" rx="28" ry="35" fill="url(#warriorSkin)" />
          
          <line x1="100" y1="85" x2="60" y2="100" stroke="url(#warriorSkin)" strokeWidth="12" strokeLinecap="round" />
          <line x1="100" y1="85" x2="140" y2="100" stroke="url(#warriorSkin)" strokeWidth="12" strokeLinecap="round" />
          
          <motion.line x1="100" y1="155" x2="80" y2="190" stroke="url(#warriorSkin)" strokeWidth="14" strokeLinecap="round" />
          <motion.line x1="100" y1="155" x2="120" y2="190" stroke="url(#warriorSkin)" strokeWidth="14" strokeLinecap="round" />
        </motion.g>

        <ellipse cx="100" cy="215" rx="35" ry="8" fill="rgba(255,105,180,0.2)" />
      </svg>
    </motion.div>
  );
}

function TrianglePose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { 
        rotate: [-1, 1, -1],
        y: [0, -2, 0]
      } : {}}
      transition={{ duration: 4, repeat: Infinity }}
    >
      <svg width="260" height="280" viewBox="0 0 260 280" className="drop-shadow-xl">
        <motion.g>
          <ellipse cx="200" cy="80" rx="30" ry="35" fill="url(#hairGradient)" />
          <circle cx="200" cy="85" r="25" fill="url(#warriorSkin)" />
          
          <circle cx="192" cy="80" r="3" fill="#4A4A4A" />
          <circle cx="208" cy="80" r="3" fill="#4A4A4A" />
          <path d="M 196 93 Q 200 98 204 93" stroke="#FF69B4" strokeWidth="2" fill="none" />

          <ellipse cx="150" cy="140" rx="25" ry="35" fill="url(#warriorSkin)" />
          
          <line x1="165" y1="115" x2="220" y2="60" stroke="url(#warriorSkin)" strokeWidth="12" strokeLinecap="round" />
          <line x1="135" y1="115" x2="50" y2="180" stroke="url(#warriorSkin)" strokeWidth="12" strokeLinecap="round" />
          
          <line x1="175" y1="175" x2="240" y2="220" stroke="url(#warriorSkin)" strokeWidth="14" strokeLinecap="round" />
          <line x1="125" y1="175" x2="30" y2="220" stroke="url(#warriorSkin)" strokeWidth="14" strokeLinecap="round" />
        </motion.g>

        <ellipse cx="30" cy="245" rx="35" ry="8" fill="rgba(255,105,180,0.2)" />
      </svg>
    </motion.div>
  );
}

function CrowPose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { 
        y: [0, -5, 0],
        scale: [1, 1.02, 1]
      } : {}}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <svg width="200" height="240" viewBox="0 0 200 240" className="drop-shadow-xl">
        <motion.g>
          <ellipse cx="100" cy="60" rx="30" ry="35" fill="url(#hairGradient)" />
          <circle cx="100" cy="65" r="25" fill="url(#warriorSkin)" />
          
          <circle cx="92" cy="60" r="3" fill="#4A4A4A" />
          <circle cx="108" cy="60" r="3" fill="#4A4A4A" />
          <path d="M 96 73 Q 100 78 104 73" stroke="#FF69B4" strokeWidth="2" fill="none" />

          <ellipse cx="100" cy="125" rx="25" ry="30" fill="url(#warriorSkin)" />
          
          <motion.line x1="100" y1="95" x2="70" y2="120" stroke="url(#warriorSkin)" strokeWidth="12" strokeLinecap="round" />
          <motion.line x1="100" y1="95" x2="130" y2="120" stroke="url(#warriorSkin)" strokeWidth="12" strokeLinecap="round" />
          
          <line x1="100" y1="155" x2="70" y2="190" stroke="url(#warriorSkin)" strokeWidth="14" strokeLinecap="round" />
          <line x1="100" y1="155" x2="130" y2="190" stroke="url(#warriorSkin)" strokeWidth="14" strokeLinecap="round" />
        </motion.g>

        {isActive && (
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ellipse cx="100" cy="100" rx="60" ry="80" fill="none" stroke="#FFB6C1" strokeWidth="2" />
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
      animate={isActive ? { 
        y: [0, -5, 0],
        rotate: [-1, 1, -1]
      } : {}}
      transition={{ duration: 3, repeat: Infinity }}
    >
      <svg width="200" height="280" viewBox="0 0 200 280" className="drop-shadow-xl">
        <motion.g rotate={180}>
          <ellipse cx="100" cy="220" rx="30" ry="35" fill="url(#hairGradient)" />
          <circle cx="100" cy="215" r="25" fill="url(#warriorSkin)" />
          
          <circle cx="92" cy="210" r="3" fill="#4A4A4A" />
          <circle cx="108" cy="210" r="3" fill="#4A4A4A" />
          <path d="M 96 198 Q 100 193 104 198" stroke="#FF69B4" strokeWidth="2" fill="none" />

          <ellipse cx="100" cy="155" rx="25" ry="35" fill="url(#warriorSkin)" />
          
          <line x1="100" y1="185" x2="60" y2="200" stroke="url(#warriorSkin)" strokeWidth="12" strokeLinecap="round" />
          <line x1="100" y1="185" x2="140" y2="200" stroke="url(#warriorSkin)" strokeWidth="12" strokeLinecap="round" />
          
          <line x1="100" y1="120" x2="75" y2="50" stroke="url(#warriorSkin)" strokeWidth="14" strokeLinecap="round" />
          <line x1="100" y1="120" x2="125" y2="50" stroke="url(#warriorSkin)" strokeWidth="14" strokeLinecap="round" />
        </motion.g>

        <ellipse cx="100" cy="245" rx="35" ry="8" fill="rgba(255,105,180,0.2)" />
      </svg>
    </motion.div>
  );
}

function LotusPose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { 
        y: [0, -2, 0],
        scale: [1, 1.01, 1]
      } : {}}
      transition={{ duration: 4, repeat: Infinity }}
    >
      <svg width="240" height="280" viewBox="0 0 240 280" className="drop-shadow-xl">
        <defs>
          <linearGradient id="lotusGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFB6C1" />
            <stop offset="100%" stopColor="#FF69B4" />
          </linearGradient>
        </defs>

        <motion.g>
          <ellipse cx="120" cy="55" rx="30" ry="35" fill="url(#hairGradient)" />
          <circle cx="120" cy="60" r="25" fill="url(#warriorSkin)" />
          
          <circle cx="112" cy="55" r="3" fill="#4A4A4A" />
          <circle cx="128" cy="55" r="3" fill="#4A4A4A" />
          <path d="M 116 68 Q 120 73 124 68" stroke="#FF69B4" strokeWidth="2" fill="none" />

          <ellipse cx="120" cy="120" rx="25" ry="35" fill="url(#warriorSkin)" />
          
          <motion.line x1="120" y1="85" x2="70" y2="70" stroke="url(#warriorSkin)" strokeWidth="12" strokeLinecap="round" />
          <motion.line x1="120" y1="85" x2="170" y2="70" stroke="url(#warriorSkin)" strokeWidth="12" strokeLinecap="round" />
          
          <ellipse cx="100" cy="200" rx="35" ry="20" fill="url(#lotusGrad)" opacity="0.6" />
          <ellipse cx="140" cy="200" rx="35" ry="20" fill="url(#lotusGrad)" opacity="0.6" />
          <ellipse cx="120" cy="210" rx="45" ry="25" fill="url(#lotusGrad)" opacity="0.4" />
        </motion.g>

        {isActive && (
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <circle cx="120" cy="100" r="60" fill="none" stroke="#FFE066" strokeWidth="2" />
            <circle cx="120" cy="100" r="80" fill="none" stroke="#FFB6C1" strokeWidth="1" />
          </motion.g>
        )}
      </svg>
    </motion.div>
  );
}

function DownDogPose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { 
        y: [0, -3, 0],
        rotate: [-1, 1, -1]
      } : {}}
      transition={{ duration: 3, repeat: Infinity }}
    >
      <svg width="280" height="200" viewBox="0 0 280 200" className="drop-shadow-xl">
        <motion.g>
          <ellipse cx="240" cy="60" rx="30" ry="35" fill="url(#hairGradient)" />
          <circle cx="240" cy="65" r="25" fill="url(#warriorSkin)" />
          
          <circle cx="232" cy="60" r="3" fill="#4A4A4A" />
          <circle cx="248" cy="60" r="3" fill="#4A4A4A" />
          <path d="M 236 73 Q 240 78 244 73" stroke="#FF69B4" strokeWidth="2" fill="none" />

          <ellipse cx="180" cy="100" rx="25" ry="30" fill="url(#warriorSkin)" />
          
          <line x1="195" y1="80" x2="240" y2="140" stroke="url(#warriorSkin)" strokeWidth="12" strokeLinecap="round" />
          <line x1="165" y1="80" x2="40" y2="140" stroke="url(#warriorSkin)" strokeWidth="12" strokeLinecap="round" />
          
          <line x1="205" y1="130" x2="240" y2="160" stroke="url(#warriorSkin)" strokeWidth="14" strokeLinecap="round" />
          <line x1="155" y1="130" x2="40" y2="160" stroke="url(#warriorSkin)" strokeWidth="14" strokeLinecap="round" />
        </motion.g>

        <ellipse cx="40" cy="175" rx="30" ry="6" fill="rgba(255,105,180,0.2)" />
      </svg>
    </motion.div>
  );
}

function CobraPose({ isActive }) {
  return (
    <motion.div
      className="relative"
      animate={isActive ? { 
        y: [0, -4, 0],
        scale: [1, 1.02, 1]
      } : {}}
      transition={{ duration: 2.5, repeat: Infinity }}
    >
      <svg width="280" height="220" viewBox="0 0 280 220" className="drop-shadow-xl">
        <defs>
          <linearGradient id="cobraGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#98FB98" />
            <stop offset="100%" stopColor="#90EE90" />
          </linearGradient>
        </defs>

        <motion.g>
          <ellipse cx="220" cy="70" rx="30" ry="35" fill="url(#hairGradient)" />
          <circle cx="220" cy="75" r="25" fill="url(#warriorSkin)" />
          
          <circle cx="212" cy="70" r="3" fill="#4A4A4A" />
          <circle cx="228" cy="70" r="3" fill="#4A4A4A" />
          <path d="M 216 83 Q 220 88 224 83" stroke="#FF69B4" strokeWidth="2" fill="none" />

          <motion.ellipse 
            cx="160" cy="120" rx="40" ry="25" fill="url(#warriorSkin)" 
            animate={isActive ? { scale: [1, 1.03, 1] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          />
          
          <line x1="175" y1="100" x2="220" y2="100" stroke="url(#warriorSkin)" strokeWidth="12" strokeLinecap="round" />
          <line x1="145" y1="100" x2="100" y2="130" stroke="url(#warriorSkin)" strokeWidth="12" strokeLinecap="round" />
          
          <path d="M 200 145 Q 140 170 80 160" stroke="url(#warriorSkin)" strokeWidth="14" strokeLinecap="round" fill="none" />
          
          <ellipse cx="75" cy="165" rx="30" ry="10" fill="url(#warriorSkin)" />
        </motion.g>

        {isActive && (
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ellipse cx="160" cy="120" rx="60" ry="40" fill="none" stroke="#FFB6C1" strokeWidth="2" />
          </motion.g>
        )}

        <ellipse cx="75" cy="180" rx="35" ry="6" fill="rgba(255,105,180,0.2)" />
      </svg>
    </motion.div>
  );
}

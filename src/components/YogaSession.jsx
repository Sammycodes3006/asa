import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { ZONES, POSES } from '../data/gameData';
import { ArrowLeft, Clock, Zap, Trophy, CheckCircle2, Play, RotateCcw } from 'lucide-react';
import Confetti from './Confetti';
import AnimatedYogaPose from './AnimatedYogaPose';

export default function YogaSession({ zoneIndex, stageIndex, onBack, onZoneSelect }) {
  const { state, completePose, completeStage, updateStreak, showCelebration } = useGame();
  const { progress } = state;
  const [currentPoseIndex, setCurrentPoseIndex] = useState(0);
  const [timer, setTimer] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [completedPoses, setCompletedPoses] = useState([]);
  const [showComplete, setShowComplete] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const zone = ZONES[zoneIndex];
  const stage = zone.stages[stageIndex];
  const poses = stage.poses.map(poseId => POSES[poseId]);
  const currentPose = poses[currentPoseIndex];
  const isBossStage = stage.isBoss;

  useEffect(() => {
    if (currentPose && isActive && timer > 0 && !isPaused) {
      const interval = setInterval(() => {
        setTimer(t => t - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else if (timer === 0 && isActive) {
      handlePoseComplete();
    }
  }, [timer, isActive, isPaused, currentPose]);

  const startSession = () => {
    setIsActive(true);
    setTimer(currentPose?.duration || 30);
  };

  const handlePoseComplete = useCallback(() => {
    if (!currentPose || completedPoses.includes(currentPose.name)) return;

    const newCompleted = [...completedPoses, currentPose.name];
    setCompletedPoses(newCompleted);

    completePose(currentPose, isBossStage);
    updateStreak();

    if (newCompleted.length === poses.length) {
      setShowComplete(true);
      setShowConfetti(true);
      completeStage(zoneIndex, stageIndex);

      setTimeout(() => {
        showCelebration({
          type: 'stage',
          title: isBossStage ? 'Zone Boss Defeated!' : 'Stage Complete!',
          message: `You conquered ${stage.name}!`,
          xp: isBossStage ? 50 : 25,
          coins: isBossStage ? 100 : 50,
        });
        setShowConfetti(false);
      }, 2000);
    } else {
      setCurrentPoseIndex(newCompleted.length);
      setTimer(poses[newCompleted.length]?.duration || 30);
    }
  }, [currentPose, completedPoses, poses, isBossStage, zoneIndex, stageIndex, stage]);

  const handleCompletePose = () => {
    if (currentPose) {
      const newCompleted = [...completedPoses, currentPose.name];
      setCompletedPoses(newCompleted);
      completePose(currentPose, isBossStage);
      updateStreak();

      if (newCompleted.length === poses.length) {
        setShowComplete(true);
        setShowConfetti(true);
        completeStage(zoneIndex, stageIndex);

        setTimeout(() => {
          showCelebration({
            type: 'stage',
            title: isBossStage ? 'Zone Boss Defeated!' : 'Stage Complete!',
            message: `You conquered ${stage.name}!`,
            xp: isBossStage ? 50 : 25,
            coins: isBossStage ? 100 : 50,
          });
          setShowConfetti(false);
        }, 2000);
      } else {
        const nextIndex = newCompleted.length;
        setCurrentPoseIndex(nextIndex);
        setTimer(poses[nextIndex]?.duration || 30);
        setIsActive(false);
      }
    }
  };

  const resetSession = () => {
    setCurrentPoseIndex(0);
    setTimer(poses[0]?.duration || 30);
    setCompletedPoses([]);
    setShowComplete(false);
    setIsActive(false);
  };

  const goToNextStage = () => {
    if (stageIndex < zone.stages.length - 1) {
      onZoneSelect(zoneIndex, stageIndex + 1);
      resetSession();
    } else if (zoneIndex < ZONES.length - 1) {
      onZoneSelect(zoneIndex + 1, 0);
      resetSession();
    } else {
      onBack();
    }
  };

  useEffect(() => {
    if (currentPose) {
      setTimer(currentPose.duration);
    }
  }, [currentPoseIndex]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return mins > 0 ? `${mins}:${secs.toString().padStart(2, '0')}` : `${secs}s`;
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'balance': return '🌊';
      case 'flexibility': return '🔥';
      case 'strength': return '⚡';
      default: return '✨';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'balance': return 'from-cyan-500 to-blue-500';
      case 'flexibility': return 'from-orange-500 to-red-500';
      case 'strength': return 'from-yellow-500 to-orange-500';
      default: return 'from-purple-500 to-pink-500';
    }
  };

  return (
    <div className="p-4 min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="text-center">
          <h1 className="font-heading font-bold">{stage.name}</h1>
          <p className="text-sm text-slate-400">{zone.icon} {zone.name}</p>
        </div>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${
          isBossStage ? 'bg-gradient-to-br from-accent to-orange-500 animate-pulse' : 'bg-surface'
        }`}>
          {isBossStage ? '👑' : zone.icon}
        </div>
      </div>

      {showComplete ? (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center py-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 10 }}
            className="text-8xl mb-6"
          >
            {isBossStage ? '🏆' : '🎉'}
          </motion.div>
          <h2 className="text-3xl font-heading font-bold mb-2">
            {isBossStage ? 'Zone Boss Defeated!' : 'Stage Complete!'}
          </h2>
          <p className="text-slate-400 mb-8">You conquered {stage.name}!</p>

          <div className="flex justify-center gap-4 mb-8">
            <div className="bg-surface px-6 py-3 rounded-2xl">
              <p className="text-sm text-slate-400">XP Earned</p>
              <p className="text-2xl font-mono font-bold text-yellow-400">+{isBossStage ? 50 : 25}</p>
            </div>
            <div className="bg-surface px-6 py-3 rounded-2xl">
              <p className="text-sm text-slate-400">Coins Earned</p>
              <p className="text-2xl font-mono font-bold text-amber-400">+{isBossStage ? 100 : 50}</p>
            </div>
          </div>

          <button
            onClick={goToNextStage}
            className="bg-gradient-to-r from-primary to-purple-600 px-8 py-4 rounded-2xl font-heading font-bold text-lg"
          >
            {stageIndex < zone.stages.length - 1 ? 'Next Stage →' : zoneIndex < ZONES.length - 1 ? 'Next Zone →' : 'Back to Map'}
          </button>
        </motion.div>
      ) : (
        <>
          <div className="flex justify-center gap-2 mb-6">
            {poses.map((pose, idx) => (
              <motion.div
                key={pose.name}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className={`w-16 h-16 rounded-xl flex flex-col items-center justify-center transition-all ${
                  completedPoses.includes(pose.name)
                    ? 'bg-green-500/30 scale-95'
                    : idx === currentPoseIndex
                      ? 'bg-primary scale-110 ring-2 ring-primary ring-offset-2 ring-offset-background'
                      : 'bg-surface'
                }`}
              >
                {completedPoses.includes(pose.name) ? (
                  <>
                    <CheckCircle2 className="w-6 h-6 text-green-400" />
                    <span className="text-xs text-green-400 mt-1">Done</span>
                  </>
                ) : (
                  <>
                    <span className="text-2xl">{pose.icon}</span>
                    <span className="text-xs text-slate-400 mt-1">{pose.duration}s</span>
                  </>
                )}
              </motion.div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentPose?.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-6"
            >
              <div className={`bg-gradient-to-br ${getCategoryColor(currentPose?.category)} p-1 rounded-3xl`}>
                <div className="bg-background rounded-3xl p-6 text-center">
                  <AnimatedYogaPose 
                    poseId={currentPose?.id} 
                    category={currentPose?.category}
                    isActive={isActive && timer > 0}
                  />
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <span className="text-4xl">{currentPose?.icon}</span>
                    <h2 className="text-2xl font-heading font-bold">{currentPose?.name}</h2>
                  </div>
                  <p className="text-sm text-slate-400 mb-2">{currentPose?.sanskrit}</p>
                  <p className="text-slate-300 text-sm mb-3">{currentPose?.description}</p>

                  <div className="flex justify-center gap-4">
                    <span className="bg-surface px-3 py-1 rounded-full text-sm">
                      {getCategoryIcon(currentPose?.category)} {currentPose?.category}
                    </span>
                    <span className="bg-surface px-3 py-1 rounded-full text-sm font-mono">
                      ⏱️ {currentPose?.duration}s
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {!isActive ? (
            <div className="flex flex-col items-center gap-4">
              <div className="relative w-40 h-40">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-gradient-to-br from-primary to-purple-600 rounded-full opacity-20"
                />
                <div className="absolute inset-2 bg-background rounded-full flex items-center justify-center">
                  <span className="text-5xl font-mono font-bold">{formatTime(timer)}</span>
                </div>
              </div>
              <button
                onClick={startSession}
                className="bg-gradient-to-r from-primary to-purple-600 px-8 py-4 rounded-2xl font-heading font-bold text-lg flex items-center gap-2"
              >
                <Play className="w-6 h-6" /> Start Timer
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-6">
              <div className="relative w-48 h-48">
                <svg className="w-full h-full -rotate-90">
                  <circle
                    cx="50%"
                    cy="50%"
                    r="45%"
                    stroke="#334155"
                    strokeWidth="8"
                    fill="none"
                  />
                  <motion.circle
                    cx="50%"
                    cy="50%"
                    r="45%"
                    stroke="url(#gradient)"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={2 * Math.PI * 45}
                    strokeDashoffset={2 * Math.PI * 45 * (1 - timer / currentPose?.duration)}
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#7C3AED" />
                      <stop offset="100%" stopColor="#EC4899" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.span
                    key={timer}
                    initial={{ scale: 1.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-5xl font-mono font-bold"
                  >
                    {timer}
                  </motion.span>
                </div>
              </div>

              <p className="text-slate-400 text-center">
                {timer > 0 ? 'Hold the pose...' : 'Time to complete!'}
              </p>

              <div className="flex gap-4">
                <button
                  onClick={() => setIsPaused(!isPaused)}
                  className="bg-surface px-6 py-3 rounded-xl font-medium"
                >
                  {isPaused ? 'Resume' : 'Pause'}
                </button>
                <button
                  onClick={handleCompletePose}
                  className="bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-3 rounded-xl font-bold flex items-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5" /> Complete
                </button>
              </div>

              <button
                onClick={resetSession}
                className="text-slate-400 text-sm flex items-center gap-1"
              >
                <RotateCcw className="w-4 h-4" /> Reset Session
              </button>
            </div>
          )}
        </>
      )}

      {showConfetti && <Confetti />}
    </div>
  );
}

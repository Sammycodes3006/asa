import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { ZONES, ACHIEVEMENTS, PETS, SHOP_ITEMS, DAILY_REWARDS, getLevelFromXP, getEvolutionStage } from '../data/gameData';

const GameContext = createContext();

const initialState = {
  user: {
    name: 'Yogi',
    avatar: '🧘‍♀️',
  },
  progress: {
    xp: 0,
    level: 1,
    currentZone: 0,
    currentStage: 0,
    completedPoses: [],
    completedZones: [],
    completedStages: [],
  },
  pet: {
    type: 'fox',
    accessories: [],
    mood: 'happy',
  },
  stats: {
    streak: 0,
    lastPracticeDate: null,
    totalSessions: 0,
    totalPoses: 0,
    totalMinutes: 0,
    categoryStats: { balance: 0, flexibility: 0, strength: 0 },
  },
  inventory: {
    coins: 100,
    items: [],
  },
  achievements: [],
  dailyReward: {
    lastClaimed: null,
    streak: 0,
    canClaim: false,
  },
  notifications: [],
  showCelebration: false,
  celebrationData: null,
};

const STORAGE_KEY = 'yogaquest_save';

function gameReducer(state, action) {
  switch (action.type) {
    case 'LOAD_SAVE':
      return { ...action.payload, notifications: [], showCelebration: false };

    case 'ADD_XP': {
      const newXP = state.progress.xp + action.payload.amount;
      const newLevel = getLevelFromXP(newXP);
      return {
        ...state,
        progress: { ...state.progress, xp: newXP, level: newLevel },
      };
    }

    case 'ADD_COINS':
      return {
        ...state,
        inventory: { ...state.inventory, coins: state.inventory.coins + action.payload.amount },
      };

    case 'SPEND_COINS': {
      if (state.inventory.coins < action.payload.amount) return state;
      return {
        ...state,
        inventory: { ...state.inventory, coins: state.inventory.coins - action.payload.amount },
      };
    }

    case 'COMPLETE_POSE': {
      const poseData = action.payload;
      const newCompletedPoses = [...state.progress.completedPoses, poseData.id];
      const newTotalPoses = state.stats.totalPoses + 1;
      const newCategoryStats = {
        ...state.stats.categoryStats,
        [poseData.category]: state.stats.categoryStats[poseData.category] + 1,
      };

      let xpGained = 10;
      if (poseData.isBoss) xpGained = 30;
      else if (poseData.difficulty >= 2) xpGained = 15;

      let coinsGained = 5;
      if (poseData.isBoss) coinsGained = 25;
      else if (poseData.difficulty >= 2) coinsGained = 10;

      return {
        ...state,
        progress: { ...state.progress, completedPoses: newCompletedPoses },
        stats: { ...state.stats, totalPoses: newTotalPoses, categoryStats: newCategoryStats },
        inventory: { ...state.inventory, coins: state.inventory.coins + coinsGained },
        notifications: [
          ...state.notifications,
          { id: Date.now(), type: 'reward', message: `+${xpGained} XP`, icon: '⭐' },
          { id: Date.now() + 1, type: 'reward', message: `+${coinsGained} coins`, icon: '🪙' },
        ],
      };
    }

    case 'COMPLETE_STAGE': {
      const { zoneIndex, stageIndex } = action.payload;
      const stageId = ZONES[zoneIndex].stages[stageIndex].id;
      if (state.progress.completedStages.includes(stageId)) return state;

      const newCompletedStages = [...state.progress.completedStages, stageId];
      const isZoneComplete = ZONES[zoneIndex].stages.every((s, i) =>
        i === stageIndex ? true : state.progress.completedStages.includes(s.id)
      );

      let newZone = state.progress.currentZone;
      let newStage = state.progress.currentStage;

      if (isZoneComplete) {
        const newCompletedZones = [...state.progress.completedZones, ZONES[zoneIndex].id];
        newZone = Math.min(zoneIndex + 1, ZONES.length - 1);
        newStage = 0;
        return {
          ...state,
          progress: { ...state.progress, completedStages: newCompletedStages, completedZones: newCompletedZones, currentZone: newZone, currentStage: newStage },
          notifications: [...state.notifications, { id: Date.now(), type: 'zone', message: `Zone Complete: ${ZONES[zoneIndex].name}!`, icon: ZONES[zoneIndex].icon }],
        };
      }

      newStage = stageIndex + 1;
      return {
        ...state,
        progress: { ...state.progress, completedStages: newCompletedStages, currentZone: newZone, currentStage: newStage },
      };
    }

    case 'UPDATE_STREAK': {
      const today = new Date().toDateString();
      const lastPractice = state.stats.lastPracticeDate;
      let newStreak = state.stats.streak;

      if (lastPractice) {
        const lastDate = new Date(lastPractice);
        const todayDate = new Date(today);
        const diffDays = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24));

        if (diffDays === 0) {
          return state;
        } else if (diffDays === 1) {
          newStreak = state.stats.streak + 1;
        } else {
          newStreak = 1;
        }
      } else {
        newStreak = 1;
      }

      return {
        ...state,
        stats: { ...state.stats, streak: newStreak, lastPracticeDate: today },
        notifications: [...state.notifications, { id: Date.now(), type: 'streak', message: `${newStreak} day streak!`, icon: '🔥' }],
      };
    }

    case 'CLAIM_DAILY_REWARD': {
      const lastClaimed = state.dailyReward.lastClaimed;
      const today = new Date().toDateString();
      if (lastClaimed === today) return state;

      const lastDate = lastClaimed ? new Date(lastClaimed) : null;
      const todayDate = new Date(today);
      let dayIndex = 0;

      if (lastDate) {
        const diffDays = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          dayIndex = (state.dailyReward.streak % 7);
        } else if (diffDays > 1) {
          dayIndex = 0;
        } else {
          return state;
        }
      }

      const reward = DAILY_REWARDS[dayIndex];
      let newState = {
        ...state,
        dailyReward: { lastClaimed: today, streak: state.dailyReward.streak + 1, canClaim: false },
        notifications: [...state.notifications, { id: Date.now(), type: 'daily', message: `Daily Reward: ${reward.amount} ${reward.type}!`, icon: reward.emoji }],
      };

      if (reward.type === 'coins') {
        newState.inventory = { ...newState.inventory, coins: newState.inventory.coins + reward.amount };
      } else {
        newState.progress = { ...newState.progress, xp: newState.progress.xp + reward.amount };
      }

      return newState;
    }

    case 'PURCHASE_ITEM': {
      const item = action.payload;
      if (state.inventory.coins < item.price) return state;
      if (state.inventory.items.some(i => i.id === item.id)) return state;

      return {
        ...state,
        inventory: {
          ...state.inventory,
          coins: state.inventory.coins - item.price,
          items: [...state.inventory.items, item],
        },
        pet: item.type === 'accessory'
          ? { ...state.pet, accessories: [...state.pet.accessories, item.slot] }
          : state.pet,
      };
    }

    case 'UNLOCK_PET': {
      const pet = action.payload;
      if (state.inventory.coins < pet.basePrice) return state;
      if (state.inventory.items.some(i => i.id === pet.id)) return state;

      return {
        ...state,
        inventory: {
          ...state.inventory,
          coins: state.inventory.coins - pet.basePrice,
          items: [...state.inventory.items, { id: pet.id, type: 'pet', ...pet }],
        },
      };
    }

    case 'SELECT_PET':
      return {
        ...state,
        pet: { ...state.pet, type: action.payload },
      };

    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [...state.notifications, { id: Date.now(), ...action.payload }],
      };

    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload),
      };

    case 'SHOW_CELEBRATION':
      return {
        ...state,
        showCelebration: true,
        celebrationData: action.payload,
      };

    case 'HIDE_CELEBRATION':
      return {
        ...state,
        showCelebration: false,
        celebrationData: null,
      };

    case 'RESET_GAME':
      localStorage.removeItem(STORAGE_KEY);
      return { ...initialState };

    case 'UNLOCK_ACHIEVEMENT': {
      const achievement = action.payload;
      if (state.achievements.some(a => a.id === achievement.id)) return state;

      return {
        ...state,
        achievements: [...state.achievements, achievement],
        progress: { ...state.progress, xp: state.progress.xp + achievement.xpReward },
        notifications: [...state.notifications, { id: Date.now(), type: 'achievement', message: `Achievement: ${achievement.name}!`, icon: achievement.icon }],
      };
    }

    default:
      return state;
  }
}

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const today = new Date().toDateString();
        const canClaim = parsed.dailyReward?.lastClaimed !== today;
        dispatch({ type: 'LOAD_SAVE', payload: { ...parsed, dailyReward: { ...parsed.dailyReward, canClaim } } });
      } catch (e) {
        console.error('Failed to load save:', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    const today = new Date().toDateString();
    const canClaim = state.dailyReward.lastClaimed !== today;
    if (canClaim && state.stats.totalPoses > 0) {
      dispatch({ type: 'CLAIM_DAILY_REWARD' });
    }
  }, []);

  useEffect(() => {
    ACHIEVEMENTS.forEach(achievement => {
      if (state.achievements.some(a => a.id === achievement.id)) return;

      let unlocked = false;
      const req = achievement.requirement;

      switch (req.type) {
        case 'poses':
          unlocked = state.stats.totalPoses >= req.count;
          break;
        case 'streak':
          unlocked = state.stats.streak >= req.count;
          break;
        case 'zone':
          unlocked = state.progress.completedZones.includes(req.zoneId);
          break;
        case 'totalXp':
          unlocked = state.progress.xp >= req.count;
          break;
        case 'category':
          unlocked = state.stats.categoryStats[req.category] >= req.count;
          break;
        default:
          break;
      }

      if (unlocked) {
        dispatch({ type: 'UNLOCK_ACHIEVEMENT', payload: achievement });
      }
    });
  }, [state.stats, state.progress, state.achievements]);

  const completePose = (pose, isBoss = false) => {
    dispatch({
      type: 'COMPLETE_POSE',
      payload: { ...pose, isBoss, difficulty: state.progress.level },
    });
    dispatch({ type: 'ADD_XP', payload: { amount: isBoss ? 30 : pose.duration > 45 ? 15 : 10 } });
  };

  const completeStage = (zoneIndex, stageIndex) => {
    dispatch({ type: 'COMPLETE_STAGE', payload: { zoneIndex, stageIndex } });
  };

  const updateStreak = () => {
    dispatch({ type: 'UPDATE_STREAK' });
  };

  const claimDailyReward = () => {
    dispatch({ type: 'CLAIM_DAILY_REWARD' });
  };

  const purchaseItem = (item) => {
    dispatch({ type: 'PURCHASE_ITEM', payload: item });
  };

  const unlockPet = (pet) => {
    dispatch({ type: 'UNLOCK_PET', payload: pet });
  };

  const selectPet = (petType) => {
    dispatch({ type: 'SELECT_PET', payload: petType });
  };

  const resetGame = () => {
    dispatch({ type: 'RESET_GAME' });
  };

  const showCelebration = (data) => {
    dispatch({ type: 'SHOW_CELEBRATION', payload: data });
  };

  const hideCelebration = () => {
    dispatch({ type: 'HIDE_CELEBRATION' });
  };

  const value = {
    state,
    completePose,
    completeStage,
    updateStreak,
    claimDailyReward,
    purchaseItem,
    unlockPet,
    selectPet,
    resetGame,
    showCelebration,
    hideCelebration,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
}

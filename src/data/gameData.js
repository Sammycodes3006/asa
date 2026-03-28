export const ZONES = [
  {
    id: 'forest',
    name: 'Whispering Woods',
    icon: '🌲',
    color: '#22C55E',
    stages: [
      { id: 'forest-1', name: 'Mossy Clearing', xpRequired: 0, poses: ['mountain', 'tree', 'warrior1'] },
      { id: 'forest-2', name: 'Ancient Oak', xpRequired: 50, poses: ['warrior2', 'triangle', 'eagle'] },
      { id: 'forest-3', name: 'Sacred Grove', xpRequired: 100, poses: ['chair', 'extended-side-angle', 'half-moon'], isBoss: true },
    ],
  },
  {
    id: 'mountain',
    name: 'Peak of Wisdom',
    icon: '🏔️',
    color: '#6366F1',
    stages: [
      { id: 'mountain-1', name: 'Base Camp', xpRequired: 150, poses: ['crow', 'side-plank', 'boat'] },
      { id: 'mountain-2', name: 'Rocky Ledge', xpRequired: 200, poses: ['wheel', 'camel', 'bow'] },
      { id: 'mountain-3', name: 'Summit Temple', xpRequired: 250, poses: ['headstand', 'shoulderstand', 'plow'], isBoss: true },
    ],
  },
  {
    id: 'ocean',
    name: 'Tidal Sanctuary',
    icon: '🌊',
    color: '#06B6D4',
    stages: [
      { id: 'ocean-1', name: 'Sandy Shore', xpRequired: 350, poses: ['cobra', 'locust', 'fish'] },
      { id: 'ocean-2', name: 'Coral Garden', xpRequired: 400, poses: ['dolphin', 'firefly', 'fallen-angel'] },
      { id: 'ocean-3', name: 'Deep Grotto', xpRequired: 450, poses: ['supported-bridge', 'reclined-hero', 'upward-plank'], isBoss: true },
    ],
  },
  {
    id: 'temple',
    name: 'Temple of Light',
    icon: '🏛️',
    color: '#F59E0B',
    stages: [
      { id: 'temple-1', name: 'Outer Court', xpRequired: 550, poses: ['garland', 'hero', 'wide-angle'] },
      { id: 'temple-2', name: 'Inner Sanctum', xpRequired: 600, poses: ['bound-angle', 'head-to-knee', 'sage'] },
      { id: 'temple-3', name: 'Golden Hall', xpRequired: 650, poses: ['lotus', 'supported-lotus', 'yogi'], isBoss: true },
    ],
  },
  {
    id: 'sky',
    name: 'Celestial Realm',
    icon: '✨',
    color: '#EC4899',
    stages: [
      { id: 'sky-1', name: 'Cloud Gateway', xpRequired: 750, poses: ['standing-split', 'wild-thing', 'flip-dog'] },
      { id: 'sky-2', name: 'Star Path', xpRequired: 800, poses: ['wheel-split', 'eight-angle', 'fire-log'] },
      { id: 'sky-3', name: 'Enlightenment', xpRequired: 850, poses: ['king-pigeon', 'scale', 'peacock'], isBoss: true },
    ],
  },
];

export const POSES = {
  mountain: { name: 'Mountain Pose', sanskrit: 'Tadasana', duration: 30, category: 'balance', icon: '🧘', description: 'Stand tall like a mountain, grounding through your feet' },
  tree: { name: 'Tree Pose', sanskrit: 'Vrksasana', duration: 45, category: 'balance', icon: '🌳', description: 'Balance on one leg, arms reaching to the sky' },
  warrior1: { name: 'Warrior I', sanskrit: 'Virabhadrasana I', duration: 45, category: 'strength', icon: '⚔️', description: 'A powerful lunge with arms overhead' },
  warrior2: { name: 'Warrior II', sanskrit: 'Virabhadrasana II', duration: 45, category: 'strength', icon: '🗡️', description: 'Strong arms extended, gaze over front hand' },
  triangle: { name: 'Triangle', sanskrit: 'Trikonasana', duration: 45, category: 'flexibility', icon: '📐', description: 'A deep side stretch reaching one hand to the sky' },
  eagle: { name: 'Eagle Pose', sanskrit: 'Garudasana', duration: 30, category: 'balance', icon: '🦅', description: 'Wrapped arms and legs in a challenging balance' },
  chair: { name: 'Chair Pose', sanskrit: 'Utkatasana', duration: 45, category: 'strength', icon: '🪑', description: 'Sit back as if into an imaginary chair' },
  'extended-side-angle': { name: 'Extended Side Angle', sanskrit: 'Utthita Parsvakonasana', duration: 45, category: 'flexibility', icon: '↗️', description: 'Deep lateral stretch with extended arm' },
  'half-moon': { name: 'Half Moon', sanskrit: 'Ardha Chandrasana', duration: 30, category: 'balance', icon: '🌙', description: 'Balance on one leg with body open to the side' },
  crow: { name: 'Crow Pose', sanskrit: 'Bakasana', duration: 20, category: 'strength', icon: '🐦‍⬛', description: 'Arm balance, knees resting on upper arms' },
  'side-plank': { name: 'Side Plank', sanskrit: 'Vasisthasana', duration: 30, category: 'strength', icon: '📏', description: 'Balance on one hand, body in one straight line' },
  boat: { name: 'Boat Pose', sanskrit: 'Navasana', duration: 30, category: 'strength', icon: '⛵', description: 'V-shape balance, legs and torso lifted' },
  wheel: { name: 'Wheel Pose', sanskrit: 'Urdhva Dhanurasana', duration: 30, category: 'flexibility', icon: '🎡', description: 'Full backbend, pressing up from the floor' },
  camel: { name: 'Camel Pose', sanskrit: 'Ustrasana', duration: 30, category: 'flexibility', icon: '🐪', description: 'Kneeling backbend reaching for heels' },
  bow: { name: 'Bow Pose', sanskrit: 'Dhanurasana', duration: 30, category: 'flexibility', icon: '🏹', description: 'Lying face down, holding feet and lifting' },
  headstand: { name: 'Headstand', sanskrit: 'Sirsasana', duration: 60, category: 'balance', icon: '🙃', description: 'Inverted balance on forearms and head' },
  shoulderstand: { name: 'Shoulderstand', sanskrit: 'Sarvangasana', duration: 60, category: 'balance', icon: '🦵', description: 'Inverted V-shape supported by shoulders' },
  plow: { name: 'Plow Pose', sanskrit: 'Halasana', duration: 45, category: 'flexibility', icon: '🌾', description: 'Legs over the head touching the floor behind' },
  cobra: { name: 'Cobra Pose', sanskrit: 'Bhujangasana', duration: 30, category: 'flexibility', icon: '🐍', description: 'Gentle backbend lifting chest from floor' },
  locust: { name: 'Locust Pose', sanskrit: 'Salabhasana', duration: 30, category: 'strength', icon: '🦗', description: 'Lying face down, lift legs and chest' },
  fish: { name: 'Fish Pose', sanskrit: 'Matsyasana', duration: 45, category: 'flexibility', icon: '🐟', description: 'Backbend with crown of head on floor' },
  dolphin: { name: 'Dolphin Pose', sanskrit: 'Ardha Pincha Mayurasana', duration: 45, category: 'strength', icon: '🐬', description: 'Downward dog on forearms' },
  firefly: { name: 'Firefly Pose', sanskrit: 'Tittibhasana', duration: 20, category: 'strength', icon: '✨', description: 'Arm balance with legs extended through arms' },
  'fallen-angel': { name: 'Fallen Angel', sanskrit: 'Devaduuta Panna Asana', duration: 30, category: 'balance', icon: '😇', description: 'Side crow variation with extended arms' },
  'supported-bridge': { name: 'Supported Bridge', sanskrit: 'Setu Bandha Sarvangasana', duration: 60, category: 'flexibility', icon: '🌉', description: 'Bridge pose with block support under sacrum' },
  'reclined-hero': { name: 'Reclined Hero', sanskrit: 'Supta Virasana', duration: 60, category: 'flexibility', icon: '🦸', description: 'Deep quad stretch lying back' },
  'upward-plank': { name: 'Upward Plank', sanskrit: 'Purvottanasana', duration: 30, category: 'strength', icon: '📈', description: 'Reverse plank with chest lifted' },
  garland: { name: 'Garland Pose', sanskrit: 'Malasana', duration: 45, category: 'flexibility', icon: '🌸', description: 'Deep squat with feet flat, elbows out' },
  hero: { name: 'Hero Pose', sanskrit: 'Virasana', duration: 60, category: 'flexibility', icon: '🦸‍♂️', description: 'Kneeling between the feet' },
  'wide-angle': { name: 'Wide-Angle Seated Forward Bend', sanskrit: 'Upavistha Konasana', duration: 60, category: 'flexibility', icon: '🦵', description: 'Seated straddle stretch' },
  'bound-angle': { name: 'Bound Angle Pose', sanskrit: 'Baddha Konasana', duration: 60, category: 'flexibility', icon: '🦋', description: 'Butterfly pose, soles of feet together' },
  'head-to-knee': { name: 'Head-to-Knee Pose', sanskrit: 'Janu Sirsasana', duration: 60, category: 'flexibility', icon: '🙏', description: 'Forward fold over one leg' },
  sage: { name: 'Sage Pose', sanskrit: 'Marichyasana III', duration: 45, category: 'flexibility', icon: '🧘‍♂️', description: 'Seated twist with bound knee' },
  lotus: { name: 'Lotus Pose', sanskrit: 'Padmasana', duration: 120, category: 'balance', icon: '🪷', description: 'Classic meditation posture, cross-legged' },
  'supported-lotus': { name: 'Supported Lotus', sanskrit: 'Ardha Padmasana', duration: 120, category: 'balance', icon: '🪷', description: 'Half lotus with one foot on opposite thigh' },
  yogi: { name: 'Yogi\'s Pose', sanskrit: 'Yogi Siddhasana', duration: 120, category: 'balance', icon: '🧘‍♀️', description: 'Advanced crossed legs with chin lock' },
  'standing-split': { name: 'Standing Split', sanskrit: 'Urdhva Prasarita Eka Padasana', duration: 30, category: 'flexibility', icon: '🤸', description: 'Forward fold with one leg lifted high' },
  'wild-thing': { name: 'Wild Thing', sanskrit: 'Camatkarasana', duration: 30, category: 'flexibility', icon: '🌺', description: 'Side backbend from down dog' },
  'flip-dog': { name: 'Flip Dog', sanskrit: 'Cakravakasana', duration: 30, category: 'strength', icon: '🐕', description: 'Flowing transition pose' },
  'wheel-split': { name: 'Wheel Split', sanskrit: 'Eka Pada Rajakapotasana II', duration: 45, category: 'flexibility', icon: '🌈', description: 'King pigeon with wheel shape' },
  'eight-angle': { name: 'Eight Angle Pose', sanskrit: 'Astavakrasana', duration: 30, category: 'strength', icon: '8️⃣', description: 'Arm balance with twisted legs' },
  'fire-log': { name: 'Fire Log Pose', sanskrit: 'Agnistambhasana', duration: 60, category: 'flexibility', icon: '🔥', description: 'Double pigeon, shin stacked over shin' },
  'king-pigeon': { name: 'King Pigeon', sanskrit: 'Eka Pada Rajakapotasana', duration: 45, category: 'flexibility', icon: '🦚', description: 'Deep backbend reaching back foot' },
  scale: { name: 'Scale Pose', sanskrit: 'Tolasana', duration: 30, category: 'strength', icon: '⚖️', description: 'Lift body from lotus using arm strength' },
  peacock: { name: 'Peacock Pose', sanskrit: 'Mayurasana', duration: 30, category: 'strength', icon: '🦚', description: 'Arm balance with elbows in abdomen' },
};

export const ACHIEVEMENTS = [
  { id: 'first-step', name: 'First Step', description: 'Complete your first yoga pose', icon: '👣', xpReward: 10, requirement: { type: 'poses', count: 1 } },
  { id: 'streak-3', name: 'On Fire', description: 'Maintain a 3-day streak', icon: '🔥', xpReward: 25, requirement: { type: 'streak', count: 3 } },
  { id: 'streak-7', name: 'Week Warrior', description: 'Maintain a 7-day streak', icon: '💪', xpReward: 50, requirement: { type: 'streak', count: 7 } },
  { id: 'streak-30', name: 'Monthly Master', description: 'Maintain a 30-day streak', icon: '🏆', xpReward: 200, requirement: { type: 'streak', count: 30 } },
  { id: 'zone-1', name: 'Forest Explorer', description: 'Complete the Whispering Woods', icon: '🌲', xpReward: 75, requirement: { type: 'zone', zoneId: 'forest' } },
  { id: 'zone-2', name: 'Mountain Climber', description: 'Complete Peak of Wisdom', icon: '🏔️', xpReward: 100, requirement: { type: 'zone', zoneId: 'mountain' } },
  { id: 'zone-3', name: 'Ocean Diver', description: 'Complete Tidal Sanctuary', icon: '🌊', xpReward: 100, requirement: { type: 'zone', zoneId: 'ocean' } },
  { id: 'xp-500', name: 'Rising Star', description: 'Earn 500 XP total', icon: '⭐', xpReward: 50, requirement: { type: 'totalXp', count: 500 } },
  { id: 'xp-1000', name: 'Superstar', description: 'Earn 1000 XP total', icon: '🌟', xpReward: 100, requirement: { type: 'totalXp', count: 1000 } },
  { id: 'xp-2000', name: 'Legend', description: 'Earn 2000 XP total', icon: '💫', xpReward: 200, requirement: { type: 'totalXp', count: 2000 } },
  { id: 'pose-10', name: 'Pose Pro', description: 'Complete 10 yoga poses', icon: '🧘‍♀️', xpReward: 30, requirement: { type: 'poses', count: 10 } },
  { id: 'pose-50', name: 'Pose Master', description: 'Complete 50 yoga poses', icon: '🧘‍♂️', xpReward: 100, requirement: { type: 'poses', count: 50 } },
  { id: 'early-bird', name: 'Early Bird', description: 'Practice before 8 AM', icon: '🐦', xpReward: 15, requirement: { type: 'special', id: 'early' } },
  { id: 'balance-master', name: 'Balance Master', description: 'Complete 5 balance poses', icon: '⚖️', xpReward: 25, requirement: { type: 'category', category: 'balance', count: 5 } },
  { id: 'flex-master', name: 'Flexibility Master', description: 'Complete 5 flexibility poses', icon: '🪢', xpReward: 25, requirement: { type: 'category', category: 'flexibility', count: 5 } },
  { id: 'strength-master', name: 'Strength Master', description: 'Complete 5 strength poses', icon: '💪', xpReward: 25, requirement: { type: 'category', category: 'strength', count: 5 } },
];

export const PETS = [
  { id: 'fox', name: 'Spirit Fox', emoji: '🦊', basePrice: 0, description: 'Your loyal spirit guide' },
  { id: 'owl', name: 'Wise Owl', emoji: '🦉', basePrice: 500, description: 'Brings ancient wisdom' },
  { id: 'dragon', name: 'Dream Dragon', emoji: '🐉', basePrice: 1000, description: 'Masters of energy' },
  { id: 'cat', name: 'Mystic Cat', emoji: '😺', basePrice: 300, description: 'Agile and graceful' },
  { id: 'bunny', name: 'Joy Bunny', emoji: '🐰', basePrice: 200, description: 'Full of boundless energy' },
];

export const SHOP_ITEMS = [
  { id: 'crown', name: 'Royal Crown', emoji: '👑', price: 200, type: 'accessory', slot: 'head' },
  { id: 'scarf', name: 'Silk Scarf', emoji: '🧣', price: 150, type: 'accessory', slot: 'neck' },
  { id: 'wings', name: 'Sparkle Wings', emoji: '🪽', price: 500, type: 'accessory', slot: 'back' },
  { id: 'halo', name: 'Glowing Halo', emoji: '👼', price: 300, type: 'accessory', slot: 'head' },
  { id: 'streak-freeze', name: 'Streak Freeze', emoji: '❄️', price: 100, type: 'consumable', effect: 'protect-streak' },
  { id: 'xp-boost', name: 'XP Boost', emoji: '⚡', price: 150, type: 'consumable', effect: '2x-xp' },
];

export const DAILY_REWARDS = [
  { day: 1, type: 'coins', amount: 50, emoji: '🪙' },
  { day: 2, type: 'coins', amount: 75, emoji: '💰' },
  { day: 3, type: 'xp', amount: 25, emoji: '⭐' },
  { day: 4, type: 'coins', amount: 100, emoji: '🪙' },
  { day: 5, type: 'xp', amount: 50, emoji: '✨' },
  { day: 6, type: 'coins', amount: 150, emoji: '💎' },
  { day: 7, type: 'coins', amount: 300, emoji: '👑', isJackpot: true },
];

export const getLevelFromXP = (xp) => {
  if (xp < 100) return 1;
  if (xp < 250) return 2;
  if (xp < 450) return 3;
  if (xp < 700) return 4;
  if (xp < 1000) return 5;
  if (xp < 1400) return 6;
  if (xp < 1900) return 7;
  if (xp < 2500) return 8;
  if (xp < 3200) return 9;
  return 10 + Math.floor((xp - 3200) / 800);
};

export const getEvolutionStage = (xp) => {
  if (xp < 500) return 1;
  if (xp < 1500) return 2;
  return 3;
};

export const getEvolutionName = (stage) => {
  switch (stage) {
    case 1: return 'Baby';
    case 2: return 'Grown';
    case 3: return 'Evolved';
    default: return 'Baby';
  }
};

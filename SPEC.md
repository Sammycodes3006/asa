# YogaQuest - Bloom & Wellness 🌸

## Concept & Vision

YogaQuest transforms daily yoga practice into a beautiful blooming adventure. Designed specifically for girls, the app combines yoga, wellness, and gentle gamification to create healthy habits. Users embark on a journey through magical pink gardens with their spirit companion, unlocking zones and evolving through consistent practice. The app feels like a cozy, nurturing space that happens to make you healthier—not a fitness app that tried to add cute elements.

## Design Language

### Aesthetic Direction
Soft fantasy meets modern wellness—think "cozy pink garden." Rounded shapes, gentle pink and green gradients, and playful animations create a welcoming, nurturing space. Think Animal Crossing meets wellness app.

### Color Palette

#### Light Theme
- **Primary**: #FF69B4 (hot pink - love, femininity)
- **Secondary**: #FFB6C1 (baby pink - softness)
- **Accent**: #FFE066 (sunny yellow - happiness)
- **Background**: #FFF5F7 (soft pink-white)
- **Surface**: #FFFFFF (pure white)
- **Text Primary**: #4A4A4A (soft gray)
- **Text Secondary**: #6B6B6B

#### Dark Theme
- **Primary**: #FF69B4 (hot pink - consistent branding)
- **Secondary**: #C2185B (deep pink - contrast)
- **Accent**: #FFE066 (sunny yellow)
- **Background**: #1E1033 (deep purple-pink)
- **Surface**: #2D1F47 (lighter purple-pink)
- **Text Primary**: #F8FAFC
- **Text Secondary**: #E2E8F0

#### Special Colors
- **Dark Pink**: #C2185B, #AD1457, #FF1493
- **Forest Green**: #228B22, #1B4332, #2D6A4F
- **Mint/Light Green**: #98FB98, #90EE90, #98D8AA
- **Soft Pinks**: #FFB6C1, #FFC0CB, #FF91A4

### Typography
- **Headings**: Poppins (700) - friendly, modern
- **Body**: Inter (400, 500) - clean readability
- **Numbers/Stats**: Space Mono - game-like

### Spatial System
- Base unit: 8px
- Border radius: 16px (cards), 24px (buttons), 50% (avatars)
- Shadows: Soft glow effects for interactive elements

### Motion Philosophy
- **Celebrations**: Confetti bursts, scale bounces (1.0 → 1.2 → 1.0)
- **Progress**: Smooth fills, counting animations
- **Feedback**: Gentle pulses, ripple effects
- **Transitions**: Slide + fade, 300ms ease-out
- **Theme Toggle**: Smooth morphing animations

## Theme System

### Light Mode
- Soft pink-white backgrounds
- Pure white cards with subtle shadows
- Light text colors for readability
- Bright, cheerful aesthetic

### Dark Mode
- Deep purple-pink backgrounds
- Rich purple surfaces
- Light text for contrast
- Magical, cozy nighttime aesthetic

### Theme Toggle
- Cute circular button in top-left corner
- Sun icon for light mode (with sparkles)
- Moon icon for dark mode (with stars)
- Glowing animation when active
- Smooth color transitions

## Layout & Structure

### Screen Flow
1. **Theme Toggle** → Switch between light/dark modes
2. **Mode Switch** → Toggle between Yoga Practice and Game modes
3. **Home/Adventure Map** → Central hub showing journey progress
4. **Yoga Session** → Pose challenges with timer and guidance
5. **Pet Screen** → Character status, evolution, customization
6. **Rewards** → Achievements, daily rewards, shop
7. **Profile** → Stats, streaks, settings

### Navigation
- **Theme Toggle**: Fixed top-left corner (circular button)
- **Mode Switch**: Fixed top-right corner (pill-shaped)
- **Bottom Navigation**: 4 main sections (context-dependent)

## Features & Interactions

### Theme System
- **Toggle Location**: Top-left corner with sun/moon icons
- **Persistence**: Saves preference to localStorage
- **Transition**: Smooth 0.5s color transitions
- **Visual Feedback**: Glowing animation, icon morphing

### Mode Switching
- **Yoga Mode**: Focused practice interface with zone selection
- **Game Mode**: Full adventure map with pets, rewards, profile
- **Toggle Design**: Cute pill-shaped switch with pink gradients
- **Animations**: Smooth sliding indicator, icon animations

### Core Loop
1. User opens app → sees welcome modal (first time)
2. Chooses theme (light/dark)
3. Selects mode (Yoga/Game)
4. Practices yoga → earns XP + coins
5. XP unlocks new zones, coins buy cosmetics
6. Daily login → streak bonus + daily reward

### Yoga System
- **Daily Challenge**: 3 poses, increasing difficulty
- **Pose Timer**: 30-60 seconds per pose with visual countdown
- **Categories**: Balance (🌊), Flexibility (🔥), Strength (⚡)
- **Animated Poses**: SVG stick figures showing each pose
- **Completion**: Tap to mark complete, animations celebrate

### Game Progression
- **Adventure Map**: 5 zones (Forest → Mountain → Ocean → Temple → Sky)
- **Zone Unlock**: 100 XP per zone
- **Zone Stages**: 3 stages each, must complete yoga to progress
- **Boss Pose**: Final challenge in each zone

### Pet System
- **Spirit Animal**: Default fox, unlocks more
- **Evolution**: 3 stages based on total XP (0-500, 500-1500, 1500+)
- **Mood**: Happy when practicing, excited on streaks
- **Accessories**: Hats, collars, auras (purchasable)

### Retention Systems
- **Streaks**: Day counter, streak freeze (earnable)
- **Daily Reward**: Spin wheel with coins, XP, stickers
- **Achievements**: 15+ badges for milestones
- **Surprise**: Random coin drops on random days

### Pixel Pet Garden Mini-Game
- **Playable in both modes**: Access from Game View with prominent button
- **Simple gameplay**: Move pet to collect hearts and stars
- **Pet care**: Keep mood high by collecting hearts
- **Rewards**: Earn coins and XP while playing
- **Pixel art style**: Cute 8x8 animated pet character
- **Touch/keyboard controls**: Arrow keys or on-screen D-pad

## Component Inventory

### ThemeToggle
- Cute circular button with sun/moon
- Sparkle/star decorations
- Glowing animation effect
- Smooth icon morphing
- Theme label below button

### ModeSwitch
- Pill-shaped container
- Pink gradient backgrounds
- Sparkles icon for Yoga
- Heart icon for Game
- Sliding indicator

### AdventureMap
- Visual path with zones
- Locked/unlocked states
- Current position indicator
- Zone preview on tap
- Progress tracking

### YogaCard
- Animated pose illustration (SVG)
- Timer countdown (circular progress)
- Complete button with animation
- Difficulty indicator (1-3 stars)
- Category color coding

### PetDisplay
- Animated character
- Mood expression
- Accessory slots
- Evolution stage indicator
- Unlock system

### WelcomeModal
- First-time user greeting
- Theme introduction
- Feature highlights
- Call-to-action button

### ProgressBar
- XP display with level
- Animated fill
- Milestone markers
- Celebration on level up

### RewardChest
- Animated chest
- Open animation
- Prize reveal
- Claim button

### AchievementBadge
- Icon representation
- Locked/unlocked state
- Progress indicator
- Tap for details

## Mini-Game: Pixel Pet Garden 🎮

### Overview
A cute, easy-to-play pixel art mini-game featuring a virtual pet companion. Available from both Yoga and Game modes.

### Features
- **Pixel Art Pet**: Adorable 8x8 pixel character with multiple animations (idle, happy, jumping, eating)
- **Collectible Items**: Hearts (restore pet mood) and Stars (earn coins)
- **Simple Controls**: Arrow keys or tap-to-move in 4 directions
- **Pet Mood System**: Keep your pet happy by collecting hearts
- **Scoring System**: Earn XP and coins while playing
- **Dark/Light Mode Support**: Full theming with both color schemes

### Game Mechanics
1. **Start Screen**: Shows pet animation, high score, and start button
2. **Gameplay**: Pet automatically spawns items; move pet to collect them
3. **Controls**: Use arrow keys or on-screen D-pad to move
4. **Scoring**: Hearts = 10 points + mood boost; Stars = 15 points + 1 coin
5. **Pet Mood**: Decreases over time; collecting hearts restores it
6. **End Game**: Exit button saves progress and returns to main app

### Visual Design
- **Pixel Art Style**: 4px pixel size, crisp edges
- **Animated Pet**: Multiple frames for different states
- **Particle Effects**: Sparkles on item collection
- **Theme Integration**: Colors adapt to light/dark mode
- **Cute Aesthetics**: Hearts floating above happy pet, soft shadows

### Integration
- **Access Points**: 
  - Game View: Prominent "Play Pixel Game!" button
  - Yoga View: Can accept game trigger
- **Reward System**: Coins and XP added to main game progress
- **State Management**: Uses existing GameContext for rewards

## Technical Approach

### Stack
- React 18 + Vite
- Tailwind CSS for styling
- Framer Motion for animations
- LocalStorage for persistence
- Lucide React for icons

### State Management
- React Context for global game state
- Local component state for UI
- Custom hooks for game logic

### Data Model
```javascript
GameState {
  user: { name, avatar }
  progress: { xp, level, zone, stage }
  pet: { type, evolution, accessories, mood }
  stats: { streak, totalSessions, totalMinutes }
  inventory: { coins, items[] }
  achievements: Achievement[]
  dailyReward: { lastClaimed, spinCount }
}
```

### Persistence
- Save to localStorage on every state change
- Load on app initialization
- Reset option available

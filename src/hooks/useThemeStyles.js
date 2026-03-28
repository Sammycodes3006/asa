import { useTheme } from '../context/ThemeContext';

export function useThemeStyles() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const classes = {
    bg: isDark ? 'bg-darkBg' : 'bg-background',
    surface: isDark ? 'bg-darkSurface' : 'bg-surface',
    surfaceLight: isDark ? 'bg-darkSurfaceLight' : 'bg-surfaceLight',
    text: isDark ? 'text-gray-100' : 'text-gray-700',
    textSecondary: isDark ? 'text-gray-300' : 'text-gray-500',
    textMuted: isDark ? 'text-gray-400' : 'text-gray-400',
    border: isDark ? 'border-pink/30' : 'border-pink/20',
    primary: 'text-pink',
    accent: 'text-yellow-400',
    green: isDark ? 'text-green' : 'text-green',
    
    gradientBg: isDark 
      ? 'bg-gradient-to-br from-darkBg via-darkSurface to-darkSurfaceLight'
      : 'bg-gradient-to-br from-background via-surface to-surfaceLight',
    
    gradientPrimary: isDark
      ? 'bg-gradient-to-r from-pink via-darkPink to-blossom'
      : 'bg-gradient-to-r from-pink via-babyPink to-softPink',
    
    gradientGreen: isDark
      ? 'bg-gradient-to-r from-green via-mintGreen to-babyGreen'
      : 'bg-gradient-to-r from-green via-mintGreen to-babyGreen',
    
    gradientYellow: isDark
      ? 'bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500'
      : 'bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500',
    
    shadow: isDark 
      ? 'shadow-lg shadow-pink/20' 
      : 'shadow-lg shadow-pink/10',
    
    glow: isDark
      ? 'shadow-pink/40'
      : 'shadow-pink/20',
  };

  return classes;
}

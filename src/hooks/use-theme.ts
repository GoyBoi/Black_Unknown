import { useTheme as useNextTheme } from 'next-themes';
import { useThemeContext } from '@/contexts/theme-context';
/**
 * Black Unknown E-commerce Platform
 * Theme Hook
 */


// Re-export the theme context hook for convenience
export { useThemeContext } from '@/contexts/theme-context';

// Enhanced theme hook with additional utilities
export function useTheme() {
  const nextTheme = useNextTheme();
  const themeContext = useThemeContext();

  // Check if system prefers dark mode
  const systemPrefersDark = typeof window !== 'undefined' ?
  window.matchMedia('(prefers-color-scheme: dark)').matches :
  false;

  // Get effective theme (resolves 'system' to actual theme)
  const effectiveTheme = themeContext.theme === 'system' ?
  systemPrefersDark ? 'dark' : 'light' :
  themeContext.theme;

  // Apply theme to document for CSS variables
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const root = document.documentElement;

      if (effectiveTheme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  }, [effectiveTheme]);

  // Get theme-aware colors
  const getThemeColors = () => {
    return {
      isDark: effectiveTheme === 'dark',
      background: effectiveTheme === 'dark' ? '#0D0D0D' : '#FFFFFF',
      foreground: effectiveTheme === 'dark' ? '#FFFFFF' : '#000000',
      muted: effectiveTheme === 'dark' ? 'rgba(255,255,255,0.04)' : '#F3F4F6',
      gold1: '#E4CC8F',
      gold2: '#B0792D',
      gold3: '#F7C668'
    };
  };

  // Toggle theme with animation
  const toggleWithAnimation = () => {
    if (typeof window !== 'undefined') {
      const root = document.documentElement;

      // Add transition class
      root.style.transition = 'background-color 0.3s ease, color 0.3s ease';

      // Toggle theme
      themeContext.toggleTheme();

      // Remove transition class after animation
      setTimeout(() => {
        root.style.transition = '';
      }, 300);
    }
  };

  // Set theme with persistence
  const setThemeWithPersistence = (theme: 'dark' | 'light' | 'system') => {
    themeContext.setTheme(theme);

    // Save user preference
    if (typeof window !== 'undefined') {
      localStorage.setItem('black-unknown-theme-preference', theme);
    }
  };

  // Get theme for specific components
  const getComponentTheme = (component: 'card' | 'button' | 'input') => {
    const colors = getThemeColors();

    switch (component) {
      case 'card':
        return {
          background: colors.muted,
          border: effectiveTheme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
          shadow: effectiveTheme === 'dark' ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.1)'
        };
      case 'button':
        return {
          primary: `linear-gradient(180deg, ${colors.gold3}, ${colors.gold2})`,
          primaryHover: `${colors.gold1}`,
          secondary: colors.muted,
          text: colors.foreground
        };
      case 'input':
        return {
          background: colors.muted,
          border: effectiveTheme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
          focus: colors.gold2
        };
      default:
        return colors;
    }
  };

  return {
    ...nextTheme,
    ...themeContext,
    effectiveTheme,
    systemPrefersDark,
    getThemeColors,
    toggleWithAnimation,
    setThemeWithPersistence,
    getComponentTheme
  };
}
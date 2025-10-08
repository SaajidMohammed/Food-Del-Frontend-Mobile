import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ThemeScheme = 'light' | 'dark';

type Theme = {
  scheme: ThemeScheme;
  colors: {
    primary: string;
    secondary: string;
    surface: string;
    background: string;
    text: string;
    muted: string;
    border: string;
    success: string;
    warning: string;
    error: string;
  };
};

const light: Theme['colors'] = {
  primary: '#FF6B00',
  secondary: '#FFD580',
  surface: '#FFFFFF',
  background: '#F9F9F9',
  text: '#1C1C1E',
  muted: '#8E8E93',
  border: '#E5E5EA',
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
};

const dark: Theme['colors'] = {
  primary: '#FF6B00',
  secondary: '#CC9C4D',
  surface: '#1E1E1E',
  background: '#121212',
  text: '#F2F2F2',
  muted: '#A1A1A1',
  border: '#2A2A2A',
  success: '#34C759',
  warning: '#FFB020',
  error: '#FF453A',
};

type Ctx = {
  theme: Theme;
  setScheme: (scheme: ThemeScheme) => void;
  toggle: () => void;
};

const ThemeContext = createContext<Ctx | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [scheme, setScheme] = useState<ThemeScheme>('light');

  useEffect(() => {
    (async () => {
      const saved = await AsyncStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') setScheme(saved);
    })();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('theme', scheme);
  }, [scheme]);

  const value: Ctx = useMemo(() => ({
    theme: { scheme, colors: scheme === 'dark' ? dark : light },
    setScheme,
    toggle: () => setScheme((s) => (s === 'dark' ? 'light' : 'dark')),
  }), [scheme]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}



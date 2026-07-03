import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { lightTheme, darkTheme } from '../theme/colors';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const colors = theme === 'dark' ? darkTheme : lightTheme;
  const isDark = theme === 'dark';

  useEffect(() => {
    // Load persisted theme (mirrors localStorage.getItem('theme') on web)
    AsyncStorage.getItem('theme').then((saved) => {
      if (saved === 'dark' || saved === 'light') {
        setTheme(saved);
      }
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      AsyncStorage.setItem('theme', next);
      return next;
    });
  }, []);

  const setThemeValue = useCallback((val) => {
    setTheme(val);
    AsyncStorage.setItem('theme', val);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, isDark, colors, toggleTheme, setTheme: setThemeValue }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}

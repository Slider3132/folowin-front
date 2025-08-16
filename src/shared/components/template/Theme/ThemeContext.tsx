'use client';

import { themeConfig } from '@/configs/theme.config';
import type { Theme } from '@/types/theme';
import { createContext } from 'react';

const ThemeContext = createContext<{
  theme: Theme;
  setTheme: (fn: (param: Theme) => Theme | Theme) => void;
}>({
  theme: themeConfig,
  setTheme: () => {},
});

export default ThemeContext;

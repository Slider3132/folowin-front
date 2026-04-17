'use client';
import ConfigProvider from '$components/ui/ConfigProvider';
import applyTheme from '$utils/applyThemeSchema';
import appConfig from '@/configs/app.config';
import presetThemeSchemaConfig from '@/configs/preset-theme-schema.config';
import { themeConfig } from '@/configs/theme.config';
import { COOKIES_KEY } from '@/constants/app.constant';
import { setTheme as setThemeCookies } from '@/server/actions/theme';
import type { CommonProps } from '@/types/common';
import type { Theme } from '@/types/theme';
import Cookies from 'js-cookie';
import { useEffect, useState } from 'react';
import ThemeContext from './ThemeContext';

interface ThemeProviderProps extends CommonProps {
  theme?: Theme;
  locale?: string;
}

const ThemeProvider = ({ children, theme: initialTheme, locale }: ThemeProviderProps) => {
  const [themeState, setThemeState] = useState<Theme>(() => {
    if (initialTheme) return initialTheme;
    
    // Читаем из cookies на клиенте
    if (typeof window !== 'undefined') {
      const storedTheme = Cookies.get(COOKIES_KEY.THEME);
      if (storedTheme) {
        try {
          return JSON.parse(storedTheme).state;
        } catch {
          return themeConfig;
        }
      }
    }
    return themeConfig;
  });

  const handleSetTheme = async (payload: (param: Theme) => Theme | Theme) => {
    const setTheme = async (theme: Theme) => {
      setThemeState(theme);
      await setThemeCookies(JSON.stringify({ state: theme }));
    };

    if (typeof payload === 'function') {
      const nextTheme = payload(themeState);
      await setTheme(nextTheme);
    } else {
      await setTheme(payload);
    }
  };

  // Применяем тему к document
  useEffect(() => {
    const html = document.documentElement;
    html.className = themeState.mode === 'dark' ? 'dark' : 'light';
    html.setAttribute('dir', themeState.direction);
  }, [themeState.mode, themeState.direction]);

  return (
    <ThemeContext.Provider
      value={{
        theme: themeState,
        setTheme: handleSetTheme,
      }}
    >
      <ConfigProvider
        value={{
          ...themeState,
          locale: locale || appConfig.locale,
        }}
      >
        {children}
      </ConfigProvider>
      {themeState && (
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `(${applyTheme.toString()})(${JSON.stringify([
              themeState.themeSchema || 'default',
              themeState.mode,
              presetThemeSchemaConfig,
            ]).slice(1, -1)})`,
          }}
        />
      )}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;

import '@/assets/styles/app.css';
import { AuthBootstrap } from '@/components/auth/AuthBootstrap';
import { SessionReloader } from '@/components/auth/SessionReloader';
import NavigationProvider from '@/components/template/Navigation/NavigationProvider';
import ThemeProvider from '@/components/template/Theme/ThemeProvider';
import pageMetaConfig from '@/configs/page-meta.config';
import AddProviders from '@/providers';
import { getNavigation } from '@/server/actions/navigation/getNavigation';
import { getTheme } from '@/server/actions/theme';
import type { ReactNode } from 'react';

export const metadata = {
  ...pageMetaConfig,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const navigationTree = await getNavigation();

  const theme = await getTheme();

  return (
    <html
      className={theme.mode === 'dark' ? 'dark' : 'light'}
      dir={theme.direction}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <AddProviders>
          <SessionReloader />
          <AuthBootstrap />
          <ThemeProvider theme={theme}>
            <NavigationProvider navigationTree={navigationTree}>
              {children}
            </NavigationProvider>
          </ThemeProvider>
        </AddProviders>
      </body>
    </html>
  );
}

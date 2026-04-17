import { COOKIES_KEY } from '@/constants/app.constant';
import NavigationProvider from '$components/template/Navigation/NavigationProvider';
import ThemeProvider from '$components/template/Theme/ThemeProvider';
import '@/assets/styles/app.css';
import pageMetaConfig from '@/configs/page-meta.config';
import ClientProviders from '@/providers';
import { LocaleProvider } from '@/shared/components/template';
import { getLocale, getMessages } from 'next-intl/server';
import { Inter } from 'next/font/google';
import { cookies } from 'next/headers';
import type { ReactNode } from 'react';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '600', '700'],
  display: 'swap',
  preload: true,
  variable: '--font-inter',
});

export const metadata = {
  ...pageMetaConfig,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();
  const cookieStore = await cookies();
  const themeCookie = cookieStore.get(COOKIES_KEY.THEME);
  
  let theme;
  
  if (themeCookie) {
    try {
      theme = JSON.parse(themeCookie.value).state;
    } catch {}
  }

  return (
    <html lang={locale} className={inter.variable} suppressHydrationWarning>
      <body className="font-sans" suppressHydrationWarning>
        <LocaleProvider locale={locale} messages={messages}>
          <ThemeProvider theme={theme}>
            <NavigationProvider>
              <ClientProviders>{children}</ClientProviders>
            </NavigationProvider>
          </ThemeProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}

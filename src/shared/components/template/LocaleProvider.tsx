'use client';

import dayjs from 'dayjs';
import { NextIntlClientProvider } from 'next-intl';
import { useEffect } from 'react';

import { dateLocales } from '@/i18n/dateLocales';
import type { AbstractIntlMessages } from 'next-intl';

type LocaleProvider = {
  messages: AbstractIntlMessages;
  children: React.ReactNode;
  locale: string;
};

const LocaleProvider = ({ messages, children, locale }: LocaleProvider) => {
  useEffect(() => {
    (dateLocales[locale] ? dateLocales[locale] : dateLocales['en'])().then(
      () => {
        dayjs.locale(locale);
      }
    );
  }, [locale]);

  return (
    <NextIntlClientProvider messages={messages} locale={locale} timeZone="UTC">
      {children}
    </NextIntlClientProvider>
  );
};

export default LocaleProvider;

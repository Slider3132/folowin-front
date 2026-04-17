import { getLocale } from '@/server/actions/locale';
import { loadLocales } from '@/shared/utils/loadLocales';
import { getRequestConfig } from 'next-intl/server';
import path from 'path';

export default getRequestConfig(async () => {
  const locale = await getLocale();

  const messagesDirectory = path.resolve(process.cwd(), 'public/locales');

  const messages = await loadLocales(messagesDirectory, locale);

  if (typeof window !== 'undefined') {
    throw new Error('loadLocales can only be used on the server');
  }

  return {
    locale,
    messages,
  };
});

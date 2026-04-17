export const dateLocales: {
  [key: string]: () => Promise<ILocale>;
} = {
  en: () => import('dayjs/locale/en'),
  ua: () => import('dayjs/locale/uk'),
};

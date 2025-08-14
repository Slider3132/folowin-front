# Google OAuth Authentication Flow

## Архитектура

Система аутентификации использует NextAuth v5 для OAuth flow и устанавливает наши токены в cookies для дальнейшего использования.

## Поток аутентификации

1. **Инициация**: Пользователь нажимает кнопку "Sign in with Google"
2. **OAuth Redirect**: NextAuth редиректит на Google OAuth
3. **Google Callback**: Google возвращает на `/api/auth/callback/google`
4. **Token Exchange**: NextAuth вызывает `signIn` callback, который:
   - Отправляет Google access token на наш backend через `/api/auth/sign-in-google`
   - Получает наши JWT токены (accessToken, refreshToken)
   - Сохраняет их во временной переменной `oauthTokens`
5. **Smart Redirect**: NextAuth вызывает `redirect` callback, который:
   - Обнаруживает редирект на dashboard с сохраненными OAuth токенами
   - Редиректит на `/api/auth/oauth-success` с токенами в query параметрах
6. **Cookie Setup**: `/api/auth/oauth-success` устанавливает токены как HTTP cookies и редиректит на dashboard
7. **Authentication**: Middleware проверяет cookies и разрешает доступ к защищенным маршрутам

## Ключевые файлы

- `src/configs/auth.config.ts` - NextAuth конфигурация с callbacks
- `src/app/api/auth/sign-in-google/route.ts` - Обмен Google token на наши токены
- `src/app/api/auth/oauth-success/route.ts` - Установка cookies и финальный redirect
- `src/middleware.ts` - Проверка аутентификации по cookies

## Преимущества подхода

- Простая интеграция с существующей системой токенов
- Надежная установка cookies через server-side redirect
- Совместимость с NextAuth ecosystem
- Минимальные изменения в клиентском коде

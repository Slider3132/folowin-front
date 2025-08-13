# Copilot Instructions for folowin-front (Ecme Next.js Template)

## Project Overview
- **Framework:** Next.js (App Router, SSR), TypeScript, TailwindCSS
- **Purpose:** Highly customizable admin dashboard template for CRMs, dashboards, and web apps
- **Key Features:**
  - Dynamic theming (light/dark, RTL/LTR)
  - Multi-locale support
  - Modular, component-driven architecture
  - Built-in authentication (NextAuth, JWT, refresh tokens)
  - React Query for data fetching/caching

## Architecture & Patterns
- **App Structure:**
  - `src/app/` uses Next.js App Router. Pages are grouped by access: `(auth-pages)`, `(protected-pages)`, `(public-pages)`.
  - `src/components/` contains reusable UI, layout, and auth components.
  - `src/services/` and `src/http/` encapsulate API logic. Use `HttpClient` for all HTTP requests; it wraps Axios and normalizes errors.
  - `src/configs/` holds all config (API routes, theme, navigation, etc.).
  - `src/lib/` contains utilities (token store, event bus, react-query setup).
  - `src/constants/` for enums and static values.
- **State & Data:**
  - Use React Query (`@tanstack/react-query`) for all async data/state.
  - Auth state is managed via `token-store` and `AuthBootstrap` (auto-refreshes tokens on focus/visibility).
- **Theming:**
  - Theme is provided via `ThemeProvider` and can be changed at runtime. Theme config in `src/configs/theme.config.ts`.
- **Navigation:**
  - Navigation tree is loaded server-side and provided via context (`NavigationProvider`).

## Developer Workflows
- **Start Dev Server:** `npm run dev` (uses Next.js with Turbopack)
- **Build:** `npm run build`
- **Lint:** `npm run lint`
- **Format:** `npm run prettier:fix`
- **Environment:** Set `NEXT_PUBLIC_API_URL` in `.env` for API base URL.

## Conventions & Tips
- **API Calls:** Always use `HttpClient` (see `src/http/HttpClient.ts`). Handle errors via normalized `HttpError`.
- **Auth:** Use exported functions from `src/services/AuthService.ts` for sign-in, sign-up, refresh, etc. Do not call endpoints directly.
- **Component Structure:** Prefer colocating small UI components in `src/components/ui/`, layouts in `src/components/layouts/`, and templates in `src/components/template/`.
- **Config-Driven:** Most app behavior (routes, navigation, themes) is driven by config files in `src/configs/`.
- **Testing:** (No explicit test setup found; add details if/when present.)

## Examples
- **Add a new protected page:** Place it in `src/app/(protected-pages)/<your-page>/` and wrap with required providers.
- **Add a new API route:** Place handler in `src/app/api/` and update `src/configs/api.routes.config.ts` if needed.

---
For more, see [README.md](../README.md) and [Online Documentation](https://ecme-react.themenate.net/guide/documentation/introduction).

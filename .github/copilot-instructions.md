# Copilot Instructions for Folowin CRM Frontend

## Project Overview

This is a Next.js 15 + React 19 CRM frontend with TypeScript, using NextAuth for authentication, TanStack Query for data fetching, and a custom UI component system. The project follows a modular architecture with strict separation between authenticated and public routes.

## Architecture Patterns

### Route Structure

- `(auth-pages)/` - Unauthenticated routes (sign-in, sign-up, etc.)
- `(protected-pages)/` - Authenticated routes requiring login
- `(public-pages)/` - Public routes accessible to all
- Route protection is handled by `src/middleware.ts` with NextAuth integration

### Configuration-Driven Approach

All major settings are centralized in `src/configs/`:

- `app.config.ts` - Core app settings (entry paths, API prefix, locale)
- `auth.config.ts` - NextAuth providers and callbacks
- `theme.config.ts` - UI theme configuration
- `navigation.config/` - Dynamic navigation structure

### HTTP Client Architecture

Two HTTP clients handle different communication layers:

```typescript
import { apiClient, bffClient } from '@/http';

// apiClient - External NestJS backend API calls with Bearer auth
const user = await apiClient.get<User>('/users/profile');

// bffClient - Internal Next.js API routes (/api/*)
const notifications = await bffClient.get('/notifications');
```

- `apiClient` targets `NEXT_PUBLIC_API_URL` with Bearer tokens and retry logic
- `bffClient` targets `/api` routes for BFF layer communication
- Both use custom `HttpClient` wrapper that auto-normalizes errors and returns `response.data`

### Authentication Flow

- NextAuth 5.0 beta with Google OAuth provider
- Custom logout endpoint at `/api/auth/sign-out/route.ts` handles token cleanup
- Middleware enforces route protection and returns JSON 401 for API routes
- Authentication state managed via NextAuth sessions

### Component System

UI components in `src/components/ui/` follow a consistent pattern:

- Each component has its own folder with TypeScript definitions
- Use `classNames` utility from `src/utils/classNames.ts` (combines `classnames` + `tailwind-merge`)
- Components integrate with `ConfigProvider` for theming
- Form components integrate with React Hook Form context

### Data Fetching

- TanStack Query v5 configured in `src/lib/react-query.ts`
- Default settings: 10min stale time, no refetch on mount/focus
- Services in `src/services/` define typed API calls
- No Zustand store - use TanStack Query for server state

### Internationalization

- Next-intl integration with messages in `/messages/{locale}.json`
- Locale detection via `src/server/actions/locale`
- RTL support configured in theme system
- Navigation supports translation keys via `translateKey` property

## Development Workflows

### Build & Dev Commands

```bash
npm run dev          # Development with Turbopack
npm run build        # Production build
npm run lint         # ESLint check
npm run prettier:fix # Format code
```

### File Organization Rules

- API routes: `/src/app/api/` with proper route.ts structure
- Server actions: `/src/server/actions/` for server-side logic
- Types: `src/@types/` for shared TypeScript definitions
- Constants: `src/constants/` for app-wide constants
- Utils: `src/utils/` for pure utility functions

### Component Creation

When creating new UI components:

1. Create folder in `src/components/ui/ComponentName/`
2. Include `ComponentName.tsx` and type definitions
3. Export from `src/components/ui/index.ts`
4. Follow existing patterns for props interface and styling

### Adding New Routes

1. Create in appropriate app directory group
2. Update `src/configs/routes.config/` if needed
3. Add to navigation config if it should appear in menu
4. Ensure middleware handles protection correctly

## Key Dependencies

- **UI**: Custom component system + Tailwind CSS + Framer Motion
- **Data**: TanStack Query + Axios via HttpClient wrapper
- **Auth**: NextAuth v5 with Google OAuth
- **Forms**: React Hook Form + Hookform Resolvers
- **Tables**: TanStack Table with virtualization support
- **Charts**: ApexCharts + React ApexCharts
- **Editor**: Tiptap for rich text editing
- **DnD**: @hello-pangea/dnd for drag & drop

## Code Style

- TypeScript strict mode enabled
- ESLint extends Next.js core-web-vitals + TypeScript rules
- Prettier for formatting with specific project settings
- Use `satisfies` operator for type safety where applicable
- Prefer `const` assertions and explicit return types for public APIs

## Critical Integration Points

- Authentication middleware intercepts all requests
- Theme provider wraps the entire app with SSR theme detection
- Navigation provider handles dynamic menu structure
- Query client provider enables data fetching throughout the app
- Next-intl handles locale detection and message loading server-side

# replit.md

## Overview

This is a React Native/Expo mobile application with Clerk authentication. The app displays a personalized greeting with the user's name and the current date fetched from a backend API. It follows a minimal single-purpose design with authentication as the core requirement.

The project uses a monorepo structure with:
- **client/** - React Native/Expo mobile application
- **server/** - Express.js backend API
- **shared/** - Shared types and database schema

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React Native with Expo SDK 54
- **Navigation**: React Navigation with native stack navigator
- **State Management**: TanStack React Query for server state
- **Authentication**: Clerk SDK with secure token storage via expo-secure-store
- **Styling**: StyleSheet with a custom theming system supporting light/dark modes
- **Path Aliases**: `@/` maps to `./client`, `@shared/` maps to `./shared`

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Authentication**: Clerk Express middleware for API route protection
- **API Pattern**: RESTful endpoints with Bearer token authentication
- **Build Tool**: tsx for development, esbuild for production builds

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts`
- **Current Storage**: In-memory storage (MemStorage class) with PostgreSQL schema ready for migration
- **Migrations**: Drizzle Kit for database migrations (`./migrations` directory)

### Authentication Flow
- Clerk handles all authentication (sign up, sign in, session management)
- Token caching via expo-secure-store for mobile
- Protected API routes use `clerkMiddleware()` and `getAuth()` for verification
- Frontend checks `isSignedIn` state to render authenticated or unauthenticated screens

### Navigation Structure
- Unauthenticated: SignIn and SignUp screens
- Authenticated: Home screen only (single-purpose app)
- Stack-based navigation with no tab navigation

## External Dependencies

### Third-Party Services
- **Clerk**: Authentication provider (requires `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`)
- **PostgreSQL**: Database (requires `DATABASE_URL` environment variable)

### Key Environment Variables
- `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` - Clerk frontend key
- `CLERK_SECRET_KEY` - Clerk backend key (set automatically by Replit)
- `DATABASE_URL` - PostgreSQL connection string
- `EXPO_PUBLIC_DOMAIN` - API server domain for client requests
- `REPLIT_DEV_DOMAIN` - Replit development domain for CORS

### Development Commands
- `npm run expo:dev` - Start Expo development server
- `npm run server:dev` - Start Express backend in development
- `npm run db:push` - Push Drizzle schema to database
# CACES R489 Educational Platform

## Overview

This is a mobile-first educational web application designed to help users prepare for the CACES R489 forklift certification exam. The platform provides structured lessons extracted from training materials, interactive quizzes per chapter, full exam simulations, and progress tracking. It features multilingual support (French, Italian, Arabic) with per-definition translation capabilities, and a driving-test-app-inspired interface optimized for readability and learning.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server with HMR support
- Wouter for lightweight client-side routing (no React Router dependency)
- TanStack Query v5 for server state management and caching

**UI Component System**
- shadcn/ui component library based on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Design system follows Material Design principles with driving-test app aesthetics
- Mobile-first responsive design with fixed bottom navigation
- Component configuration in `components.json` with "new-york" style variant

**State Management Strategy**
- LocalStorage for offline-first progress tracking and quiz attempts
- No complex state management library - relying on React hooks and local storage
- Translation state managed at component level for per-definition translations
- Quiz state managed in page components with simple useState hooks

**Key Architectural Patterns**
- Card-based layout for lessons and quiz questions
- Sticky headers with bottom navigation for mobile UX
- Progressive disclosure for lesson content and translations
- Immediate feedback on quiz answers with explanations

### Backend Architecture

**Server Framework**
- Express.js server with TypeScript
- Vite middleware integration for development HMR
- Custom logging middleware for API request tracking
- Session support prepared but not currently implemented

**Data Layer**
- Currently using in-memory storage (`MemStorage` class) for user data
- Prepared for migration to PostgreSQL via Drizzle ORM
- Schema definitions in `shared/schema.ts` using Zod for validation
- Data currently loaded from static JSON/TypeScript files (`chapters.ts`, `questions.ts`)

**API Design Philosophy**
- RESTful API structure prepared but minimal implementation currently
- Routes registered via `registerRoutes` function in `server/routes.ts`
- Storage interface abstraction allows easy swapping between in-memory and database implementations
- Frontend primarily operates on static data with localStorage persistence

**Content Architecture**
- 19 chapters covering CACES R489 curriculum
- Each chapter contains multiple lessons with French text, optional images, and YouTube links
- Question bank organized by chapter with multiple-choice and true/false formats
- Offline-capable design - all content bundled at build time

### External Dependencies

**UI & Styling Libraries**
- @radix-ui/* (v1.x) - Accessible component primitives for dialogs, dropdowns, navigation, etc.
- Tailwind CSS v3 with custom configuration for design tokens
- class-variance-authority and clsx for dynamic className generation
- Lucide React for consistent iconography

**Database & ORM (Prepared but not fully implemented)**
- Drizzle ORM v0.39+ for type-safe database operations
- @neondatabase/serverless v0.10+ for Neon Postgres connection
- drizzle-zod for schema validation integration
- Configuration in `drizzle.config.ts` expects `DATABASE_URL` environment variable

**Form Management**
- React Hook Form via @hookform/resolvers for quiz answer selection
- Zod for runtime validation and type inference

**Utilities**
- date-fns v3 for date formatting in progress tracking
- nanoid for unique ID generation
- embla-carousel-react for potential image carousels

**Development Tools**
- tsx for TypeScript execution in development
- esbuild for production server bundling
- Replit-specific plugins for development banner and cartographer

**Translation System**
- Custom dictionary-based translation in `lib/translations.ts`
- No external translation API - offline-capable with static dictionaries
- Supports French (default), Italian, and Arabic
- Per-definition translation state to avoid translating entire pages

**Asset Management**
- Static assets served from `/attached_assets` directory
- Images expected to be extracted from PDF or sourced from stock
- Vite alias configuration for `@assets` path resolution

**Progressive Web App Considerations**
- Service worker not currently implemented but architecture supports offline capability
- LocalStorage used for progress persistence
- All educational content bundled at build time for offline access
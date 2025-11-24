# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Custom By User (Important - strictly follow)
- **CRITICAL**: Check claude-rules.md and follow carefully before you start - contains essential development rules
- Store memory or important information about this project in file claude-memory.md (Check memory before doing task and update memory after you finish the task)
- **STYLING RULES**: Always use Tailwind utility classes, reuse existing components from /components, no hard-coded hex values 

## Development Commands

### Essential Commands
- `npm run dev` - Start development server on localhost:3000
- `npm run build` - Build production bundle 
- `npm run start` - Start production server
- `npm run lint` - Run ESLint for code quality checks
- `npm run storybook` - Start Storybook development server on localhost:6006
- `npm run build-storybook` - Build Storybook for production

### Environment Setup
- Copy `.env.example` to `.env.local` and configure all required environment variables
- Required services: Supabase (auth/database), Stripe (payments), PostHog (analytics)

## Architecture Overview

### Stack
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript with strict mode
- **Styling**: Tailwind CSS
- **Authentication**: Supabase Auth with Google OAuth
- **Database**: Supabase (PostgreSQL)
- **Payments**: Stripe with webhook handling
- **Analytics**: Vercel Analytics (PostHog integration commented out)
- **Animations**: Framer Motion
- **UI Development**: Storybook 8.6.14 for component development

### Key Directory Structure
```
app/                    # Next.js App Router pages
├── api/               # API routes
│   ├── stripe/        # Stripe payment endpoints & webhooks
│   └── user/          # User management endpoints
├── auth/              # Authentication callbacks
├── dashboard/         # Protected dashboard page
├── pay/               # Payment flow page
└── profile/           # User profile management

components/            # Reusable React components
├── AuthContext.tsx    # Authentication state management
├── ProtectedRoute.tsx # Route protection wrapper
├── TopBar.tsx         # Navigation component
├── StripeBuyButton.tsx # Stripe payment integration
├── *.stories.tsx      # Storybook story files
└── [other components] # Various UI components

.storybook/            # Storybook configuration
├── main.ts            # Main Storybook config
└── preview.ts         # Global story settings

contexts/              # React context providers
utils/                 # Utility functions
├── supabase.ts        # Supabase client configuration
├── supabase-admin.ts  # Admin Supabase client
├── cors.ts            # CORS utilities
└── analytics.ts       # Analytics helpers

types/                 # TypeScript type definitions
hooks/                 # Custom React hooks for subscriptions/trials
```

### Database Schema
Core tables in Supabase:
- `users` - User profiles linked to auth.users
- `user_preferences` - User settings and onboarding status
- `user_trials` - Trial period management
- `user_subscriptions` - Stripe subscription tracking
- `stripe_sessions` - Checkout session management

### Authentication Flow
1. Google OAuth through Supabase Auth
2. Auth callback handled in `app/auth/callback/route.ts`
3. User context managed via AuthContext
4. Route protection via ProtectedRoute wrapper
5. Database trigger creates user records on signup

### Payment Integration
- Stripe Buy Buttons for subscription checkout
- Webhook handler at `/api/stripe/webhook` processes payment events
- Subscription status synced to Supabase database
- Trial periods managed through database triggers

### Security Features
- Next.js security headers configured in next.config.ts
- Row Level Security (RLS) policies on database
- CORS handling for API routes
- Environment variable validation

## Development Guidelines

### Code Conventions
- Use TypeScript strict mode
- Follow Next.js App Router patterns
- Client components marked with 'use client'
- Server actions for database operations
- Tailwind for all styling

### Component Patterns
- Context providers wrap app in layout.tsx
- Custom hooks for subscription/trial logic
- Error boundaries for analytics integration
- Loading states throughout UI

### API Patterns
- Route handlers follow Next.js 13+ conventions
- Webhook signature verification for Stripe
- Admin Supabase client for server operations
- CORS middleware for cross-origin requests

### Database Operations
- Use Supabase client for authenticated operations
- Admin client for server-side/webhook operations
- RLS policies enforce data access controls
- Database triggers handle user lifecycle events

### Storybook Development
- Component stories located in `components/*.stories.tsx`
- Configured for Tailwind CSS and TypeScript
- Includes essential addons: docs, controls, actions, interactions
- **Status**: ✅ **WORKING** - Successfully upgraded to Storybook 9.1.8 with Next.js 15 support
- **Recent Changes**: Upgraded from v8.6.14 to v9.1.8 with 5 automated migrations applied

## Common Tasks

### Adding New Payment Products
1. Create product in Stripe Dashboard
2. Update `StripeBuyButton` component with new button ID
3. Add webhook handling for new product events
4. Update database schema if needed

### Modifying User Flow
1. Check authentication requirements in ProtectedRoute
2. Update AuthContext if new auth methods needed
3. Consider trial/subscription status in UI logic
4. Test with various user states

### Environment Variables
All required variables are documented in `.env.example`. Key categories:
- Supabase: URL, anon key, service role key
- Stripe: publishable key, secret key, webhook secret, button IDs
- Analytics: PostHog configuration
- App URLs for different environments

## MCP Integration

This project includes MCP (Model Control Protocol) server configurations for enhanced AI development capabilities. The README.md contains detailed setup instructions for integrating Stripe and Supabase MCP servers to enable AI-assisted debugging and configuration management.
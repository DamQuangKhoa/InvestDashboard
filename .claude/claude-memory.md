# Claude Memory - Project Context & Learning

## Project Information

**Project Name**: Next.js MVP Demo with Stripe & Supabase
**Location**: `/Users/ted/learn/NextJS/mvp-demo/launch-mvp-stripe-nextjs-supabase`
**Type**: Full-stack web application template

### Technology Stack
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Authentication**: Supabase Auth + Google OAuth
- **Database**: Supabase (PostgreSQL)
- **Payments**: Stripe integration with webhooks
- **Analytics**: Vercel Analytics
- **Animations**: Framer Motion
- **UI Development**: Storybook 9.1.8 (successfully upgraded for Next.js 15 compatibility)
- **Icons**: Lucide React (project dependency for all icons)
- **Commit Validation**: Commitlint + Husky for conventional commits

### Key Architecture Points
- App Router structure with api routes for Stripe webhooks
- AuthContext for authentication state management
- ProtectedRoute wrapper for route protection
- Database triggers for user lifecycle management
- Stripe webhook handling for subscription sync
- Environment variables for all service configurations

### Important Files Created/Modified
- `.claude/CLAUDE.md` - Project instructions and architecture overview
- `.claude/claude-rules.md` - Development rules, MCP guidelines, and mandatory workflows
- `.claude/claude-memory.md` - This file for storing project context and learnings
- `.claude/claude-scratchpad.md` - Task planning and progress tracking
- `.claude/new-ui-component-wl.md` - UI component workflow guide (adapted for project)
- `.storybook/` - Storybook 9.1.8 configuration (upgraded from 8.6.14)
- `components/*.stories.tsx` - Component story files for UI development
- `commitlint.config.js` - Conventional commit validation rules
- `.husky/` - Git hooks for commit validation and pre-commit linting

## Project Development Insights

### Architecture Decisions
- **Well-structured SaaS template**: Complete auth/payment flow with Next.js 15 + Supabase + Stripe
- **Component organization**: `.claude/` directory for AI assistant configuration files
- **Development workflow**: Mandatory scratchpad updates for task continuity

### Technical Solutions That Work
- **Storybook 9.1.8 + Next.js 15**: Fully compatible (upgrade from 8.6.14 fixed webpack issues)
- **Conventional commits**: @commitlint/cli + husky for enforced commit standards
- **Project verification**: Next.js dev server (4.4s), production build (19 pages), all tools working

## User Preferences & Patterns
- **Documentation**: Prefers comprehensive documentation and structured approach
- **Task Management**: Requires mandatory scratchpad updates for all tasks (CRITICAL requirement)
- **Memory Management**: Requires memory updates for all project learnings and decisions
- **Code Quality**: Strict adherence to development rules (Tailwind CSS, component reuse, lucide-react icons)
- **Commit Standards**: Enforced conventional commits with validation
- **Workflow**: Uses custom workflow with `.claude/` directory organization
- **Tools**: Values MCP tool integration for enhanced development capabilities
- **Repository**: GitHub repo at https://github.com/DamQuangKhoa/test-mvp

## Development Context
- **Environment**: Local development setup required
- **Dependencies**: Supabase, Stripe, and PostHog accounts needed
- **Database**: Schema defined in `initial_supabase_table_schema.sql`
- **Available Scripts**:
  - `npm run dev` - Development server
  - `npm run storybook` - Component development
  - `npm run lint` - Code quality check  
  - `npm run build` - Production build
  - `npm run commit` - Interactive conventional commits

## Technical Insights & Lessons

### Storybook + Next.js Compatibility
- **Issue**: Storybook 8.x has compatibility issues with Next.js 15
- **Solution**: Upgrade to Storybook 9.1.8+ for Next.js 15 support
- **Command**: `npx storybook@latest upgrade`
- **Verified Working**: Storybook 9.1.8 fully compatible with Next.js 15.1.3

### Storybook Actions TypeScript Interface
- **Issue**: Storybook `action()` returns `void` but components may expect `Promise<void>`
- **Solution**: Wrap actions in async functions: `async (...args) => { action('name')(...args); }`
- **Pattern**: Always match component interface expectations in stories

### Husky Git Hooks Best Practices
- **Modern Setup**: Use `npx husky init` instead of deprecated `npx husky install`
- **V10 Compatibility**: Remove shell script headers from hook files
- **Pre-commit**: Run linting to catch issues before commits
- **Commit-msg**: Validate conventional commit format

### Icon Management
- **Standard**: Always use lucide-react for consistency
- **Pattern**: `import { IconName } from "lucide-react"`
- **Sizing**: Use Tailwind classes `h-4 w-4`, `h-5 w-5`, `h-6 w-6`

### Development Workflow Insights
- **Critical**: Scratchpad updates are mandatory for task continuity
- **Critical**: Memory updates preserve project knowledge across sessions
- **Organization**: `.claude/` directory keeps AI assistant config organized
- **Commits**: Conventional commits improve project maintainability

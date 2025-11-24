# Claude Code Instructions

During your interaction with the user, if you find anything reusable in this project (e.g. version of a library, model name), especially about a fix to a mistake you made or a correction you received, you should take note in the `Lessons` section in this file so you will not make the same mistake again.

## CRITICAL: Scratchpad Task Management (ALWAYS FOLLOW)

**MANDATORY WORKFLOW FOR ALL USER TASKS:**

1. **BEFORE starting ANY task from user:**
   - **ALWAYS read `claude-scratchpad.md` first** to understand current context
   - **ALWAYS update scratchpad** with new task details:
     - Clear old unrelated tasks if necessary
     - Add new task section with date and description
     - Plan and list all steps you need to take
     - Set initial task status to "in_progress"

2. **DURING task execution:**
   - **ALWAYS use TodoWrite tool** for complex tasks with multiple steps
   - **ALWAYS update scratchpad progress** when you finish subtasks
   - Mark completed steps with [X] and pending with [ ]
   - Update task status as you progress

3. **AFTER completing task:**
   - **ALWAYS update scratchpad** with completion status
   - **ALWAYS reflect on achievements** and lessons learned
   - **ALWAYS add to completed tasks history**
   - Mark final task status as "COMPLETED ✅"

**Why this is critical:**
- Maintains context across conversations
- Prevents losing important progress
- Helps plan next steps effectively
- Improves task depth and thoroughness
- Essential for maintaining project continuity

**NEVER skip scratchpad updates - this is as important as the actual coding work!**

## CRITICAL: Memory Management (ALWAYS FOLLOW)

**MANDATORY MEMORY WORKFLOW:**

1. **BEFORE starting ANY task:**
   - **ALWAYS read `claude-memory.md` first** to understand project history and context
   - Check for relevant past decisions, lessons, and project insights

2. **DURING and AFTER task completion:**
   - **ALWAYS update `claude-memory.md`** when you discover or learn:
     - Important project decisions and their reasoning
     - Technical solutions that worked well
     - Problems encountered and how they were solved
     - User preferences and requirements
     - Architecture insights and patterns
     - Library/dependency information and versions
     - Configuration details that matter
     - Any recurring issues or solutions
   
   **IMPORTANT: Task Management Clarification:**
   - **Tasks**: Only update in `claude-scratchpad.md` (NOT in memory)
   - **Keep only recent 10 tasks** in scratchpad, remove older completed tasks
   - **Memory is for**: Technical knowledge, insights, patterns, and solutions (NOT task history)

3. **Memory content should include:**
   - **Date** of when the memory was added
   - **Context** of what task/situation led to this knowledge
   - **Technical details** that might be needed later
   - **User preferences** and specific requirements
   - **Lessons learned** from mistakes or successes

**Why memory management is critical:**
- Prevents repeating the same research
- Maintains continuity across different conversations
- Preserves important project decisions and reasoning
- Helps maintain consistency in development approach
- Essential for long-term project success

**NEVER skip memory updates - project knowledge must be preserved!**

# Development Rules & Guidelines

## Styling & UI Guidelines

### Tailwind CSS Rules (STRICTLY ENFORCE)
- **ALWAYS use Tailwind utility classes** instead of custom CSS or inline styles
- **NO hard-coded hex values**: Use `bg-red-500` NOT `bg-[#ff0000]`
- **NO custom CSS classes** unless absolutely necessary
- **NO inline styles** (`style={{}}`) unless truly required for dynamic values

### Custom Colors
- If a specific color is not available in Tailwind's default palette, **add it to the @theme section in `global.css`**
- **NEVER use inline hex values** like `bg-[#ff0000]`
- Example of proper custom color addition:
```css
@theme {
  colors: {
    brand: {
      primary: '#your-color-here',
      secondary: '#another-color'
    }
  }
}
```

### Component Architecture
- **IMPORTANT: Always use existing components from `/components` when possible**
- **Reuse before creating**: Check existing components before building new ones
- **UI components location**: Place all UI components in `/components` directory
- **Avoid duplication**: If similar functionality exists, extend or refactor existing components

### Icons & Assets
- **ALWAYS use lucide-react for icons** - Project has this dependency installed
- **NO other icon libraries** unless absolutely necessary (Font Awesome, React Icons, etc.)
- **Import icons directly**: `import { Search, User, Settings } from "lucide-react"`
- **Consistent icon sizing**: Use Tailwind classes like `h-4 w-4`, `h-5 w-5`, `h-6 w-6`
- **Example**: `<Search className="h-4 w-4" />` instead of custom SVGs

### Code Organization
- Components should be self-contained and reusable
- Follow the existing component patterns in the codebase
- Use TypeScript interfaces for all component props
- Maintain consistency with existing naming conventions

### Git Commit Guidelines (ENFORCED)
- **Use conventional commits**: All commits must follow conventional commit format
- **Commit format**: `type(scope): description`
- **Available types**:
  - `feat`: New feature
  - `fix`: Bug fix
  - `docs`: Documentation changes
  - `style`: Code style changes (formatting, etc)
  - `refactor`: Code refactoring
  - `perf`: Performance improvements
  - `test`: Adding or updating tests
  - `chore`: Maintenance tasks
  - `ci`: CI/CD changes
  - `build`: Build system changes
  - `revert`: Revert previous commit
- **Use interactive commits**: `npm run commit` for guided commit creation
- **Examples**:
  - `feat: add user authentication`
  - `fix: resolve payment processing bug`
  - `docs: update installation guide`
  - `style: format code with prettier`


# MCP Tools Available

Claude Code uses MCP (Model Context Protocol) servers for enhanced functionality. Use these strategically based on task requirements.

## Context7 MCP - Library Documentation

Use for library-specific questions and documentation:

```
1. Resolve library ID: mcp__context7__resolve-library-id
2. Get documentation: mcp__context7__get-library-docs
```

**Best for**: React, Vue, Express, Chrome APIs, framework documentation

## Supabase MCP - Database & Backend

Use for database operations and backend functionality:

```
- Project management: list/create projects with cost confirmation
- Database operations: execute SQL, apply migrations, manage tables
- Edge Functions: deploy and manage serverless functions
- Security monitoring: check advisors, get logs
```

**Best for**: Database setup, migrations, serverless functions, TypeScript generation

## Exa AI MCP - Web Research

Use for intelligent web search and content analysis:

```
- Web search: mcp__exa__web_search_exa
- Company research: mcp__exa__company_research_exa
- URL content extraction: mcp__exa__crawling_exa
- Deep research: mcp__exa__deep_researcher_start + check
```

**Best for**: Current information, research tasks, content extraction

## Mem0 MCP - Memory Management (LIMITED: 1,000 monthly retrievals)

Use strategically for context storage:

```
- Add memory: mcp__mem0-mcp__add-memory
- Search memories: mcp__mem0-mcp__search-memories
```

**Use for**: Critical decisions, user preferences, recurring solutions
**Avoid**: Simple questions, one-off tasks, clear current context

## MCP Server Usage Strategy

### Context7 MCP - Library Documentation

- **Use for**: React, Vue, Express, Chrome APIs, framework ....documentation
- **Two-step process**: resolve-library-id → get-library-docs
- **Topic filtering**: Use for focused results (hooks, routing, etc.)
- **Don't use for**: Project code, general concepts, basic syntax

### Supabase MCP - Database & Backend

- **Use for**: Database setup, migrations, Edge Functions, TypeScript generation
- **Features**: Project/organization management, cost confirmation, security monitoring
- **Development workflow**: Create/manage branches, merge, rebase, reset
- **Don't use for**: Non-Supabase databases, frontend-only tasks

### GitHub MCP - Repository Management

- **Use for**: Repository management, issues, PRs, code reviews, security alerts
- **Key tools**: Search (code/repos/users/orgs), Copilot integration, notifications
- **Workflow automation**: GitHub Actions, workflow runs, artifacts
- **Don't use for**: Local git operations, non-GitHub repos

### Exa AI MCP - Web Research

- **Use for**: Web search, company research, LinkedIn searches, deep research
- **Content extraction**: URL crawling, academic/technical research
- **Don't use for**: Local searches, existing codebase questions

### Mem0 MCP (Limited - Use Wisely - 1,000 monthly retrievals)

- **HIGH PRIORITY**: User preferences, complex project decisions, recurring solutions
- **SEARCH WISELY**: Only for complex tasks needing context, explicit past conversation references
- **AVOID**: Simple questions, one-off tasks, when current context is sufficient
- **LOCAL BACKUP**: Critical memories also stored in memory.md for permanent reference

# Lessons

## User Specified Lessons

## Claude Code Learned

# Scratchpad

## Todo Tracking

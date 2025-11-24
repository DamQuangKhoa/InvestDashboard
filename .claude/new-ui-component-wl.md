# UI Component Implementation Workflow

This workflow outlines the efficient process for creating new UI components in our React TypeScript project, following design system principles, leveraging existing components for consistency, and providing comprehensive Storybook documentation.

## Prerequisites

- Clear component requirements and specifications
- Understanding of the project's component architecture and design system
- Access to existing components in `/components` directory
- Familiarity with our Tailwind CSS + TypeScript setup

## Workflow Overview

This workflow follows a **component-driven development** approach:

1. **Analyze** component requirements and specifications
2. **Identify** and leverage existing components from `/components`
3. **Implement** or update components with proper architecture
4. **Document** with comprehensive Storybook stories
5. **Validate** implementation against requirements and coding standards

## Workflow Steps

### 1. Analyze Component Requirements

#### 1.1 Define component specifications

- **Component purpose**: What problem does this component solve?
- **Component variants**: Different visual styles (primary, secondary, outline, etc.)
- **Component sizes**: Different size options (sm, md, lg, etc.)
- **Component states**: All interactive states (default, hover, focus, active, disabled, loading)
- **Props interface**: What data/configuration the component needs
- **Accessibility requirements**: WCAG 2.1 AA compliance needs

#### 1.2 Review existing design system

- Check current components in `/components` directory
- Review existing design tokens in CSS files
- Identify any new tokens or variations needed
- Note component hierarchy and composition patterns

### 2. Identify and Leverage Existing Components

#### 2.1 Search for existing similar components

```bash
# Search through components directory
ls components/
grep -r "Button\|Input\|Card" components/
# Check for TypeScript interfaces
grep -r "interface.*Props" components/
```

**Current available components** (as reference):
- `LoadingSpinner.tsx` - Loading states
- `LoginForm.tsx` - Form component pattern
- `MetricCard.tsx` - Card component pattern  
- `TypewriterEffect.tsx` - Animation component pattern
- `TopBar.tsx` - Navigation component pattern

- Identify components that could be reused or extended
- Check for similar functionality in existing codebase
- Review component patterns and architectural decisions

#### 2.2 Evaluate component reusability

- **Prioritize existing components**: Use existing components when available
- **Assess component fit**: Determine if existing components meet requirements
- **Plan component composition**: Identify how to combine existing components
- **Document gaps**: Note where new components or variants are needed

#### 2.3 Component decision matrix

| Scenario                                         | Action                                                   |
| ------------------------------------------------ | -------------------------------------------------------- |
| Similar component exists & matches requirements | ✅ Use existing component with minimal adjustments       |
| Similar component exists but needs variants     | 🔄 Extend existing component with new variants           |
| Similar component exists with different purpose | 🔀 Refactor to create reusable component                 |
| No suitable component exists                     | 🆕 Create new component following design system patterns |

### 3. Update or Create Design Tokens

#### 3.1 Review and update design tokens

- Open `app/globals.css` and review existing token structure
- Compare requirements with current design token implementation
- Use semantic naming conventions that reflect component purpose

#### 3.2 Implement missing design tokens

Add new tokens following our Tailwind CSS + CSS custom properties pattern:

```css
/* Add to global.css in @theme section */
@theme {
  colors: {
    component: {
      primary: '#your-primary-color',
      secondary: '#your-secondary-color',
      /* Never use hard-coded hex values in components */
    }
  }
}

/* Or use CSS custom properties for complex tokens */
:root {
  /* Component-specific semantic tokens */
  --component-bg-primary: oklch(0.2 0.15 250);
  --component-fg-primary: oklch(1 0 0);
  --component-border-default: oklch(0.9 0.02 250);
}

/* Dark mode overrides if needed */
.dark {
  --component-bg-primary: oklch(0.8 0.15 250);
  --component-fg-primary: oklch(0.1 0 0);
}
```

#### 3.3 Validate token consistency

- Ensure all component states have corresponding tokens
- Verify accessibility contrast ratios meet WCAG 2.1 AA standards
- Test tokens across light/dark modes

### 4. Implement or Update Component

#### 4.1 Component architecture planning

Follow these architectural principles:

```typescript
// Component file structure template - save in /components/ComponentName.tsx
import { forwardRef, type ComponentProps } from "react";

// Component interface using our current pattern
interface ComponentProps extends ComponentProps<"button"> {
  variant?: "default" | "secondary" | "outline" | "ghost";
  size?: "sm" | "default" | "lg";
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

// Helper function for conditional classes (if not available, create one)
function cn(...classes: (string | undefined | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

// Component implementation using Tailwind classes directly
const Component = forwardRef<HTMLButtonElement, ComponentProps>(
  ({ className, variant = "default", size = "default", loading, leftIcon, rightIcon, children, disabled, ...props }, ref) => {
    // Base classes that apply to all variants
    const baseClasses = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";
    
    // Variant classes
    const variantClasses = {
      default: "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800",
      secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300 active:bg-gray-400",
      outline: "border border-gray-300 bg-transparent hover:bg-gray-50 active:bg-gray-100",
      ghost: "hover:bg-gray-100 active:bg-gray-200",
    };
    
    // Size classes
    const sizeClasses = {
      sm: "h-8 px-3 text-sm",
      default: "h-10 px-4 py-2",
      lg: "h-12 px-6 text-lg",
    };
    
    // Loading and disabled state classes
    const stateClasses = loading ? "cursor-wait opacity-70" : "";

    return (
      <button
        className={cn(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          stateClasses,
          className
        )}
        ref={ref}
        disabled={disabled || loading}
        aria-disabled={disabled || loading}
        {...props}
      >
        {leftIcon && <span className="mr-2">{leftIcon}</span>}
        {children}
        {rightIcon && <span className="ml-2">{rightIcon}</span>}
        {loading && (
          <svg className="ml-2 h-4 w-4 animate-spin" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        )}
      </button>
    );
  }
);

Component.displayName = "Component";
export { Component, type ComponentProps };
```

#### 4.2 Implement all interactive states

Ensure comprehensive state coverage:

- **Default**: Base appearance and behavior
- **Hover**: `hover:` prefixes with smooth transitions
- **Focus**: `focus:` and `focus-visible:` for keyboard navigation
- **Active/Pressed**: `active:` for immediate user feedback
- **Disabled**: `disabled:` with proper accessibility attributes
- **Loading**: Custom loading states with appropriate indicators
- **Error**: Error states for form components

#### 4.3 Accessibility implementation

```typescript
// Accessibility checklist implementation:
// ✅ Semantic HTML elements
// ✅ ARIA attributes where needed
// ✅ Keyboard navigation support
// ✅ Focus management
// ✅ Screen reader compatibility
// ✅ Color contrast compliance
// ✅ Motion preferences respect

// Example accessibility enhancements:
<button
  aria-label={ariaLabel || children}
  aria-describedby={errorId}
  aria-invalid={error ? "true" : "false"}
  tabIndex={disabled ? -1 : 0}
  role="button"
  // ... other props
>
```

### 5. Create Comprehensive Storybook Documentation

#### 5.1 Create component story file

Create `components/[ComponentName].stories.tsx` (following our project structure):

```typescript
import type { Meta, StoryObj } from "@storybook/nextjs";
import { Component } from "./component"; // Relative import for component

const meta: Meta<typeof Component> = {
  title: "UI/Component",
  component: Component,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "A versatile component that follows design system principles and project requirements.",
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["default", "secondary", "outline", "ghost"],
      description: "The visual variant of the component",
    },
    size: {
      control: { type: "select" },
      options: ["sm", "default", "lg"],
      description: "The size variant of the component",
    },
    loading: {
      control: { type: "boolean" },
      description: "Shows loading state",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Disables the component",
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
  args: {
    children: "Button",
  },
};

// Variant stories
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Component variant="default">Default</Component>
      <Component variant="secondary">Secondary</Component>
      <Component variant="outline">Outline</Component>
      <Component variant="ghost">Ghost</Component>
    </div>
  ),
};

// Size stories
export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Component size="sm">Small</Component>
      <Component size="default">Default</Component>
      <Component size="lg">Large</Component>
    </div>
  ),
};

// State stories
export const AllStates: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Component>Default</Component>
      <Component loading>Loading</Component>
      <Component disabled>Disabled</Component>
    </div>
  ),
};

// Interactive examples
export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Component leftIcon="🏠">Home</Component>
      <Component rightIcon="→">Next</Component>
      <Component leftIcon="💾" rightIcon="✓">Save</Component>
    </div>
  ),
};

// Playground for testing
export const Playground: Story = {
  args: {
    children: "Button",
    variant: "default",
    size: "default",
    loading: false,
    disabled: false,
  },
};
```

#### 5.2 Add comprehensive documentation

```typescript
// In the story file, add detailed documentation:
export const Documentation: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Usage</h3>
        <p>This component provides a consistent interface for user interactions...</p>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-2">Design System Integration</h3>
        <p>Follows the design tokens defined in app.css and maintains consistency with design specifications.</p>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-2">Accessibility</h3>
        <ul>
          <li>✅ Keyboard navigation support</li>
          <li>✅ Screen reader compatible</li>
          <li>✅ WCAG 2.1 AA compliant</li>
          <li>✅ Focus management</li>
        </ul>
      </div>
    </div>
  ),
};
```

### 6. Validate Implementation

#### 6.1 Requirements validation checklist

- [ ] **Visual accuracy**: Compare implementation with requirements/mockups
- [ ] **Responsive behavior**: Test across different screen sizes
- [ ] **Interactive states**: Verify all states work correctly
- [ ] **Animation timing**: Ensure smooth transitions and interactions
- [ ] **Design token usage**: Confirm all styling uses Tailwind utilities and design tokens

#### 6.2 Technical validation

- [ ] **Code quality**: Run `npm run lint` and TypeScript checks pass
- [ ] **Build success**: Run `npm run build` to ensure no build errors
- [ ] **Performance**: No unnecessary re-renders or memory leaks
- [ ] **Accessibility**: Screen reader and keyboard navigation work correctly
- [ ] **Storybook build**: Run `npm run storybook` - Stories render correctly and documentation is complete

#### 6.3 Integration testing

- [ ] **Component composition**: Works correctly with other components
- [ ] **Theme switching**: Handles light/dark mode transitions
- [ ] **Props validation**: All prop combinations work as expected
- [ ] **Error handling**: Graceful handling of invalid props or states

## Best Practices & Standards

### Development Standards

1. **Code Organization**
   - One component per file with clear exports
   - Consistent naming conventions (PascalCase for components)
   - Proper TypeScript interfaces and type exports
   - Clean separation of concerns (styles, logic, types)
   - **CRITICAL**: Always check existing components in `/components` before creating new ones

2. **Styling Standards (STRICTLY ENFORCE)**
   - **ALWAYS use Tailwind utility classes** instead of custom CSS or inline styles
   - **NO hard-coded hex values**: Use `bg-red-500` NOT `bg-[#ff0000]`
   - **NO custom CSS classes** unless absolutely necessary
   - **NO inline styles** (`style={{}}`) unless truly required for dynamic values
   - **Custom colors**: Add to `@theme` section in `global.css`, never use inline hex values
   - **Mobile-first responsive design** with proper breakpoints

3. **Component API Design**
   - **Predictable prop names** that match design system terminology
   - **Sensible defaults** for all optional props
   - **Flexible composition** through proper children and slot patterns
   - **Backward compatibility** when extending existing components
   - **Reuse before creating**: Extend or refactor existing components instead of duplicating

### Performance Optimization

1. **Bundle Size Management**
   - Tree-shakeable exports
   - Lazy loading for complex components
   - Minimal dependency footprint

2. **Runtime Performance**
   - Memoization where appropriate (`useMemo`, `useCallback`)
   - Efficient re-rendering patterns
   - Optimized animation performance

### Accessibility Excellence

1. **WCAG 2.1 AA Compliance**
   - Color contrast ratios ≥ 4.5:1 for normal text
   - Color contrast ratios ≥ 3:1 for large text
   - Support for high contrast mode

2. **Keyboard Navigation**
   - Logical tab order
   - Visible focus indicators
   - Proper focus management in modals/dialogs

3. **Screen Reader Support**
   - Semantic HTML structure
   - Appropriate ARIA labels and descriptions
   - Live region announcements for dynamic content

### Documentation Standards

1. **Storybook Documentation**
   - Comprehensive story coverage (variants, states, use cases)
   - Clear descriptions and usage examples
   - Interactive controls for all props
   - Design system integration examples

2. **Code Documentation**
   - JSDoc comments for all public APIs
   - Clear component and prop descriptions
   - Migration guides for breaking changes

## Example: Complete Button Implementation

### 1. Design extraction result:

```typescript
// From Figma Devmode MCP extraction:
const figmaDesignSpec = {
  variants: ["primary", "secondary", "outline", "ghost"],
  sizes: ["small", "medium", "large"],
  states: ["default", "hover", "focus", "active", "disabled", "loading"],
  tokens: {
    "button-primary-bg": "oklch(0.2 0.15 250)",
    "button-primary-fg": "oklch(1 0 0)",
    // ... other tokens
  },
};
```

### 2. Updated design tokens in app/globals.css:

```css
@theme {
  colors: {
    button: {
      primary: '#2563eb',    /* Use your actual primary color */
      secondary: '#64748b',  /* Use your actual secondary color */
    }
  }
}

/* Or use CSS custom properties for more complex tokens */
:root {
  --button-primary-bg: oklch(0.2 0.15 250);
  --button-primary-fg: oklch(1 0 0);
  /* ... other tokens */
}
```

### 3. Component implementation:

```typescript
// Using our current tech stack (Tailwind classes directly)
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "default", size = "default", className, ...props }, ref) => {
    const baseClasses = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50";
    
    const variantClasses = {
      default: "bg-blue-600 text-white hover:bg-blue-700",
      secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300",
      outline: "border border-gray-300 bg-transparent hover:bg-gray-50",
      ghost: "hover:bg-gray-100",
    };
    
    const sizeClasses = {
      sm: "h-9 px-3 text-sm",
      default: "h-10 px-4 py-2",
      lg: "h-11 px-8 text-base",
    };
    
    return (
      <button
        className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
        ref={ref}
        {...props}
      />
    );
  }
);
```

### 4. Comprehensive Storybook stories:

```typescript
export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-4">
      <Button variant="default">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  ),
};
```

## Workflow Completion

Upon completing this workflow, you should have:

✅ **Modern component implementation** that follows our project's coding standards  
✅ **Reusable, composable components** that leverage existing components when possible  
✅ **Comprehensive Storybook documentation** with interactive examples  
✅ **Production-ready code** that meets all accessibility and performance standards  
✅ **Design system integration** that maintains consistency across the application  
✅ **Future-proof architecture** that supports easy maintenance and extension

This workflow ensures that your components are maintainable, accessible, follow our strict Tailwind CSS rules, and are well-documented for the entire development team.

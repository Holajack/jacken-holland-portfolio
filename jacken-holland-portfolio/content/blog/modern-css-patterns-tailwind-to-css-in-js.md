---
title: "Modern CSS Patterns: From Tailwind to CSS-in-JS"
date: "2024-12-07"
excerpt: "Compare utility-first CSS, CSS Modules, styled-components, and modern CSS features to choose the right styling approach for your project's needs."
author: "Jacken Holland"
tags: ["CSS", "Tailwind", "CSS-in-JS", "Web Development", "Frontend"]
readTime: "8 min read"
---

The CSS ecosystem has exploded with options. Tailwind, CSS Modules, styled-components, Emotion, vanilla-extract—each promises to solve CSS's fundamental challenges differently. After using all of them in production, here's what I've learned about when to reach for each approach.

## The Fundamental CSS Problems

Before diving into solutions, let's acknowledge what we're solving for:

1. **Global namespace** - Everything is global by default, causing naming collisions
2. **Dead code elimination** - Hard to know what CSS is actually used
3. **Non-deterministic specificity** - The cascade is powerful but unpredictable
4. **No dependency management** - Can't import CSS from JavaScript easily
5. **Limited tooling** - No type safety or autocomplete

Different approaches solve different subsets of these problems. The key is matching the solution to your actual needs.

## Tailwind: Utility-First Philosophy

Tailwind is having a moment, and for good reason. It's not just utility classes—it's a design system with constraints.

### When Tailwind Excels

Tailwind shines when you want to move fast without leaving your markup. Here's a responsive card component:

```tsx
export function ProductCard({ product }) {
  return (
    <div className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-xl">
      <div className="aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
        />
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900">
          {product.name}
        </h3>
        <p className="mt-1 text-sm text-gray-600 line-clamp-2">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">
            ${product.price}
          </span>
          <button className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
```

This component is fully responsive, accessible, and maintainable without writing a single line of CSS. The hover effects, focus states, and responsive sizing all come from Tailwind utilities.

### The Tailwind Configuration That Matters

Don't use Tailwind defaults blindly. Customize it to match your design system:

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          // ... your brand colors
          900: '#0c4a6e',
        }
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        // Custom spacing that fits your grid
      },
      fontSize: {
        'xxs': '0.625rem',
        // Custom font sizes
      }
    }
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/container-queries'),
  ]
}
```

The plugins are game-changers. `@tailwindcss/forms` gives you beautiful form styles out of the box. `@tailwindcss/typography` makes long-form content readable with a single `prose` class.

### Composing Utilities with @apply

For repeated patterns, extract utilities into components or use `@apply`:

```css
/* styles/components.css */
@layer components {
  .btn-primary {
    @apply rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2;
  }

  .card {
    @apply rounded-lg border border-gray-200 bg-white p-6 shadow-sm;
  }
}
```

But use this sparingly. The power of Tailwind is seeing all styles in the markup. Extract only when you have identical patterns across many components.

### When to Avoid Tailwind

Tailwind isn't ideal for:
- **Complex animations** - Keyframe animations are verbose in utility classes
- **Component libraries** - Giving users utility classes as APIs is unwieldy
- **Heavy dynamic styling** - Computing classes from props gets messy

For these cases, reach for different tools.

## CSS Modules: Scoped Simplicity

CSS Modules give you the power of traditional CSS with automatic scoping. They're the pragmatic middle ground.

### The CSS Modules Approach

```css
/* ProductCard.module.css */
.card {
  border: 1px solid var(--color-gray-200);
  border-radius: 0.5rem;
  background: white;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  transition: box-shadow 0.2s;
}

.card:hover {
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

.image {
  aspect-ratio: 1;
  overflow: hidden;
  background: var(--color-gray-100);
}

.image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.card:hover .image img {
  transform: scale(1.05);
}

.title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--color-gray-900);
}
```

```tsx
// ProductCard.tsx
import styles from './ProductCard.module.css';

export function ProductCard({ product }) {
  return (
    <div className={styles.card}>
      <div className={styles.image}>
        <img src={product.image} alt={product.name} />
      </div>
      <h3 className={styles.title}>{product.name}</h3>
    </div>
  );
}
```

The CSS compiles to unique class names like `ProductCard_card__a8c3b`, preventing naming collisions. You write normal CSS but get scoping for free.

### Composing Styles in CSS Modules

CSS Modules support composition, letting you build complex styles from simple ones:

```css
/* buttons.module.css */
.button {
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  font-weight: 500;
  transition: all 0.2s;
}

.primary {
  composes: button;
  background: var(--color-blue-600);
  color: white;
}

.secondary {
  composes: button;
  background: transparent;
  color: var(--color-blue-600);
  border: 1px solid var(--color-blue-600);
}
```

This gives you reusability without the cascade headaches.

### When CSS Modules Win

CSS Modules are ideal when:
- You want traditional CSS workflow with modern scoping
- Your team knows CSS well and doesn't want to learn new syntax
- You need fine-grained control over complex animations
- You're building a component library that exports CSS

## CSS-in-JS: Styled-Components and Emotion

CSS-in-JS moves styling into JavaScript, enabling true dynamic styling and component encapsulation.

### Styled-Components for Dynamic Theming

```tsx
import styled from 'styled-components';

const Button = styled.button<{ variant: 'primary' | 'secondary'; size: 'sm' | 'md' | 'lg' }>`
  padding: ${props => props.size === 'sm' ? '0.5rem 1rem' : props.size === 'md' ? '0.75rem 1.5rem' : '1rem 2rem'};
  font-size: ${props => props.size === 'sm' ? '0.875rem' : props.size === 'md' ? '1rem' : '1.125rem'};
  border-radius: 0.375rem;
  font-weight: 500;
  transition: all 0.2s;

  ${props => props.variant === 'primary' && `
    background: ${props.theme.colors.primary};
    color: white;
    border: none;

    &:hover {
      background: ${props.theme.colors.primaryDark};
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
  `}

  ${props => props.variant === 'secondary' && `
    background: transparent;
    color: ${props.theme.colors.primary};
    border: 1px solid ${props.theme.colors.primary};

    &:hover {
      background: ${props.theme.colors.primary};
      color: white;
    }
  `}
`;

// Usage with TypeScript autocomplete
<Button variant="primary" size="md">Click me</Button>
```

The power here is the tight integration with JavaScript. Themes, props, and logic all work together seamlessly.

### Theming with Context

```tsx
import { ThemeProvider } from 'styled-components';

const lightTheme = {
  colors: {
    primary: '#3b82f6',
    primaryDark: '#2563eb',
    background: '#ffffff',
    text: '#1f2937',
  }
};

const darkTheme = {
  colors: {
    primary: '#60a5fa',
    primaryDark: '#3b82f6',
    background: '#1f2937',
    text: '#f9fafb',
  }
};

function App() {
  const [theme, setTheme] = useState('light');

  return (
    <ThemeProvider theme={theme === 'light' ? lightTheme : darkTheme}>
      <AppContent />
    </ThemeProvider>
  );
}
```

Theme switching becomes trivial. Every styled component automatically responds to theme changes.

### The Performance Consideration

CSS-in-JS has runtime overhead—styles are generated in JavaScript and injected into the page. For most apps this is fine, but server-side rendering can be tricky.

Modern solutions like **vanilla-extract** solve this by extracting styles at build time:

```typescript
// styles.css.ts
import { style } from '@vanilla-extract/css';

export const card = style({
  border: '1px solid #e5e7eb',
  borderRadius: '0.5rem',
  padding: '1.5rem',
  background: 'white',

  ':hover': {
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
  }
});

export const title = style({
  fontSize: '1.125rem',
  fontWeight: 600,
  color: '#1f2937',
});
```

```tsx
// ProductCard.tsx
import * as styles from './styles.css';

export function ProductCard({ product }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{product.name}</h3>
    </div>
  );
}
```

You get type safety and composition like CSS-in-JS but zero runtime overhead. Styles compile to static CSS files.

## Modern CSS Features: The Native Alternative

CSS itself has evolved dramatically. Custom properties, container queries, and cascade layers solve many problems that required tools before.

### CSS Custom Properties for Theming

```css
:root {
  --color-primary: #3b82f6;
  --color-primary-dark: #2563eb;
  --color-background: #ffffff;
  --color-text: #1f2937;
  --spacing-unit: 0.25rem;
}

[data-theme="dark"] {
  --color-primary: #60a5fa;
  --color-primary-dark: #3b82f6;
  --color-background: #1f2937;
  --color-text: #f9fafb;
}

.card {
  background: var(--color-background);
  color: var(--color-text);
  padding: calc(var(--spacing-unit) * 6);
}
```

Theme switching without JavaScript:

```html
<html data-theme="dark">
```

### Container Queries for True Component Isolation

Container queries let components adapt to their container size, not the viewport:

```css
.card-container {
  container-type: inline-size;
}

.card {
  display: grid;
  gap: 1rem;
}

/* When container is > 500px, switch to horizontal layout */
@container (min-width: 500px) {
  .card {
    grid-template-columns: 200px 1fr;
  }
}
```

This is revolutionary for component libraries. Components can be responsive regardless of where they're placed.

### Cascade Layers for Predictable Specificity

Cascade layers solve specificity wars:

```css
@layer reset, base, components, utilities;

@layer reset {
  * { margin: 0; padding: 0; }
}

@layer base {
  body { font-family: system-ui; }
}

@layer components {
  .button { padding: 0.5rem 1rem; }
}

@layer utilities {
  .text-center { text-align: center; }
}
```

Layers have defined priority regardless of source order or specificity. Utilities always win, even with simple class selectors.

## Choosing the Right Approach

Here's my decision framework:

**Use Tailwind when:**
- Building prototypes or MVPs quickly
- You want design consistency without fighting CSS
- Your team is small to medium sized
- Components are mostly static layouts

**Use CSS Modules when:**
- You love writing CSS and want scoping
- Complex animations are central to your UI
- You need fine-grained control
- Your team has strong CSS skills

**Use CSS-in-JS when:**
- Heavy dynamic styling based on props/state
- Building a component library
- Theming is a core requirement
- You want colocation of styles with components

**Use vanilla-extract when:**
- You want CSS-in-JS DX without runtime cost
- Server-side rendering performance matters
- You need type safety for styles

**Use modern CSS when:**
- You're starting fresh and can use latest features
- You want zero build tools for styling
- Browser support allows (container queries are 90%+)

## Hybrid Approaches Work

Don't feel locked into one approach. I often use:

- **Tailwind for layout** - Grid, flex, spacing, responsive utilities
- **CSS Modules for complex components** - Animations, advanced selectors
- **CSS custom properties for theming** - Works with any approach

```tsx
// Hybrid example
import styles from './Card.module.css';

export function Card({ children }) {
  return (
    <div className={`${styles.card} p-6 rounded-lg shadow-md`}>
      {children}
    </div>
  );
}
```

Tailwind handles common utilities, CSS Modules handle component-specific styles.

## The Future: CSS is Getting Better

With container queries, cascade layers, `:has()` selector, and ongoing improvements, native CSS is becoming more powerful. Tools like Tailwind and CSS-in-JS filled gaps—those gaps are shrinking.

But tools also provide value beyond filling gaps. Tailwind's design system and constraint-based approach is valuable even with perfect CSS. CSS-in-JS's component colocation improves DX regardless of CSS capabilities.

The best choice depends on your team, project requirements, and timeline. Understand the tradeoffs, pick what fits your context, and don't be dogmatic. All these approaches can build great UIs—what matters is shipping something maintainable and performant.

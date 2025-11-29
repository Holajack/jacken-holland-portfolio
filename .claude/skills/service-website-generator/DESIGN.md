# Design Guidelines for Service Websites

**CRITICAL: Reference the `frontend-aesthetics` skill for full design guidance!**

Avoid generic "AI slop" aesthetics. Create distinctive, professional service business websites.

## Typography (from frontend-aesthetics)

**NEVER use:**
- Inter, Roboto, Open Sans, Lato, Arial
- Default system fonts
- Space Grotesk (becoming overused)

**Premium font choices:**
- **Display/Headers**: Cabinet Grotesk, Clash Display, Satoshi, General Sans
- **Body**: Plus Jakarta Sans, Outfit, DM Sans, Source Sans 3
- **Technical**: IBM Plex Sans, JetBrains Mono, Fira Code

**Good choices by service type:**

| Service Type | Recommended Fonts |
|--------------|-------------------|
| Trades (Plumbing, HVAC, Electrical) | Plus Jakarta Sans, Outfit, Source Sans 3 |
| Cleaning Services | Nunito, DM Sans, Bricolage Grotesque |
| Professional Services | Playfair Display + Source Serif, Crimson Pro |
| Marketing/B2B | Cabinet Grotesk, Satoshi, Plus Jakarta Sans |
| Technical/Industrial | IBM Plex Sans, JetBrains Mono |

**Pairing principle**: High contrast = interesting. Display + monospace, serif + geometric sans.

**Use extremes**: 100/200 weight vs 800/900, not 400 vs 600. Size jumps of 3x+, not 1.5x.

## Tailwind v4 Compatibility (CRITICAL)

```css
/* app/globals.css */
@import "tailwindcss";
@config "../tailwind.config.ts";

/* Fonts loaded via next/font/google - NO @import for fonts */
```

**Breaking changes to avoid:**
- **Never use**: `space-x-*`, `space-y-*` (removed in v4 - use `gap-*` instead)
- **Don't add**: Custom `* { margin: 0 }` resets (breaks `mx-auto`)
- **Always use**: `gap-*` with flex/grid containers
- **Add to package.json**: `"type": "module"`

```tsx
// WRONG (Tailwind v3 only)
<div className="flex space-x-4">

// CORRECT (Tailwind v4 compatible)
<div className="flex gap-4">
```

## Color Schemes by Service Type

### Pressure Washing / Cleaning
```css
--primary: #1e40af;     /* Strong blue - trust, clean */
--secondary: #ea580c;   /* Orange - energy, action */
--accent: #059669;      /* Green - eco, fresh */
--dark: #1e293b;
--light: #f8fafc;
```

### Plumbing
```css
--primary: #0284c7;     /* Water blue */
--secondary: #dc2626;   /* Emergency red */
--accent: #16a34a;      /* Eco green */
```

### HVAC
```css
--primary: #0369a1;     /* Cool blue */
--secondary: #ea580c;   /* Warm orange */
--accent: #059669;      /* Energy efficiency green */
```

### Electrical
```css
--primary: #eab308;     /* Electric yellow */
--secondary: #1e40af;   /* Professional blue */
--accent: #dc2626;      /* Caution red */
```

### Landscaping
```css
--primary: #15803d;     /* Natural green */
--secondary: #92400e;   /* Earth brown */
--accent: #0284c7;      /* Water blue */
```

### Marketing / B2B Agency
```css
--primary: #0A66C2;     /* LinkedIn blue - professional */
--secondary: #8B5CF6;   /* Purple accent - creative */
--accent: #10B981;      /* Success green */
--dark: #111827;
--light: #F9FAFB;
```

## Motion & Animations (from frontend-aesthetics)

Use animations for effects and micro-interactions:

```css
/* Staggered page load animations */
.animate-in {
  animation: fadeInUp 0.5s ease-out forwards;
  opacity: 0;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Use animation-delay for stagger effect */
.delay-100 { animation-delay: 0.1s; }
.delay-200 { animation-delay: 0.2s; }
.delay-300 { animation-delay: 0.3s; }
```

**Focus on high-impact moments**: One well-orchestrated page load with staggered reveals creates more delight than scattered micro-interactions.

## Backgrounds (from frontend-aesthetics)

Create atmosphere and depth rather than solid colors:

```css
/* Layered gradient background */
.hero-bg {
  background:
    radial-gradient(ellipse at top right, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
    radial-gradient(ellipse at bottom left, rgba(10, 102, 194, 0.1) 0%, transparent 50%),
    linear-gradient(to bottom, #F9FAFB, #FFFFFF);
}

/* Subtle grid pattern */
.grid-pattern {
  background-image:
    linear-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px);
  background-size: 40px 40px;
}
```

## Layout Principles

**AVOID:**
- Everything centered
- Excessive whitespace with no purpose
- Uniform rounded corners everywhere
- Purple gradients (the AI signature)

**DO:**
- Left-align body text
- Use grid layouts for services
- Vary border radius (sharp for CTAs, rounded for cards)
- Create visual hierarchy with size and color

## Trust Signals (REQUIRED)

Every service website MUST include:

1. **Phone number prominently displayed** - Top header, sticky on mobile
2. **Service area coverage** - Map or list of locations served
3. **Certifications/licenses** - Industry credentials
4. **Guarantees** - Satisfaction, warranty, pricing guarantees
5. **Reviews/testimonials** - Real customer feedback
6. **Insurance/bonding info** - Liability coverage
7. **Years in business** - Experience indicator

## Call-to-Action Design

**Primary CTA (Call Now):**
```css
.cta-primary {
  background: var(--secondary);
  color: white;
  font-weight: 700;
  padding: 16px 32px;
  border-radius: 4px;  /* Sharp, not pill-shaped */
  box-shadow: 0 4px 14px rgba(0,0,0,0.2);
}

.cta-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0,0,0,0.25);
}
```

**Secondary CTA (Get Quote):**
```css
.cta-secondary {
  background: transparent;
  border: 2px solid var(--primary);
  color: var(--primary);
  font-weight: 600;
  padding: 14px 28px;
}
```

## Mobile Requirements

Service websites get 60-80% mobile traffic. Requirements:

1. **Click-to-call button** - Floating or sticky
2. **Thumb-friendly navigation** - Bottom nav or hamburger
3. **Fast loading** - Optimize images, lazy load
4. **Form simplicity** - Name, phone, message only
5. **Large tap targets** - Minimum 44x44px

## Hero Section Template

```
┌─────────────────────────────────────────────────────────┐
│  LOGO          NAV LINKS           📞 (386) 555-0123   │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  [SERVICE] in [LOCATION]                                │
│  ════════════════════════                               │
│  Subheadline with value proposition                     │
│                                                          │
│  ┌─────────────┐  ┌─────────────┐                       │
│  │  CALL NOW   │  │  GET QUOTE  │                       │
│  └─────────────┘  └─────────────┘                       │
│                                                          │
│  ⭐⭐⭐⭐⭐ 4.9/5 (127 reviews)  ✓ Licensed & Insured   │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

## Image Guidelines

**Unsplash search queries that work:**
- "[service] professional"
- "[service] before after"
- "[equipment/tool] closeup"
- "home exterior" (for residential services)
- "commercial building" (for commercial services)

**Image treatment:**
- Use overlays for text readability
- Maintain consistent aspect ratios
- Compress for web (80% quality JPEG)
- Always include alt text with keywords

## Service Card Component

```html
<div class="service-card">
  <img src="..." alt="[Service] in [Location]" />
  <h3>[Service Name]</h3>
  <p>Brief description of the service...</p>
  <ul class="benefits">
    <li>✓ Benefit 1</li>
    <li>✓ Benefit 2</li>
    <li>✓ Benefit 3</li>
  </ul>
  <a href="/[service-slug]-[location-slug]" class="cta-secondary">
    Learn More →
  </a>
</div>
```

## Footer Requirements

```
┌─────────────────────────────────────────────────────────┐
│  LOGO                                                    │
│                                                          │
│  SERVICES        LOCATIONS         CONTACT              │
│  • Service 1     • City 1          📞 (386) 555-0123    │
│  • Service 2     • City 2          📧 email@example.com │
│  • Service 3     • City 3          📍 123 Main St       │
│  • Service 4     • City 4                               │
│                                                          │
│  ────────────────────────────────────────────────────── │
│  © 2025 [Business Name]. Licensed & Insured.            │
│  Serving [Service Area] and surrounding communities.    │
└─────────────────────────────────────────────────────────┘
```

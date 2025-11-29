# Agent Reference Guide

Detailed documentation for each agent in the Service Website Generator workflow.

## business-researcher

**Purpose**: Research specific business when user provides business name

**When to Use**: Only if user provides a business name to personalize the website

**Task Tool Invocation**:
```
subagent_type: business-researcher
prompt: |
  Research the business "[BUSINESS_NAME]" in [SERVICE_AREA].
  Service niche: [SERVICE_NICHE]
  Jina API key: [JINA_KEY]

  Gather:
  - Company history and background
  - Real reviews and testimonials
  - Qualifications and certifications
  - Team information
  - Unique selling points
  - Contact information

  Save to /business-profile.json
```

**Output**: `/business-profile.json`

---

## design-generator

**Purpose**: Generate complete HTML/CSS/JS design for service websites

**When to Use**: When user doesn't provide their own design

**Task Tool Invocation**:
```
subagent_type: design-generator
prompt: |
  Generate a complete HTML/CSS/JS design for a [SERVICE_NICHE] service website.

  Requirements:
  - Service-focused design with trust signals
  - Strong CTAs and click-to-call buttons
  - Mobile responsive
  - Professional color scheme appropriate for [SERVICE_NICHE]
  - Testimonial sections
  - Service area display

  Save files to /design/ folder:
  - index.html
  - styles.css
  - script.js
```

**Output**: `/design/index.html`, `/design/styles.css`, `/design/script.js`

---

## location-generator

**Purpose**: Discover all locations within service area for local SEO coverage

**When to Use**: Always - required to determine page generation scope

**Task Tool Invocation**:
```
subagent_type: location-generator
prompt: |
  Discover all locations within [RADIUS] of [SERVICE_AREA].
  Service niche: [SERVICE_NICHE]
  Jina API key: [JINA_KEY]

  Find:
  - All cities/towns within radius
  - Suburbs and neighborhoods
  - Population data if available
  - Distance from main city
  - Coordinates

  Target: 20-50+ locations
  Save to /locations.json
```

**Output**: `/locations.json`

---

## service-schema-creator

**Purpose**: Research service niche and create comprehensive service page schema

**When to Use**: Always - required before page generation

**Task Tool Invocation**:
```
subagent_type: service-schema-creator
prompt: |
  Research and create a service schema for [SERVICE_NICHE] businesses.
  Jina API key: [JINA_KEY]

  Create list of 5-15 common services (residential, commercial, specialty).

  Schema should include fields for:
  - Service description
  - Benefits (8+)
  - Process steps (5+)
  - Pricing info
  - FAQ (8+)
  - Image placeholders
  - SEO metadata

  Save to /service-schema-template.json
```

**Output**: `/service-schema-template.json`

---

## database-agent

**Purpose**: Set up complete database infrastructure (local + production)

**When to Use**: After service schema creation, before page generation

**Task Tool Invocation**:
```
subagent_type: database-agent
prompt: |
  Set up database infrastructure for [SERVICE_NICHE] website in [SERVICE_AREA].
  Project directory: [PROJECT_PATH]

  Create:
  - Local PostgreSQL (Docker or native)
  - Prisma ORM configuration
  - Database tables:
    - ContactForm
    - QuoteRequest
    - CallbackRequest
    - PageView
    - EmailSubscriber
    - ServiceAreaLead
  - API routes for form submissions
  - Helper functions
  - Environment variables
  - Documentation
```

**Output**: `/prisma/schema.prisma`, `/src/lib/api/*.ts`, `/src/app/api/*/route.ts`

---

## service-page-generator

**Purpose**: Generate 10-15 service+location page combinations with Unsplash images

**When to Use**: Spawn N agents in PARALLEL after schema and locations are ready

**Task Tool Invocation** (one of many parallel calls):
```
subagent_type: service-page-generator
prompt: |
  Generate service+location pages for [SERVICE_NICHE].
  Jina API key: [JINA_KEY]

  Your assigned pages:
  [LIST OF 10-15 SERVICE+LOCATION COMBINATIONS]

  For each page:
  1. Search Unsplash via Jina for "[SERVICE] [NICHE]" images
  2. Generate comprehensive content:
     - Hero headline and subheadline
     - Service description (300+ words)
     - 8 benefits with icons
     - 5 process steps
     - Pricing information
     - 8 FAQ items
     - Local keywords
  3. Save as /pages/[service-slug]-[location-slug].json

  Schema template: /service-schema-template.json
  Locations reference: /locations.json
```

**Output**: 10-15 JSON files in `/pages/` folder

---

## nextjs-builder

**Purpose**: Build complete NextJS service website from design + service pages

**When to Use**: After ALL page JSON files are generated

**Task Tool Invocation**:
```
subagent_type: nextjs-builder
prompt: |
  Build NextJS website for [SERVICE_NICHE] in [SERVICE_AREA].

  Inputs:
  - Design files: /design/
  - Page data: /pages/*.json ([COUNT] files)
  - Schema: /service-schema-template.json
  - Locations: /locations.json

  Create:
  - NextJS 14 App Router structure
  - Homepage with service overview
  - Main services page
  - Main locations page
  - Dynamic [slug]/page.tsx for all service+location pages
  - Header with navigation and click-to-call
  - Footer with service area info
  - Contact forms
  - Mobile responsive design
  - SEO meta tags with local keywords

  Output to /website/ folder
```

**Output**: Complete NextJS application in `/website/`

---

## playwright-tester

**Purpose**: Validate the built NextJS service site for errors, 404s, and functionality

**When to Use**: After NextJS build, before GitHub deployment

**Task Tool Invocation**:
```
subagent_type: playwright-tester
prompt: |
  Test the [SERVICE_NICHE] website at http://localhost:3000
  Project directory: [PROJECT_PATH]/website

  Expected pages: [COUNT]

  Test:
  - Homepage loads correctly
  - All service+location pages (sample 20+)
  - Navigation links work
  - Click-to-call buttons present
  - Images load (Unsplash)
  - Mobile responsiveness
  - SEO meta tags present
  - No console errors
  - No 404 errors

  Generate test report with pass/fail status.
```

**Output**: Test report with pass rate and any errors found

---

## Parallel Spawning Example

When spawning multiple service-page-generator agents:

```javascript
// Calculate agent distribution
const totalPages = services.length * locations.length;
const pagesPerAgent = 12;
const agentCount = Math.ceil(totalPages / pagesPerAgent);

// Spawn ALL agents in a SINGLE Task tool call with multiple invocations
// DO NOT spawn sequentially - this defeats the purpose of parallelization
```

**CRITICAL**: Use a single message with multiple Task tool calls to achieve true parallelism.

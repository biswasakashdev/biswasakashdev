# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Next.js 16.2.7** personal website/portfolio project using:
- **React 19** with React Compiler enabled
- **TypeScript** (strict mode)
- **Tailwind CSS v4** with shadcn/ui (Radix UI primitives)
- **Path aliases** (`@/*` maps to project root)

## Commands

```bash
# Development
npm run dev          # Start dev server (next dev)

# Build
npm run build        # Production build (next build)

# Production
npm run start        # Start production server (next start)

# Linting
npm run lint         # Run ESLint (eslint)

# Note: No test framework configured yet
```

## Architecture

### Directory Structure
```
app/
  ├── layout.tsx       # Root layout with fonts, metadata, global styles
  ├── page.tsx         # Main page (currently placeholder)
  └── globals.css      # Tailwind v4 + shadcn theme variables + base styles
components/
  ├── ui/
  │   └── button.tsx   # shadcn-style Button component with CVA variants
  └── utils.ts         # cn() helper for class merging (clsx + tailwind-merge)
lib/
  └── utils.ts         # Same cn() helper (aliased as @/lib/utils)
```

### Key Technical Decisions

1. **Styling**: Tailwind CSS v4 with CSS variables for theming (shadcn/ui pattern). Theme colors defined in `app/globals.css` using OKLCH color space with light/dark mode variables.

2. **Fonts**: Uses `next/font/google` for Geist Sans, Geist Mono, and Inter with CSS variables for font families.

3. **Component Pattern**: shadcn/ui style components using:
   - `class-variance-authority` (CVA) for variant management
   - `radix-ui` Slot primitive for `asChild` prop
   - `cn()` utility for class composition

4. **Build Output**: Configured for **static export** to GitHub Pages (see `.github/workflows/nextjs.yml`). The workflow builds to `./out` directory.

5. **ESLint**: Uses `eslint-config-next` with core-web-vitals and TypeScript configs.

6. **TypeScript**: Strict mode, bundler module resolution, path aliases (`@/*`), React JSX transform.

### Path Aliases (from tsconfig.json & components.json)
- `@/components` → `./components`
- `@/lib/utils` → `./lib/utils`
- `@/components/ui` → `./components/ui`
- `@/lib` → `./lib`
- `@/hooks` → `./hooks`

### Deployment
- **Target**: GitHub Pages (static export)
- **Workflow**: `.github/workflows/nextjs.yml` triggers on push to `main`
- **Build command**: `next build` (outputs to `./out`)
- **Node version**: 20
- **Package manager**: Auto-detected (npm/yarn)

## Current State
- Single placeholder page (`app/page.tsx`) with minimal content
- One UI component: `Button` with multiple variants/sizes
- Dark mode support via CSS variables (`.dark` class)
- React Compiler enabled for automatic memoization
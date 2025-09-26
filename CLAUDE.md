# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15.5.4 application created with `create-next-app` for building a calendar application. The project uses:

- **Next.js 15.5.4** with React 19.1.0 (App Router)
- **Tailwind CSS v4** for styling with PostCSS integration
- **Turbopack** for development and build optimization
- **ESLint** with Next.js configuration for code quality

## Common Development Commands

```bash
# Start development server with Turbopack
npm run dev

# Build for production with Turbopack
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## Project Structure

- `src/app/` - Next.js App Router pages and layouts
  - `layout.js` - Root layout with Geist font configuration and global CSS
  - `page.js` - Home page component
  - `globals.css` - Global styles with Tailwind imports and CSS variables
- `public/` - Static assets (SVG icons for Next.js, Vercel, etc.)
- `jsconfig.json` - Path aliases configured (`@/*` maps to `./src/*`)

## Styling Architecture

The project uses Tailwind CSS v4 with a custom theme configuration:
- CSS custom properties defined in `globals.css` for colors and fonts
- Dark/light mode support through `prefers-color-scheme`
- Geist Sans and Geist Mono fonts loaded via `next/font/google`
- Tailwind theme configured inline with CSS variables

## Configuration Files

- `next.config.mjs` - Empty Next.js configuration (default settings)
- `eslint.config.mjs` - ESLint flat config extending `next/core-web-vitals`
- `postcss.config.mjs` - PostCSS configuration with Tailwind plugin
- `jsconfig.json` - Path mapping for `@/*` imports
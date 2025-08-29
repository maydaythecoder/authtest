# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview
This is a Next.js 15.5.2 application using TypeScript and Tailwind CSS 4, set up with the modern App Router architecture. The project uses React 19, includes ESLint for code quality, and is configured for development with hot reloading.

## Key Technologies
- **Next.js 15.5.2** with App Router
- **React 19.1.0** with TypeScript 5
- **Tailwind CSS 4** with PostCSS integration
- **Geist fonts** (sans and mono) from Vercel

## Development Commands

### Core Development
```bash
npm run dev           # Start development server on http://localhost:3000
npm run build         # Create production build
npm start             # Start production server
npm run lint          # Run ESLint checks
```

### Common Development Tasks
```bash
# Check TypeScript compilation without emitting files
npx tsc --noEmit

# Run Next.js build analysis
npm run build -- --analyze

# Clear Next.js cache
rm -rf .next
```

## Architecture & Structure

### App Router Structure
- Uses Next.js App Router (src/app directory)
- Layout defined in `src/app/layout.tsx` with global font configuration
- Root page at `src/app/page.tsx`
- Global styles in `src/app/globals.css`

### Styling Architecture
- **Tailwind CSS 4** with inline theme configuration in globals.css
- CSS variables for theming (light/dark mode support)
- Custom font variables integrated with Tailwind
- PostCSS configuration for Tailwind processing

### TypeScript Configuration
- Strict mode enabled with ES2017 target
- Path mapping: `@/*` resolves to `./src/*`
- Next.js TypeScript plugin integration
- Incremental compilation enabled

### ESLint Configuration
- Modern flat config format (eslint.config.mjs)
- Next.js core-web-vitals and TypeScript rules
- Proper ignore patterns for build artifacts

## File Structure Conventions
```
src/
  app/              # App Router pages and layouts
    layout.tsx      # Root layout with fonts and metadata
    page.tsx        # Home page component
    globals.css     # Global styles and Tailwind imports
public/             # Static assets (SVGs, images)
```

## Development Notes

### Font Management
- Uses Geist font family (sans and mono variants)
- Font variables are defined in layout.tsx and referenced in Tailwind config
- Fonts are loaded from Google Fonts with Latin subset

### Styling Patterns
- Tailwind utility classes for component styling
- CSS custom properties for theme values
- Dark mode support via prefers-color-scheme
- Responsive design with mobile-first approach

### Build Configuration
- TypeScript strict mode with comprehensive type checking
- ESLint integration with Next.js specific rules
- PostCSS processing for Tailwind CSS
- Next.js automatic optimization for fonts and images

# InfinityWork Proposal Site

## Overview

This is a modern React-based proposal and efficiency audit website for InfinityWork IT Solutions, a South African digital transformation consultancy. The application allows businesses to generate efficiency audits with ROI projections, presenting a professional proposal experience with animated sections, statistics, and an interactive floating calculator.

**This is a static site** - all logic runs client-side in the browser. No backend API or database is required.

## User Preferences

Preferred communication style: Simple, everyday language.

## Deployment

### AWS Static Hosting (Production)
- Build command: `./build-static.sh`
- Output: `dist/static/`
- Hosting: AWS S3 + CloudFront
- CI/CD: GitHub Actions (`.github/workflows/deploy-aws.yml`)
- See `AWS_DEPLOYMENT_GUIDE.md` for setup instructions

### Replit Development
- Dev command: `npm run dev`
- Uses Express to serve Vite dev server
- Hot module replacement enabled

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS v4 with custom CSS variables for InfinityWork branding (dark theme with teal/green accent colors)
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Animations**: Framer Motion for smooth page transitions and interactive elements
- **State Management**: React useState for local state
- **Build Tool**: Vite

### Project Structure
```
client/           # React frontend
  src/
    components/   # UI components (shadcn + custom proposal components)
    pages/        # Route pages (Home, not-found)
    hooks/        # Custom React hooks
    lib/          # Utilities
server/           # Express dev server (Replit only)
shared/           # Shared types
attached_assets/  # Images and PDF assets
```

### Key Design Patterns
- **Component Composition**: Proposal sections are modular components (`ProblemSection`, `SolutionSection`, `AuditSection`, etc.)
- **Path Aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`, `@assets/` maps to `attached_assets/`
- **Theming**: CSS custom properties define the InfinityWork brand colors (dark blue/teal palette)

## UI Libraries
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives
- **Framer Motion**: Animation library for React
- **Lucide React**: Icon library

## Fonts
- **Inter**: Primary body font (Google Fonts)
- **Outfit**: Heading font (Google Fonts)

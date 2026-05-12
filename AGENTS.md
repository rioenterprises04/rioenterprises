# AGENTS.md

Architecture reference for AI agents working on this codebase.

## Project Overview

Personal portfolio site with hero/about, project showcase, image gallery, resume, and contact pages. Built on TanStack Start (React 19 + TanStack Router v1), deployed on Netlify.

## Directory Structure

```
content/              # Markdown content (type-safe via Content Collections)
  blog/               # Blog posts
  education/          # Education history
  jobs/               # Work experience
  projects/           # Portfolio projects
public/               # Static assets (served as-is)
  contact.html        # Netlify Forms static registration skeleton
  headshot-on-white.jpg
src/
  components/
    ui/               # Radix UI primitives (Badge, Card, etc.)
    Footer.tsx        # Site footer with social links
    Header.tsx        # Fixed nav header with mobile menu
  lib/
    utils.ts          # cn() helper
  routes/
    __root.tsx        # Shell: HTML, Header, Footer, Scripts
    index.tsx         # Hero + About + Skills landing page
    gallery.tsx       # Image gallery with lightbox
    projects.tsx      # Project showcase (featured + grid)
    resume.tsx        # Work experience + education
    contact.tsx       # Contact form + social links
    blog/$slug.tsx    # Blog post detail
  styles.css          # Tailwind CSS 4 + custom design tokens
  router.tsx          # TanStack Router setup
content-collections.ts  # Zod schemas for all content types
vite.config.ts        # Vite plugins setup
```

## Key Architectural Decisions

### Routing
File-based routing via TanStack Router. Routes under `src/routes/` map to URLs:
- `__root.tsx` — root layout (shell)
- `index.tsx` → `/`
- `gallery.tsx` → `/gallery`
- `api.*.ts` → server API endpoints

### Design System
Dark-first theme (`dark` class on `<html>`). CSS custom properties in `src/styles.css` using OKLCH color space:
- `--primary` — violet accent (`oklch(0.65 0.22 292)`)
- `--accent` — cyan (`oklch(0.7 0.18 200)`)
- `--background` — near-black (`oklch(0.08 0.01 264)`)

Custom utility classes defined in `src/styles.css`:
- `.gradient-text` — violet-to-cyan gradient text
- `.glass` — glassmorphism effect
- `.hero-grid` — dot grid background
- `.skill-pill` — tag pill with hover glow

### Image Optimization
Uses Netlify Image CDN for on-demand image transformation:
```
/.netlify/images?url=/headshot-on-white.jpg&w=480&h=560&fit=cover
```
Works for any image in `public/`. For gallery items, replace the inline SVG patterns with `<img>` tags using CDN URLs.

### Contact Form
Netlify Forms with AJAX submission pattern (required for TanStack Start SSR):
- Static registration skeleton at `public/contact.html`
- React component POSTs to `contact.html` with `application/x-www-form-urlencoded`
- The `subject` field was added to both files — always keep them in sync

### Content Collections
All content types are defined in `content-collections.ts` with Zod schemas. Imported in routes as:
```ts
import { allJobs, allProjects, allBlogs, allEducations } from 'content-collections'
```

## Conventions

- **TypeScript strict mode** — no `any`, use type imports (`import type`)
- **`@/` path alias** — maps to `src/`
- **Tailwind utility classes** — inline, no CSS modules
- **`cn()` helper** — for conditional class merging (`src/lib/utils.ts`)
- **No comments** unless the why is non-obvious
- **Components: PascalCase**, utilities/hooks: camelCase, routes: kebab-case files

## Customization Hotspots

| What | Where |
|---|---|
| Name / branding | `Header.tsx`, `Footer.tsx`, `routes/index.tsx`, `__root.tsx` |
| Social links | `routes/index.tsx`, `routes/contact.tsx`, `components/Footer.tsx` |
| Color palette | `src/styles.css` `:root` block |
| Gallery images | `routes/gallery.tsx` `galleryItems` array + `GalleryImage` component |
| Skills list | `routes/index.tsx` `skills` array |
| Stats | `routes/index.tsx` `stats` array |

# Alex's Portfolio

A personal portfolio and resume site built with TanStack Start and deployed on Netlify. Features a bold dark design, an image gallery with lightbox, a project showcase, an about/hero landing page, and a contact form with social links.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | TanStack Start (React 19, TanStack Router v1) |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| UI Components | Radix UI + custom components |
| Content | Content Collections (type-safe markdown) |
| Deployment | Netlify (forms, image CDN, edge) |
| Language | TypeScript 5.7 (strict) |

## Pages

| Route | Description |
|---|---|
| `/` | Hero landing page with about section and skills |
| `/projects` | Project showcase with featured + grid layout |
| `/gallery` | Image gallery with category filters and lightbox |
| `/resume` | Work experience and education |
| `/contact` | Contact form + social media links |
| `/blog/$slug` | Individual blog post pages |

## Running Locally

```bash
npm install
npm run dev         # Dev server at http://localhost:3000
```

The Netlify CLI provides full platform emulation (forms, image CDN):

```bash
netlify dev         # Runs at http://localhost:8888
```

## Building

```bash
npm run build
```

Output goes to `dist/client/`. The Netlify plugin handles SSR bundling automatically.

## Content

All content is managed via markdown files in `content/`:

- `content/jobs/` — work experience entries
- `content/education/` — education entries
- `content/projects/` — project entries (shown on `/projects`)
- `content/blog/` — blog posts (shown at `/blog/$slug`)

Edit or add `.md` files in those directories. Schemas are defined in `content-collections.ts`.

## Customization

- **Name / branding**: search for `Alex` in `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/routes/index.tsx`, and `src/routes/__root.tsx`
- **Social links**: update `href` values in `src/components/Footer.tsx`, `src/routes/index.tsx`, and `src/routes/contact.tsx`
- **Colors**: modify CSS custom properties in `src/styles.css` (`:root` block)
- **Gallery images**: replace the inline SVG patterns in `src/routes/gallery.tsx` with `<img>` tags pointing to real image paths, using `/.netlify/images?url=/your-image.jpg&w=800` for CDN optimization

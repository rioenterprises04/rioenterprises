import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react'

export const Route = createFileRoute('/gallery')({
  component: Gallery,
})

interface GalleryItem {
  id: string
  title: string
  category: string
  description: string
  src: string
  thumb: string
  aspectRatio: string
  span?: string
}

const galleryItems: GalleryItem[] = [
  {
    id: '1',
    title: 'Dashboard Redesign',
    category: 'UI/UX Design',
    description: 'A dark-mode analytics dashboard with data visualization components and real-time updates.',
    src: '/.netlify/images?url=/gallery/dashboard.svg&w=1200',
    thumb: '/.netlify/images?url=/gallery/dashboard.svg&w=600&fit=cover',
    aspectRatio: '16/9',
    span: 'md:col-span-2',
  },
  {
    id: '2',
    title: 'Mobile App UI',
    category: 'Product Design',
    description: 'iOS app with a minimal design language for productivity tracking.',
    src: '/.netlify/images?url=/gallery/mobile.svg&w=800',
    thumb: '/.netlify/images?url=/gallery/mobile.svg&w=400&fit=cover',
    aspectRatio: '3/4',
  },
  {
    id: '3',
    title: 'Brand Identity',
    category: 'Branding',
    description: 'Complete brand system including logo, color palette, and typography guidelines.',
    src: '/.netlify/images?url=/gallery/brand.svg&w=800',
    thumb: '/.netlify/images?url=/gallery/brand.svg&w=400&fit=cover',
    aspectRatio: '4/3',
  },
  {
    id: '4',
    title: 'E-Commerce Platform',
    category: 'Full Stack',
    description: 'Built with Next.js and Stripe — optimized for conversion with sub-1s load times.',
    src: '/.netlify/images?url=/gallery/ecommerce.svg&w=1200',
    thumb: '/.netlify/images?url=/gallery/ecommerce.svg&w=600&fit=cover',
    aspectRatio: '16/9',
    span: 'md:col-span-2',
  },
  {
    id: '5',
    title: 'Design System',
    category: 'Component Library',
    description: 'A comprehensive React component library with 80+ accessible components.',
    src: '/.netlify/images?url=/gallery/design-system.svg&w=800',
    thumb: '/.netlify/images?url=/gallery/design-system.svg&w=400&fit=cover',
    aspectRatio: '4/3',
  },
  {
    id: '6',
    title: 'API Visualization',
    category: 'Data Viz',
    description: 'Interactive graph visualization for complex REST API relationships.',
    src: '/.netlify/images?url=/gallery/api-viz.svg&w=800',
    thumb: '/.netlify/images?url=/gallery/api-viz.svg&w=400&fit=cover',
    aspectRatio: '3/4',
  },
]

const categories = ['All', ...Array.from(new Set(galleryItems.map((g) => g.category)))]

function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filtered = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter((g) => g.category === activeCategory)

  const openLightbox = (idx: number) => setLightboxIndex(idx)
  const closeLightbox = () => setLightboxIndex(null)

  const prev = () => {
    if (lightboxIndex === null) return
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length)
  }

  const next = () => {
    if (lightboxIndex === null) return
    setLightboxIndex((lightboxIndex + 1) % filtered.length)
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-12 space-y-3">
        <p className="text-xs font-semibold tracking-widest uppercase text-primary/70">Gallery</p>
        <h1 className="text-5xl font-bold tracking-tight">Visual Work</h1>
        <p className="text-muted-foreground max-w-xl leading-relaxed">
          A curated collection of UI designs, branding projects, and full-stack
          applications. Every pixel is intentional.
        </p>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 text-sm font-medium rounded-full border transition-all duration-200 ${
              activeCategory === cat
                ? 'border-primary/60 text-primary bg-primary/10'
                : 'border-border/50 text-muted-foreground hover:border-primary/30 hover:text-foreground'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry-style grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filtered.map((item, idx) => (
          <div
            key={item.id}
            className={`gallery-item group ${item.span ?? ''}`}
            style={{ aspectRatio: item.aspectRatio }}
            onClick={() => openLightbox(idx)}
          >
            <GalleryImage item={item} />
            {/* Hover overlay */}
            <div className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary/90">
                    {item.category}
                  </p>
                  <p className="font-semibold text-foreground">{item.title}</p>
                </div>
                <div className="p-2 rounded-full glass">
                  <ZoomIn size={14} className="text-foreground" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          {/* Close */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 p-2 glass rounded-xl text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={20} />
          </button>

          {/* Prev */}
          <button
            onClick={(e) => { e.stopPropagation(); prev() }}
            className="absolute left-6 p-3 glass rounded-xl text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Image */}
          <div
            className="max-w-5xl max-h-[85vh] mx-16 overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <GalleryImage item={filtered[lightboxIndex]} full />
            <div className="p-4 glass border-t border-border/30">
              <p className="text-xs font-semibold text-primary uppercase tracking-wide">
                {filtered[lightboxIndex].category}
              </p>
              <p className="font-semibold">{filtered[lightboxIndex].title}</p>
              <p className="text-sm text-muted-foreground mt-1">
                {filtered[lightboxIndex].description}
              </p>
            </div>
          </div>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); next() }}
            className="absolute right-6 p-3 glass rounded-xl text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronRight size={20} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-6 flex gap-2">
            {filtered.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setLightboxIndex(i) }}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === lightboxIndex ? 'bg-primary w-6' : 'bg-muted-foreground/40'
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function GalleryImage({ item, full }: { item: GalleryItem; full?: boolean }) {
  const gradients: Record<string, string> = {
    '1': 'from-violet-950 via-violet-900 to-indigo-900',
    '2': 'from-cyan-950 via-cyan-900 to-blue-900',
    '3': 'from-fuchsia-950 via-purple-900 to-violet-900',
    '4': 'from-indigo-950 via-blue-900 to-cyan-900',
    '5': 'from-slate-900 via-violet-950 to-purple-900',
    '6': 'from-emerald-950 via-teal-900 to-cyan-900',
  }

  const patterns: Record<string, React.ReactNode> = {
    '1': <DashboardPattern />,
    '2': <MobilePattern />,
    '3': <BrandPattern />,
    '4': <EcommercePattern />,
    '5': <DesignSystemPattern />,
    '6': <ApiVizPattern />,
  }

  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${gradients[item.id] ?? 'from-gray-900 to-gray-800'} flex items-center justify-center overflow-hidden`}
      style={{ minHeight: full ? '400px' : undefined }}
    >
      {patterns[item.id]}
    </div>
  )
}

/* SVG art patterns for each gallery item */

function DashboardPattern() {
  return (
    <svg viewBox="0 0 800 450" className="w-full h-full opacity-90" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="450" fill="url(#db-bg)" />
      <defs>
        <linearGradient id="db-bg" x1="0" y1="0" x2="800" y2="450" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="100%" stopColor="#312e81" />
        </linearGradient>
        <linearGradient id="bar1" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#6d28d9" />
        </linearGradient>
      </defs>
      {/* Sidebar */}
      <rect x="0" y="0" width="160" height="450" fill="#0f0e1a" opacity="0.6" />
      {/* Nav items */}
      {[80, 130, 180, 230].map((y, i) => (
        <rect key={i} x="20" y={y} width={i === 0 ? 120 : 80} height="10" rx="5"
          fill={i === 0 ? '#8b5cf6' : '#334155'} />
      ))}
      {/* KPI cards */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={180 + i * 152} y="30" width="140" height="90" rx="10" fill="#1e1b4b" opacity="0.8" />
          <rect x={188 + i * 152} y="50" width="60" height="8" rx="4" fill="#475569" />
          <text x={188 + i * 152} y="105" fill="#8b5cf6" fontSize="22" fontWeight="bold">
            {['84%', '$12K', '1.2K', '98ms'][i]}
          </text>
        </g>
      ))}
      {/* Bar chart */}
      <rect x="180" y="145" width="380" height="200" rx="10" fill="#1e1b4b" opacity="0.8" />
      {[40, 90, 60, 110, 80, 130, 50].map((h, i) => (
        <rect key={i} x={210 + i * 45} y={300 - h} width="30" height={h} rx="4" fill="url(#bar1)" opacity="0.85" />
      ))}
      {/* Line chart */}
      <rect x="575" y="145" width="210" height="200" rx="10" fill="#1e1b4b" opacity="0.8" />
      <polyline points="590,310 620,280 650,295 680,250 710,265 740,230 770,245" fill="none" stroke="#06b6d4" strokeWidth="2.5" />
      <polyline points="590,310 620,280 650,295 680,250 710,265 740,230 770,245 770,345 590,345" fill="#06b6d4" opacity="0.1" />
      {/* Table */}
      <rect x="180" y="360" width="600" height="70" rx="10" fill="#1e1b4b" opacity="0.8" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x="195" y={377 + i * 18} width={[200, 160, 100][i]} height="8" rx="4" fill="#334155" />
      ))}
    </svg>
  )
}

function MobilePattern() {
  return (
    <svg viewBox="0 0 300 500" className="w-full h-full opacity-90" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mob-bg" x1="0" y1="0" x2="300" y2="500" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0c4a6e" />
          <stop offset="100%" stopColor="#0e7490" />
        </linearGradient>
      </defs>
      <rect width="300" height="500" fill="url(#mob-bg)" />
      {/* Phone frame */}
      <rect x="60" y="40" width="180" height="360" rx="24" fill="#0a0a1a" stroke="#1e293b" strokeWidth="2" />
      {/* Notch */}
      <rect x="110" y="50" width="80" height="14" rx="7" fill="#1e293b" />
      {/* Screen content */}
      <rect x="68" y="72" width="164" height="320" rx="8" fill="#0f172a" />
      {/* Header bar */}
      <rect x="68" y="72" width="164" height="36" rx="8" fill="#1e1b4b" />
      <rect x="82" y="84" width="60" height="8" rx="4" fill="#8b5cf6" />
      {/* Cards */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="78" y={120 + i * 90} width="144" height="80" rx="10" fill="#1e293b" />
          <rect x="88" y={135 + i * 90} width="80" height="8" rx="4" fill="#475569" />
          <rect x="88" y={152 + i * 90} width="50" height="6" rx="3" fill="#334155" />
          <rect x="88" y={168 + i * 90} width={[60, 80, 45][i]} height="6" rx="3" fill="#06b6d4" opacity="0.6" />
        </g>
      ))}
      {/* Bottom nav */}
      <rect x="68" y="365" width="164" height="27" rx="8" fill="#1e1b4b" />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={96 + i * 40} cy="379" r={i === 1 ? 6 : 4} fill={i === 1 ? '#8b5cf6' : '#334155'} />
      ))}
    </svg>
  )
}

function BrandPattern() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full opacity-90" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="brand-bg" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3b0764" />
          <stop offset="100%" stopColor="#4c1d95" />
        </linearGradient>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#818cf8" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#brand-bg)" />
      {/* Logo mark */}
      <polygon points="200,60 240,130 160,130" fill="url(#logo-g)" opacity="0.9" />
      <circle cx="200" cy="105" r="18" fill="#3b0764" />
      {/* Brand name */}
      <rect x="140" y="145" width="120" height="14" rx="7" fill="#a78bfa" opacity="0.8" />
      <rect x="160" y="168" width="80" height="8" rx="4" fill="#7c3aed" opacity="0.5" />
      {/* Color palette */}
      {['#8b5cf6','#7c3aed','#6d28d9','#4c1d95','#ede9fe'].map((c, i) => (
        <circle key={i} cx={130 + i * 36} cy="215" r="14" fill={c} />
      ))}
      {/* Typography sample */}
      <rect x="80" y="245" width="240" height="10" rx="5" fill="#7c3aed" opacity="0.4" />
      <rect x="100" y="263" width="200" height="7" rx="3.5" fill="#7c3aed" opacity="0.25" />
    </svg>
  )
}

function EcommercePattern() {
  return (
    <svg viewBox="0 0 800 450" className="w-full h-full opacity-90" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ec-bg" x1="0" y1="0" x2="800" y2="450" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e1b4b" />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#ec-bg)" />
      {/* Nav */}
      <rect x="0" y="0" width="800" height="50" fill="#0a0a14" opacity="0.8" />
      <rect x="30" y="18" width="80" height="14" rx="7" fill="#8b5cf6" />
      {[200, 320, 440].map((x, i) => (
        <rect key={i} x={x} y="21" width="70" height="8" rx="4" fill="#334155" />
      ))}
      <rect x="680" y="14" width="90" height="22" rx="8" fill="#8b5cf6" opacity="0.9" />
      {/* Product grid */}
      {[0,1,2,3].map((i) => (
        <g key={i}>
          <rect x={30 + i * 190} y="75" width="170" height="240" rx="12" fill="#1e293b" />
          <rect x={30 + i * 190} y="75" width="170" height="150" rx="12" fill="#1e1b4b" />
          <rect x={50 + i * 190} y="240" width="100" height="10" rx="5" fill="#475569" />
          <rect x={50 + i * 190} y="258" width="60" height="8" rx="4" fill="#8b5cf6" opacity="0.8" />
          <rect x={50 + i * 190} y="278" width="130" height="22" rx="8" fill="#8b5cf6" opacity="0.9" />
          {/* Product placeholder shape */}
          <circle cx={115 + i * 190} cy="150" r="40" fill="#312e81" opacity="0.5" />
          <rect x={80 + i * 190} y="125" width="70" height="50" rx="8" fill="#4c1d95" opacity="0.4" />
        </g>
      ))}
      {/* Sidebar filters */}
      <rect x="775" y="75" width="0" height="320" fill="none" />
    </svg>
  )
}

function DesignSystemPattern() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full opacity-90" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ds-bg" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f0e1a" />
          <stop offset="100%" stopColor="#1e1b4b" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#ds-bg)" />
      {/* Buttons row */}
      <rect x="20" y="20" width="80" height="28" rx="6" fill="#8b5cf6" />
      <rect x="110" y="20" width="80" height="28" rx="6" fill="none" stroke="#8b5cf6" strokeWidth="1.5" />
      <rect x="200" y="20" width="80" height="28" rx="14" fill="#8b5cf6" opacity="0.2" />
      {/* Input fields */}
      <rect x="20" y="65" width="360" height="30" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1" />
      <rect x="20" y="105" width="360" height="30" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5" />
      {/* Badges */}
      {[['#8b5cf6','Primary'],['#06b6d4','Info'],['#10b981','Success'],['#f59e0b','Warning']].map(([c, _], i) => (
        <rect key={i} x={20 + i * 90} y="150" width="80" height="22" rx="11" fill={c as string} opacity="0.2" />
      ))}
      {/* Color swatches */}
      {['#8b5cf6','#7c3aed','#6d28d9','#06b6d4','#0891b2','#10b981','#f59e0b','#ef4444'].map((c, i) => (
        <rect key={i} x={20 + i * 45} y="190" width="36" height="36" rx="8" fill={c} />
      ))}
      {/* Typography scale */}
      {[24, 18, 14, 11].map((size, i) => (
        <rect key={i} x="20" y={240 + i * (size + 4)} width={size * 8} height={size * 0.7} rx="3" fill="#475569" opacity={1 - i * 0.2} />
      ))}
    </svg>
  )
}

function ApiVizPattern() {
  return (
    <svg viewBox="0 0 300 400" className="w-full h-full opacity-90" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="api-bg" x1="0" y1="0" x2="300" y2="400" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#022c22" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </linearGradient>
      </defs>
      <rect width="300" height="400" fill="url(#api-bg)" />
      {/* Central node */}
      <circle cx="150" cy="200" r="30" fill="#0c4a6e" stroke="#06b6d4" strokeWidth="2" />
      <circle cx="150" cy="200" r="18" fill="#06b6d4" opacity="0.3" />
      {/* Outer nodes */}
      {[
        [150, 80], [260, 150], [260, 250], [150, 320], [40, 250], [40, 150]
      ].map(([x, y], i) => (
        <g key={i}>
          <line x1="150" y1="200" x2={x} y2={y} stroke="#06b6d4" strokeWidth="1.5" opacity="0.4" strokeDasharray="4,4" />
          <circle cx={x} cy={y} r="18" fill="#064e3b" stroke="#10b981" strokeWidth="1.5" />
          <circle cx={x} cy={y} r="8" fill="#10b981" opacity="0.4" />
        </g>
      ))}
      {/* Pulse rings */}
      <circle cx="150" cy="200" r="45" fill="none" stroke="#06b6d4" strokeWidth="1" opacity="0.2" />
      <circle cx="150" cy="200" r="65" fill="none" stroke="#06b6d4" strokeWidth="0.5" opacity="0.1" />
    </svg>
  )
}

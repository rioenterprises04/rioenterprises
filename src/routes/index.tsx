import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Download, Github, Linkedin, Twitter } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

const skills = [
  'TypeScript', 'React', 'Node.js', 'TanStack', 'Tailwind CSS',
  'PostgreSQL', 'GraphQL', 'Vite', 'Docker', 'AWS',
  'Next.js', 'Figma', 'CI/CD', 'REST APIs', 'Testing',
]

const stats = [
  { value: '5+', label: 'Years Experience' },
  { value: '40+', label: 'Projects Shipped' },
  { value: '12+', label: 'Open Source Contributions' },
  { value: '3', label: 'Startups Advised' },
]

function Home() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-4rem)] hero-grid flex items-center overflow-hidden">
        {/* Glow orbs */}
        <div
          className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none"
          style={{ background: 'oklch(0.65 0.22 292 / 0.12)' }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full blur-3xl pointer-events-none"
          style={{ background: 'oklch(0.7 0.18 200 / 0.1)' }}
        />

        <div className="relative max-w-6xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div className="space-y-8">
            <div className="space-y-2">
              <p className="text-sm font-medium tracking-widest uppercase text-primary/80">
                Available for work
              </p>
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight tracking-tight">
                Hi, I'm{' '}
                <span className="gradient-text">Alex</span>
              </h1>
              <h2 className="text-2xl lg:text-3xl font-semibold text-muted-foreground">
                Full-Stack Developer
              </h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              I craft fast, beautiful, and accessible web experiences. Focused on
              TypeScript, React, and modern full-stack architectures. I care deeply
              about developer experience and user delight.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-primary-foreground transition-all duration-200 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]"
                style={{ background: 'var(--gradient-primary)' }}
              >
                View My Work
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm border border-border/70 text-foreground hover:bg-secondary/70 transition-all duration-200"
              >
                Get in Touch
              </Link>
            </div>

            {/* Social row */}
            <div className="flex items-center gap-6">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="GitHub">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <div className="h-4 w-px bg-border/50" />
              <a href="/resume.pdf" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <Download size={14} />
                Resume
              </a>
            </div>
          </div>

          {/* Right: Photo */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative ring */}
              <div
                className="absolute inset-0 rounded-3xl rotate-3"
                style={{ background: 'var(--gradient-primary)', padding: '2px' }}
              >
                <div className="w-full h-full rounded-3xl bg-background" />
              </div>
              <img
                src="/.netlify/images?url=/headshot-on-white.jpg&w=480&h=560&fit=cover"
                alt="Alex — developer and designer"
                width={480}
                height={560}
                className="relative w-72 h-80 lg:w-96 lg:h-[440px] object-cover rounded-3xl"
                style={{ border: '2px solid oklch(0.65 0.22 292 / 0.4)' }}
              />
              {/* Status badge */}
              <div className="absolute -bottom-4 -left-4 glass px-4 py-2.5 rounded-xl flex items-center gap-2.5 text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Open to opportunities
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border/50">
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center space-y-1">
              <p className="text-4xl font-bold gradient-text">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-widest uppercase text-primary/70">
                About Me
              </p>
              <h2 className="text-4xl font-bold tracking-tight">
                Turning complex problems into elegant code
              </h2>
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm a full-stack developer with over 5 years of experience building
                production web applications. I started as a designer, which means I
                bring both technical precision and visual sensibility to everything I ship.
              </p>
              <p>
                My sweet spot is the intersection of performance, accessibility, and
                developer experience. I've worked with early-stage startups and
                Fortune 500 companies alike, always with the same goal: software that
                works beautifully and lasts.
              </p>
              <p>
                Outside of work, I contribute to open source, write about web
                development, and obsessively fine-tune my home studio setup.
              </p>
            </div>
            <Link
              to="/resume"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              View full resume <ArrowRight size={14} />
            </Link>
          </div>

          {/* Skills */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Technologies I work with</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill} className="skill-pill">
                  {skill}
                </span>
              ))}
            </div>

            {/* Featured callout */}
            <div
              className="mt-8 p-6 rounded-2xl border border-primary/20 space-y-3"
              style={{ background: 'oklch(0.65 0.22 292 / 0.05)' }}
            >
              <p className="text-sm font-semibold text-primary">Currently exploring</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                AI-augmented development workflows, edge computing, and building
                accessible design systems from the ground up.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div
          className="relative rounded-3xl overflow-hidden p-12 text-center space-y-6"
          style={{ background: 'var(--gradient-hero)', border: '1px solid oklch(0.65 0.22 292 / 0.2)' }}
        >
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 blur-3xl"
            style={{ background: 'oklch(0.65 0.22 292 / 0.3)' }}
          />
          <h2 className="relative text-3xl lg:text-4xl font-bold">
            Let's build something great together
          </h2>
          <p className="relative text-muted-foreground max-w-md mx-auto">
            Whether you have a project in mind or just want to chat about tech,
            my inbox is always open.
          </p>
          <Link
            to="/contact"
            className="relative inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-sm text-primary-foreground transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
            style={{ background: 'var(--gradient-primary)' }}
          >
            Start a Conversation
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}

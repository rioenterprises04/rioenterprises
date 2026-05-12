import { createFileRoute } from '@tanstack/react-router'
import { allProjects } from 'content-collections'
import { Badge } from '@/components/ui/badge'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'

export const Route = createFileRoute('/projects')({
  component: Projects,
})

const projectColors = [
  'from-violet-950 to-indigo-900',
  'from-cyan-950 to-blue-900',
  'from-fuchsia-950 to-purple-900',
  'from-emerald-950 to-teal-900',
]

function Projects() {
  const featured = allProjects.slice(0, 1)
  const rest = allProjects.slice(1)

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-12 space-y-3">
        <p className="text-xs font-semibold tracking-widest uppercase text-primary/70">Portfolio</p>
        <h1 className="text-5xl font-bold tracking-tight">Projects</h1>
        <p className="text-muted-foreground max-w-xl leading-relaxed">
          A selection of things I've designed, built, and shipped. From side projects
          to production systems serving thousands of users.
        </p>
      </div>

      {/* Featured project */}
      {featured.map((project, i) => (
        <div
          key={project._meta.path}
          className={`relative mb-8 rounded-2xl overflow-hidden border border-border/50 group transition-all duration-300 hover:border-primary/30`}
        >
          {/* Visual header */}
          <div className={`h-64 bg-gradient-to-br ${projectColors[i % projectColors.length]} flex items-center justify-center relative overflow-hidden`}>
            <div className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: 'radial-gradient(circle at 30% 40%, oklch(0.65 0.22 292), transparent 60%), radial-gradient(circle at 70% 60%, oklch(0.7 0.18 200), transparent 50%)'
              }}
            />
            <div className="text-center space-y-2 relative z-10">
              <div className="text-6xl font-bold tracking-tighter text-white/10 select-none">
                {project.title.charAt(0)}
              </div>
              <p className="text-sm font-medium text-white/60 uppercase tracking-widest">
                Featured Project
              </p>
            </div>
            {/* Corner tag */}
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1 text-xs font-semibold rounded-full text-white bg-white/10 backdrop-blur border border-white/20">
                Featured
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-2xl font-bold">{project.title}</h2>
              <div className="flex gap-3 flex-shrink-0">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className="p-2 rounded-lg border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all">
                    <Github size={16} />
                  </a>
                )}
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                    className="p-2 rounded-lg border border-primary/50 text-primary hover:bg-primary/10 transition-all">
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed">{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      ))}

      {/* Rest of projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {rest.map((project, i) => (
          <div
            key={project._meta.path}
            className="group rounded-2xl border border-border/50 overflow-hidden hover:border-primary/30 transition-all duration-300"
          >
            {/* Mini visual */}
            <div className={`h-40 bg-gradient-to-br ${projectColors[(i + 1) % projectColors.length]} relative overflow-hidden`}>
              <div className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: 'radial-gradient(circle at 30% 40%, white, transparent 60%)',
                }}
              />
              <div className="absolute bottom-4 left-4">
                <span className="text-3xl font-black text-white/15 select-none">
                  {(i + 2).toString().padStart(2, '0')}
                </span>
              </div>
            </div>

            <div className="p-6 space-y-3">
              <div className="flex items-start justify-between">
                <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors">
                    <ArrowUpRight size={18} />
                  </a>
                )}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="flex gap-4 pt-2">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
                    <Github size={13} /> Source
                  </a>
                )}
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline underline-offset-4">
                    <ExternalLink size={13} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

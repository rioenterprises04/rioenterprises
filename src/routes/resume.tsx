import { createFileRoute } from '@tanstack/react-router'
import { marked } from 'marked'
import { allJobs, allEducations } from 'content-collections'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card'
import { Download, Briefcase, GraduationCap } from 'lucide-react'

export const Route = createFileRoute('/resume')({
  component: Resume,
})

function Resume() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary/70">Resume</p>
          <h1 className="text-5xl font-bold tracking-tight">Alex</h1>
          <p className="text-xl text-muted-foreground">Full-Stack Developer & Designer</p>
        </div>
        <a
          href="/resume.pdf"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border/70 text-sm font-medium hover:bg-secondary transition-colors flex-shrink-0"
        >
          <Download size={15} />
          Download PDF
        </a>
      </div>

      <Separator />

      {/* Career Summary */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <div className="md:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold">Summary</h2>
          <p className="text-muted-foreground leading-relaxed">
            Full-stack developer with 5+ years of experience building fast, accessible, and
            well-designed web applications. I started as a designer and bring that perspective
            to every technical decision. Most at home with TypeScript, React, and Node.js —
            though I'll reach for whatever tool solves the problem best.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            I've worked across the stack: from pixel-perfect UI components to distributed
            APIs and database design. I care about code quality, documentation, and shipping
            things that actually work in production.
          </p>
        </div>
        <div className="flex justify-center md:justify-end">
          <img
            src="/.netlify/images?url=/headshot-on-white.jpg&w=300&h=360&fit=cover"
            alt="Alex"
            width={300}
            height={360}
            className="w-40 h-48 object-cover rounded-2xl"
            style={{ border: '2px solid oklch(0.65 0.22 292 / 0.4)' }}
          />
        </div>
      </section>

      {/* Work Experience */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'oklch(0.65 0.22 292 / 0.15)' }}>
            <Briefcase size={15} className="text-primary" />
          </div>
          <h2 className="text-2xl font-semibold">Experience</h2>
        </div>

        <div className="space-y-1">
          {allJobs.map((job, i) => (
            <div key={job.jobTitle}>
              {i > 0 && <div className="h-px bg-border/30 my-6" />}
              <div className="group space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                      {job.jobTitle}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {job.company} · {job.location}
                    </p>
                  </div>
                  <Badge variant="secondary" className="text-xs self-start flex-shrink-0">
                    {job.startDate} – {job.endDate || 'Present'}
                  </Badge>
                </div>
                <p className="text-muted-foreground leading-relaxed">{job.summary}</p>
                <div className="flex flex-wrap gap-1.5">
                  {job.tags.map((tag) => (
                    <HoverCard key={tag}>
                      <HoverCardTrigger>
                        <span className="skill-pill text-xs">{tag}</span>
                      </HoverCardTrigger>
                      <HoverCardContent className="w-56 text-sm">
                        Used {tag} in a professional context at {job.company}
                      </HoverCardContent>
                    </HoverCard>
                  ))}
                </div>
                {job.content && (
                  <div
                    className="prose prose-sm prose-invert max-w-none text-muted-foreground"
                    dangerouslySetInnerHTML={{ __html: marked(job.content) }}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'oklch(0.65 0.22 292 / 0.15)' }}>
            <GraduationCap size={15} className="text-primary" />
          </div>
          <h2 className="text-2xl font-semibold">Education</h2>
        </div>

        <div className="space-y-6">
          {allEducations.map((edu) => (
            <div key={edu.school} className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <h3 className="text-lg font-semibold">{edu.school}</h3>
                {(edu.startDate || edu.endDate) && (
                  <Badge variant="secondary" className="text-xs self-start flex-shrink-0">
                    {edu.startDate} – {edu.endDate || 'Present'}
                  </Badge>
                )}
              </div>
              <p className="text-muted-foreground leading-relaxed">{edu.summary}</p>
              {edu.content && (
                <div
                  className="prose prose-sm prose-invert max-w-none text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: marked(edu.content) }}
                />
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

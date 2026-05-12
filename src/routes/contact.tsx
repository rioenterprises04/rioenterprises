import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import {
  Mail, Send, Github, Linkedin, Twitter, MapPin, Clock, MessageSquare, CheckCircle2
} from 'lucide-react'

export const Route = createFileRoute('/contact')({
  component: Contact,
})

const socialLinks = [
  {
    icon: Github,
    label: 'GitHub',
    handle: '@alexdev',
    href: 'https://github.com',
    description: 'Check out my open source work',
    color: 'hover:border-white/30 hover:text-white',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    handle: 'Alex Developer',
    href: 'https://linkedin.com',
    description: 'Connect professionally',
    color: 'hover:border-blue-500/50 hover:text-blue-400',
  },
  {
    icon: Twitter,
    label: 'Twitter / X',
    handle: '@alexdev',
    href: 'https://twitter.com',
    description: 'Thoughts on tech & design',
    color: 'hover:border-sky-500/50 hover:text-sky-400',
  },
  {
    icon: Mail,
    label: 'Email',
    handle: 'hello@alex.dev',
    href: 'mailto:hello@alex.dev',
    description: 'Best for project inquiries',
    color: 'hover:border-primary/50 hover:text-primary',
  },
]

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')
}

function Contact() {
  const [fields, setFields] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFields({ ...fields, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await fetch('/contact.html', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode({ 'form-name': 'contact', ...fields }),
    })
    setLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-6">
        <div className="text-center max-w-md mx-auto space-y-6">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto"
            style={{ background: 'oklch(0.65 0.22 292 / 0.15)', border: '2px solid oklch(0.65 0.22 292 / 0.4)' }}>
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold">Message sent!</h2>
            <p className="text-muted-foreground">
              Thanks for reaching out, {fields.name}. I typically reply within 24 hours.
            </p>
          </div>
          <button
            onClick={() => { setSubmitted(false); setFields({ name: '', email: '', subject: '', message: '' }) }}
            className="px-6 py-3 rounded-xl border border-border/70 text-sm font-medium hover:bg-secondary transition-colors"
          >
            Send another message
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-16 space-y-3">
        <p className="text-xs font-semibold tracking-widest uppercase text-primary/70">Contact</p>
        <h1 className="text-5xl font-bold tracking-tight">Let's Talk</h1>
        <p className="text-muted-foreground max-w-xl leading-relaxed">
          Have a project in mind? Want to collaborate, or just want to say hello?
          Drop me a message — I read every single one.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Left: Info + Social */}
        <div className="lg:col-span-2 space-y-8">
          {/* Quick info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'oklch(0.65 0.22 292 / 0.1)' }}>
                <MapPin size={14} className="text-primary" />
              </div>
              San Francisco, CA (Remote-friendly)
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'oklch(0.65 0.22 292 / 0.1)' }}>
                <Clock size={14} className="text-primary" />
              </div>
              Usually replies within 24 hours
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'oklch(0.65 0.22 292 / 0.1)' }}>
                <MessageSquare size={14} className="text-primary" />
              </div>
              Open to freelance & full-time roles
            </div>
          </div>

          <div className="h-px bg-border/50" />

          {/* Social links */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">
              Find me online
            </h3>
            <div className="space-y-2">
              {socialLinks.map(({ icon: Icon, label, handle, href, description, color }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  className={`group flex items-center gap-3 p-3 rounded-xl border border-border/50 transition-all duration-200 ${color}`}
                >
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-secondary/80 flex-shrink-0">
                    <Icon size={16} className="text-muted-foreground group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium leading-tight">{label}</p>
                    <p className="text-xs text-muted-foreground truncate">{handle}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <div className="lg:col-span-3">
          <form
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <input type="hidden" name="form-name" value="contact" />
            <p hidden><label>Don't fill this out: <input name="bot-field" /></label></p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label htmlFor="name" className="block text-sm font-medium">
                  Name <span className="text-primary">*</span>
                </label>
                <input
                  type="text" id="name" name="name" required
                  value={fields.name} onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border/70 text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="email" className="block text-sm font-medium">
                  Email <span className="text-primary">*</span>
                </label>
                <input
                  type="email" id="email" name="email" required
                  value={fields.email} onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border/70 text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="subject" className="block text-sm font-medium">
                Subject
              </label>
              <select
                id="subject" name="subject"
                value={fields.subject} onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border/70 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all appearance-none cursor-pointer"
              >
                <option value="">Select a topic</option>
                <option value="project">New Project / Collaboration</option>
                <option value="freelance">Freelance Inquiry</option>
                <option value="fulltime">Full-time Role</option>
                <option value="other">Just Saying Hi</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="message" className="block text-sm font-medium">
                Message <span className="text-primary">*</span>
              </label>
              <textarea
                id="message" name="message" required rows={6}
                value={fields.message} onChange={handleChange}
                placeholder="Tell me about your project, timeline, and budget (if applicable)..."
                className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border/70 text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm text-primary-foreground transition-all duration-200 hover:opacity-90 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
              style={{ background: 'var(--gradient-primary)' }}
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={15} />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

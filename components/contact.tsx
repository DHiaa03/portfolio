'use client'

import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { PERSON } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'

const CONTACTS = [
  {
    icon: Mail,
    label: 'Email',
    value: PERSON.email,
    href: `mailto:${PERSON.email}`,
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    value: 'mouhamed-hamani',
    href: PERSON.linkedin,
  },
  {
    icon: GithubIcon,
    label: 'GitHub',
    value: 'DHiaa03',
    href: PERSON.github,
  },
]

export function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-5xl px-6 py-28">
      <Reveal>
        <div className="rounded-[2rem] border border-border bg-card/60 p-8 backdrop-blur-xl md:p-14">
          <p className="mb-3 text-center text-sm font-semibold tracking-[0.3em] text-primary uppercase">
            Let&apos;s Collaborate
          </p>
          <h2 className="font-display text-balance text-center text-4xl tracking-tight text-foreground md:text-6xl text-glow">
            Build something solid
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-center leading-relaxed text-muted-foreground">
            Have a project that needs a scalable backend or applied AI? I&apos;d love
            to hear about it. Reach out through any of the channels below.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {CONTACTS.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.1}>
                <a
                  href={c.href}
                  target={c.label === 'Email' ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-border bg-background/40 p-6 text-center transition-all hover:border-primary hover:bg-primary/10 hover:box-glow"
                >
                  <span className="inline-flex rounded-xl bg-primary/15 p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <c.icon className="h-[22px] w-[22px]" />
                  </span>
                  <span className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                    {c.label}
                  </span>
                  <span className="break-all text-sm text-foreground">{c.value}</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>

      <footer className="mt-16 border-t border-border pt-8 text-center">
        <p className="font-display text-2xl tracking-widest text-foreground">
          {PERSON.displayName}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {PERSON.fullName} — {PERSON.title}
        </p>
        <p className="mt-4 text-xs text-muted-foreground">
          © {new Date().getFullYear()} · Built with infrastructure first.
        </p>
      </footer>
    </section>
  )
}

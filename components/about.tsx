'use client'

import { Layers, ShieldCheck, Rocket, GitMerge } from 'lucide-react'
import { PERSON } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'

const PILLARS = [
  {
    icon: Layers,
    title: 'Infrastructure First',
    text: 'Environment and architecture are set up before a single line of business logic is written.',
  },
  {
    icon: Rocket,
    title: 'Scalability',
    text: 'Systems are designed from day one to grow without rewrites or painful migrations.',
  },
  {
    icon: ShieldCheck,
    title: 'Maintainability',
    text: 'Clean, well-structured code with zero technical debt as a core principle.',
  },
  {
    icon: GitMerge,
    title: 'Future-Proof',
    text: 'Architecture that is built to evolve as requirements and scale change over time.',
  },
]

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-28">
      <Reveal>
        <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-primary uppercase">
          Who I Am
        </p>
        <h2 className="font-display text-balance text-4xl tracking-tight text-foreground md:text-6xl">
          Solid foundations
          <br />
          <span className="text-primary text-glow">before the build.</span>
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal delay={0.1}>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            {PERSON.philosophy}
          </p>
          <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
            As a <span className="text-foreground">{PERSON.title}</span>, I bridge
            robust backend systems with applied machine learning — from real-time
            intrusion detection to intelligent diagnosis and automation platforms.
          </p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={0.15 + i * 0.1}>
              <div className="group h-full rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm transition-all hover:border-primary/60 hover:bg-card hover:box-glow">
                <div className="mb-4 inline-flex rounded-xl bg-primary/15 p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <p.icon size={22} />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">{p.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {p.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

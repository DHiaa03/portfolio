'use client'

import { ArrowUpRight } from 'lucide-react'
import { GithubIcon } from '@/components/brand-icons'
import { PROJECTS, PERSON } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'
import { TiltCard } from '@/components/tilt-card'

export function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-7xl px-6 py-28">
      <Reveal>
        <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-primary uppercase">
          Selected Work
        </p>
        <h2 className="font-display text-balance text-4xl tracking-tight text-foreground md:text-6xl">
          Projects that ship
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-8 md:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <Reveal
            key={project.name}
            delay={(i % 2) * 0.1}
            className={i === PROJECTS.length - 1 ? 'md:col-span-2' : ''}
          >
            <div className="perspective-1000 h-full">
              <TiltCard className="group relative h-full rounded-3xl">
                {/* Animated gradient border */}
                <div
                  className="absolute -inset-px rounded-3xl opacity-50 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      'conic-gradient(from var(--angle), transparent 60%, var(--crimson-bright), var(--crimson), transparent 95%)',
                    animation: 'border-rotate 6s linear infinite',
                  }}
                />
                <div
                  className="relative flex h-full flex-col rounded-3xl border border-border bg-card/80 p-8 backdrop-blur-xl"
                  style={{ transform: 'translateZ(40px)' }}
                >
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium tracking-wide text-primary uppercase">
                      {project.type}
                    </span>
                    <a
                      href={PERSON.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.name} on GitHub`}
                      className="rounded-full border border-border p-2 text-muted-foreground transition-all hover:border-primary hover:text-primary hover:box-glow"
                    >
                      <GithubIcon className="h-[18px] w-[18px]" />
                    </a>
                  </div>

                  <h3 className="mb-3 text-2xl font-bold text-balance text-foreground">
                    {project.name}
                  </h3>
                  <p className="mb-6 flex-1 text-pretty leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <a
                    href={PERSON.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-crimson-bright"
                  >
                    View on GitHub
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </TiltCard>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

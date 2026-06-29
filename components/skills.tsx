'use client'

import { motion } from 'motion/react'
import { SKILL_GROUPS } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'

export function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-7xl px-6 py-28">
      <Reveal>
        <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-primary uppercase">
          Capabilities
        </p>
        <h2 className="font-display text-balance text-4xl tracking-tight text-foreground md:text-6xl">
          The stack I build with
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, gi) => (
          <Reveal key={group.category} delay={gi * 0.08}>
            <div className="h-full rounded-2xl border border-border bg-card/40 p-6 backdrop-blur-sm transition-colors hover:border-primary/50">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-primary box-glow" />
                <h3 className="text-sm font-semibold tracking-wide text-foreground uppercase">
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: si * 0.04, duration: 0.3 }}
                    whileHover={{ y: -4, scale: 1.06 }}
                    className="cursor-default rounded-lg border border-primary/30 bg-primary/10 px-3 py-1.5 text-sm text-foreground transition-colors hover:border-primary hover:bg-primary/20"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

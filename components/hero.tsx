'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { ArrowDown } from 'lucide-react'
import { PERSON } from '@/lib/portfolio-data'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const nameY = useTransform(scrollYProgress, [0, 1], [0, -120])
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.1])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      ref={ref}
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-24"
    >
      {/* Giant background name */}
      <motion.h1
        style={{ y: nameY, opacity: fade }}
        aria-hidden="true"
        className="font-display pointer-events-none absolute top-[14%] left-1/2 z-0 w-[120%] -translate-x-1/2 text-center leading-[0.8] tracking-tighter text-primary/15 select-none"
      >
        <span className="block text-[22vw]">DHIA</span>
        <span className="block text-[22vw]">EDDINE</span>
      </motion.h1>

      {/* Developer photo */}
      <motion.div
        style={{ y: photoY, scale: photoScale }}
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="relative z-10 mt-10 flex justify-center"
      >
        <div className="relative">
          <div className="animate-pulse-glow absolute -inset-10 rounded-full bg-[radial-gradient(circle,_var(--crimson)_0%,_transparent_70%)] blur-2xl" />
          <Image
            src={PERSON.photo || '/placeholder.svg'}
            alt={`Portrait of ${PERSON.fullName}`}
            width={520}
            height={650}
            priority
            className="relative z-10 max-h-[72vh] w-auto object-contain drop-shadow-[0_25px_60px_rgba(0,0,0,0.7)]"
          />
        </div>
      </motion.div>

      {/* Foreground name overlap (clipped illusion) */}
      <motion.div
        style={{ opacity: fade }}
        className="pointer-events-none absolute inset-x-0 bottom-[16%] z-20 flex flex-col items-center px-6 text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="mb-3 rounded-full border border-primary/40 bg-background/40 px-4 py-1 text-xs font-semibold tracking-[0.3em] text-primary backdrop-blur-md uppercase"
        >
          {PERSON.title}
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="font-display text-glow text-balance text-[13vw] leading-[0.85] tracking-tight text-foreground sm:text-7xl md:text-8xl"
        >
          DHIAEDDINE
        </motion.h2>
      </motion.div>

      {/* Tagline + CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="pointer-events-auto absolute bottom-8 z-30 flex w-full max-w-2xl flex-col items-center gap-6 px-6 text-center"
      >
        <p className="max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
          {PERSON.tagline}
        </p>
        <a
          href="#projects"
          className="group inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-all hover:box-glow hover:scale-105"
        >
          View My Work
          <ArrowDown
            size={16}
            className="transition-transform group-hover:translate-y-0.5"
          />
        </a>
      </motion.div>
    </section>
  )
}

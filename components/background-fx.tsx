'use client'

import { useEffect, useState } from 'react'

type Orb = {
  id: number
  size: number
  top: string
  left: string
  delay: string
  duration: string
}

export function BackgroundFx() {
  const [orbs, setOrbs] = useState<Orb[]>([])

  useEffect(() => {
    const generated: Orb[] = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      size: 4 + Math.random() * 10,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 8}s`,
      duration: `${8 + Math.random() * 10}s`,
    }))
    setOrbs(generated)
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Deep ambient base */}
      <div className="absolute inset-0 bg-background" />

      {/* Pulsing crimson ambient gradients */}
      <div className="animate-pulse-glow absolute -top-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,_var(--crimson)_0%,_transparent_70%)] blur-3xl" />
      <div
        className="animate-pulse-glow absolute top-1/3 -right-52 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,_var(--crimson-bright)_0%,_transparent_70%)] blur-3xl"
        style={{ animationDelay: '2.5s' }}
      />
      <div
        className="animate-pulse-glow absolute -bottom-56 left-1/4 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,_var(--crimson)_0%,_transparent_70%)] blur-3xl"
        style={{ animationDelay: '4.5s' }}
      />

      {/* Floating 3D geometric shapes */}
      <div className="perspective-1000 absolute inset-0">
        {/* Ring */}
        <div className="animate-float-slow absolute top-[18%] left-[8%] h-32 w-32 rounded-full border-2 border-primary/40 shadow-[0_0_40px_var(--crimson)] [box-shadow:0_0_30px_var(--crimson)]" />
        {/* Cube */}
        <div className="preserve-3d animate-spin-y absolute top-[60%] left-[12%] h-20 w-20">
          <div className="absolute inset-0 border border-primary/50 bg-primary/10 backdrop-blur-sm" />
        </div>
        {/* Sphere */}
        <div className="animate-float-rev absolute top-[25%] right-[14%] h-24 w-24 rounded-full bg-[radial-gradient(circle_at_30%_30%,_var(--crimson-bright),_transparent_70%)] opacity-70 blur-[1px]" />
        {/* Small ring */}
        <div
          className="animate-float-slow absolute bottom-[20%] right-[20%] h-16 w-16 rounded-full border border-primary/50"
          style={{ animationDelay: '3s' }}
        />
        {/* Tilted square */}
        <div className="animate-float-rev absolute bottom-[28%] left-[40%] h-14 w-14 rotate-45 border border-primary/40 bg-primary/5" />
      </div>

      {/* Glowing red particles */}
      {orbs.map((orb) => (
        <span
          key={orb.id}
          className="animate-pulse-glow absolute rounded-full bg-primary"
          style={{
            width: orb.size,
            height: orb.size,
            top: orb.top,
            left: orb.left,
            animationDelay: orb.delay,
            animationDuration: orb.duration,
            boxShadow: '0 0 12px var(--crimson-bright)',
          }}
        />
      ))}

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_40%,_var(--background)_95%)]" />
    </div>
  )
}

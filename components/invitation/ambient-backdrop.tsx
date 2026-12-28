'use client'

import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  radius: number
  speedY: number
  driftX: number
  alpha: number
  phase: number
  isGold: boolean
}

export function AmbientBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !canvas.getContext) return

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let animationFrame = 0

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
    }
    resize()

    const particles: Particle[] = Array.from({ length: 34 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + 0.8,
      speedY: Math.random() * 0.3 + 0.12,
      driftX: Math.random() * 0.22 - 0.11,
      alpha: Math.random() * 0.35 + 0.2,
      phase: Math.random() * Math.PI * 2,
      isGold: Math.random() > 0.72,
    }))

    let time = 0
    const draw = () => {
      time += 0.016
      ctx.clearRect(0, 0, width, height)

      for (const p of particles) {
        p.y -= p.speedY
        p.x += p.driftX + Math.sin(time + p.phase) * 0.16
        if (p.y < -6) {
          p.y = height + 6
          p.x = Math.random() * width
        }
        if (p.x < -6) p.x = width + 6
        if (p.x > width + 6) p.x = -6

        const twinkle = p.alpha * (0.65 + 0.35 * Math.sin(time * 1.6 + p.phase))
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = p.isGold
          ? `rgba(232, 178, 41, ${twinkle * 0.9})`
          : `rgba(255, 255, 255, ${twinkle})`
        ctx.fill()
      }

      animationFrame = window.requestAnimationFrame(draw)
    }
    draw()

    window.addEventListener('resize', resize)
    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <>
      <div className="desktop-ambient hidden md:block" aria-hidden="true" />
      <canvas id="ambient-particles" ref={canvasRef} aria-hidden="true" />
    </>
  )
}

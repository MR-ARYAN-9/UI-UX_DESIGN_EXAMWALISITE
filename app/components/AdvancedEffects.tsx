'use client'

import React, { useEffect, useRef } from 'react'

/**
 * Animated gradient background with particles
 * Creates a moving, alive background effect
 */
export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Particle system
    interface Particle {
      x: number
      y: number
      vx: number
      vy: number
      radius: number
      opacity: number
    }

    const particles: Particle[] = []
    
    // Create particles
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.1,
      })
    }

    let animationFrameId: number

    const animate = () => {
      // Clear canvas with gradient
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
      gradient.addColorStop(0, '#020617')
      gradient.addColorStop(0.5, '#0f172a')
      gradient.addColorStop(1, '#1e293b')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Update and draw particles
      particles.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy
        particle.opacity += (Math.random() - 0.5) * 0.02

        // Bounce off edges
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1

        // Keep in bounds
        particle.x = Math.max(0, Math.min(canvas.width, particle.x))
        particle.y = Math.max(0, Math.min(canvas.height, particle.y))

        // Keep opacity in range
        particle.opacity = Math.max(0.05, Math.min(0.6, particle.opacity))

        // Draw particle with glow
        ctx.fillStyle = `rgba(99, 102, 241, ${particle.opacity})`
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        ctx.fill()

        // Draw glow
        ctx.strokeStyle = `rgba(99, 102, 241, ${particle.opacity * 0.3})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.radius + 2, 0, Math.PI * 2)
        ctx.stroke()
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0"
      style={{ opacity: 0.4 }}
    />
  )
}

/**
 * Floating element that follows mouse slightly
 */
interface FloatingElementProps {
  children: React.ReactNode
  delay?: number
  intensity?: number
  className?: string
}

export function FloatingElement({
  children,
  delay = 0,
  intensity = 20,
  className = '',
}: FloatingElementProps) {
  const elementRef = useRef<HTMLDivElement>(null)
  const mousePos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
    }

    window.addEventListener('mousemove', handleMouseMove)

    const element = elementRef.current
    if (!element) return

    let animationFrameId: number

    const animate = () => {
      if (!element) return

      const rect = element.getBoundingClientRect()
      const elementCenter = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      }

      // Calculate distance and angle from element to mouse
      const dx = mousePos.current.x - elementCenter.x
      const dy = mousePos.current.y - elementCenter.y
      const distance = Math.sqrt(dx * dx + dy * dy)

      // Apply movement based on distance (max radius 300px)
      const maxDistance = 300
      const moveDistance = Math.min(distance, maxDistance)
      const moveAngle = Math.atan2(dy, dx)

      const moveX = Math.cos(moveAngle) * (moveDistance / maxDistance) * -intensity
      const moveY = Math.sin(moveAngle) * (moveDistance / maxDistance) * -intensity

      element.style.transform = `translate(${moveX}px, ${moveY}px)`

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [intensity])

  return (
    <div
      ref={elementRef}
      className={className}
      style={{
        transition: 'transform 0.1s ease-out',
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

/**
 * Glow effect component
 */
interface GlowEffectProps {
  color?: string
  size?: number
  intensity?: number
  className?: string
}

export function GlowEffect({
  color = '#6366F1',
  size = 300,
  intensity = 0.3,
  className = '',
}: GlowEffectProps) {
  return (
    <div
      className={`absolute pointer-events-none blur-3xl ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: color,
        opacity: intensity,
        filter: 'blur(120px)',
      }}
    />
  )
}

/**
 * Glassmorphism card
 */
interface GlassmorphismCardProps {
  children: React.ReactNode
  className?: string
  gradient?: boolean
}

export function GlassmorphismCard({
  children,
  className = '',
  gradient = true,
}: GlassmorphismCardProps) {
  return (
    <div
      className={`
        relative backdrop-blur-md bg-white/5 border border-white/10
        rounded-card hover:border-white/20 hover:bg-white/10
        transition-all duration-300 shadow-lg
        ${gradient ? 'bg-gradient-to-br from-white/10 to-white/5' : ''}
        ${className}
      `}
      style={{
        boxShadow: `
          0 8px 32px rgba(99, 102, 241, 0.1),
          inset 0 1px 1px rgba(255, 255, 255, 0.2)
        `,
      }}
    >
      {children}
    </div>
  )
}

/**
 * Neon glow border
 */
interface NeonBorderProps {
  children: React.ReactNode
  color?: string
  className?: string
}

export function NeonBorder({
  children,
  color = '#6366F1',
  className = '',
}: NeonBorderProps) {
  return (
    <div className={`relative ${className}`}>
      <div
        className="absolute inset-0 rounded-card blur opacity-75 group-hover:opacity-100 transition duration-1000"
        style={{
          background: `linear-gradient(45deg, ${color}, #22C55E)`,
          opacity: 0.2,
        }}
      />
      <div className="relative bg-background rounded-card p-6">{children}</div>
    </div>
  )
}

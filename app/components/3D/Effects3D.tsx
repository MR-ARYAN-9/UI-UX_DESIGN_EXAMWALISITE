'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { ReactNode, useRef } from 'react'

interface Parallax3DProps {
  children: ReactNode
  offset?: number
  depth?: number
  className?: string
}

export function Parallax3D({
  children,
  offset = 100,
  depth = 50,
  className = '',
}: Parallax3DProps) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset])
  const rotateX = useTransform(scrollYProgress, [0, 1], [20, -20])
  const rotateY = useTransform(scrollYProgress, [0, 1], [-10, 10])
  const z = useTransform(scrollYProgress, [0, 1], [depth, -depth])

  return (
    <motion.div
      ref={ref}
      style={{
        y,
        rotateX,
        rotateY,
        z,
        transformStyle: 'preserve-3d',
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface FloatingElement3DProps {
  children: ReactNode
  className?: string
  duration?: number
  floatDistance?: number
}

export function FloatingElement3D({
  children,
  className = '',
  duration = 6,
  floatDistance = 20,
}: FloatingElement3DProps) {
  return (
    <motion.div
      animate={{
        y: [0, -floatDistance, 0],
        rotateX: [0, 10, 0],
        rotateY: [0, 5, 0],
        rotateZ: [0, 3, 0],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={className}
      style={{
        transformStyle: 'preserve-3d',
      }}
    >
      {children}
    </motion.div>
  )
}

interface GlassPanel3DProps {
  children: ReactNode
  className?: string
}

export function GlassPanel3D({ children, className = '' }: GlassPanel3DProps) {
  return (
    <motion.div
      whileHover={{
        scale: 1.02,
        rotateX: 5,
        rotateY: -5,
        y: -10,
      }}
      transition={{
        duration: 0.4,
        type: 'spring',
        stiffness: 300,
        damping: 20,
      }}
      className={`
        glass-morphism
        backdrop-blur-xl
        border border-white/20
        dark:border-white/10
        rounded-2xl
        p-6
        ${className}
      `}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1200px',
      }}
    >
      {children}
    </motion.div>
  )
}

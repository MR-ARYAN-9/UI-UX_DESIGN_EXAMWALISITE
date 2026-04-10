'use client'

import { motion } from 'framer-motion'

interface Text3DProps {
  children: string
  className?: string
  variant?: 'title' | 'heading' | 'body'
  delay?: number
}

export function Text3D({ children, className = '', variant = 'body', delay = 0 }: Text3DProps) {
  const variantClasses = {
    title: 'text-5xl md:text-6xl font-bold',
    heading: 'text-3xl md:text-4xl font-bold',
    body: 'text-lg',
  }

  const letters = children.split('')

  return (
    <motion.div className={`${variantClasses[variant]} ${className}`}>
      {letters.map((letter, idx) => (
        <motion.span
          key={idx}
          initial={{ opacity: 0, rotateX: -90, y: 20 }}
          whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
          whileHover={{
            rotateX: 20,
            rotateY: -10,
            color: '#6366F1',
            scale: 1.1,
          }}
          transition={{
            duration: 0.5,
            delay: delay + idx * 0.05,
            ease: [0.34, 1.56, 0.64, 1],
          }}
          viewport={{ once: true }}
          style={{
            display: 'inline-block',
            transformStyle: 'preserve-3d',
            perspective: '600px',
          }}
          className="transition-colors duration-300"
        >
          {letter === ' ' ? '\u00A0' : letter}
        </motion.span>
      ))}
    </motion.div>
  )
}

interface GlitchText3DProps {
  children: string
  className?: string
}

export function GlitchText3D({ children, className = '' }: GlitchText3DProps) {
  return (
    <div className={`relative inline-block ${className}`}>
      {/* Original */}
      <motion.span
        className="relative"
        animate={{
          x: [0, -2, 2, -2, 0],
          rotateZ: [0, -0.5, 0.5, -0.5, 0],
        }}
        transition={{
          duration: 0.3,
          repeat: Infinity,
          repeatDelay: 3,
          ease: 'easeInOut',
        }}
      >
        {children}
      </motion.span>

      {/* Glitch Layer 1 - Red */}
      <motion.span
        className="absolute top-0 left-0 text-red-500 opacity-80"
        animate={{
          x: [2, -2, 2, 0],
          rotateZ: [0.5, -0.5, 0.5, 0],
        }}
        transition={{
          duration: 0.3,
          repeat: Infinity,
          repeatDelay: 3,
          ease: 'easeInOut',
        }}
      >
        {children}
      </motion.span>

      {/* Glitch Layer 2 - Cyan */}
      <motion.span
        className="absolute top-0 left-0 text-cyan-500 opacity-80"
        animate={{
          x: [-2, 2, -2, 0],
          rotateZ: [-0.5, 0.5, -0.5, 0],
        }}
        transition={{
          duration: 0.3,
          repeat: Infinity,
          repeatDelay: 3,
          ease: 'easeInOut',
        }}
      >
        {children}
      </motion.span>
    </div>
  )
}

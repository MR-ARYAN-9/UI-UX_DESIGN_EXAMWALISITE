'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface Card3DProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  delay?: number
}

export function Card3D({ children, className = '', onClick, delay = 0 }: Card3DProps) {
  return (
    <motion.div
      initial={{ opacity: 0, rotateY: -90 }}
      whileInView={{ opacity: 1, rotateY: 0 }}
      whileHover={{
        rotateY: [0, 5, -5, 0],
        rotateX: 10,
        scale: 1.05,
        z: 50,
      }}
      transition={{
        duration: 0.6,
        ease: [0.34, 1.56, 0.64, 1],
        delay,
      }}
      viewport={{ once: true }}
      onClick={onClick}
      className={`perspective cursor-pointer ${className}`}
      style={{
        transformStyle: 'preserve-3d',
      }}
    >
      {children}
    </motion.div>
  )
}

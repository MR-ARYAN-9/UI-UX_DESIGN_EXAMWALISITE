'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface Button3DProps {
  children: ReactNode
  onClick?: () => void
  className?: string
  variant?: 'primary' | 'secondary' | 'outline'
}

export function Button3D({
  children,
  onClick,
  className = '',
  variant = 'primary',
}: Button3DProps) {
  const variantStyles = {
    primary:
      'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white hover:from-indigo-700 hover:to-indigo-600',
    secondary:
      'bg-gradient-to-r from-slate-800 to-slate-700 text-white hover:from-slate-900 hover:to-slate-800',
    outline:
      'border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950',
  }

  return (
    <motion.button
      onClick={onClick}
      whileHover={{
        rotateX: 15,
        rotateY: -15,
        scale: 1.08,
        y: -5,
      }}
      whileTap={{
        rotateX: 0,
        rotateY: 0,
        scale: 0.95,
        y: 0,
      }}
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 15,
      }}
      className={`
        px-8 py-3 rounded-lg font-semibold
        transition-all duration-300
        shadow-lg
        ${variantStyles[variant]}
        ${className}
      `}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
    >
      <motion.span
        className="inline-block"
        whileHover={{
          z: 20,
        }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.span>
    </motion.button>
  )
}

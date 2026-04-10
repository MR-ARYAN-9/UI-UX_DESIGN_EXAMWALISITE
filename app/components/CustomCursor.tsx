'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [variant, setVariant] = useState('default')

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })

      const target = e.target as HTMLElement
      if (target?.tagName === 'BUTTON' || target?.closest('button') || target?.tagName === 'A' || target?.closest('a')) {
        setVariant('hover')
      } else {
        setVariant('default')
      }
    }

    window.addEventListener('mousemove', mouseMove)
    return () => window.removeEventListener('mousemove', mouseMove)
  }, [])

  return (
    <motion.div
      className="fixed pointer-events-none z-50 hidden md:block"
      animate={{ x: position.x - 12, y: position.y - 12 }}
      transition={{ type: 'spring', stiffness: 500, damping: 28 }}
    >
      <motion.div
        className="w-6 h-6 border-2 border-indigo-500 rounded-full opacity-70"
        animate={{
          scale: variant === 'hover' ? 1.5 : 1,
          boxShadow: variant === 'hover' ? '0 0 20px rgba(99, 102, 241, 0.5)' : '0 0 0px rgba(99, 102, 241, 0)',
        }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        className="absolute inset-0 w-6 h-6 bg-gradient-to-r from-indigo-500 to-green-500 rounded-full opacity-20"
        animate={{
          scale: variant === 'hover' ? 2 : 0.5,
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  )
}

'use client'

import { motion } from 'framer-motion'

export function Background3D() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Floating 3D Orbs */}
      <motion.div
        animate={{
          y: [0, 30, 0],
          x: [0, 15, 0],
          rotateZ: [0, 180, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-indigo-500/30 to-blue-500/20 rounded-full blur-3xl"
        style={{
          transformStyle: 'preserve-3d',
          perspective: '1000px',
        }}
      />

      <motion.div
        animate={{
          y: [0, -30, 0],
          x: [0, -15, 0],
          rotateZ: [360, 180, 0],
          scale: [1, 0.9, 1],
        }}
        transition={{ duration: 14, repeat: Infinity, delay: 2 }}
        className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-green-500/20 to-cyan-500/10 rounded-full blur-3xl"
        style={{
          transformStyle: 'preserve-3d',
          perspective: '1000px',
        }}
      />

      <motion.div
        animate={{
          y: [0, -20, 0],
          x: [0, 20, 0],
          rotateZ: [0, -180, -360],
          scale: [1, 1.15, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, delay: 4 }}
        className="absolute top-1/2 right-1/4 w-72 h-72 bg-gradient-to-b from-purple-500/20 to-pink-500/10 rounded-full blur-3xl"
        style={{
          transformStyle: 'preserve-3d',
          perspective: '1000px',
        }}
      />

      {/* 3D Grid Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10" preserveAspectRatio="none">
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Animated Grid Perspective */}
      <motion.div
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent"
        style={{
          transformStyle: 'preserve-3d',
          perspective: '2000px',
        }}
      />
    </div>
  )
}

'use client'

import { motion } from 'framer-motion'

interface Cube3DProps {
  size?: number
  colors?: string[]
  rotationSpeed?: number
}

export function Cube3D({
  size = 200,
  colors = [
    '#FF6B6B',
    '#4ECDC4',
    '#45B7D1',
    '#96CEB4',
    '#FFEAA7',
    '#DDA0DD',
  ],
  rotationSpeed = 20,
}: Cube3DProps) {
  const faces = [
    { name: 'front', rotateY: 0, color: colors[0] },
    { name: 'back', rotateY: 180, color: colors[1] },
    { name: 'right', rotateY: 90, color: colors[2] },
    { name: 'left', rotateY: -90, color: colors[3] },
    { name: 'top', rotateX: 90, color: colors[4] },
    { name: 'bottom', rotateX: -90, color: colors[5] },
  ]

  return (
    <div
      className="flex items-center justify-center perspective"
      style={{
        perspective: '1000px',
        width: `${size}px`,
        height: `${size}px`,
      }}
    >
      <motion.div
        animate={{
          rotateX: 360,
          rotateY: 360,
          rotateZ: 360,
        }}
        transition={{
          duration: rotationSpeed,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          transformStyle: 'preserve-3d',
          width: '100%',
          height: '100%',
          position: 'relative',
        }}
      >
        {faces.map((face) => (
          <motion.div
            key={face.name}
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: face.color,
              border: '2px solid rgba(255, 255, 255, 0.3)',
              fontSize: '24px',
              fontWeight: 'bold',
              color: 'white',
              transformStyle: 'preserve-3d',
              backfaceVisibility: 'hidden',
              transform: `rotateX(${face.rotateX || 0}deg) rotateY(${face.rotateY}deg) translateZ(${size / 2}px)`,
            }}
          >
            {face.name.toUpperCase()}
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

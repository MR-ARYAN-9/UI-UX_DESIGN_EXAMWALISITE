'use client'

import { motion } from 'framer-motion'
import React, { CSSProperties } from 'react'

/**
 * Advanced animated headline component
 * Features:
 * - Word-by-word animation
 * - Character stagger
 * - Gradient color animation
 * - Scroll-triggered animation
 */
interface AnimatedHeadlineProps {
  text: string
  className?: string
  staggerDelay?: number
}

export function AnimatedHeadline({
  text,
  className = '',
  staggerDelay = 0.1,
}: AnimatedHeadlineProps) {
  const words = text.split(' ')

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.3,
      },
    },
  }

  const wordVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 8,
        stiffness: 100,
      },
    },
  }

  return (
    <motion.div
      className={`flex flex-wrap gap-2 ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, idx) => (
        <motion.span
          key={idx}
          className="inline-block bg-gradient-to-r from-primary via-blue-400 to-accent bg-clip-text text-transparent"
          variants={wordVariants}
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  )
}

/**
 * Animated counter component
 * Smoothly animates from 0 to target number
 */
interface AnimatedCounterProps {
  end: number
  duration?: number
  suffix?: string
  prefix?: string
  className?: string
}

export function AnimatedCounter({
  end,
  duration = 2,
  suffix = '',
  prefix = '',
  className = '',
}: AnimatedCounterProps) {
  const [count, setCount] = React.useState(0)

  React.useEffect(() => {
    let startTime: number
    let animationFrameId: number

    const updateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp

      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / (duration * 1000), 1)

      const currentCount = Math.floor(end * progress)
      setCount(currentCount)

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updateCount)
      }
    }

    animationFrameId = requestAnimationFrame(updateCount)

    return () => cancelAnimationFrame(animationFrameId)
  }, [end, duration])

  return (
    <span className={className}>
      {prefix}
      {count}
      {suffix}
    </span>
  )
}

/**
 * Animated progress bar with glow effect
 */
interface AnimatedProgressProps {
  percentage: number
  duration?: number
  color?: string
  showLabel?: boolean
}

export function AnimatedProgress({
  percentage,
  duration = 1.5,
  color = '#6366F1',
  showLabel = true,
}: AnimatedProgressProps) {
  return (
    <div className="w-full">
      <div className="relative w-full h-2 bg-white/10 rounded-full overflow-hidden border border-white/20">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color } as CSSProperties}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration, ease: 'easeOut' }}
        >
          {/* Glow effect */}
          <div
            className="absolute inset-0 rounded-full blur-sm"
            style={{
              background: color,
              opacity: 0.3,
              filter: 'blur(8px)',
            }}
          />
        </motion.div>
      </div>
      {showLabel && (
        <div className="mt-2 text-sm text-muted">
          <AnimatedCounter end={percentage} duration={duration} suffix="%" />
        </div>
      )}
    </div>
  )
}

/**
 * Staggered list animation
 * Animates children in sequence
 */
interface StaggeredListProps {
  children: React.ReactNode
  staggerTime?: number
  delayTime?: number
}

export function StaggeredList({
  children,
  staggerTime = 0.1,
  delayTime = 0.2,
}: StaggeredListProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerTime,
        delayChildren: delayTime,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {React.Children.map(children, (child) => (
        <motion.div variants={itemVariants}>{child}</motion.div>
      ))}
    </motion.div>
  )
}

/**
 * Floating animated shape
 * Creates parallax and floating effects
 */
interface FloatingShapeProps {
  size: string
  color: string
  delay?: number
  duration?: number
  className?: string
}

export function FloatingShape({
  size,
  color,
  delay = 0,
  duration = 6,
  className = '',
}: FloatingShapeProps) {
  return (
    <motion.div
      className={`absolute rounded-full pointer-events-none ${className}`}
      style={{
        width: size,
        height: size,
        background: color,
        boxShadow: `0 0 ${parseInt(size) / 2}px ${color}`,
      } as CSSProperties}
      animate={{
        y: [0, -30, 0],
        x: [0, 15, 0],
        opacity: [0.3, 0.6, 0.3],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    />
  )
}

/**
 * Ripple effect on click
 */
interface RippleProps {
  x: number
  y: number
  duration?: number
}

export function Ripple({ x, y, duration = 0.6 }: RippleProps) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none border-2 border-primary"
      style={{
        left: `${x}px`,
        top: `${y}px`,
      } as CSSProperties}
      initial={{
        width: 0,
        height: 0,
      }}
      animate={{
        width: 100,
        height: 100,
        opacity: 0,
      }}
      transition={{ duration }}
    />
  )
}

/**
 * Gradient text animation
 */
interface GradientTextProps {
  text: string
  from?: string
  via?: string
  to?: string
  className?: string
  animate?: boolean
}

export function GradientText({
  text,
  from = '#6366F1',
  via = '#3B82F6',
  to = '#22C55E',
  className = '',
  animate = true,
}: GradientTextProps) {
  return (
    <motion.div
      className={`bg-gradient-to-r bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage: `linear-gradient(to right, ${from}, ${via}, ${to})`,
      } as CSSProperties}
      animate={
        animate
          ? ({
              backgroundPosition: ['0%', '100%', '0%'],
            } as any)
          : {}
      }
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      {text}
    </motion.div>
  )
}

/**
 * Page transition component
 * Wraps page content with entry/exit animations
 */
interface PageTransitionProps {
  children: React.ReactNode
  delay?: number
}

export function PageTransition({
  children,
  delay = 0,
}: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{
        duration: 0.5,
        delay,
        ease: 'easeOut',
      }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Scale on scroll animation
 */
interface ScaleOnScrollProps {
  children: React.ReactNode
  threshold?: number
}

export function ScaleOnScroll({
  children,
  threshold = 0.3,
}: ScaleOnScrollProps) {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: false, amount: threshold })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  )
}

// Hook for intersection observer
function useInView(
  ref: React.RefObject<HTMLDivElement>,
  options: { once?: boolean; amount?: number | string }
) {
  const [isInView, setIsInView] = React.useState(false)

  React.useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true)
      }
    }, {
      threshold: typeof options.amount === 'number' ? options.amount : 0.3,
    })

    const currentRef = ref.current
    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [ref, options.amount])

  return isInView
}

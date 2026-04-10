'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '@/app/context/ThemeContext'

export function PremiumThemeToggle() {
  const { toggleTheme } = useTheme()
  const [isDark, setIsDark] = useState(true)
  const [isAnimating, setIsAnimating] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  // Update display theme based on actual DOM
  useEffect(() => {
    const updateTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark'))
    }

    // Check initial state
    updateTheme()

    // Listen for changes
    const observer = new MutationObserver(() => {
      updateTheme()
    })

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    return () => observer.disconnect()
  }, [])

  const handleToggle = () => {
    if (isAnimating) return
    setIsAnimating(true)

    console.log('🔄 Theme toggle clicked!')
    console.log('Current isDark:', isDark)

    // Get current theme directly
    const html = document.documentElement
    const currentHasDark = html.classList.contains('dark')
    console.log('DOM has dark class:', currentHasDark)

    // Toggle the theme
    toggleTheme()

    // Force DOM update
    setTimeout(() => {
      const newIsDark = html.classList.contains('dark')
      console.log('After toggle, DOM has dark class:', newIsDark)
      console.log('CSS classes:', html.className)
      setIsDark(newIsDark)
    }, 50)

    // Ripple effect
    if (buttonRef.current) {
      const ripple = document.createElement('span')
      ripple.className = 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'
      ripple.style.width = '0'
      ripple.style.height = '0'
      ripple.style.borderRadius = '50%'
      ripple.style.pointerEvents = 'none'

      const rect = buttonRef.current.getBoundingClientRect()
      const maxSize = Math.max(rect.width, rect.height)

      ripple.style.animation = `ripple-expand 0.6s ease-out`
      ripple.style.backgroundColor = isDark ? 'rgba(251, 191, 36, 0.3)' : 'rgba(99, 102, 241, 0.3)'

      const style = document.createElement('style')
      style.textContent = `
        @keyframes ripple-expand {
          0% { width: 0; height: 0; opacity: 1; }
          100% { width: ${maxSize * 2}px; height: ${maxSize * 2}px; opacity: 0; }
        }
      `
      document.head.appendChild(style)
      buttonRef.current.appendChild(ripple)

      setTimeout(() => {
        ripple.remove()
        style.remove()
        setIsAnimating(false)
      }, 600)
    } else {
      setIsAnimating(false)
    }
  }

  return (
    <motion.button
      ref={buttonRef}
      onClick={handleToggle}
      disabled={isAnimating}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.92 }}
      className="relative p-2.5 rounded-full transition-all duration-300 group disabled:cursor-not-allowed z-50"
      type="button"
    >
      {/* Background glow */}
      <motion.div
        initial={false}
        animate={{
          backgroundColor: isDark ? 'rgba(251, 191, 36, 0.1)' : 'rgba(99, 102, 241, 0.1)',
        }}
        transition={{ duration: 0.5 }}
        className="absolute inset-0 rounded-full"
      />

      {/* Icon container */}
      <div className="relative flex items-center justify-center w-5 h-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={isDark ? 'moon' : 'sun'}
            initial={{ opacity: 0, rotate: -180, scale: 0.5 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 180, scale: 0.5 }}
            transition={{ duration: 0.4 }}
          >
            {isDark ? (
              <Moon size={20} className="text-yellow-400" />
            ) : (
              <Sun size={20} className="text-yellow-500" />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.button>
  )
}

'use client'

import { CSSProperties, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

interface CursorState {
  x: number
  y: number
  isHovering: boolean
}

export function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  const [cursorState, setCursorState] = useState<CursorState>({
    x: 0,
    y: 0,
    isHovering: false,
  })

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isMobile, setIsMobile] = useState(false)
  
  const cursorPosRef = useRef({ x: 0, y: 0 })
  const ringPosRef = useRef({ x: 0, y: 0 })
  const animationFrameRef = useRef<number | null>(null)
  const trail = useRef<Array<{ x: number; y: number; id: number }>>([])
  const trailIdRef = useRef(0)

  // Detect mobile devices
  useEffect(() => {
    const isMobileDevice = () => {
      return (
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent
        ) || window.innerWidth < 768
      )
    }
    setIsMobile(isMobileDevice())
  }, [])

  // Check if element is clickable
  const isClickable = (element: Element | null): boolean => {
    if (!element) return false
    
    const clickableElements = [
      'A',
      'BUTTON',
      'INPUT',
      'TEXTAREA',
      'SELECT',
      'LABEL',
    ]
    
    if (clickableElements.includes(element.tagName)) return true
    
    const classList = element.classList
    if (
      classList.contains('cursor-pointer') ||
      classList.contains('btn-primary') ||
      classList.contains('btn-secondary') ||
      classList.contains('card-hover') ||
      classList.contains('clickable')
    ) {
      return true
    }
    
    const role = element.getAttribute('role')
    if (role === 'button' || role === 'link') return true
    
    return false
  }

  // Smooth animation loop using RAF
  useEffect(() => {
    if (isMobile) return

    const animate = () => {
      // Smooth lerp for main cursor (follows mouse with delay)
      const lerpFactor = 0.15
      cursorPosRef.current.x +=
        (mousePos.x - cursorPosRef.current.x) * lerpFactor
      cursorPosRef.current.y +=
        (mousePos.y - cursorPosRef.current.y) * lerpFactor

      // Smoother lerp for ring (follows cursor with more delay)
      const ringLerpFactor = 0.08
      ringPosRef.current.x +=
        (mousePos.x - ringPosRef.current.x) * ringLerpFactor
      ringPosRef.current.y +=
        (mousePos.y - ringPosRef.current.y) * ringLerpFactor

      // Update cursor position
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${cursorPosRef.current.x}px, ${cursorPosRef.current.y}px)`
      }

      // Update ring position
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPosRef.current.x}px, ${ringPosRef.current.y}px)`
      }

      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animationFrameRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [mousePos, isMobile])

  // Track mouse movement
  useEffect(() => {
    if (isMobile) return

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })

      // Create trail effect
      trail.current.push({
        x: e.clientX,
        y: e.clientY,
        id: trailIdRef.current++,
      })

      // Keep trail size reasonable
      if (trail.current.length > 12) {
        trail.current.shift()
      }

      // Check if hovering over clickable element
      const element = document.elementFromPoint(e.clientX, e.clientY)
      const hovering = isClickable(element)
      setCursorState((prev) => ({
        ...prev,
        isHovering: hovering,
      }))
    }

    const handleMouseLeave = () => {
      setCursorState((prev) => ({
        ...prev,
        isHovering: false,
      }))
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [isMobile])

  if (isMobile) return null

  return (
    <>
      {/* Hide default cursor */}
      <style>{`
        * {
          cursor: none !important;
        }
      `}</style>

      {/* Trail effect */}
      <div className="pointer-events-none fixed inset-0">
        {trail.current.map((point, index) => {
          const opacity = 1 - index / trail.current.length
          return (
            <motion.div
              key={point.id}
              className="absolute w-2 h-2 rounded-full bg-gradient-to-b from-primary to-indigo-600 blur-sm"
              style={{
                left: `${point.x}px`,
                top: `${point.y}px`,
                opacity: opacity * 0.3,
              } as CSSProperties}
              initial={{ scale: 1 }}
              animate={{ scale: 0 }}
              transition={{ duration: 0.5 }}
            />
          )
        })}
      </div>

      {/* Outer ring - follows with delay */}
      <div
        ref={ringRef}
        className={`pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
          cursorState.isHovering
            ? 'w-10 h-10 border-2 border-primary/60'
            : 'w-8 h-8 border-2 border-primary/40'
        } rounded-full`}
        style={{
          boxShadow: cursorState.isHovering
            ? '0 0 20px rgba(99, 102, 241, 0.6), inset 0 0 20px rgba(99, 102, 241, 0.3)'
            : '0 0 15px rgba(99, 102, 241, 0.4), inset 0 0 15px rgba(99, 102, 241, 0.2)',
        }}
      />

      {/* Main cursor - center dot with glow */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-1/2"
      >
        {/* Glow effect */}
        <div
          className={`absolute -inset-2 rounded-full blur-md transition-all duration-300 ${
            cursorState.isHovering
              ? 'bg-primary/40 scale-125'
              : 'bg-primary/20 scale-100'
          }`}
        />

        {/* Center dot */}
        <motion.div
          animate={{
            scale: cursorState.isHovering ? 1.4 : 1,
            width: cursorState.isHovering ? 12 : 8,
            height: cursorState.isHovering ? 12 : 8,
          }}
          transition={{
            type: 'spring',
            stiffness: 500,
            damping: 28,
          }}
          className="absolute w-2 h-2 rounded-full bg-gradient-to-br from-primary to-indigo-500 shadow-lg"
          style={{
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
          } as CSSProperties}
        />

        {/* Inner glow ring */}
        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary/20 to-indigo-600/20 blur-sm" />
      </div>

      {/* Magnetic effect targets - invisible elements for magnetic pull */}
      <style>{`
        @media (hover: hover) and (pointer: fine) {
          a, button, input, textarea, select, .btn-primary, .btn-secondary, .card-hover {
            transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          }
        }
      `}</style>
    </>
  )
}

// Hook to detect clickable elements
export function useClickableDetection() {
  const [isHoveringClickable, setIsHoveringClickable] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const element = document.elementFromPoint(e.clientX, e.clientY)
      const clickableElements = [
        'A',
        'BUTTON',
        'INPUT',
        'TEXTAREA',
        'SELECT',
        'LABEL',
      ]

      let isClickable =
        element && clickableElements.includes(element.tagName as string)

      if (!isClickable && element) {
        const classList = Array.from(element.classList)
        isClickable = classList.some((cls) =>
          [
            'cursor-pointer',
            'btn-primary',
            'btn-secondary',
            'card-hover',
            'clickable',
          ].includes(cls)
        )
      }

      setIsHoveringClickable(!!isClickable)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return isHoveringClickable
}

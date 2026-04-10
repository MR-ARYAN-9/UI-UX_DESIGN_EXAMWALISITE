'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FloatingShape, GradientText } from './AnimatedElements'
import { FloatingElement } from './AdvancedEffects'

export function LandingHero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated background elements - premium glow */}
      <motion.div
        animate={{
          y: [0, 30, 0],
          x: [0, 20, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 -right-40 w-80 h-80 bg-primary/15 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{
          y: [0, -30, 0],
          x: [0, -20, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-20 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none"
      />

      {/* Floating animated shapes */}
      <FloatingShape
        size="120px"
        color="rgba(99, 102, 241, 0.15)"
        delay={0}
        duration={8}
        className="absolute top-32 left-10"
      />
      <FloatingShape
        size="80px"
        color="rgba(34, 197, 94, 0.12)"
        delay={1}
        duration={10}
        className="absolute bottom-40 right-20"
      />
      <FloatingShape
        size="100px"
        color="rgba(59, 130, 246, 0.12)"
        delay={0.5}
        duration={9}
        className="absolute top-1/2 right-32"
      />

      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* Premium tagline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 text-primary text-sm font-semibold">
            🚀 Next-Generation Learning Platform
          </span>
        </motion.div>

        {/* Animated headline with premium styling */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-6"
        >
          <h1 className="heading-xl mb-2 text-white leading-tight">
            <span className="block mb-2">Crack Exams</span>
            <GradientText
              text="Smarter Than Ever"
              from="#6366F1"
              via="#3B82F6"
              to="#22C55E"
              className="heading-xl"
              animate={true}
            />
          </h1>
        </motion.div>

        {/* Description with staggered animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-12"
        >
          <p className="text-xl text-muted mb-4 max-w-3xl mx-auto leading-relaxed">
            Experience a <span className="text-accent font-semibold neon-text">revolutionary learning platform</span> powered by AI. Personalized prep, adaptive testing, and real-time insights to help you ace any exam.
          </p>
        </motion.div>

        {/* CTA Buttons with interactive feedback */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <Link href="/exams">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-lg neon-glow hover-lift"
            >
              Start Learning → 
            </motion.button>
          </Link>
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary text-lg hover-glow"
          >
            Watch Demo
          </motion.button>
        </motion.div>

        {/* Floating stats/features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="flex flex-wrap justify-center gap-8 pt-8 border-t border-white/10"
        >
          {[
            { icon: '📚', label: 'Adaptive Learning', value: '50K+ Topics' },
            { icon: '⚡', label: 'Real-time Analytics', value: '99.9% Uptime' },
            { icon: '🎯', label: 'Expert Guidance', value: '24/7 Support' },
          ].map((item, idx) => (
            <FloatingElement
              key={idx}
              delay={idx * 150}
              intensity={10}
              className="text-center"
            >
              <div className="text-2xl mb-2">{item.icon}</div>
              <p className="text-sm text-muted">{item.label}</p>
              <p className="text-xs text-primary font-semibold">{item.value}</p>
            </FloatingElement>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

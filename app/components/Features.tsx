'use client'

import { motion } from 'framer-motion'
import { BookOpen, BarChart3, Zap, TrendingUp } from 'lucide-react'
import { GlassmorphismCard, FloatingElement, GlowEffect } from './AdvancedEffects'
import { AnimatedCounter } from './AnimatedElements'

export function FeaturesSection() {
  const features = [
    {
      icon: <BookOpen size={32} />,
      title: 'Smart Content',
      description: 'Structured, curated content designed for exam success',
      gradient: 'from-primary/20 to-blue-500/20',
    },
    {
      icon: <BarChart3 size={32} />,
      title: 'Detailed Analytics',
      description: 'Track progress with insightful performance metrics',
      gradient: 'from-blue-500/20 to-accent/20',
    },
    {
      icon: <Zap size={32} />,
      title: 'Adaptive Learning',
      description: 'Content adapts to your learning pace and style',
      gradient: 'from-accent/20 to-purple-500/20',
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Growth Tracking',
      description: 'See real improvements with daily streak monitoring',
      gradient: 'from-purple-500/20 to-primary/20',
    },
  ]

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative glow effects */}
      <GlowEffect color="#6366F1" size={400} intensity={0.1} className="absolute top-40 -left-20" />
      <GlowEffect color="#22C55E" size={350} intensity={0.08} className="absolute bottom-40 -right-20" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 text-primary text-sm font-semibold mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            ⚡ Powerful Features
          </motion.span>
          <h2 className="heading-lg mb-4 gradient-premium-animated">Why Choose ExamPro?</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Everything you need to excel in your exams with <span className="text-accent font-semibold">AI-powered insights</span> and personalized learning paths
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((feature, i) => (
            <FloatingElement
              key={i}
              delay={i * 100}
              intensity={15}
              className="h-full"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="h-full"
              >
                <GlassmorphismCard className="h-full p-6 hover-lift group relative overflow-hidden">
                  {/* Gradient background on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`} />

                  {/* Icon container with animation */}
                  <motion.div
                    className="mb-4 p-3 rounded-lg bg-primary/20 text-primary w-fit group-hover:text-accent transition"
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    {feature.icon}
                  </motion.div>

                  {/* Content */}
                  <h3 className="heading-md mb-2 group-hover:text-primary transition">{feature.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{feature.description}</p>

                  {/* Hidden link indicator on hover */}
                  <motion.div
                    className="mt-4 flex items-center gap-2 text-accent opacity-0 group-hover:opacity-100 transition"
                    initial={{ x: -10 }}
                    whileHover={{ x: 0 }}
                  >
                    <span className="text-sm font-semibold">Learn more</span>
                    <span>→</span>
                  </motion.div>
                </GlassmorphismCard>
              </motion.div>
            </FloatingElement>
          ))}
        </div>

        {/* Stats Section with enhanced styling */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="grid md:grid-cols-3 gap-6 pt-12 border-t border-white/10"
        >
          {[
            { number: 50000, label: 'Active Students', suffix: '+' },
            { number: 1000000, label: 'Questions Solved', suffix: '+' },
            { number: 95, label: 'Success Rate', suffix: '%' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <GlassmorphismCard className="p-8 hover-lift">
                <motion.div
                  className="text-4xl font-bold gradient-premium-animated mb-2"
                  whileInView={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 0.5, delay: i * 0.2 }}
                >
                  <AnimatedCounter
                    end={stat.number}
                    duration={2}
                    suffix={stat.suffix}
                  />
                </motion.div>
                <p className="text-muted text-sm">{stat.label}</p>
              </GlassmorphismCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Benefit items with animated checkmarks */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-16 pt-12 border-t border-white/10"
        >
          <h3 className="heading-md mb-8 text-center">What You Get</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              '✓ Personalized study plans tailored to your learning style',
              '✓ Real-time performance analytics and insights',
              '✓ Adaptive difficulty that grows with your skills',
              '✓ Expert-curated content from top educators',
              '✓ 24/7 AI-powered doubt resolution',
              '✓ Community access to study groups and mentors',
            ].map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-4 p-4 rounded-lg glassmorphic hover:glassmorphic-lg hover-glow transition"
              >
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 text-accent flex items-center justify-center font-bold">
                  ✓
                </div>
                <p className="text-white group-hover:text-primary transition">{benefit.slice(2)}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
  index?: number
}

export function FeatureCard({ icon, title, description, index = 0 }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="card-hover p-6 group"
    >
      <div className="mb-4 text-primary group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2 text-white">{title}</h3>
      <p className="text-muted text-sm leading-relaxed">{description}</p>
    </motion.div>
  )
}

interface StatsCardProps {
  number: string
  label: string
  index?: number
}

export function StatsCard({ number, label, index = 0 }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      className="card-base p-6 text-center"
    >
      <div className="text-4xl font-bold gradient-text mb-2">{number}</div>
      <div className="text-muted text-sm">{label}</div>
    </motion.div>
  )
}

interface BenefitItemProps {
  text: string
  index?: number
}

export function BenefitItem({ text, index = 0 }: BenefitItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="flex items-start gap-3"
    >
      <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
      <span className="text-slate-300">{text}</span>
    </motion.div>
  )
}

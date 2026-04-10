'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Search, LogIn } from 'lucide-react'
import { PremiumThemeToggle } from '@/app/components/PremiumThemeToggle'

export function PremiumNavbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    setMounted(true)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Home', href: '#' },
    { label: 'Classes', href: '#classes' },
    { label: 'Boards', href: '#boards' },
    { label: 'Exams', href: '#exams' },
    { label: 'Study Materials', href: '#materials' },
    { label: 'Exam Updates', href: '#updates' },
    { label: 'Promote Your Brand', href: '#promote' },
  ]

  if (!mounted) return null

  return (
    <>
      <motion.nav
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-slate-900/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-white/10 dark:border-white/10'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 180 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-green-500 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/50"
            >
              <span className="text-white font-bold text-sm">E</span>
            </motion.div>
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-green-400 bg-clip-text text-transparent">
              ExamWaliSite
            </span>
          </Link>

          {/* Center Navigation */}
          <div className="hidden lg:flex gap-8 items-center">
            {navLinks.map((link) => (
              <Link key={link.label} href={link.href}>
                <motion.div
                  className="relative text-slate-300 dark:text-slate-300 hover:text-white dark:hover:text-white transition cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                >
                  {link.label}
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-indigo-500 to-green-500"
                    initial={{ width: 0 }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              </Link>
            ))}
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            {/* Search Icon Link */}
            <Link href="/search">
              <motion.button
                whileHover={{ scale: 1.1, rotateX: 10, rotateY: -5 }}
                whileTap={{ scale: 0.95 }}
                className="relative p-2 hover:bg-white/10 dark:hover:bg-white/10 rounded-full transition group perspective"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <Search size={20} className="text-slate-400 group-hover:text-indigo-400 transition" />
                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-full bg-indigo-500/20 opacity-0 group-hover:opacity-100 blur transition" />
              </motion.button>
            </Link>

            {/* Theme Toggle - Premium Component */}
            <PremiumThemeToggle />

            {/* Sign In */}
            <Link href="/signin">
              <motion.button
                whileHover={{ scale: 1.05, rotateX: 15, rotateY: -10, y: -2 }}
                whileTap={{ scale: 0.95, rotateX: 0, rotateY: 0 }}
                className="hidden sm:flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-indigo-600 to-indigo-500 dark:from-indigo-600 dark:to-indigo-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-indigo-500/50 transition perspective"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <LogIn size={16} />
                Sign In
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.nav>
    </>
  )
}

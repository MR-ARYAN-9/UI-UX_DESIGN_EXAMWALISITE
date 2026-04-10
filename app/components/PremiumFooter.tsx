'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Facebook, Twitter, Linkedin, Youtube, Instagram } from 'lucide-react'

export function PremiumFooter() {
  const currentYear = new Date().getFullYear()

  const footerSections = {
    explore: [
      { label: 'Home', href: '#' },
      { label: 'Boards', href: '#' },
      { label: 'Quizzes', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'About Us', href: '#' },
      { label: 'Contact Us', href: '#' },
      { label: 'Promote your brand', href: '#' },
    ],
    exams: [
      { label: 'NEET Preparation', href: '#' },
      { label: 'JEE Preparation', href: '#' },
      { label: 'CUET Preparation', href: '#' },
      { label: 'Class 10 Boards', href: '#' },
      { label: 'Class 12 Boards', href: '#' },
    ],
    resources: [
      { label: 'Study Notes', href: '#' },
      { label: 'Mock Tests', href: '#' },
      { label: 'Question Papers', href: '#' },
      { label: 'Study Guides', href: '#' },
      { label: 'NCERT Books', href: '#' },
    ],
    company: [
      { label: 'What We Do', href: '#' },
      { label: 'Promote Platform', href: '#' },
      { label: 'Question Papers', href: '#' },
      { label: 'Study Guides', href: '#' },
      { label: 'NCERT Books', href: '#' },
    ],
  }

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Youtube, label: 'YouTube', href: '#' },
  ]

  return (
    <footer className="bg-slate-900 border-t border-white/10">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Explore */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
            <h4 className="font-bold text-lg mb-4">Explore</h4>
            <ul className="space-y-2">
              {footerSections.explore.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-slate-400 hover:text-indigo-400 transition text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Exams */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <h4 className="font-bold text-lg mb-4">Exams</h4>
            <ul className="space-y-2">
              {footerSections.exams.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-slate-400 hover:text-indigo-400 transition text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Center - Logo & Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 lg:col-span-1 flex flex-col items-center"
          >
            <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-green-500 rounded-lg flex items-center justify-center mb-3">
              <span className="text-white font-bold">E</span>
            </div>
            <h3 className="font-bold mb-2">ExamWaliSite</h3>
            <p className="text-sm text-slate-400 text-center mb-4">
              Your ultimate destination for exam preparation with premium study materials and expert guidance.
            </p>
            <div className="w-full">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-2 bg-slate-800/50 border border-white/10 rounded text-sm focus:border-indigo-500/50 focus:outline-none mb-2"
              />
              <button className="w-full px-3 py-2 bg-gradient-to-r from-indigo-600 to-indigo-500 rounded text-sm font-semibold hover:shadow-lg hover:shadow-indigo-500/50 transition">
                Subscribe
              </button>
            </div>
          </motion.div>

          {/* Resources */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <h4 className="font-bold text-lg mb-4">Resources</h4>
            <ul className="space-y-2">
              {footerSections.resources.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-slate-400 hover:text-indigo-400 transition text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <h4 className="font-bold text-lg mb-4">Company</h4>
            <ul className="space-y-2">
              {footerSections.company.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-slate-400 hover:text-indigo-400 transition text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 py-8">
          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row items-center justify-between">
            {/* Copyright */}
            <p className="text-sm text-slate-400 mb-4 md:mb-0">
              &copy; {currentYear} ExamWaliSite. All rights reserved.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 mb-4 md:mb-0">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 hover:bg-white/10 rounded-full transition"
                  aria-label={social.label}
                >
                  <social.icon size={18} className="text-slate-400 hover:text-indigo-400 transition" />
                </motion.a>
              ))}
            </div>

            {/* Legal Links */}
            <div className="flex gap-6 text-sm">
              <Link href="#" className="text-slate-400 hover:text-indigo-400 transition">
                Terms & Conditions
              </Link>
              <Link href="#" className="text-slate-400 hover:text-indigo-400 transition">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

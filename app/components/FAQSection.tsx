'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

interface FAQItem {
  question: string
  answer: string
}

const faqItems: FAQItem[] = [
  {
    question: 'What study materials are available on ExamWaliSite?',
    answer: 'We offer comprehensive study notes, mock tests, question papers, NCERT books, formulae sheets, and curated resources for NEET, JEE, CUET, and board exams.',
  },
  {
    question: 'How can I prepare for NEET using ExamWaliSite?',
    answer: 'Access our complete NEET preparation path with structured learning modules, daily practice tests, previous year questions, and expert tips to maximize your success rate.',
  },
  {
    question: 'Are the mock tests similar to actual exam patterns?',
    answer: 'Yes, our mock tests are designed to match the exact pattern and difficulty level of the actual exams, helping you prepare effectively and track your progress.',
  },
  {
    question: 'Can I download study materials for offline access?',
    answer: 'Yes, most study materials including notes and question papers can be downloaded for offline access, allowing you to study anytime, anywhere.',
  },
  {
    question: 'Is there any subscription fee?',
    answer: 'We offer both free and premium resources. While basic materials are free, premium courses and advanced features require a subscription.',
  },
  {
    question: 'How often are exam updates published?',
    answer: 'We publish exam updates daily, including latest notifications, exam schedules, and important announcements from exam authorities.',
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-20 px-6 bg-slate-800/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold text-center mb-4">Frequently Asked Questions</h2>
          <p className="text-center text-slate-400">Find answers to common questions about our platform</p>
        </motion.div>

        <div className="space-y-3">
          {faqItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="border border-white/10 rounded-lg overflow-hidden hover:border-indigo-400/50 transition"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 py-4 bg-slate-700/30 hover:bg-slate-700/50 transition flex items-center justify-between"
              >
                <span className="font-semibold text-left">{item.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === idx ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={20} className="text-indigo-400" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 py-4 bg-slate-700/20 border-t border-white/5 text-slate-300">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

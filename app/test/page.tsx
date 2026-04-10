'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Clock, AlertCircle } from 'lucide-react'

const questions = [
  {
    id: 1,
    question: 'A car accelerates uniformly from rest to 20 m/s in 5 seconds. What is the acceleration?',
    options: [
      { id: 'a', text: '2 m/s²' },
      { id: 'b', text: '4 m/s²' },
      { id: 'c', text: '5 m/s²' },
      { id: 'd', text: '10 m/s²' },
    ],
    correct: 'b',
  },
  {
    id: 2,
    question: 'If a body is moving with constant velocity, what can we say about its acceleration?',
    options: [
      { id: 'a', text: 'Acceleration is positive' },
      { id: 'b', text: 'Acceleration is zero' },
      { id: 'c', text: 'Acceleration is negative' },
      { id: 'd', text: 'Cannot be determined' },
    ],
    correct: 'b',
  },
  {
    id: 3,
    question: 'An object is dropped from a height. After 2 seconds, its velocity is:',
    options: [
      { id: 'a', text: '9.8 m/s' },
      { id: 'b', text: '19.6 m/s' },
      { id: 'c', text: '4.9 m/s' },
      { id: 'd', text: '29.4 m/s' },
    ],
    correct: 'b',
  },
]

export default function TestPage() {
  const [currentQ, setCurrentQ] = useState(0)
  const [selected, setSelected] = useState<string>('')
  const [answered, setAnswered] = useState<Record<number, string>>({})
  const [timeLeft] = useState(600) // 10 minutes

  const handleNext = () => {
    if (selected) {
      setAnswered({ ...answered, [currentQ]: selected })
      if (currentQ < questions.length - 1) {
        setCurrentQ(currentQ + 1)
        setSelected(answered[currentQ + 1] || '')
      }
    }
  }

  const current = questions[currentQ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-slate-900 px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-base p-6 mb-8 flex justify-between items-center"
        >
          <div>
            <h1 className="heading-md">Motion in 1D Practice Test</h1>
            <p className="text-muted text-sm mt-2">Question {currentQ + 1} of {questions.length}</p>
          </div>
          <div className="flex items-center gap-3 bg-red-500/20 px-6 py-3 rounded-card">
            <Clock size={20} className="text-red-400" />
            <span className="font-mono text-lg font-bold text-red-400">
              {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
            </span>
          </div>
        </motion.div>

        {/* Progress */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-8"
        >
          <div className="flex gap-2 mb-2">
            {questions.map((_, i) => (
              <motion.div
                key={i}
                className={`h-2 flex-1 rounded-full transition ${
                  i === currentQ
                    ? 'bg-primary'
                    : answered[i]
                    ? 'bg-accent'
                    : 'bg-white/10'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Question */}
        <motion.div
          key={currentQ}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-hover p-12 mb-8"
        >
          <h2 className="heading-lg mb-12 text-white leading-relaxed">
            {current.question}
          </h2>

          {/* Options */}
          <div className="space-y-4 mb-8">
            {current.options.map((option) => (
              <motion.button
                key={option.id}
                whileHover={{ x: 5 }}
                onClick={() => setSelected(option.id)}
                className={`w-full p-6 rounded-card border-2 transition text-left ${
                  selected === option.id
                    ? 'border-primary bg-primary/10'
                    : 'border-white/10 bg-white/5 hover:border-primary/50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      selected === option.id
                        ? 'border-primary bg-primary'
                        : 'border-white/30'
                    }`}
                  >
                    {selected === option.id && (
                      <div className="w-2 h-2 rounded-full bg-background" />
                    )}
                  </div>
                  <span className="text-lg font-semibold">{option.text}</span>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Note */}
          <div className="flex items-start gap-3 p-4 rounded-lg bg-blue-500/10 border border-blue-500/20 mb-8">
            <AlertCircle size={20} className="text-blue-400 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-blue-300">
              Select your answer and proceed to the next question
            </p>
          </div>
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="flex gap-4 justify-between"
        >
          <button
            disabled={currentQ === 0}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ← Previous
          </button>

          {currentQ === questions.length - 1 ? (
            <button className="btn-primary">Submit Test</button>
          ) : (
            <button
              onClick={handleNext}
              disabled={!selected}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next →
            </button>
          )}
        </motion.div>

        {/* Question Navigator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-12 card-base p-8"
        >
          <h3 className="heading-md mb-6">Question Navigator</h3>
          <div className="grid grid-cols-5 gap-3">
            {questions.map((_, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.1 }}
                onClick={() => {
                  setCurrentQ(i)
                  setSelected(answered[i] || '')
                }}
                className={`p-4 rounded-lg font-semibold transition ${
                  i === currentQ
                    ? 'bg-primary text-white'
                    : answered[i]
                    ? 'bg-accent/20 text-accent'
                    : 'bg-white/5 text-muted hover:bg-white/10'
                }`}
              >
                {i + 1}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

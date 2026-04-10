'use client'

import { motion } from 'framer-motion'
import { ChevronRight, Search } from 'lucide-react'
import { useState } from 'react'

const topics = [
  {
    id: 1,
    category: 'Mechanics',
    subtopics: ['Motion in 1D', 'Motion in 2D', 'Newton\'s Laws', 'Work & Energy'],
  },
  {
    id: 2,
    category: 'Waves & Sound',
    subtopics: ['Wave Motion', 'Sound Waves', 'Doppler Effect', 'Interference'],
  },
  {
    id: 3,
    category: 'Thermodynamics',
    subtopics: ['Heat & Temperature', 'Laws of Thermodynamics', 'Kinetic Theory'],
  },
]

const content = {
  title: 'Motion in 1D',
  category: 'Mechanics',
  sections: [
    {
      heading: 'Introduction to 1D Motion',
      content: 'Learn about motion through a straight line path. We\'ll cover important concepts like displacement, velocity, and acceleration.',
    },
    {
      heading: 'Key Formulas',
      formulas: [
        'v = u + at',
        's = ut + ½at²',
        'v² = u² + 2as',
      ],
    },
    {
      heading: 'Important Points',
      points: [
        'Displacement is not the same as distance',
        'Velocity is the rate of change of displacement',
        'Acceleration is the rate of change of velocity',
      ],
    },
  ],
}

export default function StudyPage() {
  const [selectedTopic, setSelectedTopic] = useState('Motion in 1D')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-slate-900 flex">
      {/* Sidebar */}
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: sidebarOpen ? 0 : -300 }}
        className={`fixed left-0 top-0 h-screen w-80 bg-surface/80 backdrop-blur-md border-r border-white/10 z-40 lg:static lg:translate-x-0 overflow-y-auto`}
      >
        <div className="p-6 sticky top-0 bg-surface/80 backdrop-blur-md border-b border-white/10">
          <h1 className="text-2xl font-bold gradient-text mb-4">ExamPro</h1>
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="text"
              placeholder="Search topics..."
              className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-muted focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div className="p-6 space-y-6">
          {topics.map((topic) => (
            <div key={topic.id}>
              <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                <span className="text-primary">📚</span>
                {topic.category}
              </h3>
              <nav className="space-y-2 ml-5">
                {topic.subtopics.map((subtopic) => (
                  <motion.button
                    key={subtopic}
                    whileHover={{ x: 5 }}
                    onClick={() => setSelectedTopic(subtopic)}
                    className={`block w-full text-left px-4 py-2 rounded-lg transition text-sm ${
                      selectedTopic === subtopic
                        ? 'bg-primary/20 text-primary'
                        : 'text-muted hover:text-white'
                    }`}
                  >
                    {subtopic}
                  </motion.button>
                ))}
              </nav>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 p-4 sm:p-8">
        {/* Mobile Toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden mb-4 btn-secondary"
        >
          ☰ Menu
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl"
        >
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 text-muted mb-2">
              <span>Physics</span>
              <ChevronRight size={18} />
              <span className="text-primary">{content.category}</span>
              <ChevronRight size={18} />
              <span className="text-white font-semibold">{content.title}</span>
            </div>
            <h1 className="heading-lg">{content.title}</h1>
          </div>

          {/* Content Sections */}
          <div className="space-y-8">
            {content.sections.map((section, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="card-hover p-8"
              >
                <h2 className="heading-md mb-4 text-white">{section.heading}</h2>

                {section.content && (
                  <p className="text-slate-300 leading-relaxed mb-4">
                    {section.content}
                  </p>
                )}

                {section.formulas && (
                  <div className="bg-white/5 border border-primary/20 rounded-lg p-6 mb-4">
                    <div className="space-y-3">
                      {section.formulas.map((formula, j) => (
                        <div
                          key={j}
                          className="text-lg font-mono text-accent bg-white/5 p-4 rounded"
                        >
                          {formula}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {section.points && (
                  <ul className="space-y-3">
                    {section.points.map((point, j) => (
                      <li
                        key={j}
                        className="flex gap-3 text-slate-300"
                      >
                        <span className="text-accent font-bold">✓</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-12 flex gap-4"
          >
            <button className="btn-secondary">← Previous Topic</button>
            <button className="btn-primary">Next Topic →</button>
          </motion.div>

          {/* Practice Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mt-8 card-hover p-8 text-center"
          >
            <h3 className="heading-md mb-4">Ready to Practice?</h3>
            <p className="text-muted mb-6">Test your knowledge with 50+ practice questions on this topic</p>
            <button className="btn-primary">Start Practice Test</button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

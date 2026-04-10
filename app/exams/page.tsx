'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { BookOpen, Microscope, Award } from 'lucide-react'

const exams = [
  {
    id: 'jee',
    name: 'JEE Advanced',
    description: 'Joint Entrance Examination for IIT admission',
    icon: <Award size={40} />,
    color: 'from-blue-500 to-cyan-400',
    topics: '45+ Topics',
    questions: '2000+ Questions',
  },
  {
    id: 'neet',
    name: 'NEET',
    description: 'National Eligibility cum Entrance Test for medical',
    icon: <Microscope size={40} />,
    color: 'from-green-500 to-emerald-400',
    topics: '40+ Topics',
    questions: '1500+ Questions',
  },
  {
    id: 'upsc',
    name: 'UPSC Civil Services',
    description: 'Union Public Service Commission examination',
    icon: <BookOpen size={40} />,
    color: 'from-purple-500 to-pink-400',
    topics: '60+ Topics',
    questions: '3000+ Questions',
  },
]

export default function ExamsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-slate-900 px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <Link href="/" className="inline-block mb-6">
            <motion.p
              whileHover={{ scale: 1.05 }}
              className="text-primary hover:text-indigo-400 transition"
            >
              ← Back to Home
            </motion.p>
          </Link>
          <h1 className="heading-lg mb-4">Select Your Exam</h1>
          <p className="text-muted text-lg">
            Choose the exam you want to prepare for
          </p>
        </motion.div>

        {/* Exam Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {exams.map((exam, i) => (
            <motion.div
              key={exam.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <Link href={`/dashboard?exam=${exam.id}`}>
                <div className="card-hover p-8 h-full group cursor-pointer">
                  <div className={`inline-flex p-4 rounded-card bg-gradient-to-br ${exam.color} text-white mb-6 group-hover:scale-110 transition-transform`}>
                    {exam.icon}
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition">
                    {exam.name}
                  </h2>
                  <p className="text-muted text-sm mb-6">
                    {exam.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-white/10">
                    <div>
                      <p className="text-accent font-semibold text-lg">{exam.topics}</p>
                      <p className="text-muted text-xs">Topics</p>
                    </div>
                    <div>
                      <p className="text-accent font-semibold text-lg">{exam.questions}</p>
                      <p className="text-muted text-xs">Questions</p>
                    </div>
                  </div>

                  <motion.div
                    whileHover={{ x: 5 }}
                    className="text-primary font-semibold flex items-center gap-2"
                  >
                    Start Preparing →
                  </motion.div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="card-base p-8 text-center"
        >
          <h3 className="text-2xl font-bold mb-4">Need Help Choosing?</h3>
          <p className="text-muted mb-6 max-w-lg mx-auto">
            Take our quick assessment quiz to find the best exam preparation plan for your goals
          </p>
          <button className="btn-primary">Take Assessment Quiz</button>
        </motion.div>
      </div>
    </main>
  )
}

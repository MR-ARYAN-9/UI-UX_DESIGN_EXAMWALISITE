'use client'

import { motion } from 'framer-motion'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Trophy, AlertCircle, CheckCircle } from 'lucide-react'
import Link from 'next/link'

const strengthWeakness = [
  { topic: 'Mechanics', score: 92 },
  { topic: 'Thermodynamics', score: 68 },
  { topic: 'Waves', score: 78 },
  { topic: 'Electrostatics', score: 85 },
]

export default function ResultsPage() {
  const totalScore = 245
  const maxScore = 300
  const percentage = (totalScore / maxScore) * 100

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-slate-900 px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Celebration Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 0.6, repeat: 3 }}
            className="inline-flex justify-center mb-6"
          >
            <Trophy size={64} className="text-accent" />
          </motion.div>
          <h1 className="heading-lg mb-4">
            {percentage >= 80 ? '🎉 Excellent!' : percentage >= 60 ? '👍 Good Job!' : '💪 Keep Practicing!'}
          </h1>
          <p className="text-muted text-lg">You&apos;ve completed Motion in 1D Practice Test</p>
        </motion.div>

        {/* Score Summary */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Main Score */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2 card-hover p-12"
          >
            <div className="text-center">
              <p className="text-muted mb-4">Your Score</p>
              <div className="text-7xl font-bold gradient-text mb-4">
                {percentage.toFixed(1)}%
              </div>
              <p className="text-2xl text-white font-semibold mb-6">
                {totalScore} / {maxScore} points
              </p>

              {/* Score Breakdown */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/10">
                <div>
                  <p className="heading-md text-accent">78</p>
                  <p className="text-muted text-sm">Correct</p>
                </div>
                <div>
                  <p className="heading-md text-red-400">15</p>
                  <p className="text-muted text-sm">Incorrect</p>
                </div>
                <div>
                  <p className="heading-md text-yellow-400">7</p>
                  <p className="text-muted text-sm">Skipped</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Performance Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card-hover p-8"
          >
            <h3 className="heading-md mb-6">Performance</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted">Accuracy</span>
                  <span className="text-sm font-bold text-accent">80%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '80%' }}
                    transition={{ duration: 1 }}
                    className="h-full bg-gradient-to-r from-primary to-accent"
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted">Speed</span>
                  <span className="text-sm font-bold text-accent">75%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '75%' }}
                    transition={{ duration: 1 }}
                    className="h-full bg-gradient-to-r from-primary to-accent"
                  />
                </div>
              </div>
              <div className="pt-4 text-sm text-muted border-t border-white/10">
                ⏱️ Time spent: 18 minutes
              </div>
            </div>
          </motion.div>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Topic Performance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="card-hover p-8"
          >
            <h3 className="heading-md mb-6">Topic-wise Performance</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={strengthWeakness}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="topic" stroke="#64748b" angle={-45} textAnchor="end" height={80} />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: '1px solid #6366f1',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="score" fill="#6366F1" radius={[8, 8, 0, 0]}>
                  {strengthWeakness.map((entry) => (
                    <Cell
                      key={`cell-${entry.score}`}
                      fill={entry.score >= 80 ? '#22C55E' : entry.score >= 60 ? '#F59E0B' : '#EF4444'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Score Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="card-hover p-8"
          >
            <h3 className="heading-md mb-6">Answer Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={[
                    { name: 'Correct', value: 78 },
                    { name: 'Incorrect', value: 15 },
                    { name: 'Skipped', value: 7 },
                  ]}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  dataKey="value"
                >
                  <Cell fill="#22C55E" />
                  <Cell fill="#EF4444" />
                  <Cell fill="#F59E0B" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 mt-6">
              <div className="text-center">
                <div className="w-3 h-3 bg-accent rounded-full mx-auto mb-2" />
                <p className="text-xs text-muted">Correct</p>
              </div>
              <div className="text-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mx-auto mb-2" />
                <p className="text-xs text-muted">Incorrect</p>
              </div>
              <div className="text-center">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mx-auto mb-2" />
                <p className="text-xs text-muted">Skipped</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Strengths & Weaknesses */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Strengths */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="card-hover p-8"
          >
            <h3 className="heading-md mb-6 flex items-center gap-2">
              <CheckCircle size={24} className="text-accent" />
              Your Strengths
            </h3>
            <div className="space-y-4">
              {['Mechanics', 'Electrostatics', 'Optics'].map((strength) => (
                <div key={strength} className="p-4 rounded-lg bg-accent/10 border border-accent/20">
                  <p className="font-semibold text-white">{strength}</p>
                  <p className="text-xs text-muted mt-1">Keep building on this!</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Areas to Improve */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="card-hover p-8"
          >
            <h3 className="heading-md mb-6 flex items-center gap-2">
              <AlertCircle size={24} className="text-yellow-400" />
              Areas to Improve
            </h3>
            <div className="space-y-4">
              {['Thermodynamics', 'Waves & Sound'].map((weakness) => (
                <div key={weakness} className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                  <p className="font-semibold text-white">{weakness}</p>
                  <p className="text-xs text-muted mt-1">Practice 10+ more questions</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="card-hover p-8 mb-12"
        >
          <h3 className="heading-md mb-6">💡 Personalized Recommendations</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <p className="font-semibold text-white mb-2">Review Weak Topics</p>
              <p className="text-sm text-muted">Focus on Thermodynamics with video lectures</p>
            </div>
            <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
              <p className="font-semibold text-white mb-2">More Practice</p>
              <p className="text-sm text-muted">Attempt 3 more practice tests this week</p>
            </div>
            <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
              <p className="font-semibold text-white mb-2">Time Management</p>
              <p className="text-sm text-muted">Solve questions faster in timed mode</p>
            </div>
            <div className="p-4 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
              <p className="font-semibold text-white mb-2">Consistency</p>
              <p className="text-sm text-muted">Maintain your 12-day learning streak</p>
            </div>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="/dashboard">
            <button className="btn-secondary w-full sm:w-auto">
              ← Back to Dashboard
            </button>
          </Link>
          <button className="btn-primary">
            Review Answers
          </button>
          <button className="btn-secondary">
            Try Another Test
          </button>
        </motion.div>
      </div>
    </main>
  )
}

'use client'

import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Flame, BookOpen, Target, TrendingUp } from 'lucide-react'
import { GlassmorphismCard, FloatingElement, GlowEffect } from '../components/AdvancedEffects'
import { AnimatedProgress, AnimatedCounter } from '../components/AnimatedElements'

const progressData = [
  { day: 'Mon', score: 65 },
  { day: 'Tue', score: 72 },
  { day: 'Wed', score: 68 },
  { day: 'Thu', score: 78 },
  { day: 'Fri', score: 85 },
  { day: 'Sat', score: 92 },
  { day: 'Sun', score: 88 },
]

function StatCard({ icon, title, value, subtitle, color = 'primary' }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="relative group"
    >
      <div className="absolute inset-0 rounded-card bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 blur transition-all duration-300" />
      <GlassmorphismCard className="p-8 relative z-10 hover-lift">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-muted text-sm mb-2">{title}</p>
            <h3 className={`heading-md ${color === 'accent' ? 'text-accent' : 'gradient-text'}`}>
              {typeof value === 'number' ? (
                <AnimatedCounter end={value} duration={1} suffix={value > 100 ? '%' : ''} />
              ) : (
                value
              )}
            </h3>
            {subtitle && <p className="text-muted text-xs mt-2">{subtitle}</p>}
          </div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className={`p-3 rounded-lg ${color === 'accent' ? 'bg-accent/20 text-accent' : 'bg-primary/20 text-primary'}`}
          >
            {icon}
          </motion.div>
        </div>
      </GlassmorphismCard>
    </motion.div>
  )
}

function RecentContent({ title, type, progress }: any) {
  return (
    <motion.div
      whileHover={{ x: 5, scale: 1.02 }}
      className="p-4 rounded-lg glassmorphic hover:glassmorphic-lg transition cursor-pointer group"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/20 text-primary group-hover:text-accent transition">
            <BookOpen size={20} />
          </div>
          <div>
            <h4 className="font-semibold text-white group-hover:text-primary transition">{title}</h4>
            <p className="text-muted text-xs">{type}</p>
          </div>
        </div>
        <p className="text-accent font-semibold"><AnimatedCounter end={progress} duration={1} suffix="%" /></p>
      </div>
      <AnimatedProgress percentage={progress} duration={1.5} />
    </motion.div>
  )
}

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-slate-900 relative overflow-hidden">
      {/* Decorative glow effects */}
      <GlowEffect color="#6366F1" size={400} intensity={0.15} className="fixed top-20 left-20" />
      <GlowEffect color="#22C55E" size={300} intensity={0.1} className="fixed bottom-40 right-20" />
      
      {/* Sidebar Navigation */}
      <div className="fixed left-0 top-0 h-screen w-64 bg-surface/40 backdrop-blur-md border-r border-white/10 p-6 hidden lg:block z-40">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h1 className="text-2xl font-bold gradient-text mb-8">ExamPro</h1>

          <nav className="space-y-4">
            {[
              { label: 'Dashboard', icon: '📊' },
              { label: 'Study Materials', icon: '📚' },
              { label: 'Practice Tests', icon: '✏️' },
              { label: 'Performance', icon: '📈' },
              { label: 'Settings', icon: '⚙️' },
            ].map((item, i) => (
              <motion.button
                key={item.label}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full text-left px-4 py-3 rounded-lg transition duration-300 ${
                  i === 0
                    ? 'bg-gradient-to-r from-primary/30 to-primary/10 text-primary neon-glow'
                    : 'text-muted hover:bg-white/5 hover:text-white'
                }`}
              >
                <span className="mr-3">{item.icon}</span>
                {item.label}
              </motion.button>
            ))}
          </nav>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="lg:ml-64 p-4 sm:p-8 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-6xl"
        >
          {/* Header */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="heading-lg mb-2">Welcome back, Aryan 👋</h1>
            <p className="text-muted">Keep up the momentum with JEE Advanced</p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <FloatingElement delay={0} intensity={15}>
              <StatCard
                icon={<Flame size={24} />}
                title="Current Streak"
                value="12"
                subtitle="Days 🔥"
                color="accent"
              />
            </FloatingElement>
            <FloatingElement delay={100} intensity={15}>
              <StatCard
                icon={<Target size={24} />}
                title="Daily Goal"
                value="80"
                subtitle="Almost there!"
              />
            </FloatingElement>
            <FloatingElement delay={200} intensity={15}>
              <StatCard
                icon={<TrendingUp size={24} />}
                title="This Week"
                value="15"
                subtitle="Great improvement!"
              />
            </FloatingElement>
            <FloatingElement delay={300} intensity={15}>
              <StatCard
                icon={<BookOpen size={24} />}
                title="Topics Covered"
                value="12"
                subtitle="of 45 completed"
              />
            </FloatingElement>
          </div>

          {/* Charts Section */}
          <div className="grid lg:grid-cols-3 gap-8 mb-8">
            {/* Progress Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="lg:col-span-2"
            >
              <GlassmorphismCard className="p-8 hover-lift">
                <h3 className="heading-md mb-6 gradient-text">📈 Weekly Progress</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={progressData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(99, 102, 241, 0.1)" />
                    <XAxis dataKey="day" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(15, 23, 42, 0.8)',
                        border: '2px solid #6366f1',
                        borderRadius: '8px',
                        boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)',
                      }}
                      cursor={{ stroke: '#6366F1', strokeWidth: 2 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="#6366F1"
                      strokeWidth={3}
                      dot={{ fill: '#6366F1', r: 6 }}
                      activeDot={{ r: 8, fill: '#22C55E' }}
                      isAnimationActive={true}
                      animationDuration={1000}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </GlassmorphismCard>
            </motion.div>

            {/* Distribution */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <GlassmorphismCard className="p-8 hover-lift h-full">
                <h3 className="heading-md mb-6 gradient-text">📊 Topics</h3>
                <div className="space-y-4">
                  {[
                    { name: 'Physics', percent: 85 },
                    { name: 'Chemistry', percent: 72 },
                    { name: 'Math', percent: 65 },
                  ].map((topic) => (
                    <div key={topic.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-semibold group hover:text-primary transition">{topic.name}</span>
                        <span className="text-sm text-accent font-bold"><AnimatedCounter end={topic.percent} duration={1} suffix="%" /></span>
                      </div>
                      <AnimatedProgress percentage={topic.percent} duration={1.5} />
                    </div>
                  ))}
                </div>
              </GlassmorphismCard>
            </motion.div>
          </div>

          {/* Weak Topics & Recent Activity */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Weak Topics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <GlassmorphismCard className="p-8 hover-lift">
                <h3 className="heading-md mb-6">📉 Weak Topics</h3>
                <div className="space-y-4">
                  {['Thermodynamics', 'Quantum Mechanics', 'Organic Chemistry'].map((topic, idx) => (
                    <motion.div
                      key={topic}
                      whileHover={{ x: 5, scale: 1.02 }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="p-4 rounded-lg bg-gradient-to-r from-red-500/15 to-red-500/5 border border-red-500/30 hover:border-red-500/60 hover:bg-red-500/20 transition cursor-pointer group"
                    >
                      <p className="font-semibold text-white group-hover:text-red-200 transition mb-1">{topic}</p>
                      <p className="text-sm text-muted group-hover:text-red-100/70 transition">Practice more questions →</p>
                    </motion.div>
                  ))}
                </div>
              </GlassmorphismCard>
            </motion.div>

            {/* Recent Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <GlassmorphismCard className="p-8 hover-lift">
                <h3 className="heading-md mb-6">📚 Recently Accessed</h3>
                <div className="space-y-4">
                  <RecentContent title="Circuit Analysis" type="Study Material" progress={65} />
                  <RecentContent title="Mechanics Drill" type="Practice Test" progress={45} />
                  <RecentContent title="Organic Synthesis" type="Video Module" progress={80} />
                </div>
              </GlassmorphismCard>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </main>
  )
}

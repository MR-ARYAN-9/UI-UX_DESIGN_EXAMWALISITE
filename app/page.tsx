'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, ArrowRight, Star, Download, Send } from 'lucide-react'
import { PremiumNavbar } from './components/PremiumNavbar'
import { PremiumFooter } from './components/PremiumFooter'
import { FAQSection } from './components/FAQSection'
import { CustomCursor } from './components/CustomCursor'
import { AnimatedCounter } from './components/AnimatedCounter'
import { Card3D, FloatingElement3D, Parallax3D, Background3D } from './components/3D'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState('All')

  // Hero Section Data
  const examTags = ['NEET', 'JEE', 'CUET', 'CBSE']

  // Study Materials
  const studyMaterials = [
    { title: 'Study Notes', items: '500+', icon: '📝', desc: 'Comprehensive & organized' },
    { title: 'Mock Tests', items: '100+', icon: '✏️', desc: 'Full-length practice' },
    { title: 'Question Papers', items: '1000+', icon: '📄', desc: 'Previous years' },
    { title: 'Study Guides', items: '50+', icon: '📚', desc: 'Expert prepared' },
  ]

  // Resource Grid - All Resources
  const allResources = [
    { name: 'CBSE Notes', category: 'CBSE', downloads: '2.5K', rating: 4.8 },
    { name: 'CBSE Sample Papers', category: 'CBSE', downloads: '1.8K', rating: 4.7 },
    { name: 'Question Banks', category: 'All', downloads: '3.2K', rating: 4.9 },
    { name: 'NEET Mock Tests', category: 'NEET', downloads: '5.1K', rating: 4.8 },
    { name: 'NCERT Books', category: 'All', downloads: '4.3K', rating: 4.9 },
    { name: 'JEE Formulae', category: 'JEE', downloads: '2.9K', rating: 4.6 },
    { name: 'CUET Materials', category: 'CUET', downloads: '1.5K', rating: 4.7 },
    { name: 'Physics Notes', category: 'All', downloads: '3.7K', rating: 4.8 },
    { name: 'Chemistry Guides', category: 'All', downloads: '2.1K', rating: 4.9 },
    { name: 'Biology Flashcards', category: 'NEET', downloads: '4.2K', rating: 4.9 },
    { name: 'Maths Problem Sets', category: 'JEE', downloads: '3.8K', rating: 4.7 },
    { name: 'English Grammar', category: 'CBSE', downloads: '1.9K', rating: 4.6 },
  ]

  const filteredResources = activeFilter === 'All' 
    ? allResources 
    : allResources.filter(r => r.category === activeFilter || r.category === 'All')

  // Preparation Paths
  const preparationPaths = [
    { title: 'NEET Preparation', duration: '12 months', topics: 'Physics, Chemistry, Biology' },
    { title: 'JEE Preparation', duration: '18 months', topics: 'Physics, Chemistry, Maths' },
    { title: 'CUET Preparation', duration: '6 months', topics: 'All subjects covered' },
    { title: 'Class 12 Boards', duration: '10 months', topics: 'CBSE Curriculum' },
  ]

  // Articles
  const articles = [
    { title: 'NEET 2026 Preparation Strategy', date: 'Mar 15, 2026', category: 'Update', image: '📚' },
    { title: 'JEE Advanced Tips & Tricks', date: 'Mar 10, 2026', category: 'Article', image: '🎯' },
    { title: 'Mock Test Score Analysis', date: 'Mar 5, 2026', category: 'Article', image: '📊' },
    { title: 'Exam Schedule 2026 Released', date: 'Feb 28, 2026', category: 'Update', image: '📅' },
  ]

  return (
    <main className="min-h-screen bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-500 text-slate-900 dark:text-white overflow-hidden">
      <CustomCursor />
      <Background3D />
      <PremiumNavbar />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute -bottom-40 -left-40 w-80 h-80 bg-green-500/20 rounded-full blur-3xl"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl mx-auto text-center"
        >
          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight preserve-3d">
            <FloatingElement3D floatDistance={30} duration={8}>
              <span className="bg-gradient-to-r from-indigo-400 to-green-400 bg-clip-text text-transparent inline-block">
                Find The Best Study Material
              </span>
            </FloatingElement3D>
            <br />
            <FloatingElement3D floatDistance={25} duration={8} className="inline-block">
              <span className="text-white">For Every Exam</span>
            </FloatingElement3D>
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Study materials, notes, books, mock tests — everything you need for NEET, JEE, CUET, and Board exams
          </p>

          {/* Animated Search Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative mb-8 max-w-2xl mx-auto"
          >
            <div className="relative">
              <input
                type="text"
                placeholder="Search notes, books, mock tests..."
                className="w-full px-6 py-4 bg-slate-800/80 backdrop-blur border border-white/10 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 transition"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 hover:bg-white/10 rounded-lg transition">
                <Search size={20} className="text-indigo-400" />
              </button>
            </div>
          </motion.div>

          {/* Exam Tags */}
          <motion.div
            className="flex gap-3 justify-center flex-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {examTags.map((tag, idx) => (
              <motion.button
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/30 rounded-lg hover:border-indigo-400/50 hover:bg-indigo-500/20 transition"
              >
                {tag}
              </motion.button>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* STUDY MATERIALS SECTION */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-12 text-center"
          >
            Study Materials
          </motion.h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {studyMaterials.map((material, idx) => (
              <Card3D key={material.title} delay={idx * 0.1}>
                <div className="bg-gradient-to-br from-slate-700 to-slate-800 border border-white/10 p-8 rounded-xl hover:border-indigo-400/50 transition group cursor-pointer">
                  <motion.div 
                    className="text-4xl mb-4 group-hover:scale-110 transition"
                    animate={{ rotateZ: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    {material.icon}
                  </motion.div>
                  <h3 className="text-xl font-bold mb-2">{material.title}</h3>
                  <p className="text-3xl font-bold text-green-400 mb-1">{material.items}</p>
                  <p className="text-slate-400 text-sm">{material.desc}</p>
                </div>
              </Card3D>
            ))}
          </motion.div>
        </div>
      </section>

      {/* RESOURCE GRID WITH FILTERING */}
      <section className="py-20 px-6 bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-8 text-center"
          >
            All Resources
          </motion.h2>

          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex gap-3 justify-center mb-12 flex-wrap"
          >
            {['All', 'CBSE', 'NEET', 'JEE', 'CUET'].map((filter) => (
              <motion.button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2 rounded-lg font-semibold transition ${
                  activeFilter === filter
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 shadow-lg shadow-indigo-500/50'
                    : 'bg-slate-700/50 hover:bg-slate-700/70 border border-white/10'
                }`}
              >
                {filter}
              </motion.button>
            ))}
          </motion.div>

          {/* Resource Cards Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {filteredResources.map((resource) => (
              <motion.div
                key={resource.name}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="bg-slate-700/30 border border-white/10 p-6 rounded-lg hover:border-indigo-400/50 transition group cursor-pointer"
              >
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold line-clamp-2">{resource.name}</h4>
                  <Download size={18} className="text-slate-400 group-hover:text-indigo-400 transition flex-shrink-0" />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">{resource.downloads} downloads</span>
                  <div className="flex items-center gap-1">
                    <Star size={14} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-slate-400">{resource.rating}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PREPARATION PATHS */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-12 text-center"
          >
            Preparation Paths
          </motion.h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {preparationPaths.map((path, idx) => (
              <Card3D key={path.title} delay={idx * 0.15}>
                <div className="bg-gradient-to-r from-slate-700 to-slate-800 border border-white/10 p-8 rounded-xl hover:border-green-400/50 transition group cursor-pointer h-full">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-bold">{path.title}</h3>
                    <motion.span 
                      className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-sm"
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      {path.duration}
                    </motion.span>
                  </div>
                  <p className="text-slate-300 mb-6">{path.topics}</p>
                  <motion.button
                    whileHover={{ x: 4, rotateY: 10 }}
                    className="flex items-center gap-2 text-green-400 hover:text-green-300 transition font-semibold"
                  >
                    Start Path <ArrowRight size={18} />
                  </motion.button>
                </div>
              </Card3D>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ARTICLES & UPDATES */}
      <section className="py-20 px-6 bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-12 text-center"
          >
            Latest Articles & Updates
          </motion.h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {articles.map((article, idx) => (
              <Parallax3D key={article.title} offset={50} depth={30}>
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                  className="bg-slate-700/30 border border-white/10 p-6 rounded-lg hover:border-indigo-400/50 transition cursor-pointer group perspective"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="flex items-start gap-4 mb-3">
                    <motion.div 
                      className="text-3xl"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity, delay: idx * 0.1 }}
                    >
                      {article.image}
                    </motion.div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs uppercase tracking-wider text-green-400 font-semibold">{article.category}</span>
                        <span className="text-xs text-slate-500">{article.date}</span>
                      </div>
                      <h4 className="font-bold group-hover:text-indigo-400 transition line-clamp-2">{article.title}</h4>
                    </div>
                  </div>
                </motion.div>
              </Parallax3D>
            ))}
          </motion.div>
        </div>
      </section>

      {/* STATS SECTION WITH ANIMATED COUNTERS */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-indigo-600/20 to-indigo-600/5 border border-indigo-400/30 p-12 rounded-xl"
            >
              <p className="text-slate-300 mb-2">Total Students</p>
              <h3 className="text-5xl font-bold">
                <AnimatedCounter end={50000} suffix="+" />
              </h3>
              <p className="text-slate-400 mt-2">Active learners preparing for their exams</p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-green-600/20 to-green-600/5 border border-green-400/30 p-12 rounded-xl"
            >
              <p className="text-slate-300 mb-2">Success Rate</p>
              <h3 className="text-5xl font-bold">
                <AnimatedCounter end={98} suffix="%" />
              </h3>
              <p className="text-slate-400 mt-2">Students achieving their exam goals</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* PROMOTION SECTION */}
      <section className="py-20 px-6 bg-slate-800/50">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-r from-indigo-600 to-green-600 rounded-2xl p-12 text-center"
          >
            <h2 className="text-4xl font-bold mb-4">Promote Your Brand</h2>
            <p className="text-xl text-white/90 mb-8">
              Reach 50,000+ students preparing for competitive exams
            </p>
            <div className="space-y-4 max-w-md mx-auto">
              <input
                type="text"
                placeholder="Platform Name"
                className="w-full px-4 py-3 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <input
                type="text"
                placeholder="Website URL"
                className="w-full px-4 py-3 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <textarea
                placeholder="Message"
                rows={3}
                className="w-full px-4 py-3 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-slate-900 text-white font-bold py-3 rounded-lg hover:bg-slate-800 transition flex items-center justify-center gap-2"
              >
                Send Message <Send size={18} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <FAQSection />

      {/* FOOTER */}
      <PremiumFooter />
    </main>
  )
}

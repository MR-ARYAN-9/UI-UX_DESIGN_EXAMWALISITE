'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Search, ArrowRight, Clock, X, Zap, BookOpen } from 'lucide-react'

const mockSuggestions = [
  { title: 'NEET Notes', category: 'Study Materials', icon: BookOpen, downloads: '5.2K' },
  { title: 'JEE Mock Tests', category: 'Exams', icon: Zap, downloads: '4.8K' },
  { title: 'CBSE Sample Papers', category: 'Study Materials', icon: BookOpen, downloads: '3.1K' },
  { title: 'NCERT Books', category: 'Resources', icon: BookOpen, downloads: '6.3K' },
  { title: 'Physics Formulas', category: 'Study Materials', icon: BookOpen, downloads: '3.7K' },
  { title: 'Chemistry Equations', category: 'Study Materials', icon: BookOpen, downloads: '2.1K' },
  { title: 'Biology Flashcards', category: 'Resources', icon: BookOpen, downloads: '4.2K' },
  { title: 'Maths Problem Set', category: 'Study Materials', icon: BookOpen, downloads: '3.8K' },
]

const categories = [
  { name: 'Exams', items: ['NEET', 'JEE', 'CUET', 'CBSE'] },
  { name: 'Study Materials', items: ['Notes', 'Mock Tests', 'Question Papers', 'Guides'] },
  { name: 'Articles', items: ['Updates', 'Tips', 'Strategies', 'Success Stories'] },
]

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

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [filteredResults, setFilteredResults] = useState<typeof mockSuggestions>([])
  const [hasSearched, setHasSearched] = useState(false)

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches')
    if (saved) {
      setRecentSearches(JSON.parse(saved))
    }
  }, [])

  // Filter results based on query
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredResults([])
      setHasSearched(false)
    } else {
      const results = mockSuggestions.filter((item) =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
      setFilteredResults(results)
      setHasSearched(true)
    }
  }, [searchQuery])

  const handleSearch = (query: string) => {
    if (query.trim() === '') return

    // Add to recent searches
    const updated = [query, ...recentSearches.filter((s) => s !== query)].slice(0, 5)
    setRecentSearches(updated)
    localStorage.setItem('recentSearches', JSON.stringify(updated))
    setHasSearched(true)
  }

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion)
    handleSearch(suggestion)
  }

  const clearRecentSearches = () => {
    setRecentSearches([])
    localStorage.removeItem('recentSearches')
  }

  const clearSearch = () => {
    setSearchQuery('')
    setFilteredResults([])
    setHasSearched(false)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 dark:bg-gradient-to-br dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 text-white pt-32 pb-20 px-6">
      {/* Back Navigation */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto mb-8"
      >
        <Link href="/" className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition">
          <ArrowRight size={18} className="rotate-180" />
          Back to Home
        </Link>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4">
            Search <span className="bg-gradient-to-r from-indigo-400 to-green-400 bg-clip-text text-transparent">Resources</span>
          </h1>
          <p className="text-slate-400 text-lg">Find notes, mock tests, and study materials across all exams</p>
        </motion.div>

        {/* Search Input */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="relative mb-12"
        >
          <div className="relative bg-slate-800/80 dark:bg-slate-800/80 backdrop-blur-xl border border-white/10 dark:border-white/10 rounded-2xl p-4 shadow-2xl dark:shadow-2xl">
            <div className="flex items-center gap-3">
              <Search size={24} className="text-indigo-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSearch(searchQuery)
                  }
                }}
                placeholder="Search notes, mock tests, exams..."
                className="flex-1 bg-transparent text-white placeholder-slate-400 focus:outline-none text-lg"
                autoFocus
              />
              {searchQuery && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={clearSearch}
                  className="p-2 hover:bg-white/10 rounded-lg transition"
                >
                  <X size={20} className="text-slate-400" />
                </motion.button>
              )}
            </div>
          </div>

          {/* Glow effect */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500/20 to-green-500/20 blur-xl pointer-events-none -z-10" />
        </motion.div>

        {/* Results Section */}
        {hasSearched && filteredResults.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <h2 className="text-2xl font-bold mb-6">
              Found {filteredResults.length} result{filteredResults.length !== 1 ? 's' : ''}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredResults.map((result, idx) => {
                const Icon = result.icon
                return (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    whileHover={{ y: -4 }}
                    className="bg-slate-800/50 dark:bg-slate-800/50 border border-white/10 dark:border-white/10 p-6 rounded-lg hover:border-indigo-400/50 dark:hover:border-indigo-400/50 transition cursor-pointer group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3 flex-1">
                        <Icon size={20} className="text-indigo-400 mt-1 flex-shrink-0" />
                        <div>
                          <h3 className="font-semibold text-white group-hover:text-indigo-400 transition">{result.title}</h3>
                          <p className="text-xs text-slate-500">{result.category}</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">{result.downloads} downloads</span>
                      <ArrowRight size={16} className="text-slate-500 group-hover:text-indigo-400 transition" />
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        ) : hasSearched ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <Search size={48} className="text-slate-600 dark:text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 text-lg">No results found for &ldquo;{searchQuery}&rdquo;</p>
            <p className="text-slate-500 text-sm mt-2">Try a different search term</p>
          </motion.div>
        ) : (
          <>
            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-12"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <Clock size={24} className="text-indigo-400" />
                    Recent Searches
                  </h2>
                  <button
                    onClick={clearRecentSearches}
                    className="text-sm text-slate-500 hover:text-slate-300 transition"
                  >
                    Clear all
                  </button>
                </div>
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="space-y-3"
                >
                  {recentSearches.map((search, idx) => (
                    <motion.button
                      key={idx}
                      variants={itemVariants}
                      onClick={() => handleSuggestionClick(search)}
                      className="w-full flex items-center gap-3 p-4 bg-slate-800/50 dark:bg-slate-800/50 border border-white/10 dark:border-white/10 hover:border-indigo-400/50 dark:hover:border-indigo-400/50 rounded-lg transition group text-left"
                    >
                      <Clock size={18} className="text-slate-500 group-hover:text-indigo-400 transition" />
                      <p className="flex-1 text-white">{search}</p>
                      <ArrowRight size={16} className="text-slate-500 group-hover:text-indigo-400 transition" />
                    </motion.button>
                  ))}
                </motion.div>
              </motion.div>
            )}

            {/* Categories */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: recentSearches.length > 0 ? 0.4 : 0.3 }}
            >
              <h2 className="text-2xl font-bold mb-6">Browse Categories</h2>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-8"
              >
                {categories.map((category) => (
                  <motion.div key={category.name} variants={itemVariants}>
                    <h3 className="text-lg font-semibold text-white mb-4">{category.name}</h3>
                    <div className="flex flex-wrap gap-3">
                      {category.items.map((item) => (
                        <motion.button
                          key={item}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleSuggestionClick(item)}
                          className="px-4 py-2 bg-indigo-500/20 dark:bg-indigo-500/20 border border-indigo-400/30 dark:border-indigo-400/30 text-indigo-300 dark:text-indigo-300 rounded-lg hover:bg-indigo-500/30 dark:hover:bg-indigo-500/30 hover:border-indigo-400/50 dark:hover:border-indigo-400/50 transition"
                        >
                          {item}
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </>
        )}
      </div>
    </main>
  )
}

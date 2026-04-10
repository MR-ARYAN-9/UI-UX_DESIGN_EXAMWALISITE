'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, Clock, Zap, BookOpen } from 'lucide-react'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

const mockSuggestions = [
  { title: 'NEET Notes', category: 'Study Materials', icon: BookOpen },
  { title: 'JEE Mock Tests', category: 'Exams', icon: Zap },
  { title: 'CBSE Sample Papers', category: 'Study Materials', icon: BookOpen },
  { title: 'NCERT Books', category: 'Resources', icon: BookOpen },
  { title: 'Physics Formulas', category: 'Study Materials', icon: BookOpen },
  { title: 'Chemistry Equations', category: 'Study Materials', icon: BookOpen },
  { title: 'Biology Flashcards', category: 'Resources', icon: BookOpen },
  { title: 'Maths Problem Set', category: 'Study Materials', icon: BookOpen },
]

const categories = [
  { name: 'Exams', items: ['NEET', 'JEE', 'CUET', 'CBSE'] },
  { name: 'Study Materials', items: ['Notes', 'Mock Tests', 'Question Papers', 'Guides'] },
  { name: 'Articles', items: ['Updates', 'Tips', 'Strategies', 'Success Stories'] },
]

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [filteredSuggestions, setFilteredSuggestions] = useState(mockSuggestions)

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches')
    if (saved) {
      setRecentSearches(JSON.parse(saved))
    }
  }, [])

  // Handle ESC key and body scroll lock
  useEffect(() => {
    if (!isOpen) return

    // Prevent body scroll when modal is open
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = `${scrollbarWidth}px`

    // Handle ESC key
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
    }
  }, [isOpen, onClose])

  // Filter suggestions based on search query
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredSuggestions(mockSuggestions)
    } else {
      setFilteredSuggestions(
        mockSuggestions.filter((item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    }
  }, [searchQuery])

  const handleSearch = (query: string) => {
    if (query.trim() === '') return

    // Add to recent searches
    const updated = [query, ...recentSearches.filter((s) => s !== query)].slice(0, 5)
    setRecentSearches(updated)
    localStorage.setItem('recentSearches', JSON.stringify(updated))

    // Here you would typically navigate or perform search
    console.log('Search:', query)
    onClose()
  }

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion)
    handleSearch(suggestion)
  }

  const clearRecentSearches = () => {
    setRecentSearches([])
    localStorage.removeItem('recentSearches')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl"
          >
            {/* Search Input */}
            <div className="relative mb-2">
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
                    autoFocus
                    className="flex-1 bg-transparent text-white placeholder-slate-400 focus:outline-none text-lg"
                  />
                  {searchQuery && (
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      onClick={() => setSearchQuery('')}
                      className="p-2 hover:bg-white/10 rounded-lg transition"
                    >
                      <X size={20} className="text-slate-400" />
                    </motion.button>
                  )}
                </div>
              </div>

              {/* Glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500/20 to-green-500/20 blur-xl pointer-events-none -z-10" />
            </div>

            {/* Results Section */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-slate-900/80 dark:bg-slate-900/80 backdrop-blur-xl border border-white/10 dark:border-white/10 rounded-2xl max-h-[60vh] overflow-y-auto shadow-2xl dark:shadow-2xl"
            >
              {/* Suggestions */}
              {filteredSuggestions.length > 0 && (
                <div className="p-6">
                  <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                    Suggestions
                  </h3>
                  <motion.div
                    variants={{
                      hidden: { opacity: 0 },
                      show: {
                        opacity: 1,
                        transition: {
                          staggerChildren: 0.05,
                        },
                      },
                    }}
                    initial="hidden"
                    animate="show"
                    className="space-y-2"
                  >
                    {filteredSuggestions.map((suggestion, idx) => {
                      const Icon = suggestion.icon
                      return (
                        <motion.button
                          key={idx}
                          variants={{
                            hidden: { opacity: 0, x: -10 },
                            show: { opacity: 1, x: 0 },
                          }}
                          onClick={() => handleSuggestionClick(suggestion.title)}
                          className="w-full flex items-center gap-3 p-3 hover:bg-slate-800/50 dark:hover:bg-slate-800/50 rounded-lg transition group"
                        >
                          <Icon size={18} className="text-indigo-400 group-hover:text-green-400 transition" />
                          <div className="flex-1 text-left">
                            <p className="text-white font-medium">{suggestion.title}</p>
                            <p className="text-xs text-slate-500">{suggestion.category}</p>
                          </div>
                          <ArrowIcon className="opacity-0 group-hover:opacity-100 transition" />
                        </motion.button>
                      )
                    })}
                  </motion.div>
                </div>
              )}

              {/* Recent Searches */}
              {recentSearches.length > 0 && filteredSuggestions.length === 0 && (
                <div className="border-t border-white/10">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                        <Clock size={14} />
                        Recent Searches
                      </h3>
                      <button
                        onClick={clearRecentSearches}
                        className="text-xs text-slate-500 hover:text-slate-300 transition"
                      >
                        Clear
                      </button>
                    </div>
                    <motion.div
                      variants={{
                        hidden: { opacity: 0 },
                        show: {
                          opacity: 1,
                          transition: {
                            staggerChildren: 0.05,
                          },
                        },
                      }}
                      initial="hidden"
                      animate="show"
                      className="space-y-2"
                    >
                      {recentSearches.map((search, idx) => (
                        <motion.button
                          key={idx}
                          variants={{
                            hidden: { opacity: 0, x: -10 },
                            show: { opacity: 1, x: 0 },
                          }}
                          onClick={() => handleSuggestionClick(search)}
                          className="w-full flex items-center gap-3 p-3 hover:bg-slate-800/50 dark:hover:bg-slate-800/50 rounded-lg transition group"
                        >
                          <Clock size={18} className="text-slate-500 group-hover:text-indigo-400 transition" />
                          <p className="flex-1 text-left text-white">{search}</p>
                          <ArrowIcon className="opacity-0 group-hover:opacity-100 transition" />
                        </motion.button>
                      ))}
                    </motion.div>
                  </div>
                </div>
              )}

              {/* Categories (shown when no search) */}
              {searchQuery === '' && recentSearches.length === 0 && (
                <div className="p-6 border-t border-white/10">
                  <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                    Categories
                  </h3>
                  <motion.div
                    variants={{
                      hidden: { opacity: 0 },
                      show: {
                        opacity: 1,
                        transition: {
                          staggerChildren: 0.1,
                        },
                      },
                    }}
                    initial="hidden"
                    animate="show"
                    className="space-y-4"
                  >
                    {categories.map((category) => (
                      <motion.div
                        key={category.name}
                        variants={{
                          hidden: { opacity: 0, y: 10 },
                          show: { opacity: 1, y: 0 },
                        }}
                      >
                        <h4 className="text-sm font-semibold text-white mb-2">{category.name}</h4>
                        <div className="flex flex-wrap gap-2">
                          {category.items.map((item) => (
                            <motion.button
                              key={item}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleSuggestionClick(item)}
                              className="px-3 py-1 bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 rounded-lg text-sm hover:bg-indigo-500/30 hover:border-indigo-400/50 transition"
                            >
                              {item}
                            </motion.button>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              )}

              {/* Empty State */}
              {filteredSuggestions.length === 0 && searchQuery !== '' && (
                <div className="p-12 text-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <Search size={48} className="text-slate-600 dark:text-slate-600 mx-auto mb-4" />
                    <p className="text-slate-400">No results found for &ldquo;{searchQuery}&rdquo;</p>
                    <p className="text-slate-500 text-sm mt-2">Try a different search term</p>
                  </motion.div>
                </div>
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      className={`w-4 h-4 ${className}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  )
}

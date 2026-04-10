'use client'

import Link from 'next/link'
import { useTheme } from '@/app/context/ThemeContext'
import { useEffect, useState } from 'react'

export default function ThemeTestPage() {
  const { theme, toggleTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-black dark:text-white transition-colors duration-500 p-8">
      <div className="max-w-2xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold">Theme System Test</h1>

        {/* Current Theme Status */}
        <div className="bg-gray-100 dark:bg-slate-800 p-6 rounded-lg space-y-4">
          <h2 className="text-2xl font-semibold">Current Status</h2>
          <div className="space-y-2 font-mono text-sm">
            <p>
              Current Theme: <span className="font-bold text-blue-600 dark:text-blue-400">{theme}</span>
            </p>
            <p>
              HTML has &apos;dark&apos; class: <span className="font-bold text-green-600 dark:text-green-400">
                {typeof window !== 'undefined' && document.documentElement.classList.contains('dark') ? 'YES ✓' : 'NO ✗'}
              </span>
            </p>
            <p>
              localStorage &apos;theme&apos; value: <span className="font-bold text-blue-600 dark:text-blue-400">
                {typeof window !== 'undefined' ? (localStorage.getItem('theme') || 'not set') : 'N/A'}
              </span>
            </p>
          </div>
        </div>

        {/* Toggle Button */}
        <div className="bg-gray-100 dark:bg-slate-800 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">Toggle Theme</h2>
          <button
            onClick={toggleTheme}
            className="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors duration-300"
          >
            Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode
          </button>
        </div>

        {/* Color Test */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Color Palette Test</h2>
          
          <div className="grid grid-cols-2 gap-4">
            {/* Dark Mode Colors */}
            <div className="space-y-2">
              <h3 className="font-semibold">Expected Dark Mode</h3>
              <div className="bg-blue-900 p-4 rounded text-white">
                BG: #020617
              </div>
              <div className="bg-yellow-300 p-4 rounded">
                Text: #f1f5f9
              </div>
              <div className="bg-indigo-600 p-4 rounded text-white">
                Accent: #6366F1
              </div>
            </div>

            {/* Light Mode Colors */}
            <div className="space-y-2">
              <h3 className="font-semibold">Expected Light Mode</h3>
              <div className="bg-white border-2 border-gray-300 p-4 rounded">
                BG: #ffffff
              </div>
              <div className="bg-slate-900 p-4 rounded text-white">
                Text: #1e293b
              </div>
              <div className="bg-indigo-600 p-4 rounded text-white">
                Accent: #6366F1
              </div>
            </div>
          </div>
        </div>

        {/* Actual Colors */}
        <div className="bg-gray-100 dark:bg-slate-800 p-6 rounded-lg space-y-4">
          <h2 className="text-2xl font-semibold">Actual Computed Colors</h2>
          <div className="space-y-2 font-mono text-sm">
            <p>
              Background Color: 
              <span className="ml-2 px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded">
                {(() => {
                  if (typeof window === 'undefined') return 'N/A'
                  const bgColor = window.getComputedStyle(document.body).backgroundColor
                  return bgColor
                })()}
              </span>
            </p>
            <p>
              Text Color:
              <span className="ml-2 px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded">
                {(() => {
                  if (typeof window === 'undefined') return 'N/A'
                  const textColor = window.getComputedStyle(document.body).color
                  return textColor
                })()}
              </span>
            </p>
          </div>
        </div>

        {/* Tailwind Dark Mode Test */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Tailwind dark: Classes Test</h2>
          
          <div className="bg-white dark:bg-slate-900 border-2 border-gray-300 dark:border-gray-700 p-4 rounded">
            <p className="text-black dark:text-white">This text should be black in light mode, white in dark mode</p>
          </div>

          <div className="bg-blue-100 dark:bg-blue-900 p-4 rounded">
            <p className="text-blue-900 dark:text-blue-100">This box should be light blue in light mode, dark blue in dark mode</p>
          </div>

          <div className="bg-gray-200 dark:bg-slate-700 p-4 rounded">
            <p className="text-gray-800 dark:text-gray-200">High contrast text</p>
          </div>
        </div>

        {/* CSS Variables Test */}
        <div className="bg-gray-100 dark:bg-slate-800 p-6 rounded-lg space-y-4">
          <h2 className="text-2xl font-semibold">CSS Variables Test</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Check if CSS variables are being applied from globals.css
          </p>
          <div style={{
            backgroundColor: 'var(--color-bg-primary)',
            color: 'var(--color-text-primary)',
            padding: '1rem',
            borderRadius: '0.5rem',
            border: '2px solid var(--color-accent)',
          }}>
            This should use CSS variables: bg-primary, text-primary, and accent border
          </div>
        </div>

        {/* Debugging Info */}
        <div className="bg-yellow-50 dark:bg-slate-950 border-l-4 border-yellow-400 dark:border-yellow-600 p-6 rounded">
          <h2 className="text-xl font-semibold text-yellow-800 dark:text-yellow-300 mb-4">Debug Info</h2>
          <ol className="list-decimal list-inside space-y-2 text-sm text-yellow-900 dark:text-yellow-100">
            <li>Check that clicking &quot;Switch to Light/Dark Mode&quot; updates the theme</li>
            <li>The HTML element should have either &apos;dark&apos; or &apos;light&apos; class</li>
            <li>Colors should change smoothly over 500ms</li>
            <li>Reload the page - your theme preference should persist</li>
            <li>Check browser console for any errors</li>
          </ol>
        </div>

        {/* Go Back */}
        <div>
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-indigo-600 dark:bg-indigo-500 text-white rounded-lg font-semibold hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-colors duration-300"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}

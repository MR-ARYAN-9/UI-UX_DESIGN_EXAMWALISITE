'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'dark' | 'light'

interface ThemeContextType {
  theme: Theme
  toggleTheme: () => void
  setTheme: (theme: Theme) => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

// Helper to get theme from DOM
function getThemeFromDOM(): Theme {
  if (typeof document === 'undefined') return 'dark'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

// Helper to apply theme to DOM
function applyThemeToDOM(theme: Theme) {
  if (typeof document === 'undefined') return
  document.documentElement.classList.remove('dark', 'light')
  document.documentElement.classList.add(theme)
  localStorage.setItem('theme', theme)
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('dark')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Get initial theme from DOM (which was set by the pre-hydration script)
    const initialTheme = getThemeFromDOM()
    setThemeState(initialTheme)
    setMounted(true)
  }, [])

  const toggleTheme = () => {
    try {
      const html = document.documentElement
      
      // Get current state
      const currentHasDark = html.classList.contains('dark')
      const newTheme: Theme = currentHasDark ? 'light' : 'dark'
      
      console.log('🎨 toggleTheme called')
      console.log('  Current has dark:', currentHasDark)
      console.log('  Setting to:', newTheme)
      
      // Remove both classes
      html.classList.remove('dark', 'light')
      
      // Add new class
      html.classList.add(newTheme)
      
      // Save to localStorage
      localStorage.setItem('theme', newTheme)
      
      // Update state
      setThemeState(newTheme)
      
      console.log('  DOM classes after:', html.className)
      console.log('  localStorage theme:', localStorage.getItem('theme'))
      
      // Force a repaint
      html.style.opacity = '1'
      
    } catch (error) {
      console.error('❌ Error toggling theme:', error)
    }
  }

  const setTheme = (newTheme: Theme) => {
    applyThemeToDOM(newTheme)
    setThemeState(newTheme)
  }

  return (
    <ThemeContext.Provider value={{ theme: mounted ? theme : getThemeFromDOM(), toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  
  if (!context) {
    // Return functions that work directly with DOM
    return {
      theme: getThemeFromDOM(),
      toggleTheme: () => {
        const currentTheme = getThemeFromDOM()
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark'
        applyThemeToDOM(newTheme)
      },
      setTheme: (theme: Theme) => {
        applyThemeToDOM(theme)
      },
    }
  }
  
  return context
}

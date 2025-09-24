import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import CustomCursor from './components/CustomCursor'
import SlideNavigation from './components/SlideNavigation'

const slides = [
  { component: Hero, name: 'Hero' },
  { component: About, name: 'About' },
  { component: Experience, name: 'Experience' },
  { component: Skills, name: 'Skills' },
  { component: Projects, name: 'Projects' },
  { component: Contact, name: 'Contact' }
]

const lightGradients = [
  'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 50%, #93c5fd 100%)', // Light blue
  'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 50%, #e5e7eb 100%)', // Light gray
  'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 50%, #6ee7b7 100%)', // Light green
  'linear-gradient(135deg, #fed7aa 0%, #fdba74 50%, #fb923c 100%)', // Light orange
  'linear-gradient(135deg, #e9d5ff 0%, #d8b4fe 50%, #c084fc 100%)', // Light purple
  'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 50%, #cbd5e1 100%)'  // Light slate
]

const darkGradients = [
  'linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #1d4ed8 100%)', // Dark blue
  'linear-gradient(135deg, #374151 0%, #4b5563 50%, #6b7280 100%)', // Dark gray
  'linear-gradient(135deg, #065f46 0%, #047857 50%, #059669 100%)', // Dark green
  'linear-gradient(135deg, #7c2d12 0%, #9a3412 50%, #c2410c 100%)', // Dark orange
  'linear-gradient(135deg, #581c87 0%, #7c3aed 50%, #8b5cf6 100%)', // Dark purple
  'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)'  // Dark slate
]

function App() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isDark, setIsDark] = useState(() => 
    localStorage.theme === 'dark' || 
    (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
  )

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [])

  useEffect(() => {
    const handleThemeChange = () => {
      const newIsDark = document.documentElement.classList.contains('dark')
      setIsDark(newIsDark)
    }

    window.addEventListener('themechange', handleThemeChange)
    return () => window.removeEventListener('themechange', handleThemeChange)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && currentSlide > 0) {
        setCurrentSlide(currentSlide - 1)
      } else if (e.key === 'ArrowRight' && currentSlide < slides.length - 1) {
        setCurrentSlide(currentSlide + 1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentSlide])

  const CurrentComponent = slides[currentSlide].component

  return (
    <motion.div 
      className="min-h-screen cursor-none overflow-hidden relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <CustomCursor />
      
      {/* Background gradient that changes per slide */}
      <motion.div
        className="fixed inset-0 -z-10"
        animate={{
          background: isDark ? darkGradients[currentSlide] : lightGradients[currentSlide]
        }}
        transition={{ duration: 1 }}
      />

      <SlideNavigation 
        currentSlide={currentSlide}
        totalSlides={slides.length}
        onSlideChange={setCurrentSlide}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          className="min-h-screen"
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -300, opacity: 0 }}
          transition={{ 
            type: "spring",
            stiffness: 300,
            damping: 30
          }}
        >
          <CurrentComponent />
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

export default App

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Sun, Moon, Home, User, Briefcase, Code, FolderOpen, Mail } from 'lucide-react'

interface SlideNavigationProps {
  currentSlide: number
  totalSlides: number
  onSlideChange: (slide: number) => void
}

export default function SlideNavigation({ currentSlide, totalSlides, onSlideChange }: SlideNavigationProps) {
  const [isDark, setIsDark] = useState(() => 
    localStorage.theme === 'dark' || 
    (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
  )

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark')
    localStorage.theme = isDark ? 'light' : 'dark'
    setIsDark(!isDark)
    // Force a re-render by updating a key or state if needed
    window.dispatchEvent(new Event('themechange'))
  }

  const slides = [
    { icon: Home, label: 'Home' },
    { icon: User, label: 'About' },
    { icon: Briefcase, label: 'Experience' },
    { icon: Code, label: 'Skills' },
    { icon: FolderOpen, label: 'Projects' },
    { icon: Mail, label: 'Contact' }
  ]

  return (
    <>
      {/* Side Navigation */}
      <motion.div 
        className="fixed left-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center space-y-4"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <motion.div 
          className="bg-white/10 dark:bg-gray-800/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 dark:border-gray-700/20"
          whileHover={{ scale: 1.05 }}
        >
          {slides.map((slide, index) => (
            <motion.button
              key={index}
              onClick={() => onSlideChange(index)}
              className={`block p-3 rounded-xl mb-2 last:mb-0 transition-all duration-300 ${
                currentSlide === index 
                  ? 'bg-blue-500 text-white shadow-lg' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-white/20 dark:hover:bg-gray-700/20'
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title={slide.label}
            >
              <slide.icon size={20} />
            </motion.button>
          ))}
        </motion.div>

        <motion.button
          onClick={toggleTheme}
          className="p-3 rounded-xl bg-white/10 dark:bg-gray-800/10 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 text-gray-600 dark:text-gray-400 hover:bg-white/20 dark:hover:bg-gray-700/20 transition-all duration-300"
          whileHover={{ scale: 1.1, rotate: 180 }}
          whileTap={{ scale: 0.9 }}
        >
          <AnimatePresence mode="wait">
            {isDark ? (
              <motion.div
                key="sun"
                initial={{ rotate: -180, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 180, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Sun size={20} />
              </motion.div>
            ) : (
              <motion.div
                key="moon"
                initial={{ rotate: -180, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 180, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Moon size={20} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </motion.div>

      {/* Bottom Navigation Controls */}
      <motion.div 
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center space-x-4"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
      >
        <motion.button
          onClick={() => onSlideChange(Math.max(0, currentSlide - 1))}
          disabled={currentSlide === 0}
          className="p-3 rounded-full bg-white/10 dark:bg-gray-800/10 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 text-gray-600 dark:text-gray-400 hover:bg-white/20 dark:hover:bg-gray-700/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronLeft size={20} />
        </motion.button>

        <div className="flex space-x-2">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <motion.button
              key={index}
              onClick={() => onSlideChange(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentSlide === index 
                  ? 'bg-blue-500 w-8' 
                  : 'bg-white/30 dark:bg-gray-600/30 hover:bg-white/50 dark:hover:bg-gray-600/50'
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.8 }}
            />
          ))}
        </div>

        <motion.button
          onClick={() => onSlideChange(Math.min(totalSlides - 1, currentSlide + 1))}
          disabled={currentSlide === totalSlides - 1}
          className="p-3 rounded-full bg-white/10 dark:bg-gray-800/10 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 text-gray-600 dark:text-gray-400 hover:bg-white/20 dark:hover:bg-gray-700/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronRight size={20} />
        </motion.button>
      </motion.div>

      {/* Slide Counter */}
      <motion.div 
        className="fixed top-6 right-6 z-50 bg-white/10 dark:bg-gray-800/10 backdrop-blur-xl rounded-xl px-4 py-2 border border-white/20 dark:border-gray-700/20"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
          {String(currentSlide + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
        </span>
      </motion.div>
    </>
  )
}

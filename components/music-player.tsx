'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'

interface MusicPlayerProps {
  autoPlay?: boolean
}

export function MusicPlayer({ autoPlay = false }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [showHint, setShowHint] = useState(true)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    if (autoPlay && audioRef.current) {
      audioRef.current.play().catch(() => {
        // Autoplay blocked by browser
      })
    }
  }, [autoPlay])

  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 5000)
    return () => clearTimeout(timer)
  }, [])


  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
      setShowHint(false)
    }
  }

  
  return (
    <>
      {/* ✅ audio tag belongs here inside return() */}
      <audio ref={audioRef} loop>
        <source src="/starostin-happy-birthday-357371.mp3" type="audio/mpeg" />
      </audio>

      <motion.div
        className="fixed top-4 right-4 z-50 flex items-center gap-2"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
      >
        <AnimatePresence>
          {showHint && (
            <motion.div
              className="bg-card text-foreground text-sm px-3 py-2 rounded-lg shadow-lg border border-primary/20"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <span className="flex items-center gap-1">
                <span className="animate-pulse">Click to play soft music</span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          onClick={toggleMusic}
          className="bg-card text-primary w-12 h-12 rounded-full shadow-lg border border-primary/20 flex items-center justify-center"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          animate={isPlaying ? { rotate: [0, 5, -5, 0] } : {}}
          transition={isPlaying ? { duration: 0.5, repeat: Infinity } : {}}
        >
          {isPlaying ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 18V6l12 6-12 6z" />
            </svg>
          )}
        </motion.button>
      </motion.div>
    </>
  )
}
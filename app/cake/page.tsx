'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { FloatingHearts } from '@/components/floating-hearts'
import { Navigation } from '@/components/navigation'
import { BirthdayCake } from '@/components/birthday-cake'
import { useState } from 'react'
import confetti from 'canvas-confetti'

export default function CakePage() {
  const [showMessage, setShowMessage] = useState(false)
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number }>>([])

  const generateSparkles = () => {
    const newSparkles = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 300 - 150,
      y: Math.random() * 300 - 150,
    }))
    setSparkles(prev => [...prev, ...newSparkles])
    setTimeout(() => {
      setSparkles(prev => prev.filter(s => !newSparkles.find(ns => ns.id === s.id)))
    }, 1500)
  }

  const handleCakeCut = () => {
    setShowMessage(true)

    generateSparkles()
    const sparkleInterval = setInterval(generateSparkles, 300)
    setTimeout(() => clearInterval(sparkleInterval), 2000)

    const duration = 4000
    const end = Date.now() + duration
    const colors = ['#ec4899', '#f472b6', '#fbcfe8', '#fdf2f8', '#ffd700', '#fff']

    const frame = () => {
      confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors })
      confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    frame()
  }

  return (
    <main className="min-h-screen relative overflow-hidden">
      <FloatingHearts />
      <Navigation />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-20">
        <motion.h1
          className="text-3xl md:text-5xl font-bold text-primary mb-8 text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{ fontFamily: 'var(--font-dancing)' }}
        >
          Time to Cut the Cake!
        </motion.h1>

        {/* Cake with sparkles */}
        <div className="relative">
          <BirthdayCake onBlowCandles={handleCakeCut} />

          <AnimatePresence>
            {sparkles.map((sparkle) => (
              <motion.div
                key={sparkle.id}
                className="absolute top-1/2 left-1/2 pointer-events-none text-xl"
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0], x: sparkle.x, y: sparkle.y }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              >
                {Math.random() > 0.5 ? '✨' : '⭐'}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Final message */}
        <AnimatePresence>
          {showMessage && (
            <motion.div
              className="mt-8 text-center max-w-lg"
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6, ease: 'easeOut' }}
            >
              <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-6 border border-primary/20">
                <motion.p
                  className="text-xl font-medium text-foreground mb-4"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  May all your wishes come true!
                </motion.p>
                <p className="text-muted-foreground">
                  On your 23rd birthday, I wish you endless happiness, love, and all the beautiful things life has to offer.
                  You deserve the world and more!
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating decorations */}
        <motion.div
          className="absolute top-20 left-10 text-4xl"
          animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >🍰</motion.div>

        <motion.div
          className="absolute top-32 right-12 text-4xl"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >🧁</motion.div>

        <motion.div
          className="absolute bottom-32 left-8 text-3xl"
          animate={{ rotate: [-5, 5, -5] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >🍭</motion.div>

        <motion.div
          className="absolute bottom-40 right-10 text-3xl"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        >🍬</motion.div>
      </div>
    </main>
  )
}
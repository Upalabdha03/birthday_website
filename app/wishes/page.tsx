'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { FloatingHearts } from '@/components/floating-hearts'
import { Sparkles } from '@/components/sparkles'
import { Navigation } from '@/components/navigation'
import { useState } from 'react'
import confetti from 'canvas-confetti'

const birthdayWishes = [
  {
    title: "Endless Happiness",
    message: "May your life be filled with endless moments of joy, laughter, and pure happiness. You deserve every beautiful thing!",
    emoji: "😊",
  },
  {
    title: "Love & Warmth",
    message: "May you always feel loved, cherished, and surrounded by warmth. My love for you grows stronger each day!",
    emoji: "💗",
  },
  {
    title: "Dreams Come True",
    message: "May all your dreams and aspirations come true. The universe is conspiring to make your wishes reality!",
    emoji: "🌟",
  },
  {
    title: "Good Health",
    message: "May you be blessed with perfect health, energy, and vitality. Stay strong and beautiful always!",
    emoji: "🌸",
  },
  {
    title: "Success & Growth",
    message: "May success follow you in everything you do. Keep growing, learning, and becoming even more amazing!",
    emoji: "🎯",
  },
  {
    title: "Adventures Await",
    message: "May this new year bring exciting adventures and beautiful memories. Our journey together is just beginning!",
    emoji: "✈️",
  },
  {
    title: "Inner Peace",
    message: "May peace and serenity fill your heart. You are worthy of all the calm and contentment in the world!",
    emoji: "🕊️",
  },
  {
    title: "Forever Love",
    message: "I promise to love you, support you, and be by your side through everything. You are my forever!",
    emoji: "💝",
  },
]

export default function WishesPage() {
  const [currentWish, setCurrentWish] = useState(0)
  const [revealedWishes, setRevealedWishes] = useState<number[]>([0])

  const revealNextWish = () => {
    const nextIndex = (currentWish + 1) % birthdayWishes.length
    setCurrentWish(nextIndex)
    if (!revealedWishes.includes(nextIndex)) {
      setRevealedWishes([...revealedWishes, nextIndex])
      
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#ec4899', '#f472b6', '#fbcfe8'],
      })
    }
  }

  return (
    <main className="min-h-screen relative overflow-hidden">
      <FloatingHearts />
      <Sparkles />
      <Navigation />

      <div className="relative z-10 min-h-screen flex flex-col items-center px-4 py-20">
        <motion.h1 
          className="text-3xl md:text-5xl font-bold text-primary mb-2 text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{ fontFamily: 'var(--font-dancing)' }}
        >
          Birthday Wishes
        </motion.h1>

        {/* Instruction Box */}
        <motion.div
          className="bg-card rounded-xl px-6 py-3 mb-6 shadow-lg border border-primary/20 max-w-md"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="text-2xl"
            >
              ⭐
            </motion.div>
            <div>
              <p className="text-foreground font-medium">8 special wishes just for you!</p>
              <p className="text-sm text-muted-foreground">Click the button below to reveal each wish</p>
            </div>
          </div>
        </motion.div>

        {/* Progress */}
        <motion.div 
          className="flex flex-col items-center gap-2 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          <p className="text-sm text-muted-foreground">
            {revealedWishes.length} of {birthdayWishes.length} wishes revealed
          </p>
          <div className="flex gap-2">
            {birthdayWishes.map((_, i) => (
              <motion.div
                key={i}
                className={`w-3 h-3 rounded-full cursor-pointer ${
                  revealedWishes.includes(i) ? 'bg-primary' : 'bg-muted'
                } ${currentWish === i ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' : ''}`}
                whileHover={{ scale: 1.3 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.2 }}
                onClick={() => {
                  if (revealedWishes.includes(i)) {
                    setCurrentWish(i)
                  }
                }}
              />
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            (Click dots to revisit revealed wishes)
          </p>
        </motion.div>

        {/* Wish Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentWish}
            className="bg-gradient-to-br from-card via-card to-secondary/30 rounded-3xl p-8 max-w-md w-full shadow-xl border border-primary/20"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          >
            <motion.div 
              className="text-6xl text-center mb-4"
              animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              {birthdayWishes[currentWish].emoji}
            </motion.div>

            <h2 className="text-2xl font-bold text-primary text-center mb-4" style={{ fontFamily: 'var(--font-dancing)' }}>
              {birthdayWishes[currentWish].title}
            </h2>

            <p className="text-foreground text-center leading-relaxed">
              {birthdayWishes[currentWish].message}
            </p>

            <div className="text-center mt-4 text-sm text-muted-foreground">
              Wish {currentWish + 1} of {birthdayWishes.length}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Next Wish Button */}
        <motion.button
          className="mt-8 bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium shadow-lg flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={revealNextWish}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          {revealedWishes.length < birthdayWishes.length ? (
            <>
              <span>Reveal Next Wish</span>
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
              >
                →
              </motion.span>
            </>
          ) : (
            'See Wishes Again'
          )}
        </motion.button>

        {/* All wishes revealed celebration */}
        <AnimatePresence>
          {revealedWishes.length === birthdayWishes.length && (
            <motion.div
              className="mt-8 flex flex-col items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl px-6 py-4 border border-primary/20">
                <p className="text-lg font-medium text-primary">
                  You&apos;ve seen all my wishes for you!
                </p>
                <p className="text-muted-foreground">
                  May every single one come true!
                </p>
              </div>
              
              <Link href="/time-on-earth">
                <motion.button
                  className="bg-secondary text-secondary-foreground px-5 py-2 rounded-full font-medium shadow-md border border-primary/20 flex items-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Next: Time on Earth
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    →
                  </motion.span>
                </motion.button>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating stars */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl pointer-events-none"
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 180, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3,
              ease: 'easeInOut',
            }}
          >
            ⭐
          </motion.div>
        ))}
      </div>
    </main>
  )
}

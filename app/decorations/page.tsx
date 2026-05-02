'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { FloatingHearts } from '@/components/floating-hearts'
import { Sparkles } from '@/components/sparkles'
import { Navigation } from '@/components/navigation'
import { useState, useEffect } from 'react'
import confetti from 'canvas-confetti'

const balloonColors = ['#ec4899', '#f472b6', '#fb7185', '#fda4af', '#fecdd3']
const decorationEmojis = ['🎈', '🎀', '🎊', '🎁', '🌸', '💐', '🎉', '✨']

// ✅ Generated outside component so values are consistent on server and client
const balloons = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  x: 10 + (i % 4) * 25 + (i * 3.7) % 10,
  y: 20 + Math.floor(i / 4) * 25 + (i * 2.3) % 10,
  color: balloonColors[i % balloonColors.length],
  delay: i * 0.1,
}))

export default function DecorationsPage() {
  const [poppedBalloons, setPoppedBalloons] = useState<number[]>([])
  const popBalloon = (id: number, x: number, y: number) => {
    if (poppedBalloons.includes(id)) return
    setPoppedBalloons([...poppedBalloons, id])
    
    confetti({
      particleCount: 30,
      spread: 50,
      origin: { x: x / window.innerWidth, y: y / window.innerHeight },
      colors: ['#ec4899', '#f472b6', '#fbcfe8'],
    })
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ec4899', '#f472b6', '#fbcfe8', '#fdf2f8'],
      })
    }, 500)
    return () => clearTimeout(timer)
  }, [])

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
          Party Decorations!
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
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              className="text-2xl"
            >
              🎈
            </motion.div>
            <div>
              <p className="text-foreground font-medium">Pop all the balloons!</p>
              <p className="text-sm text-muted-foreground">Click each balloon for a mini celebration</p>
            </div>
          </div>
        </motion.div>

        {/* Banner */}
        <motion.div 
          className="relative mb-6"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
        >
          <div className="bg-gradient-to-r from-primary via-accent to-primary text-primary-foreground px-8 py-4 rounded-lg shadow-lg">
            <h2 className="text-2xl md:text-4xl font-bold text-center" style={{ fontFamily: 'var(--font-dancing)' }}>
              Happy 23rd Birthday!
            </h2>
          </div>
          {/* Triangle bunting */}
          <div className="flex justify-center gap-2 mt-2">
            {['H', 'A', 'P', 'P', 'Y', '', 'B', 'D', 'A', 'Y'].map((letter, i) => (
              <motion.div
                key={i}
                className="w-8 h-10 flex items-center justify-center text-sm font-bold"
                style={{
                  background: i % 2 === 0 ? '#ec4899' : '#f472b6',
                  clipPath: 'polygon(50% 100%, 0 0, 100% 0)',
                  color: 'white',
                }}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 + i * 0.05, duration: 0.4 }}
              >
                <span className="mb-3">{letter}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Popped counter */}
        <motion.div 
          className="bg-card rounded-full px-6 py-2 shadow-md mb-4 border border-primary/20"
          animate={{ scale: poppedBalloons.length > 0 ? [1, 1.05, 1] : 1 }}
          transition={{ duration: 0.3 }}
        >
          <span className="text-primary font-bold">{poppedBalloons.length}/{balloons.length}</span>
          <span className="text-muted-foreground"> balloons popped!</span>
        </motion.div>

        {/* Balloons Grid */}
        <div className="relative w-full max-w-2xl h-72 mb-6">
          {balloons.map((balloon) => (
            !poppedBalloons.includes(balloon.id) && (
              <motion.div
                key={balloon.id}
                className="absolute cursor-pointer"
                style={{ left: `${balloon.x}%`, top: `${balloon.y}%` }}
                initial={{ scale: 0, y: 100 }}
                animate={{ 
                  scale: 1, 
                  y: [0, -12, 0],
                }}
                transition={{ 
                  scale: { delay: balloon.delay, type: 'spring', stiffness: 200, damping: 15 },
                  y: { duration: 2.5, repeat: Infinity, delay: balloon.delay, ease: 'easeInOut' }
                }}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => popBalloon(balloon.id, e.clientX, e.clientY)}
              >
                <svg width="50" height="70" viewBox="0 0 50 70">
                  <ellipse cx="25" cy="25" rx="22" ry="28" fill={balloon.color}/>
                  <ellipse cx="25" cy="25" rx="18" ry="24" fill={balloon.color} opacity="0.7"/>
                  <ellipse cx="18" cy="18" rx="6" ry="8" fill="white" opacity="0.3"/>
                  <polygon points="25,53 22,58 28,58" fill={balloon.color}/>
                  <line x1="25" y1="58" x2="25" y2="70" stroke="#999" strokeWidth="1"/>
                </svg>
              </motion.div>
            )
          ))}
          
          {/* All popped message */}
          <AnimatePresence>
            {poppedBalloons.length === balloons.length && (
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="bg-card rounded-2xl px-8 py-6 shadow-xl border border-primary/20 text-center">
                  <p className="text-xl font-bold text-primary">All balloons popped!</p>
                  <p className="text-muted-foreground">Great job! The party is in full swing!</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Decoration emojis */}
        <div className="flex flex-wrap justify-center gap-4 mb-6">
          {decorationEmojis.map((emoji, i) => (
            <motion.span
              key={i}
              className="text-4xl cursor-pointer"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1 + i * 0.1, type: 'spring', stiffness: 200 }}
              whileHover={{ scale: 1.3, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
            >
              {emoji}
            </motion.span>
          ))}
        </div>

        {/* Gift boxes */}
        <motion.p 
          className="text-sm text-muted-foreground mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.4 }}
        >
          Hover over the gifts!
        </motion.p>
        <div className="flex gap-6">
          {[1, 2, 3].map((_, i) => (
            <motion.div
              key={i}
              className="relative cursor-pointer"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.5 + i * 0.2, duration: 0.5, ease: 'easeOut' }}
              whileHover={{ y: -10, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <div 
                className="w-16 h-16 rounded-lg shadow-lg"
                style={{ background: balloonColors[i] }}
              />
              <div 
                className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-full"
                style={{ background: balloonColors[(i + 2) % 5] }}
              />
              <div 
                className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-4"
                style={{ background: balloonColors[(i + 2) % 5] }}
              />
              <motion.div 
                className="absolute -top-3 left-1/2 -translate-x-1/2 text-2xl"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                🎀
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Next page prompt */}
        <motion.div
          className="mt-8 flex flex-col items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.5 }}
        >
          <div className="bg-primary/10 rounded-xl px-6 py-3 border border-primary/20 text-center">
            <p className="text-foreground font-medium">
              Ready for the grand finale?
            </p>
            <p className="text-sm text-muted-foreground">
              Time to cut the cake and make a wish!
            </p>
          </div>
          
          <Link href="/cake">
            <motion.button
              className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium shadow-lg flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{ boxShadow: ['0 0 0 0 rgba(236,72,153,0.4)', '0 0 0 12px rgba(236,72,153,0)', '0 0 0 0 rgba(236,72,153,0)'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
            >
              <span>Cut the Cake</span>
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
              >
                🎂
              </motion.span>
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </main>
  )
}

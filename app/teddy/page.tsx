'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { FloatingHearts } from '@/components/floating-hearts'
import { Navigation } from '@/components/navigation'
import { TeddyBear } from '@/components/teddy-bear'
import { useState } from 'react'

const loveMessages = [
  "I love you more than all the stars in the sky!",
  "You make my heart smile every single day!",
  "You are the best thing that ever happened to me!",
  "Every moment with you is a treasure!",
  "You are my sunshine on cloudy days!",
  "I fall in love with you more each day!",
  "You are my favorite person in the whole world!",
  "Being with you feels like home!",
  "Your smile is my favorite thing!",
  "You make ordinary moments extraordinary!",
]

export default function TeddyPage() {
  const [currentMessage, setCurrentMessage] = useState(0)
  const [hugs, setHugs] = useState(0)
  const [showHeartBurst, setShowHeartBurst] = useState(false)

  const handleHug = () => {
    setHugs(h => h + 1)
    setCurrentMessage((prev) => (prev + 1) % loveMessages.length)
    setShowHeartBurst(true)
    setTimeout(() => setShowHeartBurst(false), 1000)
  }

  return (
    <main className="min-h-screen relative overflow-hidden">
      <FloatingHearts />
      <Navigation />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-20">
        <motion.h1 
          className="text-3xl md:text-5xl font-bold text-primary mb-2 text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{ fontFamily: 'var(--font-dancing)' }}
        >
          Your Birthday Teddy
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
              👆
            </motion.div>
            <div>
              <p className="text-foreground font-medium">Click the teddy to give it a hug!</p>
              <p className="text-sm text-muted-foreground">Each hug reveals a love message</p>
            </div>
          </div>
        </motion.div>

        {/* Hug counter */}
        <motion.div 
          className="bg-card rounded-full px-6 py-2 shadow-md mb-6 border border-primary/20"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
        >
          <span className="text-primary font-bold">{hugs}</span>
          <span className="text-muted-foreground"> birthday hugs given!</span>
        </motion.div>

        {/* Big Teddy with click instruction */}
        <div className="relative">
          <motion.div 
            className="cursor-pointer"
            onClick={handleHug}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
          >
            <TeddyBear size="xl" />
          </motion.div>
          
          {/* Pulsing click indicator */}
          <AnimatePresence>
            {hugs === 0 && (
              <motion.div
                className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs px-3 py-1.5 rounded-full shadow-lg"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                exit={{ opacity: 0, scale: 0 }}
              >
                Click me!
              </motion.div>
            )}
          </AnimatePresence>

          {/* Heart burst effect */}
          <AnimatePresence>
            {showHeartBurst && (
              <>
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute top-1/2 left-1/2 text-2xl pointer-events-none"
                    initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
                    animate={{
                      x: Math.cos((i * Math.PI * 2) / 8) * 100,
                      y: Math.sin((i * Math.PI * 2) / 8) * 100,
                      opacity: 0,
                      scale: 1.2,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  >
                    💕
                  </motion.div>
                ))}
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Love message */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentMessage}
            className="mt-8 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl px-8 py-4 max-w-md text-center border border-primary/20"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          >
            <p className="text-lg font-medium text-foreground">
              {loveMessages[currentMessage]}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Multiple small teddies */}
        <div className="flex gap-4 mt-8">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1, duration: 0.5, ease: 'easeOut' }}
            >
              <TeddyBear size="sm" animate={false} />
            </motion.div>
          ))}
        </div>

        {/* Next page prompt */}
        <motion.div
          className="mt-8 flex flex-col items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          <p className="text-sm text-muted-foreground">
            Ready for your birthday wishes?
          </p>
          <Link href="/wishes">
            <motion.button
              className="bg-secondary text-secondary-foreground px-5 py-2 rounded-full font-medium shadow-md border border-primary/20 flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Next: Wishes
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
              >
                →
              </motion.span>
            </motion.button>
          </Link>
        </motion.div>

        {/* Floating decorations */}
        <motion.div 
          className="absolute top-20 left-10 text-4xl"
          animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          🎀
        </motion.div>
        
        <motion.div 
          className="absolute top-32 right-12 text-4xl"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          💝
        </motion.div>
        
        <motion.div 
          className="absolute bottom-32 left-8 text-3xl"
          animate={{ rotate: [-5, 5, -5] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          🌸
        </motion.div>
      </div>
    </main>
  )
}

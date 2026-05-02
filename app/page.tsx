'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FloatingHearts } from '@/components/floating-hearts'
import { Sparkles } from '@/components/sparkles'
import { Navigation } from '@/components/navigation'
import { TeddyBear } from '@/components/teddy-bear'

export default function HomePage() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      <FloatingHearts />
      <Sparkles />
      <Navigation />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-20">
        {/* Main Title */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.div 
            className="text-6xl md:text-8xl mb-4"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            🎂
          </motion.div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary mb-4" style={{ fontFamily: 'var(--font-dancing)' }}>
            Happy 23rd Birthday!
          </h1>
          
          <motion.h2 
            className="text-2xl md:text-4xl text-foreground/80 mb-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            style={{ fontFamily: 'var(--font-dancing)' }}
          >
            My Dearest Love
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-md mx-auto mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            Today marks 23 beautiful years of you blessing this world with your amazing presence
          </motion.p>
        </motion.div>

        {/* Teddy Bear */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200, damping: 15 }}
          className="my-8"
        >
          <TeddyBear size="lg" />
        </motion.div>

        {/* Journey Guide */}
        <motion.div 
          className="flex flex-col items-center gap-4 mt-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <div className="bg-card/90 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg border border-primary/20 max-w-md text-center">
            <p className="text-foreground font-medium mb-3">Your Birthday Journey Awaits ARNA!</p>
            <p className="text-sm text-muted-foreground mb-4">
              Follow these pages in order for the best experience:
            </p>
            
            <div className="flex flex-wrap justify-center gap-2 text-sm">
              {[
                { num: 1, label: 'Teddy', emoji: '🧸' },
                { num: 2, label: 'Wishes', emoji: '⭐' },
                { num: 3, label: 'Time', emoji: '⏰' },
                { num: 4, label: 'Party', emoji: '🎈' },
                { num: 5, label: 'Cake', emoji: '🎂' },
              ].map((item) => (
                <motion.div
                  key={item.num}
                  className="flex items-center gap-1 bg-secondary/50 px-3 py-1.5 rounded-full"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 + item.num * 0.1 }}
                >
                  <span className="text-primary font-bold">{item.num}.</span>
                  <span>{item.emoji}</span>
                  <span className="text-foreground">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Start Button */}
          <Link href="/teddy">
            <motion.button
              className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium shadow-lg flex items-center gap-3 text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{ boxShadow: ['0 0 0 0 rgba(236,72,153,0.4)', '0 0 0 15px rgba(236,72,153,0)', '0 0 0 0 rgba(236,72,153,0)'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
            >
              <span>Start Your Journey</span>
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
              >
                →
              </motion.span>
            </motion.button>
          </Link>
        </motion.div>

        {/* Hint for music */}
        <motion.div
          className="fixed bottom-24 right-4 bg-card/90 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg border border-primary/20 max-w-[200px]"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2, duration: 0.5 }}
        >
          <p className="text-xs text-muted-foreground flex items-center gap-2">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              🎵
            </motion.span>
            Click the play button at top right for soft background music!
          </p>
        </motion.div>

        {/* Decorative elements */}
        <motion.div 
          className="absolute top-10 left-10 text-4xl"
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        >
          🎀
        </motion.div>
        
        <motion.div 
          className="absolute top-20 right-10 text-4xl"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          🎈
        </motion.div>
        
        <motion.div 
          className="absolute bottom-32 left-5 text-3xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          💝
        </motion.div>
        
        <motion.div 
          className="absolute bottom-40 right-8 text-3xl"
          animate={{ rotate: [-10, 10, -10] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          🌸
        </motion.div>
      </div>
    </main>
  )
}

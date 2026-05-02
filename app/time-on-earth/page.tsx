'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FloatingHearts } from '@/components/floating-hearts'
import { Sparkles } from '@/components/sparkles'
import { Navigation } from '@/components/navigation'
import { TimeCounter } from '@/components/time-counter'

// You can change this to your girlfriend's actual birth date!
// Format: Year, Month (0-indexed, so January = 0), Day
const BIRTH_DATE = new Date(2003, 4, 1) // May 1, 2003 - turning 23 in 2026

export default function TimeOnEarthPage() {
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
          Your Time on Earth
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
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              className="text-2xl"
            >
              ⏰
            </motion.div>
            <div>
              <p className="text-foreground font-medium">Watch the counter tick in real-time!</p>
              <p className="text-sm text-muted-foreground">Every second of your life is precious</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-full px-6 py-2 inline-block border border-primary/20">
            <span className="text-primary font-bold">23 Years Old Today!</span>
          </div>
        </motion.div>

        <TimeCounter birthDate={BIRTH_DATE} />

        {/* Fun facts section */}
        <motion.div
          className="mt-10 max-w-2xl w-full"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-primary text-center mb-4" style={{ fontFamily: 'var(--font-dancing)' }}>
            Fun Facts About Your Journey!
          </h2>
          
          <p className="text-sm text-muted-foreground text-center mb-4">
            (Hover over each card for a little animation!)
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            {[
              { icon: '🌙', fact: 'You\'ve seen over 8,400 sunsets!' },
              { icon: '💤', fact: 'You\'ve slept for about 7 years total!' },
              { icon: '😊', fact: 'You\'ve smiled millions of times!' },
              { icon: '🍕', fact: 'You\'ve eaten over 25,000 meals!' },
              { icon: '👣', fact: 'You\'ve taken millions of steps!' },
              { icon: '💭', fact: 'You\'ve had billions of thoughts!' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="bg-card rounded-xl p-4 shadow-md border border-primary/10 flex items-center gap-3 cursor-pointer"
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 + i * 0.1, duration: 0.4, ease: 'easeOut' }}
                whileHover={{ scale: 1.05, backgroundColor: 'hsl(var(--secondary))' }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="text-3xl">{item.icon}</span>
                <span className="text-foreground">{item.fact}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Sweet message */}
        <motion.div
          className="mt-10 text-center max-w-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.5 }}
        >
          <div className="bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-2xl p-6 border border-primary/20">
            <motion.div 
              className="text-4xl mb-4"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              💝
            </motion.div>
            <p className="text-foreground leading-relaxed">
              Every single second of your life has led to this moment - to us being together. 
              I&apos;m grateful for every heartbeat, every breath, and every moment that made you who you are today.
            </p>
            <p className="text-primary font-bold mt-4" style={{ fontFamily: 'var(--font-dancing)' }}>
              Here&apos;s to 23 more years of love!
            </p>
          </div>
        </motion.div>

        {/* Next page prompt */}
        <motion.div
          className="mt-8 flex flex-col items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.5 }}
        >
          <p className="text-sm text-muted-foreground">
            Ready for the party?
          </p>
          <Link href="/decorations">
            <motion.button
              className="bg-secondary text-secondary-foreground px-5 py-2 rounded-full font-medium shadow-md border border-primary/20 flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Next: Party
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
              >
                →
              </motion.span>
            </motion.button>
          </Link>
        </motion.div>

        {/* Floating planets and stars */}
        <motion.div 
          className="absolute top-20 left-8 text-4xl"
          animate={{ rotate: 360 }}
          transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
        >
          🌍
        </motion.div>
        
        <motion.div 
          className="absolute top-32 right-10 text-3xl"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          🌙
        </motion.div>
        
        <motion.div 
          className="absolute bottom-32 left-5 text-3xl"
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          ⭐
        </motion.div>
        
        <motion.div 
          className="absolute bottom-40 right-8 text-2xl"
          animate={{ rotate: [-5, 5, -5] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          🚀
        </motion.div>
      </div>
    </main>
  )
}

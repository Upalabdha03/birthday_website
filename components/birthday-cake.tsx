'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import confetti from 'canvas-confetti'

interface BirthdayCakeProps {
  onBlowCandles?: () => void
}

export function BirthdayCake({ onBlowCandles }: BirthdayCakeProps) {
  const [candlesLit, setCandlesLit] = useState(true)
  const [hasBlown, setHasBlown] = useState(false)

  const handleBlowCandles = () => {
    if (!candlesLit) return
    setCandlesLit(false)
    setHasBlown(true)
    
    // Fire confetti!
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#ec4899', '#f472b6', '#fbcfe8', '#fdf2f8', '#fce7f3'],
    })

    // More confetti bursts
    setTimeout(() => {
      confetti({
        particleCount: 100,
        angle: 60,
        spread: 80,
        origin: { x: 0 },
        colors: ['#ec4899', '#f472b6', '#fbcfe8'],
      })
    }, 200)

    setTimeout(() => {
      confetti({
        particleCount: 100,
        angle: 120,
        spread: 80,
        origin: { x: 1 },
        colors: ['#ec4899', '#f472b6', '#fbcfe8'],
      })
    }, 400)

    onBlowCandles?.()
  }

  return (
    <div className="relative flex flex-col items-center">
      <motion.div 
        className="cursor-pointer"
        whileHover={{ scale: 1.02 }}
        onClick={handleBlowCandles}
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}
      >
        <svg viewBox="0 0 300 280" className="w-72 h-72 md:w-96 md:h-96 drop-shadow-xl">
          {/* Plate */}
          <ellipse cx="150" cy="265" rx="130" ry="15" fill="#E8E0D5"/>
          <ellipse cx="150" cy="262" rx="120" ry="12" fill="#F5EEE6"/>
          
          {/* Bottom Tier */}
          <rect x="40" y="200" width="220" height="60" rx="5" fill="#FFB6C1"/>
          <rect x="40" y="200" width="220" height="15" rx="5" fill="#FFC0CB"/>
          {/* Decorations */}
          {[60, 100, 140, 180, 220].map((x, i) => (
            <motion.circle 
              key={i} 
              cx={x} 
              cy="230" 
              r="8" 
              fill="#FF69B4"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
          
          {/* Middle Tier */}
          <rect x="60" y="140" width="180" height="60" rx="5" fill="#FF69B4"/>
          <rect x="60" y="140" width="180" height="15" rx="5" fill="#FF85B3"/>
          {/* Hearts */}
          {[90, 150, 210].map((x, i) => (
            <motion.path 
              key={i}
              d={`M ${x} 168 C ${x-5} 163 ${x-15} 163 ${x-15} 173 C ${x-15} 183 ${x} 193 ${x} 193 C ${x} 193 ${x+15} 183 ${x+15} 173 C ${x+15} 163 ${x+5} 163 ${x} 168`}
              fill="#FFB6C1"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1, repeat: Infinity, delay: i * 0.3 }}
              style={{ transformOrigin: `${x}px 178px` }}
            />
          ))}
          
          {/* Top Tier */}
          <rect x="85" y="85" width="130" height="55" rx="5" fill="#ec4899"/>
          <rect x="85" y="85" width="130" height="12" rx="5" fill="#F472B6"/>
          
          {/* "23" on cake */}
          <text x="150" y="125" textAnchor="middle" fill="white" fontSize="28" fontWeight="bold" fontFamily="sans-serif">
            23
          </text>
          
          {/* Candles */}
          {[115, 150, 185].map((x, i) => (
            <g key={i}>
              {/* Candle */}
              <rect x={x-4} y="55" width="8" height="30" fill="#FFE4B5" rx="2"/>
              <rect x={x-4} y="55" width="8" height="8" fill="#FFD700" rx="2"/>
              
              {/* Flame */}
              {candlesLit && (
                <motion.g
                  animate={{ 
                    scale: [1, 1.1, 0.9, 1],
                    y: [0, -2, 1, 0],
                  }}
                  transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                >
                  <ellipse cx={x} cy="45" rx="6" ry="12" fill="#FFA500"/>
                  <ellipse cx={x} cy="42" rx="4" ry="8" fill="#FFD700"/>
                  <ellipse cx={x} cy="40" rx="2" ry="5" fill="#FFFACD"/>
                </motion.g>
              )}
            </g>
          ))}
          
          {/* Frosting drips */}
          {[50, 80, 120, 170, 210, 245].map((x, i) => (
            <motion.ellipse 
              key={i}
              cx={x} 
              cy="198" 
              rx="8" 
              ry="12"
              fill="#FF85B3"
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </svg>
      </motion.div>

      {candlesLit && !hasBlown && (
        <motion.p 
          className="text-lg text-primary font-medium mt-4"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Click the cake to blow out the candles! 🎂
        </motion.p>
      )}

      {hasBlown && (
        <motion.div 
          className="text-center mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-2xl font-bold text-primary">🎉 Happy Birthday! 🎉</p>
          <p className="text-muted-foreground">Make a wish, my love! ✨</p>
        </motion.div>
      )}
    </div>
  )
}

'use client'

import { motion } from 'framer-motion'

interface TeddyBearProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  animate?: boolean
}

export function TeddyBear({ size = 'md', className = '', animate = true }: TeddyBearProps) {
  const sizeClasses = {
    sm: 'w-24 h-24',
    md: 'w-40 h-40',
    lg: 'w-56 h-56',
    xl: 'w-72 h-72',
  }

  const Wrapper = animate ? motion.div : 'div'
  const wrapperProps = animate ? {
    animate: { 
      y: [0, -10, 0],
      rotate: [-2, 2, -2],
    },
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  } : {}

  return (
    <Wrapper className={`${sizeClasses[size]} ${className}`} {...wrapperProps}>
      <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-lg">
        {/* Left Ear */}
        <motion.ellipse 
          cx="50" cy="45" rx="30" ry="30" 
          fill="#8B6914"
          initial={{ scale: 1 }}
          animate={animate ? { scale: [1, 1.05, 1] } : undefined}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <ellipse cx="50" cy="45" rx="18" ry="18" fill="#D4A574"/>
        
        {/* Right Ear */}
        <motion.ellipse 
          cx="150" cy="45" rx="30" ry="30" 
          fill="#8B6914"
          initial={{ scale: 1 }}
          animate={animate ? { scale: [1, 1.05, 1] } : undefined}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        />
        <ellipse cx="150" cy="45" rx="18" ry="18" fill="#D4A574"/>
        
        {/* Head */}
        <ellipse cx="100" cy="85" rx="60" ry="55" fill="#8B6914"/>
        <ellipse cx="100" cy="90" rx="52" ry="48" fill="#C4A574"/>
        
        {/* Muzzle */}
        <ellipse cx="100" cy="105" rx="25" ry="20" fill="#E8D5B7"/>
        
        {/* Nose */}
        <motion.ellipse 
          cx="100" cy="98" rx="10" ry="8" 
          fill="#4A3728"
          animate={animate ? { scale: [1, 1.1, 1] } : undefined}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        
        {/* Eyes */}
        <circle cx="75" cy="75" r="8" fill="#4A3728"/>
        <circle cx="125" cy="75" r="8" fill="#4A3728"/>
        <circle cx="77" cy="73" r="3" fill="white"/>
        <circle cx="127" cy="73" r="3" fill="white"/>
        
        {/* Smile */}
        <path d="M 85 115 Q 100 130 115 115" stroke="#4A3728" strokeWidth="3" fill="none" strokeLinecap="round"/>
        
        {/* Blush */}
        <ellipse cx="65" cy="95" rx="10" ry="6" fill="#FFB6C1" opacity="0.6"/>
        <ellipse cx="135" cy="95" rx="10" ry="6" fill="#FFB6C1" opacity="0.6"/>
        
        {/* Body */}
        <ellipse cx="100" cy="160" rx="45" ry="35" fill="#8B6914"/>
        <ellipse cx="100" cy="162" rx="40" ry="30" fill="#C4A574"/>
        
        {/* Heart on chest */}
        <motion.path 
          d="M 100 150 C 95 145 85 145 85 155 C 85 165 100 175 100 175 C 100 175 115 165 115 155 C 115 145 105 145 100 150"
          fill="#ec4899"
          animate={animate ? { scale: [1, 1.15, 1] } : undefined}
          transition={{ duration: 1, repeat: Infinity }}
          style={{ transformOrigin: '100px 160px' }}
        />
        
        {/* Arms */}
        <ellipse cx="55" cy="155" rx="15" ry="20" fill="#8B6914" transform="rotate(-20 55 155)"/>
        <ellipse cx="145" cy="155" rx="15" ry="20" fill="#8B6914" transform="rotate(20 145 155)"/>
        
        {/* Feet */}
        <ellipse cx="75" cy="190" rx="18" ry="12" fill="#8B6914"/>
        <ellipse cx="125" cy="190" rx="18" ry="12" fill="#8B6914"/>
      </svg>
    </Wrapper>
  )
}

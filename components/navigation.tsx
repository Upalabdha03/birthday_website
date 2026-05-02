'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/', label: 'Home', emoji: '🏠' },
  { href: '/teddy', label: 'Teddy', emoji: '🧸' },
  { href: '/wishes', label: 'Wishes', emoji: '⭐' },
  { href: '/time-on-earth', label: 'Time on Earth', emoji: '⏰' },
  { href: '/decorations', label: 'Party', emoji: '🎈' },
  { href: '/cake', label: 'Cut Cake', emoji: '🎂' },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <motion.nav 
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, type: 'spring', stiffness: 100 }}
    >
      <div className="bg-card/90 backdrop-blur-lg rounded-full px-4 py-2 shadow-lg border border-primary/20">
        <div className="flex items-center gap-1 md:gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'relative px-3 py-2 rounded-full text-sm font-medium transition-all duration-300',
                'hover:bg-primary/10',
                pathname === item.href 
                  ? 'text-primary' 
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {pathname === item.href && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0 bg-primary/20 rounded-full"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10 hidden md:inline">{item.label}</span>
              <span className="relative z-10 md:hidden text-lg">{item.emoji}</span>
            </Link>
          ))}
        </div>
      </div>
    </motion.nav>
  )
}

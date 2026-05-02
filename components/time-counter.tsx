'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface TimeUnit {
  value: number
  label: string
  color: string
}

interface TimeCounterProps {
  birthDate: Date
}

export function TimeCounter({ birthDate }: TimeCounterProps) {
  const [timeUnits, setTimeUnits] = useState<TimeUnit[]>([])

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date()
      const diff = now.getTime() - birthDate.getTime()

      const seconds = Math.floor(diff / 1000)
      const minutes = Math.floor(seconds / 60)
      const hours = Math.floor(minutes / 60)
      const days = Math.floor(hours / 24)
      const weeks = Math.floor(days / 7)
      const months = Math.floor(days / 30.44)
      const years = Math.floor(days / 365.25)

      setTimeUnits([
        { value: years, label: 'Years', color: 'from-pink-500 to-rose-500' },
        { value: months, label: 'Months', color: 'from-rose-400 to-pink-400' },
        { value: weeks, label: 'Weeks', color: 'from-pink-400 to-fuchsia-400' },
        { value: days, label: 'Days', color: 'from-fuchsia-400 to-purple-400' },
        { value: hours, label: 'Hours', color: 'from-purple-400 to-pink-400' },
        { value: minutes, label: 'Minutes', color: 'from-pink-400 to-rose-400' },
        { value: seconds, label: 'Seconds', color: 'from-rose-400 to-pink-500' },
      ])
    }

    calculateTime()
    const interval = setInterval(calculateTime, 1000)
    return () => clearInterval(interval)
  }, [birthDate])

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
      {timeUnits.map((unit, index) => (
        <motion.div
          key={unit.label}
          className={`bg-gradient-to-br ${unit.color} rounded-2xl p-4 md:p-6 text-white shadow-lg`}
          initial={{ opacity: 0, scale: 0.5, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: index * 0.1, type: 'spring', stiffness: 200 }}
          whileHover={{ scale: 1.05, rotate: [-1, 1, -1, 0] }}
        >
          <motion.div 
            className="text-2xl md:text-4xl font-bold tabular-nums"
            key={unit.value}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            {unit.value.toLocaleString()}
          </motion.div>
          <div className="text-sm md:text-base opacity-90 font-medium">
            {unit.label}
          </div>
        </motion.div>
      ))}
      
      {/* Special heartbeat counter */}
      <motion.div
        className="col-span-2 md:col-span-3 lg:col-span-4 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center justify-center gap-4">
          <motion.span 
            className="text-4xl"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          >
            💗
          </motion.span>
          <div className="text-center">
            <div className="text-2xl md:text-4xl font-bold tabular-nums">
              {timeUnits.length > 0 ? Math.floor(timeUnits.find(u => u.label === 'Minutes')?.value ?? 0 * 72).toLocaleString() : '0'}+
            </div>
            <div className="text-sm md:text-base opacity-90">Heartbeats of Love</div>
          </div>
          <motion.span 
            className="text-4xl"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: 0.4 }}
          >
            💗
          </motion.span>
        </div>
      </motion.div>
    </div>
  )
}

import type { Metadata, Viewport } from 'next'
import { Quicksand, Dancing_Script } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { MusicPlayer } from '@/components/music-player'
import './globals.css'

const quicksand = Quicksand({ 
  subsets: ['latin'],
  variable: '--font-quicksand',
})

const dancingScript = Dancing_Script({ 
  subsets: ['latin'],
  variable: '--font-dancing',
})

export const metadata: Metadata = {
  title: '🎂 Happy 23rd Birthday My Love! 💕',
  description: 'A special birthday celebration for the most amazing person in the world',
}

export const viewport: Viewport = {
  themeColor: '#ec4899',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${quicksand.variable} ${dancingScript.variable} font-sans antialiased`}>
        <MusicPlayer />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

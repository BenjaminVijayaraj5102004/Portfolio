import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const TYPING_TEXTS = ['AI Engineer','Agentic AI Builder','MCP Developer','Full Stack Dev','n8n Automator']

export default function HeroSection() {
  const [textIndex, setTextIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const target = TYPING_TEXTS[textIndex]
    let i = typing ? displayed.length : displayed.length - 1
    const interval = setInterval(() => {
      if (typing) {
        if (i >= target.length) { clearInterval(interval); setTimeout(() => setTyping(false), 1600); return }
        setDisplayed(target.slice(0, i + 1)); i++
      } else {
        if (i < 0) { clearInterval(interval); setTextIndex(p => (p + 1) % TYPING_TEXTS.length); setTyping(true); return }
        setDisplayed(target.slice(0, i)); i--
      }
    }, typing ? 65 : 40)
    return () => clearInterval(interval)
  }, [textIndex, typing])

  return (
    <section data-section="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 pointer-events-none" />
      <div className="content-section text-center px-6 max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="mb-4 inline-flex items-center gap-2 border border-red-900/50 bg-red-950/20 backdrop-blur-sm px-4 py-1.5 rounded-full">
          <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
          <span className="font-mono text-xs text-red-400 tracking-widest">VIT-AP · CGPA 7.77 · CS ENGINEER</span>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="font-display text-[clamp(3.5rem,10vw,8rem)] text-white leading-none tracking-wider mb-2 glitch" data-text="BENJAMIN">
          BENJAMIN
        </motion.h1>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}
          className="font-display text-[clamp(3rem,8vw,6.5rem)] text-red-600 leading-none tracking-widest mb-6">
          VIJAYARAJ
        </motion.h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
          className="font-mono text-[clamp(1rem,3vw,1.4rem)] text-gray-300 mb-8 h-10 flex items-center justify-center">
          <span className="text-red-500 mr-2">//</span>
          <span>{displayed}</span>
          <span className="ml-0.5 inline-block w-0.5 h-6 bg-red-500 animate-pulse" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}
          className="flex flex-wrap gap-4 justify-center">
          <a href="https://github.com/BenjaminVijayaraj5102004" target="_blank" rel="noopener noreferrer" className="btn-neon">View GitHub</a>
          <button onClick={() => document.querySelector('[data-section="projects"]')?.scrollIntoView({ behavior: 'smooth' })}
            className="font-display tracking-widest text-lg text-gray-400 hover:text-white px-6 py-3 border border-gray-700 hover:border-gray-500 rounded transition-all duration-300">
            See Projects ↓
          </button>
        </motion.div>
        <motion.div className="mt-16 flex flex-col items-center gap-2 text-gray-600" animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <span className="font-mono text-xs tracking-widest">SWING DOWN</span>
          <div className="w-px h-12 bg-gradient-to-b from-red-800 to-transparent" />
        </motion.div>
      </div>
    </section>
  )
}

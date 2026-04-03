import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState('loading')

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setPhase('done')
          return 100
        }
        return prev + Math.random() * 12 + 3
      })
    }, 120)
    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="loader-web"
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.6 }}
        >
          {/* Spider web SVG background */}
          <div className="absolute inset-0 opacity-5">
            <svg viewBox="0 0 400 400" className="w-full h-full">
              {[...Array(8)].map((_, i) => (
                <line
                  key={i}
                  x1="200" y1="200"
                  x2={200 + 300 * Math.cos(i * Math.PI / 4)}
                  y2={200 + 300 * Math.sin(i * Math.PI / 4)}
                  stroke="#CC0000" strokeWidth="0.5"
                />
              ))}
              {[30, 70, 120, 180, 250].map((r, i) => (
                <polygon
                  key={i}
                  points={[...Array(8)].map((_, j) => `${200 + r * Math.cos(j * Math.PI / 4)},${200 + r * Math.sin(j * Math.PI / 4)}`).join(' ')}
                  fill="none" stroke="#CC0000" strokeWidth="0.4"
                />
              ))}
            </svg>
          </div>

          <div className="text-center z-10">
            {/* Spider logo */}
            <motion.div
              className="mb-8"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              <div className="w-20 h-20 mx-auto relative">
                <div className="absolute inset-0 rounded-full border-2 border-red-700 opacity-30" />
                <div className="absolute inset-2 rounded-full border border-red-600 opacity-50" />
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <text x="50" y="65" fontSize="52" textAnchor="middle" fill="#CC0000" fontFamily="Arial">🕷</text>
                </svg>
              </div>
            </motion.div>

            <h1 className="font-display text-4xl text-white mb-2 tracking-widest">BENJAMIN</h1>
            <p className="font-mono text-red-600 text-sm mb-8 tracking-[0.3em]">VIJAYARAJ // PORTFOLIO</p>

            {/* Progress bar */}
            <div className="w-64 mx-auto">
              <div className="h-1 bg-gray-800 rounded-full overflow-hidden mb-3">
                <motion.div
                  className="h-full bg-gradient-to-r from-red-700 to-red-500 rounded-full"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
              <div className="flex justify-between font-mono text-xs text-gray-600">
                <span>LOADING 3D WORLD</span>
                <span className="text-red-700">{Math.floor(Math.min(progress, 100))}%</span>
              </div>
            </div>

            <motion.p
              className="mt-6 font-mono text-xs text-gray-700 tracking-widest"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              INITIALIZING SPIDER SENSE...
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

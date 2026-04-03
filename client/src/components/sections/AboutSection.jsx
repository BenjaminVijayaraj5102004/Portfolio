import React from 'react'
import { motion } from 'framer-motion'

export default function AboutSection() {
  return (
    <section data-section="about" className="relative min-h-screen flex items-center py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70 pointer-events-none" />
      <div className="content-section max-w-6xl mx-auto px-6 w-full">
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <div className="flex items-center gap-4 mb-12">
            <span className="font-mono text-red-700 text-sm tracking-widest">01.</span>
            <h2 className="font-display text-5xl md:text-6xl text-white tracking-widest">ABOUT</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-red-900/60 to-transparent" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left: Bio */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
            <div className="portfolio-overlay p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full border-2 border-red-800 flex items-center justify-center bg-red-950/30">
                  <span className="text-2xl">🕷</span>
                </div>
                <div>
                  <div className="font-display text-xl text-white tracking-widest">BENJAMIN VIJAYARAJ</div>
                  <div className="font-mono text-xs text-red-500 tracking-widest">AI ENGINEER</div>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed mb-6 font-body">
                Passionate developer at <span className="text-red-400 font-semibold">VIT-AP</span> with a deep focus on
                Agentic AI systems, automation pipelines, and intelligent tools. I build systems
                that bridge human intent with machine execution — from MCP-powered agents to n8n workflows.
              </p>
              <p className="text-gray-400 leading-relaxed font-body text-sm">
                Currently exploring the frontier of AI tooling, model orchestration, and database-driven
                intelligent applications. Always looking for problems worth solving with code.
              </p>
              <div className="mt-6 pt-6 border-t border-white/5">
                <a href="https://github.com/BenjaminVijayaraj5102004" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-sm text-gray-400 hover:text-red-400 transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  github.com/BenjaminVijayaraj5102004
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Academic Card */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.4 }}>
            <div className="portfolio-overlay p-8 mb-6">
              <div className="font-mono text-xs text-red-700 tracking-widest mb-4">ACADEMIC DETAILS</div>
              <div className="space-y-4">
                <div>
                  <div className="font-display text-2xl text-white tracking-wide">VIT-AP</div>
                  <div className="text-gray-400 font-body text-sm mt-1">Vellore Institute of Technology – Andhra Pradesh</div>
                  <div className="text-gray-500 font-mono text-xs mt-1">B.Tech Computer Science & Engineering</div>
                </div>
                <div className="pt-4 border-t border-white/5">
                  <div className="font-mono text-xs text-gray-600 mb-1 tracking-widest">CGPA</div>
                  <div className="flex items-end gap-3">
                    <span className="font-display text-6xl text-red-600">7.77</span>
                    <span className="font-mono text-gray-600 text-sm mb-2">/ 10.0</span>
                  </div>
                  <div className="mt-3 h-1.5 bg-gray-900 rounded-full overflow-hidden">
                    <motion.div className="h-full bg-gradient-to-r from-red-800 to-red-500 rounded-full"
                      initial={{ width: 0 }} whileInView={{ width: '77.7%' }} viewport={{ once: true }} transition={{ duration: 1.5, delay: 0.8 }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Skills', value: '6+' },
                { label: 'AI Tools', value: '2' },
                { label: 'Projects', value: '4+' },
                { label: 'Focus', value: 'AI' },
              ].map(stat => (
                <div key={stat.label} className="portfolio-overlay p-4 text-center">
                  <div className="font-display text-3xl text-red-600">{stat.value}</div>
                  <div className="font-mono text-xs text-gray-600 tracking-widest mt-1">{stat.label.toUpperCase()}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

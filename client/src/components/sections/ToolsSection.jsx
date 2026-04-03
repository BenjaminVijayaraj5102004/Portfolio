import React from 'react'
import { motion } from 'framer-motion'

const TOOLS = [
  {
    name: 'Claude Code',
    category: 'Anthropic',
    description: 'AI-powered agentic coding assistant. Used for complex multi-file code generation, debugging, and architecture planning directly in the terminal.',
    icon: '🧠',
    color: '#CC0000',
    badge: 'Agentic AI',
    link: 'https://claude.ai/code'
  },
  {
    name: 'Codex',
    category: 'OpenAI',
    description: 'OpenAI code generation and completion model. Leveraged for intelligent code synthesis, documentation generation, and automated refactoring pipelines.',
    icon: '💡',
    color: '#412991',
    badge: 'Code AI',
    link: 'https://openai.com/blog/openai-codex'
  },
]

const PLACEHOLDER_TOOLS = [
  { name: '— Add Tool —', category: 'PLACEHOLDER', description: '[ PLACEHOLDER ] Add more tools you use to server/routes/portfolio.js', icon: '🔧', color: '#444', badge: 'TBD', link: '#' },
  { name: '— Add Tool —', category: 'PLACEHOLDER', description: '[ PLACEHOLDER ] IDE, frameworks, deployment tools — anything that is part of your stack', icon: '⚙️', color: '#444', badge: 'TBD', link: '#' },
]

export default function ToolsSection() {
  return (
    <section data-section="tools" className="relative min-h-screen flex items-center py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70 pointer-events-none" />
      <div className="content-section max-w-6xl mx-auto px-6 w-full">
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div className="flex items-center gap-4 mb-12">
            <span className="font-mono text-red-700 text-sm tracking-widest">04.</span>
            <h2 className="font-display text-5xl md:text-6xl text-white tracking-widest">TOOLS</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-red-900/60 to-transparent" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {TOOLS.map((tool, i) => (
            <motion.a key={tool.name} href={tool.link} target="_blank" rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="portfolio-card portfolio-overlay p-6 block group"
              style={{ '--hover-color': tool.color }}>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl flex-shrink-0"
                  style={{ background: `${tool.color}22`, border: `1px solid ${tool.color}44` }}>
                  {tool.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display text-2xl text-white tracking-wide">{tool.name}</h3>
                    <span className="font-mono text-xs px-2 py-0.5 rounded-full"
                      style={{ color: tool.color, background: `${tool.color}22`, border: `1px solid ${tool.color}44` }}>
                      {tool.badge}
                    </span>
                  </div>
                  <div className="font-mono text-xs text-gray-600 tracking-widest">{tool.category}</div>
                </div>
                <svg className="w-5 h-5 text-gray-700 group-hover:text-white transition-colors flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed font-body">{tool.description}</p>
              <div className="mt-4 h-px w-0 group-hover:w-full transition-all duration-500" style={{ background: tool.color }} />
            </motion.a>
          ))}
        </div>

        {/* Placeholder tools */}
        <div className="grid md:grid-cols-2 gap-6">
          {PLACEHOLDER_TOOLS.map((tool, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="portfolio-overlay p-6 border-dashed opacity-40 hover:opacity-60 transition-opacity">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{tool.icon}</span>
                <div>
                  <div className="font-display text-lg text-gray-500">{tool.name}</div>
                  <div className="font-mono text-xs text-yellow-800 tracking-widest">{tool.category}</div>
                </div>
              </div>
              <p className="text-gray-700 text-xs font-mono">{tool.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

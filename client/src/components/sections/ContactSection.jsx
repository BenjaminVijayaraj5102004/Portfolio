import React, { useState } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)
  const [sending, setSending] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    try {
      const res = await axios.post('/api/contact', form)
      setStatus({ type: 'success', msg: res.data.message })
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus({ type: 'error', msg: 'Could not send message. Try email directly.' })
    }
    setSending(false)
  }

  const SOCIALS = [
    { label: 'GitHub', value: 'BenjaminVijayaraj5102004', href: 'https://github.com/BenjaminVijayaraj5102004', icon: '⌥' },
    { label: 'Email', value: '[ ADD YOUR EMAIL ]', href: 'mailto:placeholder@email.com', icon: '✉' },
    { label: 'LinkedIn', value: '[ ADD LINKEDIN ]', href: '#', icon: '◈' },
    { label: 'Twitter / X', value: '[ ADD TWITTER ]', href: '#', icon: '✕' },
  ]

  return (
    <section data-section="contact" className="relative min-h-screen flex items-center py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/90 pointer-events-none" />
      <div className="content-section max-w-6xl mx-auto px-6 w-full">
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div className="flex items-center gap-4 mb-12">
            <span className="font-mono text-red-700 text-sm tracking-widest">05.</span>
            <h2 className="font-display text-5xl md:text-6xl text-white tracking-widest">CONTACT</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-red-900/60 to-transparent" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-gray-300 font-body leading-relaxed mb-8 text-lg">
              Got an interesting AI project? Want to talk agentic systems, MCP, or n8n automation?
              Let's build something together.
            </p>

            <div className="space-y-4">
              {SOCIALS.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-4 portfolio-overlay px-4 py-3 group hover:bg-white/3 transition-all">
                  <span className="font-mono text-red-700 text-lg w-6">{s.icon}</span>
                  <div>
                    <div className="font-mono text-xs text-gray-600 tracking-widest">{s.label.toUpperCase()}</div>
                    <div className="font-body text-sm text-gray-300 group-hover:text-white transition-colors">{s.value}</div>
                  </div>
                  <svg className="w-4 h-4 ml-auto text-gray-700 group-hover:text-red-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <form onSubmit={handleSubmit} className="portfolio-overlay p-8 space-y-5">
              <div className="font-mono text-xs text-red-700 tracking-widest mb-2">SEND A MESSAGE</div>

              {[
                { name: 'name', placeholder: 'Your Name', type: 'text' },
                { name: 'email', placeholder: 'your@email.com', type: 'email' },
              ].map(field => (
                <div key={field.name}>
                  <input type={field.type} required placeholder={field.placeholder}
                    value={form[field.name]}
                    onChange={e => setForm(p => ({ ...p, [field.name]: e.target.value }))}
                    className="w-full bg-black/40 border border-white/10 focus:border-red-800 text-white placeholder-gray-700 px-4 py-3 rounded-lg font-mono text-sm outline-none transition-colors" />
                </div>
              ))}

              <textarea required placeholder="Your message..." rows={4}
                value={form.message}
                onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                className="w-full bg-black/40 border border-white/10 focus:border-red-800 text-white placeholder-gray-700 px-4 py-3 rounded-lg font-mono text-sm outline-none transition-colors resize-none" />

              {status && (
                <div className={`font-mono text-xs p-3 rounded border ${status.type === 'success' ? 'text-green-500 border-green-900 bg-green-950/20' : 'text-red-500 border-red-900 bg-red-950/20'}`}>
                  {status.msg}
                </div>
              )}

              <button type="submit" disabled={sending} className="btn-neon w-full text-center">
                {sending ? 'SENDING...' : 'SEND MESSAGE →'}
              </button>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="mt-20 pt-8 border-t border-white/5 text-center">
          <div className="font-mono text-xs text-gray-700 tracking-widest">
            © 2025 BENJAMIN VIJAYARAJ · BUILT WITH THREE.JS + REACT + MONGODB
          </div>
          <div className="font-mono text-xs text-gray-800 mt-2">
            🕷 VIT-AP · CGPA 7.77 · AI ENGINEER
          </div>
        </motion.div>
      </div>
    </section>
  )
}

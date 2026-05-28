import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, MessageCircle } from 'lucide-react'

const WA_LINK = "https://wa.me/5511999999999?text=Ol%C3%A1%2C%20gostaria%20de%20um%20or%C3%A7amento%20personalizado%20da%20MAH%20Arteira"

const navLinks = [
  { label: 'Início',      href: '#hero' },
  { label: 'Sobre',       href: '#sobre' },
  { label: 'Produtos',    href: '#produtos' },
  { label: 'Galeria',     href: '#galeria' },
  { label: 'Depoimentos', href: '#depoimentos' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [activeLink, setActiveLink] = useState('#hero')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/80 backdrop-blur-xl shadow-soft border-b border-brand-pink/30'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#hero"
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.03 }}
          >
            <div className="relative">
              <div className="w-11 h-11 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #F9C5D1, #C9A8E8)' }}>
                {/* Mini cat SVG */}
                <svg width="26" height="26" viewBox="0 0 50 50" fill="none">
                  <ellipse cx="25" cy="32" rx="12" ry="10" fill="white" />
                  <path d="M15 22 L11 12 L21 20 Z" fill="#F9C5D1" />
                  <path d="M35 22 L39 12 L29 20 Z" fill="#F9C5D1" />
                  <circle cx="25" cy="22" r="12" fill="white" />
                  <ellipse cx="21" cy="21" rx="2.5" ry="3" fill="#3D2545" />
                  <ellipse cx="29" cy="21" rx="2.5" ry="3" fill="#3D2545" />
                  <circle cx="22" cy="19.5" r="1" fill="white" />
                  <circle cx="30" cy="19.5" r="1" fill="white" />
                  <ellipse cx="25" cy="26" rx="1.5" ry="1" fill="#F4A0B8" />
                  <path d="M25 27 Q22.5 29.5 20 28.5" stroke="#C9A8E8" strokeWidth="0.8" fill="none" strokeLinecap="round" />
                  <path d="M25 27 Q27.5 29.5 30 28.5" stroke="#C9A8E8" strokeWidth="0.8" fill="none" strokeLinecap="round" />
                </svg>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full animate-pulse"
                style={{ background: 'linear-gradient(135deg, #D4AF7A, #B8922B)' }} />
            </div>
            <div>
              <span className="font-display font-bold text-xl text-brand-dark block leading-none">
                MAH <span className="pink-gradient-text">Arteira</span>
              </span>
              <span className="font-accent text-xs text-brand-violet leading-none">
                arte com amor
              </span>
            </div>
          </motion.a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setActiveLink(link.href)}
                className={`font-body text-sm font-medium transition-colors duration-200 relative ${
                  activeLink === link.href ? 'text-brand-violet' : 'text-brand-dark/70 hover:text-brand-violet'
                }`}
                whileHover={{ y: -1 }}
              >
                {link.label}
                {activeLink === link.href && (
                  <motion.span
                    layoutId="navUnderline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
                    style={{ background: 'linear-gradient(90deg, #C9A8E8, #F4A0B8)' }}
                  />
                )}
              </motion.a>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-4">
            <motion.a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 btn-primary text-xs px-5 py-2.5 whatsapp-pulse"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <MessageCircle size={15} strokeWidth={2.5} />
              Falar no WhatsApp
            </motion.a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-xl text-brand-dark/70 hover:text-brand-violet hover:bg-brand-lavender/40 transition-colors"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[72px] left-0 right-0 z-40 glass-card border-b border-brand-pink/30 px-6 py-6 flex flex-col gap-5 shadow-medium md:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => { setActiveLink(link.href); setMenuOpen(false) }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                className="font-body font-medium text-brand-dark/80 hover:text-brand-violet transition-colors py-1.5 border-b border-brand-lavender/50"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="btn-primary justify-center mt-2"
            >
              <MessageCircle size={17} />
              Solicitar orçamento
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

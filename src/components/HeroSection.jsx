import { motion } from 'framer-motion'
import { MessageCircle, Sparkles, Heart, Star } from 'lucide-react'
import CatMascot from './CatMascot'

const WA_LINK = "https://wa.me/5511999999999?text=Ol%C3%A1%2C%20gostaria%20de%20um%20or%C3%A7amento%20personalizado%20da%20MAH%20Arteira"

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (d = 0) => ({ opacity: 1, y: 0, transition: { delay: d, duration: 0.7, ease: 'easeOut' } }),
}

function FloatingBadge({ icon, text, color, delay, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5, type: 'spring' }}
      className={`absolute glass-card rounded-2xl px-4 py-2.5 flex items-center gap-2 shadow-soft ${className}`}
    >
      <span style={{ color }}>{icon}</span>
      <span className="font-body text-xs font-semibold text-brand-dark/80 whitespace-nowrap">{text}</span>
    </motion.div>
  )
}

function Sparkle({ x, y, size, delay, color }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
      transition={{ delay, duration: 2.5, repeat: Infinity, repeatDelay: 1.5 }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <path d="M12 2 L13.5 9.5 L21 11 L13.5 12.5 L12 20 L10.5 12.5 L3 11 L10.5 9.5 Z" />
      </svg>
    </motion.div>
  )
}

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
      style={{ background: 'linear-gradient(160deg, #FFF8F5 0%, #FFE8F0 40%, #EDE0FF 100%)' }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #F9C5D1, transparent)' }}
        />
        <div
          className="absolute top-1/3 -right-24 w-80 h-80 rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #C9A8E8, transparent)' }}
        />
        <div
          className="absolute -bottom-16 left-1/4 w-72 h-72 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #E8DAFF, transparent)' }}
        />
        {/* Dot pattern */}
        <div className="absolute inset-0 pattern-dots opacity-[0.04]" />
      </div>

      {/* Sparkles */}
      <Sparkle x="8%"  y="15%" size={16} delay={0.5} color="#D4AF7A" />
      <Sparkle x="90%" y="20%" size={12} delay={1.2} color="#C9A8E8" />
      <Sparkle x="5%"  y="65%" size={10} delay={2.0} color="#F9C5D1" />
      <Sparkle x="92%" y="70%" size={14} delay={0.8} color="#D4AF7A" />
      <Sparkle x="50%" y="5%"  size={8}  delay={1.6} color="#C9A8E8" />

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-6 items-center">

          {/* LEFT — text content */}
          <div className="flex flex-col gap-6">
            {/* Badge */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={0.1}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full w-fit"
              style={{ background: 'rgba(201,168,232,0.18)', border: '1px solid rgba(201,168,232,0.4)' }}
            >
              <Sparkles size={14} className="text-brand-violet" />
              <span className="font-body text-xs font-semibold text-brand-violet tracking-wide uppercase">
                Artesanato premium personalizado
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp} initial="hidden" animate="visible" custom={0.2}
              className="section-title"
            >
              Cada peça{' '}
              <span className="italic font-display">carrega</span>
              <br />
              o amor de{' '}
              <span
                className="relative inline-block"
                style={{
                  background: 'linear-gradient(135deg, #B08BD4, #F4A0B8)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                quem a fez
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={fadeUp} initial="hidden" animate="visible" custom={0.35}
              className="section-subtitle max-w-lg"
            >
              Papelaria exclusiva, uniformes e acessórios artesanais personalizados
              para profissionais da saúde e amantes de papelaria.
              Feito com carinho, pensado só para você. ✨
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={0.5}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm px-8 py-4 shadow-medium"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                <MessageCircle size={18} strokeWidth={2.5} />
                Solicitar orçamento no WhatsApp
              </motion.a>
              <motion.a
                href="#produtos"
                className="btn-secondary text-sm"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                Ver produtos
              </motion.a>
            </motion.div>

            {/* Social proof */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={0.65}
              className="flex items-center gap-6 pt-2"
            >
              <div className="flex -space-x-3">
                {['#F9C5D1','#C9A8E8','#F4A0B8','#D4AF7A'].map((c, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: `linear-gradient(135deg, ${c}, ${c}cc)` }}
                  >
                    {['A','B','C','D'][i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} fill="#D4AF7A" stroke="none" />
                  ))}
                </div>
                <p className="font-body text-xs text-brand-dark/60 mt-0.5">
                  <strong className="text-brand-dark">+200 clientes</strong> satisfeitas
                </p>
              </div>
            </motion.div>
          </div>

          {/* RIGHT — mascot + floating cards */}
          <div className="relative flex items-center justify-center min-h-[480px]">
            {/* Large blurred circle */}
            <div
              className="absolute w-80 h-80 rounded-full blur-3xl opacity-40"
              style={{ background: 'radial-gradient(circle, #E8DAFF 0%, #F9C5D1 100%)' }}
            />

            {/* Main cat */}
            <motion.div
              className="relative z-10 animate-float-gentle"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: 'backOut', delay: 0.3 }}
            >
              <CatMascot size={280} />
            </motion.div>

            {/* Floating product badges */}
            <FloatingBadge
              icon={<Heart size={14} fill="currentColor" />}
              text="Feito à mão com amor"
              color="#F4A0B8"
              delay={1.0}
              className="top-8 left-0 md:-left-8"
            />
            <FloatingBadge
              icon={<Sparkles size={14} />}
              text="100% personalizado"
              color="#C9A8E8"
              delay={1.2}
              className="top-24 right-0 md:-right-8"
            />
            <FloatingBadge
              icon={<Star size={14} fill="currentColor" />}
              text="Qualidade premium"
              color="#D4AF7A"
              delay={1.4}
              className="bottom-20 left-0 md:-left-8"
            />
            <FloatingBadge
              icon={<MessageCircle size={14} />}
              text="Atendimento humanizado"
              color="#B08BD4"
              delay={1.6}
              className="bottom-8 right-0 md:-right-8"
            />

            {/* Decorative circles */}
            <motion.div
              className="absolute w-5 h-5 rounded-full opacity-60"
              style={{ background: '#D4AF7A', top: '12%', right: '15%' }}
              animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
            <motion.div
              className="absolute w-3.5 h-3.5 rounded-full opacity-50"
              style={{ background: '#F9C5D1', bottom: '18%', left: '18%' }}
              animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0.9, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.8 }}
            />
          </div>
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 40 Q360 80 720 40 Q1080 0 1440 40 L1440 80 L0 80 Z" fill="#FFF8F5" />
        </svg>
      </div>
    </section>
  )
}

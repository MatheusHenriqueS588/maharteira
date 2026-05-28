import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageCircle, Sparkles, Heart, Star, ArrowRight } from 'lucide-react'
import CatMascot from './CatMascot'

const WA_LINK = "https://wa.me/5511999999999?text=Ol%C3%A1%2C%20gostaria%20de%20criar%20meu%20pedido%20personalizado%20na%20MAH%20Arteira"

const steps = [
  { num: '01', title: 'Fale comigo',      desc: 'Envie uma mensagem no WhatsApp contando o que você deseja.',       color: '#F9C5D1' },
  { num: '02', title: 'Criamos juntas',   desc: 'Definimos cores, detalhes e personalizações exclusivas para você.', color: '#C9A8E8' },
  { num: '03', title: 'Receba com amor',  desc: 'Seu pedido chega embalado com carinho, pronto para encantar.',     color: '#D4AF7A' },
]

export default function CTASection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(160deg, #3D2545 0%, #5C3A7A 50%, #3D2545 100%)' }} />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #C9A8E8, transparent)' }} />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #F9C5D1, transparent)' }} />
        {/* Dot pattern */}
        <div className="absolute inset-0 pattern-dots opacity-[0.06]" />
      </div>

      {/* Sparkle stars */}
      {[
        { x:'8%',  y:'15%', size:18, color:'#D4AF7A', delay:0.3 },
        { x:'92%', y:'20%', size:14, color:'#F9C5D1', delay:0.8 },
        { x:'5%',  y:'70%', size:12, color:'#C9A8E8', delay:1.3 },
        { x:'95%', y:'65%', size:16, color:'#D4AF7A', delay:0.6 },
        { x:'50%', y:'5%',  size:10, color:'#F9C5D1', delay:1.1 },
      ].map((s, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          style={{ left: s.x, top: s.y }}
          animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.2, 0.8], rotate: [0, 180, 360] }}
          transition={{ delay: s.delay, duration: 3 + i * 0.5, repeat: Infinity }}
        >
          <svg width={s.size} height={s.size} viewBox="0 0 24 24" fill={s.color}>
            <path d="M12 2 L13.5 9.5 L21 11 L13.5 12.5 L12 20 L10.5 12.5 L3 11 L10.5 9.5 Z" />
          </svg>
        </motion.div>
      ))}

      <div ref={ref} className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
                style={{ background: 'rgba(249,197,209,0.15)', border: '1px solid rgba(249,197,209,0.3)' }}>
                <Sparkles size={12} className="text-brand-pink" />
                <span className="font-body text-xs font-semibold text-brand-pink uppercase tracking-widest">
                  Comece agora
                </span>
              </div>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-white leading-tight mb-5">
                Crie seu pedido{' '}
                <span className="italic"
                  style={{
                    background: 'linear-gradient(135deg, #F9C5D1, #C9A8E8)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>
                  personalizado
                </span>
              </h2>
              <p className="font-body text-base text-white/65 leading-relaxed mb-8 max-w-md">
                Cada produto que sai das nossas mãos carrega amor e dedicação.
                Vamos criar algo único e especial exclusivamente para você?
              </p>

              {/* Steps */}
              <div className="flex flex-col gap-4 mb-10">
                {steps.map((step, i) => (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, x: -30 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + i * 0.15, duration: 0.5 }}
                    className="flex items-start gap-4"
                  >
                    <div
                      className="w-10 h-10 rounded-2xl flex items-center justify-center font-display font-bold text-sm flex-shrink-0"
                      style={{ background: `${step.color}22`, border: `1px solid ${step.color}55`, color: step.color }}
                    >
                      {step.num}
                    </div>
                    <div>
                      <p className="font-body font-semibold text-sm text-white leading-none mb-1">
                        {step.title}
                      </p>
                      <p className="font-body text-xs text-white/55 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Main CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-body font-bold text-brand-dark text-sm transition-all duration-300 whatsapp-pulse"
                  style={{
                    background: 'linear-gradient(135deg, #F9C5D1 0%, #C9A8E8 100%)',
                    boxShadow: '0 12px 40px rgba(249,197,209,0.4)',
                  }}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <MessageCircle size={18} strokeWidth={2.5} />
                  Criar Meu Pedido Personalizado
                  <ArrowRight size={16} />
                </motion.a>
              </motion.div>

              {/* Trust signals */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.8 }}
                className="flex items-center gap-6 mt-8"
              >
                {[
                  { icon: Heart, label: 'Feito com amor' },
                  { icon: Star, label: '5★ no WhatsApp' },
                  { icon: Sparkles, label: '100% personalizado' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-1.5">
                    <Icon size={13} className="text-brand-pink" />
                    <span className="font-body text-xs text-white/55">{label}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>

          {/* Right — cat + decorative elements */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, ease: 'backOut', delay: 0.3 }}
            className="flex items-center justify-center relative"
          >
            {/* Glowing circle */}
            <div
              className="absolute w-72 h-72 rounded-full blur-3xl opacity-30"
              style={{ background: 'radial-gradient(circle, #F9C5D1, #C9A8E8)' }}
            />

            {/* Cat with floating elements */}
            <div className="relative animate-float-gentle">
              <CatMascot size={260} />

              {/* Floating chat bubble */}
              <motion.div
                className="absolute -top-4 -right-4 glass-card rounded-2xl rounded-tl-sm px-4 py-3 shadow-glow"
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.9, type: 'spring' }}
                style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.25)' }}
              >
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {[0,0.2,0.4].map((d, i) => (
                      <motion.div key={i}
                        className="w-2 h-2 rounded-full"
                        style={{ background: '#F9C5D1' }}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ delay: d, duration: 0.8, repeat: Infinity }}
                      />
                    ))}
                  </div>
                  <span className="font-body text-xs text-white/80">Digitando...</span>
                </div>
              </motion.div>

              {/* Message bubble */}
              <motion.div
                className="absolute -bottom-2 -left-8 md:-left-16 rounded-2xl px-4 py-3 shadow-strong max-w-[200px]"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 1.1, duration: 0.5 }}
                style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.2)' }}
              >
                <p className="font-body text-xs text-white/80 leading-relaxed">
                  "Olá! Que lindo ficou 😍
                  Mal posso esperar para receber!"
                </p>
                <div className="flex items-center justify-end gap-1 mt-1">
                  <span className="font-body text-[10px] text-white/50">agora mesmo</span>
                  <span className="text-[#25D366] text-xs">✓✓</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

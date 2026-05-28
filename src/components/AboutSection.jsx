import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Heart, Sparkles, Scissors, Users } from 'lucide-react'
import CatMascot from './CatMascot'

const steps = [
  {
    icon: Heart,
    color: '#F4A0B8',
    bg:   'rgba(249,197,209,0.15)',
    title: 'Nasceu do amor',
    text:  'MAH Arteira surgiu da vontade de transformar pequenos detalhes em memórias afetivas. Cada produto carrega a essência de quem o recebe.',
  },
  {
    icon: Scissors,
    color: '#C9A8E8',
    bg:   'rgba(201,168,232,0.15)',
    title: 'Feito à mão',
    text:  'Do corte à finalização, tudo é produzido artesanalmente com materiais premium selecionados a dedo para garantir exclusividade.',
  },
  {
    icon: Users,
    color: '#D4AF7A',
    bg:   'rgba(212,175,122,0.15)',
    title: 'Para quem cuida',
    text:  'Profissionais da saúde merecem reconhecimento e beleza. Criamos peças que expressam identidade, carinho e profissionalismo.',
  },
  {
    icon: Sparkles,
    color: '#B08BD4',
    bg:   'rgba(176,139,212,0.15)',
    title: 'Cada detalhe importa',
    text:  'Bordados, estampas e acabamentos pensados com cuidado. Aqui não existe produto genérico — tudo é criado para ser único como você.',
  },
]

function useScrollInView(threshold = 0.2) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: threshold })
  return { ref, inView }
}

export default function AboutSection() {
  const { ref: sectionRef, inView } = useScrollInView()

  return (
    <section id="sobre" className="relative py-24 md:py-32 bg-brand-cream overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-15 blur-3xl"
          style={{ background: 'radial-gradient(circle, #E8DAFF, transparent)' }}
        />
        <div
          className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #F9C5D1, transparent)' }}
        />
      </div>

      <div ref={sectionRef} className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — visual */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Big circle background */}
            <div
              className="absolute w-80 h-80 rounded-full"
              style={{ background: 'linear-gradient(135deg, rgba(249,197,209,0.25), rgba(201,168,232,0.25))' }}
            />

            {/* Cat mascot */}
            <div className="relative z-10 animate-float-gentle">
              <CatMascot size={240} />
            </div>

            {/* Floating accent — notebook */}
            <motion.div
              className="absolute -top-4 -right-4 md:top-0 md:right-0 glass-card rounded-3xl p-4 shadow-soft"
              initial={{ opacity: 0, rotate: -5 }}
              animate={inView ? { opacity: 1, rotate: -3 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #F9C5D1, #C9A8E8)' }}>
                <Heart size={24} fill="white" stroke="none" />
              </div>
              <p className="font-body text-xs font-semibold text-brand-dark mt-2">Feito com amor</p>
            </motion.div>

            {/* Floating accent — star */}
            <motion.div
              className="absolute bottom-8 -left-4 md:-left-8 glass-card rounded-2xl px-4 py-3 shadow-soft"
              initial={{ opacity: 0, rotate: 5 }}
              animate={inView ? { opacity: 1, rotate: 3 } : {}}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-brand-gold" />
                <div>
                  <p className="font-body text-xs font-bold text-brand-dark">+200</p>
                  <p className="font-body text-[10px] text-brand-dark/60">pedidos entregues</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — content */}
          <div className="flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4"
                style={{ background: 'rgba(201,168,232,0.15)', border: '1px solid rgba(201,168,232,0.3)' }}
              >
                <Sparkles size={12} className="text-brand-violet" />
                <span className="font-body text-xs font-semibold text-brand-violet uppercase tracking-widest">
                  Nossa história
                </span>
              </div>
              <h2 className="section-title mb-4">
                Arte que{' '}
                <span className="italic">transforma</span>
                <br />
                <span className="pink-gradient-text">momentos em memórias</span>
              </h2>
              <p className="section-subtitle">
                A MAH Arteira nasceu do sonho de unir arte, carinho e personalização
                em cada produto. Somos apaixonadas por criar peças que contam histórias
                e fazem as pessoas se sentirem especiais.
              </p>
            </motion.div>

            {/* Steps grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {steps.map((step, i) => {
                const Icon = step.icon
                return (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, y: 24 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.1 * i + 0.3, duration: 0.5 }}
                    className="rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft cursor-default"
                    style={{ background: step.bg, border: `1px solid ${step.color}33` }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                      style={{ background: step.color + '33' }}
                    >
                      <Icon size={20} style={{ color: step.color }} />
                    </div>
                    <h3 className="font-body font-semibold text-sm text-brand-dark mb-1">
                      {step.title}
                    </h3>
                    <p className="font-body text-xs leading-relaxed text-brand-dark/60">
                      {step.text}
                    </p>
                  </motion.div>
                )
              })}
            </div>

            {/* Brand quote */}
            <motion.blockquote
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="relative pl-5 border-l-4 rounded-r-2xl p-4"
              style={{
                borderColor: '#C9A8E8',
                background: 'linear-gradient(90deg, rgba(201,168,232,0.08), transparent)',
              }}
            >
              <p className="font-accent text-lg text-brand-violet italic leading-relaxed">
                "Cada ponto bordado, cada letra gravada e cada cor escolhida carrega
                um pedacinho de afeto."
              </p>
              <footer className="font-body text-xs text-brand-dark/50 mt-2 not-italic">
                — Maísa Henrique, fundadora da MAH Arteira
              </footer>
            </motion.blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}

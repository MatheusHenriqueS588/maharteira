import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight, Heart } from 'lucide-react'

const testimonials = [
  {
    name: 'Ana Carolina Ribeiro',
    role: 'Enfermeira • UTI Neonatal',
    avatar: '#F9C5D1',
    initials: 'AC',
    rating: 5,
    product: 'Kit Papelaria + Uniforme',
    text: 'A MAH Arteira transformou meu dia a dia! O uniforme bordado com meu nome chegou perfeito e o kit de papelaria é tudo que eu precisava para organizar minha rotina. A atenção ao detalhe é impressionante. Já indiquei para todas as colegas!',
    date: 'Janeiro 2025',
    highlight: 'Atenção ao detalhe é impressionante',
  },
  {
    name: 'Juliana Mendes',
    role: 'Médica Pediatra',
    avatar: '#C9A8E8',
    initials: 'JM',
    rating: 5,
    product: 'Gorro Cirúrgico Personalizado',
    text: 'Pedi 3 gorros para usar na cirurgia e cada um é uma obra de arte! O tecido é macio, o bordado ficou lindo e o tamanho ficou perfeito. O atendimento foi super humanizado, senti que a Maísa realmente se importou com o que eu queria.',
    date: 'Fevereiro 2025',
    highlight: 'O atendimento foi super humanizado',
  },
  {
    name: 'Fernanda Alves',
    role: 'Técnica de Enfermagem',
    avatar: '#F4A0B8',
    initials: 'FA',
    rating: 5,
    product: 'Canetas Personalizadas',
    text: 'Presenteei toda a minha equipe com canetas personalizadas no dia dos profissionais da saúde e foi um sucesso! As canetas são lindas, escrevem muito bem e o acabamento é premium. Valeu cada centavo investido. Obrigada, Maísa!',
    date: 'Março 2025',
    highlight: 'Foi um sucesso! As canetas são lindas',
  },
  {
    name: 'Camila Souza',
    role: 'Enfermeira Obstétrica',
    avatar: '#D4AF7A',
    initials: 'CS',
    rating: 5,
    product: 'Bandana + Kit Papelaria',
    text: 'Estou apaixonada! A bandana com minha estampa favorita chegou em uma embalagem tão especial que quase não quis abrir. Parece um presente luxuoso. A qualidade do material superou minhas expectativas. Com certeza vou pedir mais!',
    date: 'Março 2025',
    highlight: 'Parece um presente luxuoso',
  },
  {
    name: 'Priscila Torres',
    role: 'Enfermeira da Estratégia Saúde',
    avatar: '#B08BD4',
    initials: 'PT',
    rating: 5,
    product: 'Uniforme Completo Bordado',
    text: 'Nunca imaginei que um jaleco poderia me fazer tão feliz! Bordaram meu nome e o símbolo da enfermagem de um jeito tão elegante. Todos os dias no trabalho recebo elogios. A MAH Arteira é a melhor escolha para profissionais da saúde!',
    date: 'Abril 2025',
    highlight: 'Todos os dias recebo elogios',
  },
  {
    name: 'Letícia Carvalho',
    role: 'Nutricionista Clínica',
    avatar: '#F9C5D1',
    initials: 'LC',
    rating: 5,
    product: 'Kit Papelaria Completo',
    text: 'Pedi um kit de papelaria personalizado para meu consultório e ficou perfeito! As cores combinam exatamente com minha identidade visual, as fontes são elegantes e a qualidade dos materiais é excepcional. Atendimento rápido e muito carinhoso!',
    date: 'Abril 2025',
    highlight: 'Ficou perfeito! Atendimento muito carinhoso',
  },
]

export default function TestimonialsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent(c => (c + 1) % testimonials.length)
  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)

  const visibleOnMobile = [testimonials[current]]
  const visibleOnDesktop = [
    testimonials[current],
    testimonials[(current + 1) % testimonials.length],
    testimonials[(current + 2) % testimonials.length],
  ]

  return (
    <section id="depoimentos" className="relative py-24 md:py-32 overflow-hidden bg-brand-cream">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-64 opacity-30"
          style={{ background: 'linear-gradient(180deg, rgba(232,218,255,0.3), transparent)' }} />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4"
            style={{ background: 'rgba(212,175,122,0.12)', border: '1px solid rgba(212,175,122,0.3)' }}>
            <Heart size={12} className="text-brand-gold" fill="currentColor" />
            <span className="font-body text-xs font-semibold uppercase tracking-widest"
              style={{ color: '#B8922B' }}>
              Depoimentos reais
            </span>
          </div>
          <h2 className="section-title mb-4">
            Quem recebeu,{' '}
            <span className="pink-gradient-text italic">amou</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            As palavras das nossas clientes são nossa maior recompensa.
            Cada sorriso que geramos é o motivo de continuarmos criando.
          </p>
        </motion.div>

        {/* Testimonial carousel — desktop shows 3, mobile shows 1 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {/* Desktop grid */}
          <div className="hidden md:grid grid-cols-3 gap-6">
            <AnimatePresence mode="wait">
              {visibleOnDesktop.map((t, i) => (
                <motion.div
                  key={`${current}-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className={`relative rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-medium ${
                    i === 0 ? 'ring-2 ring-brand-purple/30' : ''
                  }`}
                  style={{
                    background: 'white',
                    boxShadow: '0 4px 30px rgba(201,168,232,0.12)',
                  }}
                >
                  <TestimonialCard testimonial={t} featured={i === 0} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Mobile single card */}
          <div className="md:hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="rounded-3xl p-7 bg-white"
                style={{ boxShadow: '0 4px 30px rgba(201,168,232,0.12)' }}
              >
                <TestimonialCard testimonial={testimonials[current]} featured />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:shadow-soft hover:-translate-y-0.5"
              style={{ background: 'white', border: '1.5px solid rgba(201,168,232,0.4)' }}
            >
              <ChevronLeft size={18} className="text-brand-violet" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === current ? '24px' : '8px',
                    height: '8px',
                    background: i === current
                      ? 'linear-gradient(90deg, #C9A8E8, #F4A0B8)'
                      : 'rgba(201,168,232,0.3)',
                  }}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:shadow-soft hover:-translate-y-0.5"
              style={{ background: 'white', border: '1.5px solid rgba(201,168,232,0.4)' }}
            >
              <ChevronRight size={18} className="text-brand-violet" />
            </button>
          </div>
        </motion.div>

        {/* Summary stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-14 py-8 rounded-3xl"
          style={{ background: 'linear-gradient(135deg, rgba(249,197,209,0.15), rgba(201,168,232,0.15))' }}
        >
          {[
            { value: '5.0', label: 'Avaliação média', icon: '⭐' },
            { value: '100%', label: 'Clientes satisfeitas', icon: '💖' },
            { value: '+200', label: 'Avaliações recebidas', icon: '✍️' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="font-display font-bold text-3xl text-brand-dark">{stat.value}</div>
              <div className="font-body text-sm text-brand-dark/60 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function TestimonialCard({ testimonial: t, featured }) {
  return (
    <>
      {/* Quote icon */}
      <div className="flex items-start justify-between mb-4">
        <Quote size={28} className="text-brand-lavender" fill="currentColor" />
        {featured && (
          <span className="font-body text-[10px] font-bold px-2.5 py-1 rounded-full"
            style={{ background: 'rgba(201,168,232,0.15)', color: '#B08BD4' }}>
            ✨ Em destaque
          </span>
        )}
      </div>

      {/* Highlight */}
      <p
        className="font-display font-semibold text-base leading-snug mb-3 italic"
        style={{ color: '#B08BD4' }}
      >
        "{t.highlight}"
      </p>

      {/* Full text */}
      <p className="font-body text-sm text-brand-dark/65 leading-relaxed mb-5">
        {t.text}
      </p>

      {/* Product tag */}
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-5"
        style={{ background: 'rgba(201,168,232,0.1)', border: '1px solid rgba(201,168,232,0.2)' }}>
        <span className="text-xs">🎀</span>
        <span className="font-body text-[11px] font-medium text-brand-violet">{t.product}</span>
      </div>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-brand-lavender/40">
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center font-body font-bold text-white text-sm flex-shrink-0"
          style={{ background: `linear-gradient(135deg, ${t.avatar}, ${t.avatar}cc)` }}
        >
          {t.initials}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-body font-semibold text-sm text-brand-dark leading-none mb-0.5 truncate">
            {t.name}
          </p>
          <p className="font-body text-xs text-brand-dark/50 truncate">{t.role}</p>
        </div>
        <div className="text-right flex-shrink-0">
          <StarRating rating={t.rating} />
          <p className="font-body text-[10px] text-brand-dark/40 mt-1">{t.date}</p>
        </div>
      </div>
    </>
  )
}

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={13} fill={i < rating ? '#D4AF7A' : '#E8DAFF'} stroke="none" />
      ))}
    </div>
  )
}

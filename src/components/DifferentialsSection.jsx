import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Sparkles, Heart, Package, Users, Truck, Award, Paintbrush, MessageCircle } from 'lucide-react'

const differentials = [
  {
    icon: Paintbrush,
    title: 'Personalização exclusiva',
    description: 'Cada produto é único. Escolha cores, fontes, bordados e elementos que refletem sua personalidade.',
    color: '#C9A8E8',
    bg:    'linear-gradient(135deg, rgba(201,168,232,0.12), rgba(249,197,209,0.08))',
    border: 'rgba(201,168,232,0.3)',
  },
  {
    icon: Award,
    title: 'Materiais premium',
    description: 'Selecionamos tecidos, papéis e insumos de primeira linha para garantir qualidade em cada detalhe.',
    color: '#D4AF7A',
    bg:    'linear-gradient(135deg, rgba(212,175,122,0.12), rgba(249,197,209,0.08))',
    border: 'rgba(212,175,122,0.3)',
  },
  {
    icon: Heart,
    title: 'Produção artesanal',
    description: 'Cada peça passa por nossas mãos com carinho e atenção. Nenhum produto é fabricado em série.',
    color: '#F4A0B8',
    bg:    'linear-gradient(135deg, rgba(244,160,184,0.12), rgba(201,168,232,0.08))',
    border: 'rgba(244,160,184,0.3)',
  },
  {
    icon: Users,
    title: 'Atendimento humanizado',
    description: 'Conversamos diretamente com você para entender seus desejos e criar algo que supere expectativas.',
    color: '#B08BD4',
    bg:    'linear-gradient(135deg, rgba(176,139,212,0.12), rgba(249,197,209,0.08))',
    border: 'rgba(176,139,212,0.3)',
  },
  {
    icon: Package,
    title: 'Embalagem especial',
    description: 'Cada pedido é embalado com cuidado e carinho, pronto para presentear ou usar com orgulho.',
    color: '#C9A8E8',
    bg:    'linear-gradient(135deg, rgba(201,168,232,0.12), rgba(212,175,122,0.08))',
    border: 'rgba(201,168,232,0.3)',
  },
  {
    icon: Truck,
    title: 'Entrega confiável',
    description: 'Enviamos com segurança para todo o Brasil. Acompanhe seu pedido e receba no conforto de casa.',
    color: '#F4A0B8',
    bg:    'linear-gradient(135deg, rgba(244,160,184,0.12), rgba(176,139,212,0.08))',
    border: 'rgba(244,160,184,0.3)',
  },
]

const stats = [
  { number: '+200', label: 'Clientes felizes',     color: '#C9A8E8' },
  { number: '+500', label: 'Produtos entregues',   color: '#F4A0B8' },
  { number: '5★',  label: 'Avaliação média',       color: '#D4AF7A' },
  { number: '2h',  label: 'Resposta média',        color: '#B08BD4' },
]

export default function DifferentialsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-brand-cream">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-15 blur-3xl"
          style={{ background: 'radial-gradient(circle, #C9A8E8, transparent)' }} />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #F9C5D1, transparent)' }} />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4"
            style={{ background: 'rgba(212,175,122,0.12)', border: '1px solid rgba(212,175,122,0.3)' }}>
            <Sparkles size={12} className="text-brand-gold" />
            <span className="font-body text-xs font-semibold uppercase tracking-widest"
              style={{ color: '#B8922B' }}>
              Por que escolher a MAH
            </span>
          </div>
          <h2 className="section-title mb-4">
            O que nos torna{' '}
            <span className="italic font-display">especiais</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Não somos apenas uma loja — somos parceiras na sua história.
            Cada detalhe é pensado para fazer você se sentir única.
          </p>
        </motion.div>

        {/* Differentials grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {differentials.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group rounded-3xl p-7 transition-all duration-400 hover:-translate-y-2 hover:shadow-medium cursor-default"
                style={{ background: item.bg, border: `1px solid ${item.border}` }}
              >
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${item.color}22` }}
                >
                  <Icon size={26} style={{ color: item.color }} strokeWidth={1.8} />
                </div>

                <h3 className="font-display font-bold text-lg text-brand-dark mb-2">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-brand-dark/60 leading-relaxed">
                  {item.description}
                </p>

                {/* Hover accent line */}
                <div
                  className="mt-5 h-0.5 rounded-full w-0 group-hover:w-full transition-all duration-500"
                  style={{ background: `linear-gradient(90deg, ${item.color}, transparent)` }}
                />
              </motion.div>
            )
          })}
        </div>

        {/* Stats banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="rounded-3xl p-8 md:p-12"
          style={{
            background: 'linear-gradient(135deg, #3D2545 0%, #5C3A7A 100%)',
            boxShadow: '0 20px 60px rgba(61,37,69,0.3)',
          }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + i * 0.1, duration: 0.5, type: 'spring' }}
                className="text-center"
              >
                <div
                  className="font-display font-bold text-4xl md:text-5xl mb-1"
                  style={{ color: stat.color }}
                >
                  {stat.number}
                </div>
                <p className="font-body text-sm text-white/60">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="font-accent text-2xl text-white/80 italic mb-6">
              "Sua satisfação é nossa maior conquista 🎀"
            </p>
            <motion.a
              href="https://wa.me/5511999999999?text=Ol%C3%A1%2C%20gostaria%20de%20um%20or%C3%A7amento%20personalizado%20da%20MAH%20Arteira"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-body font-semibold text-sm text-brand-dark transition-all duration-300 hover:-translate-y-1"
              style={{
                background: 'linear-gradient(135deg, #F9C5D1, #C9A8E8)',
                boxShadow: '0 8px 30px rgba(249,197,209,0.4)',
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <MessageCircle size={17} strokeWidth={2.5} />
              Começar meu pedido agora
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

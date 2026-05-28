import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageCircle, ArrowRight } from 'lucide-react'

const WA_LINK = "https://wa.me/5511999999999?text=Ol%C3%A1%2C%20gostaria%20de%20um%20or%C3%A7amento%20personalizado%20da%20MAH%20Arteira"

const products = [
  {
    id: 1,
    title: 'Kit de Papelaria',
    subtitle: 'Personalizado',
    description: 'Cadernos, blocos, etiquetas e acessórios de escrita com o seu nome e identidade. Conjunto exclusivo e artesanal para o seu dia a dia.',
    tag: '✨ Mais pedido',
    tagColor: '#D4AF7A',
    tagBg: 'rgba(212,175,122,0.15)',
    gradient: 'linear-gradient(135deg, #FFF0F8 0%, #F0E8FF 100%)',
    border: 'rgba(201,168,232,0.3)',
    accentColor: '#C9A8E8',
    illustration: (
      <svg viewBox="0 0 120 120" className="w-full h-full">
        <defs>
          <linearGradient id="nb1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F9C5D1"/>
            <stop offset="100%" stopColor="#C9A8E8"/>
          </linearGradient>
        </defs>
        {/* Notebook stack */}
        <rect x="20" y="55" width="70" height="52" rx="5" fill="#E8DAFF" />
        <rect x="22" y="45" width="66" height="52" rx="5" fill="#F9C5D1" />
        <rect x="24" y="36" width="62" height="52" rx="5" fill="url(#nb1)" />
        {/* Lines on top notebook */}
        <line x1="34" y1="52" x2="76" y2="52" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.7"/>
        <line x1="34" y1="58" x2="72" y2="58" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
        <line x1="34" y1="64" x2="68" y2="64" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
        {/* Pen */}
        <rect x="82" y="22" width="8" height="50" rx="4" fill="#D4AF7A" transform="rotate(20 82 22)"/>
        <polygon points="86,72 82,80 90,80" fill="#B8922B" transform="rotate(20 86 72)"/>
        {/* Star */}
        <path d="M28 30 L30 24 L32 30 L38 32 L32 34 L30 40 L28 34 L22 32 Z" fill="#D4AF7A" />
        {/* Heart */}
        <path d="M88 18 Q88 14 84 14 Q80 14 80 18 Q80 22 88 26 Q96 22 96 18 Q96 14 92 14 Q88 14 88 18 Z" fill="#F9C5D1" opacity="0.8"/>
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Uniforme de Enfermagem',
    subtitle: 'Bordado e personalizado',
    description: 'Jaleco, scrub e uniforme com bordado do seu nome e especialidade. Tecidos premium, corte confortável e identidade única.',
    tag: '🏥 Para saúde',
    tagColor: '#B08BD4',
    tagBg: 'rgba(176,139,212,0.15)',
    gradient: 'linear-gradient(135deg, #F0E8FF 0%, #FFE8F0 100%)',
    border: 'rgba(176,139,212,0.3)',
    accentColor: '#B08BD4',
    illustration: (
      <svg viewBox="0 0 120 120" className="w-full h-full">
        <defs>
          <linearGradient id="uf1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C9A8E8"/>
            <stop offset="100%" stopColor="#F9C5D1"/>
          </linearGradient>
        </defs>
        {/* Body/scrub shape */}
        <path d="M35 40 L30 30 L45 25 L55 35 L65 25 L80 30 L75 40 L78 90 L42 90 Z" fill="url(#uf1)" />
        {/* V-neck */}
        <path d="M45 25 L55 42 L65 25" stroke="white" strokeWidth="2" fill="none" />
        {/* Pocket */}
        <rect x="42" y="55" width="20" height="14" rx="3" fill="rgba(255,255,255,0.4)" stroke="white" strokeWidth="1"/>
        {/* Cross / health symbol */}
        <rect x="49" y="57" width="6" height="10" rx="1" fill="white" opacity="0.8" />
        <rect x="46" y="60" width="12" height="4" rx="1" fill="white" opacity="0.8" />
        {/* Sleeves */}
        <path d="M35 40 L20 60 L30 62 L42 44" fill="#B08BD4" opacity="0.6" />
        <path d="M75 40 L90 60 L80 62 L68 44" fill="#B08BD4" opacity="0.6" />
        {/* Name tag */}
        <rect x="56" y="44" width="20" height="9" rx="2" fill="#D4AF7A" opacity="0.9"/>
        <line x1="59" y1="47" x2="73" y2="47" stroke="white" strokeWidth="1" strokeLinecap="round"/>
        <line x1="59" y1="50" x2="70" y2="50" stroke="white" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Caneta Personalizada',
    subtitle: 'Gravada e exclusiva',
    description: 'Canetas com nome, cargo ou mensagem especial gravados. Acabamento premium, tinta suave e detalhes artísticos irresistíveis.',
    tag: '🖊️ Presenteie',
    tagColor: '#F4A0B8',
    tagBg: 'rgba(244,160,184,0.15)',
    gradient: 'linear-gradient(135deg, #FFE8F2 0%, #EEE8FF 100%)',
    border: 'rgba(249,197,209,0.4)',
    accentColor: '#F4A0B8',
    illustration: (
      <svg viewBox="0 0 120 120" className="w-full h-full">
        <defs>
          <linearGradient id="pen1" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C9A8E8"/>
            <stop offset="50%" stopColor="#F9C5D1"/>
            <stop offset="100%" stopColor="#D4AF7A"/>
          </linearGradient>
          <linearGradient id="pen2" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B08BD4"/>
            <stop offset="100%" stopColor="#F4A0B8"/>
          </linearGradient>
        </defs>
        {/* Pen 1 */}
        <rect x="50" y="15" width="10" height="70" rx="5" fill="url(#pen1)" transform="rotate(-15 55 50)"/>
        <polygon points="50,85 55,95 60,85" fill="#B8922B" transform="rotate(-15 55 90)"/>
        <rect x="50" y="15" width="10" height="8" rx="4" fill="white" opacity="0.5" transform="rotate(-15 55 19)"/>
        {/* Pen 2 */}
        <rect x="62" y="20" width="9" height="65" rx="4.5" fill="url(#pen2)" transform="rotate(10 66 52)"/>
        <polygon points="62,85 66.5,95 71,85" fill="#3D2545" opacity="0.5" transform="rotate(10 66 90)"/>
        <rect x="62" y="20" width="9" height="7" rx="3.5" fill="white" opacity="0.5" transform="rotate(10 66 24)"/>
        {/* Sparkles */}
        <path d="M30 35 L32 29 L34 35 L40 37 L34 39 L32 45 L30 39 L24 37 Z" fill="#D4AF7A" opacity="0.8"/>
        <path d="M84 28 L85.5 23 L87 28 L92 29.5 L87 31 L85.5 36 L84 31 L79 29.5 Z" fill="#C9A8E8" opacity="0.8"/>
        {/* Flowers */}
        <circle cx="30" cy="80" r="4" fill="#F9C5D1" />
        <circle cx="38" cy="75" r="3" fill="#C9A8E8" opacity="0.6"/>
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Gorro Cirúrgico',
    subtitle: 'Estampado e bordado',
    description: 'Gorros confortáveis com estampas exclusivas e opção de bordado com seu nome. Tecido respirável, elástico ajustável e muito estilo.',
    tag: '🎀 Favorito',
    tagColor: '#C9A8E8',
    tagBg: 'rgba(201,168,232,0.15)',
    gradient: 'linear-gradient(135deg, #F8EEFF 0%, #FFF0F6 100%)',
    border: 'rgba(201,168,232,0.3)',
    accentColor: '#C9A8E8',
    illustration: (
      <svg viewBox="0 0 120 120" className="w-full h-full">
        <defs>
          <linearGradient id="cap1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8DAFF"/>
            <stop offset="100%" stopColor="#F9C5D1"/>
          </linearGradient>
        </defs>
        {/* Cap main shape */}
        <path d="M25 65 Q25 35 60 30 Q95 35 95 65 L90 80 L30 80 Z" fill="url(#cap1)" />
        {/* Band at bottom */}
        <rect x="22" y="75" width="76" height="12" rx="6" fill="#C9A8E8" />
        {/* Tie straps */}
        <path d="M22 81 Q10 88 12 95 Q14 100 22 96" stroke="#B08BD4" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M98 81 Q110 88 108 95 Q106 100 98 96" stroke="#B08BD4" strokeWidth="4" fill="none" strokeLinecap="round" />
        {/* Floral pattern on cap */}
        <circle cx="45" cy="50" r="5" fill="rgba(255,255,255,0.5)" />
        <circle cx="60" cy="42" r="4" fill="rgba(244,160,184,0.6)" />
        <circle cx="75" cy="52" r="5" fill="rgba(255,255,255,0.4)" />
        <path d="M45 50 Q50 45 55 50 Q50 55 45 50" fill="#F4A0B8" opacity="0.7"/>
        <path d="M60 42 Q65 37 70 42 Q65 47 60 42" fill="#F9C5D1" opacity="0.7"/>
        {/* Bow on back */}
        <path d="M56 78 Q50 72 44 76 Q50 82 56 78 Z" fill="#F4A0B8"/>
        <path d="M64 78 Q70 72 76 76 Q70 82 64 78 Z" fill="#F4A0B8"/>
        <circle cx="60" cy="78" r="4" fill="#D4AF7A"/>
      </svg>
    ),
  },
  {
    id: 5,
    title: 'Bandana Personalizada',
    subtitle: 'Estilo e proteção',
    description: 'Bandanas com estampas únicas, bordados personalizados e tecido de alta qualidade. Perfeitas para profissionais da saúde e uso diário.',
    tag: '🌸 Novo',
    tagColor: '#F4A0B8',
    tagBg: 'rgba(244,160,184,0.15)',
    gradient: 'linear-gradient(135deg, #FFF4F8 0%, #F0EEFF 100%)',
    border: 'rgba(249,197,209,0.35)',
    accentColor: '#F4A0B8',
    illustration: (
      <svg viewBox="0 0 120 120" className="w-full h-full">
        <defs>
          <linearGradient id="ban1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F9C5D1"/>
            <stop offset="100%" stopColor="#C9A8E8"/>
          </linearGradient>
        </defs>
        {/* Bandana folded triangle */}
        <path d="M15 35 L105 35 L60 90 Z" fill="url(#ban1)" />
        {/* Top folded edge */}
        <rect x="10" y="28" width="100" height="14" rx="7" fill="#E8DAFF" />
        {/* Pattern dots on bandana */}
        <circle cx="40" cy="55" r="3" fill="rgba(255,255,255,0.5)" />
        <circle cx="55" cy="65" r="3" fill="rgba(255,255,255,0.5)" />
        <circle cx="70" cy="55" r="3" fill="rgba(255,255,255,0.5)" />
        <circle cx="60" cy="48" r="2.5" fill="rgba(255,255,255,0.4)" />
        <circle cx="48" cy="72" r="2" fill="rgba(255,255,255,0.4)" />
        <circle cx="72" cy="68" r="2" fill="rgba(255,255,255,0.4)" />
        {/* Tie ends */}
        <path d="M10 35 Q0 45 5 55 Q8 58 12 52 L15 35" fill="#C9A8E8" opacity="0.7"/>
        <path d="M110 35 Q120 45 115 55 Q112 58 108 52 L105 35" fill="#C9A8E8" opacity="0.7"/>
        {/* Stars */}
        <path d="M58 52 L60 46 L62 52 L68 54 L62 56 L60 62 L58 56 L52 54 Z" fill="white" opacity="0.7"/>
      </svg>
    ),
  },
]

export default function ProductsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section id="produtos" className="relative py-24 md:py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FFF8F5 0%, #F0E8FF 50%, #FFF8F5 100%)' }}>
      {/* Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #F9C5D1, transparent)' }} />
        <div className="absolute bottom-20 right-10 w-72 h-72 rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #C9A8E8, transparent)' }} />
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
            style={{ background: 'rgba(201,168,232,0.15)', border: '1px solid rgba(201,168,232,0.3)' }}>
            <span className="text-sm">🎀</span>
            <span className="font-body text-xs font-semibold text-brand-violet uppercase tracking-widest">
              Nossos produtos
            </span>
          </div>
          <h2 className="section-title mb-4">
            Criações feitas com{' '}
            <span className="pink-gradient-text italic">dedicação</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Cada produto é pensado nos mínimos detalhes para que você se sinta
            única e representada em tudo que usa.
          </p>
        </motion.div>

        {/* Products grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6, ease: 'easeOut' }}
              className="card-product group"
              style={{ background: product.gradient, borderColor: product.border }}
            >
              {/* Illustration */}
              <div className="relative h-48 overflow-hidden rounded-t-3xl flex items-center justify-center p-6">
                <div className="absolute inset-0"
                  style={{ background: 'linear-gradient(180deg, transparent 60%, rgba(255,255,255,0.3))' }} />
                <div className="w-full h-full max-w-[160px] max-h-[160px] drop-shadow-lg
                  transition-transform duration-500 group-hover:scale-110">
                  {product.illustration}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Tag */}
                <span
                  className="inline-flex items-center text-xs font-semibold font-body px-3 py-1 rounded-full mb-3"
                  style={{ color: product.tagColor, background: product.tagBg }}
                >
                  {product.tag}
                </span>

                <h3 className="font-display font-bold text-lg text-brand-dark leading-tight mb-0.5">
                  {product.title}
                </h3>
                <p className="font-body text-xs font-semibold mb-3"
                  style={{ color: product.accentColor }}>
                  {product.subtitle}
                </p>
                <p className="font-body text-sm text-brand-dark/60 leading-relaxed mb-5">
                  {product.description}
                </p>

                {/* CTA */}
                <motion.a
                  href={`${WA_LINK}%20-%20${encodeURIComponent(product.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl font-body text-sm font-semibold text-white transition-all duration-300"
                  style={{ background: `linear-gradient(135deg, ${product.accentColor}, #F4A0B8)` }}
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <MessageCircle size={15} strokeWidth={2.5} />
                  Quero esse produto
                  <ArrowRight size={14} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-center mt-14"
        >
          <p className="font-body text-sm text-brand-dark/60 mb-4">
            Não encontrou o que procura? Podemos criar algo totalmente exclusivo para você!
          </p>
          <motion.a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <MessageCircle size={17} />
            Solicitar produto personalizado
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { X, ZoomIn, Heart, Sparkles } from 'lucide-react'

const galleryItems = [
  {
    id: 1,
    category: 'Papelaria',
    title: 'Kit Papelaria Rosas',
    likes: 48,
    cols: 'col-span-1 row-span-2',
    gradient: 'linear-gradient(145deg, #F9C5D1 0%, #E8DAFF 100%)',
    illustration: (
      <svg viewBox="0 0 160 240" className="w-full h-full">
        <defs>
          <linearGradient id="g1a" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F9C5D1"/>
            <stop offset="100%" stopColor="#C9A8E8"/>
          </linearGradient>
        </defs>
        {/* Notebook back */}
        <rect x="25" y="120" width="100" height="100" rx="8" fill="#E8DAFF"/>
        {/* Notebook mid */}
        <rect x="20" y="105" width="100" height="100" rx="8" fill="#F9C5D1"/>
        {/* Notebook front */}
        <rect x="15" y="90" width="100" height="100" rx="8" fill="url(#g1a)"/>
        {/* Spiral */}
        {[0,1,2,3,4,5].map(i => (
          <ellipse key={i} cx="20" cy={100 + i*16} rx="5" ry="4" fill="white" opacity="0.7"/>
        ))}
        {/* Lines */}
        <line x1="30" y1="108" x2="105" y2="108" stroke="white" strokeWidth="1.5" opacity="0.5"/>
        <line x1="30" y1="118" x2="100" y2="118" stroke="white" strokeWidth="1.5" opacity="0.4"/>
        <line x1="30" y1="128" x2="95" y2="128" stroke="white" strokeWidth="1.5" opacity="0.3"/>
        {/* Rose decoration */}
        <circle cx="80" cy="145" r="18" fill="rgba(255,255,255,0.3)"/>
        <path d="M80 135 Q75 128 70 135 Q68 140 75 143 Q80 145 85 143 Q92 140 90 135 Q85 128 80 135 Z" fill="#F4A0B8"/>
        <path d="M80 145 Q73 148 72 154 Q73 160 80 158 Q87 160 88 154 Q87 148 80 145 Z" fill="#F4A0B8" opacity="0.8"/>
        {/* Pens */}
        <rect x="118" y="88" width="8" height="70" rx="4" fill="#D4AF7A"/>
        <rect x="130" y="95" width="7" height="65" rx="3.5" fill="#C9A8E8"/>
        <polygon points="118,158 122,170 126,158" fill="#B8922B"/>
        <polygon points="130,160 133.5,172 137,160" fill="#9B7ABB"/>
        {/* Star */}
        <path d="M128 78 L130 72 L132 78 L138 80 L132 82 L130 88 L128 82 L122 80 Z" fill="#D4AF7A"/>
        {/* Sticker hearts */}
        <path d="M40 75 Q40 70 36 70 Q32 70 32 74 Q32 78 40 82 Q48 78 48 74 Q48 70 44 70 Q40 70 40 75 Z" fill="#F9C5D1" opacity="0.8"/>
      </svg>
    ),
  },
  {
    id: 2,
    category: 'Uniformes',
    title: 'Jaleco Bordado Lilás',
    likes: 63,
    cols: 'col-span-1 row-span-1',
    gradient: 'linear-gradient(145deg, #E8DAFF 0%, #F9C5D1 100%)',
    illustration: (
      <svg viewBox="0 0 160 160" className="w-full h-full">
        <defs>
          <linearGradient id="g2a" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C9A8E8"/>
            <stop offset="100%" stopColor="#F4A0B8"/>
          </linearGradient>
        </defs>
        <path d="M40 50 L30 35 L55 28 L65 45 L75 28 L100 35 L90 50 L92 130 L38 130 Z" fill="url(#g2a)"/>
        <path d="M55 28 L65 50 L75 28" stroke="white" strokeWidth="2" fill="none"/>
        <rect x="48" y="75" width="24" height="16" rx="3" fill="rgba(255,255,255,0.4)" stroke="white" strokeWidth="1"/>
        <rect x="54" y="77" width="5" height="12" rx="1" fill="white" opacity="0.8"/>
        <rect x="50" y="81" width="13" height="4" rx="1" fill="white" opacity="0.8"/>
        <path d="M40 50 L22 72 L32 75 L46 56" fill="#9B7ABB" opacity="0.7"/>
        <path d="M90 50 L108 72 L98 75 L84 56" fill="#9B7ABB" opacity="0.7"/>
        <rect x="66" y="56" width="22" height="10" rx="3" fill="#D4AF7A" opacity="0.9"/>
        <line x1="69" y1="59" x2="85" y2="59" stroke="white" strokeWidth="1" strokeLinecap="round"/>
        <line x1="69" y1="63" x2="82" y2="63" stroke="white" strokeWidth="1" strokeLinecap="round"/>
        <path d="M24 28 L26 22 L28 28 L34 30 L28 32 L26 38 L24 32 L18 30 Z" fill="#D4AF7A"/>
      </svg>
    ),
  },
  {
    id: 3,
    category: 'Gorros',
    title: 'Gorro Floral Premium',
    likes: 91,
    cols: 'col-span-1 row-span-1',
    gradient: 'linear-gradient(145deg, #FFF0F6 0%, #EDE0FF 100%)',
    illustration: (
      <svg viewBox="0 0 160 160" className="w-full h-full">
        <defs>
          <linearGradient id="g3a" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8DAFF"/>
            <stop offset="100%" stopColor="#F9C5D1"/>
          </linearGradient>
        </defs>
        <path d="M25 82 Q25 45 80 38 Q135 45 135 82 L128 102 L32 102 Z" fill="url(#g3a)"/>
        <rect x="22" y="97" width="116" height="16" rx="8" fill="#C9A8E8"/>
        <path d="M22 105 Q10 112 12 122 Q14 130 22 125" stroke="#B08BD4" strokeWidth="5" fill="none" strokeLinecap="round"/>
        <path d="M138 105 Q150 112 148 122 Q146 130 138 125" stroke="#B08BD4" strokeWidth="5" fill="none" strokeLinecap="round"/>
        {/* Floral pattern */}
        {[[50,60],[80,52],[110,60],[65,74],[95,72]].map(([x,y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="6" fill="rgba(255,255,255,0.4)"/>
            <circle cx={x} cy={y} r="3" fill="#F4A0B8" opacity="0.8"/>
          </g>
        ))}
        {/* Bow */}
        <path d="M68 100 Q58 92 50 97 Q58 104 68 100 Z" fill="#F4A0B8"/>
        <path d="M92 100 Q102 92 110 97 Q102 104 92 100 Z" fill="#F4A0B8"/>
        <circle cx="80" cy="100" r="5" fill="#D4AF7A"/>
        <path d="M74 28 L76 22 L78 28 L84 30 L78 32 L76 38 L74 32 L68 30 Z" fill="#D4AF7A"/>
      </svg>
    ),
  },
  {
    id: 4,
    category: 'Canetas',
    title: 'Set de Canetas Personalizadas',
    likes: 77,
    cols: 'col-span-2 row-span-1',
    gradient: 'linear-gradient(145deg, #FFF4F8 0%, #F0EEFF 100%)',
    illustration: (
      <svg viewBox="0 0 320 160" className="w-full h-full">
        <defs>
          <linearGradient id="g4a" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C9A8E8"/>
            <stop offset="100%" stopColor="#F9C5D1"/>
          </linearGradient>
          <linearGradient id="g4b" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F4A0B8"/>
            <stop offset="100%" stopColor="#D4AF7A"/>
          </linearGradient>
          <linearGradient id="g4c" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B08BD4"/>
            <stop offset="100%" stopColor="#C9A8E8"/>
          </linearGradient>
        </defs>
        {/* 5 pens */}
        {[
          { x:50,  color:'g4a', tip:'#B8922B' },
          { x:90,  color:'g4b', tip:'#C9A8E8' },
          { x:130, color:'g4a', tip:'#F4A0B8' },
          { x:170, color:'g4c', tip:'#D4AF7A' },
          { x:210, color:'g4b', tip:'#B08BD4' },
        ].map((pen, i) => (
          <g key={i} transform={`rotate(${(i-2)*8} ${pen.x+5} 80)`}>
            <rect x={pen.x} y="25" width="10" height="90" rx="5" fill={`url(#${pen.color})`}/>
            <polygon points={`${pen.x},115 ${pen.x+5},130 ${pen.x+10},115`} fill={pen.tip}/>
            <rect x={pen.x} y="25" width="10" height="10" rx="4" fill="rgba(255,255,255,0.5)"/>
          </g>
        ))}
        {/* Decorations */}
        <path d="M260 40 L262 34 L264 40 L270 42 L264 44 L262 50 L260 44 L254 42 Z" fill="#D4AF7A" opacity="0.8"/>
        <circle cx="280" cy="80" r="8" fill="rgba(201,168,232,0.3)"/>
        <circle cx="295" cy="60" r="5" fill="rgba(249,197,209,0.4)"/>
        <path d="M30 60 Q30 52 24 52 Q18 52 18 58 Q18 64 30 70 Q42 64 42 58 Q42 52 36 52 Q30 52 30 60 Z" fill="#F9C5D1" opacity="0.6"/>
        <path d="M240 120 L242 114 L244 120 L250 122 L244 124 L242 130 L240 124 L234 122 Z" fill="#C9A8E8" opacity="0.8"/>
      </svg>
    ),
  },
  {
    id: 5,
    category: 'Bandanas',
    title: 'Bandana Estampa Floral',
    likes: 55,
    cols: 'col-span-1 row-span-1',
    gradient: 'linear-gradient(145deg, #FFF0F8 0%, #EEE8FF 100%)',
    illustration: (
      <svg viewBox="0 0 160 160" className="w-full h-full">
        <defs>
          <linearGradient id="g5a" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F9C5D1"/>
            <stop offset="100%" stopColor="#C9A8E8"/>
          </linearGradient>
        </defs>
        <path d="M18 50 L142 50 L80 120 Z" fill="url(#g5a)"/>
        <rect x="12" y="38" width="136" height="18" rx="9" fill="#E8DAFF"/>
        <path d="M12 47 Q0 56 2 68 Q4 76 12 72" stroke="#C9A8E8" strokeWidth="5" fill="none" strokeLinecap="round"/>
        <path d="M148 47 Q160 56 158 68 Q156 76 148 72" stroke="#C9A8E8" strokeWidth="5" fill="none" strokeLinecap="round"/>
        {[[50,68],[80,60],[110,68],[65,84],[95,82]].map(([x,y],i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="5" fill="rgba(255,255,255,0.5)"/>
            <circle cx={x} cy={y} r="2.5" fill="#F4A0B8" opacity="0.9"/>
          </g>
        ))}
        <path d="M78 65 L80 59 L82 65 L88 67 L82 69 L80 75 L78 69 L72 67 Z" fill="white" opacity="0.7"/>
        <path d="M118 30 L120 24 L122 30 L128 32 L122 34 L120 40 L118 34 L112 32 Z" fill="#D4AF7A"/>
      </svg>
    ),
  },
  {
    id: 6,
    category: 'Papelaria',
    title: 'Agenda Personalizada',
    likes: 84,
    cols: 'col-span-1 row-span-1',
    gradient: 'linear-gradient(145deg, #F0E8FF 0%, #FFE8F0 100%)',
    illustration: (
      <svg viewBox="0 0 160 160" className="w-full h-full">
        <defs>
          <linearGradient id="g6a" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B08BD4"/>
            <stop offset="100%" stopColor="#F9C5D1"/>
          </linearGradient>
        </defs>
        <rect x="30" y="25" width="100" height="120" rx="8" fill="url(#g6a)"/>
        {[0,1,2,3,4,5].map(i => (
          <ellipse key={i} cx="36" cy={40 + i*16} rx="6" ry="5" fill="white" opacity="0.6"/>
        ))}
        <rect x="42" y="30" width="80" height="30" rx="4" fill="rgba(255,255,255,0.25)"/>
        <text x="82" y="42" textAnchor="middle" fontFamily="serif" fontSize="8" fill="white" fontStyle="italic">2025</text>
        <text x="82" y="54" textAnchor="middle" fontFamily="serif" fontSize="11" fill="white" fontWeight="bold">AGENDA</text>
        {/* Grid lines for calendar */}
        {[1,2,3,4].map(row => (
          <g key={row}>
            {[1,2,3,4,5].map(col => (
              <rect key={col} x={42 + col*14} y={68 + row*14} width="10" height="10" rx="2" fill="rgba(255,255,255,0.2)"/>
            ))}
          </g>
        ))}
        {/* Bookmark */}
        <path d="M115 25 L115 60 L110 55 L105 60 L105 25 Z" fill="#D4AF7A"/>
        {/* Star */}
        <path d="M26 22 L28 16 L30 22 L36 24 L30 26 L28 32 L26 26 L20 24 Z" fill="#D4AF7A"/>
      </svg>
    ),
  },
]

export default function GallerySection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })
  const [selected, setSelected] = useState(null)

  return (
    <section id="galeria" className="relative py-24 md:py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FFF8F5 0%, #F5EEFF 100%)' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-20 w-72 h-72 rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #C9A8E8, transparent)' }} />
        <div className="absolute bottom-10 right-20 w-64 h-64 rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #F9C5D1, transparent)' }} />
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
            style={{ background: 'rgba(249,197,209,0.2)', border: '1px solid rgba(249,197,209,0.4)' }}>
            <Sparkles size={12} className="text-brand-rose" />
            <span className="font-body text-xs font-semibold text-brand-rose uppercase tracking-widest">
              Nossa galeria
            </span>
          </div>
          <h2 className="section-title mb-4">
            Criações que{' '}
            <span className="pink-gradient-text italic">encantam</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Cada foto conta uma história de personalização e carinho.
            Inspire-se e imagine seu produto único.
          </p>
        </motion.div>

        {/* Pinterest masonry grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px]">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`relative rounded-3xl overflow-hidden cursor-pointer group ${item.cols}`}
              style={{ background: item.gradient }}
              onClick={() => setSelected(item)}
            >
              {/* Illustration */}
              <div className="absolute inset-0 flex items-center justify-center p-4 transition-transform duration-500 group-hover:scale-105">
                {item.illustration}
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5"
                style={{ background: 'linear-gradient(to top, rgba(61,37,69,0.85) 0%, transparent 100%)' }}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-body text-xs font-semibold text-white/70 mb-0.5">{item.category}</p>
                    <p className="font-display font-bold text-sm text-white">{item.title}</p>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Heart size={16} fill="white" stroke="none" />
                    <span className="font-body text-xs text-white/80">{item.likes}</span>
                  </div>
                </div>
              </div>

              {/* Zoom icon */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full glass-card flex items-center justify-center
                opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                <ZoomIn size={14} className="text-brand-dark" />
              </div>

              {/* Category badge */}
              <div className="absolute top-3 left-3">
                <span className="font-body text-[10px] font-semibold px-2.5 py-1 rounded-full glass-card text-brand-dark/80">
                  {item.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="text-center mt-12"
        >
          <p className="font-body text-sm text-brand-dark/50 mb-2">
            Siga nosso Instagram para ver mais criações
          </p>
          <a
            href="https://instagram.com/maharteira"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex text-sm"
          >
            @maharteira no Instagram
          </a>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ background: 'rgba(61,37,69,0.8)', backdropFilter: 'blur(12px)' }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="relative rounded-3xl overflow-hidden max-w-sm w-full"
              style={{ background: selected.gradient }}
              onClick={e => e.stopPropagation()}
            >
              <div className="h-72 flex items-center justify-center p-8">
                {selected.illustration}
              </div>
              <div className="p-6 bg-white/80 backdrop-blur-sm">
                <p className="font-body text-xs text-brand-violet font-semibold mb-1">{selected.category}</p>
                <h3 className="font-display font-bold text-xl text-brand-dark mb-3">{selected.title}</h3>
                <a
                  href="https://wa.me/5511999999999?text=Ol%C3%A1%2C%20gostaria%20de%20um%20or%C3%A7amento%20personalizado%20da%20MAH%20Arteira"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full justify-center text-sm"
                >
                  Quero esse produto!
                </a>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full glass-card flex items-center justify-center hover:bg-white/50 transition-colors"
              >
                <X size={16} className="text-brand-dark" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

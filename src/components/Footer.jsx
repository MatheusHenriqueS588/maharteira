import { motion } from 'framer-motion'
import { Heart, Instagram, MessageCircle, Sparkles } from 'lucide-react'

const WA_LINK = "https://wa.me/5511999999999?text=Ol%C3%A1%2C%20gostaria%20de%20um%20or%C3%A7amento%20personalizado%20da%20MAH%20Arteira"

const footerLinks = {
  produtos: [
    'Kit de Papelaria',
    'Uniformes de Enfermagem',
    'Canetas Personalizadas',
    'Gorros Cirúrgicos',
    'Bandanas',
  ],
  info: [
    'Sobre nós',
    'Como funciona',
    'Política de troca',
    'Prazo de entrega',
    'Depoimentos',
  ],
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ background: '#2A1A35' }}>
      {/* Top wave */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
          <path d="M0 30 Q360 60 720 30 Q1080 0 1440 30 L1440 0 L0 0 Z"
            fill="#3D2545" />
        </svg>
      </div>

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-96 h-64 rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #C9A8E8, transparent)' }} />
        <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full opacity-8 blur-3xl"
          style={{ background: 'radial-gradient(circle, #F9C5D1, transparent)' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-10">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand column */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #F9C5D1, #C9A8E8)' }}>
                <svg width="28" height="28" viewBox="0 0 50 50" fill="none">
                  <ellipse cx="25" cy="32" rx="12" ry="10" fill="white" />
                  <path d="M15 22 L11 12 L21 20 Z" fill="#F9C5D1" />
                  <path d="M35 22 L39 12 L29 20 Z" fill="#F9C5D1" />
                  <circle cx="25" cy="22" r="12" fill="white" />
                  <ellipse cx="21" cy="21" rx="2.5" ry="3" fill="#3D2545" />
                  <ellipse cx="29" cy="21" rx="2.5" ry="3" fill="#3D2545" />
                  <circle cx="22" cy="19.5" r="1" fill="white" />
                  <circle cx="30" cy="19.5" r="1" fill="white" />
                  <ellipse cx="25" cy="26" rx="1.5" ry="1" fill="#F4A0B8" />
                </svg>
              </div>
              <div>
                <span className="font-display font-bold text-xl text-white block leading-none">
                  MAH <span style={{
                    background: 'linear-gradient(135deg, #F9C5D1, #C9A8E8)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>Arteira</span>
                </span>
                <span className="font-accent text-xs text-white/50">arte com amor</span>
              </div>
            </div>

            <p className="font-body text-sm text-white/50 leading-relaxed mb-6">
              Produtos artesanais personalizados feitos com amor para profissionais
              da saúde e amantes de papelaria.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              <motion.a
                href="https://instagram.com/maharteira"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: 'linear-gradient(135deg, rgba(249,197,209,0.15), rgba(201,168,232,0.15))',
                  border: '1px solid rgba(249,197,209,0.2)',
                }}
                whileHover={{ scale: 1.08 }}
              >
                <Instagram size={18} className="text-brand-pink" />
              </motion.a>
              <motion.a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: 'linear-gradient(135deg, rgba(37,211,102,0.15), rgba(37,211,102,0.08))',
                  border: '1px solid rgba(37,211,102,0.25)',
                }}
                whileHover={{ scale: 1.08 }}
              >
                <MessageCircle size={18} style={{ color: '#25D366' }} />
              </motion.a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-5 flex items-center gap-2">
              <Sparkles size={13} className="text-brand-purple" />
              Produtos
            </h4>
            <ul className="space-y-3">
              {footerLinks.produtos.map(item => (
                <li key={item}>
                  <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm text-white/45 hover:text-brand-pink transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-brand-pink transition-colors" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-5 flex items-center gap-2">
              <Heart size={13} className="text-brand-rose" />
              Informações
            </h4>
            <ul className="space-y-3">
              {footerLinks.info.map(item => (
                <li key={item}>
                  <a
                    href="#"
                    className="font-body text-sm text-white/45 hover:text-brand-pink transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-brand-pink transition-colors" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / WhatsApp CTA */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-5 flex items-center gap-2">
              <MessageCircle size={13} className="text-brand-purple" />
              Fale conosco
            </h4>
            <p className="font-body text-sm text-white/50 leading-relaxed mb-5">
              Estou aqui para criar algo incrível para você. Manda uma mensagem!
            </p>
            <motion.a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-body font-semibold text-sm text-white transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, rgba(37,211,102,0.8), rgba(37,211,102,0.6))',
                border: '1px solid rgba(37,211,102,0.3)',
              }}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <MessageCircle size={15} />
              (11) 99999-9999
            </motion.a>

            <div className="mt-5 p-4 rounded-2xl"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <p className="font-body text-xs text-white/40 leading-relaxed">
                📍 Atendimento online para todo o Brasil
                <br />
                ⏰ Seg–Sáb: 9h às 18h
              </p>
            </div>
          </div>
        </div>

        {/* Brand phrase banner */}
        <div
          className="rounded-3xl p-6 md:p-8 mb-10 text-center overflow-hidden relative"
          style={{ background: 'linear-gradient(135deg, rgba(201,168,232,0.12), rgba(249,197,209,0.12))', border: '1px solid rgba(201,168,232,0.15)' }}
        >
          <p className="font-accent text-xl md:text-2xl text-white/70 italic">
            "Cada ponto bordado carrega um pedacinho do nosso coração 🎀"
          </p>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/8">
          <p className="font-body text-xs text-white/30">
            © 2025 MAH Arteira. Todos os direitos reservados.
          </p>
          <p className="font-body text-xs text-white/25 flex items-center gap-1.5">
            Feito com
            <Heart size={11} fill="#F9C5D1" stroke="none" />
            no Brasil
          </p>
        </div>
      </div>
    </footer>
  )
}

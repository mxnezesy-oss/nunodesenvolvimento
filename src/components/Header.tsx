import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logoNuno from '@/assets/logo-nuno.png';
import { nunoContent } from '@/content/nunoContent';

const navLinks = [
  { label: 'Início', href: '/#inicio' },
  { label: 'Atendimentos', href: '/#servicos' },
  { label: 'Dificuldades', href: '/#dificuldades' },
  { label: 'Projetos', href: '/#projetos' },
  { label: 'Mídia', href: '/#midia' },
  { label: 'Contato', href: '/#contato' },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/50 bg-white/75 backdrop-blur-lg">
      <div className="container-wide mx-auto px-4 md:px-8">
        <div className="flex h-16 items-center justify-between md:h-20">
          <Link to="/" className="flex items-center gap-3">
            <img src={logoNuno} alt="Nuno Desenvolvimento" className="h-11 w-auto rounded-full bg-white p-1 object-cover shadow-sm" />
            <div className="hidden sm:block">
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#2f6fb2]">Nuno</p>
              <p className="text-xs font-semibold text-[#4b6785]">Desenvolvimento</p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-semibold text-[#4b6785] transition-colors hover:text-[#2f6fb2]">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center">
            <a
              href={`https://wa.me/${nunoContent.whatsapp}?text=Olá! Quero falar com a Nuno Desenvolvimento.`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#2f6fb2] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-lg"
            >
              Falar com a Nuno
            </a>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 text-[#24507f]" aria-label="Menu">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden border-b border-white/60 bg-white"
          >
            <div className="space-y-4 px-4 py-6">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="block py-2 text-base font-semibold text-[#4b6785]">
                  {link.label}
                </a>
              ))}
              <div className="pt-4 border-t border-slate-100">
                <a
                  href={`https://wa.me/${nunoContent.whatsapp}?text=Olá! Quero falar com a Nuno Desenvolvimento.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-full bg-[#2f6fb2] px-6 py-3 text-center text-sm font-bold text-white"
                >
                  Falar com a Nuno
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;

import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  const { ref: footerRef, isInView } = useScrollAnimation<HTMLElement>({
    threshold: 0.1,
  });

  const currentYear = new Date().getFullYear();

  return (
    <footer
      ref={footerRef}
      className="relative py-12 bg-[#3E2723] overflow-hidden"
    >
      <div className="section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Logo */}
          <div
            className={`text-center md:text-left ${
              isInView ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transform: isInView ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.5s cubic-bezier(0.165, 0.840, 0.440, 1) 0.2s',
            }}
          >
            <p className="font-display text-2xl text-[#FAF7F2] mb-2">
              Andressa Guimarães
            </p>
            <p className="text-small text-[#D4A574]">
              Arquitetura & Interiores
            </p>
          </div>

          {/* Links */}
          <div
            className={`flex justify-center gap-6 ${
              isInView ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transform: isInView ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.5s cubic-bezier(0.165, 0.840, 0.440, 1) 0.3s',
            }}
          >
            {['Projetos', 'Sobre', 'Serviços', 'Contato'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-small text-[#D4A574] hover:text-[#FAF7F2] transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Social */}
          <div
            className={`flex justify-center md:justify-end gap-4 ${
              isInView ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transform: isInView ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.5s cubic-bezier(0.165, 0.840, 0.440, 1) 0.4s',
            }}
          >
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-[#5D4037] rounded-xl flex items-center justify-center text-[#D4A574] hover:bg-[#C4705A] hover:text-white transition-all duration-300 hover:scale-110"
            >
              <Instagram size={18} strokeWidth={1.5} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-[#5D4037] rounded-xl flex items-center justify-center text-[#D4A574] hover:bg-[#C4705A] hover:text-white transition-all duration-300 hover:scale-110"
            >
              <Linkedin size={18} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-[#5D4037] my-8" />

        {/* Copyright */}
        <div
          className={`text-center ${isInView ? 'opacity-100' : 'opacity-0'}`}
          style={{
            transform: isInView ? 'translateY(0)' : 'translateY(10px)',
            transition: 'all 0.5s cubic-bezier(0.165, 0.840, 0.440, 1) 0.5s',
          }}
        >
          <p className="text-small text-[#8D7B6D]">
            © {currentYear} Andressa Guimarães. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

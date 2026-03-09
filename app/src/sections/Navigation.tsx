import { useState, useEffect } from 'react';
import { Instagram } from 'lucide-react';

const navLinks = [
  { label: 'Projetos', href: '#work' },
  { label: 'Sobre', href: '#about' },
  { label: 'Serviços', href: '#services' },
  { label: 'Contato', href: '#contact' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setIsScrolled(currentScrollY > 50);
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
      style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
    >
      <div
        className={`transition-all duration-500 ${
          isScrolled 
            ? 'bg-[#FFFEFB]/95 backdrop-blur-md shadow-sm' 
            : 'bg-transparent'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        <div className="section-padding">
          <div
            className={`flex items-center justify-between transition-all duration-500 ${
              isScrolled ? 'py-4' : 'py-6'
            }`}
            style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
          >
            {/* Logo */}
            <a
              href="#"
              className="font-display text-xl md:text-2xl text-[#3E2723] tracking-tight opacity-0 animate-fade-in"
              style={{ animationDelay: '0ms', animationFillMode: 'forwards' }}
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              Andressa Guimarães
            </a>

            {/* Navigation Links - Desktop */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link, index) => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className="font-nav text-nav text-[#6D4C41] hover:text-[#C4705A] transition-colors duration-300 hover-underline-warm opacity-0"
                  style={{
                    animation: 'fadeUp 0.5s cubic-bezier(0.165, 0.840, 0.440, 1) forwards',
                    animationDelay: `${200 + index * 80}ms`,
                  }}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-4">
              {/* Social Icons */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8D7B6D] hover:text-[#C4705A] transition-all duration-300 hover:scale-110 opacity-0"
                style={{
                  animation: 'scaleIn 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards',
                  animationDelay: '600ms',
                }}
              >
                <Instagram size={20} strokeWidth={1.5} />
              </a>
              
              {/* CTA Button */}
              <button
                onClick={() => scrollToSection('#contact')}
                className="hidden sm:inline-flex btn-warm opacity-0"
                style={{
                  animation: 'fadeUp 0.5s cubic-bezier(0.165, 0.840, 0.440, 1) forwards',
                  animationDelay: '500ms',
                }}
              >
                Vamos Conversar
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

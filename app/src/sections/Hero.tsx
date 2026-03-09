import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    let rafId: number;

    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        setScrollY(window.scrollY);
        rafId = 0;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const parallaxOffset = scrollY * 0.2;
  const textOpacity = Math.max(0, 1 - scrollY / 500);
  const textOffset = scrollY * 0.4;

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#FFFEFB]"
    >
      {/* Warm Blob Background */}
      <div
        className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(196, 112, 90, 0.12) 0%, rgba(212, 165, 116, 0.06) 40%, transparent 70%)',
          borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
          animation: 'blobMorph 15s ease-in-out infinite',
          filter: 'blur(60px)',
        }}
      />
      
      {/* Second Blob */}
      <div
        className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(212, 165, 116, 0.1) 0%, rgba(196, 112, 90, 0.05) 50%, transparent 70%)',
          borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%',
          animation: 'blobMorph 20s ease-in-out infinite reverse',
          filter: 'blur(50px)',
        }}
      />

      {/* Content Container */}
      <div className="relative z-20 min-h-screen flex items-center">
        <div className="w-full section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-screen py-24 lg:py-0">
            {/* Left Content */}
            <div
              className="relative z-30 order-2 lg:order-1"
              style={{
                transform: `translateY(${-textOffset}px)`,
                opacity: textOpacity,
              }}
            >
              {/* Tagline */}
              <p
                className={`font-nav text-nav text-[#C4705A] mb-4 tracking-widest ${
                  isLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'all 0.6s cubic-bezier(0.165, 0.840, 0.440, 1) 0.2s',
                }}
              >
                ARQUITETURA & INTERIORES
              </p>

              {/* Headline */}
              <h1
                className={`text-h1 font-display text-[#3E2723] mb-6 ${
                  isLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  transform: isLoaded ? 'translateY(0)' : 'translateY(40px)',
                  transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s',
                }}
              >
                Criando espaços que contam a sua história
              </h1>

              {/* Description */}
              <p
                className={`text-body text-[#6D4C41] max-w-lg mb-8 leading-relaxed ${
                  isLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
                  transition: 'all 0.6s cubic-bezier(0.165, 0.840, 0.440, 1) 0.6s',
                }}
              >
                Transformamos sonhos em realidade através de projetos 
                personalizados que refletem quem você é. Arquitetura com 
                alma, feita com carinho.
              </p>

              {/* CTAs */}
              <div
                className={`flex flex-wrap gap-4 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                style={{
                  transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'all 0.5s cubic-bezier(0.165, 0.840, 0.440, 1) 0.8s',
                }}
              >
                <a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn-warm"
                >
                  Conheça meus projetos
                  <ArrowRight size={18} strokeWidth={1.5} />
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn-warm-outline"
                >
                  Entre em contato
                </a>
              </div>
            </div>

            {/* Right Image */}
            <div
              className="relative order-1 lg:order-2"
              style={{
                transform: `translateY(${-parallaxOffset}px)`,
              }}
            >
              <div
                className={`relative overflow-hidden rounded-3xl ${
                  isLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
                  transition: 'all 1.2s cubic-bezier(0.165, 0.840, 0.440, 1) 0.3s',
                }}
              >
                <img
                  src="/images/hero.jpg"
                  alt="Sala de estar acolhedora"
                  className="w-full h-[50vh] lg:h-[70vh] object-cover"
                />
                {/* Warm overlay gradient */}
                <div 
                  className="absolute inset-0 bg-gradient-to-t from-[#C4705A]/20 to-transparent"
                />
              </div>
              
              {/* Floating accent */}
              <div
                className="absolute -bottom-6 -left-6 w-24 h-24 bg-[#C4705A] rounded-2xl -z-10"
                style={{
                  animation: 'float 6s ease-in-out infinite',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{
          opacity: isLoaded ? 1 : 0,
          transition: 'opacity 1s ease 1.5s',
        }}
      >
        <span className="font-nav text-nav text-[#8D7B6D]">ROLE PARA BAIXO</span>
        <div className="w-px h-12 bg-gradient-to-b from-[#C4705A] to-transparent" />
      </div>
    </section>
  );
}

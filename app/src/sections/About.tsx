import { useScrollAnimation, useParallax } from '../hooks/useScrollAnimation';

const stats = [
  { number: '10+', label: 'Anos de Experiência' },
  { number: '50+', label: 'Projetos Realizados' },
  { number: '100+', label: 'Famílias Felizes' },
];

export default function About() {
  const { ref: sectionRef, isInView } = useScrollAnimation<HTMLElement>({
    threshold: 0.2,
  });
  const { ref: imageRef, offset: imageOffset } = useParallax(0.2);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#FAF7F2] overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-[#C4705A]/10 rounded-full blur-2xl" />
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-[#D4A574]/10 rounded-full blur-3xl" />

      <div className="section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Image */}
          <div
            ref={imageRef}
            className="relative"
            style={{ transform: `translateY(${imageOffset}px)` }}
          >
            {/* Warm Frame */}
            <div
              className={`absolute -top-4 -left-4 w-full h-full border-2 border-[#C4705A] rounded-3xl transition-all duration-1000 ${
                isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
            />
            
            <div
              className={`relative overflow-hidden rounded-3xl ${
                isInView ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                transform: isInView ? 'translateX(0)' : 'translateX(-50px)',
                transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
              }}
            >
              <img
                src="/images/about.jpg"
                alt="Andressa Guimarães"
                className="w-full h-[60vh] lg:h-[70vh] object-cover"
              />
            </div>

            {/* Floating Stats Card */}
            <div
              className={`absolute -bottom-8 -right-4 lg:right-8 bg-white rounded-2xl shadow-xl p-6 ${
                isInView ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                transform: isInView ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.6s',
              }}
            >
              <div className="flex gap-8">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-h4 font-display text-[#C4705A] mb-1">
                      {stat.number}
                    </div>
                    <div className="text-small text-[#8D7B6D]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="lg:pl-8">
            {/* Headline */}
            <h2
              className={`text-h2 font-display text-[#3E2723] mb-6 ${
                isInView ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                transform: isInView ? 'translateY(0)' : 'translateY(40px)',
                transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
              }}
            >
              Olá, eu sou a{' '}
              <span className="text-[#C4705A]">Andressa</span>
            </h2>

            {/* Body Text */}
            <div
              className={`space-y-5 ${isInView ? 'opacity-100' : 'opacity-0'}`}
              style={{
                transform: isInView ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.6s cubic-bezier(0.165, 0.840, 0.440, 1) 0.5s',
              }}
            >
              <p className="text-body text-[#6D4C41] leading-relaxed">
                Acredito que cada espaço deve contar uma história única. Com mais 
                de 10 anos de experiência, ajudo famílias a transformarem suas 
                casas em lares cheios de personalidade e afeto.
              </p>
              <p className="text-body text-[#6D4C41] leading-relaxed">
                Minha abordagem combina funcionalidade com beleza estética, 
                sempre respeitando a identidade de quem vai viver no espaço. 
                Cada projeto é uma nova história esperando para ser contada.
              </p>
              <p className="text-body text-[#6D4C41] leading-relaxed">
                Do conceito à conclusão, trabalho lado a lado com meus clientes 
                para garantir que cada detalhe reflita seus sonhos e necessidades.
              </p>
            </div>

            {/* Signature */}
            <div
              className={`mt-8 ${isInView ? 'opacity-100' : 'opacity-0'}`}
              style={{
                transform: isInView ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.5s cubic-bezier(0.165, 0.840, 0.440, 1) 0.7s',
              }}
            >
              <p className="font-display text-2xl text-[#C4705A] italic">
                Andressa Guimarães
              </p>
              <p className="text-small text-[#8D7B6D] mt-1">
                Arquiteta & Designer de Interiores
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

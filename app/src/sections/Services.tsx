import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { 
  Home, 
  Paintbrush, 
  Hammer, 
  MessageCircle, 
  Box, 
  HardHat 
} from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Arquitetura Residencial',
    description: 'Projetos de casas e apartamentos personalizados, criados para refletir seu estilo de vida.',
  },
  {
    icon: Paintbrush,
    title: 'Design de Interiores',
    description: 'Transformação completa de espaços internos com atenção a cada detalhe.',
  },
  {
    icon: Hammer,
    title: 'Reformas',
    description: 'Renovação e atualização de ambientes para dar nova vida ao seu espaço.',
  },
  {
    icon: MessageCircle,
    title: 'Consultoria',
    description: 'Orientação especializada para otimizar seu projeto e escolher os melhores materiais.',
  },
  {
    icon: Box,
    title: 'Maquetes 3D',
    description: 'Visualização realista do seu projeto antes da construção começar.',
  },
  {
    icon: HardHat,
    title: 'Acompanhamento de Obra',
    description: 'Supervisão completa da execução para garantir qualidade em cada etapa.',
  },
];

export default function Services() {
  const { ref: sectionRef, isInView } = useScrollAnimation<HTMLElement>({
    threshold: 0.1,
  });

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#FAF7F2] overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-[#C4705A]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-[#D4A574]/5 rounded-full blur-2xl" />

      <div className="section-padding">
        {/* Section Title */}
        <div className="mb-16 text-center">
          <p
            className={`font-nav text-nav text-[#C4705A] mb-4 tracking-widest ${
              isInView ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transform: isInView ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.6s cubic-bezier(0.165, 0.840, 0.440, 1)',
            }}
          >
            SERVIÇOS
          </p>
          <h2
            className={`text-h2 font-display text-[#3E2723] ${
              isInView ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transform: isInView ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s',
            }}
          >
            Como posso ajudar
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`group ${isInView ? 'opacity-100' : 'opacity-0'}`}
                style={{
                  transform: isInView ? 'translateY(0)' : 'translateY(50px)',
                  transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${
                    0.2 + index * 0.1
                  }s`,
                }}
              >
                <div className="card-warm p-8 h-full">
                  {/* Icon */}
                  <div className="w-14 h-14 bg-[#C4705A]/10 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:bg-[#C4705A] group-hover:scale-110">
                    <Icon
                      size={26}
                      strokeWidth={1.5}
                      className="text-[#C4705A] transition-colors duration-300 group-hover:text-white"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-h5 font-display text-[#3E2723] mb-3">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-body text-[#6D4C41] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

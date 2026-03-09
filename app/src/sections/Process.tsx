import { useState, useEffect } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { MessageSquare, Pencil, CheckCircle, Home } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Conversa',
    description: 'Conhecemos você, seus sonhos, necessidades e o estilo que mais combina com sua personalidade.',
    image: '/images/process-1.jpg',
    icon: MessageSquare,
  },
  {
    number: '02',
    title: 'Projeto',
    description: 'Desenvolvemos o conceito ideal, com esboços, moodboards e a primeira visão do seu espaço.',
    image: '/images/process-2.jpg',
    icon: Pencil,
  },
  {
    number: '03',
    title: 'Aprovação',
    description: 'Ajustamos cada detalhe até que o projeto esteja perfeito e totalmente alinhado com suas expectativas.',
    image: '/images/process-3.jpg',
    icon: CheckCircle,
  },
  {
    number: '04',
    title: 'Execução',
    description: 'Acompanhamos toda a obra para garantir que cada elemento seja realizado com excelência.',
    image: '/images/process-4.jpg',
    icon: Home,
  },
];

export default function Process() {
  const { ref: sectionRef, isInView } = useScrollAnimation<HTMLElement>({
    threshold: 0.1,
  });
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#FFFEFB] overflow-hidden"
    >
      {/* Decorative blob */}
      <div className="absolute top-1/3 -right-1/4 w-[600px] h-[600px] bg-[#D4A574]/10 rounded-full blur-3xl" />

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
            PROCESSO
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
            Como funciona
          </h2>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Timeline Line - Desktop */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-[#E8DFD5]">
            <div
              className="h-full bg-[#C4705A] transition-all duration-700"
              style={{
                width: `${((activeStep + 1) / steps.length) * 100}%`,
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = activeStep === index;
              const isPast = activeStep > index;

              return (
                <div
                  key={step.number}
                  className={`relative ${isInView ? 'opacity-100' : 'opacity-0'}`}
                  style={{
                    transform: isInView ? 'translateY(0)' : 'translateY(40px)',
                    transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${
                      0.2 + index * 0.15
                    }s`,
                  }}
                >
                  {/* Step Number Circle */}
                  <div className="flex justify-center mb-6">
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 ${
                        isActive || isPast
                          ? 'bg-[#C4705A] text-white'
                          : 'bg-[#E8DFD5] text-[#8D7B6D]'
                      }`}
                      style={{
                        transform: isActive ? 'scale(1.1)' : 'scale(1)',
                        transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
                      }}
                    >
                      <Icon size={24} strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <span className="font-nav text-nav text-[#C4705A] mb-2 block">
                      {step.number}
                    </span>
                    <h3 className="text-h5 font-display text-[#3E2723] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-body text-[#6D4C41] leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image - Mobile */}
                  <div className="lg:hidden mt-6 rounded-xl overflow-hidden">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Process Images - Desktop */}
          <div className="hidden lg:grid grid-cols-4 gap-6 mt-12">
            {steps.map((step, index) => (
              <div
                key={`img-${step.number}`}
                className={`rounded-xl overflow-hidden transition-all duration-700 ${
                  activeStep === index
                    ? 'opacity-100 scale-100'
                    : 'opacity-50 scale-95'
                }`}
                style={{
                  transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full h-40 object-cover"
                />
              </div>
            ))}
          </div>

          {/* Step Indicators */}
          <div className="flex justify-center gap-3 mt-12">
            {steps.map((step, index) => (
              <button
                key={`dot-${step.number}`}
                onClick={() => setActiveStep(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeStep === index
                    ? 'bg-[#C4705A] w-8'
                    : activeStep > index
                    ? 'bg-[#C4705A]/50'
                    : 'bg-[#E8DFD5]'
                }`}
                style={{
                  transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                aria-label={`Ir para etapa ${step.number}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

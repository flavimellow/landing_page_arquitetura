import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Casa da Serra',
    category: 'Residencial',
    image: '/images/project-1.jpg',
  },
  {
    id: 2,
    title: 'Apartamento Aurora',
    category: 'Interiores',
    image: '/images/project-2.jpg',
  },
  {
    id: 3,
    title: 'Escritório Verde',
    category: 'Comercial',
    image: '/images/project-3.jpg',
  },
  {
    id: 4,
    title: 'Casa de Praia',
    category: 'Residencial',
    image: '/images/project-4.jpg',
  },
];

export default function SelectedWork() {
  const { ref: sectionRef, isInView } = useScrollAnimation<HTMLElement>({
    threshold: 0.1,
  });
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#FFFEFB] overflow-hidden"
    >
      {/* Decorative blob */}
      <div className="absolute top-1/2 -left-1/4 w-[500px] h-[500px] bg-[#D4A574]/10 rounded-full blur-3xl" />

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
            PORTFÓLIO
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
            Projetos Selecionados
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`group relative cursor-pointer ${
                isInView ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                transform: isInView ? 'translateY(0)' : 'translateY(60px)',
                transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${
                  0.2 + index * 0.15
                }s`,
              }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                />

                {/* Warm Gradient Overlay */}
                <div 
                  className="absolute inset-0 bg-gradient-to-t from-[#C4705A]/90 via-[#C4705A]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />

                {/* Category Tag */}
                <div className="absolute top-4 left-4">
                  <span className="font-nav text-nav text-[#3E2723] bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                    {project.category}
                  </span>
                </div>

                {/* Hover Content */}
                <div
                  className={`absolute inset-0 flex flex-col items-center justify-center text-white transition-all duration-500 ${
                    hoveredProject === project.id
                      ? 'opacity-100'
                      : 'opacity-0'
                  }`}
                >
                  <h3 className="text-h3 font-display mb-4">{project.title}</h3>
                  <div
                    className={`flex items-center gap-2 font-nav text-nav transition-all duration-500 ${
                      hoveredProject === project.id
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-4 opacity-0'
                    }`}
                    style={{ transitionDelay: '0.1s' }}
                  >
                    <span>Ver Projeto</span>
                    <ArrowUpRight size={18} strokeWidth={2} />
                  </div>
                </div>
              </div>

              {/* Title Below */}
              <div className="mt-4">
                <h3 className="text-h5 font-display text-[#3E2723] group-hover:text-[#C4705A] transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-small text-[#8D7B6D] mt-1">{project.category}</p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Link */}
        <div
          className={`mt-16 text-center ${isInView ? 'opacity-100' : 'opacity-0'}`}
          style={{
            transform: isInView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.6s cubic-bezier(0.165, 0.840, 0.440, 1) 1s',
          }}
        >
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="inline-flex items-center gap-3 font-nav text-nav text-[#C4705A] hover:text-[#B35D47] transition-colors duration-300 group"
          >
            <span className="relative">
              Ver Todos os Projetos
              <span
                className="absolute bottom-0 left-0 w-0 h-0.5 bg-current transition-all duration-300 group-hover:w-full"
                style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
              />
            </span>
            <ArrowUpRight
              size={18}
              strokeWidth={2}
              className="transform transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

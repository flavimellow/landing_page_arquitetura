import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ArrowUpRight } from 'lucide-react';

const posts = [
  {
    id: 1,
    title: 'O Futuro da Arquitetura Sustentável',
    excerpt: 'Como a sustentabilidade está transformando a forma como projetamos e construímos nossos espaços.',
    date: 'Dez 2024',
    category: 'Sustentabilidade',
    image: '/images/journal-1.jpg',
    featured: true,
  },
  {
    id: 2,
    title: 'Minimalismo com Alma',
    excerpt: 'Descubra como criar espaços minimalistas que ainda transmitem calor e personalidade.',
    date: 'Nov 2024',
    category: 'Design',
    image: '/images/journal-2.jpg',
    featured: false,
  },
  {
    id: 3,
    title: 'A Magia da Luz Natural',
    excerpt: 'Como a iluminação natural pode transformar completamente um ambiente.',
    date: 'Out 2024',
    category: 'Inspiração',
    image: '/images/journal-3.jpg',
    featured: false,
  },
  {
    id: 4,
    title: 'Materiais Naturais em Alta',
    excerpt: 'Madeira, pedra e fibras naturais: a tendência que veio para ficar.',
    date: 'Set 2024',
    category: 'Tendências',
    image: '/images/journal-4.jpg',
    featured: false,
  },
];

export default function Journal() {
  const { ref: sectionRef, isInView } = useScrollAnimation<HTMLElement>({
    threshold: 0.1,
  });

  const featuredPost = posts.find((p) => p.featured);
  const otherPosts = posts.filter((p) => !p.featured);

  return (
    <section
      id="journal"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#FAF7F2] overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-[#C4705A]/5 rounded-full blur-3xl" />

      <div className="section-padding">
        {/* Section Title */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p
              className={`font-nav text-nav text-[#C4705A] mb-4 tracking-widest ${
                isInView ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                transform: isInView ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.6s cubic-bezier(0.165, 0.840, 0.440, 1)',
              }}
            >
              BLOG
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
              Journal
            </h2>
          </div>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className={`inline-flex items-center gap-2 font-nav text-nav text-[#C4705A] hover:text-[#B35D47] transition-colors duration-300 group ${
              isInView ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transform: isInView ? 'translateX(0)' : 'translateX(30px)',
              transition: 'all 0.5s cubic-bezier(0.165, 0.840, 0.440, 1) 0.3s',
            }}
          >
            <span className="relative">
              Ver Todos
              <span
                className="absolute bottom-0 left-0 w-0 h-0.5 bg-current transition-all duration-300 group-hover:w-full"
                style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
              />
            </span>
            <ArrowUpRight size={16} strokeWidth={2} />
          </a>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Featured Post */}
          {featuredPost && (
            <div
              className={`group cursor-pointer ${isInView ? 'opacity-100' : 'opacity-0'}`}
              style={{
                transform: isInView ? 'translateY(0)' : 'translateY(40px)',
                transition: 'all 0.8s cubic-bezier(0.165, 0.840, 0.440, 1) 0.2s',
              }}
            >
              <article className="h-full">
                {/* Image */}
                <div className="relative overflow-hidden rounded-2xl aspect-[16/10] mb-6">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3E2723]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Meta */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-nav text-nav text-[#C4705A] bg-[#C4705A]/10 px-3 py-1 rounded-full">
                    {featuredPost.category}
                  </span>
                  <span className="text-small text-[#8D7B6D]">{featuredPost.date}</span>
                </div>

                {/* Title */}
                <h3 className="text-h4 font-display text-[#3E2723] mb-3 group-hover:text-[#C4705A] transition-colors duration-300">
                  {featuredPost.title}
                </h3>

                {/* Excerpt */}
                <p className="text-body text-[#6D4C41] leading-relaxed">
                  {featuredPost.excerpt}
                </p>
              </article>
            </div>
          )}

          {/* Other Posts */}
          <div className="space-y-6">
            {otherPosts.map((post, index) => (
              <article
                key={post.id}
                className={`group cursor-pointer flex gap-5 ${
                  isInView ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  transform: isInView ? 'translateX(0)' : 'translateX(30px)',
                  transition: `all 0.5s cubic-bezier(0.165, 0.840, 0.440, 1) ${
                    0.3 + index * 0.1
                  }s`,
                }}
              >
                {/* Thumbnail */}
                <div className="relative overflow-hidden w-28 h-28 flex-shrink-0 rounded-xl">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                  />
                </div>

                {/* Content */}
                <div className="flex-1">
                  {/* Meta */}
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-small text-[#C4705A]">{post.category}</span>
                    <span className="w-1 h-1 rounded-full bg-[#D4A574]" />
                    <span className="text-small text-[#8D7B6D]">{post.date}</span>
                  </div>

                  {/* Title */}
                  <h4 className="text-h6 font-display text-[#3E2723] leading-tight group-hover:text-[#C4705A] transition-colors duration-300">
                    {post.title}
                  </h4>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

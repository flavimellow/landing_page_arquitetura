import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Mail, Phone, MapPin, Instagram, Linkedin, Send } from 'lucide-react';

export default function Contact() {
  const { ref: sectionRef, isInView } = useScrollAnimation<HTMLElement>({
    threshold: 0.1,
  });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', phone: '', message: '' });
    
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#FFFEFB] overflow-hidden"
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#C4705A]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#D4A574]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />

      <div className="section-padding relative z-10">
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
            CONTATO
          </p>
          <h2
            className={`text-h2 font-display text-[#3E2723] mb-4 ${
              isInView ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transform: isInView ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s',
            }}
          >
            Vamos criar algo juntos?
          </h2>
          <p
            className={`text-body text-[#6D4C41] max-w-lg mx-auto ${
              isInView ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transform: isInView ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.6s cubic-bezier(0.165, 0.840, 0.440, 1) 0.2s',
            }}
          >
            Entre em contato e vamos conversar sobre seu projeto. 
            Será um prazer conhecer você!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left Column - Info */}
          <div className="lg:col-span-2">
            {/* Contact Cards */}
            <div className="space-y-4">
              {[
                { icon: Mail, label: 'Email', value: 'contato@andressaguimaraes.com', href: 'mailto:contato@andressaguimaraes.com' },
                { icon: Phone, label: 'Telefone', value: '(11) 99999-9999', href: 'tel:+5511999999999' },
                { icon: MapPin, label: 'Localização', value: 'São Paulo, SP', href: null },
              ].map((item, index) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-4 p-5 bg-[#FAF7F2] rounded-xl transition-all duration-300 hover:bg-[#C4705A]/5 hover:translate-x-2 ${
                    isInView ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    transform: isInView ? 'translateX(0)' : 'translateX(-30px)',
                    transition: `all 0.5s cubic-bezier(0.165, 0.840, 0.440, 1) ${0.3 + index * 0.1}s`,
                  }}
                >
                  <div className="w-12 h-12 bg-[#C4705A]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon size={22} strokeWidth={1.5} className="text-[#C4705A]" />
                  </div>
                  <div>
                    <p className="text-small text-[#8D7B6D] mb-1">{item.label}</p>
                    {item.href ? (
                      <a 
                        href={item.href}
                        className="text-body text-[#3E2723] hover:text-[#C4705A] transition-colors duration-300"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-body text-[#3E2723]">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div
              className={`flex items-center gap-4 mt-8 ${
                isInView ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                transform: isInView ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.5s cubic-bezier(0.165, 0.840, 0.440, 1) 0.6s',
              }}
            >
              <span className="text-small text-[#8D7B6D]">Siga nas redes:</span>
              <div className="flex gap-3">
                {[
                  { icon: Instagram, href: 'https://instagram.com' },
                  { icon: Linkedin, href: 'https://linkedin.com' },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-[#FAF7F2] rounded-xl flex items-center justify-center text-[#8D7B6D] hover:bg-[#C4705A] hover:text-white transition-all duration-300 hover:scale-110"
                  >
                    <social.icon size={18} strokeWidth={1.5} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div
            className={`lg:col-span-3 ${isInView ? 'opacity-100' : 'opacity-0'}`}
            style={{
              transform: isInView ? 'translateX(0)' : 'translateX(30px)',
              transition: 'all 0.6s cubic-bezier(0.165, 0.840, 0.440, 1) 0.4s',
            }}
          >
            <form onSubmit={handleSubmit} className="bg-[#FAF7F2] rounded-2xl p-8 lg:p-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Name Field */}
                <div className="relative">
                  <label className="text-small text-[#8D7B6D] mb-2 block">Nome</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className="input-warm bg-transparent"
                    placeholder="Seu nome"
                  />
                </div>

                {/* Email Field */}
                <div className="relative">
                  <label className="text-small text-[#8D7B6D] mb-2 block">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className="input-warm bg-transparent"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>

              {/* Phone Field */}
              <div className="relative mb-6">
                <label className="text-small text-[#8D7B6D] mb-2 block">Telefone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('phone')}
                  onBlur={() => setFocusedField(null)}
                  className="input-warm bg-transparent"
                  placeholder="(11) 99999-9999"
                />
              </div>

              {/* Message Field */}
              <div className="relative mb-8">
                <label className="text-small text-[#8D7B6D] mb-2 block">Mensagem</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  required
                  rows={4}
                  className="input-warm bg-transparent resize-none"
                  placeholder="Conte-me sobre seu projeto..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-warm w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Enviando...
                  </>
                ) : isSubmitted ? (
                  <>
                    Mensagem Enviada!
                  </>
                ) : (
                  <>
                    Enviar Mensagem
                    <Send size={18} strokeWidth={1.5} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

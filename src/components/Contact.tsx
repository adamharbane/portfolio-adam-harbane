'use client';

import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useState } from 'react';
import LinkedInIcon from './icons/LinkedInIcon';
import GitHubIcon from './icons/GitHubIcon';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Using mailto as fallback - you can integrate EmailJS or Formspree later
      const subject = encodeURIComponent(`Contact from ${formData.name}`);
      const body = encodeURIComponent(`${formData.message}\n\nFrom: ${formData.email}`);
      window.location.href = `mailto:hadam92@outlook.fr?subject=${subject}&body=${body}`;
      
      // Show success message
      setTimeout(() => {
        setIsSubmitting(false);
        alert(t('contact.success'));
        setFormData({ name: '', email: '', message: '' });
      }, 500);
    } catch (error) {
      setIsSubmitting(false);
      alert('Error sending message. Please try again.');
    }
  };

  return (
    <section
      id="contact"
      className="py-32 bg-[#111111] relative overflow-hidden"
    >
      {/* Background effects - plus vivant */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-indigo-950/25 via-transparent to-blue-950/25"></div>
        
        {/* Animated orbs */}
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-blue-500/12 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute bottom-1/3 left-1/4 w-[500px] h-[500px] bg-indigo-500/12 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
        
        {/* Floating elements */}
        <div className="absolute top-10 right-10 w-32 h-32 bg-cyan-500/12 rounded-full blur-2xl animate-float"></div>
        <div className="absolute bottom-10 left-10 w-40 h-40 bg-pink-500/12 rounded-full blur-2xl animate-float animation-delay-2000"></div>
      </div>

      {/* Animated grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div 
          ref={ref}
          className={`mb-20 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-6xl md:text-7xl font-black text-white mb-4 tracking-tight">
            {t('contact.title')}
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          <div 
            className={`space-y-6 transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <h3 className="text-2xl font-bold text-white mb-8">
              {t('contact.information')}
            </h3>
            <div className="space-y-4">
              {[
                { 
                  icon: '📧', 
                  label: 'Email', 
                  value: 'hadam92@outlook.fr',
                  href: 'mailto:hadam92@outlook.fr'
                },
                { 
                  icon: 'linkedin', 
                  label: 'LinkedIn', 
                  value: 'linkedin.com/in/adam-harbane',
                  href: 'https://www.linkedin.com/in/adam-harbane/'
                },
                { 
                  icon: 'github', 
                  label: 'GitHub', 
                  value: 'github.com/adamharbane',
                  href: 'https://github.com/adamharbane'
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#0a0a0a] border border-slate-800 hover:border-slate-700 hover:bg-[#0f0f0f] transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-blue-500/20 group-hover:to-indigo-500/20 transition-all duration-300">
                    {item.icon === 'linkedin' ? (
                      <LinkedInIcon className="w-6 h-6 text-white" />
                    ) : item.icon === 'github' ? (
                      <GitHubIcon className="w-6 h-6 text-white" />
                    ) : (
                      <span className="text-xl">📧</span>
                    )}
                  </div>
                  <div>
                    <p className="text-sm text-slate-400 font-medium">{item.label}</p>
                    <p className="text-white font-semibold">
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <form 
            onSubmit={handleSubmit} 
            className={`space-y-6 transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div>
              <label
                htmlFor="name"
                className={`block text-sm font-medium mb-2 transition-colors ${
                  focusedField === 'name'
                    ? 'text-white'
                    : 'text-slate-400'
                }`}
              >
                {t('contact.name')}
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField(null)}
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 outline-none bg-[#0a0a0a] text-white placeholder-slate-500 transition-all duration-300"
                placeholder={t('contact.namePlaceholder')}
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className={`block text-sm font-medium mb-2 transition-colors ${
                  focusedField === 'email'
                    ? 'text-white'
                    : 'text-slate-400'
                }`}
              >
                {t('contact.email')}
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 outline-none bg-[#0a0a0a] text-white placeholder-slate-500 transition-all duration-300"
                placeholder={t('contact.emailPlaceholder')}
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className={`block text-sm font-medium mb-2 transition-colors ${
                  focusedField === 'message'
                    ? 'text-white'
                    : 'text-slate-400'
                }`}
              >
                {t('contact.message')}
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                onFocus={() => setFocusedField('message')}
                onBlur={() => setFocusedField(null)}
                required
                rows={6}
                className="w-full px-4 py-3 rounded-xl border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 outline-none bg-[#0a0a0a] text-white placeholder-slate-500 resize-none transition-all duration-300"
                placeholder={t('contact.messagePlaceholder')}
              ></textarea>
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-8 py-4 bg-white text-[#0a0a0a] rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-white/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? t('contact.sending') : t('contact.send')}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

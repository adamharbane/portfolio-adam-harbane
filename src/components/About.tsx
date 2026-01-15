'use client';

import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useLanguage } from '@/contexts/LanguageContext';

export default function About() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  const techs = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS'];

  const stats = [
    { label: t('about.stats.projects'), value: '10+' },
    { label: t('about.stats.technologies'), value: '15+' },
    { label: t('about.stats.years'), value: '1+' },
  ];

  return (
    <section
      id="about"
      className="py-32 bg-[#0a0a0a] relative overflow-hidden"
    >
      {/* Background effects - plus vivant */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-blue-950/25 via-transparent to-indigo-950/25"></div>
        
        {/* Animated orbs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/15 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/15 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
        
        {/* Additional floating elements */}
        <div className="absolute top-20 right-20 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-32 h-32 bg-pink-500/10 rounded-full blur-2xl animate-pulse animation-delay-2000"></div>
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
            {t('about.title')}
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl">
            {t('about.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div 
            className={`space-y-6 transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="space-y-5 text-lg text-slate-300 leading-relaxed">
              <p>
                {t('about.description1')} <span className="font-semibold text-white">{t('about.description1Bold')}</span>{t('about.description1End')}
              </p>
              <p>
                {t('about.description2')}
              </p>
              <p>
                {t('about.description3')}
              </p>
            </div>
            
            <div className="pt-6">
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                {t('about.technologies')}
              </h3>
              <div className="flex flex-wrap gap-3">
                {techs.map((tech, index) => (
                  <span
                    key={tech}
                    className={`px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-200 text-sm font-medium transition-all duration-500 hover:border-blue-500/50 hover:text-white hover:bg-blue-500/10 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          <div 
            className={`transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-8 scale-95'
            }`}
          >
            <div className="rounded-3xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 border border-slate-800 p-8 relative overflow-hidden backdrop-blur-sm">
              {/* Background gradient effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-indigo-500/10 to-purple-500/10 opacity-50"></div>
              
              {/* Stats grid */}
              <div className="relative z-10 space-y-6">
                <h3 className="text-2xl font-bold text-white mb-6">Quick Stats</h3>
                <div className="space-y-4">
                  {stats.map((stat, index) => (
                    <div
                      key={stat.label}
                      className={`p-4 rounded-xl bg-slate-900/50 border border-slate-800/50 backdrop-blur-sm transition-all duration-500 hover:border-blue-500/50 hover:bg-slate-900/70 ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                      }`}
                      style={{ transitionDelay: `${(index + 3) * 100}ms` }}
                    >
                      <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
                      <div className="text-sm text-slate-400 font-medium">{stat.label}</div>
                    </div>
                  ))}
                </div>
                
                {/* Additional info card */}
                <div 
                  className={`mt-6 p-4 rounded-xl bg-gradient-to-br from-blue-500/10 to-indigo-500/10 border border-blue-500/20 backdrop-blur-sm transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: '600ms' }}
                >
                  <div className="text-sm text-blue-300 font-medium">
                    {t('about.stats.learning')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

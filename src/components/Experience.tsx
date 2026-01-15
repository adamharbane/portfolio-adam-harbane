'use client';

import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Experience() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  const experiences = [
    {
      company: 'Acensi',
      position: t('experience.acensi.position'),
      type: t('experience.acensi.type'),
      period: t('experience.acensi.period'),
      description: t('experience.acensi.description'),
      technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
    },
    {
      company: 'HeyCharles',
      position: t('experience.heycharles.position'),
      type: t('experience.heycharles.type'),
      period: t('experience.heycharles.period'),
      description: t('experience.heycharles.description'),
      technologies: ['React', 'JavaScript', 'Node.js', 'MongoDB'],
    },
  ];

  return (
    <section
      id="experience"
      className="py-32 bg-[#0a0a0a] relative overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-950/25 via-purple-950/15 to-indigo-950/25"></div>
        
        {/* Animated orbs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/15 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/15 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/12 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
        
        {/* Additional animated elements */}
        <div className="absolute top-20 right-20 w-40 h-40 bg-cyan-500/12 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 bg-pink-500/12 rounded-full blur-2xl animate-pulse animation-delay-2000"></div>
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
            {t('experience.title')}
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl">
            {t('experience.subtitle')}
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`bg-[#111111] rounded-2xl border border-slate-800 p-8 transition-all duration-500 hover:border-slate-700 hover:bg-[#151515] hover:shadow-2xl hover:shadow-blue-500/10 ${
                isVisible
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 translate-x-8'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-bold text-white">
                      {exp.position}
                    </h3>
                    <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-xs font-medium text-blue-300">
                      {exp.type}
                    </span>
                  </div>
                  <p className="text-xl font-semibold text-blue-400 mb-2">
                    {exp.company}
                  </p>
                  <p className="text-sm text-slate-400">
                    {exp.period}
                  </p>
                </div>
              </div>
              
              <p className="text-slate-300 mb-6 leading-relaxed">
                {exp.description}
              </p>
              
              <div>
                <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
                  {t('experience.technologies')}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-slate-300 text-sm font-medium hover:border-blue-500/50 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


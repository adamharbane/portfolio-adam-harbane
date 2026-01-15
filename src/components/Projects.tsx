'use client';

import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Projects() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const projects = [
    {
      title: t('projects.desk.title'),
      description: t('projects.desk.description'),
      technologies: ['React', 'Next.js', 'TypeScript', 'Node.js'],
      image: '💼',
      role: t('projects.leadDeveloper'),
    },
    {
      title: t('projects.tv.title'),
      description: t('projects.tv.description'),
      technologies: ['React', 'Next.js', 'TypeScript', 'Node.js'],
      image: '📺',
      role: t('projects.leadDeveloper'),
    },
    {
      title: t('projects.carpooling.title'),
      description: t('projects.carpooling.description'),
      technologies: ['React', 'JavaScript', 'CSS', 'API Integration'],
      image: '🚗',
      role: t('projects.developer'),
    },
    {
      title: t('projects.concierge.title'),
      description: t('projects.concierge.description'),
      technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
      image: '🏠',
      role: t('projects.internDeveloper'),
    },
  ];

  return (
    <section id="projects" className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background effects - plus vivant */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-950/25 via-purple-950/15 to-indigo-950/25"></div>
        
        {/* Animated orbs */}
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-500/15 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-indigo-500/15 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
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
            {t('projects.title')}
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl">
            {t('projects.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`group bg-[#111111] rounded-2xl border border-slate-800 overflow-hidden transition-all duration-300 hover:border-slate-700 hover:bg-[#151515] ${
                hoveredIndex === index
                  ? 'shadow-2xl shadow-blue-500/20'
                  : ''
              } ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="h-48 relative overflow-hidden rounded-t-2xl">
                {/* Base gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
                
                {/* Animated gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-indigo-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Pattern overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:20px_20px] opacity-50"></div>
                
                {/* Animated orbs */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                
                {/* Icon/Emoji */}
                <div className="relative z-10 h-full flex items-center justify-center">
                  <div className="text-7xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 filter drop-shadow-2xl">
                    {project.image}
                  </div>
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-2xl font-bold text-white">
                    {project.title}
                  </h3>
                  {project.role && (
                    <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-xs font-medium text-blue-300">
                      {project.role}
                    </span>
                  )}
                </div>
                <p className="text-slate-300 mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-slate-300 text-sm font-medium hover:border-blue-500/50 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <button className="text-white font-medium hover:text-blue-400 transition-colors flex items-center gap-2">
                  {t('projects.viewProject')}
                  <span className="transform group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

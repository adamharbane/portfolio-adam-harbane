'use client';

import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useEffect, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Skills() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();
  const [animatedSkills, setAnimatedSkills] = useState<Record<string, boolean>>({});

  type SkillLevel = 'beginner' | 'intermediate' | 'advanced';

  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React', level: 'intermediate' as SkillLevel },
        { name: 'Next.js', level: 'intermediate' as SkillLevel },
        { name: 'TypeScript', level: 'intermediate' as SkillLevel },
        { name: 'Tailwind CSS', level: 'advanced' as SkillLevel },
        { name: 'JavaScript', level: 'advanced' as SkillLevel },
        { name: 'HTML/CSS', level: 'advanced' as SkillLevel },
      ],
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', level: 'intermediate' as SkillLevel },
        { name: 'Express', level: 'intermediate' as SkillLevel },
        { name: 'MongoDB', level: 'intermediate' as SkillLevel },
        { name: 'PostgreSQL', level: 'intermediate' as SkillLevel },
        { name: 'RESTful APIs', level: 'intermediate' as SkillLevel },
        { name: 'Authentication', level: 'intermediate' as SkillLevel },
      ],
    },
    {
      title: 'Tools & Others',
      skills: [
        { name: 'Git', level: 'advanced' as SkillLevel },
        { name: 'Docker', level: 'intermediate' as SkillLevel },
        { name: 'GitLab', level: 'intermediate' as SkillLevel },
        { name: 'Figma', level: 'intermediate' as SkillLevel },
        { name: 'VS Code', level: 'advanced' as SkillLevel },
        { name: 'Agile/Scrum', level: 'intermediate' as SkillLevel },
      ],
    },
  ];

  const getLevelConfig = (level: SkillLevel) => {
    const labels: Record<SkillLevel, string> = {
      beginner: t('skills.levels.beginner') || 'Beginner',
      intermediate: t('skills.levels.intermediate') || 'Intermediate',
      advanced: t('skills.levels.advanced') || 'Advanced',
    };

    switch (level) {
      case 'beginner':
        return { 
          label: labels.beginner, 
          width: 33, 
          color: 'from-blue-500 to-cyan-500',
          bgColor: 'bg-blue-500/10',
          borderColor: 'border-blue-500/30',
          textColor: 'text-blue-300'
        };
      case 'intermediate':
        return { 
          label: labels.intermediate, 
          width: 66, 
          color: 'from-indigo-500 to-purple-500',
          bgColor: 'bg-indigo-500/10',
          borderColor: 'border-indigo-500/30',
          textColor: 'text-indigo-300'
        };
      case 'advanced':
        return { 
          label: labels.advanced, 
          width: 100, 
          color: 'from-purple-500 to-pink-500',
          bgColor: 'bg-purple-500/10',
          borderColor: 'border-purple-500/30',
          textColor: 'text-purple-300'
        };
    }
  };

  useEffect(() => {
    if (isVisible) {
      skillCategories.forEach((category) => {
        category.skills.forEach((skill) => {
          setTimeout(() => {
            setAnimatedSkills((prev) => ({
              ...prev,
              [skill.name]: true,
            }));
          }, 200);
        });
      });
    }
  }, [isVisible]);

  return (
    <section
      id="skills"
      className="py-32 bg-[#111111] relative overflow-hidden"
    >
      {/* Background effects - plus vivant */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-indigo-950/20 via-transparent to-blue-950/20"></div>
        
        {/* Animated orbs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-500/12 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-500/12 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
        
        {/* Floating particles effect */}
        <div className="absolute top-10 left-10 w-24 h-24 bg-cyan-500/15 rounded-full blur-xl animate-float"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-pink-500/15 rounded-full blur-xl animate-float animation-delay-2000"></div>
        <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-blue-500/15 rounded-full blur-xl animate-float animation-delay-4000"></div>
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
            {t('skills.title')}
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl">
            {t('skills.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className={`bg-[#0a0a0a] rounded-2xl p-8 border border-slate-800 transition-all duration-500 hover:border-slate-700 hover:bg-[#0f0f0f] hover:shadow-2xl hover:shadow-blue-500/10 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${categoryIndex * 100}ms` }}
            >
              <h3 className="text-xl font-bold text-white mb-8">
                {category.title}
              </h3>
              <div className="space-y-6">
                {category.skills.map((skill) => {
                  const config = getLevelConfig(skill.level);
                  return (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-slate-300 font-medium text-sm">
                          {skill.name}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${config.bgColor} ${config.borderColor} border ${config.textColor}`}>
                          {config.label}
                        </span>
                      </div>
                      <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden">
                        <div
                          className={`bg-gradient-to-r ${config.color} h-2.5 rounded-full transition-all duration-1000 ease-out relative ${
                            animatedSkills[skill.name] ? 'opacity-100' : 'opacity-0'
                          }`}
                          style={{ 
                            width: animatedSkills[skill.name] ? `${config.width}%` : '0%',
                          }}
                        >
                          <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

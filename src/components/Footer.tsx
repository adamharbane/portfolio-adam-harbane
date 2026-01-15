'use client';

import LinkedInIcon from './icons/LinkedInIcon';
import GitHubIcon from './icons/GitHubIcon';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-[#0a0a0a] border-t border-slate-800 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">
              Portfolio
            </h3>
            <p className="text-slate-400 text-sm">
              {t('footer.description')}
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              {t('footer.navigation')}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="text-slate-400 hover:text-white transition-colors">
                  {t('nav.home')}
                </a>
              </li>
              <li>
                <a href="#about" className="text-slate-400 hover:text-white transition-colors">
                  {t('nav.about')}
                </a>
              </li>
              <li>
                <a href="#experience" className="text-slate-400 hover:text-white transition-colors">
                  {t('nav.experience')}
                </a>
              </li>
              <li>
                <a href="#skills" className="text-slate-400 hover:text-white transition-colors">
                  {t('nav.skills')}
                </a>
              </li>
              <li>
                <a href="#projects" className="text-slate-400 hover:text-white transition-colors">
                  {t('nav.projects')}
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-400 hover:text-white transition-colors">
                  {t('nav.contact')}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              {t('footer.social')}
            </h4>
            <div className="flex gap-4">
              <a
                href="mailto:hadam92@outlook.fr"
                className="w-10 h-10 bg-slate-900 border border-slate-800 rounded-lg flex items-center justify-center hover:border-slate-700 transition-colors"
                aria-label="Email"
              >
                <span className="text-lg">📧</span>
              </a>
              <a
                href="https://www.linkedin.com/in/adam-harbane/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-900 border border-slate-800 rounded-lg flex items-center justify-center hover:border-slate-700 transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://github.com/adamharbane"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-900 border border-slate-800 rounded-lg flex items-center justify-center hover:border-slate-700 transition-colors"
                aria-label="GitHub"
              >
                <GitHubIcon className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-800 text-center text-sm text-slate-400">
          <p>&copy; 2024 Portfolio. {t('footer.rights')}.</p>
        </div>
      </div>
    </footer>
  );
}

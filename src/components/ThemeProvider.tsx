'use client';

import { useEffect } from 'react';

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Forcer le dark mode au chargement
    const root = document.documentElement;
    const savedTheme = localStorage.getItem('theme');
    
    if (!savedTheme) {
      // Si aucun thème sauvegardé, forcer dark mode
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      // Sinon appliquer le thème sauvegardé
      if (savedTheme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  }, []);

  return <>{children}</>;
}


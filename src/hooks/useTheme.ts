import { useEffect, useState } from 'react';

export type Theme = 'dark' | 'light';

function getSystemTheme(): Theme {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  return 'dark';
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      // Clear any legacy persistent localStorage theme so fresh visits always follow browser theme (Auto)
      if (localStorage.getItem('theme')) {
        localStorage.removeItem('theme');
      }
      const sessionOverride = sessionStorage.getItem('theme_session');
      if (sessionOverride === 'light' || sessionOverride === 'dark') {
        return sessionOverride;
      }
    } catch {
      // ignore storage access issues
    }
    return getSystemTheme();
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }

    // Update <meta name="color-scheme"> for native controls, scrollbars, and browser UI
    let metaColorScheme = document.querySelector('meta[name="color-scheme"]');
    if (!metaColorScheme) {
      metaColorScheme = document.createElement('meta');
      metaColorScheme.setAttribute('name', 'color-scheme');
      document.head.appendChild(metaColorScheme);
    }
    metaColorScheme.setAttribute('content', theme);
  }, [theme]);

  // Sync automatically whenever the OS/browser theme preference changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: light)');
    const handleChange = (e: MediaQueryListEvent) => {
      try {
        sessionStorage.removeItem('theme_session');
      } catch {
        // ignore
      }
      setTheme(e.matches ? 'light' : 'dark');
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggleTheme = () => {
    const applyToggle = () => {
      setTheme((prev) => {
        const next: Theme = prev === 'dark' ? 'light' : 'dark';
        try {
          sessionStorage.setItem('theme_session', next);
        } catch {
          // ignore
        }
        return next;
      });
    };

    const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
    if (!doc.startViewTransition) {
      applyToggle();
      return;
    }
    doc.startViewTransition(applyToggle);
  };

  return { theme, toggleTheme, isDark: theme === 'dark' };
}

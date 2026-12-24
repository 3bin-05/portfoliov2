import { useEffect, useState, useRef, Suspense, lazy } from 'react';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import { useTheme } from './hooks/useTheme';
import { useSound } from './hooks/useSound';
import { BrowserShell } from './components/BrowserShell';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { DeferredSection, triggerDeferredReveal } from './components/DeferredSection';
import { HeroProfile } from './sections/HeroProfile';
import { MinimalLoader } from './components/MinimalLoader';
import { SocialLinks } from './components/ui/social-links';

const StaggeredMenu = lazy(() => import('./components/StaggeredMenu').then(mod => ({ default: mod.StaggeredMenu })));
const ContactModal = lazy(() => import('./components/ContactModal').then(mod => ({ default: mod.ContactModal })));
const CopyrightModal = lazy(() => import('./components/CopyrightModal').then(mod => ({ default: mod.CopyrightModal })));

const Works = lazy(() => import('./sections/Works').then(mod => ({ default: mod.Works })));
const LearningArchive = lazy(() => import('./sections/LearningArchive').then(mod => ({ default: mod.LearningArchive })));
const About = lazy(() => import('./sections/About').then(mod => ({ default: mod.About })));
const StackBelt = lazy(() => import('./sections/StackBelt').then(mod => ({ default: mod.StackBelt })));
const Stats = lazy(() => import('./sections/Stats').then(mod => ({ default: mod.Stats })));
const Events = lazy(() => import('./sections/Events').then(mod => ({ default: mod.Events })));
const Contact = lazy(() => import('./sections/Contact').then(mod => ({ default: mod.Contact })));
const MomentsAndMakes = lazy(() => import('./sections/MomentsAndMakes').then(mod => ({ default: mod.MomentsAndMakes })));
const Footer = lazy(() => import('./sections/Footer').then(mod => ({ default: mod.Footer })));
const AboutPage = lazy(() => import('./pages/AboutPage').then(mod => ({ default: mod.AboutPage })));

function normalizePath(pathname: string): string {
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

function App() {
  const { toggleTheme, isDark } = useTheme();
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isCopyrightOpen, setIsCopyrightOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isDesktopViewport, setIsDesktopViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [currentPath, setCurrentPath] = useState<string>(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktopViewport(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  const { playClick, playType } = useSound(isLoaded);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const isAbout = currentPath === '/about';
    const canonicalHref = isAbout
      ? 'https://www.ebinreji.online/about'
      : 'https://www.ebinreji.online/';
    const pageDesc = isAbout
      ? 'Learn more about Ebin Reji — B.Tech CSE undergraduate at Sree Buddha College of Engineering, Kerala, software developer, four-time hackathon winner, and community builder.'
      : 'Ebin Reji is a Computer Science undergraduate and software developer from Kerala, exploring full-stack development, UI/UX, applied AI and meaningful digital products.';

    document.title = isAbout
      ? 'About | Ebin Reji — Software Developer'
      : 'Ebin Reji | Software Developer — Kerala, India';

    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalHref);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalHref);
    document.querySelector('meta[name="description"]')?.setAttribute('content', pageDesc);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', pageDesc);

    if (isAbout) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }
  }, [currentPath]);

  const navigateTo = (path: string, hash?: string) => {
    const targetPath = normalizePath(path);
    const url = hash ? `${targetPath}${hash}` : targetPath;
    if (window.location.pathname + window.location.hash !== url) {
      window.history.pushState({}, '', url);
    }
    setCurrentPath(targetPath);

    if (targetPath === '/about') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
      return;
    }

    if (hash) {
      triggerDeferredReveal();
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 120);
    } else {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: false });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleMobileScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    playClick();
    triggerDeferredReveal();
    if (currentPath !== '/') {
      navigateTo('/', href);
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const menuItems = [
    { label: 'About', link: '#about', onClick: (e: React.MouseEvent<HTMLAnchorElement>) => handleMobileScroll(e, '#about') },
    { label: 'Projects', link: '#works', onClick: (e: React.MouseEvent<HTMLAnchorElement>) => handleMobileScroll(e, '#works') },
    { label: 'Learning', link: '#learning', onClick: (e: React.MouseEvent<HTMLAnchorElement>) => handleMobileScroll(e, '#learning') },
    { label: 'Experience', link: '#events', onClick: (e: React.MouseEvent<HTMLAnchorElement>) => handleMobileScroll(e, '#events') },
    { label: 'Moments', link: '#moments', onClick: (e: React.MouseEvent<HTMLAnchorElement>) => handleMobileScroll(e, '#moments') },
    { label: 'Contact', link: '#contact', onClick: (e: React.MouseEvent<HTMLAnchorElement>) => handleMobileScroll(e, '#contact') },
  ];

  const socialItems = [
    { label: 'GitHub', link: 'https://github.com/3bin-05' },
    { label: 'LinkedIn', link: 'https://www.linkedin.com/in/ebin-reji/' }
  ];

  // Initialize Lenis globally on window once
  useEffect(() => {
    if (!isLoaded) return;
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;
    lenis.start();

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isLoaded]);

  return (
    <div className="relative min-h-screen select-none overflow-x-clip">
      {/* High-fidelity Noise Overlay */}
      <div className="noise-overlay" />
      
      {/* Dynamic Ambient Spotlight */}
      <div className="spotlight" />

      {/* Aesthetic Custom Cursor */}
      <CustomCursor />

      {/* Social Links widget on the right */}
      <SocialLinks
        links={[
          { platform: "linkedin", href: "https://www.linkedin.com/in/ebin-reji/" },
          { platform: "github", href: "https://github.com/3bin-05" },
          { platform: "instagram", href: "https://www.instagram.com/_simply._.ebin_?igsh=MWZkOTdoZnJvOG1pdw==" },
          { platform: "mail", href: "mailto:ebin05reji@gmail.com" },
        ]}
      />

      {/* Minimal Loader Overlay */}
      <AnimatePresence mode="wait">
        {!isLoaded && (
          <MinimalLoader onComplete={() => setIsLoaded(true)} />
        )}
      </AnimatePresence>

      {/* Mock Operating System Desktop Container */}
      <div className="w-full h-full flex flex-col">
        {currentPath === '/' && (
          /* Sticky Hero on Desktop, Normal Continuous Flow on Mobile */
          <div className="relative md:sticky md:top-0 w-full h-auto md:h-screen z-0 md:overflow-hidden">
            <HeroProfile
              isDark={isDark}
              toggleTheme={toggleTheme}
              playClick={playClick}
              playType={playType}
              onContactClick={() => setIsContactOpen(true)}
            />
          </div>
        )}

        {/* Portfolio Body and Browser Shell (scrolls over hero on desktop, continuous on mobile) */}
        <div className="relative z-10 w-full">
          {currentPath === '/about' ? (
            <>
              {isDesktopViewport ? (
                <Navbar
                  playClick={playClick}
                  playType={playType}
                  isDark={isDark}
                  toggleTheme={toggleTheme}
                  activePath={currentPath}
                  onNavigateHome={(hash) => navigateTo('/', hash)}
                />
              ) : (
                <Suspense fallback={null}>
                  <StaggeredMenu
                    className="md:hidden"
                    isFixed={true}
                    position="right"
                    items={menuItems}
                    socialItems={socialItems}
                    displaySocials={false}
                    displayItemNumbering={true}
                    menuButtonColor="var(--text-primary)"
                    openMenuButtonColor="var(--text-primary)"
                    changeMenuColorOnOpen={false}
                    colors={['var(--bg-elevated)', 'var(--color-accent)']}
                    accentColor="var(--color-accent)"
                    isDark={isDark}
                    onThemeToggle={toggleTheme}
                    onLogoClick={() => navigateTo('/')}
                  />
                </Suspense>
              )}

              <div className="relative z-10 bg-[var(--bg-primary)]">
                <Suspense fallback={
                  <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)]">
                    <span className="font-mono text-xs text-[var(--text-secondary)] animate-pulse">Loading story...</span>
                  </div>
                }>
                  <AboutPage
                    playClick={playClick}
                    playType={playType}
                    onNavigateHome={(hash) => navigateTo('/', hash)}
                    onContactClick={() => setIsContactOpen(true)}
                  />
                </Suspense>
              </div>
            </>
          ) : (
            <BrowserShell playClick={playClick} playType={playType}>
              {isDesktopViewport ? (
                <Navbar 
                  playClick={playClick} 
                  playType={playType} 
                  isDark={isDark}
                  toggleTheme={toggleTheme}
                  activePath={currentPath}
                  onNavigateHome={(hash) => navigateTo('/', hash)}
                />
              ) : (
                <Suspense fallback={null}>
                  <StaggeredMenu
                    className="md:hidden"
                    isFixed={true}
                    position="right"
                    items={menuItems}
                    socialItems={socialItems}
                    displaySocials={false}
                    displayItemNumbering={true}
                    menuButtonColor="var(--text-primary)"
                    openMenuButtonColor="var(--text-primary)"
                    changeMenuColorOnOpen={false}
                    colors={['var(--bg-elevated)', 'var(--color-accent)']}
                    accentColor="var(--color-accent)"
                    isDark={isDark}
                    onThemeToggle={toggleTheme}
                    onLogoClick={() => navigateTo('/')}
                  />
                </Suspense>
              )}

              {/* Portfolio Body Sections */}
              <div className="relative z-10 bg-[var(--bg-primary)] border-t border-[var(--border-color)]">
                <Suspense fallback={null}>
                  <About
                    playClick={playClick}
                    playType={playType}
                    onMoreAboutClick={() => navigateTo('/about')}
                  />
                </Suspense>
                <DeferredSection minHeight="320px">
                  <Suspense fallback={null}>
                    <StackBelt playType={playType} />
                  </Suspense>
                </DeferredSection>
                <DeferredSection id="stats" minHeight="780px">
                  <Suspense fallback={null}>
                    <Stats playClick={playClick} playType={playType} />
                  </Suspense>
                </DeferredSection>
                <DeferredSection id="works" minHeight="800px">
                  <Suspense fallback={null}>
                    <Works playClick={playClick} playType={playType} />
                  </Suspense>
                </DeferredSection>
                <DeferredSection id="learning" minHeight="560px">
                  <Suspense fallback={null}>
                    <LearningArchive playClick={playClick} playType={playType} />
                  </Suspense>
                </DeferredSection>
                <DeferredSection id="events" minHeight="720px">
                  <Suspense fallback={null}>
                    <Events playClick={playClick} playType={playType} isDark={isDark} />
                  </Suspense>
                </DeferredSection>
                <DeferredSection id="moments" minHeight="900px">
                  <Suspense fallback={null}>
                    <MomentsAndMakes playClick={playClick} playType={playType} />
                  </Suspense>
                </DeferredSection>
                <DeferredSection id="contact" minHeight="540px">
                  <Suspense fallback={null}>
                    <Contact playClick={playClick} playType={playType} onContactClick={() => setIsContactOpen(true)} />
                  </Suspense>
                </DeferredSection>
              </div>
            </BrowserShell>
          )}

          {/* Footer outside BrowserShell */}
          <DeferredSection minHeight="340px" rootMargin="950px 0px">
            <Suspense fallback={null}>
              <Footer
                playClick={playClick}
                playType={playType}
                onContactClick={() => setIsContactOpen(true)}
                onCopyrightClick={() => setIsCopyrightOpen(true)}
                activePath={currentPath}
                onNavigateHome={(hash) => navigateTo('/', hash)}
              />
            </Suspense>
          </DeferredSection>
        </div>
      </div>

      {/* Global Contact Form Modal Overlay */}
      <AnimatePresence>
        {isContactOpen && (
          <Suspense fallback={null}>
            <ContactModal
              playClick={playClick}
              playType={playType}
              onClose={() => setIsContactOpen(false)}
            />
          </Suspense>
        )}
      </AnimatePresence>

      {/* Copyright & Usage Policy Modal */}
      <Suspense fallback={null}>
        <CopyrightModal
          isOpen={isCopyrightOpen}
          onClose={() => setIsCopyrightOpen(false)}
          playClick={playClick}
          playType={playType}
        />
      </Suspense>
    </div>
  );
}

export default App;

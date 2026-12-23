import { ArrowUp, Mail, Scale } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from '../components/SocialIcons';

// Auto-updates each calendar year without a build change
const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  playClick: () => void;
  playType: () => void;
  onContactClick?: () => void;
  onCopyrightClick?: () => void;
  onNavigateHome?: (hash?: string) => void;
  activePath?: string;
}

export function Footer({ playClick, playType, onContactClick, onCopyrightClick, onNavigateHome, activePath = '/' }: FooterProps) {
  const scrollToTop = () => {
    playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleIndexClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    playClick();
    if (activePath !== '/' && onNavigateHome) {
      e.preventDefault();
      onNavigateHome(hash);
    }
  };

  return (
    <footer className={`w-full ${activePath === '/about' ? 'pt-12' : 'pt-4'} pb-8 px-6 md:px-12 xl:px-16 bg-[var(--bg-hero)] relative z-10 text-[var(--text-secondary)] overflow-hidden`}>
      {activePath === '/about' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[var(--bg-primary)] to-transparent"
        />
      )}
      <div className="max-w-7xl mx-auto flex flex-col gap-4 sm:gap-6 relative z-10">
        
        {/* Top 3-Column Grid: PROFILE | INDEX | CONNECT */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14">
          
          {/* Column 1: PROFILE (Col-span 5) */}
          <div className="md:col-span-5">
            {/* Section Header with Line */}
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[var(--color-accent)]">
                PROFILE
              </span>
              <div className="h-px bg-[var(--color-accent)]/20 flex-1" />
            </div>

            {/* Japanese Typography & Subtext */}
            <h3 
              className="font-semibold text-4xl sm:text-5xl lg:text-6xl leading-none text-[var(--color-accent)] tracking-tight m-0"
              style={{ fontFamily: '"Noto Serif JP", var(--font-serif), serif' }}
            >
              エビン・レジ
            </h3>

            <div className="font-mono text-xs uppercase mt-3 tracking-[0.35em] text-[var(--text-primary)] opacity-85">
              EBIN REJI
            </div>

            <p className="font-mono text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm mt-5 mb-0">
              Computer Science Undergraduate · Software Development · UI/UX · Applied AI
            </p>
          </div>

          {/* Column 2: INDEX (Col-span 3) */}
          <div className="md:col-span-3">
            {/* Section Header with Line */}
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[var(--color-accent)]">
                INDEX
              </span>
              <div className="h-px bg-[var(--color-accent)]/20 flex-1" />
            </div>

            <ul className="space-y-3 font-mono text-sm">
              <li>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); scrollToTop(); }} 
                  onMouseEnter={playType}
                  className="text-[var(--text-secondary)] hover:text-[var(--color-accent)] transition-colors inline-block"
                >
                  Top
                </a>
              </li>
              <li>
                <a 
                  href="#works" 
                  onClick={(e) => handleIndexClick(e, '#works')}
                  onMouseEnter={playType} 
                  className="text-[var(--text-secondary)] hover:text-[var(--color-accent)] transition-colors inline-block"
                >
                  Projects
                </a>
              </li>
              <li>
                <a 
                  href="#about" 
                  onClick={(e) => handleIndexClick(e, '#about')}
                  onMouseEnter={playType} 
                  className="text-[var(--text-secondary)] hover:text-[var(--color-accent)] transition-colors inline-block"
                >
                  About
                </a>
              </li>
              <li>
                <a 
                  href="#events" 
                  onClick={(e) => handleIndexClick(e, '#events')}
                  onMouseEnter={playType} 
                  className="text-[var(--text-secondary)] hover:text-[var(--color-accent)] transition-colors inline-block"
                >
                  Experience
                </a>
              </li>
              <li>
                <a 
                  href="#contact" 
                  onClick={(e) => handleIndexClick(e, '#contact')}
                  onMouseEnter={playType} 
                  className="text-[var(--text-secondary)] hover:text-[var(--color-accent)] transition-colors inline-block"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: CONNECT (Col-span 4) */}
          <div className="md:col-span-4">
            {/* Section Header with Line */}
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[var(--color-accent)]">
                CONNECT
              </span>
              <div className="h-px bg-[var(--color-accent)]/20 flex-1" />
            </div>

            <ul className="space-y-3 font-mono text-sm">
              <li>
                <button
                  onClick={() => {
                    playClick();
                    onContactClick?.();
                  }}
                  onMouseEnter={playType}
                  className="hover:text-[var(--color-accent)] text-[var(--text-secondary)] transition-colors flex items-center gap-2 cursor-pointer bg-transparent border-0 p-0 text-[inherit]"
                >
                  <Mail size={13} className="shrink-0 text-[var(--color-accent)]/80" />
                  <span>Email</span>
                </button>
              </li>
              <li>
                <a
                  href="https://github.com/3bin-05"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  onMouseEnter={playType}
                  className="hover:text-[var(--color-accent)] text-[var(--text-secondary)] transition-colors flex items-center gap-2"
                >
                  <GithubIcon size={13} className="shrink-0 text-[var(--color-accent)]/80" />
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/ebin-reji/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  onMouseEnter={playType}
                  className="hover:text-[var(--color-accent)] text-[var(--text-secondary)] transition-colors flex items-center gap-2"
                >
                  <LinkedinIcon size={13} className="shrink-0 text-[var(--color-accent)]/80" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/_simply._.ebin_?igsh=MWZkOTdoZnJvOG1pdw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  onMouseEnter={playType}
                  className="hover:text-[var(--color-accent)] text-[var(--text-secondary)] transition-colors flex items-center gap-2"
                >
                  <InstagramIcon size={13} className="shrink-0 text-[var(--color-accent)]/80" />
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <button
                  onClick={() => {
                    playClick();
                    onCopyrightClick?.();
                  }}
                  onMouseEnter={playType}
                  className="hover:text-[var(--color-accent)] text-[var(--text-secondary)] transition-colors flex items-center gap-2 cursor-pointer bg-transparent border-0 p-0 text-[inherit]"
                >
                  <Scale size={13} className="shrink-0 text-[var(--color-accent)]/80" />
                  <span>Copyright & Usage</span>
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Giant Watermark + Overlay Bar */}
        <div className="relative w-full pt-0 sm:pt-2 select-none">
          
          {/* Giant EBIN REJI Typography Watermark */}
          <div 
            className="w-full flex items-baseline justify-between font-sans font-black uppercase tracking-[-0.02em] leading-[0.78] text-[clamp(4.2rem,19.2vw,22rem)] bg-gradient-to-b from-[var(--color-accent)]/40 via-[var(--color-accent)]/12 to-transparent bg-clip-text text-transparent select-none pointer-events-none"
            aria-hidden="true"
          >
            <span className="tracking-[-0.01em]">EBIN</span>
            <span className="tracking-[-0.01em]">REJI</span>
          </div>

          {/* Bottom Bar: Copyright Credits & Back to Top */}
          <div className="relative z-10 -mt-5 sm:-mt-8 md:-mt-10 pb-2 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-[var(--text-secondary)]">
            
            {/* Copyright */}
            <div className="flex items-center flex-wrap gap-1 text-center sm:text-left justify-center sm:justify-start">
              <span>© {CURRENT_YEAR} Ebin Reji</span>
            </div>

            {/* Back to Top Pill Button */}
            <button
              onClick={scrollToTop}
              onMouseEnter={playType}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-elevated)]/90 backdrop-blur-xs text-[var(--text-secondary)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] text-xs font-mono transition-all cursor-pointer group shadow-[var(--shadow-sm)] shrink-0"
            >
              <span>Back to Top</span>
              <ArrowUp size={12} className="group-hover:-translate-y-0.5 transition-transform" />
            </button>

          </div>

        </div>

      </div>
    </footer>
  );
}

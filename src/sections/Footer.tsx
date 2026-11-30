import { ArrowUp, Mail, Scale } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon, XIcon } from '../components/SocialIcons';

// Auto-updates each calendar year without a build change
const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  playClick: () => void;
  playType: () => void;
  onContactClick?: () => void;
  onCopyrightClick?: () => void;
}

export function Footer({ playClick, playType, onContactClick, onCopyrightClick }: FooterProps) {
  const scrollToTop = () => {
    playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full pt-12 pb-8 px-6 md:px-12 xl:px-16 bg-[var(--bg-hero)] relative z-10 text-[var(--text-secondary)] overflow-hidden border-t border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        
        {/* Top 3-Column Grid: MENU | INDEX | CONNECT */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14">
          
          {/* Column 1: MENU (Col-span 5) */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              {/* Section Header with Line */}
              <div className="flex items-center gap-3 mb-6">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[#dccfb3]">
                  MENU
                </span>
                <div className="h-px bg-[#dccfb3]/20 flex-1" />
              </div>

              {/* Japanese Typography & Subtext */}
              <h3 
                className="font-semibold text-4xl sm:text-5xl lg:text-6xl leading-none text-[#dccfb3] tracking-tight m-0"
                style={{ fontFamily: '"Noto Serif JP", var(--font-serif), serif' }}
              >
                エビン・レジ
              </h3>

              <div 
                className="font-mono text-xs uppercase mt-3 tracking-[0.35em]"
                style={{ color: '#D7D7D7' }}
              >
                EBIN REJI
              </div>

              <p className="font-mono text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm mt-5 mb-0">
                Computer Science Student • UI/UX • Web Development
              </p>
            </div>

            {/* Social Icons Row */}
            <div className="mt-8">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#71717a] block mb-2.5">
                SOCIALS
              </span>
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/3bin-05"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  onMouseEnter={playType}
                  className="flex items-center justify-center w-8 h-8 rounded-full border border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[#dccfb3] hover:border-[#dccfb3] transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  title="GitHub"
                  aria-label="GitHub"
                >
                  <GithubIcon size={14} />
                </a>
                <a
                  href="https://www.linkedin.com/in/ebin-reji/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  onMouseEnter={playType}
                  className="flex items-center justify-center w-8 h-8 rounded-full border border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[#dccfb3] hover:border-[#dccfb3] transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  title="LinkedIn"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon size={14} />
                </a>
                <a
                  href="https://x.com/simply_ebin05"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  onMouseEnter={playType}
                  className="flex items-center justify-center w-8 h-8 rounded-full border border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[#dccfb3] hover:border-[#dccfb3] transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  title="X (Twitter)"
                  aria-label="X (Twitter)"
                >
                  <XIcon size={14} />
                </a>
                <a
                  href="https://www.instagram.com/_simply._.ebin_?igsh=MWZkOTdoZnJvOG1pdw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  onMouseEnter={playType}
                  className="flex items-center justify-center w-8 h-8 rounded-full border border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[#dccfb3] hover:border-[#dccfb3] transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  title="Instagram"
                  aria-label="Instagram"
                >
                  <InstagramIcon size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: INDEX (Col-span 3) */}
          <div className="md:col-span-3">
            {/* Section Header with Line */}
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[#dccfb3]">
                INDEX
              </span>
              <div className="h-px bg-[#dccfb3]/20 flex-1" />
            </div>

            <ul className="space-y-3 font-mono text-sm">
              <li>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); scrollToTop(); }} 
                  onMouseEnter={playType}
                  className="text-[var(--text-secondary)] hover:text-[#dccfb3] transition-colors inline-block"
                >
                  Top
                </a>
              </li>
              <li>
                <a 
                  href="#works" 
                  onClick={playClick}
                  onMouseEnter={playType} 
                  className="text-[var(--text-secondary)] hover:text-[#dccfb3] transition-colors inline-block"
                >
                  Projects
                </a>
              </li>
              <li>
                <a 
                  href="#about" 
                  onClick={playClick}
                  onMouseEnter={playType} 
                  className="text-[var(--text-secondary)] hover:text-[#dccfb3] transition-colors inline-block"
                >
                  About
                </a>
              </li>
              <li>
                <a 
                  href="#events" 
                  onClick={playClick}
                  onMouseEnter={playType} 
                  className="text-[var(--text-secondary)] hover:text-[#dccfb3] transition-colors inline-block"
                >
                  Experience
                </a>
              </li>
              <li>
                <a 
                  href="#contact" 
                  onClick={playClick}
                  onMouseEnter={playType} 
                  className="text-[var(--text-secondary)] hover:text-[#dccfb3] transition-colors inline-block"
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
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[#dccfb3]">
                  CONNECT
                </span>
                <div className="h-px bg-[#dccfb3]/20 flex-1" />
              </div>

              <ul className="space-y-3 font-mono text-sm">
                <li>
                  <button
                    onClick={() => {
                      playClick();
                      onContactClick?.();
                    }}
                    onMouseEnter={playType}
                    className="hover:text-[#dccfb3] text-[var(--text-secondary)] transition-colors flex items-center gap-2 cursor-pointer bg-transparent border-0 p-0 text-[inherit]"
                  >
                    <Mail size={13} className="shrink-0 text-[#dccfb3]/80" />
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
                    className="hover:text-[#dccfb3] text-[var(--text-secondary)] transition-colors flex items-center gap-2"
                  >
                    <GithubIcon size={13} className="shrink-0 text-[#dccfb3]/80" />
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
                    className="hover:text-[#dccfb3] text-[var(--text-secondary)] transition-colors flex items-center gap-2"
                  >
                    <LinkedinIcon size={13} className="shrink-0 text-[#dccfb3]/80" />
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
                    className="hover:text-[#dccfb3] text-[var(--text-secondary)] transition-colors flex items-center gap-2"
                  >
                    <InstagramIcon size={13} className="shrink-0 text-[#dccfb3]/80" />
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
                    className="hover:text-[#dccfb3] text-[var(--text-secondary)] transition-colors flex items-center gap-2 cursor-pointer bg-transparent border-0 p-0 text-[inherit]"
                  >
                    <Scale size={13} className="shrink-0 text-[#dccfb3]/80" />
                    <span>Copyright & Usage</span>
                  </button>
                </li>
              </ul>
          </div>

        </div>

        {/* Bottom Giant Watermark + Overlay Bar */}
        <div className="relative w-full pt-8 sm:pt-12 select-none">
          
          {/* Giant EBIN REJI Typography Watermark */}
          <div 
            className="w-full flex items-baseline justify-between font-sans font-black uppercase tracking-[-0.02em] leading-[0.78] text-[clamp(4.2rem,19.2vw,22rem)] bg-gradient-to-b from-[#dccfb3]/45 via-[#dccfb3]/15 to-[#dccfb3]/0 bg-clip-text text-transparent select-none pointer-events-none"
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
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-elevated)]/90 backdrop-blur-xs text-[var(--text-secondary)] hover:text-[#dccfb3] hover:border-[#dccfb3] text-xs font-mono transition-all cursor-pointer group shadow-sm shrink-0"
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

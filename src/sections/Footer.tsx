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

          {/* Column 3: CONNECT & Send a message (Col-span 4) */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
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

            {/* Send a message Pill Button */}
            <div className="mt-8">
              <button
                onClick={() => {
                  playClick();
                  onContactClick?.();
                }}
                onMouseEnter={playType}
                className="inline-flex items-center justify-center px-5 py-2 rounded-full border border-[#dccfb3]/40 hover:border-[#dccfb3] bg-transparent hover:bg-[#dccfb3]/10 text-xs font-mono text-[#dccfb3] transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                Send a message
              </button>
            </div>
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
            
            {/* Copyright & Tech Stack Credits */}
            <div className="flex items-center flex-wrap gap-1 text-center sm:text-left justify-center sm:justify-start">
              <span>© {CURRENT_YEAR} Ebin Reji — Designed with </span>
              <span className="inline-flex items-center text-[var(--text-primary)] font-semibold gap-1">
                <svg viewBox="13 18 85 78" width="15" height="14" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                  <path d="M89.6992 93.695C94.3659 97.195 101.366 94.8617 94.9492 88.445C75.6992 69.7783 79.7825 18.445 55.8659 18.445C31.9492 18.445 36.0325 69.7783 16.7825 88.445C9.78251 95.445 17.3658 97.195 22.0325 93.695C40.1159 81.445 38.9492 59.8617 55.8659 59.8617C72.7825 59.8617 71.6159 81.445 89.6992 93.695Z" fill="#3186FF" />
                  <mask id="antigravity-mask" maskUnits="userSpaceOnUse" x="13" y="18" width="85" height="78" style={{ maskType: 'alpha' }}>
                    <path d="M89.6992 93.695C94.3659 97.195 101.366 94.8617 94.9492 88.445C75.6992 69.7783 79.7825 18.445 55.8659 18.445C31.9492 18.445 36.0325 69.7783 16.7825 88.445C9.78251 95.445 17.3658 97.195 22.0325 93.695C40.1159 81.445 38.9492 59.8617 55.8659 59.8617C72.7825 59.8617 71.6159 81.445 89.6992 93.695Z" fill="black" />
                  </mask>
                  <g mask="url(#antigravity-mask)">
                    <g filter="url(#ag-filter0)"><ellipse cx="22.7873" cy="26.8098" rx="22.7873" ry="26.8098" transform="matrix(-0.112784 0.99362 -0.99362 -0.112781 66.2473 -15.5344)" fill="#FFE432" /></g>
                    <g filter="url(#ag-filter1)"><ellipse cx="96.491" cy="35.1231" rx="29.5007" ry="30.1492" transform="rotate(76.9243 96.491 35.1231)" fill="#FC413D" /></g>
                    <g filter="url(#ag-filter2)"><ellipse cx="9.02988" cy="41.6647" rx="30.832" ry="39.9417" transform="rotate(74.1257 9.02988 41.6647)" fill="#00B95C" /></g>
                    <g filter="url(#ag-filter3)"><ellipse cx="9.02988" cy="41.6647" rx="30.832" ry="39.9417" transform="rotate(74.1257 9.02988 41.6647)" fill="#00B95C" /></g>
                    <g filter="url(#ag-filter4)"><ellipse cx="11.2212" cy="42.8915" rx="30.22" ry="33.2695" transform="rotate(45.6065 11.2212 42.8915)" fill="#00B95C" /></g>
                    <g filter="url(#ag-filter5)"><ellipse cx="75.7546" cy="104.822" rx="29.0177" ry="27.943" transform="rotate(76.9243 75.7546 104.822)" fill="#3186FF" /></g>
                    <g filter="url(#ag-filter6)"><ellipse cx="33.5661" cy="35.4043" rx="33.5661" ry="35.4043" transform="matrix(-0.409539 0.912293 -0.912294 -0.409537 101.25 -15.1674)" fill="#FBBC04" /></g>
                    <g filter="url(#ag-filter7)"><path d="M2.56802 149.695C-15.8116 142.48 15.5987 83.1163 23.4093 63.2203C31.22 43.3244 52.4514 33.0447 70.831 40.26C89.2107 47.4753 110.996 87.2162 103.185 107.112C95.3742 127.008 20.9477 156.91 2.56802 149.695Z" fill="#3186FF" /></g>
                    <g filter="url(#ag-filter8)"><path d="M113.934 75.8079C109.013 81.5509 96.1724 78.6224 85.253 69.2667C74.3335 59.911 69.4704 47.6711 74.391 41.928C79.3116 36.185 92.1525 39.1136 103.072 48.4692C113.991 57.8249 118.855 70.0648 113.934 75.8079Z" fill="#749BFF" /></g>
                    <g filter="url(#ag-filter9)"><ellipse cx="92.611" cy="23.7962" rx="44.2411" ry="27.5016" transform="rotate(34.0763 92.611 23.7962)" fill="#FC413D" /></g>
                    <g filter="url(#ag-filter10)"><ellipse cx="23.4949" cy="29.5887" rx="23.7071" ry="13.7869" transform="rotate(112.516 23.4949 29.5887)" fill="#FFEE48" /></g>
                  </g>
                  <defs>
                    <filter id="ag-filter0" x="2.49348" y="-26.5423" width="69.0899" height="61.2525" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix" /><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" /><feGaussianBlur stdDeviation="3.89034" result="effect1_foregroundBlur" /></filter>
                    <filter id="ag-filter1" x="28.7524" y="-32.0333" width="135.477" height="134.313" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix" /><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" /><feGaussianBlur stdDeviation="18.8078" result="effect1_foregroundBlur" /></filter>
                    <filter id="ag-filter2" x="-62.2884" y="-21.9253" width="142.637" height="127.18" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix" /><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" /><feGaussianBlur stdDeviation="15.9884" result="effect1_foregroundBlur" /></filter>
                    <filter id="ag-filter3" x="-62.2884" y="-21.9253" width="142.637" height="127.18" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix" /><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" /><feGaussianBlur stdDeviation="15.9884" result="effect1_foregroundBlur" /></filter>
                    <filter id="ag-filter4" x="-52.5697" y="-20.8346" width="127.582" height="127.452" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix" /><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" /><feGaussianBlur stdDeviation="15.9884" result="effect1_foregroundBlur" /></filter>
                    <filter id="ag-filter5" x="17.3619" y="45.4646" width="116.786" height="118.715" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix" /><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" /><feGaussianBlur stdDeviation="15.1937" result="effect1_foregroundBlur" /></filter>
                    <filter id="ag-filter6" x="-7.44765" y="-60.4737" width="125.303" height="122.858" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix" /><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" /><feGaussianBlur stdDeviation="13.7698" result="effect1_foregroundBlur" /></filter>
                    <filter id="ag-filter7" x="-27.7086" y="13.3597" width="157.119" height="162.029" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix" /><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" /><feGaussianBlur stdDeviation="12.297" result="effect1_foregroundBlur" /></filter>
                    <filter id="ag-filter8" x="50.4638" y="16.981" width="87.3973" height="83.7738" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix" /><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" /><feGaussianBlur stdDeviation="11.0036" result="effect1_foregroundBlur" /></filter>
                    <filter id="ag-filter9" x="34.2604" y="-28.457" width="116.701" height="104.506" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix" /><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" /><feGaussianBlur stdDeviation="9.29385" result="effect1_foregroundBlur" /></filter>
                    <filter id="ag-filter10" x="-15.1522" y="-15.9493" width="77.2941" height="91.076" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix" /><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" /><feGaussianBlur stdDeviation="11.5027" result="effect1_foregroundBlur" /></filter>
                  </defs>
                </svg>
                Antigravity
              </span>
              <span>and Powered by</span>
              <span className="inline-flex items-center text-[var(--text-primary)] font-semibold gap-0.5">
                <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" className="shrink-0 text-[var(--text-primary)]">
                  <path d="M24 22.525H0L12 1.475L24 22.525Z" />
                </svg>
                Vercel
              </span>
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

import { Download, ArrowUpRight } from 'lucide-react';
import { KineticProfile } from '../components/KineticProfile';

interface AboutProps {
  playClick: () => void;
  playType: () => void;
  onMoreAboutClick?: () => void;
}

export function About({ playClick, playType, onMoreAboutClick }: AboutProps) {
  return (
    <section
      id="about"
      className="w-full py-24 px-6 md:px-12 xl:px-16 border-t border-[var(--border-color)] relative z-10 bg-[var(--bg-primary)]"
      itemScope
      itemType="https://schema.org/Person"
      itemID="https://www.ebinreji.online/#person"
    >
      {/* Hidden machine-readable identity anchors */}
      <meta itemProp="name" content="Ebin Reji" />
      <meta itemProp="givenName" content="Ebin" />
      <meta itemProp="familyName" content="Reji" />
      <meta itemProp="jobTitle" content="Software Developer" />
      <meta itemProp="url" content="https://www.ebinreji.online/" />
      <meta itemProp="sameAs" content="https://www.linkedin.com/in/ebin-reji/" />
      <meta itemProp="sameAs" content="https://github.com/3bin-05" />
      <meta itemProp="award" content="2nd Place — TERRACODE 2026, FOSS Club MEA Engineering College (2026)" />
      <meta itemProp="award" content="2nd Place — Prism '26 Hackathon, College of Engineering Aranmula (2026)" />
      <meta itemProp="award" content="2nd Prize — Astra '26 Hackathon, Carmel Polytechnic College (2026)" />
      <meta itemProp="award" content="3rd Place — BrainHack'26, College of Engineering Adoor (2026)" />
      <link itemProp="image" href="https://www.ebinreji.online/ebineb.webp" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Title & Bio Copy */}
          <div className="lg:col-span-7 text-left">
            {/* Editorial Title Header */}
            <div className="mb-10">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)] block mb-2">
                Identity
              </span>
              <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light tracking-tight text-[var(--text-primary)] m-0">
                About Me
              </h2>
              <p className="font-sans text-sm md:text-base text-[var(--text-secondary)] mt-3 max-w-md about-description">
                Curiosity is where it all begins.
              </p>
            </div>

            {/* Story / Bio Copy */}
            <div className="space-y-6 font-sans text-sm md:text-base text-[var(--text-secondary)] leading-relaxed font-light bio-text" itemProp="description">
              <p>
                I'm <strong className="font-semibold text-[var(--text-primary)]" itemProp="name">Ebin</strong>, a{' '}
                <strong className="font-semibold text-[var(--text-primary)]">Computer Science and Engineering undergraduate</strong>{' '}
                from <span itemProp="addressLocality">Kerala</span> who enjoys turning ideas into things that actually work. What began as an interest in visual design and how people interact with technology gradually grew into a curiosity for what happens behind the screen. From designing interfaces to building applications, developing backend systems and experimenting with intelligent technologies, I've found myself enjoying every part of bringing an idea to life.
              </p>
              <p>
                For me, building software is as much about understanding a problem as it is about writing code. I enjoy experimenting with unfamiliar technologies, questioning how things could work better and learning through the things that don't go according to plan. Whether it's a personal project, a hackathon or a collaborative community initiative, I'm always looking for opportunities to explore something new, challenge myself and create something meaningful along the way.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-4">
                <a
                  href="/Resume/Resume.pdf"
                  download="Ebin_Reji_Resume.pdf"
                  onClick={playClick}
                  onMouseEnter={playType}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)]/50 font-sans font-medium text-xs md:text-sm active:scale-95 transition-all cursor-pointer shadow-xs"
                  aria-label="Download Ebin Reji's Resume PDF"
                >
                  <Download size={14} className="text-[var(--text-secondary)] group-hover:text-[var(--color-accent)] transition-colors" />
                  <span>Download Resume</span>
                </a>

                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    playClick();
                    onMoreAboutClick?.();
                  }}
                  onMouseEnter={playType}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--hero-btn-primary-bg)] text-[var(--hero-btn-primary-text)] font-sans font-semibold text-xs md:text-sm tracking-wide transition-all duration-300 hover:opacity-90 hover:scale-[1.02] active:scale-95 shadow-xs cursor-pointer"
                  aria-label="More About Me"
                >
                  <span>More About Me</span>
                  <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Kinetic Typography Profile */}
          <div className="lg:col-span-5 w-full flex justify-center items-center pt-8 lg:pt-0 lg:translate-y-6">
            <KineticProfile playClick={playClick} playType={playType} />
          </div>

        </div>
      </div>
    </section>
  );
}


import { Download, ArrowUpRight } from 'lucide-react';
import { KineticProfile } from '../components/KineticProfile';

interface AboutProps {
  playClick: () => void;
  playType: () => void;
}

export function About({ playClick, playType }: AboutProps) {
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
      <meta itemProp="jobTitle" content="Software Developer & UI/UX Designer" />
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
            <div className="mb-12">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)] block mb-2">
                Identity
              </span>
              <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light tracking-tight text-[var(--text-primary)] m-0">
                About Me
              </h2>
              <p className="font-sans text-sm md:text-base text-[var(--text-secondary)] mt-3 max-w-md about-description">
                Bridging the gap between technical logic and human-centered aesthetic design.
              </p>
            </div>

            {/* Story / Bio Copy */}
            <div className="space-y-6 font-sans text-sm md:text-base text-[var(--text-secondary)] leading-relaxed font-light bio-text" itemProp="description">
              <p>
                I am <strong className="font-semibold text-[var(--text-primary)]" itemProp="name">Ebin</strong> (<span itemProp="alternateName">Ebin Reji</span>), a{' '}
                <strong className="font-semibold text-[var(--text-primary)]">Computer Science student</strong>{' '}
                based in <span itemProp="addressLocality">Kerala, India</span>, focusing on building interactive frontends, clean digital products, and robust logic flows. My journey thrives at the intersection of UI/UX design principles and software engineering.
              </p>
              <p>
                I believe software shouldn't just be functional; it should feel <span className="italic font-serif text-[var(--text-primary)]">alive</span>. By combining modern front-end frameworks like React and Next.js with fine-tuned design systems, subtle micro interactions, and detailed typographic hierarchies, I build interfaces that leave a lasting impression.
              </p>
              <p>
                Beyond building, I actively compete establishing myself as a{' '}
                <strong className="font-semibold text-[var(--text-primary)]">four-time hackathon winner</strong>. I secured{' '}
                <a
                  href="https://foss-terracode.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  onMouseEnter={playType}
                  className="text-[var(--color-accent)] font-semibold underline decoration-[var(--color-accent)]/40 hover:decoration-[var(--color-accent)] transition-all cursor-pointer inline-flex items-center gap-0.5"
                  title="View TERRACODE 2026 Hackathon Website"
                >
                  2nd place in TERRACODE 2026
                </a>{' '}
                for <span className="italic text-[var(--text-primary)]">SolarWise</span> hosted by the <span className="italic text-[var(--text-primary)]">FOSS Club, MEA Engineering College</span>, achieved{' '}
                <strong className="font-semibold text-[var(--color-accent)]">2nd place in Prism '26</strong>{' '}
                hosted by the <span className="italic text-[var(--text-primary)]">College of Engineering Aranmula</span>, won{' '}
                <a
                  href="/Hackathons/Astra26.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  onMouseEnter={playType}
                  className="text-[var(--color-accent)] font-semibold underline decoration-[var(--color-accent)]/40 hover:decoration-[var(--color-accent)] transition-all cursor-pointer inline-flex items-center gap-0.5"
                  title="View Astra '26 Hackathon Certificate (PDF)"
                >
                  2nd prize in Astra '26
                </a>{' '}
                organized by <span className="italic text-[var(--text-primary)]">Carmel Polytechnic College</span>, and achieved{' '}
                <a
                  href="/Hackathons/Brainhack26.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  onMouseEnter={playType}
                  className="text-[var(--color-accent)] font-semibold underline decoration-[var(--color-accent)]/40 hover:decoration-[var(--color-accent)] transition-all cursor-pointer inline-flex items-center gap-0.5"
                  title="View BrainHack'26 Hackathon Certificate (PDF)"
                >
                  3rd place at BrainHack'26
                </a>{' '}
                held by the <span className="italic text-[var(--text-primary)]">College of Engineering Adoor</span>, applying rapid product thinking and full-stack execution under pressure.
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

                <button
                  type="button"
                  onClick={playClick}
                  onMouseEnter={playType}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--hero-btn-primary-bg)] text-[var(--hero-btn-primary-text)] font-sans font-semibold text-xs md:text-sm tracking-wide transition-all duration-300 hover:opacity-90 hover:scale-[1.02] active:scale-95 shadow-xs cursor-pointer"
                  aria-label="More About Me"
                >
                  <span>More About Me</span>
                  <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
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


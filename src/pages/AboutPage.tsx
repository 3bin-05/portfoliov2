import { useState, useEffect } from 'react';
import { m, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  ExternalLink,
  FileText,
  MapPin,
  Users,
  X,
} from 'lucide-react';
import {
  journeyMilestones,
  achievementsList,
  beyondTechList,
  type AchievementRecord,
} from '@/data/aboutData';
import { KineticPhotoStack } from '@/components/ui/draggable-photo-stack';
import ScrollStack, { ScrollStackItem } from '@/components/ui/ScrollStack';

interface AboutPageProps {
  playClick: () => void;
  playType: () => void;
  onNavigateHome: (hash?: string) => void;
  onContactClick: () => void;
}

export function AboutPage({
  playClick,
  playType,
  onNavigateHome,
  onContactClick,
}: AboutPageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxImage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const sectionReveal = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      };

  const renderAchievementCard = (item: AchievementRecord, inStack = false) => (
    <article
      key={item.id}
      className={
        inStack
          ? 'group overflow-hidden rounded-[22px]'
          : 'group rounded-[22px] border border-[var(--border-color)] bg-[var(--bg-card)] overflow-hidden transition-colors duration-300 hover:border-[var(--color-accent)]/40 shadow-[var(--shadow-sm)]'
      }
    >
      <div className={inStack ? 'grid grid-cols-1 lg:grid-cols-12 lg:h-[420px]' : 'grid grid-cols-1 lg:grid-cols-12'}>
        {/* Visual Evidence Column */}
        <div
          className={`lg:col-span-5 bg-[var(--bg-elevated)]/60 border-b lg:border-b-0 lg:border-r border-[var(--border-color)] flex items-center justify-center relative overflow-hidden ${
            inStack ? 'aspect-[6/5] lg:aspect-auto lg:h-full' : 'aspect-[6/5] lg:aspect-auto lg:min-h-[280px]'
          }`}
        >
          {item.mainImage ? (
            <button
              type="button"
              onClick={() => {
                playClick();
                setLightboxImage({
                  src: item.mainImage!,
                  alt: item.mainImageAlt || `${item.eventName} visual`,
                });
              }}
              onMouseEnter={playType}
              className="w-full h-full block cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              aria-label={`Enlarge image for ${item.eventName}`}
            >
              <picture className="w-full h-full block">
                {item.mainImageAvifSrcSet && (
                  <source
                    type="image/avif"
                    srcSet={item.mainImageAvifSrcSet}
                    sizes="(max-width: 1024px) 92vw, 480px"
                  />
                )}
                {item.mainImageWebpSrcSet && (
                  <source
                    type="image/webp"
                    srcSet={item.mainImageWebpSrcSet}
                    sizes="(max-width: 1024px) 92vw, 480px"
                  />
                )}
                <img
                  src={item.mainImage}
                  srcSet={item.mainImageWebpSrcSet}
                  sizes="(max-width: 1024px) 92vw, 480px"
                  width={480}
                  height={420}
                  alt={item.mainImageAlt || item.eventName}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </picture>
            </button>
          ) : (
            <div className="p-8 text-center flex flex-col items-center justify-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-accent)] px-2.5 py-1 rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10">
                {item.isHackathon ? 'Competition Record' : 'Group Discussion Record'}
              </span>
              <p className="font-serif text-lg text-[var(--text-primary)] mt-1">
                {item.eventName}
              </p>
              <p className="font-mono text-[11px] text-[var(--text-secondary)] max-w-[220px]">
                {item.certificateUrl
                  ? 'Verified via official certificate PDF'
                  : 'Event photograph placeholder — proof pending'}
              </p>
            </div>
          )}
        </div>

        {/* Editorial Story Column */}
        <div
          className={`lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4 ${
            inStack ? 'lg:h-full lg:overflow-y-auto' : ''
          }`}
        >
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[var(--color-accent)]/15 border border-[var(--color-accent)]/35 text-[var(--color-accent)] font-medium">
                {item.award}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                {item.category}
              </span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[var(--text-primary)] tracking-tight">
              {item.eventName}
            </h3>

            {/* Meta details */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-[var(--text-secondary)]">
              {item.organizer && (
                <span>{item.organizer}</span>
              )}
              {item.date && (
                <span className="inline-flex items-center gap-1">
                  <Calendar size={12} className="text-[var(--color-accent)]" />
                  {item.date}
                </span>
              )}
              <span>
                {item.participationType}
                {item.teamName ? ` · ${item.teamName}` : ''}
              </span>
              {item.projectName && (
                <span className="text-[var(--text-primary)]">
                  Project: {item.projectName}
                </span>
              )}
            </div>

            <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-light pt-1">
              {item.summary}
            </p>
            <p className="font-sans text-sm text-[var(--text-secondary)] leading-relaxed font-light italic border-l-2 border-[var(--color-accent)]/40 pl-3.5">
              {item.reflection}
            </p>

            {item.teamMembers && item.teamMembers.length > 0 && (
              <div className="flex items-start gap-2 pt-1 text-xs font-mono text-[var(--text-secondary)]">
                <Users size={13} className="shrink-0 mt-0.5 text-[var(--color-accent)]" />
                <span>{item.teamMembers.join(' · ')}</span>
              </div>
            )}
          </div>

          {/* Supporting Links */}
          {(item.certificateUrl || item.eventWebsiteUrl || item.projectUrl || item.linkedinUrl) && (
            <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-[var(--border-color)]">
              {item.certificateUrl && (
                <a
                  href={item.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  onMouseEnter={playType}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[var(--color-accent)]/35 bg-[var(--color-accent)]/10 text-[var(--color-accent)] hover:bg-[var(--color-accent)]/20 text-xs font-mono transition-colors"
                >
                  <FileText size={12} />
                  <span>View Certificate</span>
                </a>
              )}
              {item.eventWebsiteUrl && (
                <a
                  href={item.eventWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  onMouseEnter={playType}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-secondary)] text-xs font-mono transition-colors"
                >
                  <ExternalLink size={12} />
                  <span>Competition Site</span>
                </a>
              )}
              {item.projectUrl && (
                <a
                  href={item.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  onMouseEnter={playType}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-secondary)] text-xs font-mono transition-colors"
                >
                  <ArrowUpRight size={12} />
                  <span>View Project</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );

  const competitionPodiums = achievementsList.filter((a) => a.isHackathon);
  const nonHackathonAwards = achievementsList.filter((a) => !a.isHackathon);

  return (
    <main className="w-full bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
      {/* SECTION 1 — THE PERSON BEHIND THE SCREEN */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 xl:px-16 pt-20 md:pt-6 pb-20 sm:pb-24">
        <div className="mb-5">
          <button
            type="button"
            onClick={() => {
              playClick();
              onNavigateHome();
            }}
            onMouseEnter={playType}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)] hover:text-[var(--color-accent)] transition-colors cursor-pointer bg-transparent border-0 p-0"
          >
            <ArrowLeft size={14} />
            <span>Back to Home</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-accent)] block mb-3">
                The Person Behind the Screen
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[var(--text-primary)] leading-[1.08]">
                A little more about me.
              </h1>
            </div>

            <div className="space-y-4 font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-light max-w-2xl">
              <p>
                I'm <strong className="font-semibold text-[var(--text-primary)]">Ebin Reji</strong>, a Computer Science and Engineering undergraduate at Sree Buddha College of Engineering, Kerala.
              </p>
              <p>
                I've always enjoyed figuring out how things work. What began as an interest in interfaces and visual design gradually turned into a curiosity about what happens behind the screen — how applications communicate, how systems process information, and how ideas become working products.
              </p>
              <p>
                Today, I find myself building across frontend development, backend systems, UI/UX and applied AI. I enjoy experimenting with unfamiliar technologies, learning through failures and challenging myself with problems that initially seem beyond my abilities.
              </p>
              <p>
                Some of my favourite experiences have come from simply saying yes to opportunities without knowing exactly where they would lead. From joining student communities to participating in hackathons and building projects with friends, I've realised that some of the most valuable learning happens outside a classroom.
              </p>
              <p className="text-[var(--text-primary)] font-normal">
                I don't consider myself someone who has everything figured out. I'm someone who enjoys the process of figuring things out.
              </p>
            </div>

            {/* Subtle supporting metadata */}
            <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[var(--text-secondary)] border-t border-[var(--border-color)] max-w-xl">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={12} className="text-[var(--color-accent)]" />
                Kerala, India
              </span>
              <span>B.Tech Computer Science &amp; Engineering</span>
              <span>Sree Buddha College of Engineering</span>
              <span>2023–2027</span>
            </div>
          </div>

          {/* Right Interactive Role Photo Stack */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <KineticPhotoStack playClick={playClick} playType={playType} />
          </div>
        </div>
      </section>

      {/* SECTION 2 — MY JOURNEY SO FAR */}
      <m.section
        {...sectionReveal}
        className="border-t border-[var(--border-color)] py-20 sm:py-24 px-6 md:px-12 xl:px-16"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-14">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-accent)] block mb-2">
              Chronology
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-[var(--text-primary)] leading-[1.1]">
              My journey so far.
            </h2>
            <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] mt-4 leading-relaxed font-light">
              Every year has introduced me to something different, whether it was a new technology, a new community or a completely unexpected opportunity. Looking back, the journey has rarely been linear, but that's probably what has made it interesting.
            </p>
          </div>

          <div className="relative pl-6 sm:pl-10 border-l border-[var(--border-color)] space-y-12">
            {journeyMilestones.map((item) => (
              <div key={item.year} className="relative">
                {/* Timeline dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] sm:-left-[47px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[var(--color-accent)] bg-[var(--bg-primary)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                </span>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8">
                  <div className="md:col-span-3">
                    <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-[var(--color-accent)] font-semibold">
                      {item.year}
                    </span>
                  </div>
                  <div className="md:col-span-9 space-y-2.5">
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-light max-w-2xl">
                      {item.story}
                    </p>
                    {item.links && item.links.length > 0 && (
                      <div className="flex flex-wrap gap-3 pt-1">
                        {item.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={playClick}
                            onMouseEnter={playType}
                            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--color-accent)] underline underline-offset-4 decoration-[var(--color-accent)]/40 hover:decoration-[var(--color-accent)] transition-colors"
                          >
                            <FileText size={12} />
                            <span>{link.label}</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </m.section>

      {/* SECTION 3 — ACHIEVEMENTS AND HACKATHONS */}
      <m.section
        {...sectionReveal}
        className="border-t border-[var(--border-color)] py-20 sm:py-24 px-6 md:px-12 xl:px-16"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-accent)] block mb-2">
              The Milestones
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-[var(--text-primary)] leading-[1.1]">
              Built under pressure.
            </h2>
            <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] mt-4 leading-relaxed font-light">
              Some of my most memorable learning experiences have happened in rooms full of people trying to solve problems before a deadline. Hackathons and competitions have taught me how to collaborate, make decisions under pressure, accept criticism and keep building even when things don't go exactly as planned.
            </p>
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--color-accent)] mt-4">
              Four technical competition podiums and a first-place group discussion finish.
            </p>
          </div>

          {isDesktop ? (
            <ScrollStack
              useWindowScroll={true}
              smoothScroll={false}
              stackPosition="14%"
              itemDistance={96}
              itemStackDistance={22}
              itemScale={0.04}
              baseScale={0.86}
              dimAmount={0.18}
              holdDistance={120}
            >
              {competitionPodiums.map((item) => (
                <ScrollStackItem
                  key={item.id}
                  itemClassName="overflow-hidden border border-[var(--border-color)] bg-[var(--bg-card)]"
                >
                  {renderAchievementCard(item, true)}
                </ScrollStackItem>
              ))}
            </ScrollStack>
          ) : (
            <div className="space-y-6">
              {competitionPodiums.map((item) => renderAchievementCard(item, false))}
            </div>
          )}

          {/* Separate Category for Scenario-Based / Group Discussion Win */}
          {nonHackathonAwards.length > 0 && (
            <div className="pt-6 space-y-5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                  Communication &amp; Scenario Problem-Solving
                </span>
                <div className="h-px bg-[var(--border-color)] flex-1" />
              </div>
              <div className="space-y-8">
                {nonHackathonAwards.map((item) => renderAchievementCard(item, false))}
              </div>
            </div>
          )}
        </div>
      </m.section>

      {/* SECTION 6 — BEYOND TECHNOLOGY */}
      <m.section
        {...sectionReveal}
        className="border-t border-[var(--border-color)] py-20 sm:py-24 px-6 md:px-12 xl:px-16"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-accent)] block mb-2">
              Personal Notes
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-[var(--text-primary)] leading-[1.1]">
              Life outside the screen.
            </h2>
            <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] mt-4 leading-relaxed font-light">
              As much as I enjoy spending time building things, there's definitely more to my life than code, deadlines and debugging sessions. Sometimes the best experiences have nothing to do with the project I was working on or the technology I was trying to learn.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
            {beyondTechList.map((item) => (
              <div
                key={item.id}
                className="space-y-3 border-l border-[var(--border-color)] pl-5"
              >
                <h3 className="font-serif text-xl sm:text-2xl font-normal text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <div className="space-y-2.5 font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-light">
                  {item.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </m.section>

      {/* SECTION 7 — LOOKING AHEAD */}
      <m.section
        {...sectionReveal}
        className="relative overflow-hidden py-24 sm:py-32 px-6 md:px-12 xl:px-16"
      >
        {/* Top-Right Gold Contour Wave */}
        <svg
          aria-hidden="true"
          viewBox="0 0 720 420"
          fill="none"
          className="pointer-events-none select-none absolute top-0 right-0 w-[300px] sm:w-[480px] lg:w-[680px] h-auto z-0 opacity-90 dark:opacity-100"
        >
          <defs>
            <linearGradient id="la-crest-tr" x1="120" y1="0" x2="720" y2="290" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0" />
              <stop offset="35%" stopColor="var(--color-accent)" stopOpacity="0.65" />
              <stop offset="68%" stopColor="#F5E9CE" stopOpacity="0.95" />
              <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="la-line-tr" x1="40" y1="0" x2="720" y2="340" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0" />
              <stop offset="45%" stopColor="var(--color-accent)" stopOpacity="0.4" />
              <stop offset="85%" stopColor="var(--color-accent)" stopOpacity="0.22" />
              <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="la-ambient-tr" cx="76%" cy="28%" r="48%">
              <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.14" />
              <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
            </radialGradient>
            <filter id="la-glow-tr" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect width="720" height="420" fill="url(#la-ambient-tr)" />

          {/* Fanning outer contour ripples */}
          <path d="M 60 -15 C 210 60, 290 140, 440 165 C 570 185, 650 250, 735 340" stroke="url(#la-line-tr)" strokeWidth="0.9" strokeOpacity="0.28" />
          <path d="M 110 -15 C 250 55, 325 130, 470 155 C 595 175, 665 235, 735 315" stroke="url(#la-line-tr)" strokeWidth="0.95" strokeOpacity="0.34" />
          <path d="M 160 -15 C 285 50, 360 120, 495 145 C 615 168, 678 220, 735 292" stroke="url(#la-line-tr)" strokeWidth="1" strokeOpacity="0.42" />
          <path d="M 210 -15 C 325 46, 392 108, 520 135 C 632 158, 690 205, 735 268" stroke="url(#la-line-tr)" strokeWidth="1.05" strokeOpacity="0.52" />
          <path d="M 265 -15 C 365 42, 428 96, 548 124 C 650 148, 702 188, 735 245" stroke="url(#la-line-tr)" strokeWidth="1.15" strokeOpacity="0.62" />

          {/* Luminous primary golden ridge */}
          <path
            d="M 320 -15 C 405 38, 465 86, 575 114 C 668 138, 712 175, 735 224"
            stroke="url(#la-crest-tr)"
            strokeWidth="2.1"
            filter="url(#la-glow-tr)"
          />

          {/* Inner upper contour lines */}
          <path d="M 380 -15 C 455 32, 505 74, 602 102 C 682 125, 718 160, 735 200" stroke="url(#la-line-tr)" strokeWidth="1.05" strokeOpacity="0.55" />
          <path d="M 445 -15 C 505 26, 545 62, 628 88 C 694 110, 722 142, 735 178" stroke="url(#la-line-tr)" strokeWidth="0.95" strokeOpacity="0.4" />
          <path d="M 510 -15 C 555 20, 588 48, 655 72 C 705 90, 726 118, 735 152" stroke="url(#la-line-tr)" strokeWidth="0.85" strokeOpacity="0.28" />
          <path d="M 575 -15 C 610 14, 635 34, 682 54 C 716 68, 728 92, 735 124" stroke="url(#la-line-tr)" strokeWidth="0.8" strokeOpacity="0.2" />

          {/* Subtle golden dust flecks */}
          <circle cx="520" cy="48" r="1.2" fill="var(--color-accent)" fillOpacity="0.55" />
          <circle cx="610" cy="72" r="0.9" fill="var(--color-accent)" fillOpacity="0.45" />
          <circle cx="430" cy="95" r="0.8" fill="var(--color-accent)" fillOpacity="0.35" />
          <circle cx="665" cy="148" r="1.1" fill="var(--color-accent)" fillOpacity="0.5" />
          <circle cx="570" cy="182" r="0.8" fill="var(--color-accent)" fillOpacity="0.3" />
        </svg>

        {/* Bottom-Left Gold Contour Wave */}
        <svg
          aria-hidden="true"
          viewBox="0 0 720 420"
          fill="none"
          className="pointer-events-none select-none absolute bottom-0 left-0 w-[300px] sm:w-[480px] lg:w-[680px] h-auto z-0 opacity-90 dark:opacity-100"
        >
          <defs>
            <linearGradient id="la-crest-bl" x1="0" y1="145" x2="620" y2="420" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.4" />
              <stop offset="32%" stopColor="#F5E9CE" stopOpacity="0.95" />
              <stop offset="68%" stopColor="var(--color-accent)" stopOpacity="0.55" />
              <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="la-line-bl" x1="0" y1="90" x2="700" y2="420" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.25" />
              <stop offset="40%" stopColor="var(--color-accent)" stopOpacity="0.5" />
              <stop offset="80%" stopColor="var(--color-accent)" stopOpacity="0.18" />
              <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="la-ambient-bl" cx="24%" cy="74%" r="48%">
              <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.14" />
              <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
            </radialGradient>
            <filter id="la-glow-bl" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect width="720" height="420" fill="url(#la-ambient-bl)" />

          {/* Upper soft contour ripples */}
          <path d="M -20 75 C 95 95, 165 185, 295 255 C 425 325, 535 325, 690 435" stroke="url(#la-line-bl)" strokeWidth="0.85" strokeOpacity="0.24" />
          <path d="M -20 105 C 100 128, 168 205, 285 270 C 410 340, 520 345, 650 435" stroke="url(#la-line-bl)" strokeWidth="0.95" strokeOpacity="0.34" />
          <path d="M -20 132 C 102 155, 170 225, 275 288 C 395 358, 500 365, 610 435" stroke="url(#la-line-bl)" strokeWidth="1.05" strokeOpacity="0.46" />
          <path d="M -20 156 C 102 178, 172 245, 265 304 C 378 372, 475 385, 570 435" stroke="url(#la-line-bl)" strokeWidth="1.15" strokeOpacity="0.6" />

          {/* Luminous primary golden ridge */}
          <path
            d="M -20 178 C 98 198, 172 262, 256 320 C 358 388, 450 404, 530 435"
            stroke="url(#la-crest-bl)"
            strokeWidth="2.1"
            filter="url(#la-glow-bl)"
          />

          {/* Lower corner ripples */}
          <path d="M -20 205 C 92 225, 165 282, 245 338 C 335 402, 420 416, 488 435" stroke="url(#la-line-bl)" strokeWidth="1.1" strokeOpacity="0.56" />
          <path d="M -20 236 C 85 256, 155 304, 232 358 C 308 412, 385 424, 445 435" stroke="url(#la-line-bl)" strokeWidth="1" strokeOpacity="0.44" />
          <path d="M -20 272 C 78 290, 142 328, 215 378 C 282 422, 345 430, 400 435" stroke="url(#la-line-bl)" strokeWidth="0.9" strokeOpacity="0.32" />
          <path d="M -20 310 C 68 326, 126 355, 195 398 C 248 428, 302 432, 350 435" stroke="url(#la-line-bl)" strokeWidth="0.85" strokeOpacity="0.22" />

          {/* Subtle golden dust flecks */}
          <circle cx="92" cy="195" r="1.2" fill="var(--color-accent)" fillOpacity="0.55" />
          <circle cx="155" cy="242" r="0.9" fill="var(--color-accent)" fillOpacity="0.45" />
          <circle cx="240" cy="345" r="1.1" fill="var(--color-accent)" fillOpacity="0.5" />
          <circle cx="330" cy="382" r="0.85" fill="var(--color-accent)" fillOpacity="0.35" />
          <circle cx="460" cy="395" r="0.9" fill="var(--color-accent)" fillOpacity="0.3" />
        </svg>

        {/* Seamless top & bottom edge fades into adjacent sections */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 sm:h-40 bg-gradient-to-b from-[var(--bg-primary)] via-[var(--bg-primary)]/90 to-transparent z-[1]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-40 bg-gradient-to-t from-[var(--bg-primary)] via-[var(--bg-primary)]/90 to-transparent z-[1]"
        />

        <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-accent)] block mb-3">
            Looking Ahead
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-[var(--text-primary)] leading-[1.1]">
            Still figuring things out.
          </h2>

          <div className="mt-7 flex flex-col gap-5 font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-light max-w-2xl">
            <p>
              I'm at a stage where there's still so much I want to learn, build and experience.
            </p>
            <p>
              I want to become a better software developer, understand the systems I work with more deeply and continue building things that genuinely matter to people. I also want to keep meeting people who challenge the way I think, work on ideas that initially seem a little too ambitious and remind myself that there is always room to improve.
            </p>
            <p>
              I don't know exactly where every part of this journey will take me. But I know I'll keep exploring, learning, building and showing up.
            </p>
            <p className="font-serif italic text-lg text-[var(--text-primary)] pt-2">
              After all, curiosity is where it all begins.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-8">
            <a
              href="/#works"
              onClick={(e) => {
                e.preventDefault();
                playClick();
                onNavigateHome('#works');
              }}
              onMouseEnter={playType}
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--hero-btn-primary-bg)] text-[var(--hero-btn-primary-text)] font-sans font-semibold text-xs sm:text-sm tracking-wide transition-all hover:opacity-90 active:scale-95 cursor-pointer"
            >
              <span>Explore Projects</span>
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <button
              type="button"
              onClick={() => {
                playClick();
                onContactClick();
              }}
              onMouseEnter={playType}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] font-sans font-medium text-xs sm:text-sm transition-all active:scale-95 cursor-pointer"
            >
              <span>Get in Touch</span>
            </button>
          </div>
        </div>
      </m.section>

      {/* Keyboard-Accessible Image Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxImage.alt}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              aria-label="Close image preview"
            >
              <X size={18} />
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              decoding="async"
              onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-[85vh] rounded-[18px] border border-white/15 object-contain shadow-2xl"
            />
          </m.div>
        )}
      </AnimatePresence>
    </main>
  );
}

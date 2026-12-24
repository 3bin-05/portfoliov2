import { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import {
  experienceOrganizations,
  getRolesForFilter,
  formatExperienceDuration,
  type ExperienceFilter,
} from '@/data/experiences';

const Lanyard = lazy(() => import('../components/Lanyard').then((mod) => ({ default: mod.Lanyard })));

interface EventsProps {
  playClick: () => void;
  playType: () => void;
  isDark?: boolean;
}

const FILTER_TABS: { id: ExperienceFilter; label: string }[] = [
  { id: 'current', label: 'Current Roles' },
  { id: 'past', label: 'Past Roles' },
  { id: 'internship', label: 'Internships' },
];

export function Events({ playClick, playType, isDark }: EventsProps) {
  const [activeFilter, setActiveFilter] = useState<ExperienceFilter>('current');
  const [selectedOrgId, setSelectedOrgId] = useState<string>('ieee');
  const [selectedRoleId, setSelectedRoleId] = useState<string>('ieee-mdc');

  const [observedDark, setObservedDark] = useState<boolean>(() => {
    return typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark') || !document.documentElement.classList.contains('light')
      : true;
  });

  const isDarkMode = typeof isDark === 'boolean' ? isDark : observedDark;

  useEffect(() => {
    if (typeof isDark === 'boolean') return;
    const updateTheme = () => {
      setObservedDark(document.documentElement.classList.contains('dark'));
    };
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, [isDark]);



  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  const filteredRoles = useMemo(() => getRolesForFilter(activeFilter), [activeFilter]);

  const visibleOrganizations = useMemo(() => {
    const validOrgIds = new Set(filteredRoles.map((r) => r.orgId));
    return experienceOrganizations.filter((org) => validOrgIds.has(org.id));
  }, [filteredRoles]);

  // Ensure selectedOrgId and selectedRoleId remain valid for active filter
  const effectiveOrg = useMemo(() => {
    return (
      visibleOrganizations.find((o) => o.id === selectedOrgId) ||
      visibleOrganizations[0] ||
      experienceOrganizations[0]
    );
  }, [visibleOrganizations, selectedOrgId]);

  const orgRolesInFilter = useMemo(() => {
    return filteredRoles.filter((r) => r.orgId === effectiveOrg.id);
  }, [filteredRoles, effectiveOrg.id]);

  const effectiveRole = useMemo(() => {
    return (
      orgRolesInFilter.find((r) => r.id === selectedRoleId) ||
      orgRolesInFilter[0]
    );
  }, [orgRolesInFilter, selectedRoleId]);

  const handleFilterChange = (nextFilter: ExperienceFilter) => {
    playClick();
    setActiveFilter(nextFilter);
    const nextRoles = getRolesForFilter(nextFilter);
    const nextOrgIds = new Set(nextRoles.map((r) => r.orgId));
    const nextOrgId = nextOrgIds.has(selectedOrgId)
      ? selectedOrgId
      : experienceOrganizations.find((o) => nextOrgIds.has(o.id))?.id || '';
    if (nextOrgId) {
      setSelectedOrgId(nextOrgId);
      const firstRole = nextRoles.find((r) => r.orgId === nextOrgId);
      if (firstRole) setSelectedRoleId(firstRole.id);
    }
  };

  const handleOrgSelect = (orgId: string) => {
    playClick();
    setSelectedOrgId(orgId);
    const firstRole = filteredRoles.find((r) => r.orgId === orgId);
    if (firstRole) setSelectedRoleId(firstRole.id);
  };

  return (
    <section
      id="events"
      className="w-full relative border-t border-[var(--border-color)] bg-[var(--bg-primary)] overflow-visible z-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 xl:px-16 pt-16 pb-12 relative overflow-visible">

        {/* Main Grid: Left Area for Header & Details, Right Area for Hanging Lanyard Badge */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">

          {/* Left Area (Cols 1-7 or 8): Editorial Heading + Filters + Sidebar + Content */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col z-10">

            {/* Header */}
            <div className="mb-8 text-left">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)] block mb-3 font-semibold">
                OFFLINE LOG
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[var(--text-primary)] m-0 leading-[1.08]">
                Beyond the IDE
              </h2>
              <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] mt-4 max-w-lg leading-relaxed font-light">
                Workshops organized, student communities enabled, and networking experiences in regional tech hubs.
              </p>
            </div>

            {/* Category Filter Segmented Control */}
            <div
              className="mb-8 flex sm:inline-flex flex-nowrap items-center justify-between sm:justify-start gap-1 sm:gap-1.5 p-1 rounded-full border border-[var(--border-color)] bg-[var(--bg-elevated)] w-full sm:w-fit max-w-full"
              role="group"
              aria-label="Filter experience by category"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleFilterChange(tab.id)}
                    onMouseEnter={playType}
                    className={`flex-1 sm:flex-initial text-center whitespace-nowrap px-2.5 sm:px-4 py-1.5 rounded-full font-mono text-[10.5px] sm:text-xs tracking-normal sm:tracking-wide transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                      isActive
                        ? 'bg-[var(--hero-btn-primary-bg)] text-[var(--hero-btn-primary-text)] font-semibold shadow-xs'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Inner Sub-grid: Communities Sidebar (col-span-4) + Experience Details (col-span-8) */}
            {visibleOrganizations.length === 0 || !effectiveRole ? (
              <div className="rounded-[18px] border border-[var(--border-color)] bg-[var(--bg-card)] p-8 text-center">
                <p className="font-mono text-xs text-[var(--text-secondary)]">
                  No records available for this category yet.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 lg:gap-10 items-start pt-2">

                {/* Vertical Community Sidebar on Left */}
                <div className="sm:col-span-4 flex sm:flex-col overflow-x-auto sm:overflow-x-visible border-b sm:border-b-0 sm:border-l border-[var(--border-color)] scrollbar-none pb-2 sm:pb-0 relative">
                  {visibleOrganizations.map((org) => {
                    const active = org.id === effectiveOrg.id;
                    return (
                      <button
                        key={org.id}
                        type="button"
                        onClick={() => handleOrgSelect(org.id)}
                        onMouseEnter={playType}
                        className={`relative px-4 sm:px-5 py-3.5 text-left text-xs font-mono tracking-wider uppercase transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] cursor-pointer whitespace-nowrap select-none flex items-center justify-between group ${
                          active
                            ? 'text-[var(--color-accent)] font-semibold'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
                        }`}
                      >
                        {active && (
                          <m.div
                            layoutId="communityActiveTab"
                            className="absolute left-0 right-0 bottom-0 sm:bottom-auto sm:top-0 sm:w-[2.5px] sm:h-full h-[2.5px] w-full bg-[var(--color-accent)]"
                            style={{ boxShadow: '0 0 12px var(--color-accent)' }}
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          />
                        )}
                        <span className="flex items-center gap-1.5">
                          {org.tabLabel}
                          {org.hasArrow && (
                            <span className="text-[10px] opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                              ↗
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Experience Details */}
                <div className="sm:col-span-8 pl-0 sm:pl-2 min-h-[280px]">
                  <AnimatePresence mode="wait">
                    <m.div
                      key={`${activeFilter}-${effectiveOrg.id}-${effectiveRole.id}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="text-left"
                    >
                      {/* Optional Role Switcher if org has >1 role in this filter */}
                      {orgRolesInFilter.length > 1 && (
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {orgRolesInFilter.map((r) => (
                            <button
                              key={r.id}
                              type="button"
                              onClick={() => {
                                playClick();
                                setSelectedRoleId(r.id);
                              }}
                              className={`px-2.5 py-1 rounded-full font-mono text-[10px] border transition-colors cursor-pointer ${
                                r.id === effectiveRole.id
                                  ? 'border-[var(--color-accent)] text-[var(--color-accent)] bg-[var(--color-accent)]/10'
                                  : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                              }`}
                            >
                              {r.title}
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Role / Position */}
                      <h3 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] m-0 leading-tight">
                        {effectiveRole.title}
                      </h3>

                      {/* Organization with @ prefix below position */}
                      <div className="text-base sm:text-lg text-[var(--color-accent)] font-semibold mt-1.5 flex items-center gap-1.5 font-sans">
                        <span>@</span>
                        <span>{effectiveOrg.name}</span>
                      </div>

                      {/* Dynamic Duration */}
                      <span className="font-mono text-xs text-[var(--text-secondary)] uppercase tracking-wider block mt-2 mb-6 font-medium">
                        {formatExperienceDuration(effectiveRole)}
                      </span>

                      {/* Skill/Metric Tags */}
                      <div className="flex flex-wrap gap-2.5 mb-7">
                        {effectiveRole.skills.map((skill) => (
                          <div
                            key={skill}
                            className="flex items-center px-4 py-1.5 rounded-full bg-[var(--bg-elevated)]/60 border border-[var(--border-color)] text-xs font-mono text-[var(--text-secondary)] select-none hover:border-[var(--text-primary)]/20 transition-colors"
                          >
                            <span>{skill}</span>
                          </div>
                        ))}
                      </div>

                      {/* Single-paragraph Experience Summary */}
                      <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-light font-sans">
                        {effectiveRole.description}
                      </p>
                    </m.div>
                  </AnimatePresence>
                </div>

              </div>
            )}
          </div>

          {/* Desktop View (>= 1024px): 3D Hanging Realistic ID Card on Fabric Lanyard with Physics */}
          <div className="hidden lg:flex lg:col-span-5 xl:col-span-4 items-center justify-center relative w-full">
            <div className="w-full h-[700px] xl:h-[720px] -mt-16 relative flex items-center justify-center select-none overflow-visible pointer-events-auto">
              {isDesktop && (
                <Suspense fallback={null}>
                  <Lanyard
                    frontImage={effectiveOrg.badgeFront}
                    backImage={effectiveOrg.badgeBack || '/badges/badge-back.webp'}
                    strapImage={
                      isDarkMode
                        ? (effectiveOrg.strapImageOffwhite || '/badges/lanyard-strap-offwhite.webp?v=10')
                        : (effectiveOrg.strapImageDark || '/badges/lanyard-strap.webp?v=10')
                    }
                    strapColor={isDarkMode ? '#f3f1ec' : '#111215'}
                    cardColor="#fdfdfe"
                    finish="matte"
                    orientation="portrait"
                    cornerRadius={0.28}
                    size={0.55}
                    anchor="center"
                    strapLength={0.65}
                    strapWidth={0.65}
                    metal={isDarkMode ? 'gold' : 'silver'}
                    gravity={0.9}
                    damping={0.55}
                    elasticity={0.45}
                    breeze={0.22}
                    interactive={true}
                    intro={true}
                    className="w-full h-full overflow-visible"
                  />
                </Suspense>
              )}
            </div>
          </div>

          {/* Mobile View (< 1024px): Static ID Card Only (No Lanyard, No Hook, No Motion) */}
          <div className="flex lg:hidden w-full items-center justify-center pt-4 pb-6">
            <div className="relative w-full max-w-[270px] sm:max-w-[310px] aspect-[1/1.42] rounded-[22px] sm:rounded-[26px] p-[2.5px] bg-gradient-to-b from-white/20 via-white/5 to-white/10 dark:from-white/15 dark:via-white/5 dark:to-white/10 border border-[var(--border-color)] shadow-[var(--shadow-lg)] overflow-hidden">
              <div className="relative w-full h-full rounded-[19px] sm:rounded-[23px] overflow-hidden bg-[var(--bg-card)]">
                <AnimatePresence initial={false}>
                  <m.div
                    key={effectiveOrg.id}
                    initial={{ clipPath: 'circle(0% at 100% 0%)' }}
                    animate={{ clipPath: 'circle(150% at 100% 0%)' }}
                    exit={{ opacity: 1, zIndex: 0 }}
                    transition={{ duration: 0.65, ease: [0.5, 0, 0.1, 1] }}
                    className="absolute inset-0 w-full h-full will-change-[clip-path] z-10"
                  >
                    <img
                      src={effectiveOrg.badgeFront}
                      alt={`${effectiveOrg.name} ID Badge`}
                      width={310}
                      height={440}
                      className="w-full h-full object-cover select-none pointer-events-none"
                      loading="lazy"
                      decoding="async"
                    />
                  </m.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

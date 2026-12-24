import { useState, useEffect, useRef } from 'react';
import { CommitsGrid } from '@/components/ui/commits-grid';
import ContributionSkyline, { type ContributionDay } from '@/components/ui/contribution-skyline';
import { Compass, Zap, Users, Calendar, Heart, Trophy } from 'lucide-react';

interface StatsProps {
  playClick: () => void;
  playType: () => void;
}

interface CountUpProps {
  end: number;
  duration?: number;
  suffix?: string;
}

export function CountUp({ end, duration = 2000, suffix = '' }: CountUpProps) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let startTimestamp: number | null = null;
    let rafId: number;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easedProgress = progress * (2 - progress); // Ease out quad
      setCount(Math.floor(easedProgress * end));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };
    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [hasStarted, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const STATS_CACHE_TTL = 30 * 60 * 1000; // 30 minutes

function readCachedStat<T>(key: string, validate: (val: unknown) => val is T): { value: T; fresh: boolean } | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && 'v' in parsed && 'ts' in parsed) {
      if (validate(parsed.v)) {
        return { value: parsed.v, fresh: Date.now() - Number(parsed.ts) < STATS_CACHE_TTL };
      }
      return null;
    }
    if (validate(parsed)) {
      return { value: parsed, fresh: false };
    }
  } catch {
    // ignore malformed storage
  }
  return null;
}

function writeCachedStat(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify({ v: value, ts: Date.now() }));
  } catch {
    // ignore storage quota errors
  }
}

export function Stats({ playClick, playType }: StatsProps) {
  const [repoCount, setRepoCount] = useState<number | null>(() => {
    return readCachedStat('gh_repos_3bin_05', (v): v is number => typeof v === 'number' && v > 0)?.value ?? null;
  });
  const [commitCount, setCommitCount] = useState<number | null>(() => {
    return readCachedStat('gh_commits_3bin_05', (v): v is number => typeof v === 'number' && v > 0)?.value ?? null;
  });
  const [contributions, setContributions] = useState<ContributionDay[] | undefined>(() => {
    return (
      readCachedStat(
        'gh_contribs_3bin_05',
        (v): v is ContributionDay[] => Array.isArray(v) && v.length > 0
      )?.value ?? undefined
    );
  });
  const [karmaCount, setKarmaCount] = useState<number>(() => {
    return readCachedStat('mulearn_karma_k', (v): v is number => typeof v === 'number' && v > 0)?.value ?? 35;
  });

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const tasks: Promise<void>[] = [];

    const karmaCached = readCachedStat('mulearn_karma_k', (v): v is number => typeof v === 'number' && v > 0);
    if (!karmaCached?.fresh) {
      tasks.push(
        fetch('https://mulearn.org/api/v1/dashboard/profile/user-profile/ebinreji@mulearn/', { signal })
          .then((res) => {
            if (!res.ok) throw new Error('Failed to fetch μLearn profile');
            return res.json();
          })
          .then((data) => {
            const karma = data?.response?.karma;
            if (typeof karma === 'number' && karma > 0) {
              const inK = Math.floor(karma / 1000);
              setKarmaCount(inK);
              writeCachedStat('mulearn_karma_k', inK);
            }
          })
          .catch((err) => {
            if ((err as Error).name !== 'AbortError') {
              console.error('Error fetching karma from μLearn:', err);
            }
          })
      );
    }

    const reposCached = readCachedStat('gh_repos_3bin_05', (v): v is number => typeof v === 'number' && v > 0);
    if (!reposCached?.fresh) {
      tasks.push(
        fetch('https://api.github.com/users/3bin-05', { signal })
          .then((res) => {
            if (!res.ok) throw new Error('Failed to fetch user repositories');
            return res.json();
          })
          .then((data) => {
            if (data && typeof data.public_repos === 'number') {
              setRepoCount(data.public_repos);
              writeCachedStat('gh_repos_3bin_05', data.public_repos);
            }
          })
          .catch((err) => {
            if ((err as Error).name !== 'AbortError') {
              console.error('Error fetching repo count from GitHub:', err);
            }
          })
      );
    }

    const commitsCached = readCachedStat('gh_commits_3bin_05', (v): v is number => typeof v === 'number' && v > 0);
    if (!commitsCached?.fresh) {
      tasks.push(
        fetch('https://api.github.com/search/commits?q=author:3bin-05', {
          headers: { Accept: 'application/vnd.github.cloak-preview+json' },
          signal,
        })
          .then((res) => {
            if (!res.ok) throw new Error('Failed to fetch commit count');
            return res.json();
          })
          .then((data) => {
            if (data && typeof data.total_count === 'number') {
              setCommitCount(data.total_count);
              writeCachedStat('gh_commits_3bin_05', data.total_count);
            }
          })
          .catch((err) => {
            if ((err as Error).name !== 'AbortError') {
              console.error('Error fetching commit count from GitHub:', err);
            }
          })
      );
    }

    const contribsCached = readCachedStat(
      'gh_contribs_3bin_05',
      (v): v is ContributionDay[] => Array.isArray(v) && v.length > 0
    );
    if (!contribsCached?.fresh) {
      tasks.push(
        fetch('https://github-contributions-api.jogruber.de/v4/3bin-05?y=last', { signal })
          .then((res) => {
            if (!res.ok) throw new Error('Failed to fetch contribution history');
            return res.json();
          })
          .then((data) => {
            if (data && Array.isArray(data.contributions)) {
              const days: ContributionDay[] = data.contributions
                .filter((d: unknown): d is { date: string; count: number } =>
                  Boolean(d && typeof d === 'object' && typeof (d as ContributionDay).date === 'string')
                )
                .map((d: { date: string; count: number }) => ({ date: d.date, count: Number(d.count) || 0 }));
              if (days.length > 0) {
                setContributions(days);
                writeCachedStat('gh_contribs_3bin_05', days);
              }
            }
          })
          .catch((err) => {
            if ((err as Error).name !== 'AbortError') {
              console.error('Error fetching GitHub contributions:', err);
            }
          })
      );
    }

    if (tasks.length > 0) {
      void Promise.allSettled(tasks);
    }

    return () => controller.abort();
  }, []);

  const repoText = `${repoCount ?? 81} REPOS`;

  return (
    <section id="stats" className="w-full py-24 px-6 md:px-12 xl:px-16 border-t border-[var(--border-color)] relative z-10 bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Title & Section Copy */}
          <div className="lg:col-span-5 text-left">
            <div className="mb-6">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)] block mb-2">
                Metrics
              </span>
              <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light tracking-tight text-[var(--text-primary)] m-0">
                By the Numbers
              </h2>
            </div>

            <div className="space-y-6 font-sans text-sm md:text-base text-[var(--text-secondary)] leading-relaxed font-light">
              <p>
                My campus life has been defined by a commitment to continuous learning and code craftsmanship. I track my active work, experiments, and university repositories as a way to visualize my daily engineering growth.
              </p>
              <p>
                This live grid displays commit activity, highlighting my public workspace progress. From core class assignments to complex full-stack web architectures, these contributions map my journey as a student developer.
              </p>

              {/* Dynamic stats row */}
              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-[var(--border-color)] mt-8">
                {/* Total Commits */}
                <div onMouseEnter={playType} onClick={playClick} className="flex flex-col text-left group cursor-pointer">
                  <div className="text-[var(--color-accent)] mb-3">
                    <Compass size={20} strokeWidth={1.5} />
                  </div>
                  <span className="block font-serif text-4xl text-[var(--text-primary)] font-light leading-none mb-2">
                    <CountUp end={commitCount ?? 300} suffix="+" />
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--text-secondary)] group-hover:text-[var(--color-accent)] transition-colors">
                    Total Commits
                  </span>
                </div>

                {/* Open Source */}
                <div onMouseEnter={playType} onClick={playClick} className="flex flex-col text-left group cursor-pointer border-l border-[var(--border-color)] pl-8">
                  <div className="text-[var(--color-accent)] mb-3">
                    <Zap size={20} strokeWidth={1.5} />
                  </div>
                  <span className="block font-serif text-4xl text-[var(--text-primary)] font-light leading-none mb-2">
                    <CountUp end={100} suffix="%" />
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--text-secondary)] group-hover:text-[var(--color-accent)] transition-colors">
                    Open Source
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Commits Grid & Stats Cards */}
          <div className="lg:col-span-7 w-full flex flex-col items-center gap-4">
            {/* Grid wrapped in card */}
            <div className="w-full max-w-xl bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 sm:p-8 flex justify-center shadow-[var(--shadow-sm)]">
              <CommitsGrid text={repoText} />
            </div>

            {/* Stats Cards Box (3-column layout + full width wide card) */}
            <div className="flex flex-col gap-4 w-full max-w-xl mt-2">
              
              {/* Row 1: 3 vertical cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
                
                {/* MuLearn Karma */}
                <div
                  onMouseEnter={playType}
                  onClick={() => {
                    playClick();
                    window.open('https://app.mulearn.org/profile/ebinreji@mulearn', '_blank', 'noopener,noreferrer');
                  }}
                  className="flex flex-col text-left p-5 sm:p-6 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl group cursor-pointer transition-all duration-300 hover:border-[var(--color-accent)]/40 hover:scale-[1.01] shadow-[var(--shadow-sm)]"
                  title="View live profile on μLearn (ebinreji@mulearn)"
                >
                  <div className="w-10 h-10 rounded-lg border border-[var(--border-color)] bg-transparent flex items-center justify-center text-[var(--color-accent)] shrink-0">
                    <Zap size={18} strokeWidth={1.5} />
                  </div>
                  <div className="font-serif text-3xl font-light text-[var(--text-primary)] mt-5 mb-1 leading-none">
                    <CountUp end={karmaCount} suffix="K+" />
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-secondary)] group-hover:text-[var(--color-accent)] transition-colors">
                    MuLearn Karma
                  </span>
                </div>

                {/* Students Engaged */}
                <div onMouseEnter={playType} onClick={playClick} className="flex flex-col text-left p-5 sm:p-6 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl group cursor-pointer transition-all duration-300 hover:border-[var(--color-accent)]/40 hover:scale-[1.01] shadow-[var(--shadow-sm)]">
                  <div className="w-10 h-10 rounded-lg border border-[var(--border-color)] bg-transparent flex items-center justify-center text-[var(--color-accent)] shrink-0">
                    <Users size={18} strokeWidth={1.5} />
                  </div>
                  <div className="font-serif text-3xl font-light text-[var(--text-primary)] mt-5 mb-1 leading-none">
                    <CountUp end={150} suffix="+" />
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-secondary)] group-hover:text-[var(--color-accent)] transition-colors">
                    Students Engaged
                  </span>
                </div>

                {/* Community Events */}
                <div onMouseEnter={playType} onClick={playClick} className="flex flex-col text-left p-5 sm:p-6 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl group cursor-pointer transition-all duration-300 hover:border-[var(--color-accent)]/40 hover:scale-[1.01] shadow-[var(--shadow-sm)]">
                  <div className="w-10 h-10 rounded-lg border border-[var(--border-color)] bg-transparent flex items-center justify-center text-[var(--color-accent)] shrink-0">
                    <Calendar size={18} strokeWidth={1.5} />
                  </div>
                  <div className="font-serif text-3xl font-light text-[var(--text-primary)] mt-5 mb-1 leading-none">
                    <CountUp end={50} suffix="+" />
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-secondary)] group-hover:text-[var(--color-accent)] transition-colors">
                    Community Events
                  </span>
                </div>

              </div>

              {/* Row 2: 2 vertical cards (Hackathons & Volunteer) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                
                {/* Hackathon Wins */}
                <div onMouseEnter={playType} onClick={playClick} className="flex flex-col text-left p-5 sm:p-6 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl group cursor-pointer transition-all duration-300 hover:border-[var(--color-accent)]/40 hover:scale-[1.01] shadow-[var(--shadow-sm)]">
                  <div className="w-10 h-10 rounded-lg border border-[var(--border-color)] bg-transparent flex items-center justify-center text-[var(--color-accent)] shrink-0">
                    <Trophy size={18} strokeWidth={1.5} />
                  </div>
                  <div className="font-serif text-3xl font-light text-[var(--text-primary)] mt-5 mb-1 leading-none tabular-nums">
                    <CountUp end={4} suffix="x" />
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-secondary)] group-hover:text-[var(--color-accent)] transition-colors">
                    Hackathon Winner
                  </span>
                  <span className="font-sans text-[11px] text-[var(--text-secondary)] font-light mt-1.5 leading-snug">
                    <a
                      href="https://foss-terracode.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        playClick();
                      }}
                      className="text-[var(--color-accent)] hover:underline font-medium cursor-pointer"
                      title="View TERRACODE 2026 Hackathon Website"
                    >
                      TERRACODE '26
                    </a>,{' '}
                    <a
                      href="/Hackathons/prism.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        playClick();
                      }}
                      className="text-[var(--color-accent)] hover:underline font-medium cursor-pointer"
                      title="View Prism '26 Certificate"
                    >
                      Prism '26
                    </a>,{' '}
                    <a
                      href="/Hackathons/Astra26.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        playClick();
                      }}
                      className="text-[var(--color-accent)] hover:underline font-medium cursor-pointer"
                      title="View Astra '26 Certificate"
                    >
                      Astra '26
                    </a>,{' '}
                    <a
                      href="/Hackathons/Brainhack26.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        playClick();
                      }}
                      className="text-[var(--color-accent)] hover:underline font-medium cursor-pointer"
                      title="View BrainHack'26 Certificate"
                    >
                      BrainHack'26
                    </a>
                  </span>
                </div>

                {/* Volunteer Contributions */}
                <div onMouseEnter={playType} onClick={playClick} className="flex flex-col text-left p-5 sm:p-6 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl group cursor-pointer transition-all duration-300 hover:border-[var(--color-accent)]/40 hover:scale-[1.01] shadow-[var(--shadow-sm)]">
                  <div className="w-10 h-10 rounded-lg border border-[var(--border-color)] bg-transparent flex items-center justify-center text-[var(--color-accent)] shrink-0">
                    <Heart size={18} strokeWidth={1.5} />
                  </div>
                  <div className="font-serif text-3xl font-light text-[var(--text-primary)] mt-5 mb-1 leading-none tabular-nums">
                    <CountUp end={10} suffix="+" />
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-secondary)] group-hover:text-[var(--color-accent)] transition-colors">
                    Volunteer Contributions
                  </span>
                  <span className="font-sans text-[11px] text-[var(--text-secondary)] font-light mt-1.5 leading-snug">
                    Huddle Global, Hackbells, etc.
                  </span>
                </div>

              </div>

            </div>
          </div>

        </div>

        {/* Full-Width GitHub Contribution Graph (2D Heatmap / 3D Skyline Toggle) */}
        <div className="mt-14 w-full">
          <ContributionSkyline
            data={contributions ?? []}
            defaultView="2d"
            palette={{
              light: ['#9be9a8', '#40c463', '#30a14e', '#216e39'],
              dark: ['#2c2518', '#584a32', '#907954', '#DCCFB3'],
            }}
            onCellClick={() => playClick()}
          />
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  BookOpenCheck,
  Bot,
  Component,
  Cpu,
  Database,
  FileCheck2,
  FileCode2,
  FileSpreadsheet,
  FileText,
  Fish,
  FolderSearch,
  GitFork,
  Globe,
  KeyRound,
  Layers,
  LayoutTemplate,
  MousePointerClick,
  Network,
  QrCode,
  Radar,
  ScanText,
  Search,
  SearchCode,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Trees,
  Users,
  Webhook,
  type LucideIcon,
} from 'lucide-react';
import { TECH_STACK_ITEMS, type ConceptIconKey } from '@/data/techStack';

const CONCEPT_ICONS: Record<ConceptIconKey, LucideIcon> = {
  database: Database,
  webhook: Webhook,
  websockets: ArrowLeftRight,
  searchCode: SearchCode,
  sparkles: Sparkles,
  trees: Trees,
  smartphone: Smartphone,
  layers: Layers,
  cpu: Cpu,
  bookOpen: BookOpenCheck,
  bot: Bot,
  network: Network,
  terminal: Terminal,
  layout: LayoutTemplate,
  mousePointer: MousePointerClick,
  component: Component,
  gitFork: GitFork,
  users: Users,
  radar: Radar,
  shieldAlert: ShieldAlert,
  globe: Globe,
  search: Search,
  folderSearch: FolderSearch,
  shieldCheck: ShieldCheck,
  fish: Fish,
  keyRound: KeyRound,
  scanText: ScanText,
  fileText: FileText,
  fileCode: FileCode2,
  fileSpreadsheet: FileSpreadsheet,
  fileCheck: FileCheck2,
  qrCode: QrCode,
};

interface StackBeltProps {
  playType: () => void;
}

export function StackBelt({ playType }: StackBeltProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isActive, setIsActive] = useState(true);
  const loopItems = [...TECH_STACK_ITEMS, ...TECH_STACK_ITEMS];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let inView = true;
    const sync = () => setIsActive(inView && document.visibilityState === 'visible');

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        sync();
      },
      { rootMargin: '120px 0px', threshold: 0 }
    );
    observer.observe(el);
    document.addEventListener('visibilitychange', sync);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full py-20 px-6 md:px-12 border-t border-[var(--border-color)] relative z-10 bg-[var(--bg-primary)] overflow-hidden"
    >
      {/* Small Section Header */}
      <div className="max-w-7xl mx-auto mb-10 text-left">
        <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)] m-0">
          Tools &amp; Ecosystem
        </h2>
        <h3 className="font-serif text-2xl md:text-3xl font-light text-[var(--text-primary)] mt-1">
          Things I Build With
        </h3>
      </div>

      {/* Single Big Looping Marquee Belt — Official Logos & Concept Icons + Names */}
      <div className="relative flex w-full overflow-hidden py-3">
        {/* Subtle Edge Gradient Fades */}
        <div className="absolute top-0 bottom-0 left-0 w-12 sm:w-20 md:w-28 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-12 sm:w-20 md:w-28 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />

        <div
          style={{ animationPlayState: isActive ? 'running' : 'paused' }}
          className="flex items-start gap-8 sm:gap-11 pr-8 sm:pr-11 w-max shrink-0 animate-[marquee_150s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none"
        >
          {loopItems.map((item, idx) => {
            const Icon = item.iconKey ? CONCEPT_ICONS[item.iconKey] : null;
            return (
              <div
                key={`${item.name}-${idx}`}
                onMouseEnter={playType}
                title={`${item.name} · ${item.category}`}
                className="group flex flex-col items-center justify-start gap-2.5 px-1 py-1 shrink-0 select-none cursor-pointer"
              >
                <div className="w-9 h-9 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                  {item.logo ? (
                    <img
                      src={item.logo}
                      alt={item.name}
                      width={36}
                      height={36}
                      loading="lazy"
                      decoding="async"
                      className={`w-9 h-9 object-contain shrink-0 ${
                        item.darkInvert ? 'logo-invert-dark' : ''
                      }`}
                    />
                  ) : Icon ? (
                    <Icon
                      size={30}
                      strokeWidth={1.75}
                      color={item.iconColor === 'currentColor' ? undefined : item.iconColor}
                      className={item.iconColor === 'currentColor' ? 'text-[var(--text-primary)]' : undefined}
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
                <span className="font-mono text-[11px] sm:text-xs font-medium text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] whitespace-nowrap text-center transition-colors duration-200">
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

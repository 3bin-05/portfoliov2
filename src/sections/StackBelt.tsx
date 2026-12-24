import { TECH_STACK_ITEMS } from '@/data/techStack';

interface StackBeltProps {
  playType: () => void;
}

export function StackBelt({ playType }: StackBeltProps) {
  const loopItems = [...TECH_STACK_ITEMS, ...TECH_STACK_ITEMS];

  return (
    <section className="w-full py-20 px-6 md:px-12 border-t border-[var(--border-color)] relative z-10 bg-[var(--bg-primary)] overflow-hidden">
      {/* Small Section Header */}
      <div className="max-w-7xl mx-auto mb-10 text-left">
        <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)] m-0">
          Tools &amp; Ecosystem
        </h2>
        <h3 className="font-serif text-2xl md:text-3xl font-light text-[var(--text-primary)] mt-1">
          Things I Build With
        </h3>
      </div>

      {/* Single Big Looping Marquee Belt */}
      <div className="relative flex w-full overflow-hidden py-2">
        {/* Subtle Edge Gradient Fades */}
        <div className="absolute top-0 bottom-0 left-0 w-12 sm:w-20 md:w-28 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-12 sm:w-20 md:w-28 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />

        <div
          className="flex gap-3.5 sm:gap-4 pr-3.5 sm:pr-4 w-max shrink-0 animate-[marquee_140s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none"
        >
          {loopItems.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              onMouseEnter={playType}
              title={`${item.name} · ${item.category}`}
              className="group flex flex-col items-center justify-center gap-2.5 w-[124px] sm:w-[138px] h-[96px] sm:h-[104px] px-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] hover:bg-[var(--bg-hover)] hover:border-[var(--color-accent)]/50 shadow-[var(--shadow-sm)] transition-all duration-300 shrink-0 select-none cursor-pointer"
            >
              <div className="w-8 h-8 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                {item.icon}
              </div>
              <span className="font-mono text-[11px] sm:text-xs font-medium text-[var(--text-primary)] leading-tight text-center line-clamp-2 w-full">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

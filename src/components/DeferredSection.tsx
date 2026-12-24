import { useEffect, useRef, useState, type ReactNode } from 'react';

const REVEAL_EVENT = 'portfolio:reveal-deferred';

export function triggerDeferredReveal() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(REVEAL_EVENT));
  }
}

interface DeferredSectionProps {
  id?: string;
  minHeight?: string;
  rootMargin?: string;
  children: ReactNode;
}

/**
 * Defers downloading and mounting heavy below-the-fold lazy chunks until
 * the placeholder enters within `rootMargin` of the viewport (or an anchor
 * jump requests immediate reveal). Preserves exact section IDs & layout space.
 */
export function DeferredSection({
  id,
  minHeight = '420px',
  rootMargin = '350px 0px',
  children,
}: DeferredSectionProps) {
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mounted) return;

    const reveal = () => setMounted(true);
    window.addEventListener(REVEAL_EVENT, reveal);

    // Reveal immediately if user navigates with a matching hash
    if (window.location.hash && id && window.location.hash === `#${id}`) {
      reveal();
      return () => window.removeEventListener(REVEAL_EVENT, reveal);
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      reveal();
      return () => window.removeEventListener(REVEAL_EVENT, reveal);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          reveal();
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0 }
    );

    observer.observe(node);

    return () => {
      window.removeEventListener(REVEAL_EVENT, reveal);
      observer.disconnect();
    };
  }, [mounted, id, rootMargin]);

  if (mounted) {
    return <>{children}</>;
  }

  return (
    <div
      id={id}
      ref={ref}
      style={{
        minHeight,
        containIntrinsicSize: `auto ${minHeight}`,
        contentVisibility: 'auto',
      }}
      aria-hidden="true"
    />
  );
}

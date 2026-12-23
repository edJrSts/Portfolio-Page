import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CarouselProps {
  children: ReactNode;
  className?: string;
  label: string;
  resetKey?: string | number;
}

export function Carousel({ children, className = '', label, resetKey }: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const count = Children.count(children);

  const getMetrics = useCallback(() => {
    const track = trackRef.current;
    if (!track) return null;
    const first = track.firstElementChild as HTMLElement | null;
    const styles = getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap) || 0;
    const step = first ? first.getBoundingClientRect().width + gap : track.clientWidth;
    return { track, step, maxScroll: track.scrollWidth - track.clientWidth };
  }, []);

  const sync = useCallback(() => {
    const metrics = getMetrics();
    if (!metrics) return;
    const { track, maxScroll } = metrics;
    setCanPrev(track.scrollLeft > 1);
    setCanNext(track.scrollLeft < maxScroll - 1);
  }, [getMetrics]);

  useEffect(() => {
    const frame = requestAnimationFrame(sync);
    const track = trackRef.current;
    const observer = track ? new ResizeObserver(sync) : null;
    if (track && observer) observer.observe(track);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [sync]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: 0 });
    const frame = requestAnimationFrame(sync);
    return () => cancelAnimationFrame(frame);
  }, [resetKey, sync]);

  const stepBy = (delta: number) => {
    const metrics = getMetrics();
    if (!metrics || metrics.step <= 0) return;
    const { track, step } = metrics;
    const current = Math.round(track.scrollLeft / step);
    const target = Math.min(count - 1, Math.max(0, current + delta));
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left: target * step, behavior: smooth ? 'smooth' : 'auto' });
  };

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carrossel"
      aria-label={label}
      data-can-prev={canPrev}
      data-can-next={canNext}
    >
      <button
        type="button"
        className="carousel-arrow carousel-arrow-prev"
        aria-label={`Item anterior de ${label}`}
        disabled={!canPrev}
        onClick={() => stepBy(-1)}
      >
        <ChevronLeft size={16} />
      </button>
      <div
        ref={trackRef}
        className={`carousel-track ${className}`.trim()}
        tabIndex={0}
        onScroll={sync}
      >
        {children}
      </div>
      <button
        type="button"
        className="carousel-arrow carousel-arrow-next"
        aria-label={`Próximo item de ${label}`}
        disabled={!canNext}
        onClick={() => stepBy(1)}
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}

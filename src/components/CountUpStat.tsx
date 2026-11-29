import { useEffect, useRef, useState } from 'react';

interface CountUpStatProps {
  prefix?: string;
  target: number;
  suffix?: string;
  label: string;
  sublabel?: string;
  formatComma?: boolean;
}

export function CountUpStat({
  prefix = '',
  target,
  suffix = '',
  label,
  sublabel,
  formatComma = true,
}: CountUpStatProps) {
  const [value, setValue] = useState(target === 1981 ? 1981 : 0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setValue(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  useEffect(() => {
    if (!started) return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    const startVal = target === 1981 ? 1940 : 0;
    const duration = 900;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startVal + (target - startVal) * eased);
      setValue(current);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [started, target]);

  const formatted = formatComma ? value.toLocaleString('en-US') : String(value);

  return (
    <div ref={ref} className="text-center px-4 py-3">
      <div className="font-serif text-3xl sm:text-4xl font-bold text-[#F7F3EA] tracking-tight">
        {prefix}
        {formatted}
        {suffix}
      </div>
      <div className="mt-1 text-sm sm:text-base font-semibold uppercase tracking-wider text-[#E6ECF2]">
        {label}
      </div>
      {sublabel && <div className="mt-0.5 text-xs text-[#E6ECF2]/80">{sublabel}</div>}
    </div>
  );
}

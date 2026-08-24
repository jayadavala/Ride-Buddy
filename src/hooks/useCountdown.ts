import { useEffect, useRef, useState } from "react";

export function useCountdown(
  totalMs: number,
  running: boolean,
  onComplete?: () => void,
): number {
  const [remaining, setRemaining] = useState(totalMs);
  const startRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!running) {
      setRemaining(totalMs);
      startRef.current = null;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }
    startRef.current = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startRef.current!;
      const left = Math.max(0, totalMs - elapsed);
      setRemaining(left);
      if (left <= 0) {
        onComplete?.();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, totalMs]);

  return remaining;
}

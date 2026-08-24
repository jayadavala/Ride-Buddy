import { useEffect, type ReactNode } from "react";

interface DelayedTransitionProps {
  delayMs: number;
  onDone: () => void;
  children: ReactNode;
}

export function DelayedTransition({ delayMs, onDone, children }: DelayedTransitionProps) {
  useEffect(() => {
    const t = setTimeout(onDone, delayMs);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return children;
}

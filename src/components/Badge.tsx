import type { ReactNode } from "react";
import { C } from "../constants";
import type { Tone } from "../types";

interface BadgeProps {
  children: ReactNode;
  tone?: Tone;
}

const TONES: Record<Tone, { bg: string; fg: string }> = {
  muted: { bg: C.surfaceRaised, fg: C.textMuted },
  surge: { bg: C.surgeDim, fg: C.surge },
  drop: { bg: C.dropDim, fg: C.drop },
  danger: { bg: C.dangerDim, fg: C.danger },
};

export function Badge({ children, tone = "muted" }: BadgeProps) {
  const t = TONES[tone];
  return (
    <span
      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium"
      style={{ backgroundColor: t.bg, color: t.fg }}
    >
      {children}
    </span>
  );
}

import type { MouseEventHandler, ReactNode } from "react";
import { C } from "../constants";

interface GhostButtonProps {
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  tone?: "muted" | "danger";
}

export function GhostButton({ children, onClick, tone = "muted" }: GhostButtonProps) {
  const fg = tone === "danger" ? C.danger : C.textMuted;
  return (
    <button
      onClick={onClick}
      className="w-full py-3 rounded-xl font-medium text-sm border"
      style={{ borderColor: C.border, color: fg }}
    >
      {children}
    </button>
  );
}

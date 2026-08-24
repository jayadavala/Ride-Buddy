import type { ReactNode } from "react";

interface ScreenProps {
  children: ReactNode;
}

export function Screen({ children }: ScreenProps) {
  return <div className="flex flex-col h-full px-5 pt-6 pb-5">{children}</div>;
}

import type { MouseEventHandler, ReactElement, ReactNode } from "react";
import { C } from "../constants";
import type { IconProps } from "./icons";

interface PrimaryButtonProps {
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  tone?: "drop" | "surge" | "danger";
  icon?: (p: IconProps) => ReactElement;
}

export function PrimaryButton({ children, onClick, tone = "drop", icon: IconC }: PrimaryButtonProps) {
  const bg = tone === "drop" ? C.drop : tone === "danger" ? C.danger : C.surge;
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm active:scale-[0.98]"
      style={{ backgroundColor: bg, color: "#0B1120" }}
    >
      {IconC && <IconC size={16} />}
      {children}
    </button>
  );
}

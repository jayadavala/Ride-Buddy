import { C } from "../constants";
import { IconArrowLeft } from "./icons";

interface HeaderProps {
  title: string;
  onBack?: () => void;
}

export function Header({ title, onBack }: HeaderProps) {
  return (
    <div className="flex items-center gap-3 mb-6">
      {onBack && (
        <button onClick={onBack} style={{ color: C.textMuted }}>
          <IconArrowLeft size={20} />
        </button>
      )}
      <h1
        className="text-lg font-semibold"
        style={{ color: C.textPrimary, fontFamily: "Space Grotesk, sans-serif" }}
      >
        {title}
      </h1>
    </div>
  );
}

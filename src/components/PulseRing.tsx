import { C } from "../constants";
import { IconNav } from "./icons";

interface PulseRingProps {
  tone: "surge" | "drop";
}

export function PulseRing({ tone }: PulseRingProps) {
  const color = tone === "surge" ? C.surge : C.drop;
  return (
    <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
      <span
        className="absolute inline-flex h-full w-full rounded-full opacity-30 animate-ping"
        style={{ backgroundColor: color }}
      />
      <span
        className="relative inline-flex rounded-full h-10 w-10 items-center justify-center"
        style={{ backgroundColor: color }}
      >
        <IconNav size={18} color={C.bg} />
      </span>
    </div>
  );
}

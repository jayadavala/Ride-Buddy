import { C, WAIT_FOR_DROP_MS } from "../constants";
import { useCountdown } from "../hooks/useCountdown";
import { Screen } from "../components/Screen";
import { Header } from "../components/Header";
import { Badge } from "../components/Badge";
import { IconTrendDown, IconClock } from "../components/icons";

interface WaitingScreenProps {
  onDropReady: () => void;
}

export function WaitingScreen({ onDropReady }: WaitingScreenProps) {
  const remaining = useCountdown(WAIT_FOR_DROP_MS, true, onDropReady);
  const pct = 100 - (remaining / WAIT_FOR_DROP_MS) * 100;
  return (
    <Screen>
      <Header title="Watching the price" />
      <div className="flex flex-col items-center justify-center flex-1 gap-6">
        <div className="relative w-40 h-40">
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
            <circle cx="50" cy="50" r="44" fill="none" stroke={C.surfaceRaised} strokeWidth="6" />
            <circle
              cx="50"
              cy="50"
              r="44"
              fill="none"
              stroke={C.drop}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 44}
              strokeDashoffset={2 * Math.PI * 44 * (1 - pct / 100)}
              style={{ transition: "stroke-dashoffset 0.1s linear" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <IconTrendDown size={22} color={C.drop} />
            <div className="text-xs mt-1" style={{ color: C.textMuted }}>
              tracking
            </div>
          </div>
        </div>
        <div className="text-center px-6">
          <div
            className="text-sm font-semibold mb-1"
            style={{ color: C.textPrimary, fontFamily: "Space Grotesk, sans-serif" }}
          >
            You're set — go about your day
          </div>
          <div className="text-xs" style={{ color: C.textMuted }}>
            We'll send a notification the instant the fare normalizes
          </div>
        </div>
      </div>
      <Badge tone="muted">
        <IconClock size={11} /> Demo sped up ~120x for this walkthrough
      </Badge>
    </Screen>
  );
}

import { useEffect } from "react";
import { C, IDLE_TRIGGER_MS } from "../constants";
import { useCountdown } from "../hooks/useCountdown";
import { Screen } from "../components/Screen";
import { Header } from "../components/Header";
import { Badge } from "../components/Badge";
import { PrimaryButton } from "../components/PrimaryButton";
import { GhostButton } from "../components/GhostButton";
import { IconZap, IconTrendDown, IconClock } from "../components/icons";

interface QuoteScreenProps {
  pickup: string;
  drop: string;
  onIdleTrigger: () => void;
  onExitTrigger: () => void;
  onBookSurge: (price: number) => void;
  onBack: () => void;
}

export function QuoteScreen({ pickup, drop, onIdleTrigger, onExitTrigger, onBookSurge, onBack }: QuoteScreenProps) {
  useEffect(() => {
    const t = setTimeout(onIdleTrigger, IDLE_TRIGGER_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const idleRemaining = useCountdown(IDLE_TRIGGER_MS, true, () => {});
  return (
    <Screen>
      <Header title="Your fare" onBack={onBack} />
      <div className="rounded-2xl p-5 mb-4 border" style={{ backgroundColor: C.surface, borderColor: C.border }}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="text-xs mb-1" style={{ color: C.textMuted }}>
              {pickup} → {drop}
            </div>
            <div
              className="text-4xl font-bold tracking-tight"
              style={{ color: C.textPrimary, fontFamily: "JetBrains Mono, monospace" }}
            >
              $34.80
            </div>
          </div>
          <Badge tone="surge">
            <IconZap size={12} /> 2.1x surge
          </Badge>
        </div>
        <div className="rounded-xl p-3.5 flex gap-3 items-start" style={{ backgroundColor: C.surgeDim }}>
          <IconTrendDown size={16} color={C.surge} />
          <div className="text-xs leading-relaxed" style={{ color: C.textPrimary }}>
            <span className="font-semibold">Why the surge: </span>
            High demand near Domain after an event let out, and fewer drivers are active in this zone right now.
          </div>
        </div>
      </div>
      <div className="mb-auto flex flex-col gap-2.5">
        <PrimaryButton tone="surge" onClick={() => onBookSurge(34.8)}>
          Confirm ride at $34.80
        </PrimaryButton>
        <GhostButton onClick={onExitTrigger}>Test: simulate leaving app</GhostButton>
      </div>
      <div className="flex items-center gap-2 text-xs" style={{ color: C.textMuted }}>
        <IconClock size={12} /> Watching for a better window — {Math.ceil(idleRemaining / 1000)}s
      </div>
    </Screen>
  );
}

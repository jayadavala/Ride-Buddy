import { Screen } from "../components/Screen";
import { Badge } from "../components/Badge";
import { PrimaryButton } from "../components/PrimaryButton";
import { GhostButton } from "../components/GhostButton";
import { C } from "../constants";
import { IconBell, IconZap } from "../components/icons";

interface ExitInterceptScreenProps {
  onOptIn: () => void;
  onLeaveAnyway: () => void;
}

export function ExitInterceptScreen({ onOptIn, onLeaveAnyway }: ExitInterceptScreenProps) {
  return (
    <Screen>
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-4">
        <Badge tone="surge">
          <IconZap size={12} /> Leaving with surge active
        </Badge>
        <div>
          <div
            className="text-lg font-semibold mb-1"
            style={{ color: C.textPrimary, fontFamily: "Space Grotesk, sans-serif" }}
          >
            Want us to watch the price instead?
          </div>
          <div className="text-xs max-w-[240px] mx-auto" style={{ color: C.textMuted }}>
            We noticed you're stepping away. We can notify you the moment the fare drops, so you don't have to keep
            checking.
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2.5">
        <PrimaryButton tone="drop" icon={IconBell} onClick={onOptIn}>
          Yes, notify me
        </PrimaryButton>
        <GhostButton onClick={onLeaveAnyway} tone="danger">
          No thanks, leave app
        </GhostButton>
      </div>
    </Screen>
  );
}

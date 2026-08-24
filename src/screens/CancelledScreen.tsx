import { C } from "../constants";
import type { CancelReason } from "../types";
import { Screen } from "../components/Screen";
import { GhostButton } from "../components/GhostButton";
import { IconX } from "../components/icons";

interface CancelledScreenProps {
  reason: CancelReason;
  onReset: () => void;
}

export function CancelledScreen({ reason, onReset }: CancelledScreenProps) {
  const label =
    reason === "ignored"
      ? "The offer wasn't confirmed in time, so it was released back."
      : "You rejected the ride, so nothing was booked.";
  return (
    <Screen>
      <div className="flex flex-col items-center justify-center flex-1 gap-4 text-center">
        <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: C.dangerDim }}>
          <IconX size={28} color={C.danger} />
        </div>
        <div>
          <div
            className="text-lg font-semibold mb-1"
            style={{ color: C.textPrimary, fontFamily: "Space Grotesk, sans-serif" }}
          >
            Offer cancelled
          </div>
          <div className="text-xs max-w-[220px]" style={{ color: C.textMuted }}>
            {label}
          </div>
        </div>
      </div>
      <GhostButton onClick={onReset}>Restart demo</GhostButton>
    </Screen>
  );
}

import { C } from "../constants";
import type { BookingContext } from "../types";
import { Screen } from "../components/Screen";
import { Badge } from "../components/Badge";
import { GhostButton } from "../components/GhostButton";
import { IconCheck, IconZap } from "../components/icons";

interface ConfirmedScreenProps {
  onReset: () => void;
  context: BookingContext | null;
}

export function ConfirmedScreen({ onReset, context }: ConfirmedScreenProps) {
  const { price, source } = context ?? { price: 16.9, source: "drop" as const };
  const bookedAtSurge = source === "surge";
  const savings = bookedAtSurge ? 0 : 34.8 - price;
  return (
    <Screen>
      <div className="flex flex-col items-center justify-center flex-1 gap-4 text-center">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{ backgroundColor: bookedAtSurge ? C.surgeDim : C.dropDim }}
        >
          <IconCheck size={28} color={bookedAtSurge ? C.surge : C.drop} />
        </div>
        <div>
          <div
            className="text-lg font-semibold mb-1"
            style={{ color: C.textPrimary, fontFamily: "Space Grotesk, sans-serif" }}
          >
            Ride confirmed
          </div>
          <div className="text-xs" style={{ color: C.textMuted }}>
            ${price.toFixed(2)} · Driver assigned · Arriving in 4 min
          </div>
        </div>
        {bookedAtSurge ? (
          <Badge tone="surge">
            <IconZap size={12} /> Booked at surge price
          </Badge>
        ) : (
          <div className="text-xs mt-2 px-4 py-2 rounded-full" style={{ backgroundColor: C.surfaceRaised, color: C.textMuted }}>
            You saved ${savings.toFixed(2)} vs. the original surge fare
          </div>
        )}
      </div>
      <GhostButton onClick={onReset}>Restart demo</GhostButton>
    </Screen>
  );
}

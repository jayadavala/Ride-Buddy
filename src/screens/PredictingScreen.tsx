import { C } from "../constants";
import { Screen } from "../components/Screen";
import { PulseRing } from "../components/PulseRing";

export function PredictingScreen() {
  return (
    <Screen>
      <div className="flex flex-col items-center justify-center h-full gap-5">
        <PulseRing tone="surge" />
        <div className="text-center">
          <div
            className="text-base font-semibold mb-1"
            style={{ color: C.textPrimary, fontFamily: "Space Grotesk, sans-serif" }}
          >
            Reading the surge pattern
          </div>
          <div className="text-xs" style={{ color: C.textMuted }}>
            Comparing driver supply, nearby demand, and recent trends for this zone
          </div>
        </div>
      </div>
    </Screen>
  );
}

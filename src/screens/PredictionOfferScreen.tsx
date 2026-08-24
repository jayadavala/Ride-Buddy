import { C, REAL_PREDICTED_WAIT_LABEL } from "../constants";
import { Screen } from "../components/Screen";
import { Header } from "../components/Header";
import { PulseRing } from "../components/PulseRing";
import { PrimaryButton } from "../components/PrimaryButton";
import { GhostButton } from "../components/GhostButton";
import { IconBell, IconClock } from "../components/icons";

interface PredictionOfferScreenProps {
  onOptIn: () => void;
  onDecline: () => void;
}

export function PredictionOfferScreen({ onOptIn, onDecline }: PredictionOfferScreenProps) {
  return (
    <Screen>
      <Header title="Fare should drop" />
      <div className="rounded-2xl p-5 mb-5 border" style={{ backgroundColor: C.surface, borderColor: C.border }}>
        <div className="flex items-center gap-4 mb-4">
          <PulseRing tone="drop" />
          <div>
            <div className="text-xs mb-1" style={{ color: C.textMuted }}>
              Predicted normal fare
            </div>
            <div className="text-3xl font-bold" style={{ color: C.drop, fontFamily: "JetBrains Mono, monospace" }}>
              ~$17.40
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs mb-1" style={{ color: C.textPrimary }}>
          <IconClock size={12} color={C.textMuted} /> Expected in {REAL_PREDICTED_WAIT_LABEL} · 78% confidence
        </div>
        <div className="text-xs leading-relaxed mt-3" style={{ color: C.textMuted }}>
          More drivers are moving toward this zone. If you can wait, we'll watch the price and get you a ride the
          moment it drops — no need to keep checking the app.
        </div>
      </div>
      <div className="mb-auto" />
      <div className="flex flex-col gap-2.5">
        <PrimaryButton tone="drop" icon={IconBell} onClick={onOptIn}>
          Notify me & arrange ride
        </PrimaryButton>
        <GhostButton onClick={onDecline}>Just book at $34.80</GhostButton>
      </div>
    </Screen>
  );
}

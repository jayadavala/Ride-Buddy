import { C, NOTIF_TIMEOUT_MS, REAL_NOTIF_TIMEOUT_LABEL } from "../constants";
import { useCountdown } from "../hooks/useCountdown";
import { Screen } from "../components/Screen";
import { IconBell, IconCheck, IconX } from "../components/icons";

interface NotificationScreenProps {
  onApprove: () => void;
  onReject: () => void;
  onIgnoreTimeout: () => void;
}

export function NotificationScreen({ onApprove, onReject, onIgnoreTimeout }: NotificationScreenProps) {
  const remaining = useCountdown(NOTIF_TIMEOUT_MS, true, onIgnoreTimeout);
  const secondsLeft = Math.ceil(remaining / 1000);
  return (
    <Screen>
      <div className="flex-1 flex flex-col justify-end pb-4">
        <div className="rounded-2xl p-4 border shadow-2xl" style={{ backgroundColor: C.surfaceRaised, borderColor: C.border }}>
          <div className="flex items-center gap-2 mb-3">
            <IconBell size={14} color={C.drop} />
            <span className="text-xs font-semibold" style={{ color: C.drop }}>
              Fare Predict
            </span>
            <span className="text-xs ml-auto" style={{ color: C.textMuted }}>
              now
            </span>
          </div>
          <div className="text-sm font-semibold mb-1" style={{ color: C.textPrimary }}>
            Price dropped — ride ready
          </div>
          <div className="text-xs mb-4" style={{ color: C.textMuted }}>
            Domain → Downtown Austin, now $16.90 (was $34.80). Confirm within {secondsLeft}s or it's released.
          </div>
          <div className="h-1 rounded-full mb-4 overflow-hidden" style={{ backgroundColor: C.border }}>
            <div
              className="h-full"
              style={{ width: `${(remaining / NOTIF_TIMEOUT_MS) * 100}%`, backgroundColor: C.drop, transition: "width 0.1s linear" }}
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={onReject}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-medium border"
              style={{ borderColor: C.border, color: C.textMuted }}
            >
              <IconX size={13} /> Reject
            </button>
            <button
              onClick={onApprove}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-semibold"
              style={{ backgroundColor: C.drop, color: C.bg }}
            >
              <IconCheck size={13} /> Approve
            </button>
          </div>
        </div>
      </div>
      <div className="text-center text-xs" style={{ color: C.textMuted }}>
        Auto-cancels if ignored · demo timeout stands in for {REAL_NOTIF_TIMEOUT_LABEL}
      </div>
    </Screen>
  );
}

import { useCallback, useEffect, useState } from "react";
import { C, PREDICTING_MS } from "./constants";
import type { BookingContext, CancelReason, Step } from "./types";
import { DelayedTransition } from "./components/DelayedTransition";
import { InputScreen } from "./screens/InputScreen";
import { QuoteScreen } from "./screens/QuoteScreen";
import { ExitInterceptScreen } from "./screens/ExitInterceptScreen";
import { PredictingScreen } from "./screens/PredictingScreen";
import { PredictionOfferScreen } from "./screens/PredictionOfferScreen";
import { WaitingScreen } from "./screens/WaitingScreen";
import { NotificationScreen } from "./screens/NotificationScreen";
import { ConfirmedScreen } from "./screens/ConfirmedScreen";
import { CancelledScreen } from "./screens/CancelledScreen";

export default function App() {
  const [step, setStep] = useState<Step>("input");
  const [route, setRoute] = useState({ pickup: "", drop: "" });
  const [cancelReason, setCancelReason] = useState<CancelReason>(null);
  const [bookingContext, setBookingContext] = useState<BookingContext | null>(null);

  const reset = useCallback(() => {
    setStep("input");
    setCancelReason(null);
    setBookingContext(null);
  }, []);

  useEffect(() => {
    if (step !== "quote") return;
    const handleVisibility = () => {
      if (document.hidden) setStep("exitIntercept");
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [step]);

  return (
    <div className="w-full h-screen flex items-center justify-center p-6" style={{ backgroundColor: "#05070D" }}>
      <div
        className="w-full rounded-[2.25rem] overflow-hidden border relative"
        style={{ maxWidth: 380, height: 720, backgroundColor: C.bg, borderColor: "#1E2740", boxShadow: "0 30px 80px -20px rgba(0,0,0,0.7)" }}
      >
        {step === "input" && (
          <InputScreen
            onQuote={(pickup, drop) => {
              setRoute({ pickup, drop });
              setStep("quote");
            }}
          />
        )}
        {step === "quote" && (
          <QuoteScreen
            pickup={route.pickup || "Pickup"}
            drop={route.drop || "Drop-off"}
            onBack={() => setStep("input")}
            onIdleTrigger={() => setStep("predicting")}
            onExitTrigger={() => setStep("exitIntercept")}
            onBookSurge={(price) => {
              setBookingContext({ price, source: "surge" });
              setStep("confirmed");
            }}
          />
        )}
        {step === "exitIntercept" && (
          <ExitInterceptScreen onOptIn={() => setStep("predicting")} onLeaveAnyway={() => setStep("input")} />
        )}
        {step === "predicting" && (
          <DelayedTransition delayMs={PREDICTING_MS} onDone={() => setStep("offer")}>
            <PredictingScreen />
          </DelayedTransition>
        )}
        {step === "offer" && (
          <PredictionOfferScreen
            onOptIn={() => setStep("waiting")}
            onDecline={() => {
              setBookingContext({ price: 34.8, source: "surge" });
              setStep("confirmed");
            }}
          />
        )}
        {step === "waiting" && <WaitingScreen onDropReady={() => setStep("notified")} />}
        {step === "notified" && (
          <NotificationScreen
            onApprove={() => {
              setBookingContext({ price: 16.9, source: "drop" });
              setStep("confirmed");
            }}
            onReject={() => {
              setCancelReason("rejected");
              setStep("cancelled");
            }}
            onIgnoreTimeout={() => {
              setCancelReason("ignored");
              setStep("cancelled");
            }}
          />
        )}
        {step === "confirmed" && <ConfirmedScreen onReset={reset} context={bookingContext} />}
        {step === "cancelled" && <CancelledScreen reason={cancelReason} onReset={reset} />}
      </div>
    </div>
  );
}

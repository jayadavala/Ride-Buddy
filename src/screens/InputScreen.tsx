import { useState } from "react";
import { C } from "../constants";
import { Screen } from "../components/Screen";
import { PrimaryButton } from "../components/PrimaryButton";
import { IconMapPin } from "../components/icons";

interface InputScreenProps {
  onQuote: (pickup: string, drop: string) => void;
}

export function InputScreen({ onQuote }: InputScreenProps) {
  const [pickup, setPickup] = useState("Domain, Austin");
  const [drop, setDrop] = useState("Downtown Austin");
  return (
    <Screen>
      <div className="mb-8">
        <div className="text-xs font-medium tracking-wide uppercase mb-1" style={{ color: C.textMuted }}>
          Fare Predict
        </div>
        <h1
          className="text-2xl font-semibold leading-tight"
          style={{ color: C.textPrimary, fontFamily: "Space Grotesk, sans-serif" }}
        >
          Where to?
        </h1>
      </div>
      <div className="flex flex-col gap-3 mb-auto">
        <div
          className="flex items-center gap-3 px-4 py-3.5 rounded-xl border"
          style={{ backgroundColor: C.surface, borderColor: C.border }}
        >
          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: C.drop }} />
          <input
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            className="bg-transparent outline-none w-full text-sm"
            style={{ color: C.textPrimary }}
            placeholder="Pickup location"
          />
        </div>
        <div
          className="flex items-center gap-3 px-4 py-3.5 rounded-xl border"
          style={{ backgroundColor: C.surface, borderColor: C.border }}
        >
          <IconMapPin size={12} color={C.surge} />
          <input
            value={drop}
            onChange={(e) => setDrop(e.target.value)}
            className="bg-transparent outline-none w-full text-sm"
            style={{ color: C.textPrimary }}
            placeholder="Drop-off location"
          />
        </div>
      </div>
      <PrimaryButton onClick={() => onQuote(pickup, drop)} tone="drop">
        Get fare
      </PrimaryButton>
    </Screen>
  );
}

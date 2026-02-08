import React from "react";
import { useAppContext } from "../context/AppContext";

type Props = {
  children: React.ReactNode;
  comfortingMessage?: string;

  onStayHidden?: () => void;
  stayHiddenLabel?: string;
  showLabel?: string;
};

export default function NourishCaloriesGate({
  children,
  comfortingMessage = "Numbers can feel loud. In Nourish Mode, nutrition numbers stay hidden by default.",
  onStayHidden,
  stayHiddenLabel = "Stay hidden",
  showLabel = "Show",
}: Props) {
  const { mode, nourishCaloriesUnlocked, unlockNourishCalories } = useAppContext();

  // Not in nourish OR already unlocked → show normally
  if (mode !== "nourish" || nourishCaloriesUnlocked) return <>{children}</>;

  return (
    <div className="relative w-full rounded-[28px] overflow-hidden isolate">
      {/* blurred content */}
      <div className="blur-lg select-none pointer-events-none opacity-90">
        {children}
      </div>

      {/* scrim */}
      <div className="absolute inset-0 bg-white/55 backdrop-blur-sm z-10" />

      {/* overlay card */}
      <div className="absolute inset-0 z-20 flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl border border-[#E2DFDA] bg-white/95 shadow-xl p-5 text-left">
          <div className="text-sm font-semibold text-[#2B2B2B]">Nourish Mode</div>

          <div className="mt-2 text-sm text-[#6D6D6D]">
            {comfortingMessage}
          </div>

          <div className="mt-3 text-sm font-medium text-[#2B2B2B]">
            Are you sure you want to reveal your calorie count?
          </div>

          {/* ✅ GUARANTEED 2 BUTTONS */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onStayHidden?.()}
              className="h-10 w-full rounded-full border border-[#E2DFDA] bg-white text-[#2B2B2B] font-semibold text-sm"
            >
              {stayHiddenLabel}
            </button>

            <button
              type="button"
              onClick={unlockNourishCalories}
              className="h-10 w-full rounded-full bg-[#B7CEDD] text-[#FFFFFF] font-semibold text-sm"
            >
              {showLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

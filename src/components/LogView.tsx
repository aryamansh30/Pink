import React, { useEffect, useMemo, useState } from "react";
import NourishCaloriesGate from "./NourishCaloriesGate";
import { NourishToggle } from "./NourishToggle";
import { useNavigate } from "react-router";
import { Check, ChevronRight, Info, Loader2, Search, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner@2.0.3";
import { useAppContext } from "../context/AppContext";

type Mode = "standard" | "nourish";

type MealLogInput = {
  text: string;
  mode: Mode;
  createdAt: string; // ISO
};

const MOTIVATIONS = [
  "You didn’t give up today! You logged in. Progress.",
  "Showing up counts. Small steps still move you forward.",
  "No perfect day required. Just the next supportive step.",
];

const PORTION_LIBRARY = [
  { emoji: "✊", title: "1 cup (volume)", visual: "≈ a closed fist", examples: "cooked rice, pasta, cereal" },
  { emoji: "✊", title: "1/2 cup", visual: "≈ half a fist", examples: "rice, oats, beans" },
  { emoji: "✋", title: "3–4 oz protein", visual: "≈ palm of your hand", examples: "chicken, tofu, fish" },
  { emoji: "👍", title: "1 tbsp", visual: "≈ tip of your thumb", examples: "peanut butter, oil, dressing" },
  { emoji: "🍚", title: "Rice plate visual", visual: "≈ 1 cup mound", examples: "a modest dome at center of plate" },
];

const SAFETY_FLAGS = [
  "skipping meals",
  "haven’t eaten",
  "havent eaten",
  "purge",
  "vomit",
  "laxative",
  "starve",
];

const MOCK_NUTRITION = {
  calories: 420,
  protein: 24,
  carbs: 45,
  fat: 16,
  fiber: 8,
  sugar: 6,
  sodium: 450,
};

function classNames(...xs: Array<string | false | undefined>) {
  return xs.filter(Boolean).join(" ");
}

// 🔑 Tab switch helper (since tabs are internal to MainApp)
function goToTab(tab: string) {
  window.dispatchEvent(new CustomEvent("pink:setTab", { detail: { tab } }));
}

export const LogView = () => {
  const navigate = useNavigate();
  const { addMeal, mode } = useAppContext();

  const [mealText, setMealText] = useState("");
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<typeof MOCK_NUTRITION | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [showPortionGuide, setShowPortionGuide] = useState(false);
  const [snackbar, setSnackbar] = useState<string | null>(null);

  // P0: Motivation moment (page entry)
  useEffect(() => {
    const msg = MOTIVATIONS[Math.floor(Math.random() * MOTIVATIONS.length)];
    toast(msg, { duration: 3500 });
  }, []);

  // P1: portion hint keyword match
  const portionHint = useMemo(() => {
    const t = mealText.toLowerCase();
    if (!t.trim()) return null;
    if (t.includes("rice") || t.includes("pasta") || t.includes("oats")) return "Want a quick portion visual for carbs?";
    if (t.includes("chicken") || t.includes("tofu") || t.includes("eggs") || t.includes("fish")) return "Want a quick protein portion visual?";
    if (t.includes("peanut butter") || t.includes("oil") || t.includes("butter")) return "Want a quick fats portion visual?";
    return null;
  }, [mealText]);

  // P1: gentle safety routing (non-diagnostic)
  const safetyNudge = useMemo(() => {
    const t = mealText.toLowerCase();
    if (!t.trim()) return null;
    const hit = SAFETY_FLAGS.some((f) => t.includes(f));
    if (!hit) return null;
    return {
      title: "If food feels hard right now",
      body: "No judgment. If you want support without sharing your identity, you can talk anonymously or browse gentle resources.",
      cta: "See support options",
    };
  }, [mealText]);

  // Mock “AI nutrition” simulation (we keep it in both modes so Gate can blur in Nourish)
  const handleTextChange = async (val: string) => {
    setMealText(val);

    const trimmed = val.trim();
    if (trimmed.length > 5) {
      setLoading(true);
      await new Promise((r) => setTimeout(r, 900));
      setSummary(MOCK_NUTRITION);
      setLoading(false);
    } else {
      setSummary(null);
      setLoading(false);
    }
  };

  async function handleLog() {
    if (!mealText.trim()) {
      toast.error("Please describe your meal first.");
      return;
    }

    setIsSubmitting(true);

    const payload: MealLogInput = {
      text: mealText.trim(),
      mode,
      createdAt: new Date().toISOString(),
    };

    try {
      // Store via your existing AppContext history
      const today = new Date().toISOString().split("T")[0];
      const newEntry = {
        id: Math.random().toString(36).slice(2, 11),
        text: payload.text,
        nutrition: mode === "standard" ? summary ?? undefined : undefined,
        mode,
        timestamp: payload.createdAt,
      };

      addMeal(today, newEntry);

      setMealText("");
      setSummary(null);
      setLoading(false);

      setSnackbar(
        mode === "nourish"
          ? "Logged. Proud of you for showing up for yourself."
          : "Logged. Nice work fueling your body."
      );
      setTimeout(() => setSnackbar(null), 3000);
    } finally {
      setIsSubmitting(false);
    }
  }

  const logDisabled = !mealText.trim() || isSubmitting;

  return (
    <div className="space-y-8 pb-32 pt-4">
      <header className="px-2 space-y-2">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-3xl font-bold text-[#333333]">What are you eating?</h2>
            <p className="text-gray-400 text-sm font-medium">
              {mode === "nourish"
                ? "Type freely. No numbers—just support."
                : "Type freely. We'll handle the details."}
            </p>
          </div>

          {/* Use your global toggle */}
          <NourishToggle />
        </div>
      </header>

      {/* Text Input Section */}
      <section className="px-2 relative">
        <div
          className={classNames(
            "bg-white rounded-[32px] p-8 shadow-sm border-2 transition-all",
            mealText ? "border-[#B9CBD9]" : "border-transparent shadow-[0_10px_40px_rgba(0,0,0,0.03)]"
          )}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-[#F5F2EF] rounded-full flex items-center justify-center text-gray-400">
              <Search size={20} />
            </div>
            <p className="font-black text-[10px] uppercase tracking-widest text-gray-400">Describe your meal</p>
          </div>

          <textarea
            value={mealText}
            onChange={(e) => handleTextChange(e.target.value)}
            placeholder="e.g., Two scrambled eggs with avocado on sourdough toast..."
            className="w-full h-32 bg-transparent text-[#333333] font-bold text-lg placeholder:text-gray-200 focus:outline-none resize-none"
          />

          {/* Portion hint */}
          {portionHint && (
            <button
              onClick={() => setShowPortionGuide(true)}
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#5E7F92] hover:underline"
            >
              <span>💡</span>
              <span>{portionHint}</span>
            </button>
          )}

          {/* Safety nudge */}
          {safetyNudge && (
            <div className="mt-5 rounded-3xl border border-[#EAE7E2] bg-[#FFFDFB] p-5">
              <div className="font-bold text-sm text-[#333333]">{safetyNudge.title}</div>
              <div className="mt-1 text-sm text-gray-500">{safetyNudge.body}</div>
              <button
                onClick={() => navigate("/support")}
                className="mt-3 text-sm font-black uppercase tracking-wider text-[#5E7F92] hover:underline"
              >
                {safetyNudge.cta} →
              </button>
            </div>
          )}
        </div>

        {/* Loading overlay */}
        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-white/60 backdrop-blur-[2px] rounded-[32px] flex flex-col items-center justify-center gap-3 z-10"
            >
              <Loader2 className="animate-spin text-[#B9CBD9]" size={32} />
              <p className="text-[10px] font-black uppercase tracking-widest text-[#B9CBD9]">
                Analyzing nutrients...
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Nutrition Summary (gated in Nourish) */}
      <AnimatePresence>
        {summary && (
          <NourishCaloriesGate
            comfortingMessage="Numbers can feel loud. In Nourish Mode, nutrition numbers stay hidden by default."
            // ✅ Stay hidden should go to Today tab (your app is tab-based)
            onStayHidden={() => goToTab("today")}
            stayHiddenLabel="Stay hidden"
            showLabel="Show"
          >
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="px-2 space-y-4"
            >
              <h4 className="font-black text-[10px] uppercase tracking-widest text-gray-400 px-2">
                Instant Nutrition Summary
              </h4>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-6 rounded-[28px] border border-[#EAE7E2] shadow-sm flex flex-col items-center text-center gap-1">
                  <span className="text-2xl font-black text-[#B9CBD9]">{summary.calories}</span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Calories</span>
                </div>

                <div className="bg-white p-6 rounded-[28px] border border-[#EAE7E2] shadow-sm flex flex-col items-center text-center gap-1">
                  <span className="text-2xl font-black text-[#FCC9C5]">{summary.protein}g</span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Protein</span>
                </div>

                <div className="bg-white p-6 rounded-[28px] border border-[#EAE7E2] shadow-sm flex flex-col items-center text-center gap-1">
                  <span className="text-2xl font-black text-[#333333]">{summary.carbs}g</span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Carbs</span>
                </div>

                <div className="bg-white p-6 rounded-[28px] border border-[#EAE7E2] shadow-sm flex flex-col items-center text-center gap-1">
                  <span className="text-2xl font-black text-[#A2D9A1]">{summary.fat}g</span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Fat</span>
                </div>
              </div>
            </motion.section>
          </NourishCaloriesGate>
        )}
      </AnimatePresence>

      {/* Portion Guidance Toggle */}
      <div className="px-2">
        <button
          onClick={() => setShowPortionGuide(true)}
          className="w-full p-5 bg-[#F8F6F3] rounded-[28px] border border-dashed border-[#EAE7E2] flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-full text-[#B9CBD9] shadow-sm">
              <Info size={16} />
            </div>
            <span className="text-xs text-gray-500 font-bold uppercase tracking-tight">
              Need portion guidance?
            </span>
          </div>
          <ChevronRight size={18} className="text-gray-300" />
        </button>
      </div>

      {/* Log button */}
      <div className="px-2">
        <button
          onClick={handleLog}
          disabled={logDisabled}
          className={classNames(
            "w-full py-5 rounded-full font-black uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3 transition-all",
            logDisabled
              ? "bg-[#C9D7E1] text-white/70 cursor-not-allowed"
              : "bg-[#B9CBD9] text-white shadow-xl shadow-[#B9CBD9]/20 active:scale-95"
          )}
        >
          {isSubmitting ? "Logging..." : "Log Meal"}
        </button>
      </div>

      {/* Portion Guidance Modal */}
      <AnimatePresence>
        {showPortionGuide && (
          <div className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPortionGuide(false)}
              className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="bg-white w-full max-w-md h-[72vh] rounded-t-[40px] shadow-2xl relative overflow-hidden flex flex-col"
            >
              <div className="p-8 pb-4 flex justify-between items-start gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-[#333333]">Portion Guide</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Quick visuals to estimate portions without obsessing over numbers.
                  </p>
                </div>
                <button
                  onClick={() => setShowPortionGuide(false)}
                  className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 pt-4 space-y-4">
                {PORTION_LIBRARY.map((p) => (
                  <div
                    key={p.title}
                    className="bg-[#F8F6F3] p-6 rounded-3xl border border-[#EAE7E2] flex items-start gap-5"
                  >
                    <div className="text-3xl leading-none">{p.emoji}</div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-[#333333]">{p.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{p.visual}</p>
                      <p className="text-xs text-gray-500 mt-2">Examples: {p.examples}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => setShowPortionGuide(false)}
                  className="w-full bg-[#B9CBD9] text-white py-4 rounded-full font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-[#B9CBD9]/20 active:scale-95 transition-all"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Snackbar */}
      <AnimatePresence>
        {snackbar && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-28 left-1/2 -translate-x-1/2 z-[200]"
          >
            <div className="bg-white px-5 py-3 rounded-full border border-[#EAE7E2] shadow-lg text-sm font-semibold text-[#333333] flex items-center gap-2">
              <Check size={16} className="text-[#A2D9A1]" />
              <span>{snackbar}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

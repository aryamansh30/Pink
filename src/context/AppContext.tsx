import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type AppMode = "standard" | "nourish";

interface UserProfile {
  name: string;
  tone: "gentle" | "direct" | "encouraging";
  nourishModeDefault: boolean;
  goals: string[];
}

interface MealEntry {
  id: string;
  text: string;

  // ✅ make optional so Nourish logs can exist without numbers
  nutrition?: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
    sugar: number;
    sodium: number;
  };

  // optional but useful
  mode?: AppMode;

  timestamp: string;
}

interface AppState {
  // ✅ new canonical mode
  mode: AppMode;

  // ✅ keep old boolean so existing UI doesn't break
  nourishMode: boolean;

  user: UserProfile;
  checkInDone: boolean;
  history: Record<string, { meals: MealEntry[]; mood?: string }>;
}

interface AppContextType {
  state: AppState;

  // ✅ new API
  mode: AppMode;
  setMode: (m: AppMode) => void;

  nourishCaloriesUnlocked: boolean;
  unlockNourishCalories: () => void;
  resetNourishCaloriesUnlock: () => void;

  // ✅ keep old API for compatibility (optional)
  setNourishMode: (val: boolean) => void;

  setCheckInDone: (val: boolean) => void;
  addMeal: (date: string, meal: MealEntry) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// helper: safe localStorage read
const getSavedNourishMode = (): boolean | null => {
  try {
    const v = localStorage.getItem("nourishMode");
    if (v === null) return null;
    return v === "1";
  } catch {
    return null;
  }
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const defaultUser: UserProfile = {
    name: "Alex",
    tone: "gentle",
    nourishModeDefault: false,
    goals: ["Mindful eating", "Reduced food noise"],
  };

  const [nourishCaloriesUnlocked, setNourishCaloriesUnlocked] = useState(false);

  const [state, setState] = useState<AppState>(() => {
    const saved = typeof window !== "undefined" ? getSavedNourishMode() : null;
    const shouldNourish = saved ?? defaultUser.nourishModeDefault;

    return {
      mode: shouldNourish ? "nourish" : "standard",
      nourishMode: shouldNourish,

      user: defaultUser,
      checkInDone: false,
      history: {
        "2026-02-05": { meals: [], mood: "Steady" },
        "2026-02-06": {
          meals: [
            {
              id: "1",
              text: "Avocado Toast",
              nutrition: {
                calories: 350,
                protein: 12,
                carbs: 45,
                fat: 18,
                fiber: 10,
                sugar: 4,
                sodium: 300,
              },
              mode: "standard",
              timestamp: "2026-02-06T09:00:00Z",
            },
          ],
          mood: "Good",
        },
      },
    };
  });

  // ✅ Canonical setter: entering nourish always hides calories again
  const setMode = (m: AppMode) => {
    setState((prev) => ({
      ...prev,
      mode: m,
      nourishMode: m === "nourish",
    }));

    if (m === "nourish") setNourishCaloriesUnlocked(false);
  };

  // keep old setter (so existing code keeps working)
  const setNourishMode = (val: boolean) => setMode(val ? "nourish" : "standard");

  const unlockNourishCalories = () => setNourishCaloriesUnlocked(true);
  const resetNourishCaloriesUnlock = () => setNourishCaloriesUnlocked(false);

  // set theme attribute on <html> + persist
  useEffect(() => {
    const root = document.documentElement;

    if (state.mode === "nourish") root.dataset.mode = "nourish";
    else delete root.dataset.mode;

    try {
      localStorage.setItem("nourishMode", state.mode === "nourish" ? "1" : "0");
    } catch {
      // ignore
    }
  }, [state.mode]);

  const setCheckInDone = (val: boolean) =>
    setState((prev) => ({ ...prev, checkInDone: val }));

  const addMeal = (date: string, meal: MealEntry) => {
    setState((prev) => {
      const dayData = prev.history[date] || { meals: [] };
      return {
        ...prev,
        history: {
          ...prev.history,
          [date]: {
            ...dayData,
            meals: [...dayData.meals, meal],
          },
        },
      };
    });
  };

  return (
    <AppContext.Provider
      value={{
        state,

        mode: state.mode,
        setMode,

        nourishCaloriesUnlocked,
        unlockNourishCalories,
        resetNourishCaloriesUnlock,

        setNourishMode,
        setCheckInDone,
        addMeal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
};

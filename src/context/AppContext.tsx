import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";

interface UserProfile {
  name: string;
  tone: "gentle" | "direct" | "encouraging";
  nourishModeDefault: boolean;
  goals: string[];
}

interface MealEntry {
  id: string;
  text: string;
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
    sugar: number;
    sodium: number;
  };
  timestamp: string;
}

interface AppState {
  nourishMode: boolean;
  user: UserProfile;
  checkInDone: boolean;
  history: Record<string, { meals: MealEntry[]; mood?: string }>;
}

interface AppContextType {
  state: AppState;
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
  // define your user defaults once (so we can use it for initial nourish fallback)
  const defaultUser: UserProfile = {
    name: "Alex",
    tone: "gentle",
    nourishModeDefault: false,
    goals: ["Mindful eating", "Reduced food noise"],
  };

  const [state, setState] = useState<AppState>(() => {
    const saved = typeof window !== "undefined" ? getSavedNourishMode() : null;
    return {
      nourishMode: saved ?? defaultUser.nourishModeDefault,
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
              timestamp: "2026-02-06T09:00:00Z",
            },
          ],
          mood: "Good",
        },
      },
    };
  });

  // ✅ THIS is where you set the theme attribute on <html>
  useEffect(() => {
    const root = document.documentElement; // <html>

    if (state.nourishMode) root.dataset.mode = "nourish";
    else delete root.dataset.mode;

    try {
      localStorage.setItem("nourishMode", state.nourishMode ? "1" : "0");
    } catch {
      // ignore storage errors (private mode, blocked, etc.)
    }
  }, [state.nourishMode]);

  const setNourishMode = (val: boolean) =>
    setState((prev) => ({ ...prev, nourishMode: val }));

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
    <AppContext.Provider value={{ state, setNourishMode, setCheckInDone, addMeal }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
};

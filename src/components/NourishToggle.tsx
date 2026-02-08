import React from "react";
import { useAppContext } from "../context/AppContext";
import { ShieldCheck, ShieldAlert } from "lucide-react";
import { motion } from "motion/react";

export const NourishToggle = () => {
  const { mode, setMode } = useAppContext();
  const isNourish = mode === "nourish";

  return (
    <button
      onClick={() => setMode(isNourish ? "standard" : "nourish")}
      className={`relative flex items-center gap-2.5 px-3.5 py-1.5 rounded-full transition-all duration-500 border shadow-sm ${
        isNourish
          ? "bg-[#A2D9A1]/15 text-[#5A9C57] border-[#A2D9A1]/40"
          : "bg-white/70 text-[#6C6662] border-[#D9D3CC]"
      }`}
    >
      <motion.div
        initial={false}
        animate={{
          rotate: isNourish ? 360 : 0,
          scale: isNourish ? 1.1 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {isNourish ? (
          <ShieldCheck size={16} strokeWidth={2.5} />
        ) : (
          <ShieldAlert size={16} strokeWidth={2.5} />
        )}
      </motion.div>

      <span className="text-[10px] font-black uppercase tracking-widest whitespace-nowrap">
        {isNourish ? "Nourish ON" : "Standard"}
      </span>

      <div className={`w-7 h-3.5 rounded-full relative transition-colors duration-500 ${isNourish ? "bg-[#A2D9A1]" : "bg-[#C4BFB9]"}`}>
        <motion.div
          className="absolute top-0.5 left-0.5 bg-white w-2.5 h-2.5 rounded-full shadow-sm"
          animate={{ x: isNourish ? 14 : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      </div>
    </button>
  );
};

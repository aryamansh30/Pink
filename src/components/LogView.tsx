import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { 
  Check, 
  Info, 
  Loader2, 
  Search, 
  X, 
  ChevronRight, 
  Plus,
  Utensils
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from "sonner@2.0.3";

const MOCK_NUTRITION = {
  calories: 420,
  protein: 24,
  carbs: 45,
  fat: 16,
  fiber: 8,
  sugar: 6,
  sodium: 450
};

export const LogView = () => {
  const { addMeal } = useAppContext();
  const [mealText, setMealText] = useState('');
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<typeof MOCK_NUTRITION | null>(null);
  const [showPortionGuide, setShowPortionGuide] = useState(false);

  const handleTextChange = async (val: string) => {
    setMealText(val);
    if (val.length > 5) {
      setLoading(true);
      // Simulate AI processing
      await new Promise(r => setTimeout(r, 1200));
      setSummary(MOCK_NUTRITION);
      setLoading(false);
    } else {
      setSummary(null);
    }
  };

  const handleLog = () => {
    if (!mealText || !summary) {
      toast.error("Please describe your meal first.");
      return;
    }
    
    const today = new Date().toISOString().split('T')[0];
    const newEntry = {
      id: Math.random().toString(36).substr(2, 9),
      text: mealText,
      nutrition: summary,
      timestamp: new Date().toISOString()
    };

    addMeal(today, newEntry);
    
    toast.success("Meal logged mindfully!", {
      description: "Great job focusing on your nourishment.",
      icon: <Check className="text-[#A2D9A1]" />,
    });
    
    setMealText('');
    setSummary(null);
  };

  return (
    <div className="space-y-8 pb-32 pt-4">
      <header className="px-2 space-y-2">
        <h2 className="text-3xl font-bold text-[#333333]">What are you eating?</h2>
        <p className="text-gray-400 text-sm font-medium">Type freely. We'll handle the details.</p>
      </header>

      {/* Text Input Section */}
      <section className="px-2 relative">
        <div className={`bg-white rounded-[32px] p-8 shadow-sm border-2 transition-all ${
          mealText ? 'border-[#B9CBD9]' : 'border-transparent shadow-[0_10px_40px_rgba(0,0,0,0.03)]'
        }`}>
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
        </div>
        
        <AnimatePresence>
          {loading && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-white/60 backdrop-blur-[2px] rounded-[32px] flex flex-col items-center justify-center gap-3 z-10"
            >
              <Loader2 className="animate-spin text-[#B9CBD9]" size={32} />
              <p className="text-[10px] font-black uppercase tracking-widest text-[#B9CBD9]">Analyzing nutrients...</p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Nutrition Summary */}
      <AnimatePresence>
        {summary && (
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-2 space-y-4"
          >
            <h4 className="font-black text-[10px] uppercase tracking-widest text-gray-400 px-2">Instant Nutrition Summary</h4>
            
            {/* Macros Grid */}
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

            {/* Micros Placeholder */}
            <div className="bg-gray-50/50 p-6 rounded-[28px] border border-[#EAE7E2] flex justify-between">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Fiber</p>
                <p className="font-bold text-[#333333]">{summary.fiber}g</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Sugar</p>
                <p className="font-bold text-[#333333]">{summary.sugar}g</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Sodium</p>
                <p className="font-bold text-[#333333]">{summary.sodium}mg</p>
              </div>
            </div>
          </motion.section>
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
            <span className="text-xs text-gray-500 font-bold uppercase tracking-tight">Need portion guidance?</span>
          </div>
          <ChevronRight size={18} className="text-gray-300" />
        </button>
      </div>

      <div className="px-2">
        <button 
          onClick={handleLog}
          className="w-full bg-[#B9CBD9] text-white py-5 rounded-full font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-[#B9CBD9]/20 flex items-center justify-center gap-3 active:scale-95 transition-all"
        >
          Log Meal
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
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="bg-white w-full max-w-md h-[70vh] rounded-t-[40px] shadow-2xl relative overflow-hidden flex flex-col"
            >
              <div className="p-8 pb-4 flex justify-between items-center">
                <h3 className="text-2xl font-bold text-[#333333]">Portion Guide</h3>
                <button 
                  onClick={() => setShowPortionGuide(false)}
                  className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-8 space-y-6">
                <div className="bg-[#B9CBD9]/10 p-6 rounded-3xl border border-[#B9CBD9]/20 flex items-center gap-5">
                  <div className="text-4xl">✋</div>
                  <div>
                    <h4 className="font-bold">Palm size</h4>
                    <p className="text-sm text-gray-500">Good for protein sources (approx 100g).</p>
                  </div>
                </div>
                <div className="bg-[#FCC9C5]/10 p-6 rounded-3xl border border-[#FCC9C5]/20 flex items-center gap-5">
                  <div className="text-4xl">👊</div>
                  <div>
                    <h4 className="font-bold">Fist size</h4>
                    <p className="text-sm text-gray-500">Ideal for carbohydrate portions.</p>
                  </div>
                </div>
                <div className="bg-[#A2D9A1]/10 p-6 rounded-3xl border border-[#A2D9A1]/20 flex items-center gap-5">
                  <div className="text-4xl">👐</div>
                  <div>
                    <h4 className="font-bold">Two hands</h4>
                    <p className="text-sm text-gray-500">Minimum portion for vegetables & fiber.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

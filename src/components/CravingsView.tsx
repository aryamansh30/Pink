import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Search, MapPin, Coffee, Utensils, Heart, ChevronRight, X, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { api } from '../utils/api';
import { toast } from 'sonner@2.0.3';

const CRAVING_TYPES = [
  { id: 'sweet', label: 'Sweet', icon: '🍰', color: 'bg-[#FCC9C5]' },
  { id: 'salty', label: 'Salty', icon: '🥨', color: 'bg-[#B9CBD9]' },
  { id: 'crunchy', label: 'Crunchy', icon: '🥕', color: 'bg-[#A2D9A1]' },
  { id: 'creamy', label: 'Creamy', icon: '🍦', color: 'bg-[#B9CBD9]' },
];

export const CravingsView = () => {
  const { state } = useAppContext();
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [options, setOptions] = useState<any[]>([]);

  const reset = () => {
    setStep(1);
    setSelectedType(null);
    setOptions([]);
  };

  const getHelp = async () => {
    if (!selectedType) return;
    setLoading(true);
    try {
      // Simulate API or call real one if ready
      const data = await api.post('/cravings/help', { type: selectedType });
      setOptions(data.options);
      setStep(2);
    } catch (err) {
      // Fallback for demo
      setOptions([
        { title: "Volume & Fiber", desc: `Pair your ${selectedType} craving with fruit or veggies to stay full.` },
        { title: "Mindful Savoring", desc: "Enjoy a small portion slowly, focusing on texture and taste." },
        { title: "Gently Wait", desc: "Have a glass of water and wait 10 mins to check your hunger level." }
      ]);
      setStep(2);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10 pb-32 pt-4 min-h-[70vh]">
      <header className="px-2 space-y-2">
        <h2 className="text-3xl font-bold text-[#333333] italic">Craving Compass</h2>
        <p className="text-gray-400 text-sm font-medium">Let's find the middle path together.</p>
      </header>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8 px-2"
          >
            <p className="font-black text-[11px] uppercase tracking-widest text-gray-400">What are you craving?</p>
            <div className="grid grid-cols-2 gap-5">
              {CRAVING_TYPES.map(type => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`p-8 rounded-[32px] border-2 transition-all duration-300 flex flex-col items-center gap-4 ${
                    selectedType === type.id 
                      ? 'border-[#B9CBD9] bg-white shadow-xl shadow-[#B9CBD9]/10' 
                      : 'border-transparent bg-white shadow-sm'
                  }`}
                >
                  <div className={`${type.color}/20 w-16 h-16 rounded-full flex items-center justify-center text-3xl`}>
                    {type.icon}
                  </div>
                  <span className="font-bold text-[#333333]">{type.label}</span>
                </button>
              ))}
            </div>

            <button
              disabled={!selectedType || loading}
              onClick={getHelp}
              className="w-full bg-[#B9CBD9] text-white py-5 rounded-full font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-[#B9CBD9]/20 flex items-center justify-center gap-2 active:scale-95 transition-all disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" /> : <>Continue <ChevronRight size={18} /></>}
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8 px-2"
          >
            <div className="flex items-center justify-between">
              <p className="font-black text-[11px] uppercase tracking-widest text-gray-400">Your Paths</p>
              <button onClick={reset} className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm text-gray-300">
                <X size={16}/>
              </button>
            </div>

            <div className="space-y-5">
              {options.map((opt, i) => (
                <div key={i} className="bg-white p-7 rounded-[32px] shadow-sm border border-[#EAE7E2]/50 relative overflow-hidden group">
                  {/* Color bar indicator */}
                  <div className={`absolute top-0 left-0 bottom-0 w-1.5 ${
                    i === 0 ? 'bg-[#A2D9A1]' : i === 1 ? 'bg-[#FCC9C5]' : 'bg-[#B9CBD9]'
                  }`} />
                  
                  <div className="flex justify-between items-start mb-4">
                    <span className={`text-[9px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest ${
                      i === 0 ? 'bg-[#A2D9A1]/10 text-[#A2D9A1]' : i === 1 ? 'bg-[#FCC9C5]/10 text-[#FCC9C5]' : 'bg-[#B9CBD9]/10 text-[#B9CBD9]'
                    }`}>
                      {i === 0 ? 'MIND THE GAP' : i === 1 ? 'SATISFACTION FIRST' : 'REDIRECTION'}
                    </span>
                    {i === 0 ? <Utensils size={20} className="text-[#A2D9A1]/50" /> : i === 1 ? <Heart size={20} className="text-[#FCC9C5]/50" /> : <Coffee size={20} className="text-[#B9CBD9]/50" />}
                  </div>
                  <h4 className="font-bold text-[#333333] text-lg mb-2">{opt.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed font-medium">{opt.desc}</p>
                </div>
              ))}
            </div>

            <button
              onClick={reset}
              className="w-full bg-white text-[#B9CBD9] border-2 border-[#B9CBD9]/20 py-5 rounded-full font-black uppercase tracking-[0.2em] text-xs active:scale-95 transition-all"
            >
              Start Over
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

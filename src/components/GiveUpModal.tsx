import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, ShieldAlert, Sparkles } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface GiveUpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GiveUpModal = ({ isOpen, onClose }: GiveUpModalProps) => {
  const { state, setNourishMode } = useAppContext();

  const handleActivateNourish = () => {
    setNourishMode(true);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="bg-white w-full max-w-md rounded-t-[32px] sm:rounded-[32px] p-8 relative shadow-2xl"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-gray-400"
            >
              <X size={24} />
            </button>

            <div className="flex flex-col items-center text-center gap-6">
              <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center text-red-500">
                <Heart size={40} />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">We hear you.</h2>
                <p className="text-gray-600 leading-relaxed">
                  It's okay to feel overwhelmed. You don't have to be perfect. Right now, let's just focus on one tiny step.
                </p>
              </div>

              <div className="w-full space-y-3">
                <button 
                  onClick={handleActivateNourish}
                  className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-100"
                >
                  <ShieldAlert size={20} />
                  Switch to Nourish Mode
                </button>
                <button 
                  onClick={onClose}
                  className="w-full bg-indigo-50 text-indigo-700 py-4 rounded-2xl font-bold flex items-center justify-center gap-2"
                >
                  <Sparkles size={20} />
                  Just a 5-minute breather
                </button>
              </div>

              <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">
                Nourish mode hides numbers and focuses on safety.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

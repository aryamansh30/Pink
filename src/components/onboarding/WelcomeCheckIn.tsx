import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Smile, Meh, Frown, AlertCircle, Heart, Cloud } from 'lucide-react';

interface WelcomeCheckInProps {
  onContinue?: (mood: string) => void;
}

const moods = [
  { id: 'calm', label: 'Calm', icon: Smile, color: '#A2D9A1' },
  { id: 'okay', label: 'Okay', icon: Meh, color: '#B9CBD9' },
  { id: 'anxious', label: 'Anxious', icon: AlertCircle, color: '#FCC9C5' },
  { id: 'low', label: 'Low', icon: Frown, color: '#9A928C' },
  { id: 'stressed', label: 'Stressed', icon: Cloud, color: '#6C6662' },
];

export const WelcomeCheckIn = ({ onContinue }: WelcomeCheckInProps) => {
  const navigate = useNavigate();
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const handleContinue = () => {
    if (selectedMood) {
      if (onContinue) {
        onContinue(selectedMood);
      } else {
        navigate('/auth');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F7F4F0] to-[#EAE7E2] flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8">
        {/* Logo/Brand */}
        <div className="flex flex-col items-center gap-3 mb-8">
          <div className="w-16 h-16 bg-[#8BADC4] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-[#8BADC4]/30">
            <span className="font-black text-2xl italic">S</span>
          </div>
          <h1 className="text-sm font-black uppercase tracking-widest text-[#9A928C]">Self-Care</h1>
        </div>

        {/* Welcome Message */}
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-bold text-[#2E2B2A]">Hi — how are you doing today?</h2>
          <p className="text-[#6C6662] text-sm">You can change this anytime.</p>
        </div>

        {/* Mood Selector */}
        <div className="grid grid-cols-2 gap-4 py-6">
          {moods.map((mood) => {
            const Icon = mood.icon;
            const isSelected = selectedMood === mood.id;
            return (
              <button
                key={mood.id}
                onClick={() => setSelectedMood(mood.id)}
                className={`p-6 rounded-[28px] border-2 transition-all duration-300 active:scale-95 ${
                  isSelected
                    ? 'border-[#8BADC4] bg-[#8BADC4]/10 shadow-lg shadow-[#8BADC4]/20'
                    : 'border-[#D9D3CC] bg-white hover:border-[#8BADC4]/50'
                }`}
              >
                <div className="flex flex-col items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `${mood.color}20` }}
                  >
                    <Icon size={24} strokeWidth={2.5} style={{ color: mood.color }} />
                  </div>
                  <span className="font-bold text-[#2E2B2A]">{mood.label}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Continue Button */}
        <button
          onClick={handleContinue}
          disabled={!selectedMood}
          className={`w-full py-4 rounded-2xl font-bold shadow-lg transition-all ${
            selectedMood
              ? 'bg-[#8BADC4] text-white shadow-[#8BADC4]/30 active:scale-95'
              : 'bg-[#E8E4DF] text-[#C4BFB9] cursor-not-allowed'
          }`}
        >
          Continue
        </button>

        {/* Sign in prompt */}
        <p className="text-center text-xs text-[#9A928C] italic">
          Sign in to save your check-in.
        </p>
      </div>
    </div>
  );
};
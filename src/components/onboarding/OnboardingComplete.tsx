import React from 'react';
import { useNavigate } from 'react-router';
import { CheckCircle, ArrowRight, Sparkles } from 'lucide-react';

interface OnboardingCompleteProps {
  onGoToApp?: () => void;
}

export const OnboardingComplete = ({ onGoToApp }: OnboardingCompleteProps) => {
  const navigate = useNavigate();

  const handleGoToApp = () => {
    if (onGoToApp) {
      onGoToApp();
    } else {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#8BADC4]/10 via-[#EAE7E2] to-[#A2D9A1]/10 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8 text-center">
        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-[#A2D9A1]/20 rounded-full blur-2xl" />
            <div className="relative w-24 h-24 bg-gradient-to-br from-[#A2D9A1] to-[#8BADC4] rounded-full flex items-center justify-center shadow-lg">
              <CheckCircle size={48} className="text-white" strokeWidth={2.5} />
            </div>
          </div>
        </div>

        {/* Success Message */}
        <div className="space-y-3">
          <h1 className="text-4xl font-bold text-[#2E2B2A]">You're all set!</h1>
          <p className="text-[#6C6662] text-lg leading-relaxed">
            Welcome to your recovery journey. We're here to support you every step of the way.
          </p>
        </div>

        {/* Feature Highlights */}
        <div className="bg-white/80 backdrop-blur-sm rounded-[28px] p-6 space-y-4 border border-[#D9D3CC]">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-[#B9CBD9]/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Sparkles size={16} className="text-[#8BADC4]" />
            </div>
            <div className="text-left">
              <h3 className="font-bold text-[#2E2B2A]">Gentle Guidance</h3>
              <p className="text-sm text-[#6C6662]">Non-judgmental support tailored to you</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-[#FCC9C5]/20 rounded-full flex items-center justify-center flex-shrink-0">
              <CheckCircle size={16} className="text-[#FCC9C5]" />
            </div>
            <div className="text-left">
              <h3 className="font-bold text-[#2E2B2A]">Track Your Progress</h3>
              <p className="text-sm text-[#6C6662]">Simple logging without pressure</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-[#A2D9A1]/20 rounded-full flex items-center justify-center flex-shrink-0">
              <CheckCircle size={16} className="text-[#A2D9A1]" />
            </div>
            <div className="text-left">
              <h3 className="font-bold text-[#2E2B2A]">AI Health Assistant</h3>
              <p className="text-sm text-[#6C6662]">24/7 caring support when you need it</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={handleGoToApp}
          className="w-full bg-[#8BADC4] text-white py-4 rounded-2xl font-bold shadow-lg shadow-[#8BADC4]/30 active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          Go to Today
          <ArrowRight size={18} />
        </button>

        <p className="text-xs text-[#9A928C] italic">
          Remember: You're not alone in this journey 💚
        </p>
      </div>
    </div>
  );
};
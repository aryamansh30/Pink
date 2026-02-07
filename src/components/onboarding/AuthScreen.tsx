import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Mail, Lock, ArrowRight } from 'lucide-react';

interface AuthScreenProps {
  onSignUp?: () => void;
  onSignIn?: () => void;
}

export const AuthScreen = ({ onSignUp, onSignIn }: AuthScreenProps) => {
  const navigate = useNavigate();
  const [isSignIn, setIsSignIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignUp = () => {
    if (onSignUp) {
      onSignUp();
    } else {
      navigate('/signup');
    }
  };

  const handleSignIn = () => {
    if (onSignIn) {
      onSignIn();
    } else {
      // Mock sign in - go directly to app
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-[#EAE7E2] flex flex-col p-6">
      {/* Logo/Brand */}
      <div className="flex items-center gap-2 mb-12 pt-4">
        <div className="w-8 h-8 bg-[#8BADC4] rounded-xl flex items-center justify-center text-white shadow-md shadow-[#8BADC4]/25">
          <span className="font-black text-sm italic">S</span>
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest text-[#9A928C]">Self-Care</span>
      </div>

      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full space-y-8">
        {/* Welcome Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-[#2E2B2A]">
            {isSignIn ? 'Welcome back' : 'Join Self-Care'}
          </h1>
          <p className="text-[#6C6662]">
            {isSignIn ? 'Sign in to continue your journey' : 'Start your recovery journey today'}
          </p>
        </div>

        {/* Auth Form */}
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-bold text-[#2E2B2A] block">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A928C]" size={18} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-white border-2 border-[#D9D3CC] focus:border-[#8BADC4] rounded-2xl py-3.5 pl-12 pr-4 text-[#2E2B2A] placeholder:text-[#C4BFB9] outline-none transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-[#2E2B2A] block">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A928C]" size={18} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white border-2 border-[#D9D3CC] focus:border-[#8BADC4] rounded-2xl py-3.5 pl-12 pr-4 text-[#2E2B2A] placeholder:text-[#C4BFB9] outline-none transition-colors"
              />
            </div>
          </div>

          {isSignIn && (
            <div className="text-right">
              <button className="text-sm text-[#8BADC4] font-bold hover:underline">
                Forgot password?
              </button>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={isSignIn ? handleSignIn : handleSignUp}
            className="w-full bg-[#8BADC4] text-white py-4 rounded-2xl font-bold shadow-lg shadow-[#8BADC4]/30 active:scale-95 transition-transform flex items-center justify-center gap-2"
          >
            {isSignIn ? 'Sign In' : 'Sign Up'}
            <ArrowRight size={18} />
          </button>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#D9D3CC]" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-[#EAE7E2] px-4 text-sm text-[#9A928C]">or</span>
            </div>
          </div>

          <button
            onClick={() => setIsSignIn(!isSignIn)}
            className="w-full bg-white border-2 border-[#D9D3CC] text-[#2E2B2A] py-4 rounded-2xl font-bold active:scale-95 transition-transform"
          >
            {isSignIn ? 'Create new account' : 'Already have an account? Sign in'}
          </button>
        </div>

        {/* Privacy note */}
        <p className="text-center text-xs text-[#9A928C] leading-relaxed">
          By continuing, you agree to our Terms of Service and Privacy Policy. Your data is encrypted and secure.
        </p>
      </div>
    </div>
  );
};
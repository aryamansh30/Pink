import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, ChevronRight, Check, Clock, Sun, Moon, Activity } from 'lucide-react';

interface SignUpStepsProps {
  onComplete?: () => void;
}

const STEPS = ['Schedule', 'Activity', 'Body Basics', 'Goals', 'Feelings'];

export const SignUpSteps = ({ onComplete }: SignUpStepsProps) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  
  // Step 1: Schedule
  const [wakeTime, setWakeTime] = useState('07:00');
  const [sleepTime, setSleepTime] = useState('23:00');
  const [breakfastTime, setBreakfastTime] = useState('08:00');
  const [lunchTime, setLunchTime] = useState('13:00');
  const [dinnerTime, setDinnerTime] = useState('19:00');
  
  // Step 2: Activity
  const [activityLevel, setActivityLevel] = useState<string>('moderate');
  
  // Step 3: Body basics
  const [heightUnit, setHeightUnit] = useState<'cm' | 'in'>('cm');
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lb'>('kg');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  
  // Step 4: Goals
  const [goalType, setGoalType] = useState<string>('maintain');
  const [goalAmount, setGoalAmount] = useState(0);
  
  // Step 5: Feelings
  const [currentMood, setCurrentMood] = useState<string | null>(null);
  const [moodNote, setMoodNote] = useState('');

  const canProceed = () => {
    switch (currentStep) {
      case 0: return wakeTime && sleepTime;
      case 1: return activityLevel;
      case 2: return height && weight;
      case 3: return goalType;
      case 4: return currentMood;
      default: return false;
    }
  };

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      if (onComplete) {
        onComplete();
      } else {
        navigate('/onboarding-complete');
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      navigate('/auth');
    }
  };

  return (
    <div className="min-h-screen bg-[#EAE7E2] flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-[#D9D3CC] px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <button onClick={handleBack} className="w-9 h-9 bg-[#F7F4F0] rounded-full flex items-center justify-center text-[#6C6662] active:scale-90 transition-transform">
            <ChevronLeft size={20} />
          </button>
          <div className="text-sm font-bold text-[#9A928C]">
            Step {currentStep + 1} of {STEPS.length}
          </div>
          <div className="w-9" /> {/* Spacer */}
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-[#E8E4DF] rounded-full h-2">
          <div
            className="bg-[#8BADC4] h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-md mx-auto space-y-6">
          {/* Step 1: Schedule */}
          {currentStep === 0 && (
            <>
              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-[#2E2B2A]">Your Daily Rhythm</h2>
                <p className="text-[#6C6662]">Help us understand your daily schedule</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#2E2B2A] flex items-center gap-2">
                    <Sun size={16} className="text-[#FCC9C5]" />
                    Wake time
                  </label>
                  <input
                    type="time"
                    value={wakeTime}
                    onChange={(e) => setWakeTime(e.target.value)}
                    className="w-full bg-white border-2 border-[#D9D3CC] focus:border-[#8BADC4] rounded-2xl py-3.5 px-4 text-[#2E2B2A] outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#2E2B2A] flex items-center gap-2">
                    <Moon size={16} className="text-[#8BADC4]" />
                    Sleep time
                  </label>
                  <input
                    type="time"
                    value={sleepTime}
                    onChange={(e) => setSleepTime(e.target.value)}
                    className="w-full bg-white border-2 border-[#D9D3CC] focus:border-[#8BADC4] rounded-2xl py-3.5 px-4 text-[#2E2B2A] outline-none transition-colors"
                  />
                </div>

                <div className="pt-4 space-y-4">
                  <p className="text-sm font-bold text-[#6C6662]">
                    Meal times <span className="font-normal text-[#9A928C]">(Optional - you can skip)</span>
                  </p>
                  
                  <div className="grid grid-cols-3 gap-3">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[#9A928C]">Breakfast</label>
                      <input
                        type="time"
                        value={breakfastTime}
                        onChange={(e) => setBreakfastTime(e.target.value)}
                        className="w-full bg-white border border-[#D9D3CC] focus:border-[#8BADC4] rounded-xl py-2 px-2 text-sm text-[#2E2B2A] outline-none transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[#9A928C]">Lunch</label>
                      <input
                        type="time"
                        value={lunchTime}
                        onChange={(e) => setLunchTime(e.target.value)}
                        className="w-full bg-white border border-[#D9D3CC] focus:border-[#8BADC4] rounded-xl py-2 px-2 text-sm text-[#2E2B2A] outline-none transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[#9A928C]">Dinner</label>
                      <input
                        type="time"
                        value={dinnerTime}
                        onChange={(e) => setDinnerTime(e.target.value)}
                        className="w-full bg-white border border-[#D9D3CC] focus:border-[#8BADC4] rounded-xl py-2 px-2 text-sm text-[#2E2B2A] outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Step 2: Activity */}
          {currentStep === 1 && (
            <>
              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-[#2E2B2A]">Activity Level</h2>
                <p className="text-[#6C6662]">How active are you on a typical day?</p>
              </div>

              <div className="space-y-3">
                {[
                  { id: 'sedentary', label: 'Sedentary', desc: 'Little to no exercise' },
                  { id: 'light', label: 'Light', desc: 'Exercise 1-3 days/week' },
                  { id: 'moderate', label: 'Moderate', desc: 'Exercise 3-5 days/week' },
                  { id: 'active', label: 'Active', desc: 'Exercise 6-7 days/week' },
                  { id: 'very-active', label: 'Very Active', desc: 'Physical job + exercise' },
                ].map((level) => (
                  <button
                    key={level.id}
                    onClick={() => setActivityLevel(level.id)}
                    className={`w-full p-4 rounded-2xl border-2 transition-all text-left ${
                      activityLevel === level.id
                        ? 'border-[#8BADC4] bg-[#8BADC4]/10'
                        : 'border-[#D9D3CC] bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-bold text-[#2E2B2A]">{level.label}</div>
                        <div className="text-sm text-[#6C6662]">{level.desc}</div>
                      </div>
                      {activityLevel === level.id && (
                        <div className="w-6 h-6 bg-[#8BADC4] rounded-full flex items-center justify-center">
                          <Check size={14} className="text-white" strokeWidth={3} />
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Step 3: Body Basics */}
          {currentStep === 2 && (
            <>
              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-[#2E2B2A]">Body Basics</h2>
                <p className="text-[#6C6662]">Used to estimate nourishment targets.</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#2E2B2A]">Height</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      placeholder={heightUnit === 'cm' ? '170' : '5\'7"'}
                      className="flex-1 bg-white border-2 border-[#D9D3CC] focus:border-[#8BADC4] rounded-2xl py-3.5 px-4 text-[#2E2B2A] placeholder:text-[#C4BFB9] outline-none transition-colors"
                    />
                    <div className="flex bg-white border-2 border-[#D9D3CC] rounded-2xl overflow-hidden">
                      <button
                        onClick={() => setHeightUnit('cm')}
                        className={`px-4 py-3.5 font-bold text-sm transition-colors ${
                          heightUnit === 'cm' ? 'bg-[#8BADC4] text-white' : 'text-[#6C6662]'
                        }`}
                      >
                        cm
                      </button>
                      <button
                        onClick={() => setHeightUnit('in')}
                        className={`px-4 py-3.5 font-bold text-sm transition-colors ${
                          heightUnit === 'in' ? 'bg-[#8BADC4] text-white' : 'text-[#6C6662]'
                        }`}
                      >
                        in
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#2E2B2A]">Weight</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      placeholder={weightUnit === 'kg' ? '70' : '155'}
                      className="flex-1 bg-white border-2 border-[#D9D3CC] focus:border-[#8BADC4] rounded-2xl py-3.5 px-4 text-[#2E2B2A] placeholder:text-[#C4BFB9] outline-none transition-colors"
                    />
                    <div className="flex bg-white border-2 border-[#D9D3CC] rounded-2xl overflow-hidden">
                      <button
                        onClick={() => setWeightUnit('kg')}
                        className={`px-4 py-3.5 font-bold text-sm transition-colors ${
                          weightUnit === 'kg' ? 'bg-[#8BADC4] text-white' : 'text-[#6C6662]'
                        }`}
                      >
                        kg
                      </button>
                      <button
                        onClick={() => setWeightUnit('lb')}
                        className={`px-4 py-3.5 font-bold text-sm transition-colors ${
                          weightUnit === 'lb' ? 'bg-[#8BADC4] text-white' : 'text-[#6C6662]'
                        }`}
                      >
                        lb
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Step 4: Goals */}
          {currentStep === 3 && (
            <>
              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-[#2E2B2A]">Your Goals</h2>
                <p className="text-[#6C6662]">What would you like to focus on?</p>
              </div>

              <div className="space-y-3">
                {[
                  { id: 'maintain', label: 'Maintain', desc: 'Stay at current weight' },
                  { id: 'gain', label: 'Gain', desc: 'Gradual, healthy weight gain' },
                  { id: 'lose', label: 'Lose', desc: 'Gentle, sustainable weight loss' },
                ].map((goal) => (
                  <button
                    key={goal.id}
                    onClick={() => setGoalType(goal.id)}
                    className={`w-full p-4 rounded-2xl border-2 transition-all text-left ${
                      goalType === goal.id
                        ? 'border-[#8BADC4] bg-[#8BADC4]/10'
                        : 'border-[#D9D3CC] bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-bold text-[#2E2B2A]">{goal.label}</div>
                        <div className="text-sm text-[#6C6662]">{goal.desc}</div>
                      </div>
                      {goalType === goal.id && (
                        <div className="w-6 h-6 bg-[#8BADC4] rounded-full flex items-center justify-center">
                          <Check size={14} className="text-white" strokeWidth={3} />
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {(goalType === 'gain' || goalType === 'lose') && (
                <div className="space-y-3 pt-4">
                  <label className="text-sm font-bold text-[#2E2B2A]">
                    Target amount ({weightUnit})
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="20"
                    step="0.5"
                    value={goalAmount}
                    onChange={(e) => setGoalAmount(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-[#8BADC4]">{goalAmount} {weightUnit}</span>
                    <span className="text-sm text-[#9A928C]">Take your time</span>
                  </div>
                </div>
              )}
            </>
          )}

          {/* Step 5: Feelings */}
          {currentStep === 4 && (
            <>
              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-[#2E2B2A]">How are you feeling today?</h2>
                <p className="text-[#6C6662]">This helps us personalize your experience</p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {['Calm', 'Okay', 'Anxious', 'Low', 'Stressed', 'Hopeful'].map((mood) => (
                  <button
                    key={mood}
                    onClick={() => setCurrentMood(mood)}
                    className={`py-3 px-4 rounded-2xl font-bold text-sm transition-all active:scale-95 ${
                      currentMood === mood
                        ? 'bg-[#8BADC4] text-white'
                        : 'bg-white border-2 border-[#D9D3CC] text-[#2E2B2A]'
                    }`}
                  >
                    {mood}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-[#2E2B2A]">
                  Optional note <span className="text-[#9A928C] font-normal">(You can skip this)</span>
                </label>
                <textarea
                  value={moodNote}
                  onChange={(e) => setMoodNote(e.target.value)}
                  placeholder="What's on your mind?"
                  className="w-full bg-white border-2 border-[#D9D3CC] focus:border-[#8BADC4] rounded-2xl p-4 text-[#2E2B2A] placeholder:text-[#C4BFB9] resize-none outline-none transition-colors"
                  rows={4}
                />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="bg-white border-t border-[#D9D3CC] p-6">
        <button
          onClick={handleNext}
          disabled={!canProceed()}
          className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 ${
            canProceed()
              ? 'bg-[#8BADC4] text-white shadow-lg shadow-[#8BADC4]/30 active:scale-95'
              : 'bg-[#E8E4DF] text-[#C4BFB9] cursor-not-allowed'
          }`}
        >
          {currentStep === STEPS.length - 1 ? "You're set!" : 'Next'}
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};
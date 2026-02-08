import React, { useState } from 'react';
import NourishCaloriesGate from "./NourishCaloriesGate";
import { useAppContext } from '../context/AppContext';
import {
  Sparkles,
  ArrowRight,
  Heart,
  AlertCircle,
  Play,
  Search,
  ChevronRight,
  PlayCircle,
  Calendar,
  User,
  MessageSquare,
  X,
  Plus
} from 'lucide-react';
import { Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const RESOURCES = [
  { id: 1, title: 'Understanding Food Noise', category: 'Awareness', time: '5 min', img: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=400', color: 'bg-[#FCC9C5]' },
  { id: 2, title: 'The Plate Method Guide', category: 'Nutrition', time: '8 min', img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=400', color: 'bg-[#B9CBD9]' },
];

export const TodayView = ({
  onOpenGiveUp,
  onOpenChat,
}: {
  onOpenGiveUp: () => void;
  onOpenChat: () => void;
}) => {
  const { state } = useAppContext();
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [showCheckInModal, setShowCheckInModal] = useState(false);
  const [calorieCheckInDismissed, setCalorieCheckInDismissed] = useState(false);
  const [chatNowOpen, setChatNowOpen] = useState(false);
  const [chatNowMessages, setChatNowMessages] = useState<{ role: 'ai' | 'user'; text: string }[]>([
    {
      role: 'ai',
      text: "Hey—I've noticed you haven’t logged meals in a bit. No pressure at all. Are you just taking a break from tracking, or has eating felt hard lately?",
    },
  ]);
  const [chatNowInput, setChatNowInput] = useState('');

  const handleChatNowSend = () => {
    if (!chatNowInput.trim()) return;

    const userText = chatNowInput;
    setChatNowInput('');
    setChatNowMessages((prev) => [...prev, { role: 'user', text: userText }]);

    // simple “2-3 question” flow (mock logic — you can replace with your API later)
    setTimeout(() => {
      setChatNowMessages((prev) => {
        const userCount = prev.filter((m) => m.role === 'user').length;

        if (userCount === 1) {
          return [
            ...prev,
            {
              role: 'ai',
              text: "Thanks for telling me. When tracking stops, it can mean a lot of different things. What’s been the biggest reason—busy, forgetting, feeling overwhelmed, or something else?",
            },
          ];
        }

        if (userCount === 2) {
          return [
            ...prev,
            {
              role: 'ai',
              text: "That makes sense. One more thing—how has your appetite or mood been lately (more stressed, anxious, numb, or about the same)?",
            },
          ];
        }

        // after 2–3 questions
        return [
          ...prev,
          {
            role: 'ai',
            text:
              "I really appreciate you sharing this with me. If this has been feeling heavy or getting in the way of eating consistently, it might help to talk with someone supportive—" +
              "like a **nutritionist** for practical food support, or a **therapist** for the emotional side. If you want, I can help you think through which would feel safer to start with.",
          },
        ];
      });
    }, 700);
  };


  // Simple calendar generator for the current month
  const today = new Date();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const calendarDays = Array.from({ length: daysInMonth }, (_, i) => {
    const d = new Date(today.getFullYear(), today.getMonth(), i + 1);
    const dateStr = d.toISOString().split('T')[0];
    const isTracked = state.history[dateStr] && (state.history[dateStr].meals.length > 0 || state.history[dateStr].mood);
    return {
      date: dateStr,
      day: i + 1,
      label: d.toLocaleDateString('en-US', { weekday: 'short' }).charAt(0),
      isTracked,
      isToday: dateStr === today.toISOString().split('T')[0]
    };
  });

  const getDayEntries = (dateStr: string) => {
    return state.history[dateStr] || { meals: [], mood: null };
  };

  return (
    <div className="space-y-10 pb-32">
      {/* 1) Calendar Strip (Always Visible) */}
      <section className="-mx-6 px-6 py-4 bg-white border-b border-[#EAE7E2]/50 sticky top-0 z-20 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-black uppercase tracking-widest text-gray-400">
            {today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </h3>
          <div className="w-8 h-8 bg-[#F5F2EF] rounded-full flex items-center justify-center text-gray-400">
            <Calendar size={16} />
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {calendarDays.map((d) => (
            <button
              key={d.date}
              onClick={() => setSelectedDay(d.date)}
              className={`min-w-[44px] h-[64px] rounded-2xl flex flex-col items-center justify-center gap-1 transition-all ${d.isToday ? 'border-2 border-[#B9CBD9] bg-[#B9CBD9]/5' : 'border border-transparent'
                } ${d.isTracked ? 'bg-[#FCC9C5]/10 shadow-sm shadow-[#FCC9C5]/20' : 'bg-transparent'}`}
            >
              <span className={`text-[10px] font-black uppercase ${d.isTracked ? 'text-[#FCC9C5]' : 'text-gray-400'}`}>
                {d.label}
              </span>
              <span className={`text-sm font-black ${d.isTracked ? 'text-[#FCC9C5]' : 'text-[#333333]'}`}>
                {d.day}
              </span>
              {d.isTracked && <div className="w-1 h-1 bg-[#FCC9C5] rounded-full" />}
            </button>
          ))}
        </div>
      </section>

      {/* 2) Daily Spark Hero */}
      <section className="relative bg-gradient-to-b from-[#F5F2EF] to-white p-8 rounded-[40px] shadow-sm overflow-hidden text-center space-y-4">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#FCC9C5]/10 rounded-full blur-2xl" />
        <h2 className="text-3xl font-bold text-[#333333] leading-tight">
          {state.nourishMode ? "Nurture your soul" : "Mindful progress"}
        </h2>
        <p className="text-gray-500 leading-relaxed max-w-xs mx-auto text-sm italic">
          "Your body is a home, not a project. Let's focus on peace."
        </p>
        <button className="bg-[#B9CBD9] text-white px-8 py-3.5 rounded-full font-bold shadow-lg shadow-[#B9CBD9]/20 flex items-center gap-2 mx-auto active:scale-95 transition-transform">
          Start gentle plan <ArrowRight size={18} />
        </button>
      </section>

      {/* Your Gentle Plan */}
      <section className="space-y-4">
        <h3 className="font-bold text-xl px-2 text-[#333333]">Your Gentle Plan</h3>
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-white rounded-[28px] p-6 flex items-start gap-4 shadow-sm border border-[#EAE7E2]/50">
            <div className="bg-[#FCC9C5]/20 p-3 rounded-full text-[#FCC9C5]">
              <Heart size={20} fill="currentColor" fillOpacity={0.2} />
            </div>
            <div>
              <h4 className="font-bold text-[#333333]">Breakfast Focus</h4>
              <p className="text-sm text-gray-500">Add a source of protein to stay balanced.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Caring Calorie Check-in Card (conditional) */}
      {!calorieCheckInDismissed && (
        <section className="space-y-4">
          <div className="bg-gradient-to-br from-[#A2D9A1]/10 to-white p-7 rounded-[32px] border border-[#A2D9A1]/30 shadow-md space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-[#A2D9A1]/20 rounded-full flex items-center justify-center text-[#5A9C57] flex-shrink-0">
                <Heart size={20} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-[#2E2B2A] text-lg mb-1">How's your day going?</h4>
                <p className="text-[#6C6662] text-sm leading-relaxed">
                  It looks like you're below your nourishment goal today. No pressure — want to share how you're feeling?
                </p>
              </div>
            </div>
            <div className="space-y-2.5">
              <button
                onClick={() => setShowCheckInModal(true)}
                className="w-full bg-[#A2D9A1] text-white py-3.5 rounded-2xl font-bold text-sm shadow-md shadow-[#A2D9A1]/20 active:scale-95 transition-transform"
              >
                Quick check-in
              </button>
              <div className="flex gap-2.5">
                <button className="flex-1 bg-white border border-[#D9D3CC] text-[#2E2B2A] py-3 rounded-2xl font-bold text-sm active:scale-95 transition-transform">
                  Talk to assistant
                </button>
                <button
                  onClick={() => setCalorieCheckInDismissed(true)}
                  className="flex-1 bg-white border border-[#D9D3CC] text-[#6C6662] py-3 rounded-2xl font-bold text-sm active:scale-95 transition-transform"
                >
                  Remind me later
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3) Track your mood Insight Section */}
      <section className="space-y-5">
        <h3 className="font-bold text-xl px-2 text-[#333333]">Track your mood</h3>

        {/* Dynamic Insight Card */}
        <div className="bg-white p-7 rounded-[32px] border-2 border-[#FCC9C5]/20 shadow-lg shadow-[#FCC9C5]/5 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-[#FCC9C5]" />
          <h4 className="font-bold text-[#333333] text-lg mb-2">You haven't tracked your food in 3 days — are you okay?</h4>
          <button className="text-[#B9CBD9] text-xs font-black uppercase tracking-widest underline decoration-[#B9CBD9]/30 underline-offset-4">
            Learn how patterns relate to eating disorders
          </button>
        </div>

        {/* Cycle Prompt Card */}
        <div className="bg-[#B9CBD9]/5 p-6 rounded-[28px] border border-[#B9CBD9]/20 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#B9CBD9] shadow-sm">
              <Sparkles size={18} />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-[#B9CBD9]">Cycle Check</p>
              <h4 className="font-bold text-[#333333]">Have you been feeling more anxious?</h4>
            </div>
          </div>
          <p className="text-xs text-gray-500 font-medium">Your cycle may be affecting your appetite and mood today.</p>
          <div className="flex gap-3">
            <button className="flex-1 bg-white border border-gray-100 py-3 rounded-2xl font-bold text-sm text-[#333333] shadow-sm active:scale-95 transition-transform">Yes</button>
            <button className="flex-1 bg-white border border-gray-100 py-3 rounded-2xl font-bold text-sm text-[#333333] shadow-sm active:scale-95 transition-transform">No</button>
            <button className="flex-[1.5] bg-[#B9CBD9] text-white py-3 rounded-2xl font-bold text-sm shadow-md active:scale-95 transition-transform">Talk to assistant</button>
          </div>
        </div>
      </section>

      {/* 4) My Diary Section + Stats */}
      <section className="space-y-5">
        <h3 className="font-bold text-xl px-2 text-[#333333]">My Diary</h3>

        {/* Stats Module */}
        <div className="bg-white p-7 rounded-[32px] shadow-sm border border-[#EAE7E2]/50 space-y-6">
          <div className="flex justify-between items-center">
            <p className="font-bold text-sm text-gray-500 uppercase tracking-widest">Tracked days this month</p>
            <span className="text-2xl font-black text-[#B9CBD9]">12/28</span>
          </div>
          <div className="flex gap-1.5 justify-between">
            {Array.from({ length: 14 }).map((_, i) => (
              <div key={i} className={`h-8 flex-1 rounded-full ${i < 6 ? 'bg-[#FCC9C5]' : 'bg-[#F5F2EF]'}`} />
            ))}
          </div>
        </div>

        {/* Health Assistant Card */}
        <div className="bg-[#333333] p-7 rounded-[32px] text-white space-y-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10" />
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
              <MessageSquare size={18} />
            </div>
            <h4 className="font-bold">Let's talk about it</h4>
          </div>
          <p className="text-sm opacity-80 leading-relaxed">
            You haven't tracked in a few days—how are you holding up? Let's check in on your peace.
          </p>
          <button onClick={() => setChatNowOpen(true)}
            className="w-full bg-white text-[#333333] py-4 rounded-2xl font-black uppercase tracking-widest text-xs active:scale-95 transition-transform">
            Chat now
          </button>
        </div>
      </section>

      {/* Learn & Resources */}
      <section className="space-y-6">
        <div className="flex justify-between items-center px-2">
          <h3 className="font-bold text-xl text-[#333333]">Learn & Resources</h3>
        </div>

        {/* Latest Lessons */}
        <div className="flex gap-5 overflow-x-auto px-2 pb-2 scrollbar-hide -mx-6 pl-8">
          {RESOURCES.map(res => (
            <div key={res.id} className="min-w-[220px] bg-white rounded-[28px] overflow-hidden shadow-sm border border-[#EAE7E2]/50">
              <div className="h-28 relative">
                <ImageWithFallback src={res.img} alt={res.title} className="w-full h-full object-cover" />
                <div className={`absolute top-3 left-3 ${res.color} text-white text-[9px] font-black px-2 py-1 rounded-full uppercase tracking-widest`}>
                  {res.category}
                </div>
              </div>
              <div className="p-5">
                <h4 className="font-bold text-xs text-[#333333] line-clamp-2">{res.title}</h4>
              </div>
            </div>
          ))}
        </div>

        {/* Chat CTA in Learn Section */}
        <div className="px-2">
          <div className="bg-[#B9CBD9]/10 p-6 rounded-[28px] border border-dashed border-[#B9CBD9]/30 flex flex-col items-center text-center gap-3">
            <p className="text-sm font-bold text-gray-600">Want a specific question answered?</p>
            <button
              onClick={() => {
                const fab = document.getElementById('assistant-fab') as HTMLButtonElement | null;
                fab?.click();
              }}
              className="bg-[#8BADC4] text-white px-6 py-2.5 rounded-full font-black uppercase tracking-widest text-xs flex items-center gap-2 shadow-md shadow-[#8BADC4]/30 active:scale-95 transition-transform"
            >
              Ask the assistant <ArrowRight size={14} />
            </button>


          </div>
        </div>
      </section>

      {/* Give Up Button */}
      <div className="px-2">
        <button
          onClick={onOpenGiveUp}
          className="
    w-full py-5 rounded-[28px]
    flex items-center justify-center gap-2

    bg-[#F7D6D9]
    text-[#6E3A40]

    font-black uppercase tracking-widest text-xs
    shadow-sm
    active:scale-95 transition-transform
  "

        >
          <AlertCircle size={18} className="opacity-75" />
          I'm about to give up
        </button>
      </div>

      {/* 1) Day Detail Drawer/Modal */}
      <AnimatePresence>
        {selectedDay && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDay(null)}
              className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="bg-white w-full max-w-md h-[80vh] rounded-t-[40px] shadow-2xl relative overflow-hidden flex flex-col"
            >
              <div className="p-8 pb-4 flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-bold text-[#333333]">Day Detail</h3>
                  <p className="text-gray-400 font-bold text-sm uppercase tracking-widest mt-1">
                    {new Date(selectedDay).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedDay(null)}
                  className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                {/* Mood Note */}
                <section className="space-y-4">
                  <h4 className="font-black text-[10px] uppercase tracking-widest text-gray-400">Diary & Mood</h4>
                  {getDayEntries(selectedDay).mood ? (
                    <div className="bg-[#B9CBD9]/5 p-5 rounded-3xl border border-[#B9CBD9]/20">
                      <p className="text-[#333333] font-bold">{getDayEntries(selectedDay).mood}</p>
                    </div>
                  ) : (
                    <p className="text-gray-400 text-sm italic">Nothing tracked yet.</p>
                  )}
                </section>

                {/* Logged Meals */}
                <section className="space-y-4">
                  <h4 className="font-black text-[10px] uppercase tracking-widest text-gray-400">Logged Meals</h4>
                  <div className="space-y-3">
                    {getDayEntries(selectedDay).meals.length > 0 ? (
                      getDayEntries(selectedDay).meals.map((m, i) => (
                        <div key={i} className="bg-white p-5 rounded-3xl border border-[#EAE7E2] shadow-sm flex justify-between items-center">
                          <div>
                            <p className="font-bold text-[#333333]">{m.text}</p>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">
                              {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                          </div>
                          <div className="text-right">
                            {m.nutrition?.calories != null ? (
                              <NourishCaloriesGate comfortingMessage="If seeing numbers feels heavy today, it’s okay to skip them.">
                                <p className="text-sm font-black text-[#B9CBD9]">{m.nutrition.calories} kcal</p>
                              </NourishCaloriesGate>
                            ) : (
                              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Logged</p>
                            )}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-8 border-2 border-dashed border-gray-100 rounded-3xl flex flex-col items-center text-center gap-3">
                        <p className="text-gray-400 text-sm italic">No meals logged for this day.</p>
                        <button className="text-[#B9CBD9] font-black uppercase tracking-widest text-[10px] flex items-center gap-2">
                          <Plus size={14} /> Add meal
                        </button>
                      </div>
                    )}
                  </div>
                </section>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Quick Check-In Modal */}
      <AnimatePresence>
        {showCheckInModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCheckInModal(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-md rounded-[32px] shadow-2xl relative overflow-hidden p-8 space-y-6"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold text-[#2E2B2A]">Quick Check-In</h3>
                  <p className="text-[#6C6662] text-sm mt-1">How are you feeling right now?</p>
                </div>
                <button
                  onClick={() => setShowCheckInModal(false)}
                  className="w-9 h-9 bg-[#F7F4F0] rounded-full flex items-center justify-center text-[#9A928C]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {['Calm', 'Okay', 'Anxious', 'Low', 'Stressed', 'Hopeful'].map((mood) => (
                  <button
                    key={mood}
                    className="bg-[#F7F4F0] hover:bg-[#8BADC4] hover:text-white text-[#2E2B2A] py-3 px-4 rounded-2xl font-bold text-sm transition-all active:scale-95"
                  >
                    {mood}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-[#2E2B2A] block">
                  Optional note <span className="text-[#9A928C] font-normal">(You can skip this)</span>
                </label>
                <textarea
                  className="w-full bg-[#F7F4F0] border-2 border-transparent focus:border-[#8BADC4] rounded-2xl p-4 text-[#2E2B2A] placeholder:text-[#C4BFB9] resize-none outline-none transition-colors"
                  rows={3}
                  placeholder="What's on your mind?"
                />
              </div>

              <button
                onClick={() => setShowCheckInModal(false)}
                className="w-full bg-[#A2D9A1] text-white py-4 rounded-2xl font-bold shadow-md shadow-[#A2D9A1]/20 active:scale-95 transition-transform"
              >
                Save check-in
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Chat Now Modal (separate from global Chatbot) */}
      <AnimatePresence>
        {chatNowOpen && (
          <div className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setChatNowOpen(false)}
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
            />

            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              className="bg-white w-full max-w-md h-[70vh] rounded-[32px] shadow-2xl relative overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="bg-[#B9CBD9] p-6 text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 p-2 rounded-full">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold">Health Assistant</h3>
                    <p className="text-[10px] uppercase tracking-widest font-black opacity-70">
                      Check-in
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setChatNowOpen(false)}
                  className="bg-white/20 p-1.5 rounded-full"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {chatNowMessages.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[80%] p-4 rounded-2xl text-sm ${m.role === 'user'
                        ? 'bg-[#B9CBD9] text-white rounded-tr-none'
                        : 'bg-gray-100 text-gray-700 rounded-tl-none'
                        }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="p-4 border-t border-gray-100 bg-gray-50/50 flex gap-2">
                <input
                  type="text"
                  value={chatNowInput}
                  onChange={(e) => setChatNowInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleChatNowSend()}
                  placeholder="Type a message..."
                  className="flex-1 bg-white border border-gray-100 rounded-full px-5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#B9CBD9]/50"
                />
                <button
                  onClick={handleChatNowSend}
                  className="w-10 h-10 bg-[#B9CBD9] text-white rounded-full flex items-center justify-center shadow-md active:scale-90 transition-transform"
                >
                  <Send size={18} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
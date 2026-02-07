import React from 'react';
import { Home, ClipboardList, Compass, Brain, BookOpen } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const BottomNav = ({ activeTab, setActiveTab }: BottomNavProps) => {
  const tabs = [
    { id: 'today', icon: Home, label: 'Today' },
    { id: 'log', icon: ClipboardList, label: 'Log' },
    { id: 'cravings', icon: Compass, label: 'Cravings' },
    { id: 'mind', icon: Brain, label: 'Mind' },
    { id: 'learn', icon: BookOpen, label: 'Learn' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-[#D9D3CC] px-6 py-4 flex justify-between items-center z-50 pb-8 rounded-t-[32px] shadow-[0_-10px_40px_rgba(0,0,0,0.06)]">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${
              isActive ? 'text-[#2E2B2A]' : 'text-[#9A928C]'
            }`}
          >
            <div className={`p-2 rounded-full transition-all duration-300 ${isActive ? 'bg-[#8BADC4] shadow-md shadow-[#8BADC4]/30' : 'bg-transparent'}`}>
              <Icon size={22} strokeWidth={isActive ? 2.5 : 2} className={isActive ? 'text-white' : ''} />
            </div>
            <span className={`text-[10px] font-bold tracking-tight uppercase ${isActive ? 'opacity-100' : 'opacity-70'}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
import React, { useState, useEffect } from 'react';
import { AppProvider, useAppContext } from '../context/AppContext';
import { BottomNav } from './BottomNav';
import { NourishToggle } from './NourishToggle';
import { TodayView } from './TodayView';
import { LogView } from './LogView';
import { CravingsView } from './CravingsView';
import { LearnView } from './LearnView';
import { GiveUpModal } from './GiveUpModal';
import { Chatbot } from './Chatbot';
import { Toaster } from 'sonner@2.0.3';
import { Bell } from 'lucide-react';

const AppContent = () => {
  const { state } = useAppContext();
  const [activeTab, setActiveTab] = useState('today');
  const [giveUpModalOpen, setGiveUpModalOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  useEffect(() => {
    const handler = (e: Event) => {
      const ce = e as CustomEvent<{ tab: string }>;
      if (ce.detail?.tab) setActiveTab(ce.detail.tab);
    };

    window.addEventListener("pink:setTab", handler as EventListener);
    return () => window.removeEventListener("pink:setTab", handler as EventListener);
  }, []);

  React.useEffect(() => {
    console.log("chatOpen:", chatOpen);
  }, [chatOpen]);


  const renderContent = () => {
    switch (activeTab) {
      case 'today':
        return (
          <TodayView
            onOpenGiveUp={() => setGiveUpModalOpen(true)}
            onOpenChat={() => setChatOpen(true)}
          />
        );
      case 'log': return <LogView />;
      case 'cravings': return <CravingsView />;
      case 'mind': return (
        <div className="flex flex-col items-center justify-center py-32 text-center space-y-6 px-10">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-[#B9CBD9] shadow-sm border border-[#EAE7E2]">
            <span className="text-4xl animate-pulse">🌱</span>
          </div>
          <h2 className="text-2xl font-bold text-[#2E2B2A]">Mindfulness Garden</h2>
          <p className="text-[#6C6662] text-sm font-medium leading-relaxed">
            A quiet space for grounding exercises and gentle meditation is blooming soon.
          </p>
          <button
            onClick={() => setActiveTab('today')}
            className="bg-[#8BADC4] text-white px-8 py-3.5 rounded-full font-bold shadow-lg shadow-[#8BADC4]/30"
          >
            Go back home
          </button>
        </div>
      );
      case 'learn': return <LearnView />;
      default:
        return null;

    }
  };

  return (
    <div className={`min-h-screen bg-[#EAE7E2] font-sans text-[#2E2B2A] overflow-x-hidden selection:bg-[#B9CBD9]/30`}>
      <Toaster position="top-center" richColors />

      {/* Utility Bar (Conditional) */}
      <header className="px-6 py-4 flex justify-between items-center relative z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#8BADC4] rounded-xl flex items-center justify-center text-white shadow-md shadow-[#8BADC4]/25">
            <span className="font-black text-sm italic">S</span>
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-[#9A928C]">Self-Care</span>
        </div>
        <div className="flex items-center gap-3">
          <NourishToggle />
          <button className="w-9 h-9 bg-white/70 backdrop-blur-sm border border-[#D9D3CC] rounded-full flex items-center justify-center text-[#6C6662] shadow-sm active:scale-90 transition-transform">
            <Bell size={18} />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className={`max-w-lg mx-auto ${activeTab === 'today' ? '' : 'px-6'}`}>
        {renderContent()}
      </main>

      {/* Give Up Modal */}
      <GiveUpModal
        isOpen={giveUpModalOpen}
        onClose={() => setGiveUpModalOpen(false)}
      />

      {/* Global Chatbot */}
      {<Chatbot open={chatOpen} onClose={() => setChatOpen(false)} />}


      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default function MainApp() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

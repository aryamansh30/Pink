import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';

export const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'ai' | 'user', text: string}[]>([
    { role: 'ai', text: "Hi! I'm your health assistant. How are you feeling today?" }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { role: 'user', text: input }]);
    setInput('');
    // Mock response
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: "I'm listening. That's a valid feeling to have. Would you like to talk more about that or focus on a grounding exercise?" }]);
    }, 1000);
  };

  return (
    <>
      {/* FAB */}
      <button 
        id="assistant-fab"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-6 w-14 h-14 bg-[#B9CBD9] text-white rounded-full flex items-center justify-center shadow-lg shadow-[#B9CBD9]/30 z-[60] active:scale-90 transition-transform"
      >
        <MessageSquare size={24} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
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
                    <p className="text-[10px] uppercase tracking-widest font-black opacity-70">Always Here</p>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="bg-white/20 p-1.5 rounded-full">
                  <X size={20} />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${
                      m.role === 'user' 
                        ? 'bg-[#B9CBD9] text-white rounded-tr-none' 
                        : 'bg-gray-100 text-gray-700 rounded-tl-none'
                    }`}>
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="p-4 border-t border-gray-100 bg-gray-50/50 flex gap-2">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type a message..."
                  className="flex-1 bg-white border border-gray-100 rounded-full px-5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#B9CBD9]/50"
                />
                <button 
                  onClick={handleSend}
                  className="w-10 h-10 bg-[#B9CBD9] text-white rounded-full flex items-center justify-center shadow-md active:scale-90 transition-transform"
                >
                  <Send size={18} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

import React from 'react';
import { Link } from 'react-router';
import { Book, Bookmark, Star, ChevronRight, PlayCircle, Search, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const DAILY_NEWS = [
  { id: 1, title: 'Menstruation & Appetite: Why cravings spike', snippet: 'Understanding the hormonal shift during your luteal phase...', time: 'Today', icon: '🌙' },
  { id: 2, title: 'Iron-rich foods for your flow', snippet: 'Top 5 plant-based sources of iron to support your cycle.', time: 'Yesterday', icon: '🍃' },
];

const RESOURCES = [
  { id: 1, title: 'Understanding Food Noise', category: 'Awareness', time: '5 min', img: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=400' },
  { id: 2, title: 'The Plate Method Guide', category: 'Nutrition', time: '8 min', img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=400' },
  { id: 3, title: 'Coping with Cravings', category: 'Skills', time: '12 min', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400' },
];

export const LearnView = () => {
  return (
    <div className="space-y-10 pb-32 pt-4">
      <header className="px-2">
        <h2 className="text-3xl font-bold text-[#2E2B2A]">Resource Hub</h2>
        <p className="text-[#6C6662] text-sm font-medium">Gentle education for your journey.</p>
      </header>

      {/* Dev Link to Onboarding */}
      <section className="px-2">
        <Link 
          to="/welcome"
          className="block bg-gradient-to-r from-[#8BADC4]/10 to-[#A2D9A1]/10 p-4 rounded-2xl border-2 border-dashed border-[#8BADC4]/30 text-center"
        >
          <p className="text-sm font-bold text-[#2E2B2A]">Preview Onboarding Flow</p>
          <p className="text-xs text-[#6C6662] mt-1">Click to see the welcome & sign-up screens</p>
        </Link>
      </section>

      {/* 1) Daily News Section (AI Generated) */}
      <section className="space-y-5">
        <div className="flex items-center gap-2 px-2">
          <div className="bg-[#B9CBD9] p-1.5 rounded-lg text-white">
            <Sparkles size={14} />
          </div>
          <h3 className="font-black text-[10px] uppercase tracking-widest text-[#B9CBD9]">Daily AI News</h3>
        </div>
        
        <div className="space-y-4 px-2">
          {DAILY_NEWS.map(news => (
            <div key={news.id} className="bg-white p-6 rounded-[32px] shadow-sm border border-[#EAE7E2]/50 relative overflow-hidden active:scale-[0.98] transition-transform">
              <div className="absolute top-0 right-0 p-4 opacity-10 text-4xl">{news.icon}</div>
              <div className="space-y-2 relative z-10">
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">{news.time}</p>
                <h4 className="font-bold text-[#333333] pr-10">{news.title}</h4>
                <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{news.snippet}</p>
                <button className="pt-2 text-[#B9CBD9] font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
                  Read full article <ChevronRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Search */}
      <div className="px-2">
        <div className="bg-white px-6 py-5 rounded-[32px] flex items-center gap-3 text-gray-400 shadow-sm border border-[#EAE7E2]/50">
          <Search size={20} />
          <span className="text-sm font-medium">Search topics, guides, recipes...</span>
        </div>
      </div>

      {/* Latest Lessons row */}
      <section className="space-y-5">
        <div className="flex justify-between items-center px-2">
          <h3 className="font-bold text-xl text-[#333333]">Latest Lessons</h3>
          <button className="text-[#B9CBD9] text-xs font-bold uppercase tracking-wider">View All</button>
        </div>
        
        <div className="flex gap-5 overflow-x-auto px-2 pb-2 scrollbar-hide -mx-6 pl-8">
          {RESOURCES.map(res => (
            <div key={res.id} className="min-w-[240px] bg-white rounded-[32px] overflow-hidden shadow-sm border border-[#EAE7E2]/50">
              <div className="h-32 relative">
                <ImageWithFallback src={res.img} alt={res.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-[10px] font-black text-gray-700 uppercase tracking-widest">
                  {res.category}
                </div>
              </div>
              <div className="p-6 space-y-4">
                <h4 className="font-bold text-sm leading-tight text-[#333333]">{res.title}</h4>
                <div className="flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                  <span>{res.time}</span>
                  <div className="flex items-center gap-1 text-[#B9CBD9]">
                    <PlayCircle size={14} />
                    <span>Start</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recovery Essentials */}
      <section className="px-2 space-y-4">
        <h3 className="font-bold text-xl text-[#333333]">Recovery Essentials</h3>
        {[
          { icon: Star, label: 'Safety First Protocol', color: 'bg-[#FCC9C5]/20 text-[#FCC9C5]' },
          { icon: Bookmark, label: 'Your Saved Guides', color: 'bg-[#B9CBD9]/20 text-[#B9CBD9]' },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between p-6 bg-white rounded-[32px] shadow-sm border border-[#EAE7E2]/50 active:scale-[0.99] transition-transform">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-full ${item.color}`}>
                <item.icon size={20} />
              </div>
              <span className="font-bold text-sm text-[#333333]">{item.label}</span>
            </div>
            <ChevronRight size={18} className="text-gray-300" />
          </div>
        ))}
      </section>
    </div>
  );
};
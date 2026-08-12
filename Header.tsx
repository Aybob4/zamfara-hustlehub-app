import React from 'react';
import { NavigationTab, UserProfile } from '../types';
import { Hammer, Search, PlusCircle, Sparkles, UserPlus } from 'lucide-react';

interface HeaderProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  onOpenPostGig: () => void;
  onOpenJoinHub: () => void;
  onOpenProfile: () => void;
  onOpenGuide: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  currentUser: UserProfile;
  gigsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenPostGig,
  onOpenJoinHub,
  onOpenProfile,
  onOpenGuide,
  searchQuery,
  setSearchQuery,
  currentUser,
}) => {
  return (
    <header className="h-16 px-4 lg:px-8 border-b border-slate-200 bg-white flex items-center justify-between flex-shrink-0 sticky top-0 z-30 shadow-xs">
      {/* Brand Logo & Name */}
      <div className="flex items-center gap-3">
        <button 
          onClick={() => setActiveTab('dashboard')} 
          className="flex items-center gap-2.5 focus:outline-hidden group text-left"
        >
          {/* Green square logo with white hammer icon */}
          <div className="w-9 h-9 bg-[#059669] rounded-xl flex items-center justify-center text-white shadow-xs group-hover:bg-[#047857] transition-colors">
            <Hammer className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center text-lg lg:text-xl font-black tracking-tight leading-none">
              <span className="text-[#059669]">Zamfara</span>
              <span className="text-[#FBBF24] ml-1">HustleHub</span>
            </div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mt-0.5">
              SDG 8 OPPORTUNITY
            </span>
          </div>
        </button>
      </div>

      {/* Nav links: Home, Browse Talents, About SDG 8, My Bookings */}
      <nav className="hidden md:flex items-center gap-7">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`text-sm font-semibold transition-colors ${
            activeTab === 'dashboard'
              ? 'text-[#059669] border-b-2 border-[#059669] pb-1'
              : 'text-slate-600 hover:text-[#059669]'
          }`}
        >
          Home
        </button>
        <button
          onClick={() => setActiveTab('browse')}
          className={`text-sm font-semibold transition-colors ${
            activeTab === 'browse'
              ? 'text-[#059669] border-b-2 border-[#059669] pb-1'
              : 'text-slate-600 hover:text-[#059669]'
          }`}
        >
          Browse Talents
        </button>
        <button
          onClick={() => setActiveTab('skills')}
          className={`text-sm font-semibold transition-colors ${
            activeTab === 'skills'
              ? 'text-[#059669] border-b-2 border-[#059669] pb-1'
              : 'text-slate-600 hover:text-[#059669]'
          }`}
        >
          About SDG 8
        </button>
        <button
          onClick={() => setActiveTab('bookings')}
          className={`text-sm font-semibold transition-colors ${
            activeTab === 'bookings'
              ? 'text-[#059669] border-b-2 border-[#059669] pb-1'
              : 'text-slate-600 hover:text-[#059669]'
          }`}
        >
          My Bookings
        </button>
      </nav>

      {/* Right Side Buttons */}
      <div className="flex items-center gap-2.5">
        {/* Post Gig Quick Action */}
        <button
          onClick={onOpenPostGig}
          className="hidden sm:flex items-center gap-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors"
        >
          <PlusCircle className="w-3.5 h-3.5 text-[#059669]" />
          <span>Post Job</span>
        </button>

        {/* Join as Hustler button with green background */}
        <button
          onClick={onOpenJoinHub}
          className="bg-[#059669] hover:bg-[#047857] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5"
        >
          <UserPlus className="w-3.5 h-3.5" />
          <span>Join as Hustler</span>
        </button>

        {/* Profile */}
        <button
          onClick={onOpenProfile}
          className="p-1 rounded-full text-xs font-semibold hover:bg-slate-100 transition-colors flex items-center gap-1.5 ml-1"
          title="Profile Details"
        >
          <div className="w-8 h-8 rounded-full bg-[#059669] text-white text-xs font-bold flex items-center justify-center relative shadow-2xs">
            {currentUser.name.charAt(0)}
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#FBBF24] border-2 border-white" />
          </div>
        </button>
      </div>
    </header>
  );
};

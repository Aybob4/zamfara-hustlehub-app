import React from 'react';
import { X, Sparkles, CheckCircle2, Shield, Zap, Users, BookOpen } from 'lucide-react';

interface QuickGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExploreGigs: () => void;
}

export const QuickGuideModal: React.FC<QuickGuideModalProps> = ({
  isOpen,
  onClose,
  onExploreGigs,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-indigo-600 text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center font-bold text-white">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h2 className="font-bold text-xl leading-tight">Welcome to Zamfara HustleHub</h2>
              <p className="text-xs text-indigo-100">Quick Guide to Talent, Gigs & Skill Development</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-700">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 flex gap-3">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center flex-shrink-0 font-bold text-xs">
                1
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">Discover Local & Remote Gigs</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Explore thousands of verified requests across Tech, Trade, Agro, Education, and Logistics in Gusau & beyond.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 flex gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 font-bold text-xs">
                2
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">Skill Ops (SDO) Certifications</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Upskill through state-backed workshops in Python, Solar Tech, and Commodity Trade to boost job matching.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-100 flex gap-3">
              <div className="w-8 h-8 rounded-xl bg-orange-600 text-white flex items-center justify-center flex-shrink-0 font-bold text-xs">
                3
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">Escrow Protection & Payments</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Funds are secured safely on milestone booking and released promptly upon job completion verification.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100 flex gap-3">
              <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center flex-shrink-0 font-bold text-xs">
                4
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">Verified Talent Badging</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Build your regional reputation with transparent client ratings and verified completion certificates.
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-slate-900 text-slate-200 rounded-2xl text-xs flex items-center justify-between gap-4">
            <div>
              <p className="font-bold text-white text-sm">Ready to land your next hustle?</p>
              <p className="text-slate-400 mt-0.5">Filter gigs by budget, skill level, or city location.</p>
            </div>
            <button
              onClick={() => {
                onClose();
                onExploreGigs();
              }}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl whitespace-nowrap text-xs shadow-md"
            >
              Start Exploring
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

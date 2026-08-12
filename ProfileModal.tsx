import React from 'react';
import { UserProfile } from '../types';
import { X, ShieldCheck, Star, MapPin, Award, DollarSign, Briefcase, CheckCircle2 } from 'lucide-react';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  user,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        {/* Banner */}
        <div className="h-28 bg-gradient-to-r from-indigo-600 via-indigo-700 to-slate-900 relative p-4 flex justify-end">
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors relative z-10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Profile Details */}
        <div className="px-6 pb-6 relative pt-0">
          <div className="-mt-12 flex items-end justify-between mb-4">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-indigo-600 text-white border-4 border-white shadow-md flex items-center justify-center text-3xl font-black">
                {user.name.charAt(0)}
              </div>
              {user.isVerified && (
                <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-1 rounded-full border-2 border-white" title="Verified Talent">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              )}
            </div>

            <div className="bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-bold text-indigo-700">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{user.rating} Score</span>
              <span className="text-indigo-400">({user.completedJobsCount} jobs)</span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-extrabold text-slate-800">{user.name}</h2>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                Verified
              </span>
            </div>
            <p className="text-sm font-semibold text-indigo-600 mt-0.5">{user.title}</p>
            <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>{user.location}</span>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3 my-5">
            <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-2xl text-center">
              <span className="text-xs text-slate-400 font-medium block">Total Earned</span>
              <span className="text-lg font-black text-slate-800">₦{user.earningsTotal.toLocaleString()}</span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-2xl text-center">
              <span className="text-xs text-slate-400 font-medium block">Completed Gigs</span>
              <span className="text-lg font-black text-slate-800">{user.completedJobsCount} Projects</span>
            </div>
          </div>

          {/* Verified Skills */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-indigo-600" /> Verified Skill Badges
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {user.skills.map((skill, idx) => (
                <span key={idx} className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-semibold border border-slate-200">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition-colors shadow-xs"
            >
              Close Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

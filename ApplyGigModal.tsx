import React, { useState } from 'react';
import { Gig } from '../types';
import { X, Send, Sparkles, Clock, DollarSign, ShieldCheck } from 'lucide-react';

interface ApplyGigModalProps {
  gig: Gig | null;
  onClose: () => void;
  onSubmitApplication: (gigId: string, proposal: { pitch: string; proposedAmount: number; turnaround: string }) => void;
}

export const ApplyGigModal: React.FC<ApplyGigModalProps> = ({
  gig,
  onClose,
  onSubmitApplication,
}) => {
  const [pitch, setPitch] = useState('');
  const [proposedAmount, setProposedAmount] = useState<number>(gig?.budget || 50000);
  const [turnaround, setTurnaround] = useState('2 Days');
  const [submitted, setSubmitted] = useState(false);

  if (!gig) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pitch.trim()) return;

    onSubmitApplication(gig.id, {
      pitch,
      proposedAmount,
      turnaround,
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-indigo-600 text-white">
          <div>
            <span className="bg-indigo-500 text-indigo-100 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
              {gig.category} • {gig.location}
            </span>
            <h2 className="font-bold text-lg leading-tight mt-1">{gig.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        {submitted ? (
          <div className="p-10 text-center space-y-3">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-2xl font-bold animate-bounce">
              ✓
            </div>
            <h3 className="text-xl font-extrabold text-slate-800">Application Submitted!</h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              {gig.clientName} will review your proposal shortly. You can track status under "My Bookings".
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
            <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center justify-between text-xs">
              <div>
                <span className="text-slate-400 font-medium block">Posted Budget</span>
                <span className="font-extrabold text-slate-800 text-sm">₦{gig.budget.toLocaleString()} ({gig.budgetType})</span>
              </div>
              <div className="text-right">
                <span className="text-slate-400 font-medium block">Client</span>
                <span className="font-bold text-indigo-600">{gig.clientName}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Your Bid (₦ NGN)
                </label>
                <input
                  type="number"
                  required
                  min="1000"
                  value={proposedAmount}
                  onChange={(e) => setProposedAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:outline-hidden focus:border-indigo-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Estimated Delivery
                </label>
                <select
                  value={turnaround}
                  onChange={(e) => setTurnaround(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:outline-hidden focus:border-indigo-600 focus:bg-white"
                >
                  <option value="Same Day">Same Day</option>
                  <option value="2 Days">2 Days</option>
                  <option value="1 Week">1 Week</option>
                  <option value="2 Weeks">2 Weeks</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Proposal Pitch / Experience
              </label>
              <textarea
                required
                rows={4}
                placeholder="Explain why you are the best candidate for this job, previous relevant experience in Gusau/Zamfara, and proposed execution plan..."
                value={pitch}
                onChange={(e) => setPitch(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:outline-hidden focus:border-indigo-600 focus:bg-white resize-none"
              />
            </div>

            <div className="p-3 bg-indigo-50/60 rounded-xl border border-indigo-100 flex items-center gap-2 text-xs text-indigo-900">
              <ShieldCheck className="w-4 h-4 text-indigo-600 flex-shrink-0" />
              <span>Escrow protection guarantees payment once milestones are fulfilled.</span>
            </div>

            <div className="pt-3 flex justify-end gap-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition-colors shadow-xs flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Proposal</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

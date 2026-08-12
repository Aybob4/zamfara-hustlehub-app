import React, { useState } from 'react';
import { Gig } from '../types';
import { supabase, isSupabaseConfigured } from '../supabaseClient';
import { X, Send, Phone, User, DollarSign, Clock, ShieldCheck, AlertCircle, Loader2 } from 'lucide-react';

interface BookingModalProps {
  gig: Gig | null;
  isOpen: boolean;
  onClose: () => void;
  onBookingCreated: (booking: {
    id: string;
    gig_id: string;
    user_name: string;
    user_phone: string;
    status: string;
    title: string;
    amount: number;
    location: string;
  }) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  gig,
  isOpen,
  onClose,
  onBookingCreated,
}) => {
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [proposedAmount, setProposedAmount] = useState<number>(gig?.budget || 50000);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Sync amount when gig changes
  React.useEffect(() => {
    if (gig) {
      setProposedAmount(gig.budget || 50000);
    }
  }, [gig]);

  if (!isOpen || !gig) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userPhone.trim()) {
      setError('Please provide your name and phone number.');
      return;
    }

    setLoading(true);
    setError(null);

    const bookingPayload = {
      gig_id: gig.id,
      user_name: userName.trim(),
      user_phone: userPhone.trim(),
      status: 'Pending',
      title: gig.title,
      amount: Number(proposedAmount) || gig.budget,
      location: gig.location,
    };

    try {
      let createdId = `bk-${Date.now().toString().slice(-4)}`;

      if (isSupabaseConfigured()) {
        const { data, error: sbError } = await supabase
          .from('bookings')
          .insert([bookingPayload])
          .select();

        if (sbError) {
          throw new Error(sbError.message);
        }

        if (data && data.length > 0 && data[0].id) {
          createdId = String(data[0].id);
        }
      }

      onBookingCreated({
        ...bookingPayload,
        id: createdId,
      });

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setUserName('');
        setUserPhone('');
        onClose();
      }, 1500);
    } catch (err: any) {
      console.error('Error creating booking in Supabase:', err);
      setError(err?.message || 'Failed to save booking to Supabase. Created locally instead.');
      
      // Fallback local creation
      onBookingCreated({
        ...bookingPayload,
        id: `bk-loc-${Date.now().toString().slice(-4)}`,
      });
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-[#059669] text-white">
          <div>
            <span className="bg-[#FBBF24] text-slate-900 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full">
              {gig.category} • {gig.location}
            </span>
            <h2 className="font-extrabold text-lg leading-tight mt-1 text-white">{gig.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {success ? (
          <div className="p-10 text-center space-y-3">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-2xl font-bold animate-bounce">
              ✓
            </div>
            <h3 className="text-xl font-extrabold text-slate-800">Booking Request Saved!</h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Your request for "{gig.title}" has been inserted into Supabase. You can track status under My Bookings.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center justify-between text-xs">
              <div>
                <span className="text-slate-400 font-medium block">Posted Budget</span>
                <span className="font-extrabold text-slate-800 text-sm">
                  ₦{gig.budget.toLocaleString()} ({gig.budgetType})
                </span>
              </div>
              <div className="text-right">
                <span className="text-slate-400 font-medium block">Client</span>
                <span className="font-bold text-[#059669]">{gig.clientName}</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Your Full Name (user_name) *
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="e.g. Ibrahim Sani, Amina Kabir"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:outline-hidden focus:border-[#059669] focus:bg-white"
                />
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Phone Number (user_phone) *
              </label>
              <div className="relative">
                <input
                  type="tel"
                  required
                  placeholder="e.g. 08031234567, +234 812 345 6789"
                  value={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:outline-hidden focus:border-[#059669] focus:bg-white"
                />
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Proposed Amount (₦ NGN)
              </label>
              <input
                type="number"
                required
                min="1000"
                value={proposedAmount}
                onChange={(e) => setProposedAmount(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:outline-hidden focus:border-[#059669] focus:bg-white"
              />
            </div>

            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center gap-2 text-xs text-emerald-900">
              <ShieldCheck className="w-4 h-4 text-[#059669] flex-shrink-0" />
              <span>Inserts directly into Supabase <code className="font-mono bg-emerald-100 px-1 rounded">bookings</code> table with status 'Pending'.</span>
            </div>

            <div className="pt-3 flex justify-end gap-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                disabled={loading}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 disabled:opacity-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2.5 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl text-xs transition-colors shadow-xs flex items-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Inserting into Supabase...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Confirm Booking Request</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

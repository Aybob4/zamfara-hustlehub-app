import React from 'react';
import { Booking } from '../types';
import { X, Calendar, Clock, MapPin, User, CheckCircle2, ShieldAlert, ArrowRight, MessageSquare } from 'lucide-react';

interface BookingDetailModalProps {
  booking: Booking | null;
  onClose: () => void;
  onUpdateStatus: (id: string, newStatus: Booking['status']) => void;
}

export const BookingDetailModal: React.FC<BookingDetailModalProps> = ({
  booking,
  onClose,
  onUpdateStatus,
}) => {
  if (!booking) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-lg ${booking.badgeColorClass}`}>
              {booking.initialLetter}
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
                Booking ID: #{booking.id}
              </span>
              <h2 className="font-bold text-slate-800 text-base leading-tight">{booking.title}</h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* Status banner */}
          <div className="flex items-center justify-between p-3.5 bg-slate-100 rounded-2xl">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Current Status</span>
            <span className={`text-xs font-extrabold px-3 py-1 rounded-full ${
              booking.status === 'Completed'
                ? 'bg-emerald-100 text-emerald-800'
                : booking.status === 'In Progress'
                ? 'bg-blue-100 text-blue-800'
                : 'bg-amber-100 text-amber-800'
            }`}>
              {booking.status}
            </span>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 text-xs flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-slate-400" /> Client
              </span>
              <span className="font-bold text-slate-800">{booking.clientName}</span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 text-xs flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-slate-400" /> Assigned Talent
              </span>
              <span className="font-bold text-slate-800">{booking.freelancerName}</span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 text-xs flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400" /> Location
              </span>
              <span className="font-bold text-slate-800">{booking.location}</span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 text-xs flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" /> Scheduled Date
              </span>
              <span className="font-semibold text-slate-700">{booking.date} at {booking.time}</span>
            </div>

            <div className="flex items-center justify-between py-2 bg-indigo-50/50 px-3 rounded-xl">
              <span className="text-slate-600 text-xs font-bold uppercase tracking-wider">Escrow Amount</span>
              <span className="text-lg font-black text-indigo-700">₦{booking.amount.toLocaleString()}</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-2 space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Update Booking State</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onUpdateStatus(booking.id, 'In Progress')}
                disabled={booking.status === 'In Progress'}
                className="py-2.5 px-3 rounded-xl border text-xs font-bold transition-all disabled:opacity-50 bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100"
              >
                Mark In Progress
              </button>
              <button
                onClick={() => onUpdateStatus(booking.id, 'Completed')}
                disabled={booking.status === 'Completed'}
                className="py-2.5 px-3 rounded-xl border text-xs font-bold transition-all disabled:opacity-50 bg-emerald-600 text-white hover:bg-emerald-700 flex items-center justify-center gap-1"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Mark Completed</span>
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
          <button className="text-xs text-indigo-600 font-bold hover:underline flex items-center gap-1">
            <MessageSquare className="w-3.5 h-3.5" /> Contact Client
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 text-white hover:bg-slate-900 rounded-xl text-xs font-bold transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Booking } from '../types';
import { Calendar, Clock, MapPin, CheckCircle2, AlertCircle, ArrowRight, ShieldCheck, User } from 'lucide-react';

interface MyBookingsProps {
  bookings: Booking[];
  onSelectBooking: (booking: Booking) => void;
  onOpenPostGig: () => void;
}

export const MyBookings: React.FC<MyBookingsProps> = ({
  bookings,
  onSelectBooking,
  onOpenPostGig,
}) => {
  const [filter, setFilter] = useState<'All' | 'In Progress' | 'Pending' | 'Completed'>('All');

  const filtered = bookings.filter((b) => (filter === 'All' ? true : b.status === filter));

  return (
    <div className="max-w-7xl mx-auto p-4 lg:p-8 w-full space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900">My Bookings & Contracts</h2>
          <p className="text-xs text-slate-500 mt-1">
            Track active escrow agreements, job status, and milestone releases in Zamfara State
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl text-xs font-semibold">
          {(['All', 'In Progress', 'Pending', 'Completed'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setFilter(st)}
              className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                filter === st
                  ? 'bg-white text-[#059669] shadow-2xs font-extrabold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Bookings List */}
      <div className="space-y-3">
        {filtered.map((booking) => (
          <div
            key={booking.id}
            onClick={() => onSelectBooking(booking)}
            className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xl ${booking.badgeColorClass} group-hover:scale-105 transition-transform`}>
                {booking.initialLetter}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    #{booking.id}
                  </span>
                  <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                    booking.status === 'Completed'
                      ? 'bg-emerald-100 text-[#059669]'
                      : booking.status === 'In Progress'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {booking.status}
                  </span>
                </div>
                <h3 className="font-extrabold text-slate-800 text-base group-hover:text-[#059669] transition-colors">
                  {booking.title}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
                  <span>Client: <strong>{booking.clientName}</strong></span>
                  <span>• Talent: <strong>{booking.freelancerName}</strong></span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
              <div className="text-left sm:text-right">
                <span className="text-xs text-slate-400 font-medium block">Escrow Amount</span>
                <span className="text-lg font-black text-slate-900">₦{booking.amount.toLocaleString()}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#059669] group-hover:translate-x-0.5 transition-transform">
                  Details
                </span>
                <ArrowRight className="w-4 h-4 text-[#059669]" />
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center space-y-3">
            <p className="text-slate-400 text-sm font-semibold">No bookings found for "{filter}".</p>
            <button
              onClick={onOpenPostGig}
              className="px-4 py-2 bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
            >
              Create New Booking / Request
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

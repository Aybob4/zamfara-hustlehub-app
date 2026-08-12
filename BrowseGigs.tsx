import React, { useState } from 'react';
import { Gig, GigCategory } from '../types';
import { Search, MapPin, Filter, DollarSign, Clock, ShieldCheck, Tag, PlusCircle, ArrowUpRight } from 'lucide-react';

interface BrowseGigsProps {
  gigs: Gig[];
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  onApplyGig: (gig: Gig) => void;
  onOpenPostGig: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const BrowseGigs: React.FC<BrowseGigsProps> = ({
  gigs,
  selectedCategory,
  setSelectedCategory,
  onApplyGig,
  onOpenPostGig,
  searchQuery,
  setSearchQuery,
}) => {
  const [selectedLocation, setSelectedLocation] = useState<string>('All Locations');
  const [budgetFilter, setBudgetFilter] = useState<'All' | 'Fixed' | 'Hourly'>('All');

  const categories = ['All', 'Tech', 'Trade', 'Edu', 'Agro', 'Creative', 'Transport', 'Admin'];
  const locations = ['All Locations', 'Gusau', 'Kaura Namoda', 'Talata Mafara', 'Bungudu', 'Anka', 'Remote'];

  const filteredGigs = gigs.filter((gig) => {
    const matchesCategory = selectedCategory === 'All' || gig.category === selectedCategory;
    const matchesLocation = selectedLocation === 'All Locations' || gig.location === selectedLocation;
    const matchesBudget = budgetFilter === 'All' || gig.budgetType === budgetFilter;
    const matchesSearch =
      gig.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gig.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gig.skillsRequired.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesLocation && matchesBudget && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto p-4 lg:p-8 w-full space-y-6">
      {/* Search & Filter Bar */}
      <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <input
            type="text"
            placeholder="Search by keyword, skill (e.g. Solar, Agriculture, Tailoring)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-sm pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 bg-slate-50 text-slate-800 placeholder-slate-400 focus:outline-hidden focus:border-[#059669] focus:bg-white"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          {/* Location Select */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-700">
            <MapPin className="w-3.5 h-3.5 text-[#059669]" />
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="bg-transparent focus:outline-hidden cursor-pointer"
            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Pricing Select */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
            {(['All', 'Fixed', 'Hourly'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setBudgetFilter(type)}
                className={`px-3 py-1 rounded-lg transition-colors ${
                  budgetFilter === type
                    ? 'bg-white text-[#059669] shadow-2xs font-bold'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <button
            onClick={onOpenPostGig}
            className="bg-[#059669] hover:bg-[#047857] text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Post Job</span>
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
              selectedCategory === cat
                ? 'bg-[#059669] text-white border-[#059669] shadow-xs'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat} {cat === 'All' ? `(${gigs.length})` : ''}
          </button>
        ))}
      </div>

      {/* Gig Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredGigs.map((gig) => (
          <div
            key={gig.id}
            className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="bg-emerald-50 text-[#059669] border border-emerald-200/60 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                  {gig.category}
                </span>
                {gig.urgent && (
                  <span className="bg-[#FBBF24]/20 text-amber-900 border border-[#FBBF24] text-[10px] font-bold px-2.5 py-1 rounded-full">
                    Urgent Need
                  </span>
                )}
              </div>

              <h3 className="font-extrabold text-slate-800 text-lg group-hover:text-[#059669] transition-colors leading-snug">
                {gig.title}
              </h3>

              <p className="text-slate-500 text-xs line-clamp-3 leading-relaxed">
                {gig.description}
              </p>

              <div className="flex flex-wrap gap-1 pt-1">
                {gig.skillsRequired.map((s, idx) => (
                  <span
                    key={idx}
                    className="bg-slate-100 text-slate-600 text-[10px] font-medium px-2 py-0.5 rounded-md"
                  >
                    #{s}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <div>
                  <span className="text-slate-400 font-medium block">Budget</span>
                  <span className="font-black text-slate-900 text-base">
                    ₦{gig.budget.toLocaleString()} <span className="text-xs font-normal text-slate-400">/{gig.budgetType}</span>
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-slate-400 font-medium block">Location</span>
                  <span className="font-semibold text-slate-700">{gig.location}</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] text-slate-400">
                  {gig.applicantsCount} applicants • Posted {gig.postedAt}
                </span>
                <button
                  onClick={() => onApplyGig(gig)}
                  className="px-4 py-2 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl text-xs transition-all shadow-xs flex items-center gap-1 cursor-pointer"
                >
                  <span>Apply Now</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredGigs.length === 0 && (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3">
          <p className="text-slate-400 font-semibold text-sm">No gigs matching your current filters.</p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSelectedLocation('All Locations');
              setBudgetFilter('All');
              setSearchQuery('');
            }}
            className="px-4 py-2 bg-emerald-50 text-[#059669] font-bold rounded-xl text-xs hover:bg-emerald-100 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};

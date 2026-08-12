import React from 'react';
import { Booking, Gig, GigCategory, SkillCourse, CommunityActivity, NavigationTab, HubUser } from '../types';
import { 
  ArrowRight, 
  UserPlus, 
  Search, 
  Sprout, 
  Pickaxe, 
  Scissors, 
  Flame, 
  Zap, 
  Monitor, 
  Laptop, 
  Award, 
  CheckCircle2, 
  MapPin, 
  Star, 
  Briefcase, 
  ShieldCheck, 
  Sparkles,
  PhoneCall
} from 'lucide-react';

interface BentoGridProps {
  bookings: Booking[];
  gigs: Gig[];
  hubUsers: HubUser[];
  featuredCourse: SkillCourse;
  activities: CommunityActivity[];
  onSelectBooking: (booking: Booking) => void;
  onSelectCategory: (category: GigCategory) => void;
  onOpenPostGig: () => void;
  onOpenJoinHub: () => void;
  onOpenGuide: () => void;
  onOpenSkillOps: () => void;
  onNavigateTab: (tab: NavigationTab) => void;
  onApplyGig: (gig: Gig) => void;
  onContactHustler: (hustlerName: string, skill: string) => void;
}

export const BentoGrid: React.FC<BentoGridProps> = ({
  bookings,
  gigs,
  hubUsers,
  featuredCourse,
  onSelectBooking,
  onSelectCategory,
  onOpenPostGig,
  onOpenJoinHub,
  onOpenGuide,
  onOpenSkillOps,
  onNavigateTab,
  onApplyGig,
  onContactHustler,
}) => {
  // 6 Popular Skills Definition per UI spec
  const popularSkills = [
    {
      title: 'Farming & Agriculture',
      category: 'Agro' as GigCategory,
      count: '142 Hustlers',
      bgClass: 'bg-emerald-50 border-emerald-200/70',
      iconBg: 'bg-emerald-100 text-[#059669]',
      icon: Sprout,
    },
    {
      title: 'Mining & Mineral Crafts',
      category: 'Trade' as GigCategory,
      count: '89 Craftsmen',
      bgClass: 'bg-amber-50 border-amber-200/70',
      iconBg: 'bg-amber-100 text-amber-800',
      icon: Pickaxe,
    },
    {
      title: 'Tailoring & Fashion',
      category: 'Creative' as GigCategory,
      count: '215 Tailors',
      bgClass: 'bg-rose-50 border-rose-200/70',
      iconBg: 'bg-rose-100 text-rose-600',
      icon: Scissors,
    },
    {
      title: 'Pottery & Crafts',
      category: 'Trade' as GigCategory,
      count: '64 Artisans',
      bgClass: 'bg-orange-50 border-orange-200/70',
      iconBg: 'bg-orange-100 text-orange-600',
      icon: Flame,
    },
    {
      title: 'Electrical & Solar',
      category: 'Trade' as GigCategory,
      count: '118 Techs',
      bgClass: 'bg-yellow-50 border-yellow-200/70',
      iconBg: 'bg-yellow-100 text-amber-600',
      icon: Zap,
    },
    {
      title: 'Graphics Design',
      category: 'Tech' as GigCategory,
      count: '96 Designers',
      bgClass: 'bg-sky-50 border-sky-200/70',
      iconBg: 'bg-sky-100 text-sky-600',
      icon: Monitor,
    },
  ];

  // Default featured hustlers list if Supabase users is empty or supplementary
  const defaultFeaturedHustlers = [
    {
      name: 'Usman Garba',
      location: 'Gusau, Zamfara',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      rating: 4.9,
      reviews: 38,
      skill: 'Solar & Inverter Technician',
      description: 'Certified installer with 6+ years experience in 5kVA hybrid solar setups, deep cycle battery diagnostics, and rural electrification.',
      experience: '6+ yrs exp • 38 jobs completed',
    },
    {
      name: 'Amina Bello',
      location: 'Talata Mafara, Zamfara',
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      rating: 5.0,
      reviews: 52,
      skill: 'Master Tailor & Designer',
      description: 'Specialized in bespoke traditional kaftans, modern embroidery, and large uniform production for schools and agricultural cooperatives.',
      experience: '8+ yrs exp • 64 jobs completed',
    },
    {
      name: 'Kabiru Sani',
      location: 'Kaura Namoda, Zamfara',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      rating: 4.8,
      reviews: 29,
      skill: 'Agricultural & Grain Specialist',
      description: 'Expert in grain sorting, mechanized land tilling, sesame seed export preparation, and cooperative storage logistics.',
      experience: '5+ yrs exp • 41 jobs completed',
    },
    {
      name: 'Fatima Aliyu',
      location: 'Gusau, Zamfara',
      avatarUrl: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&auto=format&fit=crop&q=80',
      rating: 4.9,
      reviews: 44,
      skill: 'Graphics & Brand Identity',
      description: 'Crafts high-impact brand logos, flyer banners, product packaging designs, and digital marketing graphics for local businesses.',
      experience: '4+ yrs exp • 50 jobs completed',
    },
  ];

  // Combine Supabase users into display format if available
  const displayHustlers = hubUsers.length > 0
    ? hubUsers.map((usr, idx) => ({
        name: usr.name,
        location: usr.location || 'Zamfara State',
        avatarUrl: `https://images.unsplash.com/photo-${1534528741775 + idx}?w=150&auto=format&fit=crop&q=80`,
        rating: 5.0,
        reviews: 12 + idx * 3,
        skill: usr.skills || 'Local Hustler',
        description: usr.bio || 'Experienced local artisan and service provider in Zamfara.',
        experience: 'Verified Talent • Supabase Active',
      }))
    : defaultFeaturedHustlers;

  return (
    <main className="flex-grow p-4 lg:p-8 max-w-7xl mx-auto w-full space-y-12">
      {/* 1. HERO SECTION */}
      <section className="bg-[#059669] rounded-3xl p-6 sm:p-10 md:p-12 text-white shadow-xl relative overflow-hidden">
        {/* Subtle decorative background circles */}
        <div className="absolute -top-12 -right-12 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-12 w-72 h-72 bg-[#FBBF24]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          {/* Badge: yellow background */}
          <div className="inline-flex items-center gap-2 bg-[#FBBF24] text-slate-900 font-black text-xs px-4 py-1.5 rounded-full uppercase tracking-wider mb-6 shadow-xs">
            <Award className="w-4 h-4 text-slate-900" />
            <span>SUPPORTING UN SDG 8: DECENT WORK & GROWTH</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight text-white tracking-tight">
            Find Skilled Workers in <span className="text-[#FBBF24]">Zamfara State</span>
          </h1>

          {/* Subtext */}
          <p className="text-emerald-50 text-base sm:text-lg mt-4 leading-relaxed font-medium max-w-2xl">
            Directly connect with local artisans, farmers, tailors, and freelancers driving economic prosperity and decent work across Gusau, Kaura Namoda, Talata Mafara, and beyond.
          </p>

          {/* Buttons: Find a Hustler (yellow bg), Join as Hustler (white outline) */}
          <div className="flex flex-wrap items-center gap-4 mt-8">
            <button
              onClick={() => onNavigateTab('browse')}
              className="bg-[#FBBF24] hover:bg-amber-300 text-slate-900 font-extrabold px-6 py-3.5 rounded-xl shadow-md transition-all text-sm flex items-center gap-2 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Find a Hustler</span>
            </button>

            <button
              onClick={onOpenJoinHub}
              className="border-2 border-white/80 hover:border-white text-white font-extrabold px-6 py-3.5 rounded-xl transition-all text-sm flex items-center gap-2 hover:bg-white/10 cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>Join as Hustler</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. POPULAR SKILLS SECTION */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200/80 pb-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Popular Skills & Trades
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Discover verified artisans and skilled workers across top sector categories
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('browse')}
            className="text-sm font-bold text-[#059669] hover:text-[#047857] flex items-center gap-1 cursor-pointer self-start sm:self-auto"
          >
            <span>View All Sectors</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Grid of 6 cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {popularSkills.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className={`p-6 rounded-2xl border ${item.bgClass} flex flex-col justify-between hover:shadow-md transition-all group`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold shadow-2xs ${item.iconBg}`}>
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-slate-500 bg-white/80 backdrop-blur-xs px-2.5 py-1 rounded-full border border-slate-200/60">
                      {item.count}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-[#059669] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Verified local specialists available for hire in Zamfara State.
                  </p>
                </div>

                <div className="pt-5 mt-4 border-t border-slate-200/50 flex items-center justify-between">
                  <button
                    onClick={() => {
                      onSelectCategory(item.category);
                      onNavigateTab('browse');
                    }}
                    className="text-xs font-black text-[#059669] group-hover:text-[#047857] flex items-center gap-1 cursor-pointer"
                  >
                    <span>Browse</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. HOW IT WORKS SECTION */}
      <section className="bg-white rounded-3xl border border-slate-200 p-8 lg:p-10 shadow-xs space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-black uppercase text-[#059669] tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
            SIMPLE 3-STEP PROCESS
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            How Zamfara HustleHub Works
          </h2>
          <p className="text-slate-500 text-sm">
            Empowering youth and artisans with direct economic opportunities in 3 simple steps
          </p>
        </div>

        {/* 3 Cards: 01, 02, 03 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {/* Card 01 */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 relative flex flex-col justify-between hover:border-[#059669]/40 transition-colors">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-black text-[#059669]">01</span>
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#059669] flex items-center justify-center font-bold">
                  <Laptop className="w-5 h-5" />
                </div>
              </div>
              <h3 className="text-base font-extrabold text-slate-900 mb-2">
                Browse or Post a Job
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Explore skilled local hustlers by sector or post your specific task requirements along with your budget.
              </p>
            </div>
          </div>

          {/* Card 02 */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 relative flex flex-col justify-between hover:border-[#FBBF24]/60 transition-colors">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-black text-[#FBBF24]">02</span>
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                  <Award className="w-5 h-5" />
                </div>
              </div>
              <h3 className="text-base font-extrabold text-slate-900 mb-2">
                Connect & Agree Terms
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Directly communicate with verified artisans, agree on job scopes, delivery timelines, and budget expectations.
              </p>
            </div>
          </div>

          {/* Card 03 */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 relative flex flex-col justify-between hover:border-[#059669]/40 transition-colors">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-black text-[#059669]">03</span>
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#059669] flex items-center justify-center font-bold">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
              </div>
              <h3 className="text-base font-extrabold text-slate-900 mb-2">
                Get Work Done & Pay
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Inspect completed work with quality assurance, approve job completion, and build long-term local trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED HUSTLERS SECTION */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200/80 pb-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Featured Local Hustlers
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Top-rated artisans, technicians, and freelancers ready for hire across Zamfara State
            </p>
          </div>

          <button
            onClick={onOpenJoinHub}
            className="text-xs font-bold bg-emerald-50 text-[#059669] hover:bg-emerald-100 px-3.5 py-2 rounded-xl transition-colors border border-emerald-200 flex items-center gap-1.5 self-start sm:self-auto"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Join as Hustler</span>
          </button>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayHustlers.map((hustler, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between hover:shadow-md transition-all group relative overflow-hidden"
            >
              <div>
                {/* Location Tag */}
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                    <MapPin className="w-3 h-3 text-[#059669]" />
                    {hustler.location}
                  </span>
                  <div className="flex items-center gap-1 text-amber-500 text-xs font-extrabold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{hustler.rating}</span>
                  </div>
                </div>

                {/* Avatar & Name */}
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={hustler.avatarUrl}
                    alt={hustler.name}
                    className="w-12 h-12 rounded-xl object-cover border-2 border-[#059669]/20 shadow-2xs"
                  />
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base leading-snug group-hover:text-[#059669] transition-colors">
                      {hustler.name}
                    </h3>
                    <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md inline-block mt-0.5">
                      {hustler.skill}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-3">
                  {hustler.description}
                </p>
              </div>

              <div>
                <div className="text-[11px] font-semibold text-slate-500 pt-3 border-t border-slate-100 mb-3 flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                  <span>{hustler.experience}</span>
                </div>

                {/* Contact Direct Green Button */}
                <button
                  onClick={() => onContactHustler(hustler.name, hustler.skill)}
                  className="w-full bg-[#059669] hover:bg-[#047857] text-white font-extrabold py-2.5 px-4 rounded-xl text-xs transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Contact Direct</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. LIVE SUPABASE GIGS TICKER / PREVIEW SECTION */}
      {gigs.length > 0 && (
        <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <h3 className="font-black text-lg text-white">Live Requests from Supabase Database</h3>
            </div>
            <button
              onClick={() => onNavigateTab('browse')}
              className="text-xs font-bold text-[#FBBF24] hover:underline"
            >
              Browse All ({gigs.length}) →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {gigs.slice(0, 3).map((gig) => (
              <div
                key={gig.id}
                className="bg-slate-800 border border-slate-700/80 rounded-2xl p-4 flex flex-col justify-between hover:border-[#059669] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider bg-emerald-950/80 px-2 py-0.5 rounded-md border border-emerald-800/50">
                      {gig.category}
                    </span>
                    <span className="text-xs font-extrabold text-[#FBBF24]">
                      ₦{gig.budget.toLocaleString()}
                    </span>
                  </div>
                  <h4 className="text-sm font-extrabold text-slate-100 line-clamp-1">{gig.title}</h4>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">{gig.description}</p>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-700/60 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">{gig.location}</span>
                  <button
                    onClick={() => onApplyGig(gig)}
                    className="bg-[#059669] hover:bg-[#047857] text-white px-3 py-1 rounded-lg text-xs font-bold transition-colors"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

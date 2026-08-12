import React, { useState, useEffect } from 'react';
import { NavigationTab, Gig, Booking, SkillCourse, GigCategory, HubUser, SupabaseGigRow, SupabaseBookingRow, SupabaseUserRow } from './types';
import { INITIAL_GIGS, INITIAL_BOOKINGS, INITIAL_COURSES, INITIAL_ACTIVITIES, CURRENT_USER } from './data/mockData';
import { supabase, isSupabaseConfigured } from './supabaseClient';
import { Header } from './components/Header';
import { BentoGrid } from './components/BentoGrid';
import { BrowseGigs } from './components/BrowseGigs';
import { SkillOps } from './components/SkillOps';
import { MyBookings } from './components/MyBookings';
import { PostGigModal } from './components/PostGigModal';
import { QuickGuideModal } from './components/QuickGuideModal';
import { ProfileModal } from './components/ProfileModal';
import { BookingDetailModal } from './components/BookingDetailModal';
import { ApplyGigModal } from './components/ApplyGigModal';
import { JoinHubModal } from './components/JoinHubModal';
import { BookingModal } from './components/BookingModal';
import { Database, RefreshCw, AlertCircle, CheckCircle, Users, Sparkles, Loader2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>('dashboard');
  
  // Data States
  const [gigs, setGigs] = useState<Gig[]>(INITIAL_GIGS);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [hubUsers, setHubUsers] = useState<HubUser[]>([]);
  const [courses] = useState<SkillCourse[]>(INITIAL_COURSES);
  const [activities] = useState(INITIAL_ACTIVITIES);
  const [currentUser] = useState(CURRENT_USER);

  // Supabase Sync States
  const [isLoadingSupabase, setIsLoadingSupabase] = useState<boolean>(false);
  const [supabaseError, setSupabaseError] = useState<string | null>(null);
  const [supabaseSyncTime, setSupabaseSyncTime] = useState<string | null>(null);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Modal States
  const [isPostGigOpen, setIsPostGigOpen] = useState(false);
  const [isJoinHubOpen, setIsJoinHubOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [selectedBookingForModal, setSelectedBookingForModal] = useState<Booking | null>(null);
  const [selectedGigForApply, setSelectedGigForApply] = useState<Gig | null>(null);
  const [selectedGigForBookingModal, setSelectedGigForBookingModal] = useState<Gig | null>(null);

  // Notification Toast State
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 4000);
  };

  // Fetch data from Supabase tables: gigs, bookings, users
  const fetchSupabaseData = async () => {
    setIsLoadingSupabase(true);
    setSupabaseError(null);

    if (!isSupabaseConfigured()) {
      setSupabaseError('Supabase credentials (VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY) are set to default placeholders. Please configure real keys in settings to persist live database records.');
      setIsLoadingSupabase(false);
      return;
    }

    try {
      // 1. Fetch 'gigs' table
      const { data: gigsData, error: gigsErr } = await supabase
        .from('gigs')
        .select('*')
        .order('created_at', { ascending: false });

      if (gigsErr) {
        console.warn('Supabase gigs fetch error:', gigsErr.message);
      } else if (gigsData && gigsData.length > 0) {
        const mappedGigs: Gig[] = gigsData.map((row: SupabaseGigRow & { id: string }) => ({
          id: String(row.id),
          title: row.title || 'Untitled Gig',
          category: (row.category as GigCategory) || 'Tech',
          clientName: row.client_name || 'HustleHub Client',
          location: row.location || 'Gusau',
          budget: Number(row.price) || 10000,
          budgetType: (row.budget_type as 'Fixed' | 'Hourly') || 'Fixed',
          description: row.description || '',
          skillsRequired: Array.isArray(row.skills_required)
            ? row.skills_required
            : typeof row.skills_required === 'string'
            ? (row.skills_required as string).split(',')
            : ['General'],
          postedAt: row.created_at ? new Date(row.created_at).toLocaleDateString() : 'Recently',
          urgent: row.urgent || false,
          status: (row.status as any) || 'Open',
          applicantsCount: 0,
        }));
        setGigs((prev) => {
          // Merge unique fetched gigs
          const existingIds = new Set(mappedGigs.map((g) => g.id));
          return [...mappedGigs, ...prev.filter((g) => !existingIds.has(g.id))];
        });
      }

      // 2. Fetch 'bookings' table
      const { data: bookingsData, error: bookingsErr } = await supabase
        .from('bookings')
        .select('*')
        .order('created_at', { ascending: false });

      if (bookingsErr) {
        console.warn('Supabase bookings fetch error:', bookingsErr.message);
      } else if (bookingsData && bookingsData.length > 0) {
        const mappedBookings: Booking[] = bookingsData.map((row: SupabaseBookingRow & { id: string }) => ({
          id: String(row.id),
          title: row.title || `Booking #${row.id}`,
          category: 'Tech',
          clientName: 'Zamfara Client',
          freelancerName: row.user_name || 'Hustler Talent',
          amount: Number(row.amount) || 25000,
          date: row.created_at ? new Date(row.created_at).toLocaleDateString() : 'Today',
          time: row.user_phone ? `Phone: ${row.user_phone}` : 'Active',
          status: (row.status as any) || 'Pending',
          location: row.location || 'Gusau',
          initialLetter: (row.user_name || 'B').charAt(0).toUpperCase(),
          badgeColorClass: 'bg-indigo-100 text-indigo-700',
        }));
        setBookings((prev) => {
          const existingIds = new Set(mappedBookings.map((b) => b.id));
          return [...mappedBookings, ...prev.filter((b) => !existingIds.has(b.id))];
        });
      }

      // 3. Fetch 'users' table
      const { data: usersData, error: usersErr } = await supabase
        .from('users')
        .select('*')
        .order('created_at', { ascending: false });

      if (usersErr) {
        console.warn('Supabase users fetch error:', usersErr.message);
      } else if (usersData && usersData.length > 0) {
        const mappedUsers: HubUser[] = usersData.map((row: SupabaseUserRow & { id: string }) => ({
          id: String(row.id),
          name: row.name || 'Member',
          skills: row.skills || 'Hustler Skills',
          bio: row.bio || 'Hub Community Member',
          location: row.location || 'Zamfara',
          createdAt: row.created_at ? new Date(row.created_at).toLocaleDateString() : 'Recently',
        }));
        setHubUsers(mappedUsers);
      }

      setSupabaseSyncTime(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('Error fetching Supabase data:', err);
      setSupabaseError(err?.message || 'Failed to communicate with Supabase backend');
    } finally {
      setIsLoadingSupabase(false);
    }
  };

  useEffect(() => {
    fetchSupabaseData();
  }, []);

  const handlePostGig = (newGigData: Omit<Gig, 'id' | 'postedAt' | 'applicantsCount' | 'status'> & { id?: string }) => {
    const newGig: Gig = {
      ...newGigData,
      id: newGigData.id || `gig-${Date.now()}`,
      postedAt: 'Just now',
      applicantsCount: 0,
      status: 'Open',
    };

    setGigs((prev) => [newGig, ...prev]);
    showNotification(`Gig "${newGig.title}" published & saved to Supabase!`);
  };

  const handleUpdateBookingStatus = (id: string, newStatus: Booking['status']) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
    );
    if (selectedBookingForModal && selectedBookingForModal.id === id) {
      setSelectedBookingForModal((prev) => (prev ? { ...prev, status: newStatus } : null));
    }
    showNotification(`Booking #${id} status updated to ${newStatus}`);
  };

  const handleSubmitApplication = (
    gigId: string,
    proposal: { pitch: string; proposedAmount: number; turnaround: string }
  ) => {
    setGigs((prev) =>
      prev.map((g) => (g.id === gigId ? { ...g, applicantsCount: g.applicantsCount + 1 } : g))
    );

    const targetGig = gigs.find((g) => g.id === gigId);
    if (targetGig) {
      // Open Booking Modal with target gig to record user_name and user_phone into Supabase
      setSelectedGigForBookingModal(targetGig);
    }
  };

  const handleUserAddedToHub = (newUser: { name: string; skills: string; bio: string; location?: string }) => {
    const hubUser: HubUser = {
      id: `usr-${Date.now()}`,
      ...newUser,
      createdAt: 'Just now',
    };
    setHubUsers((prev) => [hubUser, ...prev]);
    showNotification(`Welcome ${newUser.name}! Your Hub Profile was created in Supabase.`);
  };

  const handleBookingCreatedInModal = (newBookingData: {
    id: string;
    gig_id: string;
    user_name: string;
    user_phone: string;
    status: string;
    title: string;
    amount: number;
    location: string;
  }) => {
    const newBooking: Booking = {
      id: newBookingData.id,
      title: newBookingData.title,
      category: 'Tech',
      clientName: 'Zamfara Client',
      freelancerName: newBookingData.user_name,
      amount: newBookingData.amount,
      date: 'Today',
      time: `Phone: ${newBookingData.user_phone}`,
      status: 'Pending',
      location: newBookingData.location,
      initialLetter: newBookingData.user_name.charAt(0).toUpperCase(),
      badgeColorClass: 'bg-indigo-100 text-indigo-700',
    };

    setBookings((prev) => [newBooking, ...prev]);
    showNotification(`Booking created for "${newBookingData.title}" and saved in Supabase!`);
  };

  const handleSelectCategoryFromDashboard = (category: GigCategory) => {
    setSelectedCategory(category);
    setActiveTab('browse');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-800">
      {/* Toast Notification Banner */}
      {notification && (
        <div className="fixed top-20 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl text-xs font-bold flex items-center gap-2 border border-slate-700 animate-slide-in">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>{notification}</span>
        </div>
      )}

      {/* Header Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenPostGig={() => setIsPostGigOpen(true)}
        onOpenJoinHub={() => setIsJoinHubOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenGuide={() => setIsGuideOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        currentUser={currentUser}
        gigsCount={gigs.length}
      />

      {/* Supabase Status Strip */}
      <div className="bg-slate-900 text-slate-200 px-4 py-2.5 text-xs flex flex-wrap items-center justify-between gap-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-emerald-400" />
          <span className="font-extrabold text-white">Supabase Connection:</span>
          {isLoadingSupabase ? (
            <span className="text-amber-300 flex items-center gap-1 font-semibold">
              <Loader2 className="w-3.5 h-3.5 animate-spin" /> Querying tables (gigs, bookings, users)...
            </span>
          ) : supabaseError ? (
            <span className="text-amber-400 flex items-center gap-1 font-medium">
              <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
              Placeholder Credentials Active (Local Mode & Real Supabase API Ready)
            </span>
          ) : (
            <span className="text-emerald-400 flex items-center gap-1 font-semibold">
              <CheckCircle className="w-3.5 h-3.5" />
              Connected • Synced {supabaseSyncTime || 'Just now'}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          {hubUsers.length > 0 && (
            <span className="bg-slate-800 text-indigo-300 px-2.5 py-0.5 rounded-full text-[11px] font-bold flex items-center gap-1">
              <Users className="w-3 h-3" /> {hubUsers.length} Hub Members in Supabase
            </span>
          )}
          <button
            onClick={fetchSupabaseData}
            disabled={isLoadingSupabase}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition-colors border border-slate-700"
          >
            <RefreshCw className={`w-3 h-3 ${isLoadingSupabase ? 'animate-spin' : ''}`} />
            <span>Refetch Supabase</span>
          </button>
        </div>
      </div>

      {/* Main Body Content based on activeTab */}
      <div className="flex-1 pb-12">
        {activeTab === 'dashboard' && (
          <BentoGrid
            bookings={bookings}
            gigs={gigs}
            hubUsers={hubUsers}
            featuredCourse={courses[0]}
            activities={activities}
            onSelectBooking={(b) => setSelectedBookingForModal(b)}
            onSelectCategory={handleSelectCategoryFromDashboard}
            onOpenPostGig={() => setIsPostGigOpen(true)}
            onOpenJoinHub={() => setIsJoinHubOpen(true)}
            onOpenGuide={() => setIsGuideOpen(true)}
            onOpenSkillOps={() => setActiveTab('skills')}
            onNavigateTab={setActiveTab}
            onApplyGig={(gig) => setSelectedGigForBookingModal(gig)}
            onContactHustler={(hustlerName, skill) => {
              showNotification(`Direct contact initiated with ${hustlerName} (${skill}). Connect & hire!`);
              if (gigs.length > 0) {
                setSelectedGigForBookingModal(gigs[0]);
              } else {
                setIsPostGigOpen(true);
              }
            }}
          />
        )}

        {activeTab === 'browse' && (
          <BrowseGigs
            gigs={gigs}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            onApplyGig={(gig) => setSelectedGigForBookingModal(gig)}
            onOpenPostGig={() => setIsPostGigOpen(true)}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        )}

        {activeTab === 'skills' && <SkillOps courses={courses} />}

        {activeTab === 'bookings' && (
          <MyBookings
            bookings={bookings}
            onSelectBooking={(b) => setSelectedBookingForModal(b)}
            onOpenPostGig={() => setIsPostGigOpen(true)}
          />
        )}
      </div>

      {/* Modals */}
      <JoinHubModal
        isOpen={isJoinHubOpen}
        onClose={() => setIsJoinHubOpen(false)}
        onUserAdded={handleUserAddedToHub}
      />

      <BookingModal
        gig={selectedGigForBookingModal}
        isOpen={Boolean(selectedGigForBookingModal)}
        onClose={() => setSelectedGigForBookingModal(null)}
        onBookingCreated={handleBookingCreatedInModal}
      />

      <PostGigModal
        isOpen={isPostGigOpen}
        onClose={() => setIsPostGigOpen(false)}
        onPostGig={handlePostGig}
      />

      <QuickGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        onExploreGigs={() => setActiveTab('browse')}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        user={currentUser}
      />

      <BookingDetailModal
        booking={selectedBookingForModal}
        onClose={() => setSelectedBookingForModal(null)}
        onUpdateStatus={handleUpdateBookingStatus}
      />

      <ApplyGigModal
        gig={selectedGigForApply}
        onClose={() => setSelectedGigForApply(null)}
        onSubmitApplication={handleSubmitApplication}
      />
    </div>
  );
}

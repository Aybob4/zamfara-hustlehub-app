export type NavigationTab = 'dashboard' | 'browse' | 'skills' | 'bookings';

export type GigCategory = 'Tech' | 'Trade' | 'Edu' | 'Agro' | 'Creative' | 'Transport' | 'Admin';

export interface Gig {
  id: string;
  title: string;
  category: GigCategory;
  clientName: string;
  clientAvatar?: string;
  location: string; // e.g. 'Gusau', 'Kaura Namoda', 'Talata Mafara', 'Remote'
  budget: number; // in NGN
  budgetType: 'Fixed' | 'Hourly';
  description: string;
  skillsRequired: string[];
  postedAt: string;
  urgent?: boolean;
  status: 'Open' | 'In Progress' | 'Completed';
  applicantsCount: number;
}

export interface Booking {
  id: string;
  title: string;
  category: GigCategory;
  clientName: string;
  freelancerName: string;
  amount: number;
  date: string;
  time: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Cancelled';
  location: string;
  initialLetter: string;
  badgeColorClass: string; // e.g. bg-orange-100 text-orange-600
}

export interface SkillCourse {
  id: string;
  title: string;
  category: GigCategory;
  description: string;
  slotsRemaining: number;
  totalSlots: number;
  location: string; // e.g. Gusau, Online
  duration: string;
  instructor: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  isPopular?: boolean;
}

export interface CommunityActivity {
  id: string;
  userName: string;
  action: string;
  timeAgo: string;
  avatarBg: string;
}

export interface SupabaseGigRow {
  id?: string;
  title: string;
  category: string;
  description: string;
  location: string;
  price: number;
  client_name?: string;
  skills_required?: string[];
  budget_type?: string;
  urgent?: boolean;
  status?: string;
  created_at?: string;
}

export interface SupabaseBookingRow {
  id?: string;
  gig_id?: string;
  user_name: string;
  user_phone: string;
  status: string;
  title?: string;
  amount?: number;
  location?: string;
  created_at?: string;
}

export interface SupabaseUserRow {
  id?: string;
  name: string;
  skills: string; // or string[]
  bio: string;
  location?: string;
  created_at?: string;
}

export interface UserProfile {
  name: string;
  title: string;
  location: string;
  skills: string[];
  earningsTotal: number;
  completedJobsCount: number;
  rating: number;
  isVerified: boolean;
}

export interface HubUser {
  id: string;
  name: string;
  skills: string;
  bio: string;
  location?: string;
  createdAt?: string;
}

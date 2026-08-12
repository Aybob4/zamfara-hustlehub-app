import React, { useState } from 'react';
import { supabase, isSupabaseConfigured } from '../supabaseClient';
import { X, UserPlus, Sparkles, AlertCircle, Loader2 } from 'lucide-react';

interface JoinHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUserAdded: (newUser: { name: string; skills: string; bio: string; location?: string }) => void;
}

export const JoinHubModal: React.FC<JoinHubModalProps> = ({
  isOpen,
  onClose,
  onUserAdded,
}) => {
  const [name, setName] = useState('');
  const [skills, setSkills] = useState('');
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('Gusau, Zamfara');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !skills.trim() || !bio.trim()) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      if (isSupabaseConfigured()) {
        const { data, error: sbError } = await supabase
          .from('users')
          .insert([
            {
              name: name.trim(),
              skills: skills.trim(),
              bio: bio.trim(),
              location: location.trim(),
            },
          ])
          .select();

        if (sbError) {
          throw new Error(sbError.message);
        }
      }

      onUserAdded({
        name: name.trim(),
        skills: skills.trim(),
        bio: bio.trim(),
        location: location.trim(),
      });

      setName('');
      setSkills('');
      setBio('');
      onClose();
    } catch (err: any) {
      console.error('Error inserting into Supabase users table:', err);
      setError(err?.message || 'Failed to save to Supabase users table. Proceeding locally.');
      // Local fallback so user is never blocked
      onUserAdded({
        name: name.trim(),
        skills: skills.trim(),
        bio: bio.trim(),
        location: location.trim(),
      });
      setTimeout(() => onClose(), 1000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-[#059669] text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FBBF24] text-slate-900 flex items-center justify-center font-bold text-lg shadow-2xs">
              <UserPlus className="w-5 h-5 text-slate-900" />
            </div>
            <div>
              <h2 className="font-extrabold text-lg leading-tight text-white">Join as a Hustler</h2>
              <p className="text-xs text-emerald-100">Register as a local talent in Zamfara State</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Amina Bello, Usman Garba"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:outline-hidden focus:border-[#059669] focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Primary Skills *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Farming, Mineral Craft, Tailoring, Pottery, Solar Tech"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:outline-hidden focus:border-[#059669] focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Location in Zamfara State
            </label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:outline-hidden focus:border-[#059669] focus:bg-white cursor-pointer"
            >
              <option value="Gusau, Zamfara">Gusau, Zamfara</option>
              <option value="Kaura Namoda, Zamfara">Kaura Namoda, Zamfara</option>
              <option value="Talata Mafara, Zamfara">Talata Mafara, Zamfara</option>
              <option value="Bungudu, Zamfara">Bungudu, Zamfara</option>
              <option value="Anka, Zamfara">Anka, Zamfara</option>
              <option value="Remote">Remote / Online</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Short Bio / Experience *
            </label>
            <textarea
              required
              rows={3}
              placeholder="Describe your artisan trade, years of experience, and location in Zamfara State..."
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:outline-hidden focus:border-[#059669] focus:bg-white resize-none"
            />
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
                  <span>Saving to Supabase...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-[#FBBF24]" />
                  <span>Register Profile</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

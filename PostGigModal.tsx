import React, { useState } from 'react';
import { Gig, GigCategory } from '../types';
import { supabase, isSupabaseConfigured } from '../supabaseClient';
import { X, Plus, Sparkles, MapPin, DollarSign, Tag, FileText, AlertCircle, Loader2 } from 'lucide-react';

interface PostGigModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPostGig: (gig: Omit<Gig, 'id' | 'postedAt' | 'applicantsCount' | 'status'> & { id?: string }) => void;
}

export const PostGigModal: React.FC<PostGigModalProps> = ({
  isOpen,
  onClose,
  onPostGig,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GigCategory>('Tech');
  const [clientName, setClientName] = useState('Alhaji / Business Client');
  const [location, setLocation] = useState('Gusau');
  const [budget, setBudget] = useState(50000);
  const [budgetType, setBudgetType] = useState<'Fixed' | 'Hourly'>('Fixed');
  const [description, setDescription] = useState('');
  const [skillsInput, setSkillsInput] = useState('React, Tailwind, Data Entry');
  const [urgent, setUrgent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError('Please provide title and description.');
      return;
    }

    setLoading(true);
    setError(null);

    const skillsArray = skillsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const numericPrice = Number(budget) || 10000;

    let createdId: string | undefined = undefined;

    try {
      if (isSupabaseConfigured()) {
        const { data, error: sbError } = await supabase
          .from('gigs')
          .insert([
            {
              title: title.trim(),
              category,
              description: description.trim(),
              location,
              price: numericPrice, // requested schema field: price
              client_name: clientName,
              skills_required: skillsArray,
              budget_type: budgetType,
              urgent,
              status: 'Open',
            },
          ])
          .select();

        if (sbError) {
          throw new Error(sbError.message);
        }

        if (data && data.length > 0 && data[0].id) {
          createdId = String(data[0].id);
        }
      }

      onPostGig({
        id: createdId,
        title: title.trim(),
        category,
        clientName,
        location,
        budget: numericPrice,
        budgetType,
        description: description.trim(),
        skillsRequired: skillsArray.length > 0 ? skillsArray : ['General Skills'],
        urgent,
      });

      // Reset
      setTitle('');
      setDescription('');
      onClose();
    } catch (err: any) {
      console.error('Error inserting into Supabase gigs table:', err);
      setError(err?.message || 'Failed to publish to Supabase gigs table. Created locally instead.');
      onPostGig({
        title: title.trim(),
        category,
        clientName,
        location,
        budget: numericPrice,
        budgetType,
        description: description.trim(),
        skillsRequired: skillsArray.length > 0 ? skillsArray : ['General Skills'],
        urgent,
      });
      setTimeout(() => onClose(), 1000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-[#059669] text-white">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#FBBF24] text-slate-900 flex items-center justify-center font-black shadow-2xs">
              <Plus className="w-5 h-5 text-slate-900" />
            </div>
            <div>
              <h2 className="font-extrabold text-white text-lg">Post a Job / Request</h2>
              <p className="text-xs text-emerald-100">Reach skilled artisans and talent in Zamfara State</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body / Form */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Gig Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Solar System Installation, Grain Haulage, Customized Tailoring..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:outline-hidden focus:border-[#059669] focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as GigCategory)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:outline-hidden focus:border-[#059669] focus:bg-white cursor-pointer"
              >
                <option value="Agro">Farming & Agriculture</option>
                <option value="Trade">Mining & Crafts</option>
                <option value="Creative">Tailoring & Fashion</option>
                <option value="Tech">Tech & Digital</option>
                <option value="Edu">Education & Tutoring</option>
                <option value="Transport">Transport & Delivery</option>
                <option value="Admin">Administrative</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Location
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:outline-hidden focus:border-[#059669] focus:bg-white cursor-pointer"
              >
                <option value="Gusau">Gusau</option>
                <option value="Kaura Namoda">Kaura Namoda</option>
                <option value="Talata Mafara">Talata Mafara</option>
                <option value="Bungudu">Bungudu</option>
                <option value="Anka">Anka</option>
                <option value="Maru">Maru</option>
                <option value="Remote">Remote / Online</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Budget Amount (₦ NGN)
              </label>
              <input
                type="number"
                min="1000"
                step="1000"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:outline-hidden focus:border-[#059669] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Pricing Structure
              </label>
              <div className="grid grid-cols-2 gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => setBudgetType('Fixed')}
                  className={`py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    budgetType === 'Fixed'
                      ? 'bg-[#059669] text-white border-[#059669]'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Fixed Total
                </button>
                <button
                  type="button"
                  onClick={() => setBudgetType('Hourly')}
                  className={`py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    budgetType === 'Hourly'
                      ? 'bg-[#059669] text-white border-[#059669]'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Hourly Rate
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Client / Business Name
            </label>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:outline-hidden focus:border-[#059669] focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Required Skills (comma separated)
            </label>
            <input
              type="text"
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:outline-hidden focus:border-[#059669] focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Detailed Description *
            </label>
            <textarea
              required
              rows={3}
              placeholder="Describe what needs to be delivered, expected timeframe, and deliverables..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm focus:outline-hidden focus:border-[#059669] focus:bg-white resize-none"
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="urgent"
              checked={urgent}
              onChange={(e) => setUrgent(e.target.checked)}
              className="w-4 h-4 rounded-sm border-slate-300 text-[#059669] focus:ring-[#059669]"
            />
            <label htmlFor="urgent" className="text-xs font-semibold text-slate-700 cursor-pointer">
              Mark as <span className="text-amber-800 font-bold bg-[#FBBF24]/30 px-2 py-0.5 rounded-md">Urgent Priority</span>
            </label>
          </div>

          <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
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
              className="px-6 py-2.5 rounded-xl text-xs font-bold bg-[#059669] hover:bg-[#047857] text-white shadow-xs transition-all flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Publishing to Supabase...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-[#FBBF24]" />
                  <span>Publish Request</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

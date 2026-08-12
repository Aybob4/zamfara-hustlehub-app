import React, { useState } from 'react';
import { SkillCourse } from '../types';
import { BookOpen, Users, MapPin, Award, CheckCircle2, Sparkles, Clock, Calendar, ShieldCheck, HeartHandshake } from 'lucide-react';

interface SkillOpsProps {
  courses: SkillCourse[];
}

export const SkillOps: React.FC<SkillOpsProps> = ({ courses }) => {
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>([]);

  const handleEnroll = (courseId: string) => {
    if (enrolledCourses.includes(courseId)) return;
    setEnrolledCourses((prev) => [...prev, courseId]);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 lg:p-8 w-full space-y-8">
      {/* Banner: Green #059669 */}
      <div className="bg-[#059669] rounded-3xl p-6 lg:p-10 text-white shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
        <div className="space-y-3 max-w-2xl relative z-10">
          <span className="bg-[#FBBF24] text-slate-900 text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow-2xs">
            <ShieldCheck className="w-4 h-4" />
            UN SDG 8: DECENT WORK & ECONOMIC GROWTH
          </span>
          <h2 className="text-2xl sm:text-4xl font-black leading-tight text-white">
            Empowering Sustainable Livelihoods in Zamfara
          </h2>
          <p className="text-emerald-50 text-sm sm:text-base leading-relaxed">
            Zamfara HustleHub directly advances SDG Target 8.5 (full and productive employment for all) and 8.3 (supporting entrepreneurship and local job creation) by connecting youth and skilled artisans to fair economic opportunities.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl text-center flex-shrink-0 relative z-10 w-full md:w-auto">
          <span className="text-4xl font-black text-[#FBBF24]">100%</span>
          <span className="text-xs uppercase font-bold text-emerald-100 block mt-1">Verified Local Artisans</span>
        </div>

        <div className="absolute top-[-30px] right-[-30px] w-72 h-72 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* SDG 8 Target Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#059669] flex items-center justify-center font-bold">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-base">Decent Livelihoods</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Eliminating middleman exploitation by ensuring artisans and farmers retain maximum value for their labor.
          </p>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-base">Skill Development</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Continuous vocational certification in solar installation, modern agriculture, tailoring, and tech.
          </p>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#059669] flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-base">Inclusive Economic Growth</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Connecting rural talents in Kaura Namoda, Talata Mafara, and Gusau directly with statewide market demand.
          </p>
        </div>
      </div>

      {/* Vocational Training Courses */}
      <div className="space-y-4">
        <h3 className="text-xl font-black text-slate-900">
          State Vocational & Skill Development Programs
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {courses.map((course) => {
            const isEnrolled = enrolledCourses.includes(course.id);
            const percentRemaining = Math.round((course.slotsRemaining / course.totalSlots) * 100);

            return (
              <div
                key={course.id}
                className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between space-y-4 hover:border-[#059669]/40 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="bg-emerald-100 text-[#059669] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                      {course.category} • {course.level}
                    </span>
                    {course.isPopular && (
                      <span className="bg-[#FBBF24]/20 text-amber-900 border border-[#FBBF24] text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-amber-600" /> High Demand
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-800 leading-snug">
                    {course.title}
                  </h3>

                  <p className="text-slate-500 text-xs leading-relaxed">
                    {course.description}
                  </p>

                  <div className="space-y-1.5 pt-1 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#059669]" />
                      <span><strong>Location:</strong> {course.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#059669]" />
                      <span><strong>Duration:</strong> {course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="w-3.5 h-3.5 text-[#059669]" />
                      <span><strong>Instructor:</strong> {course.instructor}</span>
                    </div>
                  </div>
                </div>

                {/* Slots Bar */}
                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <div>
                    <div className="flex justify-between text-[11px] font-bold text-slate-500 mb-1">
                      <span>Slots Reservation</span>
                      <span>{course.slotsRemaining} of {course.totalSlots} left</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-[#059669] h-full rounded-full transition-all duration-500"
                        style={{ width: `${percentRemaining}%` }}
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => handleEnroll(course.id)}
                    disabled={isEnrolled}
                    className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer ${
                      isEnrolled
                        ? 'bg-emerald-100 text-[#059669] border border-emerald-200 cursor-default'
                        : 'bg-[#059669] hover:bg-[#047857] text-white'
                    }`}
                  >
                    {isEnrolled ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                        <span>Enrolled & Slot Reserved</span>
                      </>
                    ) : (
                      <span>Register Slot Now</span>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

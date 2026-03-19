import React from "react";

/**
 * Profile Page
 * Manage user profile and personal details
 */

export default function ProfilePage() {
  return (
    <div className="p-8 w-full">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Profile Header Card */}
        <section className="glass-card rounded-[2rem] p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center gap-8">
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-primary/20 to-purple-500/20"></div>

          <div className="relative z-10 size-32 md:size-40 rounded-full border-4 border-white dark:border-slate-800 shadow-xl overflow-hidden group">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpZujqzzPZJyEJspaGRuci7zq54Kgnq_Q699-T0h8x2SzJXlIO5FPvsuwhsJ-SFy7430TfDt1DTIaba2R3s7BrmPljQpLzoNcuD52zt6WnjMSZoeSQmiPTQ-2xCEtLRcrXfEX8TE0D0ROREnji7slwnRkMjvawlG5CNabCLPxDT5FgFLRzBGMebvov4qzHIhrkff0Rwj7N-lWmjfbU8JVQwBR6YlJHYeAKJyjZofQwmgzPmyjGv7zhG-eIP9x9OSc9fa7J9TBBNbo"
              alt="Profile"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer backdrop-blur-sm">
              <span className="material-symbols-outlined text-white text-3xl">
                photo_camera
              </span>
            </div>
          </div>

          <div className="relative z-10 flex-1 text-center md:text-left mt-8 md:mt-0">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                  Alex Thompson
                </h2>
                <p className="text-slate-500 text-lg mt-1">
                  Lead Research Analyst
                </p>
              </div>
              <button className="liquid-button px-6 py-2.5 rounded-full text-white font-bold shadow-md self-center md:self-start flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">edit</span>
                Edit Profile
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 justify-center md:justify-start">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">
                  Company
                </p>
                <p className="font-semibold text-slate-900 dark:text-white">
                  Global News Corp
                </p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">
                  Location
                </p>
                <p className="font-semibold text-slate-900 dark:text-white">
                  San Francisco, CA
                </p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">
                  Member Since
                </p>
                <p className="font-semibold text-slate-900 dark:text-white">
                  Oct 2024
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Details & Security */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="glass-card rounded-[2rem] p-8">
            <div className="flex items-center gap-3 mb-8">
              <span className="material-symbols-outlined text-primary">
                contact_mail
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Contact Info
              </h3>
            </div>

            <div className="space-y-6">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5 block">
                  Email Address
                </label>
                <div className="w-full bg-white/50 dark:bg-black/20 border border-slate-200 dark:border-white/10 p-3 rounded-xl text-slate-900 dark:text-white flex justify-between items-center group">
                  <span>alex.t@globalnews.com</span>
                  <span className="material-symbols-outlined text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:text-primary">
                    content_copy
                  </span>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5 block">
                  Phone Number
                </label>
                <div className="w-full bg-white/50 dark:bg-black/20 border border-slate-200 dark:border-white/10 p-3 rounded-xl text-slate-900 dark:text-white">
                  +1 (555) 123-4567
                </div>
              </div>
            </div>
          </section>

          <section className="glass-card rounded-[2rem] p-8">
            <div className="flex items-center gap-3 mb-8">
              <span className="material-symbols-outlined text-primary">
                security
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Security
              </h3>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-white/10 hover:border-primary/50 transition-colors group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="size-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-500 group-hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">password</span>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white text-sm">
                      Change Password
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Last changed 3 months ago
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-slate-300">
                  chevron_right
                </span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-white/10 hover:border-primary/50 transition-colors group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="size-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-500 group-hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">two_pager</span>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white text-sm">
                      Two-Factor Auth
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5 text-green-500 font-medium">
                      Currently enabled
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-slate-300">
                  chevron_right
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

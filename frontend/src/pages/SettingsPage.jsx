import React from "react";
import IncognitoIcon from "../components/icons/IncognitoIcon";

/**
 * Settings Page
 * Manage application preferences and account settings
 */

export default function SettingsPage() {
  return (
    <div className="p-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <section className="glass-panel rounded-[2rem] p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-primary text-2xl">
                analytics
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Detection Preferences
              </h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/40 dark:bg-slate-800/40 border border-slate-200 dark:border-white/5">
                <div className="flex gap-4">
                  <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">
                      format_paint
                    </span>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">
                      Sentence Highlighting
                    </p>
                    <p className="text-sm text-slate-500 mt-0.5">
                      Mark segments with high AI probability
                    </p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    defaultChecked
                  />
                  <div className="w-11 h-6 bg-slate-300 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-white/40 dark:bg-slate-800/40 border border-slate-200 dark:border-white/5">
                <div className="flex gap-4">
                  <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">
                      data_thresholding
                    </span>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">
                      Perplexity Scoring
                    </p>
                    <p className="text-sm text-slate-500 mt-0.5">
                      Detailed linguistic complexity analysis
                    </p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-300 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </section>

          <section className="glass-panel rounded-[2rem] p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-primary text-2xl">
                key
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                API Access
              </h3>
            </div>
            <div className="bg-slate-100 dark:bg-slate-900/60 rounded-xl p-5 border border-slate-200 dark:border-white/5">
              <p className="text-xs font-bold text-slate-500 mb-3 uppercase tracking-wider">
                Secret API Key
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 bg-white dark:bg-black/40 rounded-xl px-4 py-3.5 font-mono text-sm border border-slate-200 dark:border-white/5 flex items-center justify-between">
                  <span className="text-slate-800 dark:text-slate-200">
                    sk_live_••••••••••••••••••••4f2a
                  </span>
                  <button className="text-primary hover:text-primary/80 transition-colors">
                    <span className="material-symbols-outlined text-base">
                      visibility
                    </span>
                  </button>
                </div>
                <button className="bg-primary hover:bg-primary/90 text-white px-6 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-md active:scale-95">
                  <span className="material-symbols-outlined text-base">
                    content_copy
                  </span>
                  Copy
                </button>
              </div>
              <p className="text-xs text-slate-500 mt-4 leading-relaxed">
                Do not share this key with anyone or expose it in client-side
                code. It provides full programmatic access to your ALITHEA
                allocation.
              </p>
            </div>
          </section>

          <section className="glass-panel rounded-[2rem] p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-primary text-2xl">
                shield
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Privacy &amp; Data
              </h3>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/40 dark:bg-slate-800/40 border border-slate-200 dark:border-white/5">
              <div className="flex gap-4">
                <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <IncognitoIcon className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">
                    Anonymous Mode
                  </p>
                  <p className="text-sm text-slate-500 mt-0.5">
                    Do not store submitted text for model training
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  defaultChecked
                />
                <div className="w-11 h-6 bg-slate-300 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="glass-panel rounded-[2rem] p-8 bg-primary/5 dark:bg-primary/10 border-primary/20">
            <div className="flex flex-col items-center text-center">
              <div className="relative group cursor-pointer mb-4">
                <img
                  className="size-24 rounded-full border-4 border-primary/30 object-cover shadow-lg"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpZujqzzPZJyEJspaGRuci7zq54Kgnq_Q699-T0h8x2SzJXlIO5FPvsuwhsJ-SFy7430TfDt1DTIaba2R3s7BrmPljQpLzoNcuD52zt6WnjMSZoeSQmiPTQ-2xCEtLRcrXfEX8TE0D0ROREnji7slwnRkMjvawlG5CNabCLPxDT5FgFLRzBGMebvov4qzHIhrkff0Rwj7N-lWmjfbU8JVQwBR6YlJHYeAKJyjZofQwmgzPmyjGv7zhG-eIP9x9OSc9fa7J9TBBNbo"
                  alt="avatar"
                />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Alex Thompson
              </h3>
              <p className="text-slate-500 text-sm mb-6">
                alex.t@globalnews.com
              </p>

              <div className="w-full space-y-4">
                <div className="text-left bg-white/50 dark:bg-black/20 p-4 rounded-xl border border-primary/10">
                  <label className="text-xs uppercase font-bold text-slate-500 mb-2 block">
                    Account Tier
                  </label>
                  <div className="flex items-center justify-between">
                    <span className="text-primary font-bold text-lg">
                      Enterprise Pro
                    </span>
                    <span className="material-symbols-outlined text-primary">
                      verified
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="glass-panel rounded-[2rem] p-8 border border-red-200 dark:border-red-900/50 bg-red-50/50 dark:bg-red-900/10">
            <h4 className="font-bold text-red-600 dark:text-red-500 mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">warning</span>
              Danger Zone
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              Deleting your account is permanent. All detection history,
              preferences, and api keys will be irrevocably purged from our
              systems.
            </p>
            <button className="w-full py-3.5 rounded-xl border-2 border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all font-bold text-sm active:scale-95">
              Delete Account
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}

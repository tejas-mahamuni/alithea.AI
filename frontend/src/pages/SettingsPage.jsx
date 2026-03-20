import React, { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import IncognitoIcon from "../components/icons/IncognitoIcon";
import { LiquidButton } from "../components/buttons/LiquidButton";

/**
 * Settings Page
 * Manage application preferences and account settings
 */

export default function SettingsPage() {
  const { isDarkMode } = useTheme();
  const { user } = useAuth();
  
  const [prefs, setPrefs] = useState({
    highlighting: true,
    perplexity: false,
    anonymous: true
  });

  const togglePref = (key) => {
    setPrefs(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const avatar = user?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email || 'Guest'}`;
  const displayName = user?.displayName || (user ? "Active User" : "Guest Explorer");
  const email = user?.email || "Not signed in";

  return (
    <div className="p-8 w-full">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-500 hover:transform">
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
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-xl bg-white/40 dark:bg-neutral-800/40 border border-slate-200 dark:border-white/5 gap-4">
                <div className="flex gap-4">
                  <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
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
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={prefs.highlighting}
                    onChange={() => togglePref('highlighting')}
                  />
                  <div className="w-11 h-6 bg-slate-300 dark:bg-neutral-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-xl bg-white/40 dark:bg-neutral-800/40 border border-slate-200 dark:border-white/5 gap-4">
                <div className="flex gap-4">
                  <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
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
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input 
                    type="checkbox" 
                    className="sr-only peer"
                    checked={prefs.perplexity}
                    onChange={() => togglePref('perplexity')}
                  />
                  <div className="w-11 h-6 bg-slate-300 dark:bg-neutral-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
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
            <div className="bg-slate-100 dark:bg-neutral-900/60 rounded-xl p-5 border border-slate-200 dark:border-white/5">
              <p className="text-xs font-bold text-slate-500 mb-3 uppercase tracking-wider">
                Secret API Key
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 bg-white dark:bg-black/40 rounded-xl px-4 py-3.5 font-mono text-sm border border-slate-200 dark:border-white/5 flex items-center justify-between">
                  <span className="text-slate-800 dark:text-slate-200 overflow-hidden text-ellipsis whitespace-nowrap">
                    {user ? "sk_live_••••••••••••••••••••4f2a" : "sk_test_••••••••••••••••••••guest"}
                  </span>
                  <button className="text-primary hover:text-primary/80 transition-colors ml-2 shrink-0">
                    <span className="material-symbols-outlined text-base">
                      visibility
                    </span>
                  </button>
                </div>
                <LiquidButton
                  className={`bg-primary px-5 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-md shrink-0 ${
                    isDarkMode ? "text-white" : "text-slate-900"
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">
                    content_copy
                  </span>
                  Copy
                </LiquidButton>
              </div>
              <p className="text-xs text-slate-500 mt-4 leading-relaxed">
                {user ? (
                  "Do not share this key with anyone or expose it in client-side code. It provides full programmatic access to your ALITHEA allocation."
                ) : (
                  "Sign in or create an account to generate a live production API key."
                )}
              </p>
            </div>
          </section>

          <section className="glass-panel rounded-[2rem] p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-primary text-2xl">
                shield
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Privacy & Data
              </h3>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-xl bg-white/40 dark:bg-neutral-800/40 border border-slate-200 dark:border-white/5 gap-4">
              <div className="flex gap-4">
                <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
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
              <label className="relative inline-flex items-center cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={prefs.anonymous}
                  onChange={() => togglePref('anonymous')}
                />
                <div className="w-11 h-6 bg-slate-300 dark:bg-neutral-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="glass-panel rounded-[2rem] p-8 bg-primary/5 dark:bg-primary/10 border-primary/20">
            <div className="flex flex-col items-center text-center">
              <div className="relative group cursor-pointer mb-4">
                <img
                  className="size-24 rounded-full border-4 border-primary/30 object-cover shadow-lg bg-white dark:bg-neutral-800"
                  src={avatar}
                  alt={displayName}
                />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {displayName}
              </h3>
              <p className="text-slate-500 text-sm mb-6">
                {email}
              </p>

              <div className="w-full space-y-4">
                <div className="text-left bg-white/50 dark:bg-black/20 p-4 rounded-xl border border-primary/10">
                  <label className="text-xs uppercase font-bold text-slate-500 mb-2 block">
                    Account Tier
                  </label>
                  <div className="flex items-center justify-between">
                    <span className="text-primary font-bold text-lg">
                      {user ? "Pro Member" : "Free Explorer"}
                    </span>
                    <span className={`material-symbols-outlined ${user ? 'text-primary' : 'text-slate-400'}`}>
                      {user ? "verified" : "person"}
                    </span>
                  </div>
                </div>
                
                {!user && (
                  <p className="text-xs text-slate-500 mt-2">
                    Log in to unlock custom preferences, higher API limits, and saved detection history.
                  </p>
                )}
              </div>
            </div>
          </section>

          {user && (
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
              <LiquidButton className="w-full py-3 rounded-xl text-red-600 dark:text-red-400 font-bold text-xs bg-red-50 hover:bg-red-100 dark:bg-red-950/30 dark:hover:bg-red-900/50 border border-red-200 dark:border-red-900/50 transition-colors">
                Delete Account
              </LiquidButton>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

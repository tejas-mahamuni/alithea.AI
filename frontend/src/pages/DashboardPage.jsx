import React from "react";
import { useNavigate } from "react-router-dom";

/**
 * Dashboard Page
 * Main dashboard showing analytics and quick actions
 * Note: Layout (Sidebar + Topbar) is handled by DashboardLayout wrapper
 */

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="p-8">
      <div className="grid grid-cols-12 gap-6">
        {/* Quick Actions Row */}
        <div className="col-span-12 lg:col-span-8 glass-card p-8 flex flex-col md:flex-row gap-6 items-center justify-between">
          <div className="max-w-md">
            <h3 className="text-xl font-bold mb-1.5 text-slate-900 dark:text-white">
              New Content Analysis
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Instantly detect AI generated patterns in text or images using our
              neural engine.
            </p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => navigate("/detect/text")}
              className="liquid-button text-white px-7 py-3.5 rounded-full font-bold flex items-center gap-2 shadow-lg glass-highlight"
            >
              <span className="material-symbols-outlined text-lg">
                text_snippet
              </span>
              Detect Text
            </button>
            <button
              onClick={() => navigate("/detect/image")}
              className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-7 py-3.5 rounded-full font-bold flex items-center gap-2 hover:bg-slate-800 dark:hover:bg-slate-100 hover:scale-[1.05] transition-all active:scale-95 shadow-lg glass-highlight"
            >
              <span className="material-symbols-outlined text-lg">
                add_a_photo
              </span>
              Detect Image
            </button>
          </div>
        </div>

        {/* AI Detection Summary */}
        <div className="col-span-12 lg:col-span-4 glass-card p-8 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Daily Stats
            </h3>
            <span className="bg-green-100/60 dark:bg-green-900/40 backdrop-blur-sm text-green-700 dark:text-green-400 text-[10px] font-bold px-2.5 py-1 rounded-full border border-green-200/50 dark:border-green-800/50">
              +12% vs Yesterday
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-semibold text-slate-400 mb-1">
                Total Analyses
              </p>
              <p className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                1,284
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 mb-1">
                Avg Confidence
              </p>
              <p className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                98.2%
              </p>
            </div>
          </div>
          <div className="mt-6 flex gap-1.5">
            <div className="h-1.5 flex-1 bg-primary rounded-full"></div>
            <div className="h-1.5 flex-1 bg-primary rounded-full"></div>
            <div className="h-1.5 flex-1 bg-primary rounded-full"></div>
            <div className="h-1.5 flex-1 bg-slate-200/50 dark:bg-slate-700/50 rounded-full"></div>
          </div>
        </div>

        {/* Statistics Chart */}
        <div className="col-span-12 lg:col-span-5 glass-card p-8 flex flex-col items-center xl:items-start justify-center">
          <h3 className="text-xl font-bold mb-8 w-full text-slate-900 dark:text-white">
            Classification Breakdown
          </h3>
          <div className="flex flex-col xl:flex-row items-center w-full justify-around gap-8">
            <div className="relative w-52 h-52 rounded-full border-[20px] border-slate-100/30 dark:border-slate-800/50 flex items-center justify-center">
              <div className="absolute inset-[-20px] rounded-full border-[20px] border-transparent border-t-primary border-r-primary/60 rotate-[45deg]"></div>
              <div className="text-center">
                <p className="text-4xl font-black text-slate-900 dark:text-white">
                  64%
                </p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">
                  AI Content
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <div className="w-3.5 h-3.5 rounded-full bg-primary shadow-sm shadow-primary/40"></div>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  AI Generated
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3.5 h-3.5 rounded-full bg-primary/40 shadow-sm"></div>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Human Content
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3.5 h-3.5 rounded-full bg-slate-200 dark:bg-slate-700 shadow-sm"></div>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Mixed Source
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="col-span-12 lg:col-span-7 glass-card p-8">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Recent Activity
            </h3>
            <button
              // onClick={() => navigate('/history')}
              className="text-primary text-xs font-bold hover:underline bg-primary/5 px-3 py-1.5 rounded-full transition-all hover:bg-primary/10"
            >
              View all history
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/40 dark:hover:bg-slate-800/40 transition-all border border-transparent hover:border-white/40 dark:hover:border-slate-700/50 group cursor-pointer glass-highlight">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-blue-50/50 dark:bg-blue-900/20 text-blue-500 flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined">description</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-primary transition-colors">
                    Marketing_Draft_v2.docx
                  </p>
                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mt-0.5">
                    Today at 14:20 • Text analysis
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-5">
                <span className="px-3.5 py-1.5 bg-red-50/60 dark:bg-red-900/30 backdrop-blur-sm text-red-600 dark:text-red-400 rounded-full text-[10px] font-bold border border-red-100/50 dark:border-red-800/30">
                  AI 94%
                </span>
                <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 group-hover:text-primary transition-colors">
                  chevron_right
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/40 dark:hover:bg-slate-800/40 transition-all border border-transparent hover:border-white/40 dark:hover:border-slate-700/50 group cursor-pointer glass-highlight">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-purple-50/50 dark:bg-purple-900/20 text-purple-500 flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined">image</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-primary transition-colors">
                    Product_Hero_Shot.png
                  </p>
                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mt-0.5">
                    Today at 12:45 • Image analysis
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-5">
                <span className="px-3.5 py-1.5 bg-green-50/60 dark:bg-green-900/30 backdrop-blur-sm text-green-600 dark:text-green-400 rounded-full text-[10px] font-bold border border-green-100/50 dark:border-green-800/30">
                  Human 99%
                </span>
                <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 group-hover:text-primary transition-colors">
                  chevron_right
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/40 dark:hover:bg-slate-800/40 transition-all border border-transparent hover:border-white/40 dark:hover:border-slate-700/50 group cursor-pointer glass-highlight">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-blue-50/50 dark:bg-blue-900/20 text-blue-500 flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined">description</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-primary transition-colors">
                    Blog_Post_Outline.txt
                  </p>
                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mt-0.5">
                    Yesterday at 18:12 • Text analysis
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-5">
                <span className="px-3.5 py-1.5 bg-amber-50/60 dark:bg-amber-900/30 backdrop-blur-sm text-amber-600 dark:text-amber-400 rounded-full text-[10px] font-bold border border-amber-100/50 dark:border-amber-800/30">
                  Mixed 45%
                </span>
                <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 group-hover:text-primary transition-colors">
                  chevron_right
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

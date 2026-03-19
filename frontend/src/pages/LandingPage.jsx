import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function LandingPage() {
  const navigate = useNavigate();
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-x-hidden relative">
      
      {/* Background Blobs */}
      <div className="blob bg-blue-300 dark:bg-blue-900/30 absolute top-[-200px] right-[-100px] rounded-full w-[600px] h-[600px] blur-[100px] z-0 opacity-30"></div>
      <div className="blob bg-indigo-200 dark:bg-indigo-900/20 absolute bottom-[20%] left-[-200px] rounded-full w-[600px] h-[600px] blur-[100px] z-0 opacity-30"></div>

      {/* Floating Navbar */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-[1100px]">
        <div className="liquid-glass dark:liquid-glass-dark rounded-full px-6 py-3 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2">
            <img
              src={isDarkMode ? '/favicon_dark.png' : '/favicon_light.png'}
              alt="alithea.AI"
              className="h-8 w-8"
            />
            <span className="font-bold text-slate-900 dark:text-white tracking-tight text-xl">alithea.AI</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <button className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">Home</button>
            <button className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">Text</button>
            <button className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">Image</button>
            <button className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">Docs</button>
            <button className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">GitHub</button>
          </div>
          
          <div className="flex items-center gap-4">
            <button onClick={toggleTheme} className="text-slate-500 hover:text-primary transition-colors p-1" title={isDarkMode ? "Light Mode" : "Dark Mode"}>
              <span className="material-symbols-outlined text-xl leading-none">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
            </button>
            <button 
              onClick={() => navigate('/dashboard')}
              className="liquid-button text-white px-5 py-2 rounded-full text-sm font-bold shadow-md"
            >
                Launch App
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 relative z-10 w-full max-w-[1200px] mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/60 dark:bg-black/20 backdrop-blur-md border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          New: v2.0 Multi-Model Engine
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.1] mb-8">
          Detect AI-Generated Content <br className="hidden md:block"/> <span className="text-primary">with Precision</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Empowering trust and safety in the digital age with our multi-model ensemble detection platform. 
          Verify authenticity across text and media instantly.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={() => navigate('/dashboard')}
            className="w-full sm:w-auto px-8 py-4 liquid-button text-white font-bold rounded-full text-lg shadow-lg"
          >
            Start Detecting Now
          </button>
          <button className="w-full sm:w-auto px-8 py-4 glass-card text-slate-900 dark:text-white font-bold rounded-full text-lg hover:bg-white/80 dark:hover:bg-white/10 transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">play_circle</span>
            Watch Demo
          </button>
        </div>
        
        <div className="mt-20 relative px-4">
          <div className="glass-panel rounded-xl p-2 shadow-2xl overflow-hidden mx-auto max-w-4xl">
            <div className="bg-slate-950 rounded-lg aspect-video flex items-center justify-center relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 to-slate-800"></div>
              <div className="z-10 text-center cursor-pointer group">
                <div className="size-20 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center border border-white/20 mb-4 mx-auto group-hover:scale-110 transition-transform shadow-xl">
                  <span className="material-symbols-outlined text-white text-4xl leading-none">play_arrow</span>
                </div>
                <p className="text-white/60 font-medium">Click to see alithea.AI in action</p>
              </div>
            </div>
          </div>
          
          {/* Decorative floating stats */}
          <div className="absolute -bottom-6 -left-6 lg:left-0 glass-panel p-4 rounded-lg hidden md:block border-white/60 dark:border-white/10 shadow-lg dark:bg-slate-900/60 z-20">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                <span className="material-symbols-outlined">check_circle</span>
              </div>
              <div className="text-left">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Accuracy</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white">99.8% Verified</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">Advanced Detection Features</h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg">State-of-the-art machine learning to verify digital authenticity.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-panel p-8 rounded-xl transition-all group hover:-translate-y-1">
              <div className="size-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors shadow-sm">
                <span className="material-symbols-outlined text-3xl">article</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Text Detection</h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-6">Ensemble of 4 ML models with GPT-2 perplexity scoring and linguistic pattern analysis.</p>
            </div>
            
            <div className="glass-panel p-8 rounded-xl transition-all group hover:-translate-y-1">
              <div className="size-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors shadow-sm">
                <span className="material-symbols-outlined text-3xl">image</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Image Detection</h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-6">CNN + ResNet transfer learning with Grad-CAM heatmaps to visualize manipulation hotspots.</p>
            </div>
            
            <div className="glass-panel p-8 rounded-xl transition-all group hover:-translate-y-1">
              <div className="size-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors shadow-sm">
                <span className="material-symbols-outlined text-3xl">analytics</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">AI Confidence</h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-6">Deep-dive confidence metrics and probability distributions for every analysis report.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-200 dark:border-white/5 relative z-10">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <img
              src={isDarkMode ? '/favicon_dark.png' : '/favicon_light.png'}
              alt="alithea.AI"
              className="h-6 w-6"
            />
            <span className="font-bold text-slate-900 dark:text-white tracking-tight">alithea.AI</span>
          </div>
          <p>© 2026 alithea.AI. All rights reserved.</p>
          <div className="flex gap-6">
            <button className="hover:text-primary transition-colors">Terms of Service</button>
            <button className="hover:text-primary transition-colors">Privacy Policy</button>
          </div>
        </div>
      </footer>
    </div>
  );
}

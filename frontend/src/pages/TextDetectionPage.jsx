import React, { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { LiquidButton } from "../components/buttons/LiquidButton";

/**
 * Text Detection Page
 * Analyze text for AI-generated content
 */

export default function TextDetectionPage() {
  const { isDarkMode } = useTheme();
  const [inputText, setInputText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);

  const handleAnalyze = () => {
    if (!inputText.trim()) return;
    setIsAnalyzing(true);
    // Simulate API call
    setTimeout(() => {
      setResults({
        aiPercentage: 82,
        humanPercentage: 18,
        confidence: 98.2,
        perplexity: 12.4,
      });
      setIsAnalyzing(false);
    }, 1500);
  };

  return (
    <div className="p-7">
      <div className="max-w-5xl mx-auto space-y-7">
        {/* Input Section */}
        <section className="space-y-3.5">
          <div className="flex items-center gap-5.5 border-b border-slate-200/50 dark:border-neutral-800">
            <button className="pb-3.5 border-b-2 border-primary text-primary font-bold text-xs flex items-center gap-2 transition-all">
              <span className="material-symbols-outlined text-base">
                content_paste
              </span>
              Paste Text
            </button>
            <button className="pb-3.5 border-b-2 border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 font-medium text-xs flex items-center gap-2 transition-all">
              <span className="material-symbols-outlined text-base">
                upload_file
              </span>
              File Upload
            </button>
          </div>

          <div className="relative">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="w-full min-h-[320px] glass-panel rounded-2xl p-8 text-slate-800 dark:text-slate-200 focus:ring-4 focus:ring-primary/10 border-white/50 dark:border-neutral-700/50 shadow-lg dark:shadow-none placeholder:text-slate-400 resize-none text-lg leading-relaxed outline-none transition-all"
              placeholder="Paste the content you want to analyze here... (Minimum 50 words recommended for high accuracy)"
            ></textarea>
            <div className="absolute bottom-6 right-6 text-xs text-slate-400 font-medium bg-white/50 dark:bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm">
              {
                inputText
                  .trim()
                  .split(/\s+/)
                  .filter((w) => w.length > 0).length
              }{" "}
              words | {inputText.length} characters
            </div>
          </div>

          <div className="flex justify-between items-center pt-2">
            <div className="flex gap-2">
              <span className="px-3 py-1 glass-card rounded-full text-[10px] font-bold text-slate-500 uppercase">
                GPT-4o Optimized
              </span>
            </div>
            <LiquidButton
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className={`font-bold py-2.5 px-9 rounded-full transition-all flex items-center gap-2 shadow-lg ${
                isDarkMode ? "text-white" : "text-slate-900"
              } ${isAnalyzing ? "opacity-80" : ""}`}
            >
              {isAnalyzing ? (
                <>
                  <span className="material-symbols-outlined animate-spin hidden">
                    pending
                  </span>
                  Analyzing...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-base">
                    analytics
                  </span>
                  Analyze Content
                </>
              )}
            </LiquidButton>
          </div>
        </section>

        {/* Analysis Results */}
        {results && (
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-10">
            {/* Left Column Stats */}
            <div className="space-y-6">
              <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4">
                  <span className="bg-red-100/80 text-red-600 dark:bg-red-900/40 dark:text-red-400 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter backdrop-blur-sm transition-transform group-hover:scale-105">
                    Likely AI
                  </span>
                </div>
                <h3 className="text-slate-500 text-sm font-medium mb-1">
                  Analysis Verdict
                </h3>
                <div className="text-3xl font-black text-slate-900 dark:text-white">
                  AI-Generated
                </div>
                <p className="text-slate-500 text-xs mt-2 leading-relaxed">
                  Highly consistent with large language model patterns.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="glass-panel p-5 rounded-2xl group border border-primary/20 bg-primary/5">
                  <h3 className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-3">
                    Confidence
                  </h3>
                  <div className="text-2xl font-bold text-primary">
                    {results.confidence}%
                  </div>
                  <div className="w-full bg-slate-200/50 dark:bg-neutral-800/50 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div
                      className="bg-primary h-full rounded-full transition-all duration-1000"
                      style={{ width: `${results.confidence}%` }}
                    ></div>
                  </div>
                </div>
                <div className="glass-panel p-5 rounded-2xl group">
                  <h3 className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-3">
                    Perplexity
                  </h3>
                  <div className="text-2xl font-bold text-slate-800 dark:text-slate-200">
                    {results.perplexity}
                  </div>
                  <p className="text-[10px] text-slate-400 mt-2">
                    Low variety = AI
                  </p>
                </div>
              </div>

              <div className="glass-panel p-6 rounded-2xl group">
                <h3 className="text-slate-500 text-sm font-medium mb-4">
                  Sentence Burstiness
                </h3>
                <div className="flex items-end justify-between gap-1 h-20 px-2 opacity-80 group-hover:opacity-100 transition-opacity">
                  {[20, 15, 25, 10, 12, 18, 15, 22, 10, 15].map((val, idx) => (
                    <div
                      key={idx}
                      className="w-full bg-primary/40 dark:bg-primary/50 hover:bg-primary rounded-t-sm transition-all"
                      style={{ height: `${val}%` }}
                    ></div>
                  ))}
                </div>
                <p className="text-[10px] text-slate-400 mt-4 italic text-center">
                  Low sentence structure variance detected.
                </p>
              </div>
            </div>

            {/* Right Column Breakdown */}
            <div className="lg:col-span-2">
              <div className="glass-panel rounded-2xl flex flex-col h-full overflow-hidden">
                <div className="px-6 py-4 border-b border-black/5 dark:border-white/5 flex justify-between items-center bg-white/20 dark:bg-white/5">
                  <h3 className="font-bold text-slate-800 dark:text-slate-200">
                    Deep Scan Breakdown
                  </h3>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 cursor-default">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"></div>
                      <span className="text-[10px] font-bold uppercase text-slate-500">
                        Likely AI
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 cursor-default">
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
                      <span className="text-[10px] font-bold uppercase text-slate-500">
                        Likely Human
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-8 text-slate-700 dark:text-slate-300 text-lg leading-loose space-y-4 flex-1">
                  {/* Simulated highlighted text */}
                  <p>
                    <span className="ai-highlight cursor-help rounded-sm">
                      In the modern era of technological advancement, the
                      integration of artificial intelligence into daily
                      operations has become increasingly prevalent across
                      various sectors.
                    </span>{" "}
                    <span className="human-highlight cursor-help rounded-sm">
                      I really think that we're seeing something weird here
                      though.
                    </span>{" "}
                    <span className="ai-highlight cursor-help rounded-sm">
                      These language models are capable of generating coherent
                      and contextually relevant text, making them powerful tools
                      for content creation and data analysis.
                    </span>
                  </p>
                </div>

                <div className="p-6 bg-white/30 dark:bg-black/20 flex justify-between items-center border-t border-black/5 dark:border-white/5 mt-auto">
                  <span className="text-sm text-slate-500 italic font-medium">
                    Analysis complete. {results.aiPercentage}% of text flagged
                    as AI.
                  </span>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-white/50 dark:hover:bg-slate-700/50 rounded-full text-slate-500 transition-all hover:scale-105 active:scale-[0.98] bg-white/10">
                      <span className="material-symbols-outlined text-sm">
                        download
                      </span>
                    </button>
                    <button className="p-2 hover:bg-white/50 dark:hover:bg-slate-700/50 rounded-full text-slate-500 transition-all hover:scale-105 active:scale-[0.98] bg-white/10">
                      <span className="material-symbols-outlined text-sm">
                        share
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

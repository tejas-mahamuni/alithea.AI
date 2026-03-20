import React, { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { LiquidButton } from "../components/buttons/LiquidButton";

export default function ImageDetectionPage() {
  const { isDarkMode } = useTheme();
  const [selectedFile, setSelectedFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);

  const handleSimulateAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setResults(true);
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="glass-panel p-2 rounded-[2rem] border border-white/60 dark:border-white/10 w-full overflow-hidden">
          {!results && !isAnalyzing ? (
            <div
              className="w-full min-h-[400px] border-2 border-dashed border-primary/30 dark:border-primary/20 rounded-[1.5rem] bg-white/20 dark:bg-black/10 flex flex-col justify-center items-center p-10 text-center hover:bg-white/40 dark:hover:bg-black/20 transition-colors cursor-pointer group"
              onClick={handleSimulateAnalysis}
            >
              <div className="size-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4 group-hover:scale-105 group-hover:bg-primary group-hover:text-white transition-all shadow-lg group-hover:shadow-primary/30">
                <span className="material-symbols-outlined text-4xl">
                  add_photo_alternate
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                Drag and drop an image
              </h3>
              <p className="text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
                Upload a photo or artwork to analyze its likelihood of being
                AI-generated. Supports PNG, JPEG, WEBP up to 20MB.
              </p>
              <LiquidButton
                className={`mt-7 px-5 py-2 font-bold rounded-full text-xs shadow-md ${
                  isDarkMode ? "text-white" : "text-slate-900"
                }`}
              >
                Browse Files
              </LiquidButton>
            </div>
          ) : isAnalyzing ? (
            <div className="w-full min-h-[400px] rounded-[1.5rem] bg-white/20 dark:bg-black/10 flex flex-col justify-center items-center p-10 text-center">
              <div className="size-16 border-4 border-slate-200 dark:border-neutral-800 border-t-primary rounded-full animate-spin mb-6"></div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                Analyzing Image Patterns
              </h3>
              <p className="text-sm text-slate-500">
                Scanning for diffusion artifacts and pixel inconsistencies...
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
              {/* Results Image Display */}
              <div className="rounded-2xl overflow-hidden bg-slate-900 aspect-square relative group">
                {/* Simulated Image */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-800 opacity-50"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="material-symbols-outlined text-white/50 text-6xl">
                    interests
                  </span>
                </div>
                {/* Heatmap Overlay */}
                <div className="absolute top-1/2 left-1/4 size-32 bg-red-500/40 blur-3xl rounded-full"></div>
                <div className="absolute bottom-1/4 right-1/4 size-24 bg-red-500/40 blur-2xl rounded-full"></div>

                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="glass-panel border-white/20 text-white px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-[10px] font-bold shadow-md flex items-center gap-1.5 uppercase tracking-wider">
                    <span className="material-symbols-outlined text-xs">
                      visibility
                    </span>
                    Heatmap Overlays
                  </span>
                </div>
              </div>

              {/* Results Side Panel */}
              <div className="flex flex-col space-y-4">
                <div className="glass-card bg-red-500/5 border-red-500/20 p-6 rounded-2xl relative overflow-hidden">
                  <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">
                    Final Verdict
                  </h3>
                  <div className="text-3xl font-black text-red-600 dark:text-red-400">
                    Generative AI
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mt-3 leading-relaxed">
                    Strong artifacts characteristic of Midjourney / Stable
                    Diffusion present in the composition.
                  </p>
                </div>

                <div className="flex-1 glass-card p-6 rounded-2xl">
                  <h4 className="font-bold text-slate-900 dark:text-white mb-6">
                    Confidence Markers
                  </h4>
                  <div className="space-y-5">
                    <div>
                      <div className="flex justify-between text-sm font-bold mb-1.5">
                        <span className="text-slate-600 dark:text-slate-300">
                          Overall AI Probability
                        </span>
                        <span className="text-primary">94%</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-neutral-700 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-primary h-1.5 rounded-full"
                          style={{ width: "94%" }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm font-bold mb-1.5">
                        <span className="text-slate-600 dark:text-slate-300">
                          Texture Anomalies
                        </span>
                        <span className="text-red-500">High</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-neutral-700 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-red-500 h-1.5 rounded-full"
                          style={{ width: "85%" }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm font-bold mb-1.5">
                        <span className="text-slate-600 dark:text-slate-300">
                          Lighting Inconsistencies
                        </span>
                        <span className="text-amber-500">Medium</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-neutral-700 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-amber-500 h-1.5 rounded-full"
                          style={{ width: "60%" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>

                <LiquidButton
                  onClick={() => setResults(null)}
                  className="w-full py-3 rounded-xl text-slate-600 dark:text-slate-300 font-bold"
                >
                  Analyze Another Image
                </LiquidButton>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

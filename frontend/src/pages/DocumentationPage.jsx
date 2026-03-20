import React from "react";
import { useTheme } from "../context/ThemeContext";
import { LiquidButton } from "../components/buttons/LiquidButton";

export default function DocumentationPage() {
  const { isDarkMode } = useTheme();

  const sections = [
    {
      title: "Getting Started",
      content:
        "Learn how to set up and use alithea.AI for your first detection. Our platform supports both text and image analysis.",
      subsections: [
        "Installation & Setup",
        "API Keys & Authentication",
        "Making Your First Request",
      ],
    },
    {
      title: "Text Detection",
      content:
        "Comprehensive guide to using our text detection models powered by ensemble ML techniques.",
      subsections: [
        "Model Architecture",
        "API Endpoints",
        "Response Format",
        "Error Handling",
      ],
    },
    {
      title: "Image Detection",
      content:
        "Detailed documentation for image analysis with CNN + ResNet transfer learning and Grad-CAM visualization.",
      subsections: [
        "Supported Formats",
        "Preprocessing Steps",
        "Confidence Metrics",
        "Heatmap Interpretation",
      ],
    },
    {
      title: "API Reference",
      content:
        "Complete reference for all available API endpoints and parameters.",
      subsections: [
        "Authentication",
        "Rate Limiting",
        "Batch Processing",
        "Webhooks",
      ],
    },
    {
      title: "Best Practices",
      content: "Recommended approaches for optimal accuracy and performance.",
      subsections: [
        "Input Preprocessing",
        "Performance Optimization",
        "Error Recovery",
        "Monitoring & Analytics",
      ],
    },
  ];

  const bgClass = isDarkMode
    ? "min-h-screen bg-slate-950 text-slate-100 pt-24 px-6 pb-12"
    : "min-h-screen bg-slate-50 text-slate-900 pt-24 px-6 pb-12";

  return (
    <div className={bgClass}>
      {/* Background Blobs */}
      <div className="blob bg-blue-300 dark:bg-blue-900/30 absolute top-[-200px] right-[-100px] rounded-full w-[600px] h-[600px] blur-[100px] z-0 opacity-30"></div>
      <div className="blob bg-indigo-200 dark:bg-indigo-900/20 absolute bottom-[20%] left-[-200px] rounded-full w-[600px] h-[600px] blur-[100px] z-0 opacity-30"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="mb-12 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
            Documentation
          </h1>
          <p
            className={
              isDarkMode ? "text-lg text-slate-400" : "text-lg text-slate-600"
            }
          >
            Complete guide to using alithea.AI for AI content detection
          </p>
        </div>

        <div
          className={
            isDarkMode
              ? "mb-12 p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10"
              : "mb-12 p-6 rounded-xl bg-white/60 backdrop-blur-md border border-white/20"
          }
        >
          <h2 className="text-xl font-bold mb-4">Quick Access</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "Getting Started",
              "Text Detection",
              "Image Detection",
              "API Reference",
              "Best Practices",
              "Support",
            ].map((link) => (
              <a
                key={link}
                href={"#" + link.toLowerCase().replace(/ /g, "-")}
                className={
                  isDarkMode
                    ? "p-3 rounded-lg text-center font-medium transition-colors bg-white/5 hover:bg-white/10 text-slate-300"
                    : "p-3 rounded-lg text-center font-medium transition-colors bg-slate-200/60 hover:bg-slate-300/60 text-slate-700"
                }
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          {sections.map((section, idx) => (
            <div
              key={idx}
              id={section.title.toLowerCase().replace(/ /g, "-")}
              className={
                isDarkMode
                  ? "p-8 rounded-xl bg-white/5 backdrop-blur-md border border-white/10"
                  : "p-8 rounded-xl bg-white/60 backdrop-blur-md border border-white/20"
              }
            >
              <div className="flex items-start gap-4 mb-4">
                <div
                  className={
                    isDarkMode
                      ? "size-10 rounded-lg flex items-center justify-center bg-primary/20 text-primary"
                      : "size-10 rounded-lg flex items-center justify-center bg-primary/30 text-primary"
                  }
                >
                  <span className="material-symbols-outlined">description</span>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2">{section.title}</h2>
                  <p
                    className={
                      isDarkMode ? "text-slate-400 mb-4" : "text-slate-600 mb-4"
                    }
                  >
                    {section.content}
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {section.subsections.map((subsection, subIdx) => (
                      <div
                        key={subIdx}
                        className={
                          isDarkMode
                            ? "p-3 rounded-lg bg-white/5 text-slate-300 text-sm font-medium"
                            : "p-3 rounded-lg bg-slate-200/40 text-slate-700 text-sm font-medium"
                        }
                      >
                        • {subsection}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          id="support"
          className={
            isDarkMode
              ? "mt-12 p-8 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-center"
              : "mt-12 p-8 rounded-xl bg-white/60 backdrop-blur-md border border-white/20 text-center"
          }
        >
          <h2 className="text-2xl font-bold mb-4">Need Help?</h2>
          <p
            className={
              isDarkMode ? "text-slate-400 mb-6" : "text-slate-600 mb-6"
            }
          >
            Can't find what you're looking for? Check out our GitHub repository
            or reach out to our support team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://github.com/tejas-mahamuni/alithea.AI"
              target="_blank"
              rel="noopener noreferrer"
            >
              <LiquidButton
                className={
                  isDarkMode
                    ? "px-6 py-3 rounded-full font-bold text-white"
                    : "px-6 py-3 rounded-full font-bold text-slate-900"
                }
              >
                Visit GitHub
              </LiquidButton>
            </a>
            <LiquidButton
              className={
                isDarkMode
                  ? "px-6 py-3 rounded-full font-bold text-white"
                  : "px-6 py-3 rounded-full font-bold text-slate-900"
              }
            >
              Contact Support
            </LiquidButton>
          </div>
        </div>
      </div>
    </div>
  );
}

import React from "react";
import { cn } from "../utils/cn";

/**
 * LiquidButton Component
 * Glassmorphic button with liquid glass effect
 * Works in both light and dark modes
 */

export const LiquidButton = React.forwardRef(
  (
    {
      className,
      isActive = false,
      variant = "default",
      size = "default",
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        className={cn(
          "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 outline-none overflow-hidden group cursor-pointer",
          // Light mode
          isActive
            ? "bg-slate-200/60 text-slate-900 shadow-md shadow-slate-300/30"
            : "text-slate-600 hover:text-slate-700 active:scale-[0.98]",
          // Dark mode
          "dark:text-slate-300",
          isActive &&
            "dark:bg-white/10 dark:text-white dark:shadow-lg dark:shadow-white/10",
          !isActive && "dark:hover:bg-white/5 dark:active:scale-[0.98]",
          // Size
          size === "default" && "h-9 px-4 py-2",
          size === "sm" && "h-8 px-3 text-xs gap-1.5",
          size === "lg" && "h-11 px-6 text-base",
          size === "icon" && "h-9 w-9 p-0",
          // Focus
          "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 dark:focus-visible:ring-offset-slate-950",
          className,
        )}
        {...props}
      >
        {/* Glass backdrop effect - Light mode */}
        <div
          className={cn(
            "absolute inset-0 rounded-lg pointer-events-none transition-all duration-200",
            "bg-gradient-to-br from-white/40 to-white/20 opacity-0 group-hover:opacity-100",
            "dark:from-white/5 dark:to-white/0",
            isActive && "opacity-60 dark:opacity-40",
          )}
          style={{
            backdropFilter: "blur(10px)",
          }}
        />

        {/* Inner highlight */}
        <div
          className={cn(
            "absolute inset-0 rounded-lg pointer-events-none opacity-0 transition-opacity duration-200",
            "bg-gradient-to-b from-white/30 to-transparent",
            isActive && "opacity-40",
          )}
        />

        {/* Border effect */}
        <div
          className={cn(
            "absolute inset-0 rounded-lg pointer-events-none transition-all duration-200",
            "border border-white/20 dark:border-white/10",
            isActive && "border-white/40 dark:border-white/20",
          )}
        />

        {/* Content */}
        <div className="relative z-10 flex items-center justify-center gap-2">
          {children}
        </div>
      </button>
    );
  },
);

LiquidButton.displayName = "LiquidButton";

export default LiquidButton;

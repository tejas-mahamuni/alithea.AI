import React from "react";
import { cn } from "../utils/cn";

/**
 * LiquidButton Component
 * Provides symmetrical glass morphism button styling
 * 
 * @param {Object} props - Button props
 * @param {React.ReactNode} props.children - Button content
 * @param {boolean} props.isActive - Whether button is active state
 * @param {string} props.className - Additional CSS classes
 */

export const LiquidButton = React.forwardRef(
  ({ className, isActive = false, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          `
          relative inline-flex items-center justify-center
          gap-2 px-3 py-3 rounded-xl
          transition-all duration-200
          group
          cursor-pointer
          outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2
          dark:focus-visible:ring-offset-slate-950
          `,
          isActive
            ? "bg-primary text-white shadow-lg shadow-primary/30 scale-100"
            : "text-slate-600 dark:text-slate-400 hover:bg-white/60 dark:hover:bg-white/10 hover:scale-105 active:scale-95",
          className
        )}
        {...props}
      >
        {/* Smooth backdrop glass effect */}
        <div
          className={cn(
            "absolute inset-0 rounded-xl transition-all duration-200 pointer-events-none",
            isActive
              ? "bg-gradient-to-br from-primary/20 to-primary/10 opacity-50"
              : "bg-gradient-to-br from-white/5 to-white/0 opacity-0 group-hover:opacity-100"
          )}
        />

        {/* Content */}
        <div className="relative z-10 flex items-center justify-center gap-2">
          {children}
        </div>
      </button>
    );
  }
);

LiquidButton.displayName = "LiquidButton";

export default LiquidButton;


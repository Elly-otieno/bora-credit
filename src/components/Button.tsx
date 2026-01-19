"use client";
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  showArrow?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const Button = ({
  variant = "primary",
  showArrow = false,
  fullWidth = true,
  children,
  className = "",
  ...props
}: ButtonProps) => {
  // Define base styles and variants
  const baseStyles = "flex items-center justify-center rounded-lg h-12 px-6 text-base font-bold transition-all duration-200 shadow-sm active:scale-95 disabled:opacity-50 disabled:pointer-events-none ";
  
  const variants = {
    primary: "bg-primary hover:bg-[#25d36b] text-secondary-dark",
    secondary: "bg-white dark:bg-[#1a2e22] text-secondary-dark dark:text-white border border-border-color dark:border-[#2a4535] hover:bg-gray-50 dark:hover:bg-[#233a2d]",
    outline: "bg-transparent border-2 border-primary text-primary hover:bg-primary/10",
  };

  const widthStyle = fullWidth ? "w-full" : "w-fit";

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${widthStyle} ${className}`}
      {...props}
    >
      <span className="flex items-center gap-2">
        {children}
        {showArrow && (
          <svg
            className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
            />
          </svg>
        )}
      </span>
    </button>
  );
};
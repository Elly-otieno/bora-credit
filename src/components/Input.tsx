"use client";
import React, { useState } from "react";
import Link from "next/link";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  forgotPassword?: boolean;
}

export const Input = ({ label, type, forgotPassword, ...props }: InputProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  return (
    <label className="flex flex-col gap-2 relative">
      <div className="flex justify-between items-center">
        <span className="text-secondary-dark dark:text-gray-200 text-sm font-medium">
          {label}
        </span>
        {forgotPassword && (
          <Link
            className="text-sm font-semibold text-emerald-600 hover:text-emerald-500 dark:text-primary dark:hover:text-emerald-300"
            href="/forgot-password"
          >
            Forgot Password?
          </Link>
        )}
      </div>
      <div className="relative">
        <input
          {...props}
          type={isPassword ? (showPassword ? "text" : "password") : type}
          className="form-input w-full rounded-lg border-border-color bg-white dark:bg-[#1a2e22] dark:border-[#2a4535] dark:text-white focus:border-primary focus:ring-primary h-12 px-4 text-base placeholder:text-slate-400 transition-all duration-200 outline-none"
        />
        {isPassword && (
          <button
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-0 top-0 h-full px-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex items-center justify-center text-sm font-medium"
            type="button"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        )}
      </div>
    </label>
  );
};
"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Input } from "../../../src/components/Input";
import { Button } from "../../../src/components/Button";

function RegisterMain() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-main antialiased min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="w-full bg-surface-light dark:bg-surface-dark border-b border-[#e5e7eb] dark:border-[#2a3c32] sticky top-0 z-50">
        <div className="max-w-360 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-background-dark">
                <span className="material-symbols-outlined text-[20px] font-bold">
                  savings
                </span>
              </div>
              <h2 className="text-text-main dark:text-white text-lg font-extrabold tracking-tight">
                Bora Credit
              </h2>
            </Link>
            {/* Login CTA */}
            <div className="flex items-center gap-4">
              <span className="hidden sm:block text-sm font-medium text-text-muted dark:text-gray-400">
                Already have an account?
              </span>
              <Link href="/login">
                <Button
                  variant="secondary"
                  fullWidth={false}
                  className="h-9 px-4 text-sm"
                >
                  Log in
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="grow flex flex-col md:flex-row w-full max-w-360 mx-auto overflow-hidden">
        {/* Left Panel */}
        <div className="hidden md:flex flex-col w-5/12 lg:w-1/2 bg-background-light dark:bg-background-dark p-8 lg:p-12 xl:p-16 justify-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-linear-to-br from-primary/5 to-transparent pointer-events-none"></div>
          <div className="relative z-10 flex flex-col gap-8 max-w-lg">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-2">
              <span className="material-symbols-outlined text-primary text-2xl">
                trending_down
              </span>
            </div>
            <div>
              <h1 className="text-4xl lg:text-5xl font-black text-text-main dark:text-white leading-[1.15] tracking-tight mb-4">
                Pay early,
                <br />
                save more.
              </h1>
              <p className="text-lg text-text-muted dark:text-gray-300 leading-relaxed">
                Join thousands of users who are building better credit and
                unlocking lower rates with every early repayment.
              </p>
            </div>

            {/* Testimonial Card */}
            <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-[#2a3c32] mt-4">
              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-10 h-10">
                  <Image
                    alt="Sarah Jenkins"
                    className="rounded-full object-cover"
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150"
                    fill
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-text-main dark:text-white">
                    Sarah Jenkins
                  </p>
                  <p className="text-xs text-text-muted dark:text-gray-400">
                    Member since 2023
                  </p>
                </div>
                <div className="ml-auto flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className="material-symbols-outlined text-sm fill-current"
                    >
                      star
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-sm font-medium text-text-main dark:text-gray-200 italic">
                "I saved over 15% on interest just by making bi-weekly payments.
                Bora made it incredibly simple to track."
              </p>
            </div>

            {/* Abstract Chart */}
            <div className="mt-8 rounded-xl overflow-hidden relative h-48 w-full bg-linear-to-r from-[#e0f7fa] to-[#e8f5e9] dark:from-[#1a3a3a] dark:to-[#1b3325] flex items-end justify-center p-6">
              <div className="flex items-end gap-3 h-full w-full justify-around opacity-80">
                <div className="w-full bg-primary/20 h-[80%] rounded-t-md"></div>
                <div className="w-full bg-primary/40 h-[65%] rounded-t-md"></div>
                <div className="w-full bg-primary/60 h-[50%] rounded-t-md"></div>
                <div className="w-full bg-primary/80 h-[35%] rounded-t-md relative group">
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white dark:bg-surface-dark shadow-md px-2 py-1 rounded text-xs font-bold text-primary whitespace-nowrap">
                    -15% Interest
                  </div>
                </div>
                <div className="w-full bg-primary h-[20%] rounded-t-md"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Registration Form */}
        <div className="flex-1 w-full md:w-7/12 lg:w-1/2 bg-surface-light dark:bg-surface-dark flex flex-col justify-center py-12 px-6 sm:px-12 lg:px-24 xl:px-32 overflow-y-auto">
          <div className="w-full max-w-md mx-auto">
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-text-main dark:text-white">
                  Account Setup
                </span>
                <span className="text-xs font-medium text-text-muted dark:text-gray-400">
                  Step 1 of 2
                </span>
              </div>
              <div className="h-1.5 w-full bg-gray-100 dark:bg-[#2a3c32] rounded-full overflow-hidden">
                <div className="h-full bg-primary w-1/2 rounded-full"></div>
              </div>
            </div>

            <div className="mb-8">
              <h1 className="text-3xl font-black text-text-main dark:text-white tracking-tight mb-2">
                Create your account
              </h1>
              <p className="text-text-muted dark:text-gray-400">
                Enter your details below to get started with Bora Credit.
              </p>
            </div>

            {/* Social Logins */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <Button variant="secondary" fullWidth className="h-11 gap-2">
                <Image
                  alt="Google"
                  className="w-5 h-5"
                  src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                  width={20}
                  height={20}
                />
                <span className="text-sm">Google</span>
              </Button>
              <Button variant="secondary" fullWidth className="h-11 gap-2">
                <span className="material-symbols-outlined text-[22px]">
                  ios
                </span>
                <span className="text-sm">Apple</span>
              </Button>
            </div>

            <div className="relative mb-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200 dark:border-[#2a3c32]"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-surface-light dark:bg-surface-dark px-2 text-text-muted dark:text-gray-500">
                  Or sign up with email
                </span>
              </div>
            </div>

            {/* Registration Form */}
            <form
              className="flex flex-col gap-5"
              onSubmit={(e) => e.preventDefault()}
            >
              <Input
                label="Full Name"
                placeholder="e.g. Alex Morgan"
                type="text"
                id="fullname"
              />
              <Input
                label="Email Address"
                placeholder="name@company.com"
                type="email"
                id="email"
              />

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-bold text-text-main dark:text-gray-200">
                  Phone Number
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none z-10">
                    <span className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                      US +1
                    </span>
                  </div>
                  <input
                    className="h-12 w-full rounded-lg border-gray-200 dark:border-[#2a3c32] bg-white dark:bg-[#15231b] pl-16 pr-4 text-base text-text-main dark:text-white placeholder:text-gray-400 focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-sm outline-none"
                    placeholder="(555) 000-0000"
                    type="tel"
                  />
                </div>
              </div>

              <Input
                label="Password"
                placeholder="Create a password"
                type="password"
                id="password"
              />
              <p className="text-xs text-text-muted dark:text-gray-500 -mt-3 flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">
                  info
                </span>
                Must be at least 8 characters
              </p>

              <div className="flex items-start gap-3 mt-2">
                <input
                  className="mt-1 h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary dark:bg-[#15231b]"
                  id="terms"
                  type="checkbox"
                />
                <label
                  className="text-sm font-medium text-text-main dark:text-gray-300"
                  htmlFor="terms"
                >
                  I agree to the{" "}
                  <Link
                    href="#"
                    className="font-bold text-primary hover:underline"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="#"
                    className="font-bold text-primary hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </label>
              </div>

              <Button type="submit" showArrow className="mt-4">
                Create Account
              </Button>
            </form>

            {/* Trust Signals */}
            <div className="mt-8 pt-6 border-t border-gray-100 dark:border-[#2a3c32] flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-text-muted dark:text-gray-500">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-green-600 dark:text-green-400">
                  verified_user
                </span>
                <span>Bank-level Security</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-green-600 dark:text-green-400">
                  money_off
                </span>
                <span>No Hidden Fees</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-green-600 dark:text-green-400">
                  lock
                </span>
                <span>Encrypted Data</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default RegisterMain;

"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Input } from "../../../src/components/Input";
import { Button } from "../../../src/components/Button";

export default function LoginMain() {
  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-secondary-dark dark:text-white transition-colors duration-200">
      <div className="min-h-screen flex flex-col lg:flex-row w-full overflow-hidden">
        {/* Left Side: Visual / Marketing (Hidden on mobile, visible on large screens) */}
        <div className="hidden lg:flex lg:w-1/2 relative bg-background-dark flex-col justify-between p-12 overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <Image
              alt="Abstract financial growth concept with coins and plants"
              className="w-full h-full object-cover opacity-40 mix-blend-overlay"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxN-P2WY6lKY76FMWdzVKjofoRfV6E3-GZv3Pv8lXkkWDDAbv16C4MkpVhgnM5faYipqIaPtvgOi0Otvf3k2NtHSPH0BF0QWDV37R8a-YoxlmBptq1RDak3TJD37OXQ5A2JOQdL5NokNE_Rag1tdjpTHoKMBj37nVHBvditUBxkI-EBWutKDpYYhtT69B99PrLqyVHc2sA6qyQUhI69vm8yZXgMY6ywerMQ7IS8YOCg5inxZXjCR8ISRpKNOnbCn8OwSf_pDU7I8kK"
              fill
              priority
            />
            <div className="absolute inset-0 bg-linear-to-t from-background-dark via-background-dark/80 to-transparent"></div>
          </div>

          {/* Logo Mark (Left Panel) */}
          <div className="relative z-10 flex items-center gap-2 text-white">
            <div className="w-8 h-8 text-primary">
              <svg
                fill="none"
                viewBox="0 0 48 48"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 6H42L36 24L42 42H6L12 24L6 6Z"
                  fill="currentColor"
                ></path>
              </svg>
            </div>
            <h2 className="text-xl font-bold tracking-tight">Bora Credit</h2>
          </div>

          {/* Value Prop */}
          <div className="relative z-10 max-w-lg">
            <h1 className="text-4xl font-extrabold text-white leading-tight mb-6">
              Rewarding your financial responsibility.
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed">
              Join thousands of members who are lowering their interest rates
              simply by repaying early. Financial freedom starts with smart
              choices.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="relative w-10 h-10">
                    <Image
                      alt={`User portrait ${i}`}
                      className="rounded-full border-2 border-background-dark object-cover"
                      src={`http://googleusercontent.com/profile/picture/${i}`}
                      fill
                    />
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-400 font-medium">
                Trusted by 50k+ users
              </p>
            </div>
          </div>

          {/* Footer Copyright */}
          <div className="relative z-10 text-xs text-gray-500">
            © 2024 Bora Credit Inc. All rights reserved.
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 lg:p-24 relative bg-background-light dark:bg-background-dark">
          {/* Mobile Logo (Visible only on small screens) */}
          <div className="lg:hidden absolute top-6 left-6 flex items-center gap-2 text-secondary-dark dark:text-white">
            <div className="w-6 h-6 text-primary">
              <svg
                fill="none"
                viewBox="0 0 48 48"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 6H42L36 24L42 42H6L12 24L6 6Z"
                  fill="currentColor"
                ></path>
              </svg>
            </div>
            <h2 className="text-lg font-bold">Bora Credit</h2>
          </div>

          <div className="w-full max-w-md flex flex-col gap-8 mt-20 lg:mt-0 ">
            {/* Header Section */}
            <div className="text-center lg:text-left">
              <h3 className="text-3xl font-bold text-secondary-dark dark:text-white leading-tight mb-2">
                Welcome Back
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-base font-normal">
                Log in to manage your loans and check your repayment rewards.
              </p>
            </div>

            {/* Form */}
            <form
              className="flex flex-col gap-5"
              onSubmit={(e) => e.preventDefault()}
            >
              <Input
                label="Email or Username"
                type="text"
                placeholder="Enter your email"
              />

              <Input
                label="Password"
                type="password"
                placeholder="Enter your password"
                forgotPassword
              />

              <Button type="submit">Log In</Button>

              {/* Divider */}
              <div className="relative flex py-2 items-center">
                <div className="grow border-t border-border-color dark:border-gray-700"></div>
                <span className="shrink-0 mx-4 text-slate-400 text-sm">or</span>
                <div className="grow border-t border-border-color dark:border-gray-700"></div>
              </div>

              <Button variant="secondary" fullWidth>
                {/* <Image alt="Google" src="/google.svg" width={20} height={20} /> */}
                <Image
                  alt="Google"
                  className="w-5 h-5"
                  src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                  width={20}
                  height={20}
                />
                Continue with Google
              </Button>
            </form>

            {/* Footer Sign Up Link */}
            <div className="text-center mt-2">
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                Don&apos;t have an account?{" "}
                <Link
                  className="text-secondary-dark dark:text-primary font-bold hover:underline"
                  href="/register"
                >
                  Sign up for free
                </Link>
              </p>
            </div>

            {/* Security Badge */}
            <div className="mt-6 flex items-center justify-center gap-2 text-slate-400 dark:text-slate-600 opacity-80">
              <span className="text-xs font-medium">
                🔒 Secured with 256-bit encryption
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

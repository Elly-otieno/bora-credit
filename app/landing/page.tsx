import React from "react";
import Link from "next/link";
import { Header } from "../components/landing/Header";
import { LoanStatusCard, RecentActivity, SavingsSimulator } from "../components/landing/DashboardComponents";
import Footer from "../components/landing/Footer";

export default function Landing() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-main dark:text-white min-h-screen flex flex-col transition-colors duration-200">
      <Header />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em] mb-2">
            Welcome back, User
          </h1>
          <p className="text-text-secondary-light dark:text-text-secondary-dark text-base font-normal">
            Here is your financial health snapshot.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 flex flex-col gap-6">
            <LoanStatusCard />
            <SavingsSimulator />
            <RecentActivity />    
          </div>

          <div className="lg:col-span-1 flex flex-col gap-6">
            <div className="bg-linear-to-br from-[#1c3829] to-background-dark rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
              <div className="absolute right-0 top-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
              <div className="flex justify-between items-start mb-4 relative z-10">
                <h3 className="text-lg font-bold">Next Payment</h3>
                <span className="material-symbols-outlined text-primary/80">
                  calendar_clock
                </span>
              </div>
              <div className="mb-6 relative z-10">
                <p className="text-3xl font-bold mb-1">Ksh125.00</p>
                <p className="text-sm text-gray-300">Due Oct 24th, 2023</p>
              </div>
              <div className="flex flex-col gap-3 relative z-10">
                <button className="w-full bg-primary hover:bg-[#25d36b] text-[#0a3a2a] font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg">
                  Pay Now
                </button>
                <button className="w-full bg-white/10 hover:bg-white/20 text-white font-medium py-3 px-4 rounded-lg transition-colors text-sm backdrop-blur-sm">
                  Schedule for Later
                </button>
              </div>
            </div>

            <div className="bg-white dark:bg-[#1c3829] rounded-xl p-6 shadow-sm border border-[#e8efec] dark:border-[#2a4a38] flex flex-col items-center">
              <div className="w-full flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-text-main dark:text-white">
                  Available Credit
                </h3>
                <span className="material-symbols-outlined text-gray-400">
                  info
                </span>
              </div>
              <div className="relative size-40 my-2">
                <svg
                  className="size-full -rotate-90"
                  viewBox="0 0 36 36"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    className="text-gray-200 dark:text-gray-700"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                  ></path>
                  <path
                    className="text-primary"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray="75, 100"
                    strokeLinecap="round"
                    strokeWidth="3.5"
                  ></path>
                </svg>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                  <span className="text-2xl font-bold text-text-main dark:text-white block">
                    75%
                  </span>
                  <span className="text-[10px] text-text-secondary-light dark:text-text-secondary-dark uppercase font-bold tracking-wide">
                    Available
                  </span>
                </div>
              </div>
              <div className="w-full flex justify-between text-sm mt-4 border-t border-gray-100 dark:border-gray-700 pt-4">
                <div className="text-left">
                  <p className="text-text-secondary-light dark:text-text-secondary-dark text-xs">
                    Used
                  </p>
                  <p className="font-bold text-text-main dark:text-white">
                    Ksh1,250
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-text-secondary-light dark:text-text-secondary-dark text-xs">
                    Total Limit
                  </p>
                  <p className="font-bold text-text-main dark:text-white">
                    Ksh5,000
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-[#1c3829] rounded-xl p-6 shadow-sm border border-[#e8efec] dark:border-[#2a4a38]">
              <h3 className="text-sm font-bold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider mb-4">
                Quick Links
              </h3>
              <div className="flex flex-col gap-2">
                <Link
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-background-light dark:hover:bg-[#152e20] transition-colors group"
                  href="#"
                >
                  <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-md group-hover:bg-white dark:group-hover:bg-gray-600 transition-colors">
                    <span className="material-symbols-outlined text-gray-600 dark:text-gray-300 text-xl">
                      history
                    </span>
                  </div>
                  <span className="text-text-main dark:text-white font-medium text-sm">
                    Transaction History
                  </span>
                  <span className="material-symbols-outlined ml-auto text-gray-400 text-sm">
                    chevron_right
                  </span>
                </Link>
                <Link
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-background-light dark:hover:bg-[#152e20] transition-colors group"
                  href="#"
                >
                  <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-md group-hover:bg-white dark:group-hover:bg-gray-600 transition-colors">
                    <span className="material-symbols-outlined text-gray-600 dark:text-gray-300 text-xl">
                      description
                    </span>
                  </div>
                  <span className="text-text-main dark:text-white font-medium text-sm">
                    Statements
                  </span>
                  <span className="material-symbols-outlined ml-auto text-gray-400 text-sm">
                    chevron_right
                  </span>
                </Link>
                <Link
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-background-light dark:hover:bg-[#152e20] transition-colors group"
                  href="#"
                >
                  <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-md group-hover:bg-white dark:group-hover:bg-gray-600 transition-colors">
                    <span className="material-symbols-outlined text-gray-600 dark:text-gray-300 text-xl">
                      support
                    </span>
                  </div>
                  <span className="text-text-main dark:text-white font-medium text-sm">
                    Help Center
                  </span>
                  <span className="material-symbols-outlined ml-auto text-gray-400 text-sm">
                    chevron_right
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

import { Button } from "@/src/components/Button";
import { Input } from "@/src/components/Input";
import Link from "next/link";

const recentTransactions = false;

export const LoanStatusCard = () => (
  <div className="bg-white dark:bg-[#1c3829] rounded-xl p-6 lg:p-8 shadow-sm border border-[#e8efec] dark:border-[#2a4a38]">
    <div className="flex justify-between items-start mb-6">
      <div>
        <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-medium mb-1">
          Total Outstanding Balance
        </p>
        <p className="text-4xl lg:text-5xl font-extrabold tracking-tight text-text-main dark:text-white">
          Ksh1,250.00
        </p>
      </div>
      <span className="bg-primary/20 text-green-800 dark:text-green-100 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
        Active
      </span>
    </div>

    <div className="flex flex-col gap-3 mb-6">
      <div className="flex gap-6 justify-between items-end">
        <p className="text-text-main dark:text-white text-base font-medium leading-normal">
          Loan Repayment Progress
        </p>
        <div className="text-right">
          <p className="text-text-main dark:text-white text-xl font-bold leading-normal">
            45%
          </p>
        </div>
      </div>
      <div className="rounded-full bg-border-color dark:bg-[#2a4a38] h-3 overflow-hidden">
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: "45%" }}
        ></div>
      </div>
      <div className="flex justify-between text-sm">
        <p className="text-text-secondary-light dark:text-text-secondary-dark font-medium">
          Ksh1,000 paid
        </p>
        <p className="text-text-secondary-light dark:text-text-secondary-dark font-medium">
          of Ksh2,250 total
        </p>
      </div>
    </div>

    <div className="bg-primary/10 dark:bg-primary/5 rounded-lg p-4 border border-primary/20 flex gap-4 items-start">
      <span className="material-symbols-outlined text-primary text-2xl mt-0.5">
        verified
      </span>
      <div>
        <p className="text-text-main dark:text-white font-bold text-sm">
          Pro Tip
        </p>
        <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm mt-1">
          Pay <span className="font-bold text-primary">Ksh200 extra today</span>{" "}
          and reduce your interest rate by{" "}
          <span className="font-bold text-primary">0.5%</span>! That's smart
          savings.
        </p>
      </div>
    </div>
  </div>
);

export const SavingsSimulator = () => (
  <div className="bg-white dark:bg-[#1c3829] rounded-xl p-6 lg:p-8 border border-[#e8efec] dark:border-[#2a4a38]">
    <div className="flex items-center gap-3 mb-6">
      <span className="material-symbols-outlined text-primary text-3xl">
        savings
      </span>
      <h2 className="text-xl lg:text-2xl font-bold">Savings Simulator</h2>
    </div>
    <p className="text-text-secondary-light dark:text-text-secondary-dark mb-8">
      See how much interest you save by making an early repayment today.
    </p>
    <div className="flex flex-col md:flex-row gap-8 items-center">
      <div className="flex-1 w-full">
        <Input
          label="Early Payment Amount"
          placeholder="0.00"
          type="number"
          defaultValue="200"
        />
        <input
          className="w-full h-2 bg-gray-200 rounded-lg mt-6 accent-primary"
          type="range"
          max="1000"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-2">
          <span>Ksh0</span>
          <span>Ksh1,000</span>
        </div>
      </div>
      <div className="w-full md:w-auto min-w-50 bg-background-light dark:bg-[#152e20] p-6 rounded-xl text-center border border-dashed border-gray-300 dark:border-gray-600 relative overflow-hidden group">
        <p className="text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark mb-1 opacity-70">
          Potential Interest Saved
        </p>
        <p className="text-3xl font-black text-primary mb-4">Ksh45.00</p>
        <Button showArrow>Make Payment</Button>
      </div>
    </div>
  </div>
);

export const QuickActions = () => (
  <div className="bg-white dark:bg-[#1c3829] rounded-xl p-6 border border-[#e8efec] dark:border-[#2a4a38]">
    <h3 className="text-xs font-bold text-text-secondary-light uppercase tracking-widest mb-4">
      Quick Links
    </h3>
    <div className="flex flex-col gap-2">
      {[
        { label: "Transaction History", icon: "history" },
        { label: "Statements", icon: "description" },
        { label: "Help Center", icon: "support" },
      ].map((link) => (
        <Link
          key={link.label}
          href="#"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-[#152e20] group transition-colors"
        >
          <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-md group-hover:bg-white dark:group-hover:bg-gray-600 transition-colors">
            <span className="material-symbols-outlined text-xl">
              {link.icon}
            </span>
          </div>
          <span className="font-medium text-sm">{link.label}</span>
          <span className="material-symbols-outlined ml-auto text-gray-400 text-sm">
            chevron_right
          </span>
        </Link>
      ))}
    </div>
  </div>
);

export const RecentActivity = () => (
  <div className="bg-white dark:bg-[#1c3829] rounded-xl p-6 shadow-sm border border-[#e8efec] dark:border-[#2a4a38]">
    <h3 className="text-lg font-bold text-text-main dark:text-white mb-4">
      Recent Activity
    </h3>
    {recentTransactions ? (
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-700">
              <th className="py-3 px-2 text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                Date
              </th>
              <th className="py-3 px-2 text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                Description
              </th>
              <th className="py-3 px-2 text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider text-right">
                Amount
              </th>
              <th className="py-3 px-2 text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider text-right">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="text-sm">
            <tr className="border-b border-gray-50 dark:border-gray-800 last:border-0 hover:bg-gray-50 dark:hover:bg-[#234232] transition-colors">
              <td className="py-3 px-2 text-text-main dark:text-white">
                Oct 10, 2023
              </td>
              <td className="py-3 px-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-sm">
                      payments
                    </span>
                  </div>
                  <span className="text-text-main dark:text-white">
                    Monthly Repayment
                  </span>
                </div>
              </td>
              <td className="py-3 px-2 text-right font-medium text-text-main dark:text-white">
                -Ksh125.00
              </td>
              <td className="py-3 px-2 text-right">
                <span className="text-green-600 dark:text-primary text-xs font-bold px-2 py-1 rounded bg-green-100 dark:bg-green-900/30">
                  Completed
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    ) : (
      <div className="text-sm opacity-60">
        Your recent transactions will appear here...
      </div>
    )}
  </div>
);

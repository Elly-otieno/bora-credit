import React from 'react'
import Link from "next/link";

function Footer() {
  return (
    <footer className="mt-auto border-t border-[#f0f4f2] dark:border-gray-800 bg-white dark:bg-[#152e20] py-6">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm">
            © {new Date().getFullYear()} BoraCredit Inc. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link
              className="text-text-secondary-light dark:text-text-secondary-dark hover:text-text-main-light dark:hover:text-text-main-dark"
              href="#"
            >
              Privacy
            </Link>
            <Link
              className="text-text-secondary-light dark:text-text-secondary-dark hover:text-text-main-light dark:hover:text-text-main-dark"
              href="#"
            >
              Terms
            </Link>
          </div>
        </div>
      </footer>
  )
}

export default Footer
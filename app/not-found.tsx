import React from "react";
import Link from "next/link";
// import { Button } from "@/components/ui/button";
// import { AlertTriangle } from "lucide-react";

export const metadata = {
  title: "404 Error - Generous Circle",
};

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen font-display bg-background-light dark:bg-background-dark text-secondary-dark dark:text-white text-center p-4">
      <span className="material-symbols-outlined text-[22px]">Error</span>
      <h1 className="text-4xl font-bold mb-2">404 - Page Not Found</h1>
      <p className="text-lg mb-6">
        Oops! The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link href="/" className="text-secondary-dark dark:text-primary font-bold hover:underline">
        Go Back Home
      </Link>
    </div>
  );
}

export default NotFound;

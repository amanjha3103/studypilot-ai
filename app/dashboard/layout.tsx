import type { ReactNode } from "react";
import Link from "next/link";

type DashboardLayoutProps = {
  children: ReactNode;
};

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 px-6 py-5 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link href="/" className="text-xl font-bold">
            StudyPilot <span className="text-cyan-300">AI</span>
          </Link>

          <span className="text-sm text-slate-400">Student workspace</span>
        </div>
      </header>

      {children}
    </div>
  );
}
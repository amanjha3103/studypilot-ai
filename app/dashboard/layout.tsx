import Link from "next/link";
import type { ReactNode } from "react";
import SignOutButton from "./sign-out-button";

type DashboardLayoutProps = {
  children: ReactNode;
};

const navigationItems = [
  { label: "Overview", href: "/dashboard" },
  { label: "Subjects", href: "/dashboard/subjects" },
  { label: "Tasks", href: "/dashboard/tasks" },
  { label: "Focus timer", href: "/dashboard/focus" },
  { label: "AI planner", href: "/dashboard/planner" },
  { label: "Analytics", href: "/dashboard/analytics" },
];

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 px-6 py-5 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <Link href="/" className="text-xl font-bold">
            StudyPilot <span className="text-cyan-300">AI</span>
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/" className="text-xl font-bold">
            StudyPilot <span className="text-cyan-300">AI</span>
          </Link>

          <SignOutButton />
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl flex-col lg:flex-row">
        <aside className="border-b border-slate-800 p-6 lg:w-64 lg:border-b-0 lg:border-r">
          <nav aria-label="Dashboard navigation">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
              Workspace
            </p>

            <div className="flex gap-2 overflow-x-auto lg:flex-col">
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="whitespace-nowrap rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-slate-800 hover:text-cyan-300"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </aside>

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
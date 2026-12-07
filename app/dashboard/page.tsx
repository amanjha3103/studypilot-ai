import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
const summaryCards = [
  {
    label: "Study time this week",
    value: "0 hours",
    detail: "Start your first focus session",
  },
  {
    label: "Tasks completed",
    value: "0",
    detail: "No tasks completed yet",
  },
  {
    label: "Current streak",
    value: "0 days",
    detail: "Study consistently to build a streak",
  },
];

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="p-12 text-slate-300">
          Loading your dashboard...
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}

async function DashboardContent() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/sign-up");
  }
  return (
    <div className="px-6 py-12 sm:px-10 lg:px-12">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          Overview
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight">
          Your study dashboard
        </h1>

        <p className="mt-4 max-w-2xl text-slate-300">
          Welcome back. Here is a quick look at your current study progress.
        </p>
      </div>

      <section
        aria-label="Study summary"
        className="mt-10 grid gap-4 md:grid-cols-3"
      >
        {summaryCards.map((card) => (
          <article
            key={card.label}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
          >
            <p className="text-sm text-slate-400">{card.label}</p>
            <p className="mt-3 text-3xl font-bold text-cyan-300">
              {card.value}
            </p>
            <p className="mt-3 text-sm text-slate-400">{card.detail}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
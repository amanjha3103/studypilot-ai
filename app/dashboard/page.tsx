export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          StudyPilot AI
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight">
          Your study dashboard
        </h1>

        <p className="mt-4 max-w-2xl text-slate-300">
          Track your study plan, focus sessions, progress, and upcoming
          priorities from one place.
        </p>
      </div>
    </main>
  );
}
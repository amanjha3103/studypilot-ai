export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-24 sm:px-10 lg:px-16">
        <p className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          AI-powered study planning
        </p>

        <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
          Plan smarter. Study consistently. Learn better.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          StudyPilot AI helps students organize their syllabus, create
          personalized study plans, track progress, and improve weak topics.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <button className="rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300">
            Create your study plan
          </button>

          <button className="rounded-full border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300">
            Explore features
          </button>
        </div>
      </section>
    </main>
  );
}
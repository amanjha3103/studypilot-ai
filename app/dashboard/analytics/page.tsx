import { Suspense } from "react";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default function AnalyticsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-12 text-slate-300">
          Loading analytics...
        </div>
      }
    >
      <AnalyticsContent />
    </Suspense>
  );
}

async function AnalyticsContent() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/sign-in");
  }

  const [taskCount, completedTaskCount, studyTime] =
    await Promise.all([
      prisma.task.count({
        where: {
          userId: session.user.id,
        },
      }),

      prisma.task.count({
        where: {
          userId: session.user.id,
          status: "COMPLETED",
        },
      }),

      prisma.studySession.aggregate({
        where: {
          userId: session.user.id,
          status: "COMPLETED",
        },
        _sum: {
          durationSeconds: true,
        },
      }),
    ]);

  const totalStudyMinutes = Math.floor(
    (studyTime._sum.durationSeconds ?? 0) / 60,
  );

  return (
    <div className="px-6 py-12 sm:px-10 lg:px-12">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
        Progress insights
      </p>

      <h1 className="mt-4 text-4xl font-bold tracking-tight">
        Your analytics
      </h1>

      <p className="mt-4 text-slate-300">
        Understand your study activity and task completion.
      </p>

      <section className="mt-10 grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm text-slate-400">Total tasks</p>
          <p className="mt-3 text-3xl font-bold text-cyan-300">
            {taskCount}
          </p>
        </article>

        <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm text-slate-400">Completed tasks</p>
          <p className="mt-3 text-3xl font-bold text-cyan-300">
            {completedTaskCount}
          </p>
        </article>

        <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm text-slate-400">Study time</p>
          <p className="mt-3 text-3xl font-bold text-cyan-300">
            {totalStudyMinutes} min
          </p>
        </article>
      </section>
    </div>
  );
}
import { Suspense } from "react";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import SubjectForm from "./subject-form";
import Link from "next/link";

export default function SubjectsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-12 text-slate-300">
          Loading your subjects...
        </div>
      }
    >
      <SubjectsContent />
    </Suspense>
  );
}

async function SubjectsContent() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/sign-in");
  }

  const subjects = await prisma.subject.findMany({
    where: {
      userId: session.user.id,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="px-6 py-12 sm:px-10 lg:px-12">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
        Study organization
      </p>

      <h1 className="mt-4 text-4xl font-bold tracking-tight">Your subjects</h1>

      <p className="mt-4 text-slate-300">
        Organize the subjects you are preparing for.
      </p>
      <SubjectForm />
      {subjects.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-700 p-8 text-slate-400">
          You have not added any subjects yet.
        </div>
      ) : (
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {subjects.map((subject) => (
            <Link
              key={subject.id}
              href={`/dashboard/subjects/${subject.id}`}
              className="block rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-cyan-300"
            >
              <h2 className="text-xl font-semibold">{subject.name}</h2>

              {subject.description && (
                <p className="mt-3 text-slate-300">{subject.description}</p>
              )}

              <p className="mt-4 text-sm text-cyan-300">
                View topics →
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
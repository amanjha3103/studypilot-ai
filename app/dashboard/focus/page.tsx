import { Suspense } from "react";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import FocusTimer from "./focus-timer";

export default function FocusPage() {
  return (
    <Suspense
      fallback={
        <div className="p-12 text-slate-300">
          Loading focus timer...
        </div>
      }
    >
      <FocusContent />
    </Suspense>
  );
}

async function FocusContent() {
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
    select: {
      id: true,
      name: true,
    },
    orderBy: {
      name: "asc",
    },
  });

  return (
    <div className="px-6 py-12 sm:px-10 lg:px-12">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
        Focus mode
      </p>

      <h1 className="mt-4 text-4xl font-bold tracking-tight">
        Focus timer
      </h1>

      <p className="mt-4 text-slate-300">
        Record the time you spend studying.
      </p>

      <FocusTimer subjects={subjects} />
    </div>
  );
}
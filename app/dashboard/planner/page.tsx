import { Suspense } from "react";
import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import PlannerButton from "./planner-button";

export default function PlannerPage() {
  return (
    <Suspense
      fallback={
        <div className="p-12 text-slate-300">
          Loading planner...
        </div>
      }
    >
      <PlannerContent />
    </Suspense>
  );
}

async function PlannerContent() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/sign-in");
  }

  return (
    <div className="px-6 py-12 sm:px-10 lg:px-12">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
        AI study planner
      </p>

      <h1 className="mt-4 text-4xl font-bold tracking-tight">
        Generate a study plan
      </h1>

      <p className="mt-4 max-w-2xl text-slate-300">
        StudyPilot AI will review your subjects and topics and suggest
        realistic study tasks.
      </p>

      <PlannerButton />
    </div>
  );
}
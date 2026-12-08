import { Suspense } from "react";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import TaskForm from "./task-form";
import TaskStatusButton from "./task-status-button";


export default function TasksPage() {
  return (
    <Suspense
      fallback={
        <div className="p-12 text-slate-300">
          Loading your tasks...
        </div>
      }
    >
      <TasksContent />
    </Suspense>
  );
}

async function TasksContent() {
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

  const tasks = await prisma.task.findMany({
    where: {
      userId: session.user.id,
    },
    include: {
      subject: true,
      topic: true,
    },
    orderBy: {
      dueDate: "asc",
    },
  });

  return (
    <div className="px-6 py-12 sm:px-10 lg:px-12">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
        Study actions
      </p>

      <h1 className="mt-4 text-4xl font-bold tracking-tight">Your tasks</h1>

      <p className="mt-4 text-slate-300">
        Turn your study plan into clear, manageable actions.
      </p>

      <TaskForm subjects={subjects} />

      {tasks.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-700 p-8 text-slate-400">
          You have not created any tasks yet.
        </div>
      ) : (
        <div className="mt-10 space-y-4">
          {tasks.map((task) => (
            <article
              key={task.id}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row">
                <div>
                  <h2 className="text-xl font-semibold">{task.title}</h2>

                  <p className="mt-2 text-sm text-cyan-300">
                    {task.subject.name}
                    {task.topic ? ` · ${task.topic.name}` : ""}
                  </p>

                  {task.description && (
                    <p className="mt-3 text-slate-300">{task.description}</p>
                  )}
                </div>

                <span className="h-fit rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300">
                  {task.status}
                </span>
                <TaskStatusButton taskId={task.id} currentStatus={task.status} />
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
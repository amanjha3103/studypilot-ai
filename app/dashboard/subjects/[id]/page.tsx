import { Suspense } from "react";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import TopicForm from "./topic-form";

type SubjectPageProps = {
  params: Promise<{ id: string }>;
};

export default function SubjectPage(props: SubjectPageProps) {
  return (
    <Suspense
      fallback={
        <div className="p-12 text-slate-300">
          Loading subject...
        </div>
      }
    >
      <SubjectContent params={props.params} />
    </Suspense>
  );
}

async function SubjectContent({
  params,
}: SubjectPageProps) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/sign-in");
  }

  const { id } = await params;

  const subject = await prisma.subject.findFirst({
    where: {
      id,
      userId: session.user.id,
    },
    include: {
      topics: {
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });

  if (!subject) {
    notFound();
  }

  return (
    <div className="px-6 py-12 sm:px-10 lg:px-12">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
        Subject details
      </p>

      <h1 className="mt-4 text-4xl font-bold tracking-tight">
        {subject.name}
      </h1>

      {subject.description && (
        <p className="mt-4 max-w-2xl text-slate-300">
          {subject.description}
        </p>
      )}
      
      <TopicForm subjectId={subject.id} />
      
      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Topics</h2>

        {subject.topics.length === 0 ? (
          <p className="mt-4 text-slate-400">
            No topics have been added yet.
          </p>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {subject.topics.map((topic) => (
              <article
                key={topic.id}
                className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
              >
                <h3 className="text-lg font-semibold">{topic.name}</h3>
                <p className="mt-2 text-sm text-slate-400">
                  Difficulty: {topic.difficulty}/5
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
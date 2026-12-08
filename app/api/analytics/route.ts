import { NextResponse } from "next/server";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { headers } from "next/headers";

export async function GET() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.json(
      { error: "Authentication required" },
      { status: 401 },
    );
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

  return NextResponse.json({
    taskCount,
    completedTaskCount,
    totalStudySeconds: studyTime._sum.durationSeconds ?? 0,
  });
}
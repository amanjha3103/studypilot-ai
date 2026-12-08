import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { headers } from "next/headers";

type TaskRouteProps = {
  params: Promise<{ id: string }>;
};

const updateTaskSchema = z.object({
  status: z.enum(["PENDING", "IN_PROGRESS", "COMPLETED", "SKIPPED"]),
});

export async function PATCH(
  request: Request,
  { params }: TaskRouteProps,
) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.json(
      { error: "Authentication required" },
      { status: 401 },
    );
  }

  const { id } = await params;
  const body = await request.json();
  const result = updateTaskSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid task status" },
      { status: 400 },
    );
  }

  const task = await prisma.task.findFirst({
    where: {
      id,
      userId: session.user.id,
    },
  });

  if (!task) {
    return NextResponse.json(
      { error: "Task not found" },
      { status: 404 },
    );
  }

  const updatedTask = await prisma.task.update({
    where: {
      id: task.id,
    },
    data: {
      status: result.data.status,
    },
  });

  return NextResponse.json({ task: updatedTask });
}
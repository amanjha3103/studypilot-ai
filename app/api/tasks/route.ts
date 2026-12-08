import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { headers } from "next/headers";

const taskSchema = z.object({
  subjectId: z.string().min(1),
  topicId: z.string().min(1).optional(),
  title: z.string().trim().min(1).max(200),
  description: z.string().trim().max(1000).optional(),
  dueDate: z.string().datetime().optional(),
  durationMinutes: z.number().int().positive().max(1440).optional(),
  priority: z.number().int().min(1).max(5).default(3),
});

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

  const tasks = await prisma.task.findMany({
    where: {
      userId: session.user.id,
    },
    orderBy: {
      dueDate: "asc",
    },
  });

  return NextResponse.json({ tasks });
}

export async function POST(request: Request) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.json(
      { error: "Authentication required" },
      { status: 401 },
    );
  }

  const body = await request.json();
  const result = taskSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid task data" },
      { status: 400 },
    );
  }

  const subject = await prisma.subject.findFirst({
    where: {
      id: result.data.subjectId,
      userId: session.user.id,
    },
  });

  if (!subject) {
    return NextResponse.json(
      { error: "Subject not found" },
      { status: 404 },
    );
  }

  if (result.data.topicId) {
    const topic = await prisma.topic.findFirst({
      where: {
        id: result.data.topicId,
        subjectId: subject.id,
      },
    });

    if (!topic) {
      return NextResponse.json(
        { error: "Topic not found for this subject" },
        { status: 404 },
      );
    }
  }

  const task = await prisma.task.create({
    data: {
      userId: session.user.id,
      subjectId: subject.id,
      topicId: result.data.topicId,
      title: result.data.title,
      description: result.data.description || null,
      dueDate: result.data.dueDate
        ? new Date(result.data.dueDate)
        : null,
      durationMinutes: result.data.durationMinutes,
      priority: result.data.priority,
    },
  });

  return NextResponse.json({ task }, { status: 201 });
}
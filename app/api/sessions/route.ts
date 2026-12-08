import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { headers } from "next/headers";

const startSessionSchema = z.object({
  subjectId: z.string().min(1),
  taskId: z.string().min(1).optional(),
});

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
  const result = startSessionSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid session data" },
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

  if (result.data.taskId) {
    const task = await prisma.task.findFirst({
      where: {
        id: result.data.taskId,
        userId: session.user.id,
        subjectId: subject.id,
      },
    });

    if (!task) {
      return NextResponse.json(
        { error: "Task not found for this subject" },
        { status: 404 },
      );
    }
  }

  const activeSession = await prisma.studySession.findFirst({
    where: {
      userId: session.user.id,
      status: "ACTIVE",
    },
  });

  if (activeSession) {
    return NextResponse.json(
      { error: "You already have an active study session" },
      { status: 409 },
    );
  }

  const studySession = await prisma.studySession.create({
    data: {
      userId: session.user.id,
      subjectId: subject.id,
      taskId: result.data.taskId,
    },
  });

  return NextResponse.json({ studySession }, { status: 201 });
}

const completeSessionSchema = z.object({
  sessionId: z.string().min(1),
  durationSeconds: z.number().int().positive(),
  notes: z.string().trim().max(1000).optional(),
});

export async function PATCH(request: Request) {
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
  const result = completeSessionSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid completion data" },
      { status: 400 },
    );
  }

  const activeSession = await prisma.studySession.findFirst({
    where: {
      id: result.data.sessionId,
      userId: session.user.id,
      status: "ACTIVE",
    },
  });

  if (!activeSession) {
    return NextResponse.json(
      { error: "Active study session not found" },
      { status: 404 },
    );
  }

  const completedSession = await prisma.studySession.update({
    where: {
      id: activeSession.id,
    },
    data: {
      status: "COMPLETED",
      endedAt: new Date(),
      durationSeconds: result.data.durationSeconds,
      notes: result.data.notes || null,
    },
  });

  return NextResponse.json({
    studySession: completedSession,
  });
}
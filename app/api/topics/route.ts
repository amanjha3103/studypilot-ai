import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { headers } from "next/headers";

const topicSchema = z.object({
  subjectId: z.string().min(1),
  name: z.string().trim().min(1).max(150),
  difficulty: z.number().int().min(1).max(5),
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
  const result = topicSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid topic data" },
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

  const topic = await prisma.topic.create({
    data: {
      subjectId: subject.id,
      name: result.data.name,
      difficulty: result.data.difficulty,
    },
  });

  return NextResponse.json({ topic }, { status: 201 });
}

import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { headers } from "next/headers";

const subjectSchema = z.object({
  name: z.string().trim().min(1).max(100),
  description: z.string().trim().max(500).optional(),
  examDate: z.string().datetime().optional(),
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
  const result = subjectSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid subject data" },
      { status: 400 },
    );
  }

  const subject = await prisma.subject.create({
    data: {
      name: result.data.name,
      description: result.data.description || null,
      examDate: result.data.examDate
        ? new Date(result.data.examDate)
        : null,
      userId: session.user.id,
    },
  });

  return NextResponse.json({ subject }, { status: 201 });
}
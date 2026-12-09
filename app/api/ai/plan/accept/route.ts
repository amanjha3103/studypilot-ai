import { NextResponse } from "next/server";
import { z } from "zod";
import { headers } from "next/headers";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";

const acceptedPlanSchema = z.object({
  recommendations: z.array(
    z.object({
      subjectId: z.string().min(1),
      topicId: z.string().nullable(),
      title: z.string().trim().min(1).max(200),
      durationMinutes: z.number().int().min(15).max(240),
      priority: z.number().int().min(1).max(5),
    }),
  ),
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
  const result = acceptedPlanSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid plan data" },
      { status: 400 },
    );
  }

  const subjectIds = [
    ...new Set(
      result.data.recommendations.map(
        (recommendation) => recommendation.subjectId,
      ),
    ),
  ];

  const subjects = await prisma.subject.findMany({
    where: {
      id: {
        in: subjectIds,
      },
      userId: session.user.id,
    },
    include: {
      topics: true,
    },
  });

  if (subjects.length !== subjectIds.length) {
    return NextResponse.json(
      { error: "One or more subjects are invalid" },
      { status: 400 },
    );
  }

  const validTopicIds = new Set(
    subjects.flatMap((subject) =>
      subject.topics.map((topic) => topic.id),
    ),
  );

  const hasInvalidTopic = result.data.recommendations.some(
    (recommendation) =>
      recommendation.topicId !== null &&
      !validTopicIds.has(recommendation.topicId),
  );

  if (hasInvalidTopic) {
    return NextResponse.json(
      { error: "One or more topics are invalid" },
      { status: 400 },
    );
  }

  const tasks = await prisma.$transaction(
    result.data.recommendations.map((recommendation) =>
      prisma.task.create({
        data: {
          userId: session.user.id,
          subjectId: recommendation.subjectId,
          topicId: recommendation.topicId,
          title: recommendation.title,
          durationMinutes: recommendation.durationMinutes,
          priority: recommendation.priority,
        },
      }),
    ),
  );

  return NextResponse.json({ tasks }, { status: 201 });
}
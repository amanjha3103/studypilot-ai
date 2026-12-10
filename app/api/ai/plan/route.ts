import { google } from "@ai-sdk/google";
import { generateText, Output } from "ai";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";

const planOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      subjectId: z.string(),
      topicId: z.string().nullable(),
      title: z.string(),
      durationMinutes: z.number().int().min(15).max(240),
      priority: z.number().int().min(1).max(5),
      reason: z.string(),
    }),
  ),
});

export async function POST() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.json(
      { error: "Authentication required" },
      { status: 401 },
    );
  }

  const subjects = await prisma.subject.findMany({
    where: {
      userId: session.user.id,
    },
    include: {
      topics: true,
    },
  });

  const onboardingProfile = await prisma.onboardingProfile.findUnique({
  where: {
    userId: session.user.id,
  },
});

  if (subjects.length === 0) {
    return NextResponse.json(
      { error: "Add at least one subject before generating a plan." },
      { status: 400 },
    );
  }

  const context = {
  studyPreferences: {
    dailyStudyMinutes: onboardingProfile?.dailyStudyMinutes ?? 60,
    preferredStudyStyle:
      onboardingProfile?.preferredStudyStyle ?? "Focused sessions",
    timezone: onboardingProfile?.timezone ?? "UTC",
  },
  subjects: subjects.map((subject) => ({
    subjectId: subject.id,
    subjectName: subject.name,
    examDate: subject.examDate?.toISOString() ?? null,
    topics: subject.topics.map((topic) => ({
      topicId: topic.id,
      name: topic.name,
      difficulty: topic.difficulty,
      completed: topic.completed,
    })),
    })),
};

  const result = await generateText({
    model: google("gemini-3.5-flash-lite"),
    output: Output.object({
      schema: planOutputSchema,
    }),
    system:
      "You are a careful study-planning assistant. Recommend realistic study tasks. Only use subjectId and topicId values supplied in the student context.",
    prompt: `Create a short personalized study plan from this student context: ${JSON.stringify(context, null, 2)}
            Respect the student's daily study minutes and preferred study style. Prioritize difficult and incomplete topics. Do not invent IDs.`,
    });

  const plan = result.output;

  const validSubjectIds = new Set(subjects.map((subject) => subject.id));
  const validTopicIds = new Set(
    subjects.flatMap((subject) =>
      subject.topics.map((topic) => topic.id),
    ),
  );

  const safeRecommendations = plan.recommendations.filter(
    (recommendation) =>
      validSubjectIds.has(recommendation.subjectId) &&
      (recommendation.topicId === null ||
        validTopicIds.has(recommendation.topicId)),
  );

  return NextResponse.json({
    recommendations: safeRecommendations,
  });
}
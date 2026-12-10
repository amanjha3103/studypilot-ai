import { NextResponse } from "next/server";
import { z } from "zod";
import { headers } from "next/headers";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";

const onboardingSchema = z.object({
  dailyStudyMinutes: z.number().int().min(15).max(720),
  preferredStudyStyle: z.string().trim().max(100).optional(),
  timezone: z.string().trim().max(100).optional(),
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
  const result = onboardingSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid onboarding data" },
      { status: 400 },
    );
  }

  const profile = await prisma.onboardingProfile.upsert({
    where: {
      userId: session.user.id,
    },
    update: {
      dailyStudyMinutes: result.data.dailyStudyMinutes,
      preferredStudyStyle: result.data.preferredStudyStyle || null,
      timezone: result.data.timezone || null,
    },
    create: {
      userId: session.user.id,
      dailyStudyMinutes: result.data.dailyStudyMinutes,
      preferredStudyStyle: result.data.preferredStudyStyle || null,
      timezone: result.data.timezone || null,
    },
  });

  return NextResponse.json({ profile }, { status: 200 });
}
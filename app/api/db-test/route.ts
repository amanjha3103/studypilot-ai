import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function GET() {
  const userCount = await prisma.user.count();

  return NextResponse.json({
    connected: true,
    userCount,
  });
}

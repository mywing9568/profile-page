import { NextResponse } from "next/server";
import { getAllResponses } from "@/lib/db";

export async function GET() {
  const responses = getAllResponses();
  return NextResponse.json({ responses });
}

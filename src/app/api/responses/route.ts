import { NextRequest, NextResponse } from "next/server";
import { insertResponse } from "@/lib/db";

function isValidRating(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= 5;
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);

  if (!body) {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  const { satisfaction, understanding, applicability, bestPart, wantedTopic, name, organization, contact, email } = body;

  if (!isValidRating(satisfaction) || !isValidRating(understanding) || !isValidRating(applicability)) {
    return NextResponse.json(
      { error: "만족도 문항(1~5)을 모두 선택해 주세요." },
      { status: 400 }
    );
  }

  insertResponse({
    satisfaction,
    understanding,
    applicability,
    bestPart: typeof bestPart === "string" ? bestPart.slice(0, 2000) : "",
    wantedTopic: typeof wantedTopic === "string" ? wantedTopic.slice(0, 2000) : "",
    name: typeof name === "string" ? name.slice(0, 200) : "",
    organization: typeof organization === "string" ? organization.slice(0, 200) : "",
    contact: typeof contact === "string" ? contact.slice(0, 200) : "",
    email: typeof email === "string" ? email.slice(0, 200) : "",
  });

  return NextResponse.json({ ok: true });
}

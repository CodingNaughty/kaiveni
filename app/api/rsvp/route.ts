import { NextResponse } from "next/server";
import { weddingRsvps } from "@/lib/db/schema";
import { db } from "@/lib/db";

export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 8_192) {
    return NextResponse.json({ error: "Your message is too long. Please shorten it and try again." }, { status: 413 });
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please check your RSVP details and try again." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Please check your RSVP details and try again." }, { status: 400 });
  }

  const input = body as Record<string, unknown>;
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  const attendance = input.attendance;
  const guestCount = Number(input.guests);
  const message = typeof input.message === "string" ? input.message.trim() : "";

  if (
    name.length < 2 || name.length > 100 ||
    email.length > 254 || !emailPattern.test(email) ||
    (attendance !== "joyfully-accepts" && attendance !== "regretfully-declines") ||
    !Number.isInteger(guestCount) || guestCount < 1 || guestCount > 6 ||
    message.length > 500
  ) {
    return NextResponse.json({ error: "Please check your RSVP details and try again." }, { status: 400 });
  }

  try {
    await db.insert(weddingRsvps).values({ name, email, attendance, guestCount, message });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "We could not save your RSVP just now. Please try again." }, { status: 503 });
  }
}

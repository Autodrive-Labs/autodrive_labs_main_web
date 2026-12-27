import { NextResponse } from "next/server";
import { saveSignup } from "@/lib/waitlist-sheet";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254;

export async function POST(request: Request) {
  let email = "";

  try {
    const body = (await request.json()) as { email?: unknown };
    email = typeof body.email === "string" ? body.email.trim() : "";
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  if (email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid business email address." },
      { status: 400 }
    );
  }

  try {
    await saveSignup(email);
  } catch (error) {
    // Never report success for a signup that was not saved.
    console.error("Waitlist signup was not saved:", error);
    return NextResponse.json(
      { error: "We couldn't add you just now. Please try again in a minute." },
      { status: 502 }
    );
  }

  return NextResponse.json({
    message: "Thanks! You're on the AutoDrive Labs early-access waitlist.",
  });
}

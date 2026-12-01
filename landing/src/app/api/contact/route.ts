import { NextResponse } from "next/server";
import { submitContact } from "@/lib/contact-delivery";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Richiesta non valida. Riprova." }, { status: 400 });
  }
  const result = await submitContact(payload);
  if (result.kind === "error") {
    const { message, field, status } = result;
    return NextResponse.json({ error: message, field }, { status });
  }
  return NextResponse.json({ status: "sent" });
}

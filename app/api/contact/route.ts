import { NextResponse } from "next/server";

export const runtime = "nodejs";

interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

function isValidPayload(body: unknown): body is ContactPayload {
  if (typeof body !== "object" || body === null) return false;
  const b = body as Record<string, unknown>;
  return (
    typeof b.name === "string" &&
    b.name.trim().length > 1 &&
    typeof b.email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email) &&
    typeof b.message === "string" &&
    b.message.trim().length > 9
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!isValidPayload(body)) {
    return NextResponse.json(
      { error: "Name, a valid email, and a message of at least 10 characters are required." },
      { status: 422 }
    );
  }

  // ---------------------------------------------------------------------
  // This validates and accepts the submission, but does not send email yet
  // — that needs a provider + API key, which can't live in this codebase.
  // To wire it up for real, pick one:
  //
  //   Resend (recommended, simplest):
  //     npm install resend
  //     const resend = new Resend(process.env.RESEND_API_KEY);
  //     await resend.emails.send({
  //       from: "portfolio@yourdomain.com",
  //       to: "prayagbhimani79@gmail.com",
  //       subject: `New message from ${body.name}`,
  //       text: body.message,
  //       replyTo: body.email,
  //     });
  //
  //   Or Nodemailer with an SMTP account (e.g. Gmail app password) —
  //   see https://nodemailer.com/about/ for setup.
  //
  // Either way, store the API key / SMTP credentials in `.env.local`
  // (never commit them) and read them via process.env here.
  // ---------------------------------------------------------------------

  return NextResponse.json({ ok: true });
}

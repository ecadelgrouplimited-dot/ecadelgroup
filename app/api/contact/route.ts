import { randomUUID } from "node:crypto";
import { after, NextResponse } from "next/server";
import { TYPES, notifyTeam, thankSender, type Enquiry } from "@/lib/mail";
import { append, tooMany } from "@/lib/store";
import { GOOGLE_COPY } from "@/lib/translated";

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// The form also works on Google's translated copy of the site, and nowhere else.
const allow = (response: NextResponse) => {
  response.headers.set("Access-Control-Allow-Origin", GOOGLE_COPY);
  response.headers.set("Access-Control-Allow-Headers", "Content-Type");
  response.headers.set("Vary", "Origin");
  return response;
};

export const OPTIONS = () => allow(new NextResponse(null, { status: 204 }));
export const POST = async (request: Request) => allow(await receive(request));

/**
 * An enquiry is written down first and emailed second, so a mail fault can never lose one.
 * Read them on the server with: npm run enquiries
 */
async function receive(request: Request) {
  if (tooMany(request, "contact", 6, 10)) return NextResponse.json({ error: "Too many messages" }, { status: 429 });

  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Unreadable request" }, { status: 400 }); }
  if (typeof body !== "object" || body === null) return NextResponse.json({ error: "Unreadable request" }, { status: 400 });

  const enquiry: Enquiry = {
    name: text(body.name, 120).replace(/[\r\n]+/g, " "),
    org: text(body.org, 160).replace(/[\r\n]+/g, " "),
    email: text(body.email, 200),
    type: Object.hasOwn(TYPES, String(body.type)) ? String(body.type) : "other",
    message: text(body.message, 8000),
  };
  if (!enquiry.name || !enquiry.message || !/^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/.test(enquiry.email)) {
    return NextResponse.json({ error: "Missing or invalid fields" }, { status: 400 });
  }

  // People never see this field. Suspected robots are kept for checking, not emailed.
  const suspect = text(body.website, 200) !== "";
  const id = randomUUID();
  let stored = true;
  try {
    await append("enquiries.jsonl", { id, at: new Date().toISOString(), ...enquiry, ...(suspect && { suspect }) });
  } catch (err) {
    stored = false;
    console.error("Enquiry could not be stored.", (err as Error).message);
  }
  if (suspect) return NextResponse.json({ success: true });

  const deliver = async () => {
    const sent = await notifyTeam(enquiry);
    if (stored) await append("enquiries-sent.jsonl", { id, at: new Date().toISOString(), sent }).catch(() => {});
    if (sent === "mailbox") await thankSender(enquiry).catch((err) => console.error("Receipt not sent.", err.message));
    return sent;
  };
  if (stored) { after(deliver); return NextResponse.json({ success: true }); }
  return (await deliver()) ? NextResponse.json({ success: true }) : NextResponse.json({ error: "Failed to send" }, { status: 500 });
}

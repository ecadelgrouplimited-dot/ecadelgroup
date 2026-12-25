import nodemailer from "nodemailer";
import { SITE } from "./site";

export type Enquiry = { name: string; org: string; email: string; type: string; message: string };

export const TYPES: Record<string, string> = {
  services: "Services", partnership: "Partnership", government: "Government and civic",
  investment: "Investment", media: "Media", research: "Research", other: "General",
};

const TEAM = process.env.ENQUIRY_TO ?? SITE.email;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const lines = (s: string) => esc(s).replace(/\n/g, "<br>");

const mailbox = () => nodemailer.createTransport({
  host: process.env.SMTP_HOST ?? "smtp.hostinger.com",
  port: Number(process.env.SMTP_PORT ?? 465),
  secure: Number(process.env.SMTP_PORT ?? 465) === 465,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 15_000,
});

const frame = (body: string) => `<!doctype html><html lang="en"><body style="margin:0;background:#F1EDE4;padding:32px 16px;font-family:Helvetica,Arial,sans-serif;color:#16151A">
<table role="presentation" align="center" width="100%" style="max-width:600px;background:#fff;border-top:4px solid #C8A96E"><tr><td style="padding:32px;font-size:16px;line-height:1.6">${body}
<p style="margin:32px 0 0;padding-top:20px;border-top:1px solid #E3DCCB;font-size:14px;color:#55514A">${SITE.legalName}, Kampala, Uganda<br><a href="${SITE.url}" style="color:#7D5B1C">ecadelgroup.com</a></p></td></tr></table></body></html>`;

const forTeam = (e: Enquiry) => {
  const label = TYPES[e.type] ?? TYPES.other;
  return {
    to: TEAM,
    replyTo: e.email,
    subject: `[Website: ${label}] ${e.name}, ${e.org || "no organisation given"}`.replace(/[\r\n]+/g, " "),
    text: `Name: ${e.name}\nOrganisation: ${e.org || "-"}\nEmail: ${e.email}\nAbout: ${label}\n\n${e.message}\n\nReply to this email to answer them.`,
    html: frame(`<h1 style="margin:0 0 4px;font-size:24px">${esc(e.name)}</h1><p style="margin:0 0 20px">${esc(e.org || "No organisation given")}<br><a href="mailto:${esc(e.email)}" style="color:#7D5B1C">${esc(e.email)}</a><br>About: ${label}</p><p style="margin:0;padding:16px 20px;background:#F7F4EC">${lines(e.message)}</p><p style="margin:20px 0 0">Reply to this email to answer them.</p>`),
  };
};

/** Tells the team. If the mailbox refuses us, the server's own mailer carries the notice instead. */
export async function notifyTeam(e: Enquiry) {
  const message = forTeam(e);
  try {
    await mailbox().sendMail({ from: `"${SITE.name} website" <${process.env.SMTP_USER}>`, ...message });
    return "mailbox";
  } catch (err) {
    console.error("Enquiry notice: the mailbox failed.", (err as Error).message);
  }
  if (!process.env.FALLBACK_FROM) return null;
  try {
    await nodemailer.createTransport({ host: "127.0.0.1", port: 25, secure: false, ignoreTLS: true, connectionTimeout: 5000 })
      .sendMail({ from: `"${SITE.name} website" <${process.env.FALLBACK_FROM}>`, ...message });
    return "server";
  } catch (err) {
    console.error("Enquiry notice: the server mailer failed too.", (err as Error).message);
    return null;
  }
}

/** The receipt for the sender. It never decides whether an enquiry counts as received. */
export async function thankSender(e: Enquiry) {
  await mailbox().sendMail({
    from: `"${SITE.name}" <${process.env.SMTP_USER}>`,
    to: e.email,
    subject: "We have your message",
    text: `Hello ${e.name},\n\nThank you for writing to ${SITE.name}. A person will read your message and reply within 24 hours.\n\nIf it is urgent, WhatsApp us on ${SITE.whatsapp.display}.`,
    html: frame(`<p style="margin:0 0 16px">Hello ${esc(e.name)},</p><p style="margin:0 0 16px">Thank you for writing to ${SITE.name}. A person will read your message and reply within 24 hours.</p><p style="margin:0">If it is urgent, <a href="https://wa.me/${SITE.whatsapp.number}" style="color:#7D5B1C">WhatsApp us on ${SITE.whatsapp.display}</a>.</p>`),
  });
}

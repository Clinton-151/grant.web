"use server";

import { contactSchema, type ContactValues } from "@/lib/validation";
import { site } from "@/lib/content";

type Result = { ok: boolean; message: string };

export async function sendEnquiry(input: ContactValues): Promise<Result> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, message: "Please check the form and try again." };
  }
  const d = parsed.data;

  // Honeypot: bots fill this in. Pretend success and send nothing.
  if (d.website && d.website.length > 0) {
    return { ok: true, message: "Thank you." };
  }

  const to = process.env.CONTACT_EMAIL || site.email;

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${to}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: site.url,
        Referer: `${site.url}/contact`,
      },
      body: JSON.stringify({
        _subject: `New enquiry from ${d.fullName} (${d.organisation})`,
        _template: "table",
        _captcha: "false",
        Name: d.fullName,
        email: d.email,
        Organisation: d.organisation,
        "Organisation type": d.orgType,
        Sector: d.sector,
        "Nature of enquiry": d.enquiry,
        "Project description": d.description,
        "Funding required": d.funding,
        "Preferred contact method": d.method,
      }),
      cache: "no-store",
    });

    const data = await res.json().catch(() => null);
    const success =
      res.ok && data && (data.success === true || data.success === "true");

    if (success) {
      return { ok: true, message: "Thank you. Your enquiry has been sent." };
    }
    return {
      ok: false,
      message: `Your message could not be delivered. Please try again, or email ${site.email} directly.`,
    };
  } catch {
    return {
      ok: false,
      message: `Your message could not be sent. Please try again, or email ${site.email} directly.`,
    };
  }
}
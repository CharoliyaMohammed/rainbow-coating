import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import os from "os";
import path from "path";
import { siteConfig } from "@/config/site";

interface InquiryPayload {
  name: string;
  phone: string;
  email: string;
  company?: string;
  service?: string;
  ralCode?: string;
  message: string;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

async function persistInquiryBestEffort(record: Record<string, unknown>) {
  const baseDir =
    process.env.VERCEL === "1"
      ? path.join(os.tmpdir(), "rainbow-coating-data")
      : path.join(process.cwd(), ".data");

  try {
    const filePath = path.join(baseDir, "inquiries.json");
    await fs.mkdir(baseDir, { recursive: true });

    let existing: unknown[] = [];
    try {
      const raw = await fs.readFile(filePath, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }

    existing.unshift(record);
    await fs.writeFile(
      filePath,
      JSON.stringify(existing.slice(0, 500), null, 2),
      "utf-8"
    );
  } catch (err) {
    console.warn("[inquiry] Local persistence skipped:", err);
  }
}

async function sendEmailIfConfigured(record: {
  id: string;
  name: string;
  phone: string;
  email: string;
  company: string;
  service: string;
  ralCode: string;
  message: string;
  createdAt: string;
}) {
  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) return;

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || "Rainbow Coating <onboarding@resend.dev>",
        to: [siteConfig.email],
        reply_to: record.email,
        subject: `[${record.id}] New Coating Inquiry: ${record.service}`,
        text: [
          `Reference ID: ${record.id}`,
          `Name: ${record.name}`,
          `Phone: ${record.phone}`,
          `Email: ${record.email}`,
          `Company: ${record.company || "N/A"}`,
          `Service: ${record.service}`,
          `RAL Shade: ${record.ralCode || "N/A"}`,
          `Message:\n${record.message}`,
          `Submitted At: ${record.createdAt}`,
        ].join("\n"),
      }),
    });
  } catch (err) {
    console.error("[inquiry] Resend email error:", err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<InquiryPayload>;

    const name = (body.name ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const email = (body.email ?? "").trim();
    const company = (body.company ?? "").trim();
    const service = (body.service ?? "General Powder Coating Inquiry").trim();
    const ralCode = (body.ralCode ?? "").trim();
    const message = (body.message ?? "").trim();

    const errors: Record<string, string> = {};
    if (name.length < 2) errors.name = "Please enter your full name.";
    if (!isValidPhone(phone)) errors.phone = "Please enter a valid phone number.";
    if (!isValidEmail(email)) errors.email = "Please enter a valid email address.";
    if (message.length < 5) errors.message = "Please describe your coating requirement.";

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { ok: false, error: "Validation failed", errors },
        { status: 400 }
      );
    }

    const record = {
      id: `INQ-${Date.now().toString(36).toUpperCase()}`,
      name,
      phone,
      email,
      company,
      service,
      ralCode,
      message,
      createdAt: new Date().toISOString(),
    };

    console.info("[inquiry] Received:", JSON.stringify(record));
    await persistInquiryBestEffort(record);
    await sendEmailIfConfigured(record);

    return NextResponse.json(
      {
        ok: true,
        id: record.id,
        message:
          "Thank you! Your inquiry has been received. Our technical team will contact you shortly.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}

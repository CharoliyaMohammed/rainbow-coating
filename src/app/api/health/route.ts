import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

export async function GET() {
  return NextResponse.json({
    status: "healthy",
    service: siteConfig.name,
    timestamp: new Date().toISOString(),
  });
}

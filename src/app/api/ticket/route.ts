import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const paymentMethod = formData.get("paymentMethod") as string;
    const file = formData.get("screenshot") as File | null;

    if (!name || !email || !phone) {
      return NextResponse.json(
        { success: false, error: "Name, email, and phone are required." },
        { status: 400 }
      );
    }

    // Convert screenshot to base64 if provided
    let screenshot = "";
    let screenshotName = "";
    let screenshotMime = "";

    if (file && file.size > 0) {
      const buffer = await file.arrayBuffer();
      screenshot = Buffer.from(buffer).toString("base64");
      screenshotName = `ticket_${Date.now()}_${file.name}`;
      screenshotMime = file.type;
    }

    const scriptUrl = process.env.GOOGLE_SCRIPT_URL;

    if (!scriptUrl || scriptUrl.includes("YOUR_DEPLOYMENT_ID")) {
      // Dev mode — just log and return success
      console.log("[DEV] Ticket submission:", { name, email, phone, paymentMethod, hasScreenshot: !!screenshot });
      return NextResponse.json({
        success: true,
        message: "Ticket registered (dev mode — Google Sheets not configured yet).",
        dev: true,
      });
    }

    // Send to Google Apps Script
    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "ticket",
        name,
        email,
        phone,
        paymentMethod: paymentMethod || "UPI",
        screenshot,
        screenshotName,
        screenshotMime,
      }),
    });

    const result = await response.json();

    if (result.success) {
      return NextResponse.json({ success: true, message: "Ticket registration saved!" });
    } else {
      return NextResponse.json(
        { success: false, error: result.error || "Failed to save to Google Sheets." },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Ticket API error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error." },
      { status: 500 }
    );
  }
}

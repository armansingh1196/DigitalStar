import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();

    const { companyName, contactPerson, email, phone, package: pkg } = data;

    if (!companyName || !contactPerson || !email || !phone) {
      return NextResponse.json(
        { success: false, error: "All fields are required." },
        { status: 400 }
      );
    }

    const scriptUrl = process.env.GOOGLE_SCRIPT_URL;

    if (!scriptUrl || scriptUrl.includes("YOUR_DEPLOYMENT_ID")) {
      // Dev mode
      console.log("[DEV] Sponsor enquiry:", { companyName, contactPerson, email, phone, package: pkg });
      return NextResponse.json({
        success: true,
        message: "Sponsorship enquiry saved (dev mode — Google Sheets not configured yet).",
        dev: true,
      });
    }

    // Send to Google Apps Script
    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "sponsor",
        companyName,
        contactPerson,
        email,
        phone,
        package: pkg || "Not selected",
      }),
    });

    const result = await response.json();

    if (result.success) {
      return NextResponse.json({ success: true, message: "Sponsorship enquiry saved!" });
    } else {
      return NextResponse.json(
        { success: false, error: result.error || "Failed to save to Google Sheets." },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Sponsor API error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error." },
      { status: 500 }
    );
  }
}

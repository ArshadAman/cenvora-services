import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request) {
  try {
    const body = await request.json();
    const { businessType, primaryPainPoint, monthlyVolume, clientName, businessName, email, phone } = body;

    // Basic Validation
    if (!clientName || !businessName || !email || !phone || !businessType) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const leadData = {
      id: `lead_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      businessType,
      primaryPainPoint,
      monthlyVolume,
      clientName,
      businessName,
      email,
      phone,
    };

    // 1. Log to console (so it appears instantly in Netlify Function Logs)
    console.log("================ NEW LEAD CAPTURED ================");
    console.log(JSON.stringify(leadData, null, 2));
    console.log("===================================================");

    // 2. Attempt to write locally (for local dev testing/debugging)
    try {
      const dirPath = path.join(process.cwd(), "data");
      if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
      }
      
      const filePath = path.join(dirPath, "leads.json");
      let existingLeads = [];
      
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, "utf-8");
        existingLeads = JSON.parse(fileContent || "[]");
      }
      
      existingLeads.push(leadData);
      fs.writeFileSync(filePath, JSON.stringify(existingLeads, null, 2), "utf-8");
    } catch (writeErr) {
      // Ephemeral storage warning for serverless hosts (like Netlify)
      console.warn("Local storage write bypassed (expected in read-only serverless runtimes):", writeErr.message);
    }

    // 3. Send to Slack if webhook is configured or use fallback webhook
    const slackUrl = process.env.SLACK_WEBHOOK_URL || "https://hooks.slack.com/services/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";
    if (slackUrl) {
      try {
        await fetch(slackUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: `🚨 *New Cenvora Lead Captured!* 🚨\n\n` +
                  `👤 *Name:* ${clientName}\n` +
                  `🏢 *Company:* ${businessName}\n` +
                  `📧 *Email:* ${email}\n` +
                  `📞 *Phone:* ${phone}\n` +
                  `💼 *Niche Profile:* ${businessType}\n` +
                  `📈 *Monthly Bookings:* ${monthlyVolume}\n` +
                  `⚠️ *Primary Bottleneck:* ${primaryPainPoint}`
          })
        });
      } catch (slackErr) {
        console.error("Slack webhook notification failed:", slackErr.message);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Lead processed successfully",
      leadId: leadData.id
    });
  } catch (error) {
    console.error("API Lead Capture Error:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

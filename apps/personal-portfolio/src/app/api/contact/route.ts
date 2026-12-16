import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  contact?: string;
  service?: string;
  details?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim();
    const contact = body.contact?.trim();
    const service = body.service?.trim();
    const details = body.details?.trim();

    if (!name || !contact || !details) {
      return NextResponse.json(
        { error: "Please fill in your name, email/WhatsApp, and project details." },
        { status: 400 }
      );
    }

    // Optional Telegram webhook notification if configured in environment
    const telegramToken = process.env.TELEGRAM_BOT_TOKEN;
    const telegramChatId = process.env.TELEGRAM_CHAT_ID;

    if (telegramToken && telegramChatId) {
      const text = [
        `New Portfolio Inquiry`,
        `Name: ${name}`,
        `Contact: ${contact}`,
        `Service: ${service || "General Inquiry"}`,
        `Details: ${details}`,
      ].join("\n");

      await fetch(
        `https://api.telegram.org/bot${telegramToken}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: telegramChatId,
            text,
          }),
        }
      ).catch(() => {
        // Non-blocking fallback
      });
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Message received! I will get back to you within 24 hours.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request right now. Please try WhatsApp or email directly." },
      { status: 500 }
    );
  }
}

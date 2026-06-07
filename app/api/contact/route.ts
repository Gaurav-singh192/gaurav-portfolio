import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // ── Integrate your email provider here ──────────────────────────────
    // Option 1: Resend
    // import { Resend } from "resend";
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: "Portfolio <portfolio@yourdomain.com>",
    //   to: "gauravsinghrajput5600@gmail.com",
    //   subject: `Portfolio contact: ${subject || "No subject"}`,
    //   text: `From: ${name} (${email})\n\n${message}`,
    // });

    // Option 2: Nodemailer via SMTP
    // const transporter = nodemailer.createTransport({ ... });
    // await transporter.sendMail({ ... });

    // For now, log and return success
    console.log("Contact form submission:", { name, email, subject, message });

    return NextResponse.json(
      { success: true, message: "Message received! I'll be in touch soon." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again." },
      { status: 500 }
    );
  }
}

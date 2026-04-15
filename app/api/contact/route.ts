import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Log the payload to simulate backend processing
    console.log("=== NEW B2B INQUIRY RECEIVED ===");
    console.log(`Name: ${body.firstName} ${body.lastName}`);
    console.log(`Email: ${body.email}`);
    console.log(`Company: ${body.company || 'N/A'}`);
    console.log(`Type: ${body.type}`);
    console.log(`Requirements: \n${body.reqs || 'N/A'}`);
    console.log("================================");

    // Provide a localized mock delay to simulate an SMTP transaction over the network
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // In a real environment, you would use Resend / SendGrid / Nodemailer here:
    /*
      await resend.emails.send({
         from: 'onboarding@resend.dev',
         to: 'support@rotorthings.com',
         subject: 'New Inquiry',
         react: <ContactEmailTemplate {...body} />
      });
    */

    return NextResponse.json(
      { message: "Email Sent Successfully!", success: true },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to send email.", success: false },
      { status: 500 }
    );
  }
}

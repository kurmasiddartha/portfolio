import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactMessageSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  subject: z.string().trim().max(150).optional().default(""),
  message: z.string().trim().min(1, "Please enter a message.").max(5000),
});

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactMessageSchema.parse(input))
  .handler(async ({ data }) => {
    const apiKey = process.env["RESEND_API_KEY"];

    if (!apiKey) {
      throw new Error("Email sending is not configured yet. Please try again later.");
    }

    // Loaded inside the handler so the SDK and the API key stay server-only.
    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);

    const subject = data.subject || `Portfolio contact from ${data.name}`;

    const { error } = await resend.emails.send({
      from: "Kurma Siddartha <onboarding@resend.dev>",
      to: ["kurmasiddartha0401@gmail.com"],
      replyTo: data.email,
      subject,
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Subject: ${subject}`,
        "",
        data.message,
      ].join("\n"),
    });

    if (error) {
      console.error(`Resend request failed: ${error.message}`);
      throw new Error("Resend could not accept your message. Please try again later.");
    }

    return { accepted: true };
  });

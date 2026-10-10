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

    const subject = data.subject || `Portfolio contact from ${data.name}`;
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Kurma Siddartha <onboarding@resend.dev>",
        to: ["kurmasiddartha0401@gmail.com"],
        reply_to: data.email,
        subject,
        text: [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Subject: ${subject}`,
          "",
          data.message,
        ].join("\n"),
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(`Resend request failed [${response.status}]: ${errorBody}`);
      throw new Error("Resend could not accept your message. Please try again later.");
    }

    return { accepted: true };
  });
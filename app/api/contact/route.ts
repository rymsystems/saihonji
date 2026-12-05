import { Resend } from "resend";
import { handleContact, type SendEmail } from "@/lib/contact";

function createResendSender(apiKey: string): SendEmail {
  const resend = new Resend(apiKey);
  return async (message) => {
    const { error } = await resend.emails.send(message);
    if (error) return { ok: false, errorType: error.name ?? "resend_error" };
    return { ok: true };
  };
}

export async function POST(request: Request) {
  return handleContact(request, {
    env: process.env,
    createSender: createResendSender,
  });
}

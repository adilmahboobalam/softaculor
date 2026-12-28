import { contactInfo } from "./site";

export type Enquiry = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

/** Emails an enquiry to Softaculor. Used by the contact form and the website assistant. */
export async function sendEnquiry({ name, email, phone, service, message }: Enquiry) {
  const response = await fetch(`https://formsubmit.co/ajax/${contactInfo.email}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      name,
      email,
      phone: phone || "Not provided",
      service,
      message,
      _subject: `New Project Enquiry: ${service} from ${name}`,
      _template: "table",
      _captcha: "false",
    }),
  });
  const result = await response.json().catch(() => null);
  const sent = !result || result.success === "true" || result.success === true || result.message;
  if (!response.ok || !sent)
    throw new Error(result?.message || "Failed to deliver message. Please try again.");
}

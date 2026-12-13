export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  description: string;
  turnstileToken: string;
}

async function sendViaNodemailer(data: ContactFormData): Promise<{ success: boolean; message: string }> {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json().catch(() => null);

    if (response.ok && result.success) {
      return { success: true, message: "Message sent successfully!" };
    }

    if (response.status === 429) {
      return { success: false, message: "Too many attempts. Please wait a minute before trying again." };
    }

    return { success: false, message: result?.message || "Email could not be sent. Please try again later." };
  } catch (error) {
    return { success: false, message: "Email service is temporarily unavailable. Please try again later." };
  }
}

export async function sendContactEmail(data: ContactFormData): Promise<{ success: boolean; message: string }> {
  if (!data.turnstileToken) {
    return { success: false, message: "Please complete the spam protection check before sending." };
  }

  if (!data.name || !data.email || !data.description) {
    return { success: false, message: "Missing required fields" };
  }

  return sendViaNodemailer(data);
}

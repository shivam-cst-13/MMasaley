export type NewsletterResult = { ok: boolean; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

/**
 * DEMO ONLY. No request is made and nothing is stored.
 * Replace the body of this function with a call to your newsletter provider
 * (Mailchimp, Brevo, a route handler, etc.) — the form UI will not need to change.
 */
export async function subscribeToNewsletter(
  email: string,
): Promise<NewsletterResult> {
  if (!isValidEmail(email)) {
    return { ok: false, message: "Please enter a valid email address." };
  }
  await new Promise((resolve) => setTimeout(resolve, 450));
  return {
    ok: true,
    message:
      "Looks good! This is a demo form, so your email has not been saved or sent anywhere yet.",
  };
}

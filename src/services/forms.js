/**
 * Form submission service (Web3Forms).
 *
 * Handles the contact form, the sell-your-collection form and the newsletter.
 *
 * Setup:
 *   1. Go to https://web3forms.com and enter the email you want submissions sent to
 *   2. They email you an Access Key immediately (no account needed)
 *   3. Put it in .env as VITE_WEB3FORMS_KEY
 *
 * The access key is safe to expose in client-side code — it only allows
 * sending to the address you verified.
 */

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || "";
const ENDPOINT = "https://api.web3forms.com/submit";

export const FORMS_CONFIGURED = Boolean(ACCESS_KEY);

/**
 * Posts a payload to Web3Forms.
 * Throws on failure so the UI never shows a false success message.
 */
async function postForm(payload) {
  if (!ACCESS_KEY) {
    throw new Error(
      "Forms are not configured. Set VITE_WEB3FORMS_KEY in your environment."
    );
  }

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: ACCESS_KEY,
      ...payload,
    }),
  });

  const data = await res.json().catch(() => null);

  if (!res.ok || !data?.success) {
    throw new Error(data?.message || `Submission failed (${res.status})`);
  }

  return data;
}

/** Contact form. */
export async function submitContactForm({ name, email, subject, message }) {
  return postForm({
    subject: `[Contact] ${subject}`,
    from_name: "RJS Collectibles Website",
    replyto: email,
    name,
    email,
    message,
  });
}

/**
 * Sell-your-collection form.
 * Passes every field through, so any new form input is included automatically.
 */
export async function submitSellForm(fields) {
  const { name, email, ...rest } = fields;

  return postForm({
    subject: `[Sell Collection] ${name || "New submission"}`,
    from_name: "RJS Collectibles Website",
    replyto: email,
    name,
    email,
    ...rest,
  });
}

/** Newsletter signup. */
export async function submitNewsletter(email) {
  return postForm({
    subject: "[Newsletter] New subscriber",
    from_name: "RJS Collectibles Website",
    replyto: email,
    email,
    message: `New newsletter subscriber: ${email}`,
  });
}

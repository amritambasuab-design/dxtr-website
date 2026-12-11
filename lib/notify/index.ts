import "server-only";

/*
 * Enquiry notification adapter. Wix stores every submission; this sends an
 * extra alert to the DXTR team. Choose with NOTIFY_PROVIDER:
 *   console  development default, logs a one-line summary (no personal data)
 *   resend   email via the Resend API (RESEND_API_KEY, NOTIFY_FROM, NOTIFY_TO)
 *   webhook  JSON POST to NOTIFY_WEBHOOK_URL (Slack, Teams, Zapier, n8n ...)
 *   none     disabled; rely on Wix Forms' own dashboard notifications
 * A failed notification never fails the submission: the enquiry is already in Wix.
 */

export type EnquiryNotification = {
  kind: "contact" | "consultation" | "newsletter";
  name?: string;
  email: string;
  company?: string;
  country?: string;
  services?: string[];
  timeline?: string;
  message?: string;
  sourcePage: string;
};

interface Notifier {
  send(n: EnquiryNotification): Promise<void>;
}

const consoleNotifier: Notifier = {
  async send(n) {
    console.info(`[notify] new ${n.kind} enquiry from ${n.sourcePage}`);
  },
};

function summary(n: EnquiryNotification): string {
  return [
    `New ${n.kind} enquiry`,
    n.name && `Name: ${n.name}`,
    `Email: ${n.email}`,
    n.company && `Company: ${n.company}`,
    n.country && `Country: ${n.country}`,
    n.services?.length && `Services: ${n.services.join(", ")}`,
    n.timeline && `Timeline: ${n.timeline}`,
    n.message && `Message:\n${n.message}`,
    `Page: ${n.sourcePage}`,
    "",
    "The full submission is stored in the Wix dashboard under Forms and Submissions.",
  ]
    .filter(Boolean)
    .join("\n");
}

function resendNotifier(apiKey: string, from: string, to: string): Notifier {
  return {
    async send(n) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: to.split(",").map((s) => s.trim()),
          reply_to: n.email,
          subject: `New ${n.kind} enquiry${n.company ? `: ${n.company}` : ""}`,
          text: summary(n),
        }),
      });
      if (!res.ok) throw new Error(`Resend responded ${res.status}`);
    },
  };
}

function webhookNotifier(url: string): Notifier {
  return {
    async send(n) {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: summary(n), enquiry: n }),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    },
  };
}

function getNotifier(): Notifier | null {
  const provider = process.env.NOTIFY_PROVIDER ?? "console";
  const { RESEND_API_KEY, NOTIFY_FROM, NOTIFY_TO, NOTIFY_WEBHOOK_URL } = process.env;
  switch (provider) {
    case "none":
      return null;
    case "resend":
      if (RESEND_API_KEY && NOTIFY_FROM && NOTIFY_TO) {
        return resendNotifier(RESEND_API_KEY, NOTIFY_FROM, NOTIFY_TO);
      }
      break;
    case "webhook":
      if (NOTIFY_WEBHOOK_URL) return webhookNotifier(NOTIFY_WEBHOOK_URL);
      break;
    default:
      return consoleNotifier;
  }
  console.warn(`[notify] NOTIFY_PROVIDER=${provider} is missing settings; using console`);
  return consoleNotifier;
}

export async function notifyEnquiry(n: EnquiryNotification): Promise<void> {
  const notifier = getNotifier();
  if (!notifier) return;
  try {
    await notifier.send(n);
  } catch (error) {
    console.error(`[notify] failed: ${error instanceof Error ? error.message : String(error)}`);
  }
}
